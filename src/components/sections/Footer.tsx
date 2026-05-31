"use client";

import { ArrowRight, ExternalLink } from "lucide-react";

const FOOTER_LINKS = [
  { label: "about", href: "#about" },
  { label: "services", href: "#services" },
  { label: "projects", href: "#projects" },
  { label: "why us", href: "#why-us" },
  { label: "ghost 👻", href: "#ghost" },
  { label: "contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "email", href: "mailto:founder@cnct.buzz" },
  { label: "instagram", href: "https://www.instagram.com/cnct.buzz?igsh=MWcyZXYwczl2Y3ducA==" },
  { label: "linkedin", href: "https://www.linkedin.com/in/apex-cnct" },
];

export default function Footer() {
  return (
    <footer className="py-24 relative border-t border-[var(--grey-800)] bg-[var(--black)] text-[var(--white)] overflow-hidden font-mono text-[11px] tracking-wide">
      <div className="container relative z-10">
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 items-start">
          
          {/* Brand Intro */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-lg font-normal lowercase tracking-tight text-[var(--white)] font-heading">
              apex_cnct.
            </h3>
            <p className="text-[var(--grey-400)] leading-relaxed max-w-sm font-light lowercase">
              Designing, developing, deploying, and maintaining custom enterprise systems and elite digital products for forward-thinking organizations globally.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <span className="text-[var(--grey-600)] block uppercase tracking-widest text-[10px] font-semibold">
              // navigation
            </span>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[var(--grey-400)] hover:text-[var(--white)] transition-colors duration-300 lowercase"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Platforms */}
          <div className="space-y-4">
            <span className="text-[var(--grey-600)] block uppercase tracking-widest text-[10px] font-semibold">
              // networks
            </span>
            <ul className="space-y-2.5">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--grey-400)] hover:text-[var(--white)] transition-colors duration-300 lowercase flex items-center gap-1.5"
                  >
                    {link.label}
                    <ArrowRight size={10} className="-rotate-45 text-[var(--grey-600)]" />
                  </a>
                </li>
              ))}
              <li className="pt-3 border-t border-[var(--grey-800)] mt-3">
                <a
                  href="https://ghoststandalone.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:text-[var(--white)] transition-colors duration-300 lowercase flex items-center gap-1.5 font-bold"
                >
                  ghost platform 👻
                  <ExternalLink size={10} />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Meta Details */}
        <div className="border-t border-[var(--grey-800)] mt-20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[var(--grey-600)] font-light text-[10px]">
          <p className="lowercase">
            © 2026 apex_cnct. all rights reserved.
          </p>
          <p className="lowercase flex items-center gap-1">
            built with absolute engineering rigor.
          </p>
        </div>

      </div>
    </footer>
  );
}
