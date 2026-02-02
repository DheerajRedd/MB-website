"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/solutions", label: "Solutions" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

const SCROLL_THRESHOLD = 280;

export function BottomBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 24, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-4 px-4 py-3.5 sm:px-5 sm:py-4 pb-[calc(0.875rem+env(safe-area-inset-bottom))] pointer-events-none"
        >
          <div className="flex items-center gap-4 pointer-events-auto max-w-full w-full sm:w-auto justify-center">
            {/* Scroll-to-top — isolated glossy pill (left) */}
            <button
              type="button"
              onClick={scrollToTop}
              className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] backdrop-blur-xl border border-white/20 text-white hover:bg-white/15 hover:border-white/30 focus:outline-none focus:ring-2 focus:ring-brand-red/50 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200 shadow-lg shadow-black/20 touch-manipulation"
              aria-label="Scroll to top"
            >
              <svg
                className="h-5 w-5 sm:h-6 sm:w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </button>

            {/* Nav links — separate glossy pill */}
            <nav
              className="flex items-center gap-0.5 sm:gap-1 rounded-xl bg-white/[0.08] backdrop-blur-xl border border-white/20 overflow-x-auto overflow-y-hidden shadow-lg shadow-black/20 min-h-[44px] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label="Quick navigation"
            >
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative shrink-0 rounded-lg px-4 py-3 sm:px-4 sm:py-3 min-h-[44px] inline-flex items-center text-sm sm:text-base font-medium whitespace-nowrap touch-manipulation ${
                      isActive
                        ? "text-white bg-white/10"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    } transition-all duration-200`}
                  >
                    <span className="relative z-10">{link.label}</span>
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-1 right-1 h-0.5 rounded-full bg-brand-red"
                        aria-hidden
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
