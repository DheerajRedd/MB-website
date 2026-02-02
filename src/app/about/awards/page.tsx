"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const placeholderAwards = [
  "HP India — Best Account Management & FTPP & E-points",
  "TVS Electronics — Excellency Award (Authorized Dealer Partner)",
  "Recognized Small Scale Industry",
  "HP StorageWorks Gold Partner (Data Management)",
];

export default function AwardsPage() {
  return (
    <div className="page-corporate min-h-screen">
      <div className="h-1 w-full bg-brand-red" />
      <div className="relative z-10 mx-auto max-w-4xl w-full min-w-0 px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-red">
            Recognition
          </span>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-brand-black sm:text-5xl">
            Awards & Recognition
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Recognition from our partners and the industry.
          </p>
          <nav
            className="mt-8 flex flex-wrap justify-center gap-2"
            aria-label="About sub-pages"
          >
            <Link
              href="/about"
              className="rounded-full border-2 border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:border-brand-red/50 hover:text-brand-red transition-colors"
            >
              About
            </Link>
            <Link
              href="/about/philosophy"
              className="rounded-full border-2 border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:border-brand-red/50 hover:text-brand-red transition-colors"
            >
              Philosophy
            </Link>
            <Link
              href="/about/awards"
              className="rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-brand-red-dark transition-colors"
            >
              Awards
            </Link>
          </nav>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-corporate p-6 sm:p-8 lg:p-10"
        >
          <p className="prose-modern mb-8">
            Below is a sample of our awards and recognitions. You can replace
            this list with your actual awards when ready.
          </p>
          <ul className="space-y-4">
            {placeholderAwards.map((award, i) => (
              <li
                key={i}
                className="flex items-start gap-4 rounded-xl border border-gray-200/80 bg-gray-50/60 px-5 py-4 transition-all hover:bg-gray-50 hover:border-brand-red/20"
              >
                <span className="mt-0.5 text-brand-red text-xl shrink-0">
                  ★
                </span>
                <span className="prose-modern font-medium text-gray-800">
                  {award}
                </span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
}
