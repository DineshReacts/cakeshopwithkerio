import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

export default function CollectionPage({ category, title, subtitle }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedSub, setSelectedSub] = useState('All');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setSelectedSub('All');
    setSearch('');
    fetchProducts({ category })
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch(() => {
        if (!cancelled) {
          setProducts([]);
          setError('Unable to load products right now. Please try again.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [category]);

  const subCategories = useMemo(() => {
    const subs = new Set(products.map((p) => p.subCategory).filter(Boolean));
    return ['All', ...Array.from(subs)];
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSub =
        selectedSub === 'All' || p.subCategory === selectedSub;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesSub && matchesSearch;
    });
  }, [products, selectedSub, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#C89B3C]">
          GS CAKES &amp; SWEETS
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A2C2A] mt-2">
          {title}
        </h1>
        <p className="text-[#4A2C2A]/75 mt-2">{subtitle}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {subCategories.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSub(sub)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedSub === sub
                  ? 'bg-[#4A2C2A] text-[#FFF8F0]'
                  : 'bg-white text-[#4A2C2A] border border-[#4A2C2A]/15 hover:bg-[#FDE8F0]'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#4A2C2A]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${category.toLowerCase()}...`}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#4A2C2A]/15 text-sm focus:outline-none focus:border-[#4A2C2A]"
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-2xl text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-80 rounded-2xl bg-[#F5E9DC] animate-pulse"
            />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-[#4A2C2A]/10">
          <p className="font-serif text-xl text-[#4A2C2A]">
            No {category.toLowerCase()} matched your search.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
