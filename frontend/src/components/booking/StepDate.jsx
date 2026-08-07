import { useState } from "react";
import { OutlineButton, GoldButton } from "../ui/Button";
import { format, addMonths, subMonths, startOfMonth, getDay, getDaysInMonth, isBefore, startOfDay } from "date-fns";

export default function StepDate({ data, patch, next, back }) {
  const [current, setCurrent] = useState(new Date());
  const today = startOfDay(new Date());

  const year  = current.getFullYear();
  const month = current.getMonth();
  const firstDay   = getDay(startOfMonth(current));
  const daysInMon  = getDaysInMonth(current);
  const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];

  const selectDate = (d) => {
    const chosen = new Date(year, month, d);
    if (!isBefore(chosen, today)) patch({ date: chosen });
  };

  return (
    <div>
      <h3 className="font-serif text-3xl text-ivory mb-2">Pick a Date</h3>
      <p className="text-muted text-sm mb-8">Choose your preferred appointment date.</p>

      <div className="max-w-xs">
        {/* Month nav */}
        <div className="flex justify-between items-center mb-4">
          <button onClick={() => setCurrent(subMonths(current, 1))}
            className="border border-gold/20 text-muted px-3 py-1.5 hover:border-gold hover:text-gold transition-all text-lg">‹</button>
          <span className="font-serif text-lg text-ivory">{format(current, "MMMM yyyy")}</span>
          <button onClick={() => setCurrent(addMonths(current, 1))}
            className="border border-gold/20 text-muted px-3 py-1.5 hover:border-gold hover:text-gold transition-all text-lg">›</button>
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {DAYS.map((d) => (
            <div key={d} className="text-[11px] text-muted text-center py-1 tracking-wide">{d}</div>
          ))}
          {Array.from({ length: firstDay }).map((_, i) => <div key={"e"+i} />)}
          {Array.from({ length: daysInMon }, (_, i) => i + 1).map((d) => {
            const date    = new Date(year, month, d);
            const isPast  = isBefore(date, today);
            const isSel   = data.date && data.date.getDate() === d && data.date.getMonth() === month && data.date.getFullYear() === year;
            return (
              <button key={d} onClick={() => selectDate(d)} disabled={isPast}
                className={`aspect-square flex items-center justify-center text-sm border transition-all ${
                  isSel   ? "bg-gold text-dark border-gold"
                  : isPast ? "text-muted/30 border-transparent cursor-not-allowed"
                  : "border-transparent text-ivory hover:border-gold hover:text-gold"
                }`}>
                {d}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <OutlineButton onClick={back}>← Back</OutlineButton>
        <GoldButton onClick={next} disabled={!data.date}>Continue →</GoldButton>
      </div>
    </div>
  );
}
