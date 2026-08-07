import { useState, useEffect } from "react";
import SectionTag from "../ui/SectionTag";
import ProductCard from "../products/ProductCard";
import ProductFilters from "../products/ProductFilters";
import { productsAPI } from "../../lib/api";

const FALLBACK = [
  {
    id: 1,
    name: "Hydra Boost Shampoo",
    brand: "Olaplex",
    category: "Hair Care",
    price: 4500,
    avgRating: 4.8,
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Bond Repair Conditioner",
    brand: "Olaplex",
    category: "Hair Care",
    price: 5200,
    avgRating: 4.9,
    badge: "New",
  },
  {
    id: 3,
    name: "Gold Heat Protectant",
    brand: "GHD",
    category: "Styling",
    price: 6800,
    avgRating: 4.6,
    badge: null,
  },
  {
    id: 4,
    name: "Curl Defining Cream",
    brand: "SheaMoisture",
    category: "Styling",
    price: 3200,
    avgRating: 4.5,
    badge: null,
  },
  {
    id: 5,
    name: "Deep Moisture Mask",
    brand: "Briogeo",
    category: "Treatment",
    price: 7500,
    avgRating: 4.7,
    badge: "Bestseller",
  },
  {
    id: 6,
    name: "Silk Press Serum",
    brand: "Nemi's Own",
    category: "Treatment",
    price: 4200,
    avgRating: 5.0,
    badge: "Our Pick",
  },
  {
    id: 7,
    name: "Titanium Flat Iron",
    brand: "BaByliss",
    category: "Tools",
    price: 28000,
    avgRating: 4.8,
    badge: "Pro",
  },
  {
    id: 8,
    name: "Satin Hair Bonnet",
    brand: "Nemi's Own",
    category: "Tools",
    price: 2500,
    avgRating: 4.9,
    badge: null,
  },
];

export default function ProductsSection() {
  const [allProducts, setAll] = useState(FALLBACK);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    categories: ["Hair Care", "Styling", "Treatment", "Tools"],
    maxPrice: 50000,
    minRating: 1,
  });

  useEffect(() => {
    setLoading(true);
    productsAPI
      .getAll()
      .then(({ data }) => {
        // Only swap out fallback if API returned real data
        if (data?.data?.length > 0) {
          setAll(data.data);
        }
      })
      .catch(() => {
        // Backend offline — fallback stays
      })
      .finally(() => setLoading(false));
  }, []);

  let products = allProducts.filter(
    (p) =>
      (p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase())) &&
      filters.categories.includes(p.category) &&
      p.price <= filters.maxPrice &&
      (p.avgRating || 0) >= filters.minRating,
  );

  if (sort === "price-asc")
    products = [...products].sort((a, b) => a.price - b.price);
  if (sort === "price-desc")
    products = [...products].sort((a, b) => b.price - a.price);
  if (sort === "rating")
    products = [...products].sort(
      (a, b) => (b.avgRating || 0) - (a.avgRating || 0),
    );

  return (
    <section id="products" className="py-28 px-10 md:px-16 max-w-7xl mx-auto">
      <SectionTag>Premium Haircare</SectionTag>
      <h2 className="font-serif text-5xl md:text-6xl text-ivory mb-8">
        Shop Products
      </h2>

      {/* Search + sort bar */}
      <div className="flex gap-3 mb-8 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted text-sm">
            🔍
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-dark-3 border border-gold/20 text-ivory pl-10 pr-4 py-3 text-sm focus:border-gold outline-none transition-colors placeholder:text-muted/60"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-dark-3 border border-gold/20 text-ivory px-4 py-3 text-sm cursor-pointer outline-none"
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="rating">Best Rated</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8">
        <ProductFilters filters={filters} onChange={setFilters} />

        {/* Skeleton loaders while fetching */}
        {loading && (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="bg-dark-3 border border-gold/10 overflow-hidden"
              >
                <div className="h-44 bg-dark-4 animate-pulse" />
                <div className="p-4 flex flex-col gap-2">
                  <div className="h-2.5 bg-dark-4 animate-pulse w-1/3" />
                  <div className="h-4 bg-dark-4 animate-pulse w-3/4" />
                  <div className="h-3 bg-dark-4 animate-pulse w-1/2" />
                  <div className="h-6 bg-dark-4 animate-pulse w-1/3 mt-2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product grid */}
        {!loading && (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.length ? (
              products.map((p) => <ProductCard key={p.id} product={p} />)
            ) : (
              <p className="text-muted col-span-full py-16 text-center">
                No products match your filters.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
