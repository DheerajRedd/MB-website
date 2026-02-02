"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero — same gradient & grid as About Us / Contact Us */}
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
              Join us
            </span>
            <h1 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              Careers
            </h1>
            <p className="mt-4 max-w-xl mx-auto text-base text-gray-400 sm:text-lg leading-relaxed">
              You will see job openings and applications here when we have any
              postings.
            </p>
          </motion.header>
        </div>
      </section>

      {/* Content — same dark section styling */}
      <section className="relative bg-[#111] px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8 border-t border-white/10">
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 sm:p-12 text-center"
          >
            <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-red/20 text-brand-red">
              <svg
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z"
                />
              </svg>
            </div>
            <p className="text-base text-gray-400 leading-relaxed mb-10 max-w-lg mx-auto">
              If you would like to reach out to us for available roles directly,
              please get in touch through our contact page.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-8 py-4 text-base font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/25 hover:-translate-y-0.5 transition-all duration-200"
            >
              Contact Us
              <svg
                className="h-5 w-5"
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
          </motion.section>
        </div>
      </section>
    </div>
  );
}
