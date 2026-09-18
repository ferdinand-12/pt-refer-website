"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="section-pad bg-dark-surface">
      <div className="container-max">
        <Reveal className="max-w-3xl mb-14 md:mb-16">
          <h2 className="font-heading text-balance text-3xl sm:text-4xl md:text-5xl font-semibold text-warm-white mb-6 uppercase">
            {t.contact.title}
          </h2>
          <p className="text-muted-gray text-base md:text-lg mb-10">
            {t.contact.description}
          </p>
          <a
            href="mailto:pt.refer@outlook.com"
            className="group inline-flex items-center gap-2 rounded-[12px] bg-refer-yellow px-7 py-4 text-sm font-medium text-deep-black hover:bg-refer-yellow-dim transition-colors"
          >
            {t.contact.cta}
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid sm:grid-cols-3 gap-6 pt-10 border-t border-warm-white/10">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-refer-yellow shrink-0" />
              <a
                href="mailto:pt.refer@outlook.com"
                className="text-sm text-warm-white/80 hover:text-refer-yellow transition-colors"
              >
                pt.refer@outlook.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-refer-yellow shrink-0" />
              <a
                href="tel:+6281316352112"
                className="text-sm text-warm-white/80 hover:text-refer-yellow transition-colors"
              >
                +62 813 1635 2112
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-refer-yellow shrink-0" />
              <span className="text-sm text-warm-white/80">
                {t.contact.location}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
