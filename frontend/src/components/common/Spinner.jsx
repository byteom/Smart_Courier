export function Spinner({ size = 24, className = '' }) {
  return (
    <div className={['flex items-center justify-center', className].join(' ')}>
      <div
        className="animate-spin rounded-full border-2 border-[#E8EEF9] border-t-[#1A3A8F]"
        style={{ width: size, height: size }}
      />
    </div>
  );
}
