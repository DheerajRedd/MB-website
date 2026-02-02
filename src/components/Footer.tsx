"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const helpfulLinks = [
  { href: "/", label: "Home" },
  { href: "/solutions", label: "Solutions" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/about/awards", label: "Awards" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

const branches = [
  {
    id: "hyderabad",
    label: "Hyderabad",
    address: [
      "Microbase Computers",
      "8-3-222/1/6, Plot No. 126",
      "1st Floor, Madhura Nagar, Ameerpet",
      "Hyderabad 500 038",
      "Telangana, India",
    ],
    phone: "+91 40 2375 0229, 2374 4316, 2374 5934",
    fax: "+91 40 2373 5124",
    mobile: "+91 99897 73119",
    email: "sales@microbasehyd.com",
  },
  {
    id: "vizag",
    label: "Vizag",
    address: [
      "Microbase Computers",
      "Plot No. 45, Sector 2, MVP Colony",
      "Near RK Beach Road",
      "Visakhapatnam 530 017",
      "Andhra Pradesh, India",
    ],
    phone: "+91 891 274 5678",
    fax: "+91 891 274 5679",
    mobile: "+91 99897 73120",
    email: "vizag@microbasehyd.com",
  },
  {
    id: "vijayawada",
    label: "Vijayawada",
    address: [
      "Microbase Computers",
      "D.No. 12-34-56, MG Road",
      "Benz Circle, Vijayawada",
      "Vijayawada 520 010",
      "Andhra Pradesh, India",
    ],
    phone: "+91 866 242 3456",
    fax: "+91 866 242 3457",
    mobile: "+91 99897 73121",
    email: "vijayawada@microbasehyd.com",
  },
];

export function Footer() {
  const [activeBranch, setActiveBranch] = useState(branches[0]);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="grid gap-8 sm:gap-6 lg:grid-cols-12 lg:gap-6">
          {/* Left: Logo, tagline, description, social */}
          <div className="lg:col-span-4 order-1">
            <div className="flex flex-col items-start">
              <Link
                href="/"
                className="inline-flex items-center w-fit mb-1 -ml-1 sm:-ml-1.5"
                aria-label="Microbase Computers - Home"
              >
                <Image
                  src="/logo-transparent.png"
                  alt="Microbase Computers"
                  width={160}
                  height={160}
                  className="h-14 sm:h-16 w-auto object-contain object-left block"
                />
              </Link>
              <p className="text-brand-red text-sm font-medium tracking-wide mb-0.5">
                Hardware · Software · Networking
              </p>
            </div>
            <p className="text-white font-semibold text-base mb-1">
              Microbase Computers Pvt. Ltd
            </p>
            <p className="text-gray-400 text-sm max-w-xs leading-relaxed mb-4">
              Leading IT solutions firm based in Hyderabad — Hardware, Software
              & Networking since 1996.
            </p>
            <div className="flex gap-2">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white hover:border-brand-red hover:bg-brand-red/20 transition-colors"
                aria-label="LinkedIn"
              >
                <span className="text-xs font-semibold">in</span>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white hover:border-brand-red hover:bg-brand-red/20 transition-colors"
                aria-label="Instagram"
              >
                <svg
                  className="h-3.5 w-3.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Middle: Helpful Links (vertical list) */}
          <div className="lg:col-span-3 order-2">
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider pb-1.5 border-b border-white/30 mb-2.5">
              Helpful Links
            </h3>
            <ul className="space-y-0">
              {helpfulLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-xs sm:text-sm hover:text-white transition-colors block py-2.5 sm:py-1.5 min-h-[44px] sm:min-h-0 flex items-center touch-manipulation"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact — branch tabs, address, phone, email */}
          <div className="lg:col-span-5 order-3">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider pb-1.5 border-b border-white/30 mb-2.5">
              Contact
            </h3>
            <div className="flex flex-wrap gap-1 mb-3">
              {branches.map((branch) => (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setActiveBranch(branch)}
                  className={`min-h-[44px] px-4 py-2 text-sm font-medium rounded transition-colors ${
                    activeBranch.id === branch.id
                      ? "bg-white/15 text-white border-b-2 border-brand-red"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {branch.label}
                </button>
              ))}
            </div>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex gap-2">
                <svg
                  className="h-3.5 w-3.5 text-white shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <address className="not-italic leading-relaxed">
                  {activeBranch.address.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < activeBranch.address.length - 1 && <br />}
                    </span>
                  ))}
                </address>
              </div>
              <div className="flex gap-2">
                <svg
                  className="h-3.5 w-3.5 text-white shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>Phone: {activeBranch.phone}</span>
              </div>
              <div className="flex gap-2">
                <svg
                  className="h-3.5 w-3.5 text-white shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                  />
                </svg>
                <span>Fax: {activeBranch.fax}</span>
              </div>
              <div className="flex gap-2">
                <svg
                  className="h-3.5 w-3.5 text-white shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
                <span>Mobile: {activeBranch.mobile}</span>
              </div>
              <div className="flex gap-2">
                <svg
                  className="h-3.5 w-3.5 text-white shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                {activeBranch.email !== "—" ? (
                  <a
                    href={`mailto:${activeBranch.email}`}
                    className="text-gray-400 hover:text-brand-red transition-colors"
                  >
                    {activeBranch.email}
                  </a>
                ) : (
                  <span>{activeBranch.email}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: copyright */}
        <div className="mt-6 pt-5 border-t border-white/10 text-xs text-gray-500">
          <p>
            Copyrights © Microbase Computers {currentYear}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
