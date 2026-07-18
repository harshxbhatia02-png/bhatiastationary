"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Printer } from "lucide-react";
import { CONTACT } from "@/lib/data";
import BindingEdge from "./BindingEdge";

const ACTIONS = [
  {
    Icon: Phone,
    label: "Call the Shop",
    value: "+91 9814664073",
    href: `tel:${CONTACT.phonePrimary}`,
  },
  {
    Icon: Phone,
    label: "Alternate Line",
    value: "+91 9914022337",
    href: `tel:${CONTACT.phoneSecondary}`,
  },
  {
    Icon: MessageCircle,
    label: "WhatsApp Enquiry",
    value: "Chat Instantly",
    href: CONTACT.whatsapp,
    external: true,
  },
];

export default function ContactActions() {
  return (
    <section className="relative bg-paper">
      <BindingEdge tone="paper" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-28">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-gold-600">
            Skip the Wait
          </span>
          <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl text-navy-700 text-balance">
            Reach us directly, right now.
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {ACTIONS.map(({ Icon, label, value, href, external }, i) => (
            <motion.a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="group flex flex-col rounded-3xl border border-navy-700/10 bg-white p-7 shadow-sm hover:shadow-xl hover:border-gold-500/40 transition-all"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white bg-navy-700 group-hover:bg-gold-500 transition-colors">
                <Icon
                  className="h-5 w-5 text-gold-400 group-hover:text-navy-900 transition-colors"
                  strokeWidth={2.2}
                />
              </span>
              <span className="mt-6 font-mono text-[11px] uppercase tracking-widest text-navy-400">
                {label}
              </span>
              <span className="mt-1 font-display font-bold text-lg text-navy-700">
                {value}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Printer director line */}
        <motion.a
          href={`tel:${CONTACT.printerDirector}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          whileHover={{ scale: 1.01 }}
          className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-gold-500/30 bg-navy-700 px-7 py-6 sm:py-7"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500/15 border border-gold-500/30">
              <Printer className="h-5 w-5 text-gold-400" strokeWidth={2.2} />
            </span>
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-gold-300 block">
                Printer Director No.
              </span>
              <span className="font-display font-bold text-xl text-white">
                {CONTACT.printerDirectorDisplay}
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-500 text-navy-900 font-display font-bold text-sm px-5 py-2.5 w-fit">
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            Dial Now
          </span>
        </motion.a>
      </div>
    </section>
  );
}
