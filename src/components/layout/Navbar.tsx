"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Notification Bar */}
      <div className="bg-gradient-to-r from-[#1a3a6b] via-[#0d9488] to-[#d4a017] text-white overflow-hidden animate-flash">
        <div className="flex animate-marquee whitespace-nowrap py-2 text-sm font-semibold tracking-wide">
          <span className="inline-block px-8">
            🌐 Serving in 100+ Languages — Certified & Notarized Translations Available — Free Quote in 24 Hours 🌐
          </span>
          <span className="inline-block px-8">
            🌐 Serving in 100+ Languages — Certified & Notarized Translations Available — Free Quote in 24 Hours 🌐
          </span>
        </div>
      </div>

      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-nav" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <img src="/logo.svg" alt="LinguaBridge" className="h-10 w-auto" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    pathname === link.href
                      ? "text-primary bg-primary/8"
                      : "text-slate-600 hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <Link href="/contact" className="inline-flex">
                <Button className="bg-gradient-to-r from-[#1a3a6b] to-[#0d9488] hover:opacity-90">
                  Free Quote
                </Button>
              </Link>
            </div>

            {/* Mobile */}
            <Sheet>
              <SheetTrigger className="md:hidden">
                <FontAwesomeIcon icon={faBars} className="size-5 text-slate-700" />
              </SheetTrigger>
              <SheetContent side="right" className="w-64 pt-12">
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                        pathname === link.href
                          ? "text-primary bg-primary/8"
                          : "text-slate-600 hover:text-primary hover:bg-primary/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="mt-4">
                    <Link href="/contact" className="inline-flex w-full">
                      <Button className="w-full bg-gradient-to-r from-[#1a3a6b] to-[#0d9488]">
                        Free Quote
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </>
  );
}
