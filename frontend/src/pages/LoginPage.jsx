import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { pageTransition } from "../animations/variants";
import useAuthStore from "../store/useAuthStore";
import { GoldButton } from "../components/ui/Button";

export default function LoginPage() {
  const [form, setForm]   = useState({ email:"", password:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const login    = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.main {...pageTransition}
      className="min-h-screen flex items-center justify-center px-6"
      style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(201,168,76,0.07) 0%, transparent 60%)" }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="font-serif text-gold text-2xl tracking-widest block mb-6">NEMI'S HAIR</Link>
          <h1 className="font-serif text-4xl text-ivory mb-2">Welcome back</h1>
          <p className="text-muted text-sm">Sign in to manage your bookings</p>
        </div>

        <form onSubmit={submit} className="bg-dark-3 border border-gold/15 p-8 flex flex-col gap-5">
          <Field label="Email" type="email" value={form.email} onChange={(v) => set("email", v)} placeholder="your@email.com" />
          <Field label="Password" type="password" value={form.password} onChange={(v) => set("password", v)} placeholder="••••••••" />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <GoldButton type="submit" disabled={loading} className="mt-2 py-3.5 w-full justify-center">
            {loading ? "Signing in..." : "Sign In"}
          </GoldButton>
          <p className="text-center text-muted text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-gold hover:underline">Create one</Link>
          </p>
        </form>
      </div>
    </motion.main>
  );
}

function Field({ label, value, onChange, type, placeholder }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] tracking-widest uppercase text-muted">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="bg-dark-4 border border-gold/20 text-ivory px-4 py-3 text-sm focus:border-gold outline-none transition-colors placeholder:text-muted/50" />
    </div>
  );
}
