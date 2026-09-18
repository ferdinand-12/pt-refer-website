import type { Language, Localized } from "@/types/language";

export interface Solution {
  stage: string;
  title: string;
  description: string;
}

export interface RawSolution {
  stage: Localized<string>;
  title: Localized<string>;
  description: Localized<string>;
}

export const rawSolutions: RawSolution[] = [
  {
    stage: { id: "Tahap 01", en: "Stage 01" },
    title: { id: "Usaha Personal / Kecil", en: "Personal / Small Business" },
    description: {
      id: "Mulai perjalanan digital Anda dengan perangkat dan sistem yang tepat.",
      en: "Start your digital journey with the right tools.",
    },
  },
  {
    stage: { id: "Tahap 02", en: "Stage 02" },
    title: { id: "Bisnis Berkembang", en: "Growing Business" },
    description: {
      id: "Hubungkan seluruh operasional dengan sistem yang disesuaikan dengan alur kerja Anda.",
      en: "Connect your operations with systems built around your workflow.",
    },
  },
  {
    stage: { id: "Tahap 03", en: "Stage 03" },
    title: { id: "Bisnis Menengah", en: "Medium Business" },
    description: {
      id: "Otomatisasi proses bisnis dan satukan seluruh data perusahaan Anda.",
      en: "Automate processes and bring your business data together.",
    },
  },
  {
    stage: { id: "Tahap 04", en: "Stage 04" },
    title: { id: "Enterprise", en: "Enterprise" },
    description: {
      id: "Bangun infrastruktur digital berskala besar untuk operasional yang kompleks.",
      en: "Build scalable digital infrastructure for complex operations.",
    },
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  emphasize?: boolean;
}

export interface RawProcessStep {
  index: string;
  title: Localized<string>;
  description: Localized<string>;
  emphasize?: boolean;
}

export const rawProcessSteps: RawProcessStep[] = [
  {
    index: "01",
    title: { id: "Pahami", en: "Understand" },
    description: {
      id: "Kami mempelajari bagaimana bisnis Anda benar-benar berjalan.",
      en: "We learn how your business actually works.",
    },
  },
  {
    index: "02",
    title: { id: "Desain", en: "Design" },
    description: {
      id: "Kami menerjemahkan kebutuhan Anda menjadi solusi yang jelas dan terarah.",
      en: "We turn your needs into a clear solution.",
    },
  },
  {
    index: "03",
    title: { id: "Bangun", en: "Build" },
    description: {
      id: "Kami mengembangkan, mengintegrasikan, dan menguji sistem secara menyeluruh.",
      en: "We develop, integrate, and test the system.",
    },
  },
  {
    index: "04",
    title: { id: "Luncurkan", en: "Launch" },
    description: {
      id: "Kami menerapkan solusi dan mendampingi hingga sistem siap digunakan.",
      en: "We deploy the solution and get you started.",
    },
  },
  {
    index: "05",
    title: { id: "Kembangkan", en: "Grow" },
    description: {
      id: "Kami merawat, meningkatkan, dan berkembang bersama pertumbuhan bisnis Anda.",
      en: "We maintain, improve, and scale with you.",
    },
    emphasize: true,
  },
];

export function getLocalizedSolutions(lang: Language): Solution[] {
  return rawSolutions.map((s) => ({
    stage: s.stage[lang],
    title: s.title[lang],
    description: s.description[lang],
  }));
}

export function getLocalizedProcessSteps(lang: Language): ProcessStep[] {
  return rawProcessSteps.map((s) => ({
    index: s.index,
    title: s.title[lang],
    description: s.description[lang],
    emphasize: s.emphasize,
  }));
}

export const solutions: Solution[] = getLocalizedSolutions("id");
export const processSteps: ProcessStep[] = getLocalizedProcessSteps("id");
