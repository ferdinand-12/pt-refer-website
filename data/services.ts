import type { Language, Localized } from "@/types/language";

export interface Service {
  index: string;
  title: string;
  description: string;
}

export interface RawService {
  index: string;
  title: Localized<string>;
  description: Localized<string>;
}

export const rawServices: RawService[] = [
  {
    index: "01",
    title: {
      id: "Software Development",
      en: "Software Development",
    },
    description: {
      id: "Sistem khusus yang dibangun sesuai kebutuhan unik bisnis Anda.",
      en: "Custom systems built around your business.",
    },
  },
  {
    index: "02",
    title: {
      id: "Mobile Development",
      en: "Mobile Development",
    },
    description: {
      id: "Pengalaman digital yang intuitif untuk karyawan dan pelanggan.",
      en: "Digital experiences for employees and customers.",
    },
  },
  {
    index: "03",
    title: {
      id: "UI / UX Design",
      en: "UI / UX Design",
    },
    description: {
      id: "Merancang pengalaman pengguna terbaik sebelum tahap pembangunan sistem.",
      en: "Designing better experiences before we build.",
    },
  },
  {
    index: "04",
    title: {
      id: "Network & Infrastructure",
      en: "Network & Infrastructure",
    },
    description: {
      id: "Fondasi teknologi yang andal di balik kelancaran operasional Anda.",
      en: "Reliable technology behind your operations.",
    },
  },
];

export function getLocalizedServices(lang: Language): Service[] {
  return rawServices.map((s) => ({
    index: s.index,
    title: s.title[lang],
    description: s.description[lang],
  }));
}

export const services: Service[] = getLocalizedServices("id");
