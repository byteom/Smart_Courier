import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Truck, Shield, Clock, MapPin, BarChart3, ChevronRight } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';

export default function HomePage() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const navigate = useNavigate();

  const handleTrack = (e) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      navigate(`/track/${trackingNumber.trim()}`);
    }
  };

  return (
    <div className="flex flex-col">
      <section className="bg-[#1A3A8F] py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="mb-4 font-sora text-4xl font-semibold md:text-5xl">
            Ship Smarter, Track Faster
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/80">
            Real-time logistics for modern businesses. From booking to delivery, every step is transparent.
          </p>
          <form onSubmit={handleTrack} className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <Input
                placeholder="Enter tracking number"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="h-12 w-full bg-white text-[#1E293B] placeholder-[#94A3B8]"
              />
            </div>
            <Button type="submit" variant="primary" size="lg" className="h-12">
              <Search size={18} className="mr-2" />
              Track Now
            </Button>
          </form>
        </div>
      </section>

      <PageWrapper>
        <section className="mb-16 grid grid-cols-2 gap-4 rounded-xl bg-[#1A3A8F] p-6 text-center text-white md:grid-cols-4 md:p-8">
          <div>
            <div className="text-3xl font-bold text-white">500K+</div>
            <div className="mt-1 text-sm font-medium text-[#FFC107]">Deliveries</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">98%</div>
            <div className="mt-1 text-sm font-medium text-[#FFC107]">On-Time Rate</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">120+</div>
            <div className="mt-1 text-sm font-medium text-[#FFC107]">Cities Covered</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">24/7</div>
            <div className="mt-1 text-sm font-medium text-[#FFC107]">Support</div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-8 text-center font-sora text-2xl font-semibold text-[#1A3A8F] md:text-3xl">
            Why Choose SmartCourier
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Truck, title: 'Fast Delivery', desc: 'Express and domestic options tailored to your timeline.' },
              { icon: Shield, title: 'Secure Handling', desc: 'Fragile packages get special care with real-time monitoring.' },
              { icon: Clock, title: 'Live Tracking', desc: 'Track every milestone from pickup to final delivery.' },
              { icon: MapPin, title: 'Wide Coverage', desc: 'Domestic and international shipping to 120+ cities.' },
              { icon: BarChart3, title: 'Business Insights', desc: 'Dashboard analytics for shipments, costs, and performance.' },
              { icon: ChevronRight, title: 'Easy Booking', desc: 'Book shipments in minutes with an intuitive flow.' },
            ].map((f, i) => (
              <div
                key={i}
                className="rounded-xl bg-white p-6 transition-colors hover:bg-[#E8EEF9]"
                style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8EEF9]">
                  <f.icon size={20} className="text-[#1A3A8F]" />
                </div>
                <h3 className="mb-1 text-base font-semibold text-[#1A3A8F]">{f.title}</h3>
                <p className="text-sm text-[#64748B]">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-8 text-center font-sora text-2xl font-semibold text-[#1A3A8F] md:text-3xl">
            How It Works
          </h2>
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { step: '01', title: 'Book', desc: 'Enter sender, receiver, and package details.' },
              { step: '02', title: 'Pay', desc: 'Authorize payment and get instant confirmation.' },
              { step: '03', title: 'Track', desc: 'Follow live updates as your parcel moves.' },
              { step: '04', title: 'Deliver', desc: 'Receive proof of delivery and close the loop.' },
            ].map((s, i) => (
              <div key={i} className="rounded-xl bg-[#E8EEF9] p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1A3A8F] text-lg font-bold text-[#FFC107]">
                  {s.step}
                </div>
                <h3 className="mb-1 text-base font-semibold text-[#1A3A8F]">{s.title}</h3>
                <p className="text-sm text-[#64748B]">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-8 text-center font-sora text-2xl font-semibold text-[#1A3A8F] md:text-3xl">
            What Our Customers Say
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { name: 'Riya Sharma', role: 'Small Business Owner', text: 'SmartCourier saved us hours every week. The dashboard is clean and tracking is spot on.' },
              { name: 'Amit Verma', role: 'Operations Lead', text: 'We switched from three vendors to one. The express service is reliable and pricing is transparent.' },
              { name: 'Neha Gupta', role: 'E-commerce Manager', text: 'Our customers love the real-time updates. Returns are handled smoothly too.' },
            ].map((t, i) => (
              <div
                key={i}
                className="rounded-xl bg-white p-6"
                style={{ boxShadow: '0 2px 8px rgba(26,58,143,0.08)' }}
              >
                <p className="mb-4 text-sm italic text-[#1E293B]">&ldquo;{t.text}&rdquo;</p>
                <div className="text-sm font-semibold text-[#1A3A8F]">{t.name}</div>
                <div className="text-xs text-[#64748B]">{t.role}</div>
              </div>
            ))}
          </div>
        </section>
      </PageWrapper>
    </div>
  );
}
