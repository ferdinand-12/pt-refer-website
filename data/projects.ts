import type { Language, Localized } from "@/types/language";

export type ProjectStatusKey = "inDevelopment" | "conceptProject";

export interface KeyFeature {
  name: string;
  description: string;
  planned?: boolean;
}

export interface RawKeyFeature {
  name: Localized<string>;
  description: Localized<string>;
  planned?: boolean;
}

export interface RawProject {
  slug: string;
  title: Localized<string>;
  shortTitle: Localized<string>;
  category: Localized<string>;
  description: Localized<string>;
  technology: string[];
  statusKey: ProjectStatusKey;
  featured?: boolean;
  isReal?: boolean;
  accent: string;
  // Visual assets
  thumbnail?: string;
  heroImage?: string;
  screenshots?: string[];
  // Case study fields
  client?: Localized<string> | string;
  platform?: string;
  problem?: Localized<string>;
  solution?: Localized<string>;
  keyFeatures?: RawKeyFeature[];
}

export interface LocalizedProject {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  technology: string[];
  status: string;
  statusKey: ProjectStatusKey;
  featured?: boolean;
  isReal?: boolean;
  accent: string;
  thumbnail?: string;
  heroImage?: string;
  screenshots?: string[];
  client?: string;
  platform?: string;
  problem?: string;
  solution?: string;
  keyFeatures?: KeyFeature[];
}

// Backward compatibility type alias
export type Project = LocalizedProject;

export const rawProjects: RawProject[] = [
  {
    slug: "adaru-property-employee-app",
    title: {
      id: "Adaru Property Employee App",
      en: "Adaru Property Employee App",
    },
    shortTitle: {
      id: "Adaru Property",
      en: "Adaru Property",
    },
    category: {
      id: "Aplikasi Mobile",
      en: "Mobile Application",
    },
    description: {
      id: "Aplikasi manajemen karyawan mobile yang dirancang untuk mendigitalkan absensi kehadiran, informasi karyawan, pengajuan cuti, serta rincian slip gaji.",
      en: "A mobile employee management application designed to digitalize attendance, employee information, leave requests, and salary-related information.",
    },
    technology: ["Flutter", "Supabase", "PostgreSQL", "Fingerprint Integration"],
    statusKey: "inDevelopment",
    featured: true,
    isReal: true,
    accent: "01",
    heroImage: "/projects/adaru-property-app.jpg",
    thumbnail: "/projects/adaru-property-app.jpg",
    screenshots: [],
    client: "Adaru Property",
    platform: "Android / iOS",
    problem: {
      id: "Adaru Property membutuhkan sistem absensi dan pengelolaan karyawan yang lebih modern dan terintegrasi. Proses manual sebelumnya menyebabkan pencatatan data yang lambat, ketidakakuratan data, kesulitan dalam memantau aktivitas staf, serta ketiadaan informasi real-time bagi pihak HR dan manajemen.",
      en: "Adaru Property required a more modern and integrated employee presence and management system. Manual processes led to delayed data entry, data inaccuracies, difficulty monitoring employee activity, and a lack of real-time information for HR and management.",
    },
    solution: {
      id: "Pt.ReFer mengembangkan aplikasi mobile karyawan terintegrasi yang terhubung langsung dengan sistem absensi fingerprint dan cloud backend melalui Supabase. Seluruh data absensi disinkronkan secara real-time ke cloud, memungkinkan akses presensi yang akurat dan transparan dari mana saja.",
      en: "Pt.ReFer developed an integrated employee mobile application connected to a fingerprint attendance system and a cloud backend via Supabase. Attendance data is synchronized to the cloud, enabling accurate real-time access to employee presence information from anywhere.",
    },
    keyFeatures: [
      {
        name: {
          id: "Presensi Real-time",
          en: "Real-time Attendance",
        },
        description: {
          id: "Pelacakan kehadiran langsung yang tersinkronisasi ke cloud.",
          en: "Live attendance tracking synced to cloud.",
        },
        planned: false,
      },
      {
        name: {
          id: "Informasi Karyawan",
          en: "Employee Information",
        },
        description: {
          id: "Manajemen profil dan data karyawan terpusat.",
          en: "Centralized employee profile and data management.",
        },
        planned: false,
      },
      {
        name: {
          id: "Riwayat Absensi",
          en: "Attendance History",
        },
        description: {
          id: "Log kehadiran lengkap yang dapat diakses karyawan dan admin.",
          en: "Full attendance log accessible by employee and admin.",
        },
        planned: false,
      },
      {
        name: {
          id: "Pengajuan Cuti",
          en: "Leave Request",
        },
        description: {
          id: "Mengajukan dan memantau status permohonan cuti secara digital.",
          en: "Submit and track leave requests digitally.",
        },
        planned: false,
      },
      {
        name: {
          id: "Persetujuan Cuti",
          en: "Leave Approval",
        },
        description: {
          id: "Alur persetujuan permohonan cuti berjenjang oleh manajer.",
          en: "Manager approval flow for employee leave requests.",
        },
        planned: true,
      },
      {
        name: {
          id: "Informasi Gaji",
          en: "Salary Information",
        },
        description: {
          id: "Akses rincian slip gaji dan informasi penggajian langsung di aplikasi.",
          en: "View payslip and salary-related data in-app.",
        },
        planned: true,
      },
      {
        name: {
          id: "Integrasi Fingerprint",
          en: "Fingerprint Integration",
        },
        description: {
          id: "Perangkat pemindai sidik jari terhubung langsung dengan aplikasi mobile.",
          en: "Hardware fingerprint scanner connected to the mobile app.",
        },
        planned: false,
      },
      {
        name: {
          id: "Cloud Backend",
          en: "Cloud Backend",
        },
        description: {
          id: "Supabase + PostgreSQL untuk penyimpanan data yang aman dan terukur.",
          en: "Supabase + PostgreSQL for secure, scalable data storage.",
        },
        planned: false,
      },
      {
        name: {
          id: "Akses Data Aman",
          en: "Secure Data Access",
        },
        description: {
          id: "Kontrol akses berbasis peran (RBAC) untuk data karyawan dan admin.",
          en: "Role-based access control for employee and admin data.",
        },
        planned: true,
      },
    ],
  },
];

