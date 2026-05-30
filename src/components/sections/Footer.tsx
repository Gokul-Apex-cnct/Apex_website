"use client";

import { motion } from "framer-motion";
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
  { label: "linkedin", href: "https://linkedin.com/company/apexcnct" },
  { label: "whatsapp", href: "https://wa.me/91XXXXXXXXXX" },
  { label: "email", href: "mailto:hello@apexcnct.com" },
];

export default function Footer() {
  return (
    <footer className="py-24 relative border-t border-[var(--grey-800)] bg-[var(--black)] text-[var(--white)] overflow-hidden font-mono text-xs">
      <div className="container-custom relative z-10">
        
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Logo / Tagline */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-normal lowercase tracking-tight text-[var(--white)] font-heading">
              apex_cnct.
            </h3>
            <p className="text-[var(--grey-400)] leading-relaxed max-w-sm font-light lowercase">
              Designing, developing, deploying, and maintaining elite software and custom digital products for forward-thinking organizations globally.
            </p>
          </div>

          {/* Links Column */}
          <div className="space-y-4">
            <span className="text-[var(--grey-600)] block uppercase tracking-widest text-[10px] font-bold">
              // navigation
            </span>
            <ul className="space-y-2">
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

          {/* Socials / External links */}
          <div className="space-y-4">
            <span className="text-[var(--grey-600)] block uppercase tracking-widest text-[10px] font-bold">
              // networks
            </span>
            <ul className="space-y-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--grey-400)] hover:text-[var(--white)] transition-colors duration-300 lowercase flex items-center gap-1.5"
                  >
                    {link.label}
                    <ArrowRight size={10} className="-rotate-45" />
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-[var(--grey-800)] mt-2">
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

        {/* Bottom Section */}
        <div className="border-t border-[var(--grey-800)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[var(--grey-600)]">
          <p className="lowercase font-light">
            © 2026 apex_cnct. all rights reserved.
          </p>
          <p className="lowercase font-light">
            built with absolute engineering rigor.
          </p>
        </div>

      </div>
    </footer>
  );
}
