import { useEffect, useState } from "react";
import { stylistsAPI } from "../../lib/api";
import { GoldButton, OutlineButton } from "../ui/Button";

const FALLBACK = [
  { id:"st1", name:"Nemi Adeyemi", bio:"Founder & master colourist.", specialties:["Balayage","Full Colour"], rating:4.9, emoji:"👩🏾" },
  { id:"st2", name:"Amara Osei",   bio:"Texture and natural hair specialist.", specialties:["Keratin","Braids"], rating:4.8, emoji:"👩🏿" },
  { id:"st3", name:"Zara Patel",   bio:"Award-winning bridal stylist.", specialties:["Bridal","Updos"], rating:4.9, emoji:"👩🏽" },
];

export default function StepStylist({ data, patch, next, back }) {
  const [stylists, setStylists] = useState(FALLBACK);

  useEffect(() => {
    stylistsAPI.getAll().then(({ data: d }) => d.data.length && setStylists(d.data)).catch(() => {});
  }, []);

  return (
    <div>
      <h3 className="font-serif text-3xl text-ivory mb-2">Choose Your Stylist</h3>
      <p className="text-muted text-sm mb-8">Each of our stylists is a specialist in their craft.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stylists.map((s) => (
          <div key={s.id} onClick={() => patch({ stylist: s })}
            className={`border p-6 text-center cursor-pointer transition-all ${
              data.stylist?.id === s.id ? "border-gold bg-gold/8" : "border-gold/15 hover:border-gold/40"
            }`}
          >
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 mx-auto mb-4 flex items-center justify-center text-3xl">
              {s.emoji || "👩"}
            </div>
            <div className="font-serif text-lg text-ivory mb-1">{s.name}</div>
            <div className="text-xs text-muted mb-3">{s.bio}</div>
            <div className="flex flex-wrap gap-1 justify-center mb-3">
              {(s.specialties || []).map((sp) => (
                <span key={sp} className="text-[10px] border border-gold/20 text-gold px-2 py-0.5 tracking-wide">{sp}</span>
              ))}
            </div>
            <span className="text-[10px] px-2.5 py-1 bg-emerald-900/30 text-emerald-400 border border-emerald-800/40 tracking-wide">Available</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between">
        <OutlineButton onClick={back}>← Back</OutlineButton>
        <GoldButton onClick={next} disabled={!data.stylist}>Continue →</GoldButton>
      </div>
    </div>
  );
}
