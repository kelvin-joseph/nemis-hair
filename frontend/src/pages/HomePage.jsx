import { motion } from "framer-motion";
import { pageTransition } from "../animations/variants";
import HeroSection     from "../components/layout/HeroSection";
import ServicesSection from "../components/layout/ServicesSection";
import ProductsSection from "../components/layout/ProductsSection";
import ReviewsSection  from "../components/layout/ReviewsSection";
import GallerySection  from "../components/gallery/GallerySection";
import BookingCTA      from "../components/layout/BookingCTA";

export default function HomePage() {
  return (
    <motion.main {...pageTransition}>
      <HeroSection />
      <div className="h-px bg-gold/10" />
      <ServicesSection />
      <div className="h-px bg-gold/10" />
      <ProductsSection />
      <div className="h-px bg-gold/10" />
      <ReviewsSection />
      <div className="h-px bg-gold/10" />
      <GallerySection />
      <div className="h-px bg-gold/10" />
      <BookingCTA />
    </motion.main>
  );
}
