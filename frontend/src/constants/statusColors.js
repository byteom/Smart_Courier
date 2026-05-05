export const STATUS_COLORS = {
  DRAFT: { bg: '#E8EEF9', text: '#1A3A8F', dot: '#1A3A8F' },
  BOOKED: { bg: '#E3F2FD', text: '#1E88E5', dot: '#1E88E5' },
  PICKED_UP: { bg: '#E3F2FD', text: '#1E88E5', dot: '#1E88E5' },
  IN_TRANSIT: { bg: '#FFF8E1', text: '#FF6F00', dot: '#FFC107' },
  OUT_FOR_DELIVERY: { bg: '#F3E5F5', text: '#7B1FA2', dot: '#7B1FA2' },
  DELIVERED: { bg: '#E8F5E9', text: '#00C853', dot: '#00C853' },
  DELAYED: { bg: '#FFF3E0', text: '#FF6F00', dot: '#FF6F00' },
  FAILED: { bg: '#FFEBEE', text: '#D32F2F', dot: '#D32F2F' },
  RETURNED: { bg: '#FFEBEE', text: '#D32F2F', dot: '#D32F2F' },
};

export const STATUS_LABELS = {
  DRAFT: 'Draft',
  BOOKED: 'Order Placed',
  PICKED_UP: 'Picked Up',
  IN_TRANSIT: 'In Transit',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
  DELAYED: 'Delayed',
  FAILED: 'Failed',
  RETURNED: 'Returned',
};
