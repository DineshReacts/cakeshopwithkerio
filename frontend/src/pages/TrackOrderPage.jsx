import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, PackageCheck } from 'lucide-react';
import { fetchOrderById } from '../services/api';

const STATUS_LABELS = {
  confirmed: 'Order Confirmed',
  preparing: 'Being Prepared',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default function TrackOrderPage() {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') || '';

  const [orderIdInput, setOrderIdInput] = useState(initialId);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function lookupOrder(idToFind) {
    const trimmed = idToFind.trim().toUpperCase();
    if (!trimmed) {
      setError('Please enter your Order ID.');
      return;
    }

    setLoading(true);
    setError('');
    setOrder(null);
    try {
      const data = await fetchOrderById(trimmed);
      setOrder(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'No order found with that Order ID. Please double-check and try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialId) {
      lookupOrder(initialId);
    }
  }, [initialId]);

  function handleSubmit(e) {
    e.preventDefault();
    lookupOrder(orderIdInput);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C]">
          Order Status
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mt-2">
          Track Your Order
        </h1>
        <p className="text-[#4A2C2A]/75 mt-2">
          Enter the Order ID from your checkout confirmation to view your bakery
          order details.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-5 border border-[#4A2C2A]/10 shadow-sm flex flex-col sm:flex-row gap-3 mb-8"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#4A2C2A]/50 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            placeholder="e.g., GS-20261225-A1B2C3D4"
            className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FFF8F0] border border-[#4A2C2A]/15 text-sm focus:outline-none focus:border-[#4A2C2A]"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-7 py-3 rounded-full bg-[#4A2C2A] text-white text-sm font-semibold hover:bg-[#331C1B] transition-colors disabled:opacity-60 cursor-pointer"
        >
          {loading ? 'Searching...' : 'Track Order'}
        </button>
      </form>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-2xl text-sm">
          {error}
        </div>
      )}

      {order && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#4A2C2A]/10 shadow-md space-y-6 animate-fade-in-up">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#4A2C2A]/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <PackageCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#4A2C2A]/60 font-semibold">
                  Order ID
                </p>
                <p className="font-bold text-lg text-[#4A2C2A]">
                  {order.orderId}
                </p>
              </div>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-[#F8C8DC]/60 text-[#4A2C2A] text-xs font-semibold">
              {STATUS_LABELS[order.status] || order.status}
            </span>
          </div>

          <div className="space-y-3 text-sm border-b border-[#4A2C2A]/10 pb-5">
            {order.items.map((item, idx) => (
              <div
                key={`${item.productId}-${item.weight}-${idx}`}
                className="flex justify-between gap-4"
              >
                <span className="text-[#4A2C2A]/85">
                  {item.name} ({item.weight}) &times; {item.quantity}
                </span>
                <span className="font-semibold text-[#4A2C2A]">
                  ₹{item.lineTotal}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[#4A2C2A]/60 text-xs font-semibold uppercase">
                Delivery Date
              </p>
              <p className="font-semibold text-[#4A2C2A] mt-0.5">
                {order.customer.deliveryDate}
              </p>
            </div>
            <div>
              <p className="text-[#4A2C2A]/60 text-xs font-semibold uppercase">
                Time Slot
              </p>
              <p className="font-semibold text-[#4A2C2A] mt-0.5">
                {order.customer.deliveryTime}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center text-lg font-bold text-[#4A2C2A] pt-4 border-t border-[#4A2C2A]/10">
            <span>Total Paid / Payable</span>
            <span>₹{order.pricing.total}</span>
          </div>
        </div>
      )}
    </div>
  );
}
