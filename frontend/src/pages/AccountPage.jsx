import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { pageTransition } from "../animations/variants";
import useAuthStore from "../store/useAuthStore";
import { bookingsAPI } from "../lib/api";
import { format } from "date-fns";

const STATUS_COLORS = {
  PENDING:   "text-yellow-400 bg-yellow-900/20 border-yellow-800/30",
  CONFIRMED: "text-emerald-400 bg-emerald-900/20 border-emerald-800/30",
  CANCELLED: "text-red-400 bg-red-900/20 border-red-800/30",
  COMPLETED: "text-gold bg-gold/10 border-gold/20",
};

export default function AccountPage() {
  const { user, logout }   = useAuthStore();
  const navigate           = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    bookingsAPI.getMy()
      .then(({ data }) => setBookings(data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return null;

  return (
    <motion.main {...pageTransition} className="pt-28 pb-20 px-6 md:px-16 max-w-4xl mx-auto">
      {/* Profile header */}
      <div className="flex items-center gap-6 mb-12">
        <div className="w-20 h-20 bg-gold/10 border border-gold/30 rounded-full flex items-center justify-center font-serif text-gold text-3xl">
          {user.name[0]}
        </div>
        <div>
          <h1 className="font-serif text-4xl text-ivory mb-1">{user.name}</h1>
          <p className="text-muted text-sm">{user.email}</p>
        </div>
        <button onClick={() => { logout(); navigate("/"); }}
          className="ml-auto text-xs tracking-widest uppercase text-muted border border-gold/20 px-4 py-2 hover:border-gold hover:text-gold transition-all">
          Logout
        </button>
      </div>

      {/* Bookings */}
      <div>
        <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3">Your Appointments</p>
        <h2 className="font-serif text-3xl text-ivory mb-8">Booking History</h2>

        {loading ? (
          <div className="flex flex-col gap-3">
            {[1,2,3].map((i) => <div key={i} className="h-24 bg-dark-3 border border-gold/10 animate-pulse" />)}
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-dark-3 border border-gold/10 p-12 text-center">
            <p className="text-muted mb-4">You have no bookings yet.</p>
            <button onClick={() => navigate("/booking")}
              className="text-xs tracking-widest uppercase text-gold border border-gold px-5 py-2.5 hover:bg-gold hover:text-dark transition-all">
              Book an Appointment
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {bookings.map((b) => (
              <div key={b.id} className="bg-dark-3 border border-gold/10 p-6 flex items-center gap-6 hover:border-gold/30 transition-all">
                <div className="text-3xl">{b.service?.category === "Cuts" ? "✂️" : b.service?.category === "Coloring" ? "🎨" : "✨"}</div>
                <div className="flex-1">
                  <p className="text-ivory font-medium mb-0.5">{b.service?.name}</p>
                  <p className="text-muted text-sm">{b.stylist?.name} · {format(new Date(b.dateTime), "EEE, MMM d yyyy 'at' h:mm a")}</p>
                </div>
                <div className="text-right">
                  <p className="font-serif text-lg text-gold mb-1">₦{b.service?.price?.toLocaleString()}</p>
                  <span className={`text-[10px] tracking-widest uppercase border px-2 py-0.5 ${STATUS_COLORS[b.status] || ""}`}>
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.main>
  );
}
