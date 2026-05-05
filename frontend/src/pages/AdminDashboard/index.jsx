import { PageWrapper } from '../../components/layout/PageWrapper';
import { Sidebar } from '../../components/layout/Sidebar';
import { Spinner } from '../../components/common/Spinner';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { fetchAdminDashboardThunk } from '../../redux/adminSlice';
import { formatDateTime } from '../../utils/formatDate';
import { Truck, Warehouse, Users, Package } from 'lucide-react';

export default function AdminDashboardPage() {
  const dispatch = useDispatch();
  const { dashboard: data, dashboardStatus } = useSelector((s) => s.admin);
  const isLoading = dashboardStatus === 'loading';

  useEffect(() => {
    dispatch(fetchAdminDashboardThunk());
  }, [dispatch]);

  return (
    <div className="flex flex-1">
      <Sidebar />
      <PageWrapper>
        <h1 className="mb-6 font-sora text-2xl font-semibold text-[#1A3A8F]">Dashboard</h1>

        {isLoading && <Spinner size={32} />}

        {data && (
          <>
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Total Deliveries', value: data.totalDeliveries, icon: Package, color: '#1A3A8F' },
                { label: 'Total Hubs', value: data.totalHubs, icon: Warehouse, color: '#7B1FA2' },
                { label: 'Total Users', value: data.totalUsers, icon: Users, color: '#1E88E5' },
                {
                  label: 'In Transit',
                  value: data.deliveryStatusCounts['IN_TRANSIT'] || 0,
                  icon: Truck,
                  color: '#FF6F00',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl bg-white p-5"
                  style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}
                >
                  <div className="mb-2 flex items-center gap-2 text-sm text-[#64748B]">
                    <stat.icon size={16} style={{ color: stat.color }} />
                    {stat.label}
                  </div>
                  <div className="text-2xl font-bold text-[#1A3A8F]">{stat.value}</div>
                </div>
              ))}
            </div>

            <div className="mb-8 rounded-xl bg-white p-6" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
              <h2 className="mb-4 text-base font-semibold text-[#1A3A8F]">Delivery Status Breakdown</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {Object.entries(data.deliveryStatusCounts).map(([status, count]) => (
                  <div key={status} className="rounded-lg bg-[#E8EEF9] p-3">
                    <div className="text-xs font-medium uppercase text-[#64748B]">{status}</div>
                    <div className="text-lg font-bold text-[#1A3A8F]">{count}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white p-6" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
              <h2 className="mb-4 text-base font-semibold text-[#1A3A8F]">Recent Tracking Events</h2>
              <div className="flex flex-col gap-3">
                {data.recentTrackingEvents.length === 0 && (
                  <p className="text-sm text-[#64748B]">No recent events.</p>
                )}
                {data.recentTrackingEvents.map((event, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-[#E8EEF9] p-3">
                    <div>
                      <div className="text-sm font-medium text-[#1A3A8F]">
                        {event.trackingNumber}
                      </div>
                      <div className="text-xs text-[#64748B]">
                        {event.status} {event.location ? `· ${event.location}` : ''}
                      </div>
                    </div>
                    <span className="text-xs text-[#64748B]">{formatDateTime(event.eventTime)}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </PageWrapper>
    </div>
  );
}
