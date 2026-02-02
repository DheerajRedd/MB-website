"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CONTACT_EMAIL = "microbasehyd@gmail.com";

const branches = [
  {
    id: "hyderabad",
    label: "Hyderabad",
    addressLines: [
      "Microbase Computers",
      "8-3-222/1/6, Plot No. 126",
      "1st Floor, Madhura Nagar, Ameerpet",
      "Hyderabad 500 038, Telangana, India",
    ],
    mapQuery:
      "8-3-222/1/6+Plot+No+126+Madhura+Nagar+Ameerpet+Hyderabad+500038+India",
  },
  {
    id: "vizag",
    label: "Vizag",
    addressLines: [
      "Microbase Computers",
      "Plot No. 45, Sector 2, MVP Colony",
      "Near RK Beach Road",
      "Visakhapatnam 530 017, Andhra Pradesh, India",
    ],
    mapQuery: "Plot+No+45+MVP+Colony+Visakhapatnam+530017+India",
  },
  {
    id: "vijayawada",
    label: "Vijayawada",
    addressLines: [
      "Microbase Computers",
      "D.No. 12-34-56, MG Road",
      "Benz Circle, Vijayawada",
      "Vijayawada 520 010, Andhra Pradesh, India",
    ],
    mapQuery: "MG+Road+Benz+Circle+Vijayawada+520010+India",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [selectedBranch, setSelectedBranch] = useState(branches[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      "Contact from Microbase Computers website"
    );
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nReason / Message:\n${reason}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero — same gradient & grid as About Us */}
      <section className="relative overflow-hidden bg-[#0a0a0a] px-4 py-14 sm:py-16 lg:py-20">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `radial-gradient(ellipse 80% 50% at 50% 0%, rgba(107, 181, 229, 0.12) 0%, transparent 55%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">
              Get in touch
            </span>
            <h1 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Contact Us
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-base text-gray-400 sm:text-lg leading-relaxed">
              Have a question or want to discuss your requirements? We&apos;re
              here to help.
            </p>
          </motion.header>
        </div>
      </section>

      {/* Content — same dark section as About */}
      <section className="relative bg-[#111] px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8 border-t border-white/10">
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="grid gap-14 lg:gap-20 lg:grid-cols-2 lg:items-start">
            {/* Left: vertical rail + contact blocks */}
            <motion.section
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05, duration: 0.4 }}
              className="relative pl-8 sm:pl-10"
            >
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-brand-red via-brand-red/70 to-transparent" />
              <div className="space-y-12">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="h-2 w-2 rounded-full bg-brand-red shrink-0 ring-4 ring-brand-red/10" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                      Registered Office
                    </span>
                  </div>
                  <address className="text-gray-400 text-base sm:text-lg not-italic leading-relaxed tracking-tight">
                    Microbase Computers
                    <br />
                    F-101, C-49 & 50, Classic Homes Apartment
                    <br />
                    Madhura Nagar, Ameerpet
                    <br />
                    Hyderabad 500 038, Andhra Pradesh, India
                  </address>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="h-2 w-2 rounded-full bg-brand-red shrink-0 ring-4 ring-brand-red/10" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                      Sales & Services
                    </span>
                  </div>
                  <address className="text-gray-400 text-base sm:text-lg not-italic leading-relaxed tracking-tight mb-6">
                    8-3-222/1/6, Plot No. 126
                    <br />
                    1st Floor, Beside Allahabad Bank Lane
                    <br />
                    Madhura Nagar, Ameerpet
                    <br />
                    Hyderabad 500 038, Andhra Pradesh, India
                  </address>
                  <ul className="space-y-4 text-sm sm:text-base text-gray-400">
                    <li className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-red/80 shrink-0" />
                      <span>Phone: +91 40 2375 0229, 2374 4316, 2374 5934</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-red/80 shrink-0" />
                      <span>Fax: +91 40 2373 5124</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-red/80 shrink-0" />
                      <span>Mobile: +91 99897 73119</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-red/80 shrink-0" />
                      <a
                        href="mailto:sales@microbasehyd.com"
                        className="text-brand-red hover:text-white transition-colors font-medium"
                      >
                        sales@microbasehyd.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Right: form — dark inputs, same accent as About */}
            <motion.section
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="lg:sticky lg:top-24"
            >
              <div className="pt-8 lg:pt-0 lg:pl-12 lg:border-l lg:border-white/10">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="h-px flex-1 max-w-12 bg-brand-red rounded-full" />
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Send a message
                  </h2>
                </div>
                <p className="text-sm text-gray-400 mb-7">
                  We usually respond within 24 hours.
                </p>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
                    >
                      Full name <span className="text-brand-red">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-white/20 bg-white/5 px-4 py-3.5 text-white placeholder-gray-500 focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none transition-all touch-manipulation"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
                      >
                        Phone <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full min-h-[44px] rounded-xl border border-white/20 bg-white/5 px-4 py-3.5 text-white placeholder-gray-500 focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none transition-all touch-manipulation"
                        placeholder="+91 ..."
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
                      >
                        Email <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full min-h-[44px] rounded-xl border border-white/20 bg-white/5 px-4 py-3.5 text-white placeholder-gray-500 focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none transition-all touch-manipulation"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="reason"
                      className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2"
                    >
                      Message <span className="text-brand-red">*</span>
                    </label>
                    <textarea
                      id="reason"
                      required
                      rows={4}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full min-h-[120px] rounded-xl border border-white/20 bg-white/5 px-4 py-3.5 text-white placeholder-gray-500 focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none resize-y transition-all touch-manipulation"
                      placeholder="How can we help?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto min-w-[160px] min-h-[44px] rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-red-dark shadow-lg shadow-brand-red/20 focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2 focus:ring-offset-[#111] transition-all touch-manipulation"
                  >
                    Send message
                  </button>
                </form>
                <p className="mt-5 text-xs text-gray-500">
                  Submitting opens your email client to send to {CONTACT_EMAIL}.
                </p>
              </div>
            </motion.section>
          </div>
        </div>
      </section>

      {/* Map section — same dark styling */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        className="relative bg-[#0a0a0a] px-4 py-16 sm:py-20 lg:py-24 sm:px-6 lg:px-8 border-t border-white/10"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 text-center">
            Find our offices
          </h2>
          <p className="text-gray-400 text-center text-sm sm:text-base mb-8 max-w-xl mx-auto">
            Select a branch to view the location on the map.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {branches.map((branch) => (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedBranch(branch)}
                className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 touch-manipulation ${
                  selectedBranch.id === branch.id
                    ? "bg-brand-red text-white shadow-lg shadow-brand-red/25"
                    : "bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white border border-white/10"
                }`}
              >
                {branch.label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.04]">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[2/1] min-h-[220px] sm:min-h-[280px] bg-white/5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedBranch.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0"
                >
                  <iframe
                    title={`Map: Microbase Computers ${selectedBranch.label}`}
                    src={`https://www.google.com/maps?q=${selectedBranch.mapQuery}&output=embed`}
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="p-4 sm:p-5 border-t border-white/10 bg-white/[0.04]">
              <p className="text-sm font-semibold text-white mb-1">
                {selectedBranch.label} office
              </p>
              <address className="text-gray-400 text-sm not-italic leading-relaxed">
                {selectedBranch.addressLines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < selectedBranch.addressLines.length - 1 && <br />}
                  </span>
                ))}
              </address>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  selectedBranch.addressLines.join(", ")
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-brand-red text-sm font-semibold hover:text-white transition-colors"
              >
                Open in Google Maps
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
