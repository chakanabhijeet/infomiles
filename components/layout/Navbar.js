"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // set correct state on first load
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/95 border-slate-200 shadow-sm"
          : "bg-white/80 border-transparent"
      }`}
    >
      <nav
        className={`max-w-6xl mx-auto px-4 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-16" : "h-20 md:h-28"
        }`}
      >
        {/* Logo only (big at top, normal when scrolled) */}
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <div
            className={`relative overflow-hidden transition-all duration-300 ${
              scrolled ? "h-10 w-40 md:h-11 md:w-44" : "h-12 w-48 md:h-14 md:w-56"
            }`}
          >
            <Image
              src="/images/logo/logo.webp"
              alt={`${site.name} logo`}
              fill
              priority
              sizes="(max-width: 768px) 192px, 224px"
              className="object-cover object-center"
            />
          </div>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`text-sm font-medium transition hover:text-[var(--brand)] ${
                  pathname === l.href ? "text-[var(--brand)]" : "text-slate-600"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contact"
              className="px-4 py-2 rounded-lg bg-[var(--brand)] text-white text-sm font-semibold hover:bg-[var(--brand-dark)] transition"
            >
              Get a Quote
            </Link>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden h-10 w-10 flex items-center justify-center rounded-lg text-xl hover:bg-slate-100 transition"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block py-2 px-2 rounded-lg font-medium transition ${
                  pathname === l.href
                    ? "text-[var(--brand)] bg-indigo-50/70"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block text-center px-4 py-2.5 rounded-lg bg-[var(--brand)] text-white font-semibold"
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}