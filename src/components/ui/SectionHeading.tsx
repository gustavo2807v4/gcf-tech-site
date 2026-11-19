import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", id }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-electric-soft ${centered ? "justify-center" : ""}`}>
        <span aria-hidden className="h-px w-8 bg-electric" />
        {eyebrow}
        {centered && <span aria-hidden className="h-px w-8 bg-electric" />}
      </p>
      <h2 id={id} className="text-3xl font-semibold leading-[1.12] sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </Reveal>
  );
}
