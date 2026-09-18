"use client";

import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedSolutions } from "@/data/solutions";
import Reveal from "./Reveal";

export default function Solutions() {
  const { language, t } = useLanguage();
  const currentSolutions = getLocalizedSolutions(language);

  return (
    <section id="solutions" className="section-pad bg-dark-surface">
      <div className="container-max">
        <Reveal className="mb-14 md:mb-20 max-w-xl">
          <p className="eyebrow text-refer-yellow mb-4">{t.solutions.eyebrow}</p>
          <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white">
            {t.solutions.title}
          </h2>
        </Reveal>

        <div className="flex flex-col">
          {currentSolutions.map((solution, i) => (
            <Reveal key={solution.title} delay={i * 0.06}>
              <div className="group grid md:grid-cols-12 items-center gap-3 md:gap-8 py-7 md:py-8 border-t border-warm-white/10 last:border-b">
                <span className="md:col-span-2 text-sm text-muted-gray tabular-nums">
                  {solution.stage}
                </span>
                <h3 className="md:col-span-4 font-heading text-xl md:text-2xl text-warm-white group-hover:text-refer-yellow transition-colors">
                  {solution.title}
                </h3>
                <p className="md:col-span-6 text-sm md:text-base text-muted-gray max-w-md">
                  {solution.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
