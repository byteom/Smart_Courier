#Requires -Version 5.1
<#
.SYNOPSIS
    Smart Courier: build and start the Docker stack (Zipkin, optional SonarQube, microservices) with one command.

.DESCRIPTION
    Runs `docker compose up --build` from this script folder (expects docker-compose.yml here). Includes:
    - Zipkin (9411) - distributed tracing
    - SonarQube LTS Community (9000) - code quality via profile sonar; uses persistent Docker volumes when enabled
    - Auth Service (8081) - OTP signup/login, 2FA (optional SMTP)

    SonarQube first start often takes several minutes; give Docker Desktop at least ~4 GB RAM if you enable SonarQube.
    Tracing sample rate is controlled via TRACING_SAMPLE_PROBABILITY (0.0-1.0) from compose/env.

    Optional OTP/SMTP variables (OTP emails won't send without them):
      $env:SMTP_USER="your_email@gmail.com"
      $env:SMTP_PASS="your_16_char_app_password"
      $env:TOTP_SECRET="your_random_secret"

    Sonar scan (separate terminal, after SonarQube reports UP):
      mvn verify sonar:sonar -Dsonar.login=<token>
    First UI login defaults: admin / admin (you must change the password). Token: My Account -> Security.

.PARAMETER Foreground
    Run compose in foreground (logs attach to terminal). Default: detached mode (-d).

.EXAMPLE
    .\run-smart-courier-docker.ps1

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\run-smart-courier-docker.ps1

.EXAMPLE
    .\run-smart-courier-docker.ps1 -Foreground
#>
[CmdletBinding()]
param(
    [switch]$Foreground
)

$ErrorActionPreference = 'Stop'

$env:DOCKER_BUILDKIT = '1'
$env:COMPOSE_DOCKER_CLI_BUILD = '1'

$Root = if ($PSScriptRoot) { $PSScriptRoot } else { Split-Path -Parent $MyInvocation.MyCommand.Path }
Set-Location -LiteralPath $Root

Write-Host ""
Write-Host "Smart Courier - Docker stack (Zipkin + optional SonarQube)" -ForegroundColor Cyan
Write-Host "Project root: $Root" -ForegroundColor DarkGray
Write-Host ""

if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Error "Docker CLI not found. Install Docker Desktop and ensure 'docker' is on PATH."
}

$maxWait = 45
$waited = 0
while ($waited -lt $maxWait) {
    & docker info 1>$null 2>$null
    if ($LASTEXITCODE -eq 0) { break }
    Write-Host ('Waiting for Docker daemon... ({0} s elapsed)' -f $waited) -ForegroundColor Yellow
    Start-Sleep -Seconds 3
    $waited += 3
}

& docker info 1>$null 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Error "Docker daemon is not responding. Start Docker Desktop and run this script again."
}

if (-not (Test-Path -LiteralPath (Join-Path $Root 'docker-compose.yml'))) {
    Write-Error "docker-compose.yml not found in: $Root"
}

$composeArgs = @('compose', 'up', '--build', '--remove-orphans')
if (-not $Foreground) {
    $composeArgs += '-d'
}

Write-Host "Running: docker $($composeArgs -join ' ')" -ForegroundColor DarkGray
Write-Host ""

& docker @composeArgs
$exit = $LASTEXITCODE

if ($exit -ne 0) {
    Write-Host ""
    Write-Host "Docker compose failed (exit code $exit)." -ForegroundColor Red
    Write-Host ""
    Write-Host "Common fixes:" -ForegroundColor Yellow
    Write-Host "  - Open Docker Desktop and wait until the engine is fully running (tray icon)." -ForegroundColor DarkGray
    Write-Host "  - If you see 'dockerDesktopLinuxEngine' or 'npipe', the daemon is not ready; restart Docker Desktop." -ForegroundColor DarkGray
    Write-Host "  - Port conflicts (3306, 8080...): docker compose down, then rerun this script." -ForegroundColor DarkGray
    Write-Host "  - Inspect build failures: docker compose build" -ForegroundColor DarkGray
    Write-Host ""
    exit $exit
}

Write-Host ""
Write-Host "Compose completed successfully." -ForegroundColor Green
Write-Host ""

function Wait-SonarUp {
    param([int]$MaxAttempts = 120, [int]$SleepSec = 3)
    Write-Host "SonarQube: JVM and embedded search can take several minutes on first start; this wait is normal." -ForegroundColor DarkGray
    for ($i = 0; $i -lt $MaxAttempts; $i++) {
        try {
            $st = Invoke-RestMethod -Uri 'http://127.0.0.1:9000/api/system/status' -TimeoutSec 8 -ErrorAction Stop
            if ($st.status -eq 'UP') {
                return $true
            }
        }
        catch {
            # Port not bound yet or migrations still running
        }
        if ($i -gt 0 -and $i % 20 -eq 0) {
            $approxSec = [int]($i * $SleepSec)
            Write-Host ('  ... SonarQube still starting (~{0}s elapsed). Logs: docker compose logs -f sonarqube (only when profile sonar is enabled)' -f $approxSec) -ForegroundColor DarkGray
        }
        Start-Sleep -Seconds $SleepSec
    }
    return $false
}

