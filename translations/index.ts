import type { Language, Translations } from "@/types/language";
import { id } from "./id";
import { en } from "./en";

export const translations: Record<Language, Translations> = {
  id,
  en,
};

export { id, en };
