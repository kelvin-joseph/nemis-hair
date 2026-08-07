import { useState } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { bookingsAPI } from "../../lib/api";
import { GoldButton } from "../ui/Button";

export default function StepConfirm({ data, reset }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");

  const { service, stylist, date, time, details } = data;

  const fmt12 = (t) => {
    if (!t) return "—";
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2,"0")} ${h >= 12 ? "PM" : "AM"}`;
  };

  const confirm = async () => {
    setLoading(true); setError("");
    try {
      const [hh, mm] = (time || "09:00").split(":").map(Number);
      const dt = new Date(date);
      dt.setHours(hh, mm, 0, 0);

      await bookingsAPI.create({
        stylistId: stylist?.id,
        serviceId: service?.id,
        dateTime:  dt.toISOString(),
        notes:     details?.notes || "",
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div className="text-center py-6"
        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <div className="w-20 h-20 border-2 border-gold rounded-full flex items-center justify-center text-4xl mx-auto mb-6 animate-[popIn_.5s_ease]">
          ✓
        </div>
        <h3 className="font-serif text-4xl text-ivory mb-3">Booking Confirmed!</h3>
        <p className="text-muted text-sm mb-6">A confirmation email has been sent to {details?.email}.</p>
        <div className="bg-dark-4 border border-gold/20 p-6 text-left max-w-sm mx-auto mb-6">
          <Row label="Service" value={service?.name} />
          <Row label="Stylist" value={stylist?.name} />
          <Row label="Date"    value={date ? format(date, "EEEE, MMMM d yyyy") : "—"} />
          <Row label="Time"    value={fmt12(time)} />
          <div className="border-t border-gold/20 pt-3 mt-3 flex justify-between font-serif text-xl">
            <span className="text-muted">Total</span>
            <span className="text-gold">₦{service?.price?.toLocaleString()}</span>
          </div>
        </div>
        <GoldButton onClick={reset}>Book Another Appointment</GoldButton>
      </motion.div>
    );
  }

  return (
    <div>
      <h3 className="font-serif text-3xl text-ivory mb-2">Review & Confirm</h3>
      <p className="text-muted text-sm mb-8">Please review your booking details before confirming.</p>

      <div className="bg-dark-4 border border-gold/20 p-6 max-w-md mb-6">
        <Row label="Service"     value={service?.name} />
        <Row label="Stylist"     value={stylist?.name} />
        <Row label="Date"        value={date ? format(date, "EEEE, MMMM d yyyy") : "—"} />
        <Row label="Time"        value={fmt12(time)} />
        <Row label="Name"        value={`${details?.firstName || ""} ${details?.lastName || ""}`} />
        <Row label="Email"       value={details?.email} />
        <Row label="Phone"       value={details?.phone} />
        {details?.notes && <Row label="Notes" value={details.notes} />}
        <div className="border-t border-gold/20 pt-3 mt-3 flex justify-between font-serif text-xl">
          <span className="text-muted">Total</span>
          <span className="text-gold">₦{service?.price?.toLocaleString()}</span>
        </div>
      </div>

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      <GoldButton onClick={confirm} disabled={loading}>
        {loading ? "Confirming..." : "✓ Confirm Booking"}
      </GoldButton>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between py-2.5 border-b border-gold/10 text-sm">
      <span className="text-muted">{label}</span>
      <span className="text-ivory">{value || "—"}</span>
    </div>
  );
}
