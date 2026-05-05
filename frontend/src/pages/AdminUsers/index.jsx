import { useState, useMemo, useEffect } from 'react';
import { Search, Users, User, Shield, Eye } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Sidebar } from '../../components/layout/Sidebar';
import { Spinner } from '../../components/common/Spinner';
import { Pagination } from '../../components/common/Pagination';
import { UserDetailDrawer } from '../../components/ui/UserDetailDrawer';
import { fetchAdminUsersThunk } from '../../redux/adminSlice';
import { formatDate } from '../../utils/formatDate';

const PAGE_SIZE = 10;

export default function AdminUsersPage() {
  const dispatch = useDispatch();
  const { users, usersStatus } = useSelector((s) => s.admin);
  const [selectedUserId, setSelectedUserId] = useState(null);

  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchAdminUsersThunk());
  }, [dispatch]);

  const isLoading = usersStatus === 'loading';

  const filtered = useMemo(() => {
    if (!users) return [];
    if (!search) return users;
    const q = search.toLowerCase();
    return users.filter(
      (u) =>
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.phoneNumber && u.phoneNumber.includes(q))
    );
  }, [users, search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="flex flex-1">
      <Sidebar />
      <PageWrapper>
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">Users</h1>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Search name, email, or phone..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="h-9 w-64 rounded-lg border border-transparent bg-[#E8EEF9] pl-9 pr-3 text-sm text-[#1E293B] outline-none focus:border-[#1A3A8F] focus:bg-white"
            />
          </div>
        </div>

        {isLoading && <Spinner size={32} />}

        {!isLoading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#E8EEF9] py-16 text-center">
            <Users size={40} className="mb-3 text-[#1A3A8F]" />
            <p className="text-base font-medium text-[#1A3A8F]">No users found</p>
            <p className="text-sm text-[#64748B]">Try adjusting your search.</p>
          </div>
        )}

        {!isLoading && filtered.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
            <table className="w-full text-left text-sm">
              <thead className="bg-[#E8EEF9]">
                <tr>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Name</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Email</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Phone</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Roles</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Joined</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((u) => (
                  <tr key={u.id} className="border-t border-[#E8EEF9] transition-colors hover:bg-[#E8EEF9]">
                    <td className="px-4 py-3 font-medium text-[#1A3A8F]">{u.fullName}</td>
                    <td className="px-4 py-3 text-[#1E293B]">{u.email}</td>
                    <td className="px-4 py-3 text-[#1E293B]">{u.phoneNumber || '—'}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {u.roles.map((r) => (
                          <span
                            key={r}
                            className="inline-flex items-center gap-1 rounded-full bg-[#E8EEF9] px-2 py-0.5 text-xs font-medium text-[#1A3A8F]"
                          >
                            {r.includes('ADMIN') ? <Shield size={10} /> : <User size={10} />}
                            {r.replace('ROLE_', '')}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#64748B]">{formatDate(u.createdAt)}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedUserId(u.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#1A3A8F] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#142d6e]"
                      >
                        <Eye size={12} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
      </PageWrapper>

      <UserDetailDrawer userId={selectedUserId} onClose={() => setSelectedUserId(null)} />
    </div>
  );
}
