import { X, Mail, Phone, Shield, Calendar, User } from 'lucide-react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserByIdThunk, clearUserDetail } from '../../redux/authSlice';
import { Spinner } from '../common/Spinner';
import { formatDate } from '../../utils/formatDate';

export function UserDetailDrawer({ userId, onClose }) {
  const dispatch = useDispatch();
  const { userDetail, userDetailStatus } = useSelector((s) => s.auth);
  const isLoading = userDetailStatus === 'loading';

  useEffect(() => {
    if (!userId) return;
    dispatch(fetchUserByIdThunk(userId));
  }, [userId, dispatch]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        dispatch(clearUserDetail());
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose, dispatch]);

  if (!userId) return null;

  const user = userDetail;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={() => { dispatch(clearUserDetail()); onClose(); }} />

      <div className="relative z-10 w-full max-w-md transform bg-white shadow-2xl transition-transform">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-[#E8EEF9] px-6 py-4">
            <h2 className="font-sora text-lg font-semibold text-[#1A3A8F]">User Details</h2>
            <button
              onClick={() => { dispatch(clearUserDetail()); onClose(); }}
              className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#E8EEF9] hover:text-[#1A3A8F]"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {isLoading && (
              <div className="flex h-40 items-center justify-center">
                <Spinner size={32} />
              </div>
            )}

            {user && (
              <div className="space-y-6">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-[#E8EEF9]">
                    <User size={36} className="text-[#1A3A8F]" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1A3A8F]">{user.fullName}</h3>
                  <div className="mt-1 flex gap-2">
                    {user.roles.map((role) => (
                      <span
                        key={role}
                        className="inline-flex items-center gap-1 rounded-full bg-[#E8EEF9] px-3 py-1 text-xs font-medium text-[#1A3A8F]"
                      >
                        <Shield size={10} />
                        {role.replace('ROLE_', '')}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl bg-[#E8EEF9] p-4">
                    <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase text-[#64748B]">
                      <Mail size={14} />
                      Email
                    </div>
                    <p className="text-sm font-medium text-[#1E293B]">{user.email}</p>
                  </div>

                  <div className="rounded-xl bg-[#E8EEF9] p-4">
                    <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase text-[#64748B]">
                      <Phone size={14} />
                      Phone Number
                    </div>
                    <p className="text-sm font-medium text-[#1E293B]">{user.phoneNumber || '—'}</p>
                  </div>

                  <div className="rounded-xl bg-[#E8EEF9] p-4">
                    <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase text-[#64748B]">
                      <Calendar size={14} />
                      Member Since
                    </div>
                    <p className="text-sm font-medium text-[#1E293B]">{formatDate(user.createdAt)}</p>
                  </div>

                  <div className="rounded-xl bg-[#E8EEF9] p-4">
                    <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase text-[#64748B]">
                      <Shield size={14} />
                      User ID
                    </div>
                    <p className="text-sm font-medium text-[#1E293B]">{user.id}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
