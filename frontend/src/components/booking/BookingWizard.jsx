import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StepService  from "./StepService";
import StepStylist  from "./StepStylist";
import StepDate     from "./StepDate";
import StepTime     from "./StepTime";
import StepDetails  from "./StepDetails";
import StepConfirm  from "./StepConfirm";

const STEPS = ["Service", "Stylist", "Date", "Time", "Details", "Confirm"];

export default function BookingWizard() {
  const [step, setStep]   = useState(1);
  const [data, setData]   = useState({ service: null, stylist: null, date: null, time: null, details: {} });

  const next  = ()        => setStep((s) => Math.min(s + 1, 6));
  const back  = ()        => setStep((s) => Math.max(s - 1, 1));
  const patch = (updates) => setData((d) => ({ ...d, ...updates }));
  const reset = ()        => { setStep(1); setData({ service: null, stylist: null, date: null, time: null, details: {} }); };

  const stepProps = { data, patch, next, back, reset };

  const stepComponents = [
    <StepService  {...stepProps} />,
    <StepStylist  {...stepProps} />,
    <StepDate     {...stepProps} />,
    <StepTime     {...stepProps} />,
    <StepDetails  {...stepProps} />,
    <StepConfirm  {...stepProps} />,
  ];

  return (
    <div>
      {/* Progress bar */}
      <div className="flex items-center mb-10 overflow-x-auto pb-2">
        {STEPS.map((label, i) => {
          const n      = i + 1;
          const done   = n < step;
          const active = n === step;
          return (
            <div key={label} className="flex items-center flex-1 min-w-0">
              <div className="flex flex-col items-center gap-1.5 cursor-pointer"
                onClick={() => done && setStep(n)}>
                <div className={`w-9 h-9 border flex items-center justify-center text-xs font-medium transition-all ${
                  done   ? "bg-gold border-gold text-dark"
                  : active ? "border-gold text-gold"
                  : "border-gold/20 text-muted"
                }`}>
                  {done ? "✓" : n}
                </div>
                <span className={`text-[10px] tracking-widest uppercase whitespace-nowrap ${active ? "text-gold" : "text-muted"}`}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-px mx-1 mb-5 transition-colors ${done ? "bg-gold" : "bg-gold/15"}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step panel */}
      <div className="bg-dark-3 border border-gold/15 p-10 min-h-80">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            {stepComponents[step - 1]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
