"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";

const solutions = [
  {
    title: "Enterprise",
    desc: "Hardware, software & networking for large organizations.",
  },
  { title: "SOHO", desc: "Cost-effective IT solutions for small offices." },
  {
    title: "Institutions & Defense",
    desc: "Trusted partner for institutions and defense.",
  },
];

const partnerLogos: { src: string; alt: string; lightBg?: boolean }[] = [
  { src: "/Intel-Logo.wine.png", alt: "Intel" },
  { src: "/IBM-Logo.wine.png", alt: "IBM" },
  { src: "/Microsoft-Logo.wine.png", alt: "Microsoft" },
  { src: "/HP_Inc.-Logo.wine.png", alt: "HP Inc" },
  { src: "/Samsung_Electronics-Logo.wine.png", alt: "Samsung" },
  { src: "/D-Link-Logo.wine.png", alt: "D-Link" },
  { src: "/Acer_Inc.-Logo.wine.png", alt: "Acer" },
  { src: "/Lenovo_Vibe_K4_Note-Logo.wine.png", alt: "Lenovo" },
  { src: "/Nvidia-Logo.wine.png", alt: "Nvidia" },
  { src: "/vmware-logo-white-grey-background.png", alt: "VMware" },
  { src: "/apple.jpg", alt: "Apple" },
  { src: "/sony.jpg", alt: "Sony" },
  { src: "/Panasonic_Logo.jpg", alt: "Panasonic" },
  { src: "/Compaq-Logo.wine.png", alt: "Compaq" },
];

const aboutStats = [
  { end: 30, suffix: "+", label: "Years of trust" },
  { end: 50, suffix: "+", label: "Dedicated engineers" },
  { end: 5000, suffix: "+", label: "Clients" },
  { end: 1500, suffix: "+", label: "Projects" },
  { end: 18930, suffix: "", label: "Hours of support" },
];

function formatCount(n: number): string {
  return n.toLocaleString("en-IN");
}

