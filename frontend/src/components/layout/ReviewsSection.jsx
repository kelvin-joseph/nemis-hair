import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTag from "../ui/SectionTag";
import { reviewsAPI } from "../../lib/api";

const FALLBACK = [
  {
    id: 1,
    user: { name: "Adaeze O." },
    service: { name: "Balayage", category: "Coloring" },
    rating: 5,
    comment:
      "Nemi transformed my hair from dull to absolutely radiant. The balayage is everything I imagined.",
    createdAt: "2026-06-06",
  },
  {
    id: 2,
    user: { name: "Toluwalase B." },
    service: { name: "Keratin", category: "Treatments" },
    rating: 5,
    comment:
      "The keratin treatment lasted 5 full months. My hair has never been this manageable. Worth every kobo!",
    createdAt: "2026-05-30",
  },
  {
    id: 3,
    user: { name: "Chioma E." },
    service: { name: "Bob Cut", category: "Cuts" },
    rating: 4,
    comment:
      "Got the most beautiful bob cut. The stylist really listened to what I wanted.",
    createdAt: "2026-05-20",
  },
  {
    id: 4,
    user: { name: "Ngozi A." },
    service: { name: "Bridal", category: "Styling" },
    rating: 5,
    comment:
      "Came in for bridal styling and left feeling like an absolute queen.",
    createdAt: "2026-05-10",
  },
  {
    id: 5,
    user: { name: "Funmilayo K." },
    service: { name: "Protein", category: "Treatments" },
    rating: 5,
    comment: "The protein treatment brought my heat-damaged hair back to life.",
    createdAt: "2026-04-28",
  },
  {
    id: 6,
    user: { name: "Blessing I." },
    service: { name: "Full Colour", category: "Coloring" },
    rating: 4,
    comment:
      "The full colour came out stunning. Exactly what I pinned on my inspiration board.",
    createdAt: "2026-04-15",
  },
];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(FALLBACK);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("recent");
  const [svcFilter, setSvc] = useState("all");
  const [minStar, setMinStar] = useState(0);

  useEffect(() => {
    setLoading(true);
    reviewsAPI
      .getAll()
      .then(({ data }) => {
        if (data?.data?.length > 0) setReviews(data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  let filtered = reviews.filter(
    (r) =>
      (svcFilter === "all" || r.service?.category === svcFilter) &&
      r.rating >= minStar,
  );
  if (sortBy === "rating")
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <section id="reviews" className="bg-dark-2 py-28 px-10 md:px-16">
      <div className="max-w-6xl mx-auto">
        <SectionTag>Client Stories</SectionTag>
        <h2 className="font-serif text-5xl md:text-6xl text-ivory mb-4">
          What They Say
        </h2>

        {/* Controls */}
        <div className="flex gap-3 flex-wrap mt-8 mb-8 items-center">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-dark-3 border border-gold/20 text-ivory px-4 py-2.5 text-sm outline-none"
          >
            <option value="recent">Most Recent</option>
            <option value="rating">Highest Rated</option>
          </select>
          <select
            value={svcFilter}
            onChange={(e) => setSvc(e.target.value)}
            className="bg-dark-3 border border-gold/20 text-ivory px-4 py-2.5 text-sm outline-none"
          >
            <option value="all">All Services</option>
            <option value="Coloring">Coloring</option>
            <option value="Cuts">Hair Cuts</option>
            <option value="Treatments">Treatments</option>
            <option value="Styling">Styling</option>
          </select>
          <div className="flex gap-1 ml-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setMinStar(minStar === n ? 0 : n)}
                className={`text-xl transition-colors ${n <= minStar ? "text-gold" : "text-gold/20"}`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        {/* Skeleton loaders */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-dark-3 border border-gold/10 p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-dark-4 animate-pulse" />
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="h-3 bg-dark-4 animate-pulse w-1/2" />
                    <div className="h-2.5 bg-dark-4 animate-pulse w-1/3" />
                  </div>
                </div>
                <div className="h-3 bg-dark-4 animate-pulse w-24 mb-3" />
                <div className="flex flex-col gap-2">
                  <div className="h-3 bg-dark-4 animate-pulse w-full" />
                  <div className="h-3 bg-dark-4 animate-pulse w-full" />
                  <div className="h-3 bg-dark-4 animate-pulse w-2/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Review cards */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((r) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="bg-dark-3 border border-gold/10 p-7 hover:border-gold/30 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center font-serif text-gold text-lg">
                      {r.user?.name?.[0] || "A"}
                    </div>
                    <div>
                      <p className="text-sm text-ivory font-medium">
                        {r.user?.name || "Anonymous"}
                      </p>
                      <p className="text-xs text-muted">
                        {new Date(r.createdAt).toLocaleDateString("en-NG")}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-gold text-sm mb-3">
                    {"★".repeat(r.rating)}
                    {"☆".repeat(5 - r.rating)}
                  </div>
                  <p className="text-sm text-muted leading-relaxed italic">
                    "{r.comment}"
                  </p>
                  {r.service && (
                    <p className="mt-4 text-[11px] text-gold tracking-widest uppercase">
                      {r.service.name}
                    </p>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 text-muted">
            <p className="text-lg font-serif">
              No reviews match your filters yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
