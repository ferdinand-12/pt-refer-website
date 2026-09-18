"use client";

import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  className?: string;
}

export default function LanguageSwitcher({ className = "" }: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label={language === "id" ? "Pilihan bahasa" : "Language selection"}
      className={`inline-flex items-center rounded-[10px] border border-warm-white/15 bg-dark-surface/90 p-0.5 backdrop-blur-sm ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage("id")}
        aria-label="Bahasa Indonesia"
        aria-pressed={language === "id"}
        className={`rounded-[7px] px-2.5 py-1 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-refer-yellow ${
          language === "id"
            ? "bg-refer-yellow text-deep-black font-semibold shadow-xs"
            : "text-warm-white/60 hover:text-warm-white"
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="English"
        aria-pressed={language === "en"}
        className={`rounded-[7px] px-2.5 py-1 text-xs font-medium transition-all focus-visible:outline-2 focus-visible:outline-refer-yellow ${
          language === "en"
            ? "bg-refer-yellow text-deep-black font-semibold shadow-xs"
            : "text-warm-white/60 hover:text-warm-white"
        }`}
      >
        EN
      </button>
    </div>
  );
}
