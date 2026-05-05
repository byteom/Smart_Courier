import { useNavigate } from 'react-router-dom';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { PricingCard } from '../../components/ui/PricingCard';

const plans = [
  {
    title: 'Domestic Standard',
    price: '₹9',
    period: 'shipment',
    features: [
      'Delivery within 3-5 business days',
      'Real-time tracking',
      'Email notifications',
      'Standard support',
    ],
  },
  {
    title: 'Express',
    price: '₹19',
    period: 'shipment',
    features: [
      'Delivery within 1-2 business days',
      'Real-time tracking',
      'SMS + Email notifications',
      'Priority support',
      'Free pickup scheduling',
    ],
    recommended: true,
  },
  {
    title: 'International',
    price: '₹49',
    period: 'shipment',
    features: [
      'Delivery within 5-10 business days',
      'Customs documentation help',
      'Real-time tracking',
      'Dedicated account manager',
      'Insurance included',
    ],
  },
];

export default function PricingPage() {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="mb-3 font-sora text-3xl font-semibold text-[#1A3A8F]">Simple, Transparent Pricing</h1>
          <p className="text-[#64748B]">Choose the plan that fits your shipping needs. No hidden fees.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard
              key={plan.title}
              {...plan}
              ctaLabel="Get Started"
              onCta={() => navigate('/register')}
            />
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
