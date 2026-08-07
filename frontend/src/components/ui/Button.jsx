import { motion } from "framer-motion";

export function GoldButton({ children, onClick, className = "", type = "button", disabled = false }) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ y: -2, boxShadow: "0 8px 30px rgba(201,168,76,0.35)" }}
      whileTap={{ scale: 0.97 }}
      className={`bg-gradient-to-r from-gold to-gold-light text-dark px-6 py-3 text-xs tracking-widest uppercase font-medium shimmer-btn disabled:opacity-40 disabled:pointer-events-none ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function OutlineButton({ children, onClick, className = "" }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ backgroundColor: "var(--gold)", color: "var(--dark)" }}
      whileTap={{ scale: 0.97 }}
      className={`border border-gold text-gold px-6 py-3 text-xs tracking-widest uppercase font-medium transition-colors ${className}`}
    >
      {children}
    </motion.button>
  );
}
