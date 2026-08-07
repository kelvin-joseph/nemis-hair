import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import useAuthStore from "../../store/useAuthStore";
import useCartStore from "../../store/useCartStore";

export default function Header() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const { user, logout }          = useAuthStore();
  const { items, toggleCart }     = useCartStore();
  const navigate                  = useNavigate();
  const cartCount                 = items.reduce((n, i) => n + i.quantity, 0);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navLinks = [
    { label: "Services", href: "/#services" },
    { label: "Shop",     href: "/shop" },
    { label: "Reviews",  href: "/#reviews" },
    { label: "Gallery",  href: "/#gallery" },
    { label: "Book",     href: "/booking" },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-10 py-5 flex items-center justify-between transition-all duration-300"
      style={{
        background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "0.5px solid rgba(201,168,76,0.2)" : "none",
      }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {/* Logo */}
      <Link to="/" className="font-serif text-gold text-xl tracking-widest">
        NEMI'S HAIR
      </Link>

      {/* Desktop nav */}
      <nav className="hidden md:flex gap-8">
        {navLinks.map((l) => (
          <a key={l.label} href={l.href}
            className="text-xs tracking-widest uppercase text-ivory/60 hover:text-gold transition-colors">
            {l.label}
          </a>
        ))}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button onClick={toggleCart} className="relative text-ivory/70 hover:text-gold transition-colors">
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-gold text-dark text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
              {cartCount}
            </span>
          )}
        </button>

        {user ? (
          <div className="hidden md:flex gap-3 items-center">
            <Link to="/account" className="text-xs tracking-widest uppercase text-ivory/60 hover:text-gold transition-colors">
              {user.name.split(" ")[0]}
            </Link>
            <button onClick={() => { logout(); navigate("/"); }}
              className="text-xs tracking-widest uppercase text-muted hover:text-ivory transition-colors">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login"
            className="hidden md:block text-xs tracking-widest uppercase text-ivory/60 hover:text-gold transition-colors">
            Sign In
          </Link>
        )}

        <Link to="/booking"
          className="hidden md:block bg-gradient-to-r from-gold to-gold-light text-dark px-5 py-2.5 text-xs tracking-widest uppercase font-medium shimmer-btn hover:-translate-y-0.5 transition-transform">
          Book Now
        </Link>

        <button className="md:hidden text-ivory" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="absolute top-full left-0 right-0 bg-dark2 border-t border-gold/20 md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="flex flex-col p-6 gap-5">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
                  className="text-sm tracking-widest uppercase text-ivory/70 hover:text-gold transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
