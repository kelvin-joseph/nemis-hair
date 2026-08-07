import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { pageTransition } from "../animations/variants";
import useAuthStore from "../store/useAuthStore";
import { GoldButton } from "../components/ui/Button";

export default function RegisterPage() {
  const [form, setForm]   = useState({ name:"", email:"", phone:"", password:"", confirm:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);
  const navigate = useNavigate();

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Passwords do not match"); return; }
    if (form.password.length < 8) { setError("Password must be at least 8 characters"); return; }
    setLoading(true); setError("");
    try {
      await register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.main {...pageTransition}
      className="min-h-screen flex items-center justify-center px-6 py-32"
      style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(201,168,76,0.07) 0%, transparent 60%)" }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="font-serif text-gold text-2xl tracking-widest block mb-6">NEMI'S HAIR</Link>
          <h1 className="font-serif text-4xl text-ivory mb-2">Create account</h1>
          <p className="text-muted text-sm">Join Nemi's Hair for exclusive perks</p>
        </div>

        <form onSubmit={submit} className="bg-dark-3 border border-gold/15 p-8 flex flex-col gap-4">
          {[
            { k:"name",     label:"Full Name",    type:"text",     ph:"Adaeze Okonkwo"     },
            { k:"email",    label:"Email",         type:"email",    ph:"adaeze@email.com"   },
            { k:"phone",    label:"Phone (WhatsApp)", type:"tel",   ph:"+234 801 234 5678"  },
            { k:"password", label:"Password",      type:"password", ph:"Min. 8 characters"  },
            { k:"confirm",  label:"Confirm Password", type:"password", ph:"Repeat password" },
          ].map(({ k, label, type, ph }) => (
            <div key={k} className="flex flex-col gap-1.5">
              <label className="text-[11px] tracking-widest uppercase text-muted">{label}</label>
              <input type={type} value={form[k]} onChange={(e) => set(k, e.target.value)} placeholder={ph}
                className="bg-dark-4 border border-gold/20 text-ivory px-4 py-3 text-sm focus:border-gold outline-none transition-colors placeholder:text-muted/50" />
            </div>
          ))}
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <GoldButton type="submit" disabled={loading} className="mt-2 py-3.5 w-full justify-center">
            {loading ? "Creating account..." : "Create Account"}
          </GoldButton>
          <p className="text-center text-muted text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-gold hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </motion.main>
  );
}
