"use client";
import { useState } from "react";

export default function PreRegister() {
  const [form, setForm] = useState({ name: "", email: "", city: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setDone(true);
  };

  return (
    <section id="ghost-register" className="preregister">
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <div className="t-label" style={{ color: "rgba(168,216,208,0.5)", marginBottom: 24 }}>
          <span style={{ color: "#a8d8d0", marginRight: 12 }}>◦</span> Ghost Waitlist
        </div>

        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem,4vw,4rem)", fontWeight: 200, letterSpacing: "-0.03em", color: "#a8d8d0", marginBottom: 16, textTransform: "lowercase", lineHeight: 1.05 }}>
          join the ghost<br />waitlist
        </h2>

        <p style={{ fontSize: "0.9rem", color: "rgba(168,216,208,0.45)", lineHeight: 1.7, marginBottom: 48 }}>
          Be among the first to experience the most private social platform ever built. Early members get exclusive features.
        </p>

        {done ? (
          <div className="form-success">
            <div className="form-success__icon">◎</div>
            <div className="form-success__title">You&apos;re on the list.</div>
            <p className="form-success__msg">Welcome to Ghost. We&apos;ll notify you when early access opens. Expect something extraordinary.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="preregister__form">
            <div className="form-grid">
              <div className="form-field">
                <label>Full Name</label>
                <input required type="text" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Email Address</label>
                <input required type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-field">
                <label>City</label>
                <input type="text" placeholder="Your city" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Phone (Optional)</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>
            <button type="submit" className="form-submit" disabled={loading}>
              {loading ? "Joining..." : "Join the Ghost Waitlist →"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
