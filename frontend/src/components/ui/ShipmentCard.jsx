import { Package, ArrowRight, Calendar } from 'lucide-react';
import { Badge } from '../common/Badge';
import { getStatusColor, getStatusLabel } from '../../utils/getStatusColor';
import { formatDate } from '../../utils/formatDate';

export function ShipmentCard({ shipment, onClick }) {
  const color = getStatusColor(shipment.status);

  return (
    <div
      onClick={onClick}
      className="cursor-pointer rounded-xl bg-white p-5 shadow-sm transition-colors hover:bg-[#E8EEF9]"
      style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}
    >
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8EEF9]">
            <Package size={20} className="text-[#1A3A8F]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1A3A8F]">{shipment.trackingNumber}</p>
            <p className="text-xs text-[#64748B]">{shipment.serviceType}</p>
          </div>
        </div>
        <Badge bg={color.bg} text={color.text}>
          {getStatusLabel(shipment.status)}
        </Badge>
      </div>

      <div className="mb-3 flex items-center gap-2 text-xs text-[#64748B]">
        <Calendar size={14} />
        <span>{formatDate(shipment.createdAt)}</span>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-1 text-[#1E293B]">
          <span className="font-medium">{shipment.senderAddress.city}</span>
          <ArrowRight size={14} className="text-[#64748B]" />
          <span className="font-medium">{shipment.receiverAddress.city}</span>
        </div>
        <span className="font-semibold text-[#1A3A8F]">₹{shipment.chargeAmount.toFixed(2)}</span>
      </div>
    </div>
  );
}
