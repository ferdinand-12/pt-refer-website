"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { STORE_URL } from "@/data/links";
import { getLocalizedServices } from "@/data/services";
import Reveal from "./Reveal";

export default function Services() {
  const { language, t } = useLanguage();
  const currentServices = getLocalizedServices(language);

  return (
    <section id="services" className="section-pad border-t border-warm-white/10">
      <div className="container-max">
        <div className="grid md:grid-cols-12 gap-8 md:gap-8 mb-14 md:mb-20">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-refer-yellow mb-4">{t.services.eyebrow}</p>
            <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white max-w-md">
              {t.services.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7 self-end">
            <p className="text-muted-gray text-base md:text-lg max-w-md">
              {t.services.description}
            </p>
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-refer-yellow hover:text-refer-yellow-dim transition-colors"
            >
              {t.services.viewStore}
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 border-t border-l border-warm-white/10">
          {currentServices.map((service, i) => (
            <Reveal
              key={service.index}
              delay={i * 0.08}
              className="border-r border-b border-warm-white/10 p-8 md:p-9"
            >
              <span className="eyebrow text-muted-gray">{service.index}</span>
              <h3 className="font-heading text-xl mt-6 mb-3 text-warm-white">
                {service.title}
              </h3>
              <p className="text-sm text-muted-gray leading-relaxed">
                {service.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