const statusLabels: Record<ProjectStatusKey, Localized<string>> = {
  inDevelopment: {
    id: "Dalam Pengembangan",
    en: "In Development",
  },
  conceptProject: {
    id: "Proyek Konsep",
    en: "Concept Project",
  },
};

export function getLocalizedProject(
  raw: RawProject,
  lang: Language
): LocalizedProject {
  return {
    slug: raw.slug,
    title: raw.title[lang],
    shortTitle: raw.shortTitle[lang],
    category: raw.category[lang],
    description: raw.description[lang],
    technology: raw.technology,
    status: statusLabels[raw.statusKey][lang],
    statusKey: raw.statusKey,
    featured: raw.featured,
    isReal: raw.isReal,
    accent: raw.accent,
    thumbnail: raw.thumbnail,
    heroImage: raw.heroImage,
    screenshots: raw.screenshots,
    client:
      raw.client && typeof raw.client === "object" && "id" in raw.client
        ? raw.client[lang]
        : (raw.client as string | undefined),
    platform: raw.platform,
    problem: raw.problem ? raw.problem[lang] : undefined,
    solution: raw.solution ? raw.solution[lang] : undefined,
    keyFeatures: raw.keyFeatures?.map((kf) => ({
      name: kf.name[lang],
      description: kf.description[lang],
      planned: kf.planned,
    })),
  };
}

export function getAllLocalizedProjects(lang: Language): LocalizedProject[] {
  return rawProjects.map((p) => getLocalizedProject(p, lang));
}

// Default export in Indonesian for static generation and server rendering
export const allProjects: LocalizedProject[] = getAllLocalizedProjects("id");

export function getRawProjectBySlug(slug: string): RawProject | undefined {
  return rawProjects.find((p) => p.slug === slug);
}

export function getProjectBySlug(
  slug: string,
  lang: Language = "id"
): LocalizedProject | undefined {
  const raw = getRawProjectBySlug(slug);
  if (!raw) return undefined;
  return getLocalizedProject(raw, lang);
}

export function getAdjacentProjects(
  slug: string,
  lang: Language = "id"
): {
  prev: LocalizedProject | null;
  next: LocalizedProject | null;
} {
  const list = getAllLocalizedProjects(lang);
  const idx = list.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? list[idx - 1] : null,
    next: idx < list.length - 1 ? list[idx + 1] : null,
  };
}
