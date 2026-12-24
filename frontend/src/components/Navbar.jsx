import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X, CakeSlice } from 'lucide-react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/cakes', label: 'Cakes' },
  { to: '/sweets', label: 'Sweets' },
  { to: '/track-order', label: 'Track Order' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8F0]/95 backdrop-blur-md border-b border-[#4A2C2A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            onClick={() => setMobileOpen(false)}
          >
            <span className="w-10 h-10 rounded-full bg-[#4A2C2A] text-[#FFF8F0] flex items-center justify-center shadow-sm group-hover:bg-[#331C1B] transition-colors">
              <CakeSlice className="w-5 h-5 text-[#F8C8DC]" />
            </span>
            <div>
              <span className="block font-serif text-lg sm:text-xl font-bold tracking-tight text-[#4A2C2A]">
                GS CAKES &amp; SWEETS
              </span>
              <span className="block text-[11px] uppercase tracking-widest text-[#4A2C2A]/70">
                Vellore, Tamil Nadu
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#4A2C2A] border-b-2 border-[#C89B3C] pb-1'
                      : 'text-[#4A2C2A]/75 hover:text-[#4A2C2A]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#4A2C2A] text-[#FFF8F0] text-sm font-medium hover:bg-[#331C1B] transition-colors shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 text-[#F8C8DC]" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-bold rounded-full bg-[#F8C8DC] text-[#4A2C2A]">
                  {itemCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-[#4A2C2A] hover:bg-[#FDE8F0] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#4A2C2A]/10 bg-[#FFF8F0] px-4 py-4 space-y-2 animate-fade-in-up">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F8C8DC]/50 text-[#4A2C2A]'
                    : 'text-[#4A2C2A]/80 hover:bg-[#FDE8F0]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
