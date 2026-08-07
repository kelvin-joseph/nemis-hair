import { useState } from "react";

export default function ProductFilters({ filters, onChange }) {
  const { categories, maxPrice, minRating } = filters;
  const allCats = ["Hair Care", "Styling", "Treatment", "Tools"];

  const toggleCat = (cat) => {
    const next = categories.includes(cat)
      ? categories.filter((c) => c !== cat)
      : [...categories, cat];
    onChange({ ...filters, categories: next });
  };

  return (
    <aside className="bg-dark-3 border border-gold/10 p-6 sticky top-24 self-start">
      <h4 className="font-serif text-lg text-ivory mb-5">Filter</h4>

      <div className="mb-6">
        <label className="text-[11px] tracking-widest uppercase text-muted block mb-3">Category</label>
        {allCats.map((cat) => (
          <label key={cat} className="flex items-center gap-2 mb-2 text-sm text-ivory/80 cursor-pointer">
            <input type="checkbox" checked={categories.includes(cat)} onChange={() => toggleCat(cat)}
              className="accent-gold" />
            {cat}
          </label>
        ))}
      </div>

      <div className="mb-6">
        <label className="text-[11px] tracking-widest uppercase text-muted block mb-3">
          Max Price: ₦{maxPrice.toLocaleString()}
        </label>
        <input type="range" min="1000" max="50000" step="500" value={maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: parseInt(e.target.value) })}
          className="w-full accent-gold" />
        <div className="flex justify-between text-xs text-muted mt-1"><span>₦1k</span><span>₦50k</span></div>
      </div>

      <div>
        <label className="text-[11px] tracking-widest uppercase text-muted block mb-3">Min Rating</label>
        <div className="flex gap-1">
          {[1,2,3,4,5].map((n) => (
            <button key={n} onClick={() => onChange({ ...filters, minRating: n })}
              className={`text-xl transition-colors ${n <= minRating ? "text-gold" : "text-gold/20"}`}>
              ★
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
