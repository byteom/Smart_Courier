import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { UserPlus, ArrowLeft, Mail } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { OtpInput } from '../../components/ui/OtpInput';
import { useAuth } from '../../hooks/useAuth';

const signupSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(64),
  phoneNumber: z.string().optional(),
});

export default function RegisterPage() {
  const { requestSignupOtp, verifySignupOtp, isRequestingSignupOtp, isVerifyingSignupOtp } = useAuth();
  const [step, setStep] = useState('form');
  const [formData, setFormData] = useState(null);
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
  });

  const onSubmitForm = async (data) => {
    setOtpError('');
    try {
      await requestSignupOtp({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        phoneNumber: data.phoneNumber,
      });
      setFormData(data);
      setStep('otp');
    } catch (err) {
      setOtpError(err?.response?.data?.error || 'Failed to send OTP. Please try again.');
    }
  };

  const onVerifyOtp = async () => {
    if (!formData) return;
    setOtpError('');
    try {
      await verifySignupOtp({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        otp,
      });
    } catch (err) {
      setOtpError(err?.response?.data?.error || 'Invalid OTP');
    }
  };

  const onResendOtp = async () => {
    if (!formData) return;
    setOtpError('');
    try {
      await requestSignupOtp({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
      });
    } catch (err) {
      setOtpError(err?.response?.data?.error || 'Failed to resend OTP.');
    }
  };

  return (
    <PageWrapper className="flex flex-1 items-center justify-center">
      <div className="w-full max-w-md rounded-xl bg-white p-8" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
        {step === 'form' ? (
          <>
            <div className="mb-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEF9]">
                <UserPlus size={24} className="text-[#1A3A8F]" />
              </div>
              <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">Create Account</h1>
              <p className="text-sm text-[#64748B]">Start shipping smarter today</p>
            </div>

            <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
              <Input
                label="Full Name"
                placeholder="Rahul Sharma"
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="Phone Number"
                placeholder="+91 98765 43210"
                error={errors.phoneNumber?.message}
                {...register('phoneNumber')}
              />
              <Input
                label="Password"
                type="password"
                placeholder="Min 8 characters"
                error={errors.password?.message}
                {...register('password')}
              />
              <Button type="submit" variant="secondary" className="w-full" isLoading={isRequestingSignupOtp}>
                Continue
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-[#64748B]">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-[#1A3A8F] hover:underline">
                Log In
              </Link>
            </p>
          </>
        ) : (
          <>
            <button
              onClick={() => setStep('form')}
              className="mb-4 flex items-center gap-1 text-sm text-[#64748B] transition-colors hover:text-[#1A3A8F]"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <div className="mb-6 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EEF9]">
                <Mail size={24} className="text-[#1A3A8F]" />
              </div>
              <h1 className="font-sora text-xl font-semibold text-[#1A3A8F]">Verify Your Email</h1>
              <p className="text-sm text-[#64748B]">
                We&apos;ve sent a 6-digit code to <span className="font-medium text-[#1A3A8F]">{formData?.email}</span>
              </p>
            </div>

            <OtpInput
              value={otp}
              onChange={setOtp}
              onSubmit={onVerifyOtp}
              onResend={onResendOtp}
              isLoading={isVerifyingSignupOtp}
              error={otpError}
            />
          </>
        )}
      </div>
    </PageWrapper>
  );
}
