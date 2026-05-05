import { forwardRef } from 'react';

export const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="flex flex-col gap-1">
      {label ? <label className="text-sm font-medium text-[#64748B]">{label}</label> : null}
      <input
        ref={ref}
        className={[
          'w-full rounded-lg border bg-[#E8EEF9] px-4 py-2.5 text-[#1E293B] placeholder-[#94A3B8] outline-none transition-colors focus:border-[#1A3A8F] focus:bg-white',
          error ? 'border-[#D32F2F]' : 'border-transparent',
          className,
        ].join(' ')}
        {...props}
      />
      {error ? <span className="text-xs text-[#D32F2F]">{error}</span> : null}
    </div>
  );
});

Input.displayName = 'Input';
