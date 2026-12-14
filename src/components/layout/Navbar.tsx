"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div
        className={cn(
          "pointer-events-auto mx-auto max-w-7xl rounded-2xl border transition-all duration-300",
          scrolled
            ? "border-[#DBEAFE] bg-white/88 shadow-[0_14px_40px_-14px_rgba(8,27,69,0.14)] backdrop-blur-xl"
            : "border-[#DBEAFE]/75 bg-white/75 shadow-[0_8px_28px_-14px_rgba(8,27,69,0.08)] backdrop-blur-lg"
        )}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <BrandLogo variant="light" size="sm" />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "text-[#2563EB]"
                      : "text-[#081B45]/80 hover:text-[#2563EB]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#F5F8FF] border border-[#DBEAFE]"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button href="/contact?intent=start#enquiry-form" size="sm" withArrow>
                Get Started
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DBEAFE] bg-white text-[#081B45] transition-colors hover:bg-[#F5F8FF] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="pointer-events-auto fixed inset-0 -z-10 bg-[#050E26]/35 backdrop-blur-xs lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto mx-auto mt-2.5 max-w-7xl overflow-hidden rounded-2xl border border-[#DBEAFE] bg-white/95 p-4 shadow-[0_24px_60px_-16px_rgba(8,27,69,0.22)] backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.2 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          isActive
                            ? "bg-[#F5F8FF] text-[#2563EB] font-semibold border border-[#DBEAFE]"
                            : "text-[#081B45] hover:bg-[#F5F8FF]"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-[#2563EB]"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-[#DBEAFE] pt-4">
                <Button
                  href="/contact?intent=start#enquiry-form"
                  onClick={() => setMobileOpen(false)}
                  size="lg"
                  withArrow
                  className="w-full"
                >
                  Get Started
                </Button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
