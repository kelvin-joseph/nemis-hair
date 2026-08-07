import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTag from "../ui/SectionTag";

// ✏️ Replace YOUR_CLOUD with your Cloudinary cloud name
const ITEMS = [
  {
    id: 1,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781478981/keratin_y0k9jo.png",
    label: "Keratin Transformation",
    before: "Frizzy",
    after: "Silk-smooth",
  },
  {
    id: 2,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781478979/bob_fuozz3.jpg",
    label: "Precision Bob Cut",
    before: "Long",
    after: "Chic bob",
  },
  {
    id: 3,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781478981/keratin_y0k9jo.png",
    label: "Balayage Session",
    before: "Brunette",
    after: "Sun-kissed",
  },
  {
    id: 4,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781476758/bridal_pjjlen.jpg",
    label: "Bridal Updo",
    before: "Loose",
    after: "Elegant updo",
  },
  {
    id: 5,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781480896/colour_uo1i5d.jpg",
    label: "Full Colour",
    before: "Natural",
    after: "Vibrant",
  },
  {
    id: 6,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781480896/closeups_czzrfl.jpg",
    label: "Protein Treatment",
    before: "Damaged",
    after: "Restored",
  },
  {
    id: 7,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781480896/highlights_ctgsht.jpg",
    label: "Highlights",
    before: "Flat",
    after: "Dimensional",
  },
  {
    id: 8,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781480895/deep_condition_ep4kyp.jpg",
    label: "Deep Conditioning",
    before: "Dry",
    after: "Lustrous",
  },
  {
    id: 9,
    image:
      "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781480895/blowout2_fbselt.jpg",
    label: "Blowout & Style",
    before: "Curly",
    after: "Sleek",
  },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState(null);
  const [hovered, setHovered] = useState(null);

  return (
    <section id="gallery" className="py-28 px-10 md:px-16 max-w-7xl mx-auto">
      <SectionTag>Before & After</SectionTag>
      <h2 className="font-serif text-5xl md:text-6xl text-ivory mb-4">
        The Gallery
      </h2>
      <p className="text-muted max-w-md mb-12">
        A window into our transformations.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-0.5">
        {ITEMS.map((item, i) => (
          <motion.div
            key={item.id}
            className="relative overflow-hidden cursor-pointer group bg-dark-3"
            style={{
              aspectRatio: i % 5 === 2 ? "auto" : "1",
              minHeight: i % 5 === 2 ? 280 : "auto",
            }}
            whileHover={{ scale: 1.01 }}
            onHoverStart={() => setHovered(item.id)}
            onHoverEnd={() => setHovered(null)}
            onClick={() => setLightbox(item)}
          >
            <img
              src={item.image}
              alt={item.label}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentNode.style.background = `hsl(${30 + i * 8}, 8%, ${10 + i * 2}%)`;
              }}
            />
            <AnimatePresence>
              {hovered === item.id && (
                <motion.div
                  className="absolute inset-0 bg-dark/70 flex flex-col items-center justify-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="text-xs tracking-widest uppercase text-gold">
                    {item.label}
                  </p>
                  <div className="flex gap-3 text-xs text-ivory/70">
                    <span className="border border-gold/30 px-2 py-0.5">
                      Before: {item.before}
                    </span>
                    <span className="border border-gold/30 px-2 py-0.5">
                      After: {item.after}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted mt-1 tracking-widest uppercase">
                    Click to enlarge
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-50 bg-dark/95 flex items-center justify-center p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="bg-dark-3 border border-gold/30 p-6 max-w-2xl w-full"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.image}
                alt={lightbox.label}
                className="w-full max-h-[60vh] object-cover mb-6"
              />
              <div className="text-center">
                <h3 className="font-serif text-2xl text-ivory mb-4">
                  {lightbox.label}
                </h3>
                <div className="flex gap-4 justify-center mb-6">
                  <div className="bg-dark-4 border border-gold/15 px-5 py-3">
                    <p className="text-[10px] text-muted uppercase tracking-widest mb-1">
                      Before
                    </p>
                    <p className="text-sm text-ivory">{lightbox.before}</p>
                  </div>
                  <div className="bg-gold/10 border border-gold/40 px-5 py-3">
                    <p className="text-[10px] text-gold uppercase tracking-widest mb-1">
                      After
                    </p>
                    <p className="text-sm text-ivory">{lightbox.after}</p>
                  </div>
                </div>
                <button
                  onClick={() => setLightbox(null)}
                  className="text-xs tracking-widest uppercase text-muted hover:text-gold transition-colors"
                >
                  ✕ Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
