"use client";

import { motion } from "framer-motion";

const sections = [
  {
    id: "hardware-software",
    title: "Hardware & Software",
    summary:
      "We deliver, install and maintain the complete suite of state-of-the-art Hardware/Software ranging from a Cartridge to High End Server — our focus here is to meet customer satisfaction at a very competitive price.",
  },
  {
    id: "networking",
    title: "Networking & Enterprise Solutions",
    content: [
      "Microbase Computers builds, manages and optimizes customized client-centric networks that are strategically tailored to meet an organisation's specific business goals and requirements.",
      "Drawing upon business and technical expertise and experience, as well as a reputation for maintaining long-term client relationships, Microbase Computers designs, implements and manages network architecture solutions that reduce information technology costs, improve internal process and increase operational efficiency.",
      "As a single source provider for a business complete networking needs, Microbase Computers focuses on a wide range of speciality areas, including voice, data, wireless and information security.",
      "Microbase Computers certified support staff provides management and monitoring of networks, with monthly performance and uptime reports and annual reviews.",
      "The company sells best-in-class solutions and networking equipment from leading industry vendors, such as Cisco Systems (including IP phones), Linksys, D-Link etc.",
    ],
  },
  {
    id: "server",
    title: "Server Solutions",
    content: [
      "With the rapid growth of IT applications across the industries, a great many companies are developing High-End Servers, SAN, NAS, Load balancing, Clustering and RAID to manage the IT infrastructure. We have leverage on our skills in this area.",
    ],
  },
  {
    id: "amc",
    title: "AMC & Facility Management Solutions",
    content: [
      "AMCs (Annual Maintenance Contracts) is an inescapable reality in all large organizations since losing time on maintenance or upgrade of the computers is a major actual loss of money.",
      "Microbase has qualified and trained manpower that can maintain IT infrastructure of any scale with proven ease.",
      "Several large MNCs, Govt. Organization and other companies have relied on us for their specific needs in Computer Maintenance.",
      "Microbase has a proven track record in providing FMS too. FMS encompasses resident Engineers at Client Locations, Data Backup Services, Periodic Maintenance of Computers/Peripherals, Antivirus Solutions and Maintenance of Operating Systems etc.",
      "We provide monthly performance and uptime reports apart from annual reviews.",
    ],
  },
  {
    id: "data-management",
    title: "Data Management Services",
    content: [
      "Microbase is HP's StorageWorks Gold Partner and is well trained on all Data Management Services which include Training, Backup and Maintenance.",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <div className="page-corporate min-h-screen">
      <div className="page-corporate-accent" />
      <div className="relative z-10 mx-auto max-w-4xl w-full min-w-0 px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 text-center"
        >
          <span className="section-eyebrow">What we offer</span>
          <h1 className="section-title mt-2">Solutions</h1>
          <p className="section-subtitle mt-4">
            End-to-end IT solutions — from hardware and software to networking,
            servers, AMC and data management.
          </p>
        </motion.header>

        <div className="space-y-8">
          {sections.map((section, i) => (
            <motion.section
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="card-corporate p-6 sm:p-8 lg:p-10"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red font-bold text-lg">
                  {i + 1}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-brand-black">
                  {section.title}
                </h2>
              </div>
              {section.summary && (
                <p className="prose-modern">{section.summary}</p>
              )}
              {section.content && (
                <div className="space-y-5 mt-4">
                  {section.content.map((para, j) => (
                    <p key={j} className="prose-modern">
                      {para}
                    </p>
                  ))}
                </div>
              )}
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
