import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG } from '../data/shopConfig';

export default function CartPage() {
  const { items, subtotal, deliveryFee, total, updateQuantity, removeFromCart } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-[#FDE8F0] text-[#4A2C2A] flex items-center justify-center mx-auto mb-5">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#4A2C2A]">
          Your Cart is Empty
        </h1>
        <p className="text-[#4A2C2A]/70 mt-2 mb-8">
          Explore our freshly baked cakes and traditional Vellore sweets to get
          started.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/cakes"
            className="px-6 py-3 rounded-full bg-[#4A2C2A] text-white text-sm font-semibold hover:bg-[#331C1B] transition-colors"
          >
            Browse Cakes
          </Link>
          <Link
            to="/sweets"
            className="px-6 py-3 rounded-full bg-white text-[#4A2C2A] border border-[#4A2C2A]/20 text-sm font-semibold hover:bg-[#FDE8F0] transition-colors"
          >
            Browse Sweets
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mb-8">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.productId}-${item.weight}`}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-[#4A2C2A]/10 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = SHOP_CONFIG.fallbackImage;
                }}
                className="w-24 h-20 rounded-xl object-cover bg-[#F5E9DC] shrink-0"
              />
              <div className="flex-1 min-w-0">
                <Link
                  to={`/product/${item.productId}`}
                  className="font-serif text-lg font-bold text-[#4A2C2A] hover:text-[#C89B3C]"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-[#4A2C2A]/60 mt-0.5">
                  Weight: {item.weight} &bull; ₹{item.price} each
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-2 bg-[#FFF8F0] border border-[#4A2C2A]/15 rounded-full px-2 py-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        item.weight,
                        item.quantity - 1
                      )
                    }
                    className="p-1 rounded-full hover:bg-[#FDE8F0] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(
                        item.productId,
                        item.weight,
                        item.quantity + 1
                      )
                    }
                    className="p-1 rounded-full hover:bg-[#FDE8F0] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="w-20 text-right font-bold text-[#4A2C2A]">
                  ₹{item.price * item.quantity}
                </span>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.productId, item.weight)}
                  className="p-2 text-[#4A2C2A]/50 hover:text-red-600 transition-colors cursor-pointer"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#4A2C2A]/10 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#4A2C2A]">
            Order Summary
          </h2>

          <div className="space-y-2.5 text-sm border-b border-[#4A2C2A]/10 pb-4">
            <div className="flex justify-between">
              <span className="text-[#4A2C2A]/75">Subtotal</span>
              <span className="font-semibold">₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#4A2C2A]/75">Delivery Fee</span>
              <span className="font-semibold">
                {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
              </span>
            </div>
            {subtotal < SHOP_CONFIG.freeDeliveryThreshold && (
              <p className="text-xs text-[#C89B3C]">
                Add ₹{SHOP_CONFIG.freeDeliveryThreshold - subtotal} more for
                free Vellore delivery.
              </p>
            )}
          </div>

          <div className="flex justify-between text-lg font-bold text-[#4A2C2A]">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <Link
            to="/checkout"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#4A2C2A] text-white font-semibold text-sm hover:bg-[#331C1B] transition-colors shadow-md"
          >
            Proceed to Checkout
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
