"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const storySteps = [
  {
    title: "The problem we saw",
    body: "Institutions and businesses were tired of faceless vendors and broken promises. They needed a partner who would show up, listen, and deliver — not just sell and disappear.",
  },
  {
    title: "What we set out to do",
    body: "We started Microbase in 1996 with one goal: to be the IT partner you could trust. Hardware, software, networking — end-to-end solutions with a human face.",
  },
  {
    title: "The journey",
    body: "We grew through recessions, tech shifts, and changing markets. We learned that trust isn’t built in a day — it’s built in every call, every deployment, every year of support.",
  },
  {
    title: "Where we are now",
    body: "30+ years later, we’re still here. Thousands of clients, from SOHO to enterprise and defense. Not because we’re the biggest — because we care about your success.",
  },
];

const mission = {
  purpose:
    "We provide complete IT solutions — hardware, software, networking, and support — so your business runs without worry.",
  values:
    "We believe in trust over transactions, relationships over contracts, and solving your problems like they’re our own.",
  goals:
    "We’re here to be the partner you rely on: reliable, knowledgeable, and always on your side.",
};

const credentials = [
  "HP India — Authorized Business Partner & Service Provider",
  "Intel — Genuine Dealer",
  "IBM Business Partner",
  "Cisco, Samsung, D-Link, Toshiba — Channel Partner",
  "TVS Electronics — Authorized Dealer Partner",
  "Recognized Small Scale Industry",
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const missionRef = useRef<HTMLElement>(null);
  const credsRef = useRef<HTMLElement>(null);

  const heroInView = useInView(heroRef, { once: true, amount: 0.3 });
  const storyInView = useInView(storyRef, { once: true, amount: 0.15 });
  const missionInView = useInView(missionRef, { once: true, amount: 0.2 });
  const credsInView = useInView(credsRef, { once: true, amount: 0.15 });

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero — stunning, human, emotional */}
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
              Who we are
            </span>
            <h1 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              We&apos;re real people.
              <br />
              <span className="text-brand-red">We&apos;ve got your back.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base text-gray-400 sm:text-lg leading-relaxed">
              Since 1996 we&apos;ve been the trusted partner behind the screens
              — not a faceless vendor. When you work with us, you work with
              humans who care about your success.
            </p>
            <nav
              className="mt-10 inline-flex rounded-2xl bg-white/10 p-1.5 gap-0.5"
              aria-label="About sub-pages"
            >
              <Link
                href="/about"
                className="rounded-xl bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-red-dark transition-all"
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
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              >
                Awards
              </Link>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* Story — hero's journey */}
      <section
        ref={storyRef}
        className="relative bg-[#111] px-4 py-16 sm:py-20 lg:py-24 sm:px-6"
      >
        <div className="mx-auto max-w-5xl">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red"
          >
            Our story
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Why we do what we do
          </motion.h2>
          <motion.div
            variants={container}
            initial="hidden"
            animate={storyInView ? "show" : "hidden"}
            className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
          >
            {storySteps.map((step, i) => (
              <motion.div
                key={i}
                variants={item}
                className="relative rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:p-5 transition-colors hover:border-brand-red/20 hover:bg-white/[0.06]"
              >
                <h3 className="text-base font-semibold text-white sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission — purpose, values, goals */}
      <section
        ref={missionRef}
        className="relative bg-[#111] px-4 py-16 sm:py-20 lg:py-24 sm:px-6 border-t border-white/10"
      >
        <div className="mx-auto max-w-5xl">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red"
          >
            Our mission
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            What we stand for
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-8"
          >
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-red">
                Purpose
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {mission.purpose}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-red">
                Values
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {mission.values}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-red">
                Goals
              </h3>
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {mission.goals}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Credentials & partnerships */}
      <section
        ref={credsRef}
        className="relative bg-[#0a0a0a] px-4 py-16 sm:py-20 lg:py-24 sm:px-6 border-t border-white/10"
      >
        <div className="mx-auto max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red"
          >
            Trusted by
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
          >
            Credentials & partnerships
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-base text-gray-400"
          >
            Authorized and recognized — so you know you’re in good hands.
          </motion.p>
          <motion.div
            variants={container}
            initial="hidden"
            animate={credsInView ? "show" : "hidden"}
            className="mt-8 flex flex-wrap gap-3"
          >
            {credentials.map((cred, i) => (
              <motion.span
                key={i}
                variants={item}
                className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-gray-300"
              >
                <span className="mr-2 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" />
                {cred}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#111] border-t border-white/10 px-4 py-14 sm:py-16">
        <div className="mx-auto max-w-xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gray-400 text-sm sm:text-base"
          >
            Ready to work with real people?
          </motion.p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/25 hover:-translate-y-0.5 transition-all duration-200"
          >
            Get in touch
            <svg
              className="w-4 h-4"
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
        </div>
      </section>
    </div>
  );
}
