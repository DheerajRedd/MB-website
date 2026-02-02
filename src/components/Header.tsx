"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const navLinks = [
  { href: "/solutions", label: "Solutions" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-black border-b border-white/10 pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex min-h-[56px] sm:min-h-[72px] md:min-h-[80px] lg:min-h-[96px] max-w-7xl items-end justify-between gap-2 sm:gap-3 px-3 sm:px-6 lg:px-8 py-2 sm:py-0">
        <Link
          href="/"
          className="flex shrink-0 items-end py-2 -ml-6 sm:-ml-8 rounded transition-all hover:scale-[1.02] focus:outline-none focus:bg-white/10 min-w-0"
          aria-label="Microbase Computers - Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Image
            src="/MB%20latest.png"
            alt="Microbase Computers"
            width={320}
            height={80}
            className="h-10 sm:h-14 md:h-16 lg:h-20 w-auto object-contain object-left drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] shrink-0"
            priority
          />
        </Link>
        <nav
          className="hidden md:flex items-end justify-center gap-1 pb-0.5"
          aria-label="Main"
        >
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link key={link.href} href={link.href} className="relative block">
                <motion.span
                  className={`relative flex items-center justify-center px-4 py-3.5 text-lg font-medium rounded-lg ${
                    isActive ? "text-white" : "text-gray-300 hover:text-white"
                  }`}
                  whileHover={{ scale: 1.05, y: -1 }}
                  whileTap={{
                    scale: 0.94,
                    y: 1,
                    transition: {
                      type: "spring",
                      stiffness: 500,
                      damping: 28,
                    },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 25,
                  }}
                >
                  {link.label}
                </motion.span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-brand-red rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/contact"
            className="rounded-lg bg-brand-red px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-red-dark min-h-[44px] inline-flex items-center justify-center"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="min-h-[44px] min-w-[44px] rounded-lg inline-flex items-center justify-center text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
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
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
      {/* Blue accent line under header – thin, consistent on all pages */}
      <div
        className="h-px w-full shrink-0"
        style={{
          background:
            "linear-gradient(90deg, var(--brand-red-dark) 0%, var(--brand-red) 50%, var(--brand-red-dark) 100%)",
        }}
        aria-hidden
      />
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-black"
          >
            <nav
              className="px-3 py-3 space-y-0.5 sm:px-4 sm:py-4 sm:space-y-1"
              aria-label="Mobile menu"
            >
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block touch-manipulation"
                  >
                    <motion.span
                      className={`flex items-center min-h-[44px] sm:min-h-[48px] rounded-lg px-4 py-3.5 text-lg font-medium ${
                        isActive
                          ? "text-white bg-white/10"
                          : "text-gray-300 hover:bg-white/5 hover:text-white"
                      }`}
                      whileTap={{
                        scale: 0.96,
                        transition: {
                          type: "spring",
                          stiffness: 500,
                          damping: 28,
                        },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 25,
                      }}
                    >
                      {link.label}
                    </motion.span>
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
