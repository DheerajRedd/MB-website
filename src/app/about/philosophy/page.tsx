"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function PhilosophyPage() {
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
            Our values
          </span>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-brand-black sm:text-5xl">
            Philosophy
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            What we believe and how we work.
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
              className="rounded-full bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-brand-red-dark transition-colors"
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
          className="card-corporate p-6 sm:p-8 lg:p-10 space-y-8"
        >
          <p className="prose-modern">
            We believe that technology should serve people and organisations —
            not the other way around. Our philosophy is to deliver solutions
            that are innovative and cost-effective, so that from Enterprise to
            SOHO, every customer gets the same commitment to quality and
            long-term partnership.
          </p>
          <p className="prose-modern">
            Trust is earned through consistency and expertise. Our team of
            Hardware, Software and Network Engineers works with a single aim: to
            meet customer satisfaction at a competitive price. We focus on
            building lasting relationships, providing total solutions rather
            than just products, and opening new vistas in Information Technology
            for those we serve.
          </p>
          <p className="prose-modern">
            To be a winner, we wake up and work — so when you give us the
            opportunity, we show everything successful. That drive, combined
            with certified support and a reputation for maintaining long-term
            client relationships, is at the heart of how Microbase Computers
            operates every day.
          </p>
        </motion.section>
      </div>
    </div>
  );
}
