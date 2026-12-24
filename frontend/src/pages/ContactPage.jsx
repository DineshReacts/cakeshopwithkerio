import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, CheckCircle2 } from 'lucide-react';
import { SHOP_CONFIG } from '../data/shopConfig';
import { submitContactMessage } from '../services/api';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setSubmitting(true);
    try {
      const res = await submitContactMessage(form);
      setSuccessMsg(res.message);
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to send message. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello GS CAKES & SWEETS! I would like to inquire about an order.'
  )}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C]">
          Get in Touch
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mt-2">
          Contact GS CAKES &amp; SWEETS
        </h1>
        <p className="text-[#4A2C2A]/75 mt-2">
          Have a custom cake idea or bulk sweet box inquiry in Vellore? Send us
          a message or reach us on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-3xl p-6 border border-[#4A2C2A]/10 shadow-sm space-y-5">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif font-bold text-[#4A2C2A]">
                  Vellore Bakery
                </h3>
                <p className="text-sm text-[#4A2C2A]/75 mt-1">
                  {SHOP_CONFIG.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif font-bold text-[#4A2C2A]">Phone</h3>
                <p className="text-sm text-[#4A2C2A]/75 mt-1">
                  {SHOP_CONFIG.phone}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="w-5 h-5 text-[#C89B3C] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif font-bold text-[#4A2C2A]">Email</h3>
                <p className="text-sm text-[#4A2C2A]/75 mt-1">
                  {SHOP_CONFIG.email}
                </p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 bg-white rounded-3xl p-6 sm:p-8 border border-[#4A2C2A]/10 shadow-sm space-y-5"
        >
          <h2 className="font-serif text-2xl font-bold text-[#4A2C2A]">
            Send Us a Message
          </h2>

          {successMsg && (
            <div className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
                Your Name *
              </label>
              <input
                type="text"
                name="name"
                required
                minLength={2}
                maxLength={100}
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
                Phone (Optional)
              </label>
              <input
                type="tel"
                name="phone"
                maxLength={20}
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              required
              maxLength={254}
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
              Message *
            </label>
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={2000}
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your cake or sweets requirement..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3.5 rounded-full bg-[#4A2C2A] text-white font-semibold text-sm hover:bg-[#331C1B] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}
