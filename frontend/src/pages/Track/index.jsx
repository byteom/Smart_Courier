import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Search, Package, AlertCircle } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Spinner } from '../../components/common/Spinner';
import { StatusTimeline } from '../../components/ui/StatusTimeline';
import { fetchTrackingTimelineThunk, clearTracking } from '../../redux/trackingSlice';
import { Badge } from '../../components/common/Badge';
import { getStatusColor, getStatusLabel } from '../../utils/getStatusColor';

export default function TrackPage() {
  const { trackingNumber: paramTracking } = useParams();
  const [input, setInput] = useState(paramTracking || '');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { timeline: data, timelineStatus, key: trackedKey } = useSelector((s) => s.tracking);

  const activeTracking = paramTracking?.trim() || '';
  useEffect(() => {
    if (!activeTracking) {
      dispatch(clearTracking());
      return;
    }
    dispatch(fetchTrackingTimelineThunk(activeTracking));
  }, [activeTracking, dispatch]);

  const isLoading = timelineStatus === 'loading' && trackedKey === activeTracking;
  const isError = timelineStatus === 'failed' && trackedKey === activeTracking;

  const handleSearch = (e) => {
    e.preventDefault();
    const val = input.trim();
    if (val) navigate(`/track/${val}`);
  };

  const latestStatus = data?.events?.[0]?.status;
  const color = latestStatus ? getStatusColor(latestStatus) : undefined;

  return (
    <PageWrapper>
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-center font-sora text-2xl font-semibold text-[#1A3A8F] md:text-3xl">
          Track Your Shipment
        </h1>

        <form onSubmit={handleSearch} className="mb-8 flex gap-3">
          <div className="flex-1">
            <Input
              placeholder="Enter tracking number"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="h-12"
            />
          </div>
          <Button type="submit" variant="primary" size="lg" className="h-12">
            <Search size={18} className="mr-2" />
            Track
          </Button>
        </form>

        {isLoading && (
          <div className="py-12">
            <Spinner size={32} />
          </div>
        )}

        {isError && (
          <div className="flex flex-col items-center gap-2 rounded-xl bg-[#FFEBEE] p-8 text-center text-[#D32F2F]">
            <AlertCircle size={32} />
            <p className="font-medium">Tracking number not found.</p>
            <p className="text-sm">Please check your number and try again.</p>
          </div>
        )}

        {data && !isLoading && !isError && trackedKey === activeTracking && (
          <div className="rounded-xl bg-white p-6" style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8EEF9]">
                  <Package size={20} className="text-[#1A3A8F]" />
                </div>
                <div>
                  <p className="text-sm text-[#64748B]">Tracking Number</p>
                  <p className="text-base font-semibold text-[#1A3A8F]">{data.trackingNumber}</p>
                </div>
              </div>
              {color && latestStatus && (
                <Badge bg={color.bg} text={color.text}>
                  {getStatusLabel(latestStatus)}
                </Badge>
              )}
            </div>

            <h3 className="mb-4 text-sm font-semibold text-[#1A3A8F]">Shipment Timeline</h3>
            {data.events.length > 0 ? (
              <StatusTimeline events={data.events} />
            ) : (
              <p className="text-sm text-[#64748B]">No tracking events available yet.</p>
            )}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
