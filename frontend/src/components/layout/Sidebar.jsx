import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Truck, Users, Warehouse, FileText } from 'lucide-react';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/deliveries', label: 'Deliveries', icon: Truck },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/hubs', label: 'Hubs', icon: Warehouse },
  { to: '/admin/reports', label: 'Reports', icon: FileText },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 shrink-0 bg-[#E8EEF9] p-4">
      <div className="mb-6 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
        Admin Panel
      </div>
      <nav className="flex flex-col gap-1">
        {links.map((link) => {
          const active = location.pathname === link.to || (link.to !== '/admin' && location.pathname.startsWith(link.to));
          return (
            <Link
              key={link.to}
              to={link.to}
              className={[
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                active
                  ? 'bg-[#1A3A8F] text-white'
                  : 'text-[#1A3A8F] hover:bg-white',
              ].join(' ')}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
