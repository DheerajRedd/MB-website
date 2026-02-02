"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const categories = [
  "Servers",
  "Workstations",
  "Desktop systems",
  "Notebooks",
  "Routers",
  "LCD Monitors",
  "Colour / Mono LaserJet Printers",
  "Scanjets",
  "Digital Sender",
  "Backup solutions",
  "Modems",
  "Jet direct cards",
];

export default function ProductsPage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="page-corporate min-h-screen">
      <div className="page-corporate-accent" />
      <div className="relative z-10 mx-auto max-w-6xl w-full min-w-0 px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">What we sell</span>
          <h1 className="section-title mt-2">Products</h1>
          <p className="section-subtitle mt-4">
            We deal in a wide range of products. Channel partner for Cisco, IBM,
            Samsung, D-Link, and Toshiba. Authorized for HP India, TVS
            Electronics, and Genuine INTEL Dealer.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {categories.map((cat, i) => {
            const isSelected = selected === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                onClick={() => setSelected(isSelected ? null : cat)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                className={`rounded-2xl border-2 bg-white p-5 text-left shadow-lg shadow-gray-200/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2 ${
                  isSelected
                    ? "border-brand-red ring-2 ring-brand-red/20 shadow-brand-red/10"
                    : "border-gray-200/80 hover:border-brand-red/40 hover:shadow-xl"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`h-14 w-14 shrink-0 rounded-lg bg-gray-100 flex items-center justify-center text-2xl transition-colors ${
                      isSelected
                        ? "bg-brand-red/10 text-brand-red"
                        : "text-gray-400"
                    }`}
                    aria-hidden
                  >
                    {/* Placeholder icon: first letter or box */}
                    <span className="font-semibold">{cat.charAt(0)}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="font-medium text-brand-black">{cat}</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 text-center prose-modern"
        >
          Full product catalogue with 500+ products coming soon.{" "}
          <Link
            href="/contact"
            className="text-brand-red font-semibold hover:underline"
          >
            Contact us
          </Link>{" "}
          for specific product enquiries or quotes.
        </motion.p>
      </div>
    </div>
  );
}
