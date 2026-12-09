import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { REV_PRODUCTS } from '../data/revoraData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

const SUGGESTIONS = ['Chrome', 'Purple', 'JDM', 'Muscle', 'Black', 'V16', 'Pop-up'];

export const SearchView: React.FC<{ initialQuery: string }> = ({ initialQuery }) => {
  const { navigate } = useStore();
  const [inputVal, setInputVal] = useState(initialQuery);

  useEffect(() => {
    setInputVal(initialQuery);
  }, [initialQuery]);

  const term = initialQuery.trim().toLowerCase();

  const results = useMemo(() => {
    if (!term) return REV_PRODUCTS;
    return REV_PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.summary.toLowerCase().includes(term) ||
        p.specsText.toLowerCase().includes(term) ||
        p.variants.some(
          (v) =>
            v.finish.toLowerCase().includes(term) ||
            (v.id && v.id.toLowerCase().includes(term)),
        ),
    );
  }, [term]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(inputVal.trim())}`);
  };

  return (
    <section className="max-w-[1560px] mx-auto px-3 sm:px-4 md:px-6 xl:px-8 py-8 md:py-12">
      <h1 className="font-display font-bold text-white text-3xl sm:text-4xl">Search</h1>

      <form onSubmit={handleSubmit} className="max-w-xl flex gap-2 mt-5 mb-5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#A4A8B4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <label htmlFor="search-page-input" className="sr-only">
            Search catalog
          </label>
          <input
            id="search-page-input"
            type="search"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Search models, colours, specs..."
            className="w-full min-h-[46px] bg-[#0B0B0D] border border-[#26262E] focus:border-white pl-10 pr-3.5 text-sm text-white placeholder:text-[#A4A8B4]/60"
          />
        </div>
        <button
          type="submit"
          className="min-h-[46px] px-5 bg-white text-black font-semibold text-sm hover:bg-[#E1E3E8] cursor-pointer"
        >
          Search
        </button>
      </form>

      <p className="text-sm text-[#A4A8B4] mb-5">
        {initialQuery.trim()
          ? `Showing ${results.length} ${results.length === 1 ? 'result' : 'results'} for “${initialQuery.trim()}”`
          : `Showing all ${results.length} collector models`}
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {results.map((product, idx) => (
            <ProductCard key={product.handle} product={product} eager={idx < 2} index={idx} />
          ))}
        </div>
      ) : (
        <div className="border border-[#26262E] bg-[#0B0B0D] p-6 sm:p-8 max-w-2xl">
          <p className="font-display text-lg font-bold text-white mb-2">
            No results found for “{initialQuery.trim()}”
          </p>
          <p className="text-sm text-[#A4A8B4] mb-4">Try searching by model class or finish:</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => navigate(`/search?q=${encodeURIComponent(s)}`)}
                className="min-h-[38px] px-3.5 border border-[#26262E] bg-[#141418] hover:border-white text-xs font-semibold text-white cursor-pointer"
              >
                {s}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('/collections/all-models')}
            className="min-h-[44px] px-5 bg-white text-black text-sm font-semibold cursor-pointer"
          >
            Browse all models
          </button>
        </div>
      )}
    </section>
  );
};
