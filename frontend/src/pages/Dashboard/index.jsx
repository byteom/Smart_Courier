import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Package, Plus, MapPin } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Spinner } from '../../components/common/Spinner';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { ShipmentCard } from '../../components/ui/ShipmentCard';
import { CreateShipmentModal } from '../../components/ui/CreateShipmentModal';
import { Modal } from '../../components/common/Modal';
import { fetchMyDeliveriesThunk, fetchDeliveryByIdThunk, clearCurrentShipment } from '../../redux/deliverySlice';
import { setStatusFilter, setSelectedShipmentId } from '../../redux/shipmentUiSlice';
import { getStatusColor, getStatusLabel } from '../../utils/getStatusColor';
import { formatDate } from '../../utils/formatDate';

const statusFilters = [
  'ALL',
  'BOOKED',
  'PICKED_UP',
  'IN_TRANSIT',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'DELAYED',
];

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { myList: shipments, myListStatus, currentShipment, currentId } = useSelector((s) => s.delivery);
  const { statusFilter, selectedShipmentId } = useSelector((s) => s.shipmentUi);
  const [createOpen, setCreateOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchMyDeliveriesThunk());
  }, [dispatch]);

  useEffect(() => {
    if (selectedShipmentId) {
      dispatch(fetchDeliveryByIdThunk(selectedShipmentId));
    } else {
      dispatch(clearCurrentShipment());
    }
  }, [selectedShipmentId, dispatch]);

  const isLoading = myListStatus === 'loading';
  const selectedShipment =
    selectedShipmentId && currentId === selectedShipmentId ? currentShipment : null;

  const filtered =
    statusFilter === 'ALL'
      ? shipments
      : shipments?.filter((s) => s.status === statusFilter);

  return (
    <PageWrapper>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-sora text-2xl font-semibold text-[#1A3A8F]">My Shipments</h1>
          <p className="text-sm text-[#64748B]">Manage and track all your deliveries</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setCreateOpen(true)}>
          <Plus size={16} className="mr-1" />
          Create Shipment
        </Button>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {statusFilters.map((status) => (
          <button
            key={status}
            onClick={() => dispatch(setStatusFilter(status))}
            className={[
              'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
              statusFilter === status
                ? 'bg-[#1A3A8F] text-white'
                : 'bg-[#E8EEF9] text-[#1A3A8F] hover:bg-[#d6dfef]',
            ].join(' ')}
          >
            {status === 'ALL' ? 'All' : getStatusLabel(status)}
          </button>
        ))}
      </div>

      {isLoading && <Spinner size={32} className="py-12" />}

      {!isLoading && filtered && filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl bg-[#E8EEF9] py-16 text-center">
          <Package size={40} className="mb-3 text-[#1A3A8F]" />
          <p className="text-base font-medium text-[#1A3A8F]">No shipments found</p>
          <p className="text-sm text-[#64748B]">Create your first delivery to get started.</p>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered?.map((shipment) => (
          <ShipmentCard
            key={shipment.id}
            shipment={shipment}
            onClick={() => dispatch(setSelectedShipmentId(shipment.id))}
          />
        ))}
      </div>

      <CreateShipmentModal isOpen={createOpen} onClose={() => setCreateOpen(false)} />

      <Modal
        isOpen={!!selectedShipmentId}
        onClose={() => dispatch(setSelectedShipmentId(null))}
        title="Shipment Details"
      >
        {selectedShipment ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#64748B]">Tracking</span>
              <span className="text-sm font-semibold text-[#1A3A8F]">{selectedShipment.trackingNumber}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#64748B]">Status</span>
              <Badge bg={getStatusColor(selectedShipment.status).bg} text={getStatusColor(selectedShipment.status).text}>
                {getStatusLabel(selectedShipment.status)}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#64748B]">Service</span>
              <span className="text-sm font-medium text-[#1E293B]">{selectedShipment.serviceType}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#64748B]">Created</span>
              <span className="text-sm font-medium text-[#1E293B]">{formatDate(selectedShipment.createdAt)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#64748B]">Charge</span>
              <span className="text-sm font-semibold text-[#1A3A8F]">₹{selectedShipment.chargeAmount.toFixed(2)}</span>
            </div>

            <div className="rounded-lg bg-[#E8EEF9] p-4">
              <p className="mb-1 text-xs font-semibold uppercase text-[#64748B]">Sender</p>
              <p className="text-sm font-medium text-[#1E293B]">{selectedShipment.senderAddress.contactName}</p>
              <p className="text-xs text-[#64748B]">
                {selectedShipment.senderAddress.line1}, {selectedShipment.senderAddress.city}, {selectedShipment.senderAddress.state}
              </p>
            </div>

            <div className="rounded-lg bg-[#E8EEF9] p-4">
              <p className="mb-1 text-xs font-semibold uppercase text-[#64748B]">Receiver</p>
              <p className="text-sm font-medium text-[#1E293B]">{selectedShipment.receiverAddress.contactName}</p>
              <p className="text-xs text-[#64748B]">
                {selectedShipment.receiverAddress.line1}, {selectedShipment.receiverAddress.city}, {selectedShipment.receiverAddress.state}
              </p>
            </div>

            <div className="rounded-lg bg-[#E8EEF9] p-4">
              <p className="mb-1 text-xs font-semibold uppercase text-[#64748B]">Package</p>
              <p className="text-sm text-[#1E293B]">{selectedShipment.packageDetails.description}</p>
              <p className="text-xs text-[#64748B]">
                {selectedShipment.packageDetails.weightKg} kg &middot; {selectedShipment.packageDetails.lengthCm}x
                {selectedShipment.packageDetails.widthCm}x{selectedShipment.packageDetails.heightCm} cm
                {selectedShipment.packageDetails.fragile ? ' &middot; Fragile' : ''}
              </p>
            </div>

            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              onClick={() => {
                dispatch(setSelectedShipmentId(null));
                navigate(`/track/${encodeURIComponent(selectedShipment.trackingNumber)}`);
              }}
            >
              <MapPin size={16} className="mr-1" />
              Track this shipment
            </Button>
          </div>
        ) : (
          <Spinner size={24} />
        )}
      </Modal>
    </PageWrapper>
  );
}
