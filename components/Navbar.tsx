"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { STORE_URL } from "@/data/links";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const links = [
    { label: t.nav.services, href: "/#services", external: false },
    { label: t.nav.solutions, href: "/#solutions", external: false },
    { label: t.nav.work, href: "/#work", external: false },
    { label: t.nav.about, href: "/#about", external: false },
    { label: t.nav.store, href: STORE_URL, external: true },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-deep-black/80 backdrop-blur-md border-b border-warm-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-max flex items-center justify-between h-[72px] md:h-[84px]">
        <Link
          href="/#top"
          className="font-heading text-lg md:text-xl font-semibold tracking-tight text-warm-white"
        >
          Pt.<span className="text-refer-yellow">ReFer</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) =>
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-warm-white/75 hover:text-refer-yellow transition-colors"
              >
                {link.label}
                <ArrowUpRight size={13} />
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-warm-white/75 hover:text-refer-yellow transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Desktop Language Switcher + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-[12px] bg-refer-yellow px-5 py-2.5 text-sm font-medium text-deep-black hover:bg-refer-yellow-dim transition-colors"
          >
            {t.nav.letsTalk}
          </Link>
        </div>

        {/* Mobile Switcher & Menu Button */}
        <div className="flex md:hidden items-center gap-2.5">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-[12px] border border-warm-white/15 text-warm-white"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-deep-black border-b border-warm-white/10"
          >
            <div className="container-max flex flex-col py-6 gap-1">
              {links.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-between py-3 text-base text-warm-white/85 border-b border-warm-white/5 last:border-none"
                  >
                    {link.label}
                    <ArrowUpRight size={16} className="text-refer-yellow" />
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="py-3 text-base text-warm-white/85 border-b border-warm-white/5 last:border-none"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-refer-yellow px-5 py-3 text-sm font-medium text-deep-black"
              >
                {t.nav.letsTalk}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
