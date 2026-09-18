"use client";

import { useLanguage } from "@/context/LanguageContext";
import { getLocalizedProcessSteps } from "@/data/solutions";
import Reveal from "./Reveal";

export default function Process() {
  const { language, t } = useLanguage();
  const currentSteps = getLocalizedProcessSteps(language);

  return (
    <section className="section-pad border-t border-warm-white/10">
      <div className="container-max">
        <Reveal className="mb-14 md:mb-20 max-w-xl">
          <p className="eyebrow text-refer-yellow mb-4">{t.process.eyebrow}</p>
          <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white">
            {t.process.title}
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-5 gap-px bg-warm-white/10 rounded-[16px] overflow-hidden">
          {currentSteps.map((step, i) => (
            <Reveal key={step.index} delay={i * 0.07} className="h-full">
              <div
                className={`h-full p-7 md:p-6 flex flex-col justify-between min-h-[180px] md:min-h-[220px] ${
                  step.emphasize
                    ? "bg-refer-yellow text-deep-black"
                    : "bg-dark-surface text-warm-white"
                }`}
              >
                <span
                  className={`eyebrow ${
                    step.emphasize ? "text-deep-black/60" : "text-muted-gray"
                  }`}
                >
                  {step.index}
                </span>
                <div>
                  <h3 className="font-heading text-lg md:text-xl mb-2">
                    {step.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      step.emphasize ? "text-deep-black/75" : "text-muted-gray"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
