import { Check } from 'lucide-react';
import { formatDateTime } from '../../utils/formatDate';

export function StatusTimeline({ events }) {
  const sorted = [...events].sort(
    (a, b) => new Date(b.eventTime).getTime() - new Date(a.eventTime).getTime()
  );

  return (
    <div className="relative">
      <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-[#E8EEF9]" />
      <div className="flex flex-col gap-6">
        {sorted.map((event, idx) => (
          <div key={idx} className="relative flex items-start gap-4">
            <div className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1A3A8F] text-white">
              <Check size={14} />
            </div>
            <div className="flex-1 rounded-lg bg-[#E8EEF9] p-4">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#1A3A8F]">{event.status}</span>
                <span className="text-xs text-[#64748B]">{formatDateTime(event.eventTime)}</span>
              </div>
              {event.location ? (
                <p className="text-xs text-[#64748B]">{event.location}</p>
              ) : null}
              {event.note ? (
                <p className="mt-1 text-xs text-[#1E293B]">{event.note}</p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
