"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus } from "@react-three/drei";
import * as THREE from "three";

function AboutOrb() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    const t = s.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.x = t * 0.1;
      ref.current.rotation.y = t * 0.15;
    }
  });
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 3, 3]} intensity={1} color="#c8b89a" />
      <pointLight position={[-2, 2, 2]} intensity={0.4} color="#ffffff" />
      <Torus ref={ref} args={[1.2, 0.04, 16, 100]}>
        <meshStandardMaterial color="#c8b89a" roughness={0.2} metalness={0.9} />
      </Torus>
      <Torus args={[0.8, 0.03, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#5c5a55" roughness={0.4} metalness={0.7} />
      </Torus>
    </>
  );
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="section section--dark" ref={ref}>
      {/* Ticker strip */}
      <div className="ticker" style={{ marginBottom: 0 }}>
        <div className="ticker__inner">
          {["Custom Software", "AI Solutions", "Mobile Apps", "ERP Systems", "IoT Solutions", "Web Platforms", "Cloud DevOps", "Enterprise Tech"].flatMap(i => [
            <div key={i + "1"} className="ticker__item"><span className="ticker__dot" />{i}</div>,
            <div key={i + "2"} className="ticker__item"><span className="ticker__dot" />{i}</div>,
          ])}
        </div>
      </div>

      <div className="container" style={{ paddingTop: 100 }}>
        <div className="about-split">
          {/* Visual */}
          <div
            className={`about-visual reveal ${visible ? "visible" : ""}`}
            style={{ borderRadius: 0 }}
          >
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
              <AboutOrb />
            </Canvas>
            {/* Overlay info */}
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(135deg, rgba(12,12,11,0.6) 0%, transparent 60%)",
              display: "flex", flexDirection: "column", justifyContent: "flex-end",
              padding: 32,
            }}>
              <span className="t-label" style={{ color: "rgba(200,184,154,0.7)", letterSpacing: "0.2em" }}>Enterprise Technology</span>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 200, letterSpacing: "-0.03em", color: "#f5f4f0", marginTop: 8 }}>
                Since 2024
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={`reveal reveal-delay-2 ${visible ? "visible" : ""}`}>
            <div className="t-label" style={{ marginBottom: 32 }}>
              <span style={{ color: "#c8b89a", marginRight: 12 }}>◦</span> About Apex_CNCT
            </div>

            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem,4vw,4rem)", fontWeight: 300, letterSpacing: "-0.03em", lineHeight: 1.05, color: "#f5f4f0", marginBottom: 32, textTransform: "lowercase" }}>
              where engineering<br />meets precision
            </h2>

            <p className="t-body" style={{ marginBottom: 24 }}>
              Apex_CNCT is a technology company specializing in custom software development, AI solutions, automation systems, enterprise applications, and digital transformation services.
            </p>

            <p className="t-body" style={{ marginBottom: 48 }}>
              We partner directly with clients to understand their business challenges and create scalable technology solutions that generate measurable results. Our mission is to make enterprise-grade technology accessible to businesses of every size.
            </p>

            {/* Feature list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              {[
                "Direct Founder-Level Support",
                "End-to-End Development",
                "AI-First Approach",
                "Scalable Architecture",
              ].map((f, i) => (
                <div key={f} style={{ padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)" }}>{f}</span>
                  <span style={{ color: "rgba(200,184,154,0.6)", fontSize: "0.75rem" }}>0{i + 1}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 40 }}>
              <a href="#services" className="btn-primary">Explore Services →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
