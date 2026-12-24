import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { SHOP_CONFIG } from '../data/shopConfig';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleQuickAdd(e) {
    e.preventDefault();
    addToCart(product, product.weight, product.price, 1);
    setAdded(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#4A2C2A]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-[4/3] overflow-hidden bg-[#F5E9DC]"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = SHOP_CONFIG.fallbackImage;
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF8F0]/90 text-[#4A2C2A] backdrop-blur-sm">
          {product.subCategory || product.category}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif text-lg font-bold text-[#4A2C2A] group-hover:text-[#C89B3C] transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-sm text-[#4A2C2A]/70 mt-1.5 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#4A2C2A]/10 flex items-center justify-between gap-2">
          <div>
            <span className="text-lg font-bold text-[#4A2C2A]">
              ₹{product.price}
            </span>
            <span className="text-xs text-[#4A2C2A]/60 ml-1.5">
              / {product.weight}
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-[#F8C8DC]/60 text-[#4A2C2A] hover:bg-[#4A2C2A] hover:text-[#FFF8F0]'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
