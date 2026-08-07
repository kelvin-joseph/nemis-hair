import { useEffect, useState } from "react";
import { format } from "date-fns";
import { OutlineButton, GoldButton } from "../ui/Button";
import { bookingsAPI } from "../../lib/api";

const FALLBACK_SLOTS = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00","14:00","14:30","15:00","15:30","16:00","16:30","17:00"];
const TAKEN = ["10:00","12:00","15:30"];

export default function StepTime({ data, patch, next, back }) {
  const [slots, setSlots]     = useState(FALLBACK_SLOTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!data.stylist?.id || !data.date || !data.service?.id) return;
    setLoading(true);
    bookingsAPI.getAvailability({
      stylistId: data.stylist.id,
      date: format(data.date, "yyyy-MM-dd"),
      serviceId: data.service.id,
    })
      .then(({ data: d }) => d.data.length && setSlots(d.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [data.stylist, data.date, data.service]);

  const fmt12 = (t) => {
    const [h, m] = t.split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    return `${h % 12 || 12}:${String(m).padStart(2,"0")} ${ampm}`;
  };

  return (
    <div>
      <h3 className="font-serif text-3xl text-ivory mb-2">Pick a Time</h3>
      <p className="text-muted text-sm mb-8">
        Available slots for {data.date ? format(data.date, "EEEE, MMMM d") : "your chosen date"}.
      </p>

      {loading ? (
        <div className="flex flex-wrap gap-2 mb-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-10 w-24 bg-dark-4 border border-gold/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 mb-8">
          {slots.map((t) => {
            const taken = TAKEN.includes(t);
            const sel   = data.time === t;
            return (
              <button key={t} onClick={() => !taken && patch({ time: t })} disabled={taken}
                className={`px-4 py-2.5 text-sm border transition-all ${
                  sel    ? "bg-gold text-dark border-gold"
                  : taken ? "opacity-30 text-muted border-gold/10 cursor-not-allowed line-through"
                  : "border-gold/20 text-ivory hover:border-gold hover:text-gold"
                }`}>
                {fmt12(t)}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex justify-between">
        <OutlineButton onClick={back}>← Back</OutlineButton>
        <GoldButton onClick={next} disabled={!data.time}>Continue →</GoldButton>
      </div>
    </div>
  );
}
