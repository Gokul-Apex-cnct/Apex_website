"use client";
import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Torus } from "@react-three/drei";
import * as THREE from "three";

function GhostOrb() {
  const ref = useRef<THREE.Mesh>(null);
  const tRef = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    const t = s.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = t * 0.2;
      ref.current.rotation.z = t * 0.1;
      ref.current.position.y = Math.sin(t * 0.5) * 0.3;
    }
    if (tRef.current) {
      tRef.current.rotation.x = t * 0.15;
      tRef.current.rotation.z = t * 0.1;
    }
  });
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[3, 3, 3]} intensity={0.6} color="#a8d8d0" />
      <pointLight position={[-3, -3, 2]} intensity={0.4} color="#1a3a3a" />
      <Sphere ref={ref} args={[1, 64, 64]}>
        <meshStandardMaterial color="#0d2a2a" roughness={0.05} metalness={0.95} />
      </Sphere>
      <Torus ref={tRef} args={[1.6, 0.03, 16, 100]} rotation={[Math.PI / 3, 0, 0]}>
        <meshStandardMaterial color="#a8d8d0" roughness={0.1} metalness={0.9} opacity={0.6} transparent />
      </Torus>
      <Torus args={[2.2, 0.02, 16, 100]} rotation={[Math.PI / 6, Math.PI / 4, 0]}>
        <meshStandardMaterial color="#a8d8d0" roughness={0.2} metalness={0.8} opacity={0.3} transparent />
      </Torus>
    </>
  );
}

const FEATURES = [
  { icon: "◎", title: "Anonymous Posts", desc: "Share thoughts freely without identity exposure" },
  { icon: "◫", title: "Encrypted Chats", desc: "End-to-end private conversations" },
  { icon: "⬡", title: "Ghost Circles", desc: "Private spaces for trusted communities" },
  { icon: "◉", title: "AI Content Shield", desc: "Smart moderation for a safe environment" },
  { icon: "◈", title: "Disappearing Stories", desc: "24-hour ephemeral content sharing" },
  { icon: "⬛", title: "Zero Data Tracking", desc: "No ads, no tracking, no surveillance" },
];

export default function GhostLaunch() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="ghost" className="ghost-section" ref={ref}>
      {/* Background effects */}
      <div className="ghost-section__bg" />
      <div className="ghost-section__grid" />

      {/* Huge background text */}
      <div className="ghost-headline" aria-hidden>GHOST</div>

      <div className="ghost-content container--wide">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          {/* Left: Content */}
          <div className={`reveal ${visible ? "visible" : ""}`}>
            <div className="ghost-eyebrow">New Product Launch</div>

            <h2 className="ghost-title">
              be anonymous.<br />
              <span>be ghost.</span>
            </h2>

            <p className="ghost-tagline">
              The world&apos;s most private social platform. No identity. No tracking. Just real human expression in its purest form.
            </p>

            <div className="ghost-cta-row">
              <a href="https://ghost-website-tan.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-ghost-primary">
                Get Ghost App 👻 →
              </a>
              <a href="#ghost-register" className="btn-ghost-outline">
                Join Waitlist
              </a>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: 48, marginTop: 64, paddingTop: 40, borderTop: "1px solid rgba(168,216,208,0.1)" }}>
              {[["10K+", "Beta Waitlist"], ["6", "Core Features"], ["0", "Data Stored"]].map(([n, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 200, color: "#a8d8d0", letterSpacing: "-0.03em", lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(168,216,208,0.4)", marginTop: 6 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D Scene */}
          <div className={`reveal reveal-delay-2 ${visible ? "visible" : ""}`} style={{ aspectRatio: "1", position: "relative" }}>
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <GhostOrb />
            </Canvas>
            {/* Label */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center" }}>
              <span style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(168,216,208,0.4)" }}>
                ghost — by apex_cnct
              </span>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className={`ghost-features reveal ${visible ? "visible" : ""}`} style={{ marginTop: 0 }}>
          {FEATURES.map((f, i) => (
            <div key={f.title} className="ghost-feature" style={{ transitionDelay: `${i * 0.07}s` }}>
              <span className="ghost-feature__icon">{f.icon}</span>
              <div className="ghost-feature__title">{f.title}</div>
              <div className="ghost-feature__desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
