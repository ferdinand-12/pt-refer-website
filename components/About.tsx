"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-pad border-t border-warm-white/10">
      <div className="container-max grid md:grid-cols-12 gap-8">
        <Reveal className="md:col-span-4">
          <p className="eyebrow text-refer-yellow mb-4">{t.about.eyebrow}</p>
          <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white">
            {t.about.title}
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-7 md:col-start-6 self-center">
          <p className="text-muted-gray text-base md:text-lg leading-relaxed max-w-xl">
            {t.about.description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
