"use client";

import { useLanguage } from "./LanguageProvider";
import { briefs, surfaceCopy } from "./surface";

// CV content, interface copy and the briefs for the current locale.
export function useCopy() {
  const { locale, setLocale, t } = useLanguage();
  return { locale, setLocale, t, ui: surfaceCopy[locale], briefs: briefs[locale] };
}
