"use client";

import { useCopy } from "@/lib/useCopy";
import type { Locale } from "@/lib/content";

const LOCALES: { id: Locale; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "vi", label: "VI" },
];

export default function LanguageSwitch({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, ui } = useCopy();
  return (
    <div className="lang" role="group" aria-label={ui.language} data-compact={compact}>
      {LOCALES.map((l) => (
        <button
          key={l.id}
          type="button"
          className="lang-btn"
          aria-pressed={locale === l.id}
          onClick={() => setLocale(l.id)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
