import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, KeyRound, CheckCircle } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { OtpInput } from '../../components/ui/OtpInput';
import { useAuth } from '../../hooks/useAuth';

const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

const resetPasswordSchema = z.object({
  newPassword: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(8, 'Password must be at least 8 characters'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { requestForgotPasswordOtp, verifyForgotPasswordOtp, isRequestingForgotPasswordOtp, isVerifyingForgotPasswordOtp } = useAuth();

  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const {
    register: registerReset,
    handleSubmit: handleSubmitReset,
    formState: { errors: errorsReset },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmitEmail = async (data) => {
    setOtpError('');
    try {
      await requestForgotPasswordOtp({ email: data.email });
      setEmail(data.email);
      setStep('otp');
    } catch {
      /* useAuth toasts */
    }
  };

  const onResetPassword = async (data) => {
    setOtpError('');
    if (!otp || otp.length < 6) {
      setOtpError('Please enter the 6-digit OTP');
      return;
    }
    try {
      await verifyForgotPasswordOtp({ email, otp, newPassword: data.newPassword });
      setStep('success');
      setTimeout(() => navigate('/login'), 3000);
    } catch {
      setOtpError('Invalid or expired OTP. Please try again.');
    }
  };

  const onResendOtp = async () => {
    setOtpError('');
    try {
      await requestForgotPasswordOtp({ email });
    } catch {
      /* useAuth */
    }
  };

  if (step === 'success') {
    return (
      <PageWrapper className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-md rounded-xl bg-white p-8" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F5E9]">
              <CheckCircle size={32} className="text-[#00C853]" />
            </div>
            <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">Password Reset!</h1>
            <p className="text-sm text-[#64748B] text-center">Your password has been reset successfully. Redirecting to login...</p>
            <Link to="/login" className="text-sm font-medium text-[#1A3A8F] hover:underline">
              Go to Login
            </Link>
          </div>
        </div>
      </PageWrapper>
    );
  }

  if (step === 'otp') {
    return (
      <PageWrapper className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-md rounded-xl bg-white p-8" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEF9]">
              <KeyRound size={24} className="text-[#1A3A8F]" />
            </div>
            <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">Reset Password</h1>
            <p className="text-sm text-[#64748B]">Enter the OTP sent to {email}</p>
          </div>

          <div className="mb-6">
            <OtpInput value={otp} onChange={setOtp} length={6} error={otpError} />
            <div className="mt-3 text-center">
              <button type="button" onClick={onResendOtp} disabled={isRequestingForgotPasswordOtp} className="text-sm text-[#1A3A8F] hover:underline disabled:opacity-50">
                Resend OTP
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmitReset(onResetPassword)} className="space-y-4">
            <Input label="New Password" type="password" placeholder="Enter new password (min 8 characters)" error={errorsReset.newPassword?.message} {...registerReset('newPassword')} />
            <Input label="Confirm Password" type="password" placeholder="Confirm new password" error={errorsReset.confirmPassword?.message} {...registerReset('confirmPassword')} />
            <Button type="submit" className="w-full" disabled={isVerifyingForgotPasswordOtp}>
              {isVerifyingForgotPasswordOtp ? 'Resetting...' : 'Reset Password'}
            </Button>
          </form>

          <button type="button" onClick={() => { setStep('email'); setOtp(''); setOtpError(''); }} className="mt-4 flex items-center gap-1 text-sm text-[#64748B] hover:text-[#1A3A8F]">
            <ArrowLeft size={14} /> Back
          </button>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-md rounded-xl bg-white p-8" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEF9]">
            <Mail size={24} className="text-[#1A3A8F]" />
          </div>
          <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">Forgot Password?</h1>
          <p className="text-sm text-[#64748B]">Enter your email to receive a reset OTP</p>
        </div>

        <form onSubmit={handleSubmit(onSubmitEmail)} className="space-y-4">
          <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
          <Button type="submit" className="w-full" disabled={isRequestingForgotPasswordOtp}>
            {isRequestingForgotPasswordOtp ? 'Sending OTP...' : 'Send OTP'}
          </Button>
        </form>

        <p className="mt-4 text-center text-sm text-[#64748B]">
          Remember your password?{' '}
          <Link to="/login" className="text-[#1A3A8F] hover:underline font-medium">Login</Link>
        </p>
      </div>
    </PageWrapper>
  );
}
