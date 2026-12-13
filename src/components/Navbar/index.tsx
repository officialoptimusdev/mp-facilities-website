"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  Home,
  Wrench,
  Briefcase,
  Phone,
  Send,
  ArrowLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@src/constants/navigation";
import CustomButton from "@src/components/CustomButton";
import { SITE_METADATA } from "@src/constants/siteContent";
import { cn } from "@src/lib/utils";
import type { NavLinkItem } from "@src/types/navigation";

function isPathInGroup(pathname: string, href: string, subHrefs?: string[]) {
  if (href === "/") return pathname === "/";
  if (subHrefs && subHrefs.some((s) => pathname === s || pathname.startsWith(`${s}/`))) {
    return true;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>("Our Services");

  // GlobeFarer Rail Freight Desktop Header: in-place drill-down menu state (no dropdowns)
  const [activeSubmenu, setActiveSubmenu] = useState<NavLinkItem | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setActiveSubmenu(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const isHome = pathname === "/";

  return (
    <>
      {/* =====================================================================
          DESKTOP HEADER (lg:+) — Exact GlobeFarer Rail Freight Top-Right Vertical Stack
          with In-Place Submenu Slide Animation (No Dropdowns)
         ===================================================================== */}
      <header className="hidden lg:block w-full z-40 bg-[#ECEFF3] text-[#21252f]">
        <div className="container mx-auto px-6 lg:px-10 pt-8 pb-4">
          <div className="flex items-start justify-between gap-10">
            {/* Top-Left Transparent HD Brand Logo */}
            <Link
              href="/"
              className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] rounded-lg"
            >
              <div className="relative h-14 w-44">
                <Image
                  src="/images/logo/main-logo-hd.png"
                  alt="MP Facilities Ltd"
                  fill
                  priority
                  className="object-contain object-left"
                />
              </div>
            </Link>

            {/* Right Section: Single Top Hairline + Contact Info + Right-Aligned Vertical Menu on Same Row */}
            <div className="relative flex-1 max-w-4xl border-t border-[#21252f]/15 pt-4">
              {/* Brand Accent Dot sitting above the vertical menu column */}
              <span
                aria-hidden="true"
                className="absolute -top-[4px] right-16 size-2 rounded-full bg-[#0f57fb]"
              />

              <div className="flex items-start justify-between gap-8">
                {/* Contact Details + Book Service Button */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#21252f]/80 pt-0.5">
                  <a
                    href="tel:+2347044149091"
                    className="inline-flex items-center gap-2 hover:text-[#0f57fb] transition-colors whitespace-nowrap"
                  >
                    <Phone className="size-3.5 text-[#0f57fb]" />
                    <span>+234 704 414 9091</span>
                  </a>
                  <a
                    href="tel:+2348023912122"
                    className="inline-flex items-center gap-2 hover:text-[#0f57fb] transition-colors whitespace-nowrap"
                  >
                    <Phone className="size-3.5 text-[#21252f]/60" />
                    <span>+234 802 391 2122</span>
                  </a>
                  <a
                    href={`mailto:${SITE_METADATA.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#0f57fb] transition-colors whitespace-nowrap"
                  >
                    <Send className="size-3.5 text-[#21252f]/60" />
                    <span>{SITE_METADATA.email}</span>
                  </a>
                  <Link
                    href="/book-service"
                    className="inline-flex items-center gap-1.5 bg-[#0f57fb] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0b46d4] whitespace-nowrap"
                  >
                    <span>+ Book a Service</span>
                  </Link>
                </div>

                {/* Right-Aligned Vertical Menu (Same Top Baseline as Contact & Logo) */}
                <nav
                  aria-label="Primary"
                  className={cn(
                    "w-32 shrink-0 overflow-hidden",
                    isHome && "lg:-mb-24"
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {!activeSubmenu ? (
                      <motion.ul
                        key="root-menu"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="space-y-1.5"
                      >
                        {NAV_LINKS.map((link) => {
                          const hasSub = Boolean(
                            link.subItems && link.subItems.length > 0
                          );
                          const subHrefs = link.subItems?.map((s) => s.href);
                          const isActive = isPathInGroup(
                            pathname,
                            link.href,
                            subHrefs
                          );

                          if (hasSub) {
                            return (
                              <li key={link.label}>
                                <button
                                  type="button"
                                  onClick={() => setActiveSubmenu(link)}
                                  className={cn(
                                    "block w-full text-left text-[15px] font-bold leading-snug tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] rounded",
                                    isActive
                                      ? "text-[#21252f] underline decoration-[#0f57fb] decoration-2 underline-offset-4"
                                      : "text-[#21252f] hover:text-[#0f57fb]"
                                  )}
                                >
                                  {link.label}
                                </button>
                              </li>
                            );
                          }

                          return (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                aria-current={isActive ? "page" : undefined}
                                className={cn(
                                  "block text-[15px] font-bold leading-snug tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] rounded",
                                  isActive
                                    ? "text-[#21252f] underline decoration-[#0f57fb] decoration-2 underline-offset-4"
                                    : "text-[#21252f] hover:text-[#0f57fb]"
                                )}
                              >
                                {link.label}
                              </Link>
                            </li>
                          );
                        })}
                      </motion.ul>
                    ) : (
                      <motion.div
                        key={`sub-${activeSubmenu.label}`}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 18 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="space-y-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => setActiveSubmenu(null)}
                          aria-label={`Back from ${activeSubmenu.label} menu`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f57fb] hover:text-[#0b46d4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] rounded"
                        >
                          <ArrowLeft className="size-3.5" />
                          <span>{activeSubmenu.label}</span>
                        </button>

                        <ul className="space-y-1">
                          {activeSubmenu.subItems?.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  aria-current={isSubActive ? "page" : undefined}
                                  className={cn(
                                    "block text-[13px] font-bold leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f57fb] rounded",
                                    isSubActive
                                      ? "text-[#0f57fb] underline decoration-[#0f57fb] decoration-2 underline-offset-4"
                                      : "text-[#21252f] hover:text-[#0f57fb]"
                                  )}
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================================
          MOBILE & TABLET HEADER (< lg) — Preserved Existing UI/UX
         ===================================================================== */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 lg:hidden",
          scrolled
            ? "border-b border-white/10 bg-[#21252f]/95 backdrop-blur-md shadow-lg text-white"
            : "border-b border-white/10 bg-[#21252f] text-white"
        )}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative h-10 w-36">
              <Image
                src="/images/logo/main-logo-hd.png"
                alt="MP Facilities Ltd"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/book-service"
              className="inline-flex items-center rounded-full bg-[#0f57fb] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Book Service
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom App Tab Bar (< lg) */}
      <nav
        aria-label="Mobile App Tabs"
        className="fixed bottom-0 inset-x-0 z-50 lg:hidden border-t border-white/10 bg-[#21252f]/95 backdrop-blur-xl text-white pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(0,0,0,0.3)]"
      >
        <div className="grid grid-cols-4 h-16 items-center px-2">
          <Link
            href="/"
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors",
              pathname === "/"
                ? "text-[#0f57fb]"
                : "text-white/75 hover:text-white"
            )}
          >
            <Home className="size-5" />
            <span className="text-[11px] font-semibold">Home</span>
          </Link>

          <Link
            href="/services"
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors",
              pathname.startsWith("/services")
                ? "text-[#0f57fb]"
                : "text-white/75 hover:text-white"
            )}
          >
            <Wrench className="size-5" />
            <span className="text-[11px] font-semibold">Services</span>
          </Link>

          <Link
            href="/portfolio"
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors",
              pathname.startsWith("/portfolio")
                ? "text-[#0f57fb]"
                : "text-white/75 hover:text-white"
            )}
          >
            <Briefcase className="size-5" />
            <span className="text-[11px] font-semibold">Portfolio</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open full navigation menu"
            className={cn(
              "flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors",
              isOpen ? "text-[#0f57fb]" : "text-white/75 hover:text-white"
            )}
          >
            <Menu className="size-5" />
            <span className="text-[11px] font-semibold">Menu</span>
          </button>
        </div>
      </nav>

      {/* Off-Canvas Mobile Drawer (< lg) */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/65 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 right-0 h-[100dvh] w-[86%] max-w-sm bg-[#21252f] text-white border-l border-white/10 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-6 h-16 border-b border-white/10 shrink-0">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <div className="relative h-9 w-36">
                    <Image
                      src="/images/logo/main-logo-hd.png"
                      alt="MP Facilities Ltd"
                      fill
                      className="object-contain object-left"
                    />
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-xl p-2 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="size-6" />
                </button>
              </div>

              <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y px-5 py-5 space-y-2">
                {NAV_LINKS.map((link) => {
                  const hasSub = Boolean(link.subItems && link.subItems.length > 0);
                  const isExpanded = mobileExpanded === link.label;

                  if (!hasSub) {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          isActive
                            ? "bg-[#0f57fb]/20 text-white font-bold"
                            : "text-white/90 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <span>{link.label}</span>
                      </Link>
                    );
                  }

                  return (
                    <div key={link.label} className="space-y-1">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded((prev) =>
                            prev === link.label ? null : link.label
                          )
                        }
                        aria-expanded={isExpanded}
                        className={cn(
                          "w-full flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          isExpanded
                            ? "bg-white/5 text-[#BFD1FF] font-bold"
                            : "text-white/90 hover:bg-white/5 hover:text-white"
                        )}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={cn(
                            "size-4 transition-transform duration-200",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>

                      {isExpanded && link.subItems && (
                        <div className="ml-4 pl-3 border-l border-white/15 space-y-1 py-1">
                          {link.subItems.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                  "flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
                                  isSubActive
                                    ? "bg-[#0f57fb] text-white font-semibold"
                                    : "text-white/75 hover:bg-white/10 hover:text-white"
                                )}
                              >
                                <span>{sub.label}</span>
                                {sub.hasRightArrow && (
                                  <ChevronRight className="size-3.5 opacity-70" />
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </nav>

              <div className="p-5 border-t border-white/10 space-y-3 bg-[#1a1e26] shrink-0 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
                <Link
                  href="/book-service"
                  onClick={() => setIsOpen(false)}
                  className="block"
                >
                  <CustomButton
                    variant="primary"
                    size="lg"
                    rounded="xl"
                    withArrow
                    className="w-full justify-center font-bold"
                  >
                    Book a Service
                  </CustomButton>
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
