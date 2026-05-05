import { useState, useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import { Button } from '../common/Button';

export function OtpInput({
  value,
  onChange,
  onSubmit,
  onResend,
  isLoading = false,
  resendCooldown = 30,
  expirySeconds = 300,
  error,
  success = false,
  length = 6,
}) {
  const [cooldown, setCooldown] = useState(0);
  const [timeLeft, setTimeLeft] = useState(expirySeconds);
  const inputRefs = useRef([]);

  useEffect(() => {
    setCooldown(resendCooldown);
  }, [resendCooldown]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  const handleChange = (index, char) => {
    if (!/^\d?$/.test(char)) return;
    const next = value.split('');
    next[index] = char;
    const otp = next.join('').slice(0, length);
    onChange(otp);
    if (char && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'Enter' && value.length === length && onSubmit) {
      onSubmit();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    onChange(text);
    inputRefs.current[Math.min(text.length, length - 1)]?.focus();
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  if (success) {
    return (
      <div className="flex flex-col items-center gap-2 py-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F5E9]">
          <CheckCircle size={28} className="text-[#00C853]" />
        </div>
        <p className="text-sm font-medium text-[#00C853]">Verified</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-center gap-2">
        {Array.from({ length }).map((_, i) => (
          <input
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[i] || ''}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className={[
              'h-12 w-12 rounded-lg border-2 bg-[#E8EEF9] text-center text-lg font-bold text-[#1A3A8F] outline-none transition-colors',
              error ? 'border-red-400' : 'border-transparent focus:border-[#1A3A8F] focus:bg-white',
            ].join(' ')}
          />
        ))}
      </div>

      {error && <p className="text-center text-sm text-red-500">{error}</p>}

      {onResend && (
        <div className="flex items-center justify-between text-sm text-[#64748B]">
          <span>Code expires in <span className="font-semibold text-[#1A3A8F]">{formatTime(timeLeft)}</span></span>
          <button
            type="button"
            onClick={() => { setCooldown(resendCooldown); setTimeLeft(expirySeconds); onResend(); }}
            disabled={cooldown > 0}
            className={[
              'font-medium transition-colors',
              cooldown > 0 ? 'cursor-not-allowed text-[#94A3B8]' : 'text-[#1A3A8F] hover:text-[#FFC107]',
            ].join(' ')}
          >
            Resend{cooldown > 0 ? ` (${cooldown}s)` : ''}
          </button>
        </div>
      )}

      {onSubmit && (
        <Button
          type="button"
          variant="secondary"
          className="w-full"
          onClick={onSubmit}
          isLoading={isLoading}
          disabled={value.length !== length || timeLeft <= 0}
        >
          Verify
        </Button>
      )}
    </div>
  );
}
