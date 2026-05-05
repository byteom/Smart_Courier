import { Link, useLocation } from 'react-router-dom';
import { Package, Menu, X, Shield } from 'lucide-react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/authSlice';
import { Button } from '../common/Button';

export function Navbar() {
  const dispatch = useDispatch();
  const { isAuthenticated, isAdmin, user } = useSelector((s) => s.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    dispatch(logout());
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Track', path: '/track' },
    { label: 'Pricing', path: '/pricing' },
    ...(isAuthenticated ? [{ label: 'Dashboard', path: '/dashboard' }] : []),
    ...(isAdmin ? [{ label: 'Admin', path: '/admin', icon: Shield }] : []),
  ];

  return (
    <nav className="sticky top-0 z-40 bg-[#1A3A8F] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-semibold">
          <Package className="text-[#FFC107]" size={28} />
          <span>SmartCourier</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={[
                'text-sm font-medium transition-colors hover:text-[#FFC107]',
                isActive(link.path) ? 'text-[#FFC107]' : 'text-white/90',
              ].join(' ')}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="text-sm text-white/80 transition-colors hover:text-[#FFC107]">
                {user?.fullName}
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="text-white hover:text-[#FFC107]">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-white hover:text-[#FFC107]">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-3 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={[
                  'text-sm font-medium',
                  isActive(link.path) ? 'text-[#FFC107]' : 'text-white/90',
                ].join(' ')}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <Button variant="ghost" size="sm" onClick={() => { handleLogout(); setMenuOpen(false); }} className="justify-start text-white">
                Logout
              </Button>
            ) : (
              <div className="flex flex-col gap-2 pt-2">
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full text-white">Login</Button>
                </Link>
                <Link to="/register" onClick={() => setMenuOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">Get Started</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
