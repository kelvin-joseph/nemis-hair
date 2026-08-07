import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GoldButton } from "../ui/Button";

export default function BookingCTA() {
  return (
    <section className="py-28 px-10 text-center relative overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(201,168,76,0.09) 0%, transparent 70%)" }}>
      <motion.div
        initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
        viewport={{ once:true }} transition={{ duration:0.7 }}
      >
        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">Reserve Your Chair</p>
        <h2 className="font-serif text-5xl md:text-7xl text-ivory mb-6">
          Ready for your<br /><em className="text-gold not-italic">transformation?</em>
        </h2>
        <p className="text-muted text-sm max-w-md mx-auto mb-10 leading-relaxed">
          Book your appointment today and experience the Nemi's Hair difference. No waiting — just luxury.
        </p>
        <Link to="/booking">
          <GoldButton className="px-12 py-4 text-sm">Book Appointment Now</GoldButton>
        </Link>
      </motion.div>
    </section>
  );
}
