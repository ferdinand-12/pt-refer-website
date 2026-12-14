"use client";

import { Mail, MessageCircle, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { STORE_URL } from "@/data/links";

const rawStack = [
  { id: "Perangkat Lunak", en: "Software" },
  { id: "Aplikasi Mobile", en: "Mobile" },
  { id: "Desain UI/UX", en: "UI/UX" },
  { id: "Infrastruktur Jaringan", en: "Infrastructure" },
];

const socials = [
  { label: "WhatsApp", href: "https://wa.me/6281316352112", icon: MessageCircle },
  { label: "Email", href: "mailto:pt.refer@outlook.com", icon: Mail },
];

export default function Footer() {
  const { language, t } = useLanguage();

  const connectLinks = [
    ...socials,
    { label: t.footer.store, href: STORE_URL, icon: ShoppingBag },
  ];

  return (
    <footer className="border-t border-warm-white/10">
      <div className="container-max py-14 md:py-16">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-5">
            <p className="font-heading text-xl font-semibold text-warm-white mb-2">
              Pt.<span className="text-refer-yellow">ReFer</span>
            </p>
            <p className="text-sm text-muted-gray">{t.footer.tagline}</p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-muted-gray mb-4">{t.footer.whatWeDo}</p>
            <ul className="flex flex-col gap-2.5">
              {rawStack.map((item) => (
                <li key={item.en} className="text-sm text-warm-white/75">
                  {item[language]}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-muted-gray mb-4">{t.footer.connect}</p>
            <ul className="flex flex-col gap-2.5">
              {connectLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center gap-2 text-sm text-warm-white/75 hover:text-refer-yellow transition-colors"
                  >
                    <s.icon size={15} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-warm-white/10">
          <p className="text-xs text-muted-gray">© 2026 Pt.ReFer</p>
          <p className="text-xs text-refer-yellow/90 font-medium">
            {t.footer.motto}
          </p>
        </div>
      </div>
    </footer>
  );
}
