"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch("https://formsubmit.co/ajax/founder@cnct.buzz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          message: form.message,
          _subject: `New Apex_CNCT Inquiry from ${form.name}`
        })
      });
      
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert("Transmission failed. Please reach us at founder@cnct.buzz");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred. Please email us directly at founder@cnct.buzz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative border-t border-[var(--grey-800)] bg-[var(--black)] text-[var(--white)] overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          
          {/* Left Column: Heading + Info */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest text-[var(--grey-400)] block mb-6 font-mono">
                // initiation
              </span>
              <h2 className="t-large text-left mb-8">
                let&apos;s start<br />
                something real.
              </h2>
              <p className="text-sm font-light text-[var(--grey-400)] leading-relaxed max-w-md mb-12">
                Have a project or vision in mind? Tell us what you are building. Our founders will respond personally within 24 hours to schedule a deep-dive call.
              </p>
            </div>

            {/* Typography-focused contact links */}
            <div className="space-y-6 font-mono text-sm border-t border-[var(--grey-800)] pt-8">
              <div className="flex items-baseline gap-4">
                <span className="text-[var(--grey-600)] w-24">[email]</span>
                <a href="mailto:founder@cnct.buzz" className="hover:text-[var(--accent)] transition-colors duration-300">
                  founder@cnct.buzz
                </a>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="text-[var(--grey-600)] w-24">[instagram]</span>
                <a href="https://www.instagram.com/cnct.buzz?igsh=MWcyZXYwczl2Y3ducA==" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] transition-colors duration-300">
                  instagram.com/cnct.buzz
                </a>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="text-[var(--grey-600)] w-24">[linkedin]</span>
                <a href="https://www.linkedin.com/in/apex-cnct" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] transition-colors duration-300">
                  linkedin.com/in/apex-cnct
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-10"
                >
                  <div className="space-y-8">
                    {/* Name input */}
                    <div className="group relative">
                      <input
                        required
                        type="text"
                        placeholder="your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--grey-800)] py-4 text-base font-light text-[var(--white)] placeholder-[var(--grey-600)] focus:placeholder-[var(--grey-400)] focus:border-[var(--white)] outline-none transition-colors duration-300 font-mono lowercase"
                      />
                      <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[var(--accent)] transition-all duration-500 group-focus-within:w-full" />
                    </div>

                    {/* Email input */}
                    <div className="group relative">
                      <input
                        required
                        type="email"
                        placeholder="your email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--grey-800)] py-4 text-base font-light text-[var(--white)] placeholder-[var(--grey-600)] focus:placeholder-[var(--grey-400)] focus:border-[var(--white)] outline-none transition-colors duration-300 font-mono lowercase"
                      />
                      <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[var(--accent)] transition-all duration-500 group-focus-within:w-full" />
                    </div>

                    {/* Company input */}
                    <div className="group relative">
                      <input
                        type="text"
                        placeholder="company name"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--grey-800)] py-4 text-base font-light text-[var(--white)] placeholder-[var(--grey-600)] focus:placeholder-[var(--grey-400)] focus:border-[var(--white)] outline-none transition-colors duration-300 font-mono lowercase"
                      />
                      <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[var(--accent)] transition-all duration-500 group-focus-within:w-full" />
                    </div>

                    {/* Message input */}
                    <div className="group relative">
                      <textarea
                        required
                        rows={4}
                        placeholder="tell us about your project..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-transparent border-b border-[var(--grey-800)] py-4 text-base font-light text-[var(--white)] placeholder-[var(--grey-600)] focus:placeholder-[var(--grey-400)] focus:border-[var(--white)] outline-none resize-none transition-colors duration-300 font-mono lowercase"
                      />
                      <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[var(--accent)] transition-all duration-500 group-focus-within:w-full" />
                    </div>
                  </div>

                  {/* Elegant Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group flex items-center justify-between w-full border border-[var(--grey-800)] hover:border-[var(--white)] py-5 px-8 font-mono text-sm tracking-widest text-[var(--white)] transition-all duration-500 relative overflow-hidden"
                  >
                    <span className="relative z-10 uppercase">
                      {loading ? "transmitting..." : "submit inquiry"}
                    </span>
                    <span className="relative z-10 flex items-center gap-2">
                      <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                    </span>
                    <div className="absolute inset-0 bg-[var(--white)] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left opacity-5 pointer-events-none" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-[var(--grey-800)] p-12 text-center flex flex-col items-center justify-center min-h-[400px]"
                >
                  <span className="text-4xl mb-6">✓</span>
                  <h3 className="text-xl font-normal lowercase tracking-tight mb-4 font-heading">
                    inquiry received successfully
                  </h3>
                  <p className="text-xs text-[var(--grey-400)] max-w-sm font-light leading-relaxed">
                    our engineering squad has been notified. a team founder will connect with you via email within 24 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
