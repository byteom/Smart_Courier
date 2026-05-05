export function Badge({ children, bg = '#E8EEF9', text = '#1A3A8F', className = '' }) {
  return (
    <span
      className={['inline-flex items-center rounded-full px-3 py-1 text-xs font-medium', className].join(' ')}
      style={{ backgroundColor: bg, color: text }}
    >
      {children}
    </span>
  );
}
