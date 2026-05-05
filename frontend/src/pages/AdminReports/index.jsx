import { useEffect } from 'react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Sidebar } from '../../components/layout/Sidebar';
import { Spinner } from '../../components/common/Spinner';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminReportsThunk } from '../../redux/adminSlice';
import { formatDateTime } from '../../utils/formatDate';
import { FileText, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

export default function AdminReportsPage() {
  const dispatch = useDispatch();
  const { reports: report, reportsStatus } = useSelector((s) => s.admin);
  const isLoading = reportsStatus === 'loading';

  useEffect(() => {
    dispatch(fetchAdminReportsThunk());
  }, [dispatch]);

  return (
    <div className="flex flex-1">
      <Sidebar />
      <PageWrapper>
        <h1 className="mb-6 font-sora text-2xl font-semibold text-[#1A3A8F]">Reports</h1>

        {isLoading && <Spinner size={32} />}

        {report && (
          <>
            <div className="mb-4 flex items-center gap-2 text-sm text-[#64748B]">
              <FileText size={16} />
              <span>{report.title}</span>
              <span className="ml-2 text-xs">Generated {formatDateTime(report.generatedAt)}</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl bg-white p-5" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
                <div className="mb-2 flex items-center gap-2 text-sm text-[#64748B]">
                  <TrendingUp size={16} className="text-[#1A3A8F]" />
                  Total Deliveries
                </div>
                <div className="text-2xl font-bold text-[#1A3A8F]">{report.totalDeliveries}</div>
              </div>
              <div className="rounded-xl bg-white p-5" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
                <div className="mb-2 flex items-center gap-2 text-sm text-[#64748B]">
                  <CheckCircle size={16} className="text-[#00C853]" />
                  Delivered
                </div>
                <div className="text-2xl font-bold text-[#00C853]">{report.deliveredCount}</div>
              </div>
              <div className="rounded-xl bg-white p-5" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
                <div className="mb-2 flex items-center gap-2 text-sm text-[#64748B]">
                  <AlertTriangle size={16} className="text-[#FF6F00]" />
                  Delayed
                </div>
                <div className="text-2xl font-bold text-[#FF6F00]">{report.delayedCount}</div>
              </div>
              <div className="rounded-xl bg-white p-5" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
                <div className="mb-2 flex items-center gap-2 text-sm text-[#64748B]">
                  <TrendingUp size={16} className="text-[#1E88E5]" />
                  Total Revenue
                </div>
                <div className="text-2xl font-bold text-[#1A3A8F]">₹{report.totalRevenue.toFixed(2)}</div>
              </div>
            </div>
          </>
        )}
      </PageWrapper>
    </div>
  );
}
