import { motion } from "framer-motion";
import { pageTransition } from "../animations/variants";
import ProductsSection from "../components/layout/ProductsSection";
import PaymentSection  from "../components/payment/PaymentSection";
import SectionTag      from "../components/ui/SectionTag";

export default function ShopPage() {
  return (
    <motion.main {...pageTransition} className="pt-28">
      <ProductsSection />
      <div className="h-px bg-gold/10" />
      <section className="py-24 px-10 md:px-16 max-w-6xl mx-auto">
        <SectionTag>Secure Checkout</SectionTag>
        <h2 className="font-serif text-4xl md:text-5xl text-ivory mb-10">Payment</h2>
        <PaymentSection />
      </section>
    </motion.main>
  );
}
