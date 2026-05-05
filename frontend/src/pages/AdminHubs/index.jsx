import { useState, useEffect } from 'react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Sidebar } from '../../components/layout/Sidebar';
import { Spinner } from '../../components/common/Spinner';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminHubsThunk, createHubThunk } from '../../redux/adminSlice';
import { Warehouse, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminHubsPage() {
  const dispatch = useDispatch();
  const { hubs, hubsStatus, createHubPending } = useSelector((s) => s.admin);
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({ hubCode: '', city: '', state: '', country: '', managerName: '' });

  useEffect(() => {
    dispatch(fetchAdminHubsThunk());
  }, [dispatch]);

  const isLoading = hubsStatus === 'loading';

  const handleCreate = async () => {
    try {
      await dispatch(createHubThunk(form)).unwrap();
      setIsOpen(false);
      setForm({ hubCode: '', city: '', state: '', country: '', managerName: '' });
    } catch {
      toast.error('Failed to create hub.');
    }
  };

  return (
    <div className="flex flex-1">
      <Sidebar />
      <PageWrapper>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">Hubs</h1>
          <Button variant="primary" size="sm" onClick={() => setIsOpen(true)}>
            <Plus size={16} className="mr-1" />
            Add Hub
          </Button>
        </div>

        {isLoading && <Spinner size={32} />}

        {!isLoading && hubs && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hubs.map((hub) => (
              <div
                key={hub.id}
                className="rounded-xl bg-white p-5"
                style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8EEF9]">
                    <Warehouse size={20} className="text-[#1A3A8F]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1A3A8F]">{hub.hubCode}</p>
                    <p className="text-xs text-[#64748B]">{hub.city}, {hub.state}</p>
                  </div>
                </div>
                <div className="space-y-1 text-sm text-[#1E293B]">
                  <p><span className="text-[#64748B]">Country:</span> {hub.country}</p>
                  <p><span className="text-[#64748B]">Manager:</span> {hub.managerName}</p>
                </div>
              </div>
            ))}
            {hubs.length === 0 && (
              <div className="col-span-full rounded-xl bg-[#E8EEF9] py-12 text-center text-[#64748B]">
                No hubs found.
              </div>
            )}
          </div>
        )}

        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Create Hub">
          <div className="space-y-3">
            <Input
              label="Hub Code"
              placeholder="e.g. HUB-PUNE-01"
              value={form.hubCode}
              onChange={(e) => setForm((f) => ({ ...f, hubCode: e.target.value }))}
            />
            <Input
              label="City"
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
            />
            <Input
              label="State"
              placeholder="State"
              value={form.state}
              onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))}
            />
            <Input
              label="Country"
              placeholder="Country"
              value={form.country}
              onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
            />
            <Input
              label="Manager Name"
              placeholder="Manager Name"
              value={form.managerName}
              onChange={(e) => setForm((f) => ({ ...f, managerName: e.target.value }))}
            />
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleCreate} isLoading={createHubPending}>
                Create
              </Button>
            </div>
          </div>
        </Modal>
      </PageWrapper>
    </div>
  );
}
