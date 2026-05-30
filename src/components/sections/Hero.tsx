"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Torus, Box, Sphere, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

// 3D floating geometry
function Scene3D() {
  const torusRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const boxRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.15;
      torusRef.current.rotation.y = t * 0.2;
      torusRef.current.position.y = Math.sin(t * 0.5) * 0.3;
    }
    if (sphereRef.current) {
      sphereRef.current.rotation.x = t * 0.1;
      sphereRef.current.rotation.z = t * 0.15;
      sphereRef.current.position.x = Math.sin(t * 0.3) * 0.5;
    }
    if (boxRef.current) {
      boxRef.current.rotation.x = t * 0.2;
      boxRef.current.rotation.y = t * 0.1;
      boxRef.current.position.y = Math.cos(t * 0.4) * 0.4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#f5f4f0" />
      <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#c8b89a" />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />

      {/* Main torus */}
      <Torus ref={torusRef} args={[1.5, 0.06, 16, 100]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#c8b89a" roughness={0.3} metalness={0.8} />
      </Torus>

      {/* Inner torus */}
      <Torus args={[1.0, 0.04, 16, 100]} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#ffffff" roughness={0.5} metalness={0.6} opacity={0.4} transparent />
      </Torus>

      {/* Distorted sphere */}
      <Sphere ref={sphereRef} args={[0.5, 64, 64]} position={[2.5, 0.5, -1]}>
        <MeshDistortMaterial color="#2e2d2a" roughness={0.2} metalness={0.9} distort={0.3} speed={2} />
      </Sphere>

      {/* Box wireframe */}
      <Box ref={boxRef} args={[0.6, 0.6, 0.6]} position={[-2.5, -0.5, -1]}>
        <meshStandardMaterial color="#5c5a55" wireframe />
      </Box>

      {/* Small spheres orbiting */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <SmallOrb key={i} index={i} />
      ))}
    </>
  );
}

function SmallOrb({ index }: { index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const angle = (index / 6) * Math.PI * 2;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      const a = angle + t * 0.3;
      ref.current.position.x = Math.cos(a) * 2.5;
      ref.current.position.y = Math.sin(a * 0.7) * 0.8;
      ref.current.position.z = Math.sin(a) * 2.5;
    }
  });

  return (
    <Sphere ref={ref} args={[0.05, 8, 8]}>
      <meshStandardMaterial color="#c8b89a" emissive="#c8b89a" emissiveIntensity={0.3} />
    </Sphere>
  );
}

const WORDS = ["transforming", "ideas", "into", "powerful", "digital", "products"];

export default function Hero() {
  const [revealed, setRevealed] = useState<boolean[]>(new Array(WORDS.length).fill(false));
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    WORDS.forEach((_, i) => {
      setTimeout(() => {
        setRevealed(prev => { const n = [...prev]; n[i] = true; return n; });
      }, 400 + i * 100);
    });
    setTimeout(() => setStatsVisible(true), 1200);
  }, []);

  const stats = [
    { num: "20+", label: "Projects Deployed" },
    { num: "10+", label: "Cities Served" },
    { num: "98%", label: "Client Satisfaction" },
    { num: "24/7", label: "Support Available" },
  ];

  return (
    <section id="home" className="hero">
      {/* 3D Canvas Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.6 }}>
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          <Scene3D />
        </Canvas>
      </div>

      {/* Subtle vignette */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(12,12,11,0.7) 100%)", zIndex: 1, pointerEvents: "none" }} />

      {/* Content */}
      <div className="hero__content" style={{ zIndex: 2 }}>
        {/* Eyebrow */}
        <div className="hero__eyebrow">
          <div className="hero__dot" />
          <span className="t-label">Software Development & AI Solutions</span>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 6, height: 6, background: "#4ade80", borderRadius: "50%", animation: "none" }} />
            <span className="t-label" style={{ color: "#4ade80" }}>Available for Projects</span>
          </div>
        </div>

        {/* Headline */}
        <div className="hero__headline t-hero" style={{ fontFamily: "var(--font-heading)" }}>
          {WORDS.map((word, i) => (
            <span key={word} className="hero__word" style={{ display: "inline-block", overflow: "hidden", marginRight: "0.25em" }}>
              <span
                style={{
                  display: "inline-block",
                  transform: revealed[i] ? "translateY(0)" : "translateY(110%)",
                  transition: `transform 1s cubic-bezier(0.19, 1, 0.22, 1) ${i * 0.05}s`,
                }}
              >
                {word}
              </span>
            </span>
          ))}
        </div>

        {/* Sub */}
        <motion.div
          className="hero__sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <p className="t-body">
            Custom software, AI solutions, automation systems, web &amp; mobile applications, ERP, IoT — tailored to your business.
          </p>
          <div style={{ display: "flex", gap: 16, marginTop: 32 }}>
            <a href="#contact" className="btn-primary">Book Free Consultation →</a>
            <a href="#projects" className="btn-outline">View Projects</a>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="hero__stats" style={{ opacity: statsVisible ? 1 : 0, transition: "opacity 0.8s ease 0.2s" }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="hero__stat-num">{s.num}</div>
              <div className="hero__stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span className="t-label" style={{ writingMode: "vertical-rl", marginTop: 8 }}>Scroll</span>
      </div>
    </section>
  );
}
