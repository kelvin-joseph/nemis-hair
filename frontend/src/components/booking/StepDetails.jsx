import { useState } from "react";
import { OutlineButton, GoldButton } from "../ui/Button";

export default function StepDetails({ data, patch, next, back }) {
  const [form, setForm] = useState(data.details || {});
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const valid = form.firstName && form.lastName && form.email && form.phone;

  const handleNext = () => { patch({ details: form }); next(); };

  return (
    <div>
      <h3 className="font-serif text-3xl text-ivory mb-2">Your Details</h3>
      <p className="text-muted text-sm mb-8">Almost there — just a few details.</p>

      <div className="grid gap-4 max-w-lg">
        <div className="grid grid-cols-2 gap-4">
          <Field label="First Name"  value={form.firstName || ""} onChange={(v) => set("firstName", v)} placeholder="Chidinma" />
          <Field label="Last Name"   value={form.lastName  || ""} onChange={(v) => set("lastName",  v)} placeholder="Okonkwo"  />
        </div>
        <Field label="Email"   type="email" value={form.email || ""} onChange={(v) => set("email", v)} placeholder="chidinma@email.com" />
        <Field label="Phone (WhatsApp)" type="tel" value={form.phone || ""} onChange={(v) => set("phone", v)} placeholder="+234 801 234 5678" />
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] tracking-widest uppercase text-muted">Notes (optional)</label>
          <textarea value={form.notes || ""} onChange={(e) => set("notes", e.target.value)}
            placeholder="Allergies, preferences or special requests..."
            rows={3}
            className="bg-dark-4 border border-gold/20 text-ivory px-4 py-3 text-sm focus:border-gold outline-none transition-colors placeholder:text-muted/50 resize-none" />
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <OutlineButton onClick={back}>← Back</OutlineButton>
        <GoldButton onClick={handleNext} disabled={!valid}>Confirm Booking →</GoldButton>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] tracking-widest uppercase text-muted">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="bg-dark-4 border border-gold/20 text-ivory px-4 py-3 text-sm focus:border-gold outline-none transition-colors placeholder:text-muted/50" />
    </div>
  );
}
