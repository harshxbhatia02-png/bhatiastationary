"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, BookMarked } from "lucide-react";
import { CONTACT } from "@/lib/data";
import BindingEdge from "./BindingEdge";

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-navy-900">
      <BindingEdge tone="navy" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-stretch">
          {/* Contact details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-500/15 border border-gold-500/40">
                  <BookMarked className="h-4 w-4 text-gold-500" strokeWidth={2.2} />
                </span>
                <span className="font-display font-extrabold text-white text-lg">
                  Bhatia Photostat &amp; Stationers
                </span>
              </div>
              <p className="mt-5 font-body text-navy-100 text-sm leading-relaxed max-w-sm">
                Your neighbourhood stationery, binding &amp; document hub —
                trusted for over 25 years.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              <a
                href={`tel:${CONTACT.phonePrimary}`}
                className="flex items-center gap-3 font-body text-sm text-navy-50 hover:text-gold-300 transition-colors"
              >
                <Phone className="h-4 w-4 text-gold-400" strokeWidth={2.2} />
                +91 99140 22337
              </a>
              <a
                href={`tel:${CONTACT.phoneSecondary}`}
                className="flex items-center gap-3 font-body text-sm text-navy-50 hover:text-gold-300 transition-colors"
              >
                <Phone className="h-4 w-4 text-gold-400" strokeWidth={2.2} />
                +91 98146 64073
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-body text-sm text-navy-50 hover:text-gold-300 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold-400" strokeWidth={2.2} />
                WhatsApp Us
              </a>
              <a
                href={CONTACT.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-body text-sm text-navy-50 hover:text-gold-300 transition-colors"
              >
                <MapPin className="h-4 w-4 text-gold-400" strokeWidth={2.2} />
                Get Directions
              </a>
            </div>
          </motion.div>

          {/* Live map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative min-h-[320px] rounded-3xl overflow-hidden border border-white/10"
          >
            <iframe
              title="Bhatia Photostat & Stationers location"
              src={CONTACT.mapEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0, position: "absolute", inset: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8">
          <span className="font-mono text-xs text-navy-100/60">
            &copy; {new Date().getFullYear()} Bhatia Photostat &amp; Stationers. All rights reserved.
          </span>
          <span className="font-mono text-xs tracking-[0.15em] uppercase text-gold-300/80">
            Est. 2001 &middot; 25+ Years of Trust
          </span>
        </div>
      </div>
    </footer>
  );
}
