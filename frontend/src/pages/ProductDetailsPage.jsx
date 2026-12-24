import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Leaf } from 'lucide-react';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG } from '../data/shopConfig';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setQuantity(1);
    fetchProductById(id)
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
        if (data.weights && data.weights.length > 0) {
          setSelectedWeight(data.weights[0]);
        } else {
          setSelectedWeight({ label: data.weight, price: data.price });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProduct(null);
          setError('Product not found.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="h-96 rounded-3xl bg-[#F5E9DC] animate-pulse" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#4A2C2A]">
          {error || 'Product not found'}
        </h1>
        <Link
          to="/cakes"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-[#4A2C2A] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Link>
      </div>
    );
  }

  const currentPrice = selectedWeight ? selectedWeight.price : product.price;
  const currentWeight = selectedWeight ? selectedWeight.label : product.weight;

  function handleAddToCart() {
    addToCart(product, currentWeight, currentPrice, quantity);
    setAdded(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        to={product.category === 'Sweets' ? '/sweets' : '/cakes'}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#4A2C2A]/75 hover:text-[#4A2C2A] mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {product.category}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-[#F5E9DC] shadow-lg border border-[#4A2C2A]/10">
          <img
            src={product.image}
            alt={product.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = SHOP_CONFIG.fallbackImage;
            }}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#F8C8DC]/60 text-[#4A2C2A] text-xs font-semibold">
              {product.subCategory || product.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mt-3">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-[#4A2C2A] mt-3">
              ₹{currentPrice}{' '}
              <span className="text-sm font-normal text-[#4A2C2A]/60">
                / {currentWeight}
              </span>
            </p>
          </div>

          <p className="text-[#4A2C2A]/80 leading-relaxed">
            {product.description}
          </p>

          {product.egglessAvailable && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200">
              <Leaf className="w-4 h-4" />
              100% Eggless / Vegetarian option available
            </div>
          )}

          {product.weights && product.weights.length > 0 && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A2C2A]/70 mb-2.5">
                Select Weight
              </label>
              <div className="flex flex-wrap gap-3">
                {product.weights.map((w) => (
                  <button
                    key={w.label}
                    type="button"
                    onClick={() => setSelectedWeight(w)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                      currentWeight === w.label
                        ? 'bg-[#4A2C2A] text-white border-[#4A2C2A]'
                        : 'bg-white text-[#4A2C2A] border-[#4A2C2A]/20 hover:bg-[#FDE8F0]'
                    }`}
                  >
                    {w.label} — ₹{w.price}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A2C2A]/70 mb-2.5">
              Quantity
            </label>
            <div className="inline-flex items-center gap-4 bg-white border border-[#4A2C2A]/20 rounded-full px-3 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-1.5 rounded-full hover:bg-[#FDE8F0] text-[#4A2C2A] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-semibold text-[#4A2C2A]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                className="p-1.5 rounded-full hover:bg-[#FDE8F0] text-[#4A2C2A] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={handleAddToCart}
              className={`inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm transition-all shadow-md cursor-pointer ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#4A2C2A] text-[#FFF8F0] hover:bg-[#331C1B]'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart — ₹{currentPrice * quantity}
                </>
              )}
            </button>

            <Link
              to="/cart"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-[#4A2C2A] border border-[#4A2C2A]/20 font-semibold text-sm hover:bg-[#FDE8F0] transition-all"
            >
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
