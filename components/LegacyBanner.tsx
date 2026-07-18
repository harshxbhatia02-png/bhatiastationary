"use client";

import { motion } from "framer-motion";
import { BookOpen, Layers, Ribbon, Hammer } from "lucide-react";
import BindingEdge from "./BindingEdge";

const PILLARS = [
  {
    Icon: Layers,
    title: "Every Format",
    desc: "Hardcover, spiral, side-stitch & thermal binding — matched to the document.",
  },
  {
    Icon: Hammer,
    title: "Hand-Finished",
    desc: "Each spine pressed and trimmed by hand for a durable, gallery-clean edge.",
  },
  {
    Icon: Ribbon,
    title: "Any Volume",
    desc: "Single theses to bulk office registers, turned around reliably.",
  },
];

export default function LegacyBanner() {
  return (
    <section className="relative bg-paper">
      <BindingEdge tone="paper" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold-600">
              25+ Years of Unmatched Quality
            </span>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight text-navy-700 text-balance">
              Experts in{" "}
              <span className="relative inline-block">
                All Kinds of Book Binding
                <span className="absolute left-0 -bottom-1 h-[3px] w-full bg-gold-500/70 rounded-full" />
              </span>
            </h2>
            <p className="mt-6 font-body text-navy-400 text-base sm:text-lg leading-relaxed max-w-lg">
              Binding is where Bhatia Photostat &amp; Stationers began, and it
              remains our signature craft — from a single soft-bound project
              report to hundreds of hardbound office registers.
            </p>

            <div className="mt-10 grid sm:grid-cols-3 gap-6">
              {PILLARS.map(({ Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white bg-navy-700 group-hover:bg-gold-500 transition-colors">
                    <Icon
                      className="h-5 w-5 text-gold-400 group-hover:text-navy-900 transition-colors"
                      strokeWidth={2}
                    />
                  </span>
                  <h3 className="mt-3 font-display font-bold text-sm text-navy-700">
                    {title}
                  </h3>
                  <p className="mt-1 font-body text-xs text-navy-400 leading-relaxed">
                    {desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Elegant stacked-book / bound-volume graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="relative rounded-3xl bg-navy-700 p-10 sm:p-12 shadow-2xl shadow-navy-900/20 overflow-hidden">
              <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gold-500/20 blur-2xl" />
              <BookOpen
                className="h-14 w-14 text-gold-400 mb-6"
                strokeWidth={1.5}
              />
              <div className="space-y-3">
                {[92, 76, 100, 60, 84].map((w, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    style={{ width: `${w}%`, transformOrigin: "left" }}
                    className="h-2.5 rounded-full bg-white/10"
                  />
                ))}
              </div>
              <div className="mt-8 flex items-center gap-2">
                {["#C9A227", "#E3C463", "#3D5B8C", "#B0C2E3"].map((c, i) => (
                  <span
                    key={i}
                    className="h-8 w-3 rounded-sm"
                    style={{ backgroundColor: c }}
                  />
                ))}
                <span className="ml-3 font-mono text-[10px] uppercase tracking-widest text-navy-100/70">
                  Spine colours, your choice
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <BindingEdge tone="paper" />
    </section>
  );
}
