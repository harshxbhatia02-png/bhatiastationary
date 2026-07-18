"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookMarked,
  Receipt,
  ScanLine,
  Landmark,
  Check,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/lib/data";
import BindingEdge from "./BindingEdge";

const ICONS = [BookMarked, Receipt, ScanLine, Landmark];

export default function Services() {
  const [active, setActive] = useState(0);
  const category = SERVICE_CATEGORIES[active];
  const ActiveIcon = ICONS[active];

  return (
    <section id="services" className="relative bg-navy-700">
      <BindingEdge tone="navy" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-28">
        <div className="max-w-2xl">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold-300">
            The Full Register
          </span>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl text-white text-balance">
            Four counters, one visit.
          </h2>
          <p className="mt-4 font-body text-navy-100 leading-relaxed">
            Everything is organised the way it&apos;s served at the shop —
            pick a counter to see what&apos;s on offer.
          </p>
        </div>

        {/* Tabs */}
        <div
          id="printing"
          className="mt-12 flex flex-wrap gap-3"
          role="tablist"
          aria-label="Service categories"
        >
          {SERVICE_CATEGORIES.map((cat, i) => {
            const Icon = ICONS[i];
            const isActive = i === active;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(i)}
                className={`group flex items-center gap-2.5 rounded-full border px-5 py-3 font-display text-sm font-bold transition-all ${
                  isActive
                    ? "border-gold-500 bg-gold-500 text-navy-900 shadow-lg shadow-gold-600/25"
                    : "border-white/15 bg-white/5 text-navy-100 hover:border-gold-500/50 hover:bg-white/10"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    isActive ? "text-navy-900" : "text-gold-400"
                  }`}
                  strokeWidth={2.2}
                />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active category card */}
        <div id="citizen" className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-8 sm:p-10"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/15 border border-gold-500/30">
                    <ActiveIcon className="h-6 w-6 text-gold-400" strokeWidth={2} />
                  </span>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-gold-300">
                      {category.eyebrow}
                    </span>
                    <h3 className="font-display font-bold text-xl text-white">
                      {category.label}
                    </h3>
                  </div>
                </div>
                <p className="font-body text-sm text-navy-100 max-w-sm sm:text-right">
                  {category.tagline}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
                {category.items.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-navy-600/40 px-5 py-4 hover:border-gold-500/40 hover:bg-navy-600/70 hover:scale-[1.015] transition-all"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-500/20">
                      <Check className="h-3 w-3 text-gold-400" strokeWidth={3} />
                    </span>
                    <span className="font-body text-sm text-navy-50 leading-snug">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
