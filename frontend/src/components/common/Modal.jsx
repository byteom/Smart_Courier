import { X } from 'lucide-react';

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          {title ? <h3 className="text-lg font-semibold text-[#1A3A8F]">{title}</h3> : <div />}
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-[#64748B] hover:bg-[#E8EEF9] hover:text-[#1A3A8F]"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
