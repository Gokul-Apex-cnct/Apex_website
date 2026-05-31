"use client";
import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus, Box, Sphere, Octahedron, Icosahedron, Dodecahedron } from "@react-three/drei";
import * as THREE from "three";

const SERVICES = [
  { num: "01", shape: "box", title: "Custom Software\nDevelopment", tags: ["Web", "API", "Full-Stack"], desc: "Bespoke web platforms, internal tools, dashboards, and SaaS applications engineered to your exact specifications." },
  { num: "02", shape: "distort", title: "AI & Machine\nLearning", tags: ["NLP", "Vision", "LLMs"], desc: "AI chatbots, recommendation engines, predictive analytics, and intelligent automation using cutting-edge models." },
  { num: "03", shape: "torus", title: "Mobile App\nDevelopment", tags: ["iOS", "Android", "React Native"], desc: "Cross-platform and native mobile applications with clean interfaces, performant architecture, and great UX." },
  { num: "04", shape: "octa", title: "ERP & Enterprise\nSystems", tags: ["ERP", "CRM", "Workflow"], desc: "End-to-end enterprise resource planning systems — inventory, HR, billing, procurement, and operations." },
  { num: "05", shape: "ico", title: "IoT Solutions &\nAutomation", tags: ["IoT", "SCADA", "Real-time"], desc: "Connected device ecosystems, smart monitoring dashboards, industrial automation, and predictive maintenance." },
  { num: "06", shape: "dodeca", title: "Cloud & DevOps\nInfrastructure", tags: ["AWS", "CI/CD", "Docker"], desc: "Scalable cloud architecture, deployment pipelines, containerization, and 24/7 infrastructure monitoring." },
];

function ServiceMesh({ type, isHovered }: { type: string; isHovered: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      const speed = isHovered ? 1.4 : 0.3;
      meshRef.current.rotation.x = t * speed * 0.4;
      meshRef.current.rotation.y = t * speed * 0.8;
    }
  });

  const materialProps = {
    color: isHovered ? "#c8b89a" : "#2e2d2a",
    wireframe: true,
    roughness: 0.5,
    metalness: 0.8
  };

  switch (type) {
    case "box":
      return <Box ref={meshRef} args={[1.5, 1.5, 1.5]}><meshStandardMaterial {...materialProps} /></Box>;
    case "distort":
      return <Sphere ref={meshRef} args={[1.0, 10, 10]}><meshStandardMaterial {...materialProps} /></Sphere>;
    case "torus":
      return <Torus ref={meshRef} args={[1.0, 0.2, 8, 24]}><meshStandardMaterial {...materialProps} /></Torus>;
    case "octa":
      return <Octahedron ref={meshRef} args={[1.2]}><meshStandardMaterial {...materialProps} /></Octahedron>;
    case "ico":
      return <Icosahedron ref={meshRef} args={[1.2]}><meshStandardMaterial {...materialProps} /></Icosahedron>;
    case "dodeca":
    default:
      return <Dodecahedron ref={meshRef} args={[1.2]}><meshStandardMaterial {...materialProps} /></Dodecahedron>;
  }
}

function ServiceCard3D({ type, isHovered }: { type: string; isHovered: boolean }) {
  return (
    <div style={{ width: 64, height: 64, position: "relative" }}>
      <Canvas camera={{ position: [0, 0, 3], fov: 45 }} style={{ pointerEvents: "none" }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} intensity={0.8} />
        <ServiceMesh type={type} isHovered={isHovered} />
      </Canvas>
    </div>
  );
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

export default function Services() {
  const { ref, visible } = useReveal();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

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
          {SERVICES.map((s, i) => {
            const isHovered = hoveredCard === s.num;
            return (
              <div
                key={s.num}
                className={`service-card reveal ${visible ? "visible" : ""}`}
                style={{ transitionDelay: `${0.05 * i}s` }}
                onMouseEnter={() => setHoveredCard(s.num)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Asymmetric Mechanical background grids on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                    opacity: isHovered ? 0.3 : 0
                  }}
                />

                <div className="flex justify-between items-start mb-6">
                  <div className="service-card__number">{s.num}</div>
                  <ServiceCard3D type={s.shape} isHovered={isHovered} />
                </div>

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
                <div 
                  className="service-card__arrow" 
                  style={{ 
                    color: isHovered ? "#c8b89a" : "#f5f4f0",
                    transform: isHovered ? "translate(4px, -4px)" : "none",
                    transition: "transform 0.4s var(--ease-out), color 0.4s var(--ease-out)"
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
