"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const FEATURES = [
  { num: "01", tag: "[node: core_align]", title: "direct founder-level support", desc: "Work directly with the core engineering founders. Zero layers of project managers or account executives. Pure technical alignment." },
  { num: "02", tag: "[cycle: full_stack]", title: "end-to-end delivery", desc: "From whiteboard architecture to production deployment and lifelong proactive system maintenance. We own the stack." },
  { num: "03", tag: "[orchestrator: active]", title: "ai-first intelligence", desc: "Bespoke automation, LLM orchestration, and intelligent system integrations engineered directly into your product DNA." },
  { num: "04", tag: "[infra: serverless]", title: "engineered scalability", desc: "Monolith or microservices, designed for massive load and seamless horizontal expansion from day one." },
  { num: "05", tag: "[hash: sha_256]", title: "impenetrable security", desc: "Built with rigorous zero-trust security standards, end-to-end encryption, and rigorous vulnerability testing." },
  { num: "06", tag: "[velocity: optimal]", title: "rapid cycle time", desc: "Deploying high-fidelity products in weeks, not quarters, powered by elite agile engineering methodologies." },
  { num: "07", tag: "[billing: clean]", title: "transparent economics", desc: "High-end corporate software with startup-friendly transparency. No hidden retainers or licensing markup." },
  { num: "08", tag: "[check: 24_7_365]", title: "continuous evolution", desc: "24/7 proactive system monitoring, optimization, and seamless adaptive upgrades as your user base grows." },
];

export default function WhyChooseUs() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section id="why-us" className="py-32 relative border-t border-[var(--grey-800)] bg-[var(--black)] text-[var(--white)] overflow-hidden">
      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <div className="grid md:grid-cols-2 gap-12 mb-24 items-end">
          <div>
            <span className="text-xs uppercase tracking-widest text-[var(--grey-400)] block mb-6 font-mono">
              // why apex_cnct
            </span>
            <h2 className="t-large text-left">
              built different.<br />
              delivered better.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm font-light text-[var(--grey-400)] leading-relaxed">
              We reject bloated agency processes and generic templates. Apex_CNCT operates as a high-velocity, elite digital engineering squad that builds for impact.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--grey-800)]">
          {FEATURES.map((feat, index) => {
            const isHovered = hoveredCard === feat.num;
            return (
              <motion.div
                key={feat.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredCard(feat.num)}
                onMouseLeave={() => setHoveredCard(null)}
                className="p-8 border-r border-b border-[var(--grey-800)] flex flex-col justify-between min-h-[320px] group hover:bg-[var(--ink)] transition-colors duration-500 relative overflow-hidden"
              >
                {/* Asymmetric Technical Grid overlay on hover */}
                <div 
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none"
                  style={{
                    backgroundImage: "linear-gradient(rgba(200,184,154,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(200,184,154,0.01) 1px, transparent 1px)",
                    backgroundSize: "15px 15px",
                    opacity: isHovered ? 0.3 : 0
                  }}
                />

                {/* Technical crosshair "+" elements at corners */}
                <div 
                  className="absolute top-2 right-2 text-[8px] font-mono text-[var(--grey-600)] pointer-events-none select-none transition-colors duration-300"
                  style={{ color: isHovered ? "#c8b89a" : "var(--grey-800)" }}
                >
                  +
                </div>
                <div 
                  className="absolute bottom-2 right-2 text-[8px] font-mono text-[var(--grey-600)] pointer-events-none select-none transition-colors duration-300"
                  style={{ color: isHovered ? "#c8b89a" : "var(--grey-800)" }}
                >
                  +
                </div>

                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-[var(--grey-600)] group-hover:text-[var(--accent)] transition-colors duration-300">
                      [{feat.num}]
                    </span>
                    <span className="text-[9px] font-mono text-[var(--grey-600)] uppercase tracking-wider">
                      {feat.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-normal lowercase tracking-tight mt-8 mb-4 text-[var(--white)] font-heading leading-tight group-hover:translate-x-1 transition-transform duration-300">
                    {feat.title}
                  </h3>
                </div>
                
                <p className="text-xs text-[var(--grey-400)] font-light leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
