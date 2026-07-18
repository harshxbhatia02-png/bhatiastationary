"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, PenLine, BookOpen, Paperclip, ScanLine } from "lucide-react";
import { CONTACT } from "@/lib/data";

const FLOATERS = [
  { Icon: PenLine, top: "18%", left: "8%", delay: 0, size: 28 },
  { Icon: BookOpen, top: "62%", left: "14%", delay: 1.1, size: 34 },
  { Icon: Paperclip, top: "28%", left: "88%", delay: 0.5, size: 26 },
  { Icon: ScanLine, top: "72%", left: "82%", delay: 1.6, size: 30 },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-600 pt-40 pb-28 sm:pt-48 sm:pb-36"
    >
      {/* Ambient abstract shapes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-navy-400/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-3xl" />
        {FLOATERS.map(({ Icon, top, left, delay, size }, i) => (
          <motion.div
            key={i}
            className="absolute hidden md:block text-gold-300/25"
            style={{ top, left }}
            animate={{ y: [0, -16, 0], rotate: [0, 6, 0] }}
            transition={{ duration: 7, delay, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon size={size} strokeWidth={1.5} />
          </motion.div>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 mb-8"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold-300">
              Est. 2001 &middot; 25+ Years of Trust
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-white text-balance"
          >
            Your All-in-One Stationery &amp;{" "}
            <span className="text-gold-400">Premium Document Hub</span>{" "}
            Since 25+ Years.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 max-w-xl font-body text-base sm:text-lg text-navy-100 leading-relaxed"
          >
            Specializing in premium book binding, high-quality custom
            printing, digital document services, and reliable online form
            assistance — trusted by the community since day one.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href={`tel:${CONTACT.phonePrimary}`}
              className="group inline-flex items-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-display font-bold px-6 py-3.5 transition-all hover:scale-[1.03] shadow-lg shadow-gold-600/25"
            >
              <Phone className="h-4 w-4" strokeWidth={2.4} />
              Call Now
            </a>
            <a
              href={CONTACT.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 hover:bg-white/10 text-white font-display font-bold px-6 py-3.5 backdrop-blur-md transition-all hover:scale-[1.03]"
            >
              <MapPin className="h-4 w-4" strokeWidth={2.4} />
              Locate Shop
            </a>
          </motion.div>
        </div>

        {/* Signature element: rotating rubber-stamp seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto hidden lg:flex items-center justify-center"
        >
          <div className="relative h-72 w-72">
            <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow">
              <defs>
                <path
                  id="stampCircle"
                  d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
                />
              </defs>
              <circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="#C9A227"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <circle
                cx="100"
                cy="100"
                r="78"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.5"
              />
              <text fill="#E3C463" fontSize="10" letterSpacing="3.5">
                <textPath href="#stampCircle" startOffset="0%">
                  BHATIA PHOTOSTAT &amp; STATIONERS &middot; TRUSTED SINCE 2001 &middot;
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display font-extrabold text-6xl text-white leading-none">
                25<span className="text-gold-400">+</span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-navy-100 mt-2">
                Years of Legacy
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
