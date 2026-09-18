"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";

export default function Philosophy() {
  const { t } = useLanguage();

  return (
    <section className="section-pad bg-dark-surface relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] bg-refer-yellow/[0.05] blur-[120px]" />
      <div className="container-max relative text-center">
        <Reveal>
          <p className="eyebrow text-refer-yellow mb-6">{t.philosophy.eyebrow}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold text-warm-white mb-3">
            {t.philosophy.title}
          </h2>
          <p className="eyebrow text-warm-white/60 mb-10">{t.philosophy.subtitle}</p>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="text-muted-gray text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-12">
            {t.philosophy.description}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {t.philosophy.highlights.map((word) => (
              <span
                key={word}
                className="text-sm text-warm-white/80 border border-refer-yellow/30 rounded-[12px] px-5 py-2.5"
              >
                {word}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
