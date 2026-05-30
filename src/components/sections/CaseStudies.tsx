"use client";
import { useEffect, useRef, useState } from "react";

const METRICS = [
  { num: "20+", label: "Projects successfully deployed across industries" },
  { num: "70%", label: "Average reduction in manual workload for clients" },
  { num: "3×", label: "Operational efficiency gains across ERP implementations" },
  { num: "10+", label: "Cities where our solutions are actively running" },
];

function AnimatedNum({ value, suffix = "" }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState("0");
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !animated) {
        setAnimated(true);
        const num = parseFloat(value);
        if (isNaN(num)) { setShown(value); return; }
        const dur = 2000;
        const step = num / (dur / 16);
        let cur = 0;
        const int = setInterval(() => {
          cur += step;
          if (cur >= num) { setShown(num % 1 === 0 ? String(num) : num.toFixed(1)); clearInterval(int); }
          else setShown(String(Math.floor(cur)));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value, animated]);

  return <div ref={ref} className="metric-item__num">{shown}{suffix}</div>;
}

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

export default function CaseStudies() {
  const { ref, visible } = useReveal();

  return (
    <section className="section section--dark" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section__header">
          <div className={`reveal ${visible ? "visible" : ""}`}>
            <div className="t-label" style={{ marginBottom: 20 }}>
              <span style={{ color: "#c8b89a", marginRight: 12 }}>◦</span> Business Impact
            </div>
            <h2 className="t-large" style={{ color: "#f5f4f0" }}>results<br />that speak</h2>
          </div>
        </div>

        <div className={`metrics-grid reveal ${visible ? "visible" : ""}`}>
          {METRICS.map((m, i) => {
            const raw = m.num.replace(/[^0-9.]/g, "");
            const suffix = m.num.replace(/[0-9.]/g, "");
            return (
              <div key={m.num} className="metric-item" style={{ transitionDelay: `${i * 0.1}s` }}>
                <AnimatedNum value={raw} suffix={suffix} />
                <div className="metric-item__label">{m.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
