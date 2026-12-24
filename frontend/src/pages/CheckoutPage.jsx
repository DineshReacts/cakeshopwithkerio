import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { submitOrder } from '../services/api';

const TIME_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 3:00 PM',
  '3:00 PM – 6:00 PM',
  '6:00 PM – 9:00 PM',
];

export default function CheckoutPage() {
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();

  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    address: '',
    deliveryDate: today,
    deliveryTime: TIME_SLOTS[0],
    instructions: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (items.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        items: items.map((item) => ({
          productId: item.productId,
          weight: item.weight,
          quantity: item.quantity,
        })),
        customer: form,
      };
      const order = await submitOrder(payload);
      setConfirmedOrder(order);
      clearCart();
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Could not place your order. Please check your details and try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#4A2C2A]/10 shadow-lg text-center space-y-5 animate-fade-in-up">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-[#4A2C2A]">
            Order Confirmed!
          </h1>
          <p className="text-[#4A2C2A]/75">
            Thank you, <span className="font-semibold">{confirmedOrder.customer.name}</span>.
            Our Vellore bakery team has received your order.
          </p>

          <div className="bg-[#FFF8F0] rounded-2xl p-5 border border-[#4A2C2A]/10">
            <p className="text-xs uppercase tracking-wider text-[#4A2C2A]/60 font-semibold">
              Your Order ID
            </p>
            <p className="text-2xl font-bold text-[#4A2C2A] mt-1 tracking-wide">
              {confirmedOrder.orderId}
            </p>
          </div>

          <div className="text-left text-sm space-y-2 border-t border-[#4A2C2A]/10 pt-5">
            <div className="flex justify-between">
              <span className="text-[#4A2C2A]/70">Delivery Date</span>
              <span className="font-semibold">{confirmedOrder.customer.deliveryDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4A2C2A]/70">Time Slot</span>
              <span className="font-semibold">{confirmedOrder.customer.deliveryTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4A2C2A]/70">Total Amount</span>
              <span className="font-bold text-[#4A2C2A]">
                ₹{confirmedOrder.pricing.total}
              </span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <Link
              to={`/track-order?id=${encodeURIComponent(confirmedOrder.orderId)}`}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#F8C8DC]/70 text-[#4A2C2A] text-sm font-semibold hover:bg-[#F8C8DC] transition-colors"
            >
              Track This Order
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#4A2C2A] text-white text-sm font-semibold hover:bg-[#331C1B] transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#4A2C2A]">
          No Items to Checkout
        </h1>
        <Link
          to="/cakes"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-[#4A2C2A] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Browse Cakes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-[#4A2C2A]/10 shadow-sm space-y-5"
        >
          <h2 className="font-serif text-xl font-bold text-[#4A2C2A]">
            Delivery Details
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
                Customer Name *
              </label>
              <input
                type="text"
                name="name"
                required
                minLength={2}
                maxLength={100}
                value={form.name}
                onChange={handleChange}
                placeholder="e.g., Priya Sundaram"
                className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                name="mobile"
                required
                minLength={10}
                maxLength={20}
                value={form.mobile}
                onChange={handleChange}
                placeholder="10-digit mobile (or +91...)"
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
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
              Delivery Address (Vellore) *
            </label>
            <textarea
              name="address"
              required
              minLength={10}
              maxLength={500}
              rows={3}
              value={form.address}
              onChange={handleChange}
              placeholder="House/Flat No, Street, Landmark, Area in Vellore"
              className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
                Delivery Date *
              </label>
              <input
                type="date"
                name="deliveryDate"
                required
                min={today}
                value={form.deliveryDate}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
                Delivery Time Slot *
              </label>
              <select
                name="deliveryTime"
                value={form.deliveryTime}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm bg-white focus:outline-none focus:border-[#4A2C2A]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A2C2A]/80 mb-1.5">
              Special Cake Instructions (Optional)
            </label>
            <textarea
              name="instructions"
              rows={2}
              maxLength={500}
              value={form.instructions}
              onChange={handleChange}
              placeholder="Message on cake, eggless preference, color theme, etc."
              className="w-full px-4 py-2.5 rounded-xl border border-[#4A2C2A]/20 text-sm focus:outline-none focus:border-[#4A2C2A]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-full bg-[#4A2C2A] text-white font-semibold text-sm hover:bg-[#331C1B] transition-colors disabled:opacity-60 cursor-pointer"
          >
            {submitting ? 'Placing Order...' : `Place Order — ₹${total}`}
          </button>
        </form>

        <div className="bg-white rounded-3xl p-6 border border-[#4A2C2A]/10 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#4A2C2A]">
            Your Items ({items.length})
          </h2>
          <div className="space-y-3 border-b border-[#4A2C2A]/10 pb-4 text-sm">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.weight}`}
                className="flex justify-between gap-2"
              >
                <span className="text-[#4A2C2A]/80">
                  {item.name} ({item.weight}) &times; {item.quantity}
                </span>
                <span className="font-semibold">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#4A2C2A]/75">Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4A2C2A]/75">Delivery</span>
              <span>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-[#4A2C2A] pt-2 border-t border-[#4A2C2A]/10">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
