import { motion } from "framer-motion";
import { pageTransition } from "../animations/variants";
import BookingWizard from "../components/booking/BookingWizard";

export default function BookingPage() {
  return (
    <motion.main {...pageTransition} className="pt-28 pb-20 px-6 md:px-16 max-w-5xl mx-auto">
      <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3">Reserve Your Chair</p>
      <h1 className="font-serif text-5xl md:text-6xl text-ivory mb-4">Book Appointment</h1>
      <p className="text-muted text-sm max-w-sm mb-12">Six simple steps to your perfect look.</p>
      <BookingWizard />
    </motion.main>
  );
}
