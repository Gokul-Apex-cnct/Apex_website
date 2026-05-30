"use client";
import { useEffect, useRef, useState } from "react";

const TESTIMONIALS = [
  { name: "Rajesh Mehta", role: "CTO, LogiTrack India", quote: "Apex_CNCT built our entire logistics platform in 3 months. The quality is exceptional — we scaled 3x in the first year.", stars: 5 },
  { name: "Priya Sharma", role: "Director, Finvest Capital", quote: "The billing system they delivered transformed our finance operations. 40% reduction in admin overhead within 2 months.", stars: 5 },
  { name: "Anand Kumar", role: "Operations Head, RetailMax", quote: "Their IoT monitoring dashboard gave us visibility we never had before. 99.9% uptime on all connected devices.", stars: 5 },
  { name: "Principal, Bright Future Academy", role: "Education Institution, Hyderabad", quote: "The student tracking system brought parents peace of mind and gave us complete operational oversight.", stars: 5 },
  { name: "IT Head, Global Public School", role: "Education Institution, Mumbai", quote: "AI chatbot cut our parent query response time by 70%. Staff can now focus on education, not logistics.", stars: 5 },
  { name: "Admin, TechVista High School", role: "Education Institution, Bangalore", quote: "The management system they built is intuitive, fast, and covers every workflow we needed. Highly recommended.", stars: 5 },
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

export default function Testimonials() {
  const { ref, visible } = useReveal();

  return (
    <section className="section section--ink" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="section__header">
          <div className={`reveal ${visible ? "visible" : ""}`}>
            <div className="t-label" style={{ marginBottom: 20 }}>
              <span style={{ color: "#c8b89a", marginRight: 12 }}>◦</span> Client Voices
            </div>
            <h2 className="t-large" style={{ color: "#f5f4f0" }}>what they<br />say about us</h2>
          </div>
        </div>

        <div className={`testimonial-strip reveal ${visible ? "visible" : ""}`}>
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className="testimonial-item" style={{ transitionDelay: `${i * 0.07}s` }}>
              <div>
                <div className="testimonial-item__name">{t.name}</div>
                <div className="testimonial-item__role">{t.role}</div>
              </div>
              <div className="testimonial-item__quote">&ldquo;{t.quote}&rdquo;</div>
              <div className="testimonial-item__stars">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <svg key={j} width="12" height="12" viewBox="0 0 12 12" fill="#c8b89a">
                    <path d="M6 1l1.5 3L11 4.5l-2.5 2.5.5 3.5L6 8.5 3 10.5l.5-3.5L1 4.5 4.5 4z"/>
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
