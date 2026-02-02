"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const bullets = [
  "Established in 1996 — dedicated and experienced Computer Engineers with a vision of providing Hardware, Software and Networking Solutions for Institutions, Industries and offices.",
  "Initiating to provide a complete range of Information Technology solutions which are innovative and cost effective.",
  "Committed to customers from Enterprise to SOHO segment — products, solutions and services.",
  "Exclusive authorized partner for enterprise accounts such as Dr Reddy's Laboratories Ltd, and preferred partner for Various Institutions, Defense, Private and corporate accounts.",
  "Our team comprises excellent Hardware, Software and Network Engineers — about 20 dedicated personnel.",
  "Believing that to be a Winner: if you give opportunity we show EVERYTHING successful; while some people only dream of success we wake up and work hard.",
  "As the new millennium unfolds, Microbase Computers renew our commitments to provide customers total solutions — not just products — and open new vistas in Information Technology.",
  "Support and Sales are nourished, enriching and ensuring 200% growth every year in all Rupee/Dollar Deals.",
  "Endeavor to provide Comprehensive Annual Maintenance for all types of Computers and peripherals.",
  "We deal in: Servers, Workstations, Desktop systems, Notebooks, Routers, LCD Monitors, Colour/Mono LaserJet Printers, Scanjets, Digital Sender, Backup solutions, Modems, Jet direct cards, etc.",
];

const credentials = [
  "Authorized Business Partner for HP India Ltd (Winner of Best Account Management & FTPP & E-points)",
  "Authorized Service Provider for HP India Ltd (Laptops, Servers, Desktops, Printers)",
  "Authorized Dealer Partner for TVS Electronics (Winner of Excellency Award)",
  "Genuine INTEL Dealer",
  "IBM Business Partner",
  "Channel partner for Cisco, IBM, Samsung, D-Link, Toshiba",
  "Recognized Small Scale Industry",
];

export default function AboutPage() {
  return (
    <div className="page-corporate min-h-screen">
      <div className="page-corporate-accent" />
      <div className="relative z-10 mx-auto max-w-4xl w-full min-w-0 px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">Who we are</span>
          <h1 className="section-title mt-2">About Us</h1>
          <p className="section-subtitle mt-4">
            Microbase Computers — Hardware, Software & Networking Solutions
            since 1996.
          </p>
          <nav
            className="mt-8 flex flex-wrap justify-center gap-2"
            aria-label="About sub-pages"
          >
            <Link
              href="/about"
              className="rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-brand-red-dark transition-colors"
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
              className="rounded-full border-2 border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:border-brand-red/50 hover:text-brand-red transition-colors"
            >
              Awards
            </Link>
          </nav>
        </motion.header>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-10"
        >
          <div className="card-corporate p-6 sm:p-8 lg:p-10">
            <h2 className="text-xl sm:text-2xl font-bold text-brand-black mb-5 pb-3 border-b border-gray-200">
              Company
            </h2>
            <p className="prose-modern mb-8">
              Microbase Computers takes this opportunity with pleasure to come
              forward to you — established in 1996, comprised of dedicated and
              experienced Computer Engineers who have a vision of providing
              Hardware, Software and Networking Solutions for various
              Institutions, Industries and offices.
            </p>
            <ul className="space-y-4">
              {bullets.map((item, i) => (
                <li key={i} className="flex gap-3 prose-modern">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-red flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-corporate p-6 sm:p-8 lg:p-10">
            <h2 className="text-xl sm:text-2xl font-bold text-brand-black mb-5 pb-3 border-b border-gray-200">
              Credentials & Partnerships
            </h2>
            <div className="flex flex-wrap gap-3">
              {credentials.map((item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700 border border-gray-200/80"
                >
                  <span className="mr-2 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
