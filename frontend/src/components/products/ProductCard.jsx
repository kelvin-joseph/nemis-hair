import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import useCartStore from "../../store/useCartStore";

// ✏️ Replace YOUR_CLOUD with your Cloudinary cloud name
// Map each product name to its Cloudinary image URL
const PRODUCT_IMAGES = {
  "Hydra Boost Shampoo":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781386977/shampo-white_hrpdsm.jpg",
  "Bond Repair Conditioner":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781386976/conditioner_lbkpbk.jpg",
  "Gold Heat Protectant":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781386974/heat_otgo3d.webp",
  "Curl Defining Cream":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781386974/curlar_jun9z7.jpg",
  "Deep Moisture Mask":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781386977/hair-mask_qeri3w.jpg",
  "Silk Press Serum":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781386979/hair_serum_we0gto.jpg",
  "Titanium Flat Iron":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781386978/flat-iron_qenyfj.jpg",
  "Satin Hair Bonnet":
    "https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781386974/satin-bonnet_wylm03.jpg",
};

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem);
  const stars = Math.round(product.avgRating || product.rating || 0);

  // Priority: hardcoded map → database images[] field → placeholder
  const imageSrc =
    PRODUCT_IMAGES[product.name] ||
    product.images?.[0] ||
    "/images/products/placeholder.jpg";

  return (
    <motion.div
      className="bg-dark-3 border border-gold/10 overflow-hidden hover:border-gold/40 hover:-translate-y-1 hover:shadow-2xl transition-all group"
      whileHover={{ y: -4 }}
    >
      <div className="h-44 relative overflow-hidden bg-dark-4">
        <img
          src={imageSrc}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentNode.style.background = "#252525";
          }}
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-gold text-dark text-[10px] px-2.5 py-0.5 tracking-wider font-medium">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-gold text-[10px] tracking-widest uppercase mb-1">
          {product.brand}
        </p>
        <h3 className="font-serif text-base text-ivory mb-2">{product.name}</h3>
        <div className="flex gap-0.5 text-gold text-xs mb-3">
          {"★".repeat(stars)}
          {"☆".repeat(5 - stars)}
          <span className="text-muted ml-1">
            {(product.avgRating || product.rating || 0).toFixed(1)}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-serif text-xl text-gold">
            ₦{product.price.toLocaleString()}
          </span>
          <button
            onClick={() => addItem(product)}
            className="border border-gold/40 text-gold text-xs px-3 py-1.5 hover:bg-gold hover:text-dark transition-all flex items-center gap-1.5"
          >
            <ShoppingBag size={12} /> Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}
