import { Quote } from "lucide-react";
import { business, stories } from "@/lib/business";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Stories() {
  return (
    <section id="stories" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          eyebrow="Patient stories"
          title="What patients remember"
          intro={`A few of the ${business.recommendCount} patient stories behind the ${business.recommendPct}% who recommend the clinic — paraphrased, with details kept general out of respect for privacy.`}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {stories.map((story, i) => (
            <Reveal key={story.theme} delay={i * 0.06}>
              <article className="card flex h-full flex-col gap-4 p-7">
                <Quote size={22} strokeWidth={1.6} className="text-gold" aria-hidden />
                <p className="flex-1 text-ink/80">{story.body}</p>
                <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="font-display text-lg text-ink">{story.theme}</span>
                  <span className="rounded-full bg-plum-soft px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-plum">
                    Google review
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
