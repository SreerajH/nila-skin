"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { navLinks, whatsappHref } from "@/lib/business";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
          scrolled || open
            ? "border-b border-line bg-canvas/90 shadow-[0_4px_24px_-18px_rgba(39,21,34,0.5)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            aria-label="Nila Skin — back to top"
            className="inline-flex items-baseline gap-2.5"
          >
            <span className="font-display text-2xl tracking-tight text-ink">Nila</span>
            <span className="label text-[0.625rem] text-plum/80">Skin · Hair · Laser</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="label text-[0.75rem] text-ink/70 transition-colors hover:text-plum"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold hidden text-[0.875rem] md:inline-flex"
          >
            <MessageCircle size={16} strokeWidth={2.2} />
            Book appointment
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-canvas px-5 pt-8 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-4 font-display text-3xl text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn-gold mt-8"
          >
            <MessageCircle size={18} strokeWidth={2.2} />
            Book appointment
          </a>
        </div>
      )}
    </>
  );
}
