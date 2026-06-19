"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { worlds, type World } from "@/lib/business";
import Reveal from "./Reveal";

const ORDER: World["id"][] = ["skin", "aesthetics"]; // default leads with medical (§3.3)

// Accent values per world. These feed CSS variables that re-tint the child cards;
// the faint full-section wash is handled by stable stylesheet rules keyed off the
// `data-world` attribute (see globals.css) so framer's layoutId re-renders can't
// restart a CSS transition mid-flight.
const ACCENT: Record<World["id"], { accent: string; wash: string }> = {
  skin: { accent: "#6E2A5B", wash: "#F4E8F0" },
  aesthetics: { accent: "#C2933F", wash: "#F7EEDD" },
};

export default function TwoWorlds() {
  const [active, setActive] = useState<World["id"]>("skin");
  const reduce = useReducedMotion();
  const world = worlds[active];

  return (
    <section
      id="treatments"
      data-world={active}
      className="scroll-mt-20 border-t border-line"
      style={
        {
          "--accent": ACCENT[active].accent,
          "--accent-wash": ACCENT[active].wash,
        } as React.CSSProperties
      }
    >
      <div className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
        {/* Toggle */}
        <Reveal className="flex flex-col items-center text-center">
          <span className="eyebrow accent-text">Two worlds, one doctor</span>
          <p className="mt-3 max-w-xl text-lg text-ink/70">
            Dr. Snehalatha&rsquo;s practice runs on two sides. Switch between them to see the
            treatments for each.
          </p>

          <div
            role="tablist"
            aria-label="Choose a treatment world"
            className="mt-8 inline-flex items-center gap-1 rounded-full border border-line bg-white p-1 shadow-[0_8px_24px_-18px_rgba(39,21,34,0.4)]"
          >
            {ORDER.map((id) => {
              const selected = id === active;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="world-panel"
                  onClick={() => setActive(id)}
                  className={`relative min-h-[44px] rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold transition-colors sm:px-7 ${
                    selected ? "text-white" : "text-ink/65 hover:text-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="world-pill"
                      className="absolute inset-0 -z-10 rounded-full accent-bg"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  {worlds[id].label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Panel — heading + cards cross-fade + 8px rise on switch (§4).
            Keyed remount (not AnimatePresence) so the swap is always reliable,
            including under prefers-reduced-motion. */}
        <div id="world-panel" role="tabpanel" className="mt-14">
          <motion.div
            key={active}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto mb-10 max-w-2xl text-center">
                <h2 className="font-display text-3xl font-normal text-ink sm:text-[2.4rem] sm:leading-[1.1]">
                  {world.heading}
                </h2>
                <p className="mt-3 text-lg text-ink/70">{world.intro}</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {world.cards.map((c) => (
                  <article key={c.name} className="card flex h-full flex-col gap-3 p-6">
                    <h3 className="font-display text-xl font-normal text-ink">{c.name}</h3>
                    <p className="text-[0.9375rem] text-ink/70">{c.line}</p>
                    <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                      {c.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full accent-wash px-3 py-1 text-[0.75rem] font-medium accent-text"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
