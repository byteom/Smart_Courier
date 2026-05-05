import { Package, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#0F2460] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xl font-semibold">
              <Package className="text-[#FFC107]" size={24} />
              <span>SmartCourier</span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              Reliable, tech-driven logistics for every shipment. Track, manage, and deliver with confidence.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-[#FFC107]">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/" className="hover:text-[#FFC107]">Home</Link></li>
              <li><Link to="/track" className="hover:text-[#FFC107]">Track Order</Link></li>
              <li><Link to="/pricing" className="hover:text-[#FFC107]">Pricing</Link></li>
              <li><Link to="/dashboard" className="hover:text-[#FFC107]">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-[#FFC107]">Services</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Domestic Delivery</li>
              <li>Express Shipping</li>
              <li>International</li>
              <li>Hub Management</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-[#FFC107]">Contact</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex items-center gap-2"><Mail size={14} /> support@smartcourier.com</li>
              <li className="flex items-center gap-2"><Phone size={14} /> +1 (800) 555-0199</li>
              <li className="flex items-center gap-2"><MapPin size={14} /> 123 Logistics Way</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          &copy; {new Date().getFullYear()} SmartCourier. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