export default function HomePage() {
  const statsRef = useRef<HTMLDivElement>(null);
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.3 });

  const count30 = useCountUp(30, isStatsInView);
  const count50 = useCountUp(50, isStatsInView);
  const count5000 = useCountUp(5000, isStatsInView);
  const count1500 = useCountUp(1500, isStatsInView);
  const count18930 = useCountUp(18930, isStatsInView);

  const displayValues = [
    formatCount(count30),
    formatCount(count50),
    formatCount(count5000),
    formatCount(count1500),
    formatCount(count18930),
  ];

  return (
    <>
      <section
        className="relative text-white min-h-[70vh] sm:min-h-[75vh] lg:min-h-[80vh] flex flex-col items-center justify-center px-4 py-12 sm:py-16 lg:py-20 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 85% 55% at 50% 35%, rgba(107, 181, 229, 0.14) 0%, transparent 55%), linear-gradient(180deg, #050505 0%, #0f0f0f 35%, #0a0a0a 100%)",
        }}
      >
        <div
          className="absolute inset-0 z-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: "56px 56px",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center max-w-4xl w-full"
        >
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] xl:text-6xl text-white font-bold tracking-tight leading-[1.15] mb-4 px-1">
            Think Trust.
            <br />
            <span className="text-brand-red">Think Microbase.</span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-8"
          >
            <div
              className="h-0.5 w-12 bg-brand-red rounded-full mx-auto mb-3"
              aria-hidden
            />
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.3em] text-white/80">
              Since{" "}
              <span className="text-brand-red font-semibold tracking-normal">
                1996
              </span>
            </p>
          </motion.div>
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Built on 30+ years of trust. Enterprise to SOHO — innovative,
            cost-effective IT solutions and committed service.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
            <Link
              href="/solutions"
              className="rounded-xl bg-brand-red px-5 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-white hover:bg-brand-red-dark shadow-xl shadow-brand-red/25 transition-all hover:shadow-brand-red/30 active:scale-[0.98] min-h-[44px] sm:min-h-[48px] inline-flex items-center justify-center touch-manipulation"
            >
              Our Solutions
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border-2 border-white/50 px-5 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-semibold text-white hover:bg-white/10 hover:border-white/70 transition-all backdrop-blur-sm active:scale-[0.98] min-h-[44px] sm:min-h-[48px] inline-flex items-center justify-center touch-manipulation"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="py-8 sm:py-10 lg:py-12 px-4 sm:px-6 bg-[#111] border-t border-white/10">
        <div className="mx-auto max-w-6xl w-full min-w-0">
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
              Who we are
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              About Us
            </h2>
            <p className="mt-4 text-base text-gray-400 sm:text-lg max-w-xl mx-auto">
              Trusted IT partner for institutions, industries, and corporate
              offices since 1996.
            </p>
          </motion.header>
          {/* Stats – minimal big-type */}
          <motion.div
            ref={statsRef}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14"
          >
            <div
              className="h-px w-20 sm:w-28 mx-auto mb-6 sm:mb-8 bg-gradient-to-r from-transparent via-brand-red/50 to-transparent"
              aria-hidden
            />
            <div className="grid grid-cols-2 md:grid-cols-5 gap-x-3 gap-y-5 sm:gap-x-6 sm:gap-y-8 md:gap-x-8 lg:gap-x-10">
              {aboutStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.45 }}
                  className="text-center"
                >
                  <p className="text-3xl xs:text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold text-brand-red tracking-tight tabular-nums leading-none break-words">
                    {displayValues[i]}
                    {stat.suffix}
                  </p>
                  <p className="text-gray-400 text-sm font-medium mt-2 tracking-wide">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center space-y-5"
          >
            <p className="text-base text-gray-400 leading-relaxed">
              Microbase Computers was established in 1996 by Mr. Janardhan
              Bommareddy with a vision to deliver comprehensive Hardware,
              Software, and Networking solutions. We offer a full range of
              innovative, cost-effective IT solutions tailored for businesses of
              all sizes.
            </p>
            <p className="text-base text-gray-400 leading-relaxed">
              As an authorized partner for leading enterprise accounts including
              Dr. Reddy&apos;s Laboratories Ltd, we serve institutions, defense
              organizations, and corporate clients with high-quality solutions,
              reliable support, and seamless implementation.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-6 text-brand-red font-semibold hover:text-white transition-colors"
            >
              Read our story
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-8 sm:py-10 lg:py-12 px-4 sm:px-6 bg-[#0a0a0a] border-t border-white/10">
        <div className="mx-auto max-w-5xl w-full min-w-0">
          <motion.header
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
              What we do
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white mt-2 sm:text-4xl lg:text-[2.25rem]">
              Solutions for every scale
            </h2>
            <p className="text-gray-400 mt-2 text-base sm:text-lg max-w-xl mx-auto">
              From enterprise infrastructure to SOHO — tailored IT that grows
              with you.
            </p>
          </motion.header>
          <div className="grid gap-4 sm:grid-cols-3">
            {solutions.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <Link
                  href="/solutions"
                  className="group block h-full rounded-xl border border-white/10 bg-white/5 p-5 sm:p-6 text-left transition-all duration-300 hover:border-brand-red/30 hover:bg-white/[0.08]"
                >
                  <h3 className="font-semibold text-white text-base sm:text-lg group-hover:text-brand-red transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                  <span className="inline-flex mt-3 text-brand-red text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more →
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2.5 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/25 hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-white/10"
            >
              Explore all solutions
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-8 sm:py-10 lg:py-12 px-4 sm:px-6 bg-brand-black text-white border-t border-white/10">
        <div className="mx-auto max-w-6xl w-full min-w-0">
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="section-eyebrow text-brand-red text-xs sm:text-sm tracking-[0.22em]">
              Partners we work with
            </span>
            <h2 className="section-title mt-2 text-white">
              Our partners & credentials
            </h2>
          </motion.header>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 sm:gap-8 md:gap-10 lg:gap-12 items-center justify-items-center"
          >
            {partnerLogos.map((partner, i) => (
              <motion.div
                key={partner.alt}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center justify-center w-full h-12 xs:h-14 sm:h-20 md:h-24 lg:h-28 min-w-0"
              >
                <Image
                  src={partner.src}
                  alt={partner.alt}
                  width={180}
                  height={88}
                  className={`w-auto h-full max-h-14 sm:max-h-20 md:max-h-24 lg:max-h-28 object-contain ${
                    partner.lightBg ? "mix-blend-multiply" : ""
                  }`}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
