import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SHOP_CONFIG } from '../data/shopConfig';

export default function Footer() {
  return (
    <footer className="bg-[#331C1B] text-[#FFF8F0]/90 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#F8C8DC] mb-3">
              {SHOP_CONFIG.brandName}
            </h3>
            <p className="text-sm text-[#FFF8F0]/75 leading-relaxed">
              Handcrafted celebration cakes and authentic South Indian sweets
              baked fresh every morning in Vellore using pure ghee and finest
              ingredients.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FFF8F0]/75">
              <li>
                <Link to="/cakes" className="hover:text-[#F8C8DC] transition-colors">
                  Cakes Collection
                </Link>
              </li>
              <li>
                <Link to="/sweets" className="hover:text-[#F8C8DC] transition-colors">
                  Sweets Collection
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#F8C8DC] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F8C8DC] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-[#F8C8DC] transition-colors">
                  Track Order
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#F8C8DC] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Policies
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FFF8F0]/75">
              <li>
                <Link to="/privacy-policy" className="hover:text-[#F8C8DC] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#F8C8DC] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="hover:text-[#F8C8DC] transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/cancellation-refund" className="hover:text-[#F8C8DC] transition-colors">
                  Cancellation &amp; Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-white mb-4">
              Visit Our Bakery
            </h4>
            <ul className="space-y-3 text-sm text-[#FFF8F0]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F8C8DC] shrink-0 mt-0.5" />
                <span>{SHOP_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F8C8DC] shrink-0" />
                <span>{SHOP_CONFIG.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F8C8DC] shrink-0" />
                <span>{SHOP_CONFIG.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#F8C8DC] shrink-0" />
                <span>{SHOP_CONFIG.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF8F0]/60">
          <p>&copy; {new Date().getFullYear()} {SHOP_CONFIG.brandName}. All rights reserved.</p>
          <p>Freshly baked in Vellore, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
