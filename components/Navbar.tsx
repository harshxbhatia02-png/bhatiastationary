"use client";

import { motion } from "framer-motion";
import { MessageCircle, BookMarked, Menu, X } from "lucide-react";
import { useState } from "react";
import { CONTACT } from "@/lib/data";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#printing", label: "Custom Printing" },
  { href: "#citizen", label: "Government Services" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/20 bg-navy-700/70 backdrop-blur-xl px-4 sm:px-6 py-3 shadow-lg shadow-navy-900/20">
          {/* Brand */}
          <a href="#top" className="flex items-center gap-3 min-w-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-500/15 border border-gold-500/40">
              <BookMarked className="h-4 w-4 text-gold-500" strokeWidth={2.2} />
            </span>
            <span className="min-w-0">
              <span className="block font-display font-extrabold text-sm sm:text-base text-white tracking-tight truncate">
                Bhatia Stationery &amp; Binding
              </span>
              <span className="hidden sm:block font-mono text-[10px] tracking-[0.18em] uppercase text-gold-300/90">
                25+ Years of Trust
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-8">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-sm font-medium text-navy-100 hover:text-gold-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-display font-bold text-sm px-4 py-2.5 transition-colors shadow-md shadow-gold-600/20"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.4} />
              Chat on WhatsApp
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-white/20 text-white"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-2 rounded-2xl border border-white/20 bg-navy-700/90 backdrop-blur-xl px-5 py-4 space-y-3"
          >
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block font-body text-sm font-medium text-navy-100 hover:text-gold-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-gold-500 text-navy-900 font-display font-bold text-sm px-4 py-2.5"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
