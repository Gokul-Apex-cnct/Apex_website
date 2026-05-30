"use client";
import { useEffect, useRef, useState } from "react";

const SERVICES = [
  { num: "01", icon: "⬡", title: "Custom Software\nDevelopment", tags: ["Web", "API", "Full-Stack"], desc: "Bespoke web platforms, internal tools, dashboards, and SaaS applications engineered to your exact specifications." },
  { num: "02", icon: "◈", title: "AI & Machine\nLearning", tags: ["NLP", "Vision", "LLMs"], desc: "AI chatbots, recommendation engines, predictive analytics, and intelligent automation using cutting-edge models." },
  { num: "03", icon: "◎", title: "Mobile App\nDevelopment", tags: ["iOS", "Android", "React Native"], desc: "Cross-platform and native mobile applications with clean interfaces, performant architecture, and great UX." },
  { num: "04", icon: "⬛", title: "ERP & Enterprise\nSystems", tags: ["ERP", "CRM", "Workflow"], desc: "End-to-end enterprise resource planning systems — inventory, HR, billing, procurement, and operations." },
  { num: "05", icon: "◉", title: "IoT Solutions &\nAutomation", tags: ["IoT", "SCADA", "Real-time"], desc: "Connected device ecosystems, smart monitoring dashboards, industrial automation, and predictive maintenance." },
  { num: "06", icon: "◫", title: "Cloud & DevOps\nInfrastructure", tags: ["AWS", "CI/CD", "Docker"], desc: "Scalable cloud architecture, deployment pipelines, containerization, and 24/7 infrastructure monitoring." },
];

function useReveal() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

export default function Services() {
  const { ref, visible } = useReveal();

  return (
    <section id="services" className="section section--ink" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section__header">
          <div className={`reveal ${visible ? "visible" : ""}`}>
            <div className="t-label" style={{ marginBottom: 20 }}>
              <span style={{ color: "#c8b89a", marginRight: 12 }}>◦</span> What We Build
            </div>
            <h2 className="t-large" style={{ color: "#f5f4f0" }}>our services</h2>
          </div>
          <div className={`reveal reveal-delay-2 ${visible ? "visible" : ""}`} style={{ maxWidth: 360 }}>
            <p className="t-body">
              From idea to deployment — we handle the full product lifecycle with precision-engineered solutions.
            </p>
          </div>
        </div>
      </div>

      <div style={{ borderLeft: "1px solid rgba(255,255,255,0.08)", marginLeft: 40, marginRight: 40 }}>
        <div className="services-grid">
          {SERVICES.map((s, i) => (
            <div
              key={s.num}
              className={`service-card reveal ${visible ? "visible" : ""}`}
              style={{ transitionDelay: `${0.05 * i}s` }}
            >
              <div className="service-card__number">{s.num}</div>
              <div className="service-card__icon" style={{ fontSize: "1.8rem", lineHeight: 1 }}>{s.icon}</div>
              <h3 className="service-card__title">
                {s.title.split("\n").map((l, j) => (
                  <span key={j}>{l}{j === 0 && <br />}</span>
                ))}
              </h3>
              <p className="service-card__desc">{s.desc}</p>
              <div className="service-card__tags">
                {s.tags.map(t => <span key={t} className="service-card__tag">{t}</span>)}
              </div>
              {/* Arrow */}
              <div className="service-card__arrow" style={{ color: "#f5f4f0" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
