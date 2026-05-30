"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [cursorRing, setCursorRing] = useState({ x: 0, y: 0 });
  const ringRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // Smooth ring follow
  useEffect(() => {
    let raf: number;
    const animate = () => {
      ringRef.current.x += (cursorPos.x - ringRef.current.x) * 0.12;
      ringRef.current.y += (cursorPos.y - ringRef.current.y) * 0.12;
      setCursorRing({ ...ringRef.current });
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [cursorPos]);

  return (
    <>
      {/* Custom Cursor */}
      <div className="cursor" style={{ position: "fixed", zIndex: 9999, pointerEvents: "none" }}>
        <div
          className="cursor__dot"
          style={{ position: "fixed", left: cursorPos.x, top: cursorPos.y, width: 8, height: 8, background: "#f5f4f0", borderRadius: "50%", transform: "translate(-50%, -50%)", mixBlendMode: "difference" }}
        />
        <div
          className="cursor__ring"
          style={{ position: "fixed", left: cursorRing.x, top: cursorRing.y, width: 36, height: 36, border: "1px solid rgba(245,244,240,0.35)", borderRadius: "50%", transform: "translate(-50%, -50%)", mixBlendMode: "difference", transition: "width 0.2s, height 0.2s" }}
        />
      </div>

      {/* Navbar */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="navbar__logo">
          {/* Logo mark — stylized apex triangle */}
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 3L26 24H2L14 3Z" stroke="#f5f4f0" strokeWidth="1.2" fill="none"/>
            <path d="M9 18H19" stroke="#f5f4f0" strokeWidth="1.2" strokeLinecap="round"/>
            <circle cx="14" cy="3" r="1.5" fill="#c8b89a"/>
          </svg>
          <span className="navbar__logo-text">Apex_CNCT</span>
        </a>

        <ul className="navbar__nav">
          {NAV_LINKS.map(l => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li><a href="#ghost" className="ghost-link">Ghost ◦</a></li>
        </ul>

        <a href="#contact" className="navbar__cta">Start a Project</a>

        <button
          className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`mobile-menu ${menuOpen ? "open" : ""}`}
            style={{ position: "fixed", inset: 0, background: "#0c0c0b", zIndex: 998, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40 }}
          >
            {[...NAV_LINKS, { label: "Ghost ◦", href: "#ghost" }].map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem,8vw,4rem)", fontWeight: 300, color: "#f5f4f0", textDecoration: "none", letterSpacing: "-0.02em" }}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="btn-primary"
              style={{ marginTop: 20 }}
            >
              Start a Project
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
