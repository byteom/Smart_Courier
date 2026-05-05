import { useState, useMemo, useEffect } from 'react';
import { Search, Package } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Sidebar } from '../../components/layout/Sidebar';
import { Spinner } from '../../components/common/Spinner';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { Pagination } from '../../components/common/Pagination';
import { fetchAdminDeliveriesThunk, resolveDeliveryThunk } from '../../redux/adminSlice';
import { getStatusColor, getStatusLabel } from '../../utils/getStatusColor';

const allStatuses = [
  'DRAFT',
  'BOOKED',
  'PICKED_UP',
  'IN_TRANSIT',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'DELAYED',
  'FAILED',
  'RETURNED',
];

const PAGE_SIZE = 10;

export default function AdminDeliveriesPage() {
  const dispatch = useDispatch();
  const { deliveries, deliveriesStatus, resolvePending } = useSelector((s) => s.admin);
  const [resolveId, setResolveId] = useState(null);
  const [resolveStatus, setResolveStatus] = useState('DELIVERED');
  const [resolveNote, setResolveNote] = useState('');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchAdminDeliveriesThunk());
  }, [dispatch]);

  const isLoading = deliveriesStatus === 'loading';

  const filtered = useMemo(() => {
    if (!deliveries) return [];
    return deliveries.filter((d) => {
      const matchesSearch =
        !search ||
        d.trackingNumber.toLowerCase().includes(search.toLowerCase()) ||
        d.customerEmail.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'ALL' || d.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [deliveries, search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleResolve = async () => {
    if (!resolveId) return;
    try {
      await dispatch(resolveDeliveryThunk({
        id: resolveId,
        data: { status: resolveStatus, note: resolveNote },
      })).unwrap();
      setResolveId(null);
      setResolveNote('');
    } catch {
      toast.error('Failed to resolve delivery.');
    }
  };

  return (
    <div className="flex flex-1">
      <Sidebar />
      <PageWrapper>
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">All Deliveries</h1>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search tracking or email..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                className="h-9 w-56 rounded-lg border border-transparent bg-[#E8EEF9] pl-9 pr-3 text-sm text-[#1E293B] outline-none focus:border-[#1A3A8F] focus:bg-white"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="h-9 rounded-lg border border-transparent bg-[#E8EEF9] px-3 text-sm text-[#1E293B] outline-none focus:border-[#1A3A8F] focus:bg-white"
            >
              <option value="ALL">All Status</option>
              {allStatuses.map((s) => (
                <option key={s} value={s}>{getStatusLabel(s)}</option>
              ))}
            </select>
          </div>
        </div>

        {isLoading && <Spinner size={32} />}

        {!isLoading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#E8EEF9] py-16 text-center">
            <Package size={40} className="mb-3 text-[#1A3A8F]" />
            <p className="text-base font-medium text-[#1A3A8F]">No deliveries found</p>
            <p className="text-sm text-[#64748B]">Try adjusting your search or filters.</p>
          </div>
        )}

        {!isLoading && filtered.length > 0 && (
          <div className="overflow-x-auto rounded-xl bg-white" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
            <table className="w-full text-left text-sm">
              <thead className="bg-[#E8EEF9]">
                <tr>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Tracking #</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Customer</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Service</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Status</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Charge</th>
                  <th className="px-4 py-3 font-semibold text-[#1A3A8F]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((d) => (
                  <tr key={d.id} className="border-t border-[#E8EEF9]">
                    <td className="px-4 py-3 font-medium text-[#1A3A8F]">{d.trackingNumber}</td>
                    <td className="px-4 py-3 text-[#1E293B]">{d.customerEmail}</td>
                    <td className="px-4 py-3 text-[#1E293B]">{d.serviceType}</td>
                    <td className="px-4 py-3">
                      <Badge bg={getStatusColor(d.status).bg} text={getStatusColor(d.status).text}>
                        {getStatusLabel(d.status)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-[#1E293B]">₹{d.chargeAmount.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setResolveId(d.id)}
                      >
                        Resolve
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}

        <Modal
          isOpen={!!resolveId}
          onClose={() => setResolveId(null)}
          title="Resolve Delivery"
        >
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-[#64748B]">New Status</label>
              <select
                value={resolveStatus}
                onChange={(e) => setResolveStatus(e.target.value)}
                className="w-full rounded-lg border border-transparent bg-[#E8EEF9] px-4 py-2.5 text-sm text-[#1E293B] outline-none focus:border-[#1A3A8F] focus:bg-white"
              >
                {allStatuses.map((s) => (
                  <option key={s} value={s}>
                    {getStatusLabel(s)}
                  </option>
                ))}
              </select>
            </div>
            <Input
              label="Note"
              placeholder="Optional note"
              value={resolveNote}
              onChange={(e) => setResolveNote(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setResolveId(null)}>Cancel</Button>
              <Button
                variant="primary"
                onClick={handleResolve}
                isLoading={resolvePending}
              >
                Update
              </Button>
            </div>
          </div>
        </Modal>
      </PageWrapper>
    </div>
  );
}