function Wait-ZipkinReady {
    param([int]$MaxAttempts = 70, [int]$SleepSec = 3)
    # Try /health, then API/UI paths; whichever returns HTTP 200 indicates Zipkin is listening
    $uris = @(
        'http://127.0.0.1:9411/health',
        'http://127.0.0.1:9411/api/v2/services',
        'http://127.0.0.1:9411/'
    )
    for ($z = 0; $z -lt $MaxAttempts; $z++) {
        foreach ($u in $uris) {
            try {
                $zr = Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 5 -ErrorAction Stop
                if ($zr.StatusCode -eq 200) {
                    return $true
                }
            }
            catch { }
        }
        Start-Sleep -Seconds $SleepSec
    }
    return $false
}

if (-not $Foreground) {
    Write-Host "Waiting briefly for containers to bind ports..." -ForegroundColor DarkGray
    Start-Sleep -Seconds 10

    Write-Host "Zipkin (9411)..." -ForegroundColor DarkGray
    if (Wait-ZipkinReady) {
        Write-Host "Zipkin is ready - http://localhost:9411" -ForegroundColor Green
    }
    else {
        Write-Host "Zipkin did not respond to health checks yet; it often joins shortly after a fresh build." -ForegroundColor Yellow
        Write-Host "  Retry in a minute: http://localhost:9411  or debug with: docker compose logs zipkin" -ForegroundColor DarkGray
    }
    Write-Host ""

    Write-Host "SonarQube (9000)..." -ForegroundColor DarkGray
    if (Wait-SonarUp) {
        Write-Host "SonarQube is UP - http://localhost:9000  (default: admin/admin, then set a new password)" -ForegroundColor Green
    }
    else {
        Write-Host "SonarQube is not reachable (expected if compose profile sonar is off). Logs: docker compose logs -f sonarqube" -ForegroundColor Yellow
        Write-Host "  Allocate Docker at least ~4 GB RAM; first startup is slow." -ForegroundColor DarkGray
    }
    Write-Host ""
}

Write-Host "URLs:" -ForegroundColor White
Write-Host "  API Gateway          http://localhost:8080"
Write-Host "  Auth Swagger         http://localhost:8081/swagger-ui.html"
Write-Host "  Delivery             http://localhost:8082/swagger-ui.html"
Write-Host "  Tracking             http://localhost:8083/swagger-ui.html"
Write-Host "  Admin                http://localhost:8084/swagger-ui.html"
Write-Host "  Zipkin UI            http://localhost:9411"
Write-Host "  SonarQube            http://localhost:9000  (requires profile sonar; smells, coverage, security)"
Write-Host "  Eureka               http://localhost:8761"
Write-Host "  Config Server        http://localhost:8888"
Write-Host "  RabbitMQ UI          http://localhost:15672  (guest / guest)"
Write-Host "  MySQL                localhost:3306  (root / root)"
Write-Host ""

Write-Host "OTP / Gmail SMTP setup (optional, recommended if you send OTP):" -ForegroundColor DarkCyan
Write-Host "  $env:SMTP_USER=`"your_email@gmail.com`"" -ForegroundColor DarkGray
Write-Host "  $env:SMTP_PASS=`"your_16_char_app_password`"" -ForegroundColor DarkGray
Write-Host "  $env:TOTP_SECRET=`"your_random_secret`"" -ForegroundColor DarkGray
Write-Host "  App passwords: Google Account > Security > 2-Step Verification > App Passwords" -ForegroundColor DarkGray
Write-Host ""

Write-Host "Sonar scan (after SonarQube is UP and you have a token):" -ForegroundColor DarkCyan
Write-Host "  cd `"$Root`"" -ForegroundColor DarkGray
Write-Host "  mvn verify sonar:sonar -Dsonar.host.url=http://localhost:9000 -Dsonar.login=YOUR_TOKEN" -ForegroundColor DarkGray
Write-Host ""

if (-not $Foreground) {
    Write-Host "Logs: docker compose logs -f" -ForegroundColor DarkYellow
    Write-Host "Stop: docker compose down" -ForegroundColor DarkYellow
    Write-Host "Sonar data volumes persist; docker compose down does not wipe sonarqube-data by default." -ForegroundColor DarkGray
    Write-Host ""
}

exit 0
