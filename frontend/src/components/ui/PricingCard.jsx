import { Check } from 'lucide-react';

export function PricingCard({
  title,
  price,
  period,
  features,
  recommended,
  ctaLabel = 'Choose Plan',
  onCta,
}) {
  return (
    <div
      className={[
        'relative rounded-xl bg-white p-6 transition-transform hover:-translate-y-1',
        recommended ? 'border-2 border-[#FFC107]' : 'border border-transparent',
      ].join(' ')}
      style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}
    >
      {recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#FFC107] px-3 py-1 text-xs font-bold text-[#1A3A8F]">
          Recommended
        </div>
      )}

      <h3 className="mb-2 text-lg font-semibold text-[#1A3A8F]">{title}</h3>
      <div className="mb-4 flex items-baseline gap-1">
        <span className="text-3xl font-bold text-[#1A3A8F]">{price}</span>
        <span className="text-sm text-[#64748B]">/{period}</span>
      </div>

      <ul className="mb-6 space-y-2">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-[#1E293B]">
            <Check size={16} className="mt-0.5 shrink-0 text-[#00C853]" />
            {feature}
          </li>
        ))}
      </ul>

      <button
        onClick={onCta}
        className={[
          'w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors',
          recommended
            ? 'bg-[#FFC107] text-[#1A3A8F] hover:bg-[#FFB300]'
            : 'bg-[#1A3A8F] text-white hover:bg-[#142d6e]',
        ].join(' ')}
      >
        {ctaLabel}
      </button>
    </div>
  );
}
