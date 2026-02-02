"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const products = [
  { id: "servers", name: "Servers", shortDesc: "Enterprise & rack servers" },
  {
    id: "workstations",
    name: "Workstations",
    shortDesc: "High-performance workstations",
  },
  {
    id: "desktops",
    name: "Desktop systems",
    shortDesc: "Desktops for office & home",
  },
  { id: "notebooks", name: "Notebooks", shortDesc: "Laptops & notebooks" },
  { id: "routers", name: "Routers", shortDesc: "Networking & routers" },
  { id: "monitors", name: "LCD Monitors", shortDesc: "Displays & monitors" },
  {
    id: "printers",
    name: "Colour / Mono LaserJet Printers",
    shortDesc: "Printers & MFPs",
  },
  { id: "scanjets", name: "Scanjets", shortDesc: "Scanning solutions" },
  {
    id: "digital-sender",
    name: "Digital Sender",
    shortDesc: "Document handling",
  },
  { id: "backup", name: "Backup solutions", shortDesc: "Storage & backup" },
  { id: "modems", name: "Modems", shortDesc: "Connectivity & modems" },
  {
    id: "jet-direct",
    name: "Jet direct cards",
    shortDesc: "Print server cards",
  },
];

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.3 }}
      className="group rounded-2xl border border-white/10 bg-white/[0.04] overflow-hidden transition-all duration-300 hover:border-brand-red/20 hover:bg-white/[0.06]"
    >
      {/* Image placeholder — add your image here later */}
      <div className="relative aspect-[4/3] w-full bg-white/5 border-b border-white/10 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2 text-gray-500 group-hover:text-brand-red/70 transition-colors">
          <svg
            className="h-10 w-10 sm:h-12 sm:w-12"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-xs font-medium uppercase tracking-wider">
            Image
          </span>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <h2 className="text-base font-semibold text-white sm:text-lg group-hover:text-brand-red transition-colors">
          {product.name}
        </h2>
        <p className="mt-1 text-sm text-gray-400 leading-relaxed">
          {product.shortDesc}
        </p>
      </div>
    </motion.article>
  );
}

export default function ProductsPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero — same style as About / Contact */}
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
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red"
          >
            What we sell
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]"
          >
            Products
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-xl mx-auto text-base text-gray-400 sm:text-lg leading-relaxed"
          >
            We deal in a wide range of products. Channel partner for Cisco, IBM,
            Samsung, D-Link, and Toshiba. Authorized for HP India, TVS
            Electronics, and Genuine INTEL Dealer.
          </motion.p>
        </div>
      </section>

      {/* Search + grid */}
      <section className="relative bg-[#111] px-4 py-8 sm:py-10 lg:py-12 sm:px-6 lg:px-8 border-t border-white/10">
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          {/* Search bar — only on products page */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-8 sm:mb-10"
          >
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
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
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>
              <input
                id="product-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full min-h-[44px] rounded-xl border border-white/20 bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder-gray-500 focus:border-brand-red focus:ring-1 focus:ring-brand-red focus:outline-none transition-all sm:text-base touch-manipulation"
                aria-label="Search products"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg min-h-[44px] min-w-[44px] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors touch-manipulation"
                  aria-label="Clear search"
                >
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
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
            <p className="mt-2 text-xs text-gray-500 sm:text-sm">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
            </p>
          </motion.div>

          {/* Product grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-5 lg:gap-6"
              >
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] py-16 px-6 text-center"
              >
                <p className="text-gray-400 text-base sm:text-lg">
                  No products match &quot;{search}&quot;. Try a different
                  search.
                </p>
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 min-h-[44px] px-5 text-sm font-medium text-brand-red hover:text-white transition-colors touch-manipulation"
                >
                  Clear search
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#0a0a0a] border-t border-white/10 px-4 py-10 sm:py-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-gray-400 text-sm sm:text-base">
            Full catalogue with 500+ products. Need a quote or specific product?
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-red-dark hover:shadow-xl hover:shadow-brand-red/25 hover:-translate-y-0.5 transition-all duration-200 touch-manipulation"
          >
            Contact us for a quote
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
