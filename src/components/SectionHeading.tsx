import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  center?: boolean;
};

export default function SectionHeading({ eyebrow, title, intro, center }: Props) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 font-display text-3xl font-normal text-ink sm:text-[2.6rem] sm:leading-[1.08]">
        {title}
      </h2>
      {intro && <p className="mt-4 text-lg text-ink/70">{intro}</p>}
    </Reveal>
  );
}
