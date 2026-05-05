import { STATUS_COLORS, STATUS_LABELS } from '../constants/statusColors';

export function getStatusColor(status) {
  return STATUS_COLORS[status] ?? { bg: '#E8EEF9', text: '#1A3A8F', dot: '#1A3A8F' };
}

export function getStatusLabel(status) {
  return STATUS_LABELS[status] ?? status;
}
