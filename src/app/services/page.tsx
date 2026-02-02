"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const services = [
  { title: "Annual Maintenance (AMC)", desc: "Comprehensive annual maintenance for all types of computers and peripherals." },
  { title: "Hardware Solutions", desc: "Servers, workstations, desktops, notebooks, LCD monitors, backup solutions, and more." },
  { title: "Software & Networking", desc: "Software solutions and networking infrastructure — routers, modems, Jet direct cards." },
  { title: "Sales & Support", desc: "Support and sales nourished with commitment — enriching and ensuring growth in all deals." },
  { title: "Implementation", desc: "End-to-end implementation and deployment for enterprises and SOHO." },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-brand-black mb-4"
      >
        Services
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="text-gray-600 mb-12"
      >
        We are committed to providing total solutions — not just products — and open new vistas in Information Technology.
      </motion.p>
      <div className="space-y-6">
        {services.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl border border-gray-200 bg-gray-50 p-6"
          >
            <h2 className="text-lg font-semibold text-brand-black mb-2">{item.title}</h2>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 text-center text-gray-600"
      >
        For clarifications or to discuss your requirements,{" "}
        <Link href="/contact" className="text-brand-red font-medium hover:underline">
          contact us
        </Link>.
      </motion.p>
    </div>
  );
}
