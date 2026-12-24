import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Award, Truck, HeartHandshake } from 'lucide-react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function loadFeatured(isCancelled = () => false) {
    setLoading(true);
    setError('');
    fetchProducts({ featured: 'true' })
      .then((data) => {
        if (!isCancelled()) setFeatured(data);
      })
      .catch(() => {
        if (!isCancelled()) {
          setFeatured([]);
          setError('Unable to load featured items right now. Please try again.');
        }
      })
      .finally(() => {
        if (!isCancelled()) setLoading(false);
      });
  }

  useEffect(() => {
    let cancelled = false;
    loadFeatured(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF8F0] via-[#FDE8F0]/60 to-[#F5E9DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8C8DC]/60 text-[#4A2C2A] text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
              Vellore's Artisanal Bakery &amp; Sweet House
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#4A2C2A] leading-tight">
              Baked with Love, <br />
              <span className="text-[#C89B3C]">Crafted for</span> Celebrations
            </h1>
            <p className="text-base sm:text-lg text-[#4A2C2A]/80 max-w-xl leading-relaxed">
              From velvety Chocolate Truffle and custom wedding cakes to
              pure-ghee Mysore Pak and melt-in-the-mouth Kaju Katli — freshly
              prepared every morning in Vellore.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/cakes"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#4A2C2A] text-[#FFF8F0] font-semibold text-sm hover:bg-[#331C1B] transition-all shadow-md"
              >
                Explore Cakes
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/sweets"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#4A2C2A] border border-[#4A2C2A]/20 font-semibold text-sm hover:bg-[#FDE8F0] transition-all"
              >
                Explore Sweets
              </Link>
            </div>
          </div>

          <div className="relative animate-fade-in-up">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85"
                alt="Signature Chocolate Truffle Cake at GS Cakes & Sweets"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-5 -left-5 bg-white px-6 py-4 rounded-2xl shadow-lg border border-[#4A2C2A]/10">
              <p className="text-xs uppercase tracking-wider text-[#4A2C2A]/60 font-semibold">
                Same-Day Delivery
              </p>
              <p className="font-serif text-lg font-bold text-[#4A2C2A]">
                Across Vellore
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Award,
              title: '100% Fresh & Pure Ghee',
              desc: 'No preservatives. Every cake and sweet is made fresh in small batches.',
            },
            {
              icon: Truck,
              title: 'Vellore Doorstep Delivery',
              desc: 'Free delivery on orders above ₹1,000 across Katpadi & Vellore.',
            },
            {
              icon: HeartHandshake,
              title: 'Custom Celebration Cakes',
              desc: 'Personalized birthday, wedding, and theme cakes made to order.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 border border-[#4A2C2A]/10 shadow-sm flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FDE8F0] text-[#4A2C2A] flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#4A2C2A]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4A2C2A]/70 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C]">
              Customer Favorites
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mt-1">
              Signature Cakes &amp; Sweets
            </h2>
          </div>
          <Link
            to="/cakes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A2C2A] hover:text-[#C89B3C] transition-colors"
          >
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-2xl text-sm flex flex-wrap items-center justify-between gap-3 mb-6">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => loadFeatured()}
              className="px-4 py-1.5 rounded-full bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl bg-[#F5E9DC] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
