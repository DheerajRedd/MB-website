"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const awards = [
  {
    name: "Best Performance from HPE",
    years: [2012, 2013, 2014, 2017, 2019, 2022, 2023],
  },
  {
    name: "Best Account Management (HP India)",
    years: [2003, 2007, 2010, 2015, 2018, 2024],
  },
  {
    name: "Excellency Award — TVS Electronics",
    years: [2005, 2008, 2011, 2016, 2020, 2022],
  },
  {
    name: "FTPP & E-points (HP India)",
    years: [2004, 2009, 2014, 2017, 2021, 2025],
  },
  { name: "HP StorageWorks Gold Partner", years: [2006, 2012, 2018, 2023] },
  { name: "Recognized Small Scale Industry", years: [2003, 2010, 2019, 2026] },
];

function formatYears(years: number[]) {
  return years.sort((a, b) => a - b).join(", ");
}

export default function AwardsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLElement>(null);
  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.15 });

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero — same style, trendy tabs */}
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
              Recognition
            </span>
            <h1 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Awards & Recognition
            </h1>
            <p className="mt-4 max-w-xl text-base text-gray-400 sm:text-lg leading-relaxed">
              Recognition from our partners and the industry.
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
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              >
                Philosophy
              </Link>
              <Link
                href="/about/awards"
                className="rounded-xl bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-red-dark transition-all"
              >
                Awards
              </Link>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* Awards — square tiles, 3 per row */}
      <section
        ref={gridRef}
        className="relative bg-[#111] px-4 py-12 sm:py-16 lg:py-20 sm:px-6 border-t border-white/10"
      >
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={gridInView ? { opacity: 1 } : {}}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {awards.map((award, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="aspect-square min-h-[160px] rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 flex flex-col justify-center transition-colors hover:border-brand-red/20 hover:bg-white/[0.06]"
              >
                <h2 className="text-sm font-semibold text-white sm:text-base leading-snug">
                  {award.name}
                </h2>
                <p className="mt-2 text-xs text-brand-red/90 sm:text-sm">
                  {formatYears(award.years)}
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
