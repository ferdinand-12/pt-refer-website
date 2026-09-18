"use client";

import { Boxes, Handshake, Layers, TrendingUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";

const rawPrinciples = [
  {
    icon: Boxes,
    title: {
      id: "Dibangun Sesuai Bisnis Anda",
      en: "Built Around Your Business",
    },
    description: {
      id: "Kami tidak memaksakan bisnis Anda ke dalam sistem generik yang kaku.",
      en: "We don't force your business into a generic system.",
    },
  },
  {
    icon: Handshake,
    title: {
      id: "Kemitraan Jangka Panjang",
      en: "Long-Term Partnership",
    },
    description: {
      id: "Hubungan kerja kita tidak berakhir begitu perangkat lunak Anda diluncurkan.",
      en: "Our relationship doesn't end when your software launches.",
    },
  },
  {
    icon: Layers,
    title: {
      id: "Satu Mitra Teknologi Terpadu",
      en: "One Technology Partner",
    },
    description: {
      id: "Perangkat lunak, mobile, desain, dan infrastruktur di bawah satu mitra tepercaya.",
      en: "Software, mobile, design, and infrastructure under one partner.",
    },
  },
  {
    icon: TrendingUp,
    title: {
      id: "Dirancang untuk Berkembang",
      en: "Designed to Grow",
    },
    description: {
      id: "Mulai dari langkah yang terarah dan bertumbuh seiring berkembangnya bisnis Anda.",
      en: "Start small and grow as your business grows.",
    },
  },
];

export default function WhyRefer() {
  const { language, t } = useLanguage();

  return (
    <section className="section-pad border-t border-warm-white/10">
      <div className="container-max">
        <Reveal className="mb-14 md:mb-20 max-w-2xl">
          <p className="eyebrow text-refer-yellow mb-4">{t.whyRefer.eyebrow}</p>
          <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white">
            {t.whyRefer.titleLine1}
            <br />
            {t.whyRefer.titleLine2}
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-12">
          {rawPrinciples.map((p, i) => (
            <Reveal key={p.title[language]} delay={i * 0.08} className="flex gap-5">
              <p.icon className="text-refer-yellow shrink-0" size={26} strokeWidth={1.5} />
              <div>
                <h3 className="font-heading text-lg text-warm-white mb-2">
                  {p.title[language]}
                </h3>
                <p className="text-sm text-muted-gray leading-relaxed max-w-sm">
                  {p.description[language]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
