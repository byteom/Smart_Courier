const variantStyles = {
  primary:
    'bg-[#FFC107] text-[#1A3A8F] hover:bg-[#FFB300] font-semibold rounded-full',
  secondary:
    'bg-[#1A3A8F] text-white hover:bg-[#142d6e] font-medium rounded-lg',
  ghost:
    'bg-transparent text-[#1A3A8F] hover:bg-[#E8EEF9] font-medium rounded-lg',
  danger:
    'bg-[#D32F2F] text-white hover:bg-[#B71C1C] font-medium rounded-lg',
};

const sizeStyles = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

export function Button({
  variant = 'secondary',
  size = 'md',
  children,
  isLoading,
  className = '',
  disabled,
  ...props
}) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
        variantStyles[variant],
        sizeStyles[size],
        className,
      ].join(' ')}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}
