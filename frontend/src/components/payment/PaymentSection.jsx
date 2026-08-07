import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { paymentsAPI } from "../../lib/api";
import { GoldButton } from "../ui/Button";
import SectionTag from "../ui/SectionTag";

const METHODS = [
  { id:"card",     icon:"💳", label:"Card Payment",  sub:"Visa, Mastercard, Verve" },
  { id:"transfer", icon:"🏦", label:"Bank Transfer",  sub:"Zenith, GTBank, Access, UBA" },
  { id:"ussd",     icon:"📱", label:"USSD",           sub:"*737#, *919#, *000# and more" },
  { id:"arrival",  icon:"🤝", label:"Pay on Arrival", sub:"Cash or POS at the salon" },
];

const USSD_CODES = [
  ["GTBank", "*737*1*{amount}*{acct}#"],
  ["Zenith",  "*966*{amount}*{acct}#"],
  ["Access",  "*901*1*{amount}*{acct}#"],
  ["UBA",     "*919*3*{acct}*{amount}#"],
];
const ACCT = "0123456789";

function formatCard(v) {
  return v.replace(/\D/g,"").substring(0,16).replace(/(.{4})/g,"$1 ").trim();
}

export default function PaymentSection({ amount = 26875, bookingId, orderId, onSuccess }) {
  const [method, setMethod]   = useState("card");
  const [card, setCard]       = useState({ number:"", expiry:"", cvv:"", name:"" });
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);

  const amtFmt = amount.toLocaleString();

  const pay = async () => {
    setLoading(true);
    try {
      // In production this hits /api/payments/initiate then opens Flutterwave modal
      await new Promise((r) => setTimeout(r, 1600)); // simulate
      setDone(true);
      onSuccess?.();
    } catch (e) {
      alert("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <motion.div className="text-center py-12"
        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <div className="text-6xl mb-5 animate-bounce">🎉</div>
        <h3 className="font-serif text-4xl text-ivory mb-3">Payment Successful!</h3>
        <p className="text-muted text-sm">A receipt has been sent to your email.</p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
      {/* Left — payment methods */}
      <div>
        <div className="flex flex-col gap-3 mb-6">
          {METHODS.map((m) => (
            <div key={m.id} onClick={() => setMethod(m.id)}
              className={`border p-5 flex items-center gap-4 cursor-pointer transition-all ${
                method === m.id ? "border-gold bg-gold/5" : "border-gold/15 hover:border-gold/40"
              }`}
            >
              <span className="text-2xl">{m.icon}</span>
              <div>
                <p className="text-sm text-ivory font-medium">{m.label}</p>
                <p className="text-xs text-muted">{m.sub}</p>
              </div>
              <div className={`ml-auto w-4 h-4 rounded-full border-2 transition-all ${method === m.id ? "border-gold bg-gold" : "border-muted"}`} />
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {method === "card" && (
            <motion.div key="card" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }}>
              {/* Card brand logos */}
              <div className="flex gap-2 mb-5">
                {[["VISA","#1A1F71","#fff"],["MC","#EB001B","#fff"],["VERVE","#006400","#fff"]].map(([label,bg,fg])=>(
                  <div key={label} style={{ background:bg, color:fg }} className="px-3 py-1 text-xs font-bold tracking-wide">{label}</div>
                ))}
              </div>
              <div className="grid gap-4 max-w-md">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] tracking-widest uppercase text-muted">Card Number</label>
                  <input value={card.number} onChange={(e)=>setCard(c=>({...c,number:formatCard(e.target.value)}))}
                    placeholder="0000 0000 0000 0000" maxLength={19}
                    className="bg-dark-4 border border-gold/20 text-ivory px-4 py-3 text-sm focus:border-gold outline-none tracking-widest" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] tracking-widest uppercase text-muted">Expiry</label>
                    <input value={card.expiry} onChange={(e)=>{
                      let v=e.target.value.replace(/\D/g,"").substring(0,4);
                      if(v.length>2) v=v.slice(0,2)+"/"+v.slice(2);
                      setCard(c=>({...c,expiry:v}));
                    }} placeholder="MM/YY" maxLength={5}
                      className="bg-dark-4 border border-gold/20 text-ivory px-4 py-3 text-sm focus:border-gold outline-none" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] tracking-widest uppercase text-muted">CVV</label>
                    <input type="password" value={card.cvv} onChange={(e)=>setCard(c=>({...c,cvv:e.target.value.replace(/\D/g,"").substring(0,4)}))}
                      placeholder="•••" maxLength={4}
                      className="bg-dark-4 border border-gold/20 text-ivory px-4 py-3 text-sm focus:border-gold outline-none" />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[11px] tracking-widest uppercase text-muted">Name on Card</label>
                  <input value={card.name} onChange={(e)=>setCard(c=>({...c,name:e.target.value.toUpperCase()}))}
                    placeholder="NEMI ADEYEMI"
                    className="bg-dark-4 border border-gold/20 text-ivory px-4 py-3 text-sm focus:border-gold outline-none tracking-wider" />
                </div>
                <GoldButton onClick={pay} disabled={loading} className="mt-2 py-4 w-full justify-center">
                  {loading ? "Processing..." : `PAY ₦${amtFmt}`}
                </GoldButton>
              </div>
            </motion.div>
          )}

          {method === "transfer" && (
            <motion.div key="transfer" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }}
              className="bg-dark-3 border border-gold/20 p-6 max-w-md">
              <p className="text-[11px] tracking-widest uppercase text-gold mb-3">Bank Details</p>
              <p className="font-serif text-3xl text-ivory mb-1">{ACCT}</p>
              <p className="text-muted text-sm mb-4">Zenith Bank · NEMI'S HAIR LTD</p>
              <p className="text-sm text-muted">Amount: <span className="font-serif text-xl text-gold">₦{amtFmt}</span></p>
              <GoldButton onClick={pay} disabled={loading} className="mt-5">
                {loading ? "Verifying..." : "I've Made the Transfer"}
              </GoldButton>
            </motion.div>
          )}

          {method === "ussd" && (
            <motion.div key="ussd" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }} className="max-w-md">
              <p className="text-[11px] tracking-widest uppercase text-gold mb-4">Dial USSD Code</p>
              <div className="flex flex-col gap-2 mb-5">
                {USSD_CODES.map(([bank, code]) => (
                  <div key={bank} className="flex justify-between items-center bg-dark-4 border border-gold/15 px-4 py-3">
                    <span className="text-sm text-muted">{bank}</span>
                    <code className="text-sm text-gold">
                      {code.replace("{amount}", amount).replace("{acct}", ACCT)}
                    </code>
                  </div>
                ))}
              </div>
              <GoldButton onClick={pay} disabled={loading}>
                {loading ? "Confirming..." : "I've Completed Payment"}
              </GoldButton>
            </motion.div>
          )}

          {method === "arrival" && (
            <motion.div key="arrival" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }}
              className="bg-dark-3 border border-gold/20 p-8 max-w-md text-center">
              <div className="text-5xl mb-5">🤝</div>
              <p className="text-muted text-sm leading-relaxed mb-6">
                You'll pay <span className="text-gold font-serif text-lg">₦{amtFmt}</span> at the salon on the day of your appointment. Cash or POS accepted.
              </p>
              <GoldButton onClick={pay} disabled={loading}>Confirm Booking</GoldButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right — order summary */}
      <div className="bg-dark-3 border border-gold/15 p-7 sticky top-24">
        <h3 className="font-serif text-xl text-ivory mb-5">Order Summary</h3>
        {[["Balayage Colour","18,000"],["Protein Treatment","5,000"],["Olaplex No. 3","2,000"]].map(([name,price])=>(
          <div key={name} className="flex justify-between py-3 border-b border-gold/10 text-sm">
            <span className="text-ivory">{name}</span>
            <span className="font-serif text-base text-gold">₦{price}</span>
          </div>
        ))}
        <div className="flex justify-between py-2 text-xs text-muted mt-2"><span>Subtotal</span><span>₦25,000</span></div>
        <div className="flex justify-between py-2 text-xs text-muted"><span>VAT (7.5%)</span><span>₦1,875</span></div>
        <div className="flex justify-between font-serif text-2xl pt-3 mt-1 border-t border-gold/20">
          <span>Total</span><span className="text-gold">₦26,875</span>
        </div>
      </div>
    </div>
  );
}
