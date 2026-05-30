"use client";
import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  { emoji: "🎓", category: "Education Tech", title: "Smart Student Tracking System", impact: "3× Safer Campuses", tags: ["IoT", "Mobile", "Dashboard"], color: "#c8b89a" },
  { emoji: "🤖", category: "Artificial Intelligence", title: "AI Helpdesk Chatbot Platform", impact: "70% Faster Support", tags: ["AI", "NLP", "Automation"], color: "#8a7a64" },
  { emoji: "🎫", category: "Enterprise Software", title: "Smart Ticketing Platform", impact: "60% Less Manual Work", tags: ["SaaS", "Analytics", "Web"], color: "#c8b89a" },
  { emoji: "💰", category: "FinTech", title: "Advanced Billing System", impact: "40% Admin Reduction", tags: ["FinTech", "ERP", "Reports"], color: "#8a7a64" },
  { emoji: "📦", category: "Supply Chain", title: "Enterprise Inventory Management", impact: "3× Operational Efficiency", tags: ["ERP", "Analytics", "Mobile"], color: "#c8b89a" },
  { emoji: "📡", category: "IoT Solutions", title: "IoT Monitoring Dashboard", impact: "99.9% Device Uptime", tags: ["IoT", "Real-time", "Cloud"], color: "#8a7a64" },
];

function useReveal() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

export default function Projects() {
  const { ref, visible } = useReveal();

  return (
    <section id="projects" className="section section--dark" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section__header">
          <div className={`reveal ${visible ? "visible" : ""}`}>
            <div className="t-label" style={{ marginBottom: 20 }}>
              <span style={{ color: "#c8b89a", marginRight: 12 }}>◦</span> Featured Deployments
            </div>
            <h2 className="t-large" style={{ color: "#f5f4f0" }}>products<br />we&apos;ve built</h2>
          </div>
          <div className={`reveal reveal-delay-2 ${visible ? "visible" : ""}`} style={{ maxWidth: 360 }}>
            <p className="t-body">Real-world solutions delivering measurable business impact across industries.</p>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 40px" }}>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className={`project-card reveal ${visible ? "visible" : ""}`}
              style={{ transitionDelay: `${0.08 * i}s` }}
            >
              {/* Background */}
              <div className="project-card__visual">
                <div className="project-card__emoji-bg">{p.emoji}</div>
                {/* Subtle geometric pattern */}
                <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.04 }}>
                  <pattern id={`grid-${i}`} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#f5f4f0" strokeWidth="1" />
                  </pattern>
                  <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
                </svg>
              </div>

              {/* Overlay */}
              <div className="project-card__overlay">
                <div className="project-card__category" style={{ color: p.color }}>{p.category}</div>
                <h3 className="project-card__title">{p.title}</h3>
                <div className="project-card__impact">{p.impact}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", border: "1px solid rgba(255,255,255,0.12)", padding: "3px 8px" }}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Link arrow */}
              <div className="project-card__link">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M3 13L13 3M13 3H5M13 3V11" stroke="#f5f4f0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container" style={{ marginTop: 60, textAlign: "center" }}>
        <a href="#contact" className="btn-outline">Start Your Project →</a>
      </div>
    </section>
  );
}
