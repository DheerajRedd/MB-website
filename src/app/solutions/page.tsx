"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const sections = [
  {
    id: "hardware-software",
    title: "Hardware & Software",
    summary:
      "State-of-the-art hardware and software — cartridges to high-end servers. We deliver, install and maintain at competitive prices.",
    fullContent: [
      "From cartridges to high-end servers, we deliver, install and maintain with a focus on customer satisfaction. Trusted by enterprises and SMBs alike.",
    ],
  },
  {
    id: "networking",
    title: "Networking & Enterprise",
    summary:
      "Custom client-centric networks. We design, implement and manage to reduce IT costs and improve efficiency.",
    fullContent: [
      "We manage voice, data, wireless and information security. Certified support with monitoring, monthly reports and annual reviews.",
      "Partners: Cisco Systems (IP phones), Linksys, D-Link and more.",
    ],
  },
  {
    id: "server",
    title: "Server Solutions",
    summary:
      "High-end servers, SAN, NAS, load balancing, clustering and RAID for growing IT infrastructure.",
    fullContent: null,
  },
  {
    id: "amc",
    title: "AMC & Facility Management",
    summary:
      "Annual Maintenance Contracts and FMS — qualified manpower, monthly reports and annual reviews.",
    fullContent: [
      "Resident engineers, data backup, periodic maintenance, antivirus and OS maintenance. Trusted by MNCs and government organizations.",
    ],
  },
  {
    id: "data-management",
    title: "Data Management",
    summary:
      "HP StorageWorks Gold Partner — training, backup and maintenance for data management.",
    fullContent: null,
  },
];

function SolutionCard({
  section,
  index,
}: {
  section: (typeof sections)[0];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = section.fullContent && section.fullContent.length > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group relative rounded-xl border border-white/10 bg-white/[0.06] p-4 sm:p-5 transition-all duration-300 hover:border-brand-red/25 hover:bg-white/[0.08]"
    >
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-brand-red/0 group-hover:bg-brand-red/60 transition-colors duration-300" />
      <h2 className="text-base font-semibold text-white sm:text-lg pr-2">
        {section.title}
      </h2>
      <div className="mt-2">
        <p className="text-sm text-gray-400 leading-relaxed sm:text-[15px]">
          {section.summary}
        </p>
        <AnimatePresence>
          {expanded && hasMore && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-2 pt-3 border-t border-white/10">
                {section.fullContent?.map((para, j) => (
                  <p key={j} className="text-sm text-gray-400 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="mt-3 text-xs font-semibold uppercase tracking-wider text-brand-red hover:text-white transition-colors"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
    </motion.article>
  );
}

export default function SolutionsPage() {
  return (
    <div className="min-h-screen">
      {/* Compact hero + subtle background */}
      <section className="relative overflow-hidden bg-[#111] px-4 py-12 sm:py-14 lg:py-16">
        {/* Background: gradient + subtle grid (kept high so it doesn’t overlap heading) */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(ellipse 80% 40% at 50% -30%, rgba(107, 181, 229, 0.1) 0%, transparent 45%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm sm:text-base font-medium uppercase tracking-[0.25em] text-brand-red/90"
          >
            What we offer
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="mt-4 font-light tracking-tight text-white sm:mt-5"
            style={{
              fontSize: "clamp(2.25rem, 5vw + 1.5rem, 3.75rem)",
              letterSpacing: "-0.02em",
            }}
          >
            <span className="relative inline-block pb-6">
              Solutions
              <span
                className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                style={{ bottom: "0" }}
                aria-hidden
              />
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-sm text-gray-400 sm:text-base max-w-xl mx-auto leading-relaxed"
          >
            End-to-end IT — hardware, software, networking, servers, AMC and
            data management.
          </motion.p>
        </div>
      </section>

      {/* Solutions grid — compact, less scroll */}
      <section className="relative bg-[#111] px-4 pb-12 sm:pb-16 lg:pb-20 sm:px-6">
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 lg:gap-5">
            {sections.map((section, i) => (
              <SolutionCard key={section.id} section={section} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#111] border-t border-white/10 px-4 py-10 sm:py-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-gray-400 text-sm sm:text-base">
            Need a custom solution?
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/25 hover:-translate-y-0.5 transition-all duration-200"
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
