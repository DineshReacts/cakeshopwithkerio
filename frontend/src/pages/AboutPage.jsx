import { Link } from 'react-router-dom';
import { Award, Heart, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C]">
          Our Story
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#4A2C2A] mt-2">
          Crafting Sweet Memories in Vellore
        </h1>
        <p className="text-[#4A2C2A]/75 mt-4 leading-relaxed">
          GS CAKES &amp; SWEETS began with a simple promise: to bring together
          artisanal European-style celebration cakes and authentic South Indian
          pure-ghee sweets under one roof in Vellore, Tamil Nadu.
        </p>
      </div>

      <div className="aspect-[16/7] rounded-3xl overflow-hidden shadow-lg border border-[#4A2C2A]/10">
        <img
          src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=80"
          alt="Inside GS Cakes & Sweets Bakery"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: Sparkles,
            title: 'Fresh Every Morning',
            text: 'Our sponges are baked daily and our sweets are prepared in small batches with zero artificial preservatives.',
          },
          {
            icon: Award,
            title: 'Finest Ingredients',
            text: 'We use pure cow ghee, rich couverture chocolate, farm-fresh cream, and whole cashews.',
          },
          {
            icon: Heart,
            title: 'Made for Celebrations',
            text: 'From intimate birthdays to grand Vellore weddings, every order receives personal care.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-white rounded-2xl p-6 border border-[#4A2C2A]/10 shadow-sm"
          >
            <item.icon className="w-6 h-6 text-[#C89B3C] mb-3" />
            <h3 className="font-serif text-lg font-bold text-[#4A2C2A]">
              {item.title}
            </h3>
            <p className="text-sm text-[#4A2C2A]/75 mt-2 leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center pt-4">
        <Link
          to="/cakes"
          className="inline-flex items-center px-8 py-3.5 rounded-full bg-[#4A2C2A] text-white font-semibold text-sm hover:bg-[#331C1B] transition-colors"
        >
          Explore Our Menu
        </Link>
      </div>
    </div>
  );
}
