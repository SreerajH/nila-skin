"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, Star } from "lucide-react";
import { business, roleLine, trustChips, whatsappHref } from "@/lib/business";

export default function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
        },
      };

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Soft radial glow behind the name — used once, subtly (§2 layout) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[18%] h-[520px] w-[520px] -translate-x-1/2 rounded-full sm:top-[12%]"
        style={{
          background:
            "radial-gradient(circle, rgba(194,147,63,0.22) 0%, rgba(244,232,240,0.45) 38%, rgba(255,252,250,0) 70%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />

      <div className="relative mx-auto max-w-content px-5 pb-20 pt-32 text-center sm:px-8 sm:pt-40">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span variants={item} className="eyebrow block">
            Selaiyur · Chennai · 21 Years
          </motion.span>

          <motion.h1
            variants={item}
            className="mx-auto mt-6 max-w-3xl font-display text-[2.75rem] font-normal leading-[1.04] tracking-[-0.02em] text-ink sm:text-[4rem]"
          >
            Skin you&rsquo;ll feel at home in.
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-6 max-w-xl text-lg text-ink/70"
          >
            {business.doctor} — {business.qualifications}, a {roleLine.toLowerCase()} with{" "}
            {business.experienceYears} years&rsquo; experience. Rated {business.rating}★ across{" "}
            {business.reviewCount} Google reviews.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <MessageCircle size={17} strokeWidth={2.2} />
              Book appointment
            </a>
            <a href={business.phoneHref} className="btn-ghost">
              <Phone size={16} strokeWidth={2.2} />
              Call · {business.consultFee} consult
            </a>
          </motion.div>

          {/* Trust chips */}
          <motion.ul
            variants={item}
            className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-2.5"
          >
            {trustChips.map((chip, i) => (
              <li
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-[0.8125rem] font-medium text-ink/75"
              >
                {i === 0 && (
                  <Star size={13} strokeWidth={0} className="fill-gold text-gold" aria-hidden />
                )}
                {chip}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
