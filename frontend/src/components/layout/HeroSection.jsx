import { motion } from "framer-motion";
import { GoldButton, OutlineButton } from "../ui/Button";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden px-10 md:px-16"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(10,10,10,0.92) 40%, rgba(10,10,10,0.4) 100%), url('https://res.cloudinary.com/dveadnaym/image/upload/q_auto/f_auto/v1781345002/hero_qsnxez.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,0.2) 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-2xl">
        <motion.div
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="h-px w-10 bg-gold/60" />
          <span className="text-gold text-xs tracking-[0.25em] uppercase">
            Lagos · Victoria Island · Abuja
          </span>
          <span className="h-px w-10 bg-gold/60" />
        </motion.div>

        <motion.h1
          className="font-serif text-6xl md:text-8xl leading-[0.95] mb-8 text-ivory"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Where <em className="text-gold not-italic">luxury</em>
          <br />
          meets artistry.
        </motion.h1>

        <motion.p
          className="text-muted text-base leading-relaxed max-w-md mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Experience bespoke hair care at its finest. From editorial colour to
          precision cuts — your transformation begins here.
        </motion.p>

        <motion.div
          className="flex gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <GoldButton
            onClick={() => (window.location.href = "/booking")}
            className="px-9 py-3.5"
          >
            Book Appointment
          </GoldButton>
          <OutlineButton
            onClick={() =>
              document
                .getElementById("services")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-9 py-3.5"
          >
            Our Services
          </OutlineButton>
        </motion.div>
      </div>

      {/* Stats card */}
      <motion.div
        className="absolute right-16 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center border border-gold/40 w-72 h-96 bg-dark-3 justify-center gap-6"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex flex-col items-center">
          <span className="font-serif text-7xl text-gold leading-none">8+</span>
          <span className="text-xs tracking-widest uppercase text-muted mt-1">
            Years of Excellence
          </span>
        </div>
        <div className="h-px w-2/3 bg-gold/20" />
        <div className="flex flex-col items-center">
          <span className="font-serif text-5xl text-gold leading-none">
            2K+
          </span>
          <span className="text-xs tracking-widest uppercase text-muted mt-1">
            Happy Clients
          </span>
        </div>
        <div className="text-xs text-muted tracking-wide mt-2">
          ⭐⭐⭐⭐⭐ 4.9 / 5.0
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-10 flex items-center gap-3 text-xs tracking-widest text-muted z-10">
        <span
          className="h-px bg-gold"
          style={{ width: 40, animation: "scrollLine 2s ease-in-out infinite" }}
        />
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
