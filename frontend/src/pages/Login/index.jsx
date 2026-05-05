import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LogIn, Mail, ArrowLeft, Shield } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { OtpInput } from '../../components/ui/OtpInput';
import { useAuth } from '../../hooks/useAuth';
import { setTwoFactorPending, clearTwoFactorPending } from '../../redux/authSlice';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const otpLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export default function LoginPage() {
  const dispatch = useDispatch();
  const {
    login,
    login2fa,
    requestLoginOtp,
    verifyLoginOtp,
    isLoggingIn,
    isLoggingIn2fa,
    isRequestingLoginOtp,
    isVerifyingLoginOtp,
  } = useAuth();

  const { twoFactorPending, twoFactorEmail, twoFactorPassword } = useSelector((s) => s.auth);

  const [mode, setMode] = useState('password');
  const [otpStep, setOtpStep] = useState('email');
  const [otpEmail, setOtpEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [loginError, setLoginError] = useState('');

  const {
    register: registerLogin,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const {
    register: registerOtpEmail,
    handleSubmit: handleOtpEmailSubmit,
    formState: { errors: otpEmailErrors },
  } = useForm({
    resolver: zodResolver(otpLoginSchema),
  });

  const onPasswordLogin = async (data) => {
    setLoginError('');
    try {
      const result = await login(data);
      if (result?.requiresOtp) {
        dispatch(setTwoFactorPending({ email: data.email, password: data.password }));
      }
    } catch (err) {
      if (err?.response?.status === 202 && err?.response?.data?.requiresOtp) {
        dispatch(setTwoFactorPending({ email: data.email, password: data.password }));
      } else {
        setLoginError(err?.response?.data?.error || 'Invalid email or password');
      }
    }
  };

  const on2faVerify = async () => {
    setOtpError('');
    try {
      await login2fa({ email: twoFactorEmail, password: twoFactorPassword, otp });
    } catch (err) {
      setOtpError(err?.response?.data?.error || 'Invalid OTP');
    }
  };

  const onRequestLoginOtp = async (data) => {
    setOtpError('');
    try {
      await requestLoginOtp({ email: data.email });
      setOtpEmail(data.email);
      setOtpStep('code');
    } catch (err) {
      setOtpError(err?.response?.data?.error || 'Failed to send OTP. Please try again.');
    }
  };

  const onVerifyLoginOtp = async () => {
    setOtpError('');
    try {
      await verifyLoginOtp({ email: otpEmail, otp });
    } catch (err) {
      setOtpError(err?.response?.data?.error || 'Invalid OTP');
    }
  };

  const onResendLoginOtp = async () => {
    setOtpError('');
    try {
      if (mode === 'otp') {
        await requestLoginOtp({ email: otpEmail });
      } else if (twoFactorPending) {
        await requestLoginOtp({ email: twoFactorEmail });
      }
    } catch (err) {
      setOtpError(err?.response?.data?.error || 'Failed to resend OTP.');
    }
  };

  if (twoFactorPending) {
    return (
      <PageWrapper className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-md rounded-xl bg-white p-8" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
          <button
            onClick={() => { dispatch(clearTwoFactorPending()); setOtp(''); setOtpError(''); }}
            className="mb-4 flex items-center gap-1 text-sm text-[#64748B] transition-colors hover:text-[#1A3A8F]"
          >
            <ArrowLeft size={16} />
            Back to Login
          </button>

          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEF9]">
              <Shield size={24} className="text-[#1A3A8F]" />
            </div>
            <h1 className="font-sora text-xl font-semibold text-[#1A3A8F]">Two-Factor Authentication</h1>
            <p className="text-sm text-[#64748B]">
              Enter the 6-digit code sent to <span className="font-medium text-[#1A3A8F]">{twoFactorEmail}</span>
            </p>
          </div>

          <OtpInput
            value={otp}
            onChange={setOtp}
            onSubmit={on2faVerify}
            onResend={onResendLoginOtp}
            isLoading={isLoggingIn2fa}
            error={otpError}
          />
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-md rounded-xl bg-white p-8" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEF9]">
            <LogIn size={24} className="text-[#1A3A8F]" />
          </div>
          <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">Welcome Back</h1>
          <p className="text-sm text-[#64748B]">Log in to manage your shipments</p>
        </div>

        <div className="mb-6 flex rounded-lg bg-[#E8EEF9] p-1">
          <button
            onClick={() => { setMode('password'); setOtp(''); setOtpError(''); setLoginError(''); }}
            className={[
              'flex-1 rounded-md py-2 text-sm font-medium transition-colors',
              mode === 'password' ? 'bg-white text-[#1A3A8F] shadow-sm' : 'text-[#64748B]',
            ].join(' ')}
          >
            Password
          </button>
          <button
            onClick={() => { setMode('otp'); setOtp(''); setOtpError(''); setLoginError(''); }}
            className={[
              'flex-1 rounded-md py-2 text-sm font-medium transition-colors',
              mode === 'otp' ? 'bg-white text-[#1A3A8F] shadow-sm' : 'text-[#64748B]',
            ].join(' ')}
          >
            Login with OTP
          </button>
        </div>

        {mode === 'password' ? (
          <form onSubmit={handleLoginSubmit(onPasswordLogin)} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={loginErrors.email?.message}
              {...registerLogin('email')}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              error={loginErrors.password?.message}
              {...registerLogin('password')}
            />
            {loginError && <p className="text-sm text-red-500">{loginError}</p>}
            <Button type="submit" variant="secondary" className="w-full" isLoading={isLoggingIn}>
              Log In
            </Button>
          </form>
        ) : (
          <>
            {otpStep === 'email' ? (
              <form onSubmit={handleOtpEmailSubmit(onRequestLoginOtp)} className="space-y-4">
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  error={otpEmailErrors.email?.message}
                  {...registerOtpEmail('email')}
                />
                <Button type="submit" variant="secondary" className="w-full" isLoading={isRequestingLoginOtp}>
                  Send OTP
                </Button>
              </form>
            ) : (
              <>
                <button
                  onClick={() => { setOtpStep('email'); setOtp(''); setOtpError(''); }}
                  className="mb-4 flex items-center gap-1 text-sm text-[#64748B] transition-colors hover:text-[#1A3A8F]"
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                <div className="mb-4 text-center">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EEF9]">
                    <Mail size={20} className="text-[#1A3A8F]" />
                  </div>
                  <p className="text-sm text-[#64748B]">
                    Enter the 6-digit code sent to <span className="font-medium text-[#1A3A8F]">{otpEmail}</span>
                  </p>
                </div>

                <OtpInput
                  value={otp}
                  onChange={setOtp}
                  onSubmit={onVerifyLoginOtp}
                  onResend={onResendLoginOtp}
                  isLoading={isVerifyingLoginOtp}
                  error={otpError}
                />
              </>
            )}
          </>
        )}

        <p className="mt-4 text-center text-sm text-[#64748B]">
          <Link to="/forgot-password" className="text-[#1A3A8F] hover:underline">
            Forgot Password?
          </Link>
        </p>

        <p className="mt-2 text-center text-sm text-[#64748B]">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-[#1A3A8F] hover:underline">
            Register
          </Link>
        </p>
      </div>
    </PageWrapper>
  );
}
