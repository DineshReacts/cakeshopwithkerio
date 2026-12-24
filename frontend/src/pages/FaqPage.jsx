const FAQS = [
  {
    q: 'Do you offer eggless cakes?',
    a: 'Yes! All our signature, classic, and celebration cakes are available in 100% eggless variants. Just mention your preference in the checkout instructions.',
  },
  {
    q: 'Where do you deliver?',
    a: 'We deliver across Vellore, Katpadi, Gandhi Nagar, Sathuvachari, and nearby areas. Orders above ₹1,000 qualify for free delivery.',
  },
  {
    q: 'How far in advance should I order a custom or wedding cake?',
    a: 'For custom theme cakes, we recommend ordering at least 24 hours in advance. For multi-tier wedding cakes, please order 3–5 days ahead.',
  },
  {
    q: 'Are your sweets made with pure ghee?',
    a: 'Yes, our traditional sweets including Laddu, Mysore Pak, and Badusha are prepared using pure cow ghee.',
  },
  {
    q: 'How can I track or modify my order?',
    a: 'Once your order is confirmed, you will receive a unique Order ID (e.g., GS-YYYYMMDD-XXXXXX). You can reach us on WhatsApp or phone with your Order ID for any updates.',
  },
];

export default function FaqPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C]">
          Help Center
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mt-2">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="bg-white rounded-2xl p-6 border border-[#4A2C2A]/10 shadow-sm"
          >
            <h2 className="font-serif text-lg font-bold text-[#4A2C2A]">
              {item.q}
            </h2>
            <p className="text-sm text-[#4A2C2A]/75 mt-2 leading-relaxed">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
