import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User, Mail, Phone, Shield, Calendar, Edit2, Check, X, Lock, Smartphone, CheckCircle } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { OtpInput } from '../../components/ui/OtpInput';
import { useAuth } from '../../hooks/useAuth';
import { updateProfile, fetchTwoFactorStatusThunk } from '../../redux/authSlice';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const { toggle2fa, isToggling2fa, requestChangePasswordOtp, verifyChangePasswordOtp, isRequestingChangePasswordOtp, isVerifyingChangePasswordOtp } = useAuth();

  useEffect(() => {
    if (user) {
      dispatch(fetchTwoFactorStatusThunk());
    }
  }, [dispatch, user]);

  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordStep, setPasswordStep] = useState('request');
  const [passwordOtp, setPasswordOtp] = useState('');
  const [passwordOtpError, setPasswordOtpError] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [show2faForm, setShow2faForm] = useState(false);

  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    phoneNumber: user?.phoneNumber || '',
  });

  const [twoFaForm, setTwoFaForm] = useState({
    password: '',
    enabled: false,
  });

  useEffect(() => {
    if (user) {
      setForm({ fullName: user.fullName, phoneNumber: user.phoneNumber || '' });
    }
  }, [user]);

  if (!user) {
    return (
      <PageWrapper className="flex flex-1 items-center justify-center">
        <div className="text-center text-[#64748B]">Please log in to view your profile.</div>
      </PageWrapper>
    );
  }

  const handleSaveProfile = () => {
    dispatch(updateProfile({ fullName: form.fullName, phoneNumber: form.phoneNumber }));
    setIsEditing(false);
    toast.success('Profile updated locally. Note: Backend persistence requires PUT /api/auth/profile endpoint.');
  };

  const handleRequestPasswordOtp = async () => {
    setPasswordOtpError('');
    try {
      await requestChangePasswordOtp();
      setPasswordStep('verify');
    } catch {
      /* toast in useAuth */
    }
  };

  const handleChangePassword = async () => {
    setPasswordOtpError('');
    if (!passwordOtp || passwordOtp.length < 6) {
      setPasswordOtpError('Please enter the 6-digit OTP');
      return;
    }
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }
    try {
      await verifyChangePasswordOtp({ otp: passwordOtp, newPassword });
      setPasswordStep('success');
      setTimeout(() => {
        setShowPasswordForm(false);
        setPasswordStep('request');
        setPasswordOtp('');
        setNewPassword('');
        setConfirmPassword('');
      }, 1500);
    } catch {
      setPasswordOtpError('Invalid or expired OTP. Please try again.');
    }
  };

  const handleToggle2fa = async () => {
    if (!twoFaForm.password) {
      toast.error('Please enter your password to confirm.');
      return;
    }
    await toggle2fa({ password: twoFaForm.password, enabled: twoFaForm.enabled });
    setShow2faForm(false);
    setTwoFaForm({ password: '', enabled: false });
  };

  return (
    <PageWrapper>
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 font-sora text-2xl font-semibold text-[#1A3A8F]">My Profile</h1>

        <div className="mb-6 rounded-xl bg-white p-6" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
          <div className="mb-6 flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E8EEF9]">
                <User size={32} className="text-[#1A3A8F]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#1A3A8F]">{user.fullName}</h2>
                <p className="text-sm text-[#64748B]">{user.email}</p>
                <div className="mt-1 flex gap-2">
                  {user.roles.map((role) => (
                    <span
                      key={role}
                      className="inline-flex items-center gap-1 rounded-full bg-[#E8EEF9] px-2.5 py-0.5 text-xs font-medium text-[#1A3A8F]"
                    >
                      <Shield size={10} />
                      {role.replace('ROLE_', '')}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {!isEditing && (
              <Button variant="secondary" size="sm" onClick={() => setIsEditing(true)}>
                <Edit2 size={14} className="mr-1.5" />
                Edit
              </Button>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <Input
                label="Full Name"
                value={form.fullName}
                onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
              />
              <Input
                label="Phone Number"
                value={form.phoneNumber}
                onChange={(e) => setForm((f) => ({ ...f, phoneNumber: e.target.value }))}
              />
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => { setIsEditing(false); setForm({ fullName: user.fullName, phoneNumber: user.phoneNumber || '' }); }}>
                  <X size={14} className="mr-1" />
                  Cancel
                </Button>
                <Button variant="primary" onClick={handleSaveProfile}>
                  <Check size={14} className="mr-1" />
                  Save
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-[#E8EEF9] p-4">
                <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase text-[#64748B]">
                  <Mail size={14} />
                  Email
                </div>
                <p className="text-sm font-medium text-[#1E293B]">{user.email}</p>
              </div>
              <div className="rounded-lg bg-[#E8EEF9] p-4">
                <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase text-[#64748B]">
                  <Phone size={14} />
                  Phone
                </div>
                <p className="text-sm font-medium text-[#1E293B]">{user.phoneNumber || '—'}</p>
              </div>
              <div className="rounded-lg bg-[#E8EEF9] p-4">
                <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase text-[#64748B]">
                  <Shield size={14} />
                  User ID
                </div>
                <p className="text-sm font-medium text-[#1E293B]">{user.userId}</p>
              </div>
              <div className="rounded-lg bg-[#E8EEF9] p-4">
                <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase text-[#64748B]">
                  <Calendar size={14} />
                  Member Since
                </div>
                <p className="text-sm font-medium text-[#1E293B]">Session-based account</p>
              </div>
            </div>
          )}
        </div>

        <div className="mb-6 rounded-xl bg-white p-6" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Smartphone size={18} className="text-[#1A3A8F]" />
              <h3 className="text-base font-semibold text-[#1A3A8F]">Two-Factor Authentication</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className={[
                'rounded-full px-2.5 py-0.5 text-xs font-medium',
                user.twoFactorEnabled ? 'bg-[#E8F5E9] text-[#00C853]' : 'bg-[#E8EEF9] text-[#64748B]',
              ].join(' ')}>
                {user.twoFactorEnabled ? 'Enabled' : 'Disabled'}
              </span>
              {!show2faForm && (
                <Button variant="ghost" size="sm" onClick={() => { setShow2faForm(true); setTwoFaForm({ password: '', enabled: !user.twoFactorEnabled }); }}>
                  {user.twoFactorEnabled ? 'Disable' : 'Enable'}
                </Button>
              )}
            </div>
          </div>

          {show2faForm ? (
            <div className="space-y-4">
              <p className="text-sm text-[#64748B]">
                {twoFaForm.enabled
                  ? 'Enable 2FA to add an extra layer of security. You will need to enter an OTP sent to your email every time you log in.'
                  : 'Disabling 2FA will remove the extra security layer. You will only need your password to log in.'}
              </p>
              <Input
                label="Confirm Password"
                type="password"
                placeholder="Enter your password"
                value={twoFaForm.password}
                onChange={(e) => setTwoFaForm((f) => ({ ...f, password: e.target.value }))}
              />
              <div className="flex justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => { setShow2faForm(false); setTwoFaForm({ password: '', enabled: false }); }}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={handleToggle2fa} isLoading={isToggling2fa}>
                  {twoFaForm.enabled ? 'Enable 2FA' : 'Disable 2FA'}
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#64748B]">
              {user.twoFactorEnabled
                ? 'Your account is protected with email-based two-factor authentication.'
                : 'Enable two-factor authentication to add an extra layer of security to your account.'}
            </p>
          )}
        </div>

        <div className="rounded-xl bg-white p-6" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lock size={18} className="text-[#1A3A8F]" />
              <h3 className="text-base font-semibold text-[#1A3A8F]">Password</h3>
            </div>
            {!showPasswordForm && (
              <Button variant="ghost" size="sm" onClick={() => setShowPasswordForm(true)}>
                Change Password
              </Button>
            )}
          </div>

          {showPasswordForm && (
            <div className="space-y-4">
              {passwordStep === 'request' && (
                <div className="text-center py-4">
                  <p className="text-sm text-[#64748B] mb-4">We will send an OTP to your registered email to verify your identity.</p>
                  <Button variant="primary" onClick={handleRequestPasswordOtp} isLoading={isRequestingChangePasswordOtp}>
                    Send OTP
                  </Button>
                </div>
              )}

              {passwordStep === 'verify' && (
                <>
                  <div className="mb-2">
                    <OtpInput
                      value={passwordOtp}
                      onChange={setPasswordOtp}
                      length={6}
                      error={passwordOtpError}
                    />
                    <div className="mt-3 text-center">
                      <button type="button" onClick={handleRequestPasswordOtp} disabled={isRequestingChangePasswordOtp} className="text-sm text-[#1A3A8F] hover:underline disabled:opacity-50">
                        Resend OTP
                      </button>
                    </div>
                  </div>
                  <Input label="New Password" type="password" placeholder="Enter new password (min 8 characters)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                  <Input label="Confirm New Password" type="password" placeholder="Confirm new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => { setShowPasswordForm(false); setPasswordStep('request'); setPasswordOtp(''); setNewPassword(''); setConfirmPassword(''); }}>
                      Cancel
                    </Button>
                    <Button variant="primary" size="sm" onClick={handleChangePassword} isLoading={isVerifyingChangePasswordOtp}>
                      Change Password
                    </Button>
                  </div>
                </>
              )}

              {passwordStep === 'success' && (
                <div className="flex flex-col items-center gap-2 py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F5E9]">
                    <CheckCircle size={28} className="text-[#00C853]" />
                  </div>
                  <p className="text-sm font-medium text-[#00C853]">Password changed successfully!</p>
                </div>
              )}
            </div>
          )}

          {!showPasswordForm && (
            <p className="text-sm text-[#64748B]">
              Change your password regularly to keep your account secure.
            </p>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
