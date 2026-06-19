import { whyChoose } from "@/lib/business";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function WhyChoose() {
  return (
    <section className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          center
          eyebrow="Why patients choose Nila"
          title="Doctor-led care, the reasons that keep people coming back"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((tile, i) => (
            <Reveal key={tile.title} delay={i * 0.06}>
              <article className="card flex h-full flex-col gap-3 p-7">
                <span
                  aria-hidden
                  className="font-display text-3xl text-gold"
                >
                  0{i + 1}
                </span>
                <h3 className="font-display text-xl font-normal text-ink">{tile.title}</h3>
                <p className="text-[0.9375rem] text-ink/70">{tile.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
