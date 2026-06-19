"use client";

import { useState } from "react";
import { UserRound, BadgeCheck } from "lucide-react";
import { business, roleLine } from "@/lib/business";
import Reveal from "./Reveal";

export default function Doctor() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <section id="doctor" className="scroll-mt-20 border-t border-line bg-plum-soft/40">
      <div className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Portrait */}
          <Reveal>
            <div className="card relative overflow-hidden">
              <div className="aspect-[4/5] w-full">
                {imgOk ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src="/images/dr-snehalatha.jpg"
                    alt={`${business.doctor}, ${business.qualifications}`}
                    className="h-full w-full object-cover"
                    onError={() => setImgOk(false)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-plum-soft text-plum/45">
                    <UserRound size={56} strokeWidth={1.3} />
                    <span className="label text-[0.6875rem]">Add dr-snehalatha.jpg</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 border-t border-line px-5 py-3.5 label text-[0.6875rem] text-plum">
                <BadgeCheck size={15} strokeWidth={2} className="text-gold" />
                {business.qualifications}
              </div>
            </div>
          </Reveal>

          {/* Bio */}
          <Reveal delay={0.08}>
            <span className="eyebrow">The doctor</span>
            <h2 className="mt-3 font-display text-3xl font-normal text-ink sm:text-[2.6rem] sm:leading-[1.08]">
              {business.doctor}
            </h2>
            <p className="mt-2 label text-[0.75rem] text-plum/80">{roleLine}</p>

            <div className="mt-6 space-y-4 text-lg text-ink/75">
              <p>
                For {business.experienceYears} years, Dr. Snehalatha has cared for skin as both a
                medical dermatologist and a cosmetologist — diagnosing the conditions that need a
                doctor and guiding the aesthetic treatments that need a careful hand.
              </p>
              <p>
                Patients describe clear explanations, a thorough diagnosis and fast relief — and many
                return because she is the trusted lady dermatologist they were looking for. Care here
                always leads with what your skin needs, never with what can be sold.
              </p>
            </div>

            {/* pull-quote */}
            <blockquote className="mt-9 border-l-2 border-gold pl-6">
              <p className="font-display text-2xl font-normal italic leading-snug text-plum">
                &ldquo;Treat the condition first. The confidence that follows is the real
                result.&rdquo;
              </p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
