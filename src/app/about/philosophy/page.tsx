"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const beliefs = [
  "Technology should serve people and organisations — not the other way around.",
  "Trust is earned through consistency and expertise.",
  "We deliver innovative, cost-effective solutions so every customer — Enterprise to SOHO — gets the same commitment to quality and long-term partnership.",
  "We focus on lasting relationships, total solutions rather than just products, and opening new vistas in IT for those we serve.",
  "When you give us the opportunity, we show everything successful — that drive, plus certified support and long-term client relationships, is how we operate every day.",
];

export default function PhilosophyPage() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const contentInView = useInView(contentRef, { once: true, amount: 0.2 });

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero — same style as About, trendy tabs */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#0a0a0a] px-4 py-14 sm:py-16 lg:py-20"
      >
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
        <div className="relative z-10 mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">
              Our values
            </span>
            <h1 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Philosophy
            </h1>
            <p className="mt-4 max-w-xl text-base text-gray-400 sm:text-lg leading-relaxed">
              What we believe and how we work.
            </p>
            <nav
              className="mt-8 inline-flex rounded-2xl bg-white/10 p-1.5 gap-0.5"
              aria-label="About sub-pages"
            >
              <Link
                href="/about"
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              >
                About
              </Link>
              <Link
                href="/about/philosophy"
                className="rounded-xl bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-red-dark transition-all"
              >
                Philosophy
              </Link>
              <Link
                href="/about/awards"
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              >
                Awards
              </Link>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* Content — editorial style: left-accent statements, no bullets, no cards */}
      <section
        ref={contentRef}
        className="relative bg-[#111] px-4 py-12 sm:py-16 lg:py-20 sm:px-6 border-t border-white/10"
      >
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={contentInView ? { opacity: 1 } : {}}
            className="space-y-0"
          >
            {beliefs.map((text, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="relative pl-5 sm:pl-6 py-5 sm:py-6 border-l-2 border-brand-red/50 hover:border-brand-red/80 transition-colors"
              >
                <p className="text-sm text-gray-300 leading-relaxed sm:text-base">
                  {text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative bg-[#0a0a0a] border-t border-white/10 px-4 py-10 sm:py-12">
        <div className="mx-auto max-w-xl text-center">
          <Link
            href="/about"
            className="text-sm font-medium text-brand-red hover:text-white transition-colors"
          >
            ← Back to About
          </Link>
        </div>
      </section>
    </div>
  );
}
