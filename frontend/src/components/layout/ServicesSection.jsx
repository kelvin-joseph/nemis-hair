import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTag from "../ui/SectionTag";
import { servicesAPI } from "../../lib/api";

const CATEGORIES = ["All", "Cuts", "Coloring", "Treatments", "Styling"];

const FALLBACK = [
  {
    id: 1,
    name: "Signature Cut",
    category: "Cuts",
    price: 8000,
    duration: 45,
    description: "Precision cut tailored to your face shape.",
  },
  {
    id: 2,
    name: "Balayage",
    category: "Coloring",
    price: 18000,
    duration: 180,
    description: "Hand-painted highlights for a natural look.",
  },
  {
    id: 3,
    name: "Keratin Treatment",
    category: "Treatments",
    price: 22000,
    duration: 120,
    description: "Smooth, frizz-free results for 6 months.",
  },
  {
    id: 4,
    name: "Bridal Styling",
    category: "Styling",
    price: 35000,
    duration: 150,
    description: "Your big day deserves perfection.",
  },
  {
    id: 5,
    name: "Full Colour",
    category: "Coloring",
    price: 15000,
    duration: 150,
    description: "Root-to-tip transformation.",
  },
  {
    id: 6,
    name: "Protein Treatment",
    category: "Treatments",
    price: 12000,
    duration: 90,
    description: "Rebuild strength and restore lustre.",
  },
  {
    id: 7,
    name: "Blowout",
    category: "Styling",
    price: 5500,
    duration: 45,
    description: "Smooth, voluminous blowout.",
  },
  {
    id: 8,
    name: "Bob Cut",
    category: "Cuts",
    price: 10000,
    duration: 60,
    description: "Classic to asymmetric bobs.",
  },
];

// ✏️ Replace YOUR_CLOUD with your Cloudinary cloud name
const SERVICE_IMAGES = {
  "Signature Cut":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346364/haircut_rmmy98.jpg",
  Balayage:
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346363/balyage_qjrfhz.jpg",
  "Keratin Treatment":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346364/keratin_sx9gzw.jpg",
  "Bridal Styling":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346360/bridal-hair_bfd6s8.jpg",
  "Full Colour":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346356/coloured-hair_utwdo4.jpg",
  "Protein Treatment":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346352/hair-treatment_ttj7aj.jpg",
  Blowout:
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346352/blowout_ew44sk.jpg",
  "Bob Cut":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781346350/bobcut_lg7hpe.jpg",
};
export default function ServicesSection() {
  const [services, setServices] = useState(FALLBACK);
  const [active, setActive] = useState("All");
  const [loading, setLoading] = useState(false);

  // Filter based on active category
  const filtered =
    active === "All" ? services : services.filter((s) => s.category === active);

  useEffect(() => {
    setLoading(true);
    servicesAPI
      .getAll()
      .then(({ data }) => {
        if (data?.data?.length > 0) {
          setServices(data.data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="services" className="bg-dark-2 py-28 px-10 md:px-16">
      <div className="max-w-6xl mx-auto">
        <SectionTag>What We Offer</SectionTag>
        <h2 className="font-serif text-5xl md:text-6xl text-ivory mb-4">
          Our Services
        </h2>
        <p className="text-muted max-w-md mb-8">
          Expertly crafted treatments tailored to your unique hair story.
        </p>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap mb-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-xs tracking-widest uppercase border transition-all ${
                active === cat
                  ? "bg-gold text-dark border-gold"
                  : "border-gold/20 text-muted hover:border-gold hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skeleton loaders */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gold/20 mt-0">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-dark-2 overflow-hidden">
                <div className="h-48 bg-dark-3 animate-pulse" />
                <div className="p-6 flex flex-col gap-3">
                  <div className="h-4 bg-dark-3 animate-pulse w-3/4" />
                  <div className="h-3 bg-dark-3 animate-pulse w-full" />
                  <div className="h-3 bg-dark-3 animate-pulse w-2/3" />
                  <div className="h-6 bg-dark-3 animate-pulse w-1/3 mt-2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Services grid — fixed filter animation */}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-gold/20 mt-0">
            <AnimatePresence mode="popLayout">
              {filtered.map((svc) => (
                <motion.div
                  key={svc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="bg-dark-2 hover:bg-dark-3 transition-colors group cursor-pointer relative overflow-hidden"
                  onClick={() => (window.location.href = "/booking")}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={
                        SERVICE_IMAGES[svc.name] ||
                        svc.imageUrl ||
                        "/images/placeholder.jpg"
                      }
                      alt={svc.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.parentNode.style.background = "#1C1C1C";
                      }}
                    />
                    <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute top-3 left-3 bg-dark/70 text-gold text-[10px] tracking-widest uppercase px-2.5 py-1 border border-gold/30">
                      {svc.category}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-ivory mb-2">
                      {svc.name}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-5">
                      {svc.description}
                    </p>
                    <div className="flex justify-between items-end">
                      <span className="font-serif text-2xl text-gold">
                        ₦{svc.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-muted/60 tracking-wide">
                        {svc.duration} min
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Empty state — if a category has no services */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 text-muted">
            <p className="text-lg font-serif">
              No services in this category yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
