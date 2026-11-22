"use client";

import { ArrowRight, Download } from "lucide-react";
import { useCopy } from "@/lib/useCopy";
import { useRun } from "@/lib/RunContext";
import { SECTION_ORDER } from "@/lib/surface";
import LanguageSwitch from "./LanguageSwitch";

// Breadcrumb bar over the content pane. Below 1024px the sidebar is gone, so
// this bar also carries the section tabs, the language and the CV.
export default function TopBar() {
  const { ui, t } = useCopy();
  const { active } = useRun();

  return (
    <header className="top">
      <div className="top-row">
        <p className="top-crumb">
          <span className="top-crumb-root">{ui.workspace}</span>
          <span className="top-crumb-sep" aria-hidden="true">/</span>
          <span className="top-crumb-here">{ui.sections[active]}</span>
        </p>
        <span className="top-brand-mobile">{t.profile.name}</span>
        <div className="top-actions">
          <span className="top-mobile-only">
            <LanguageSwitch compact />
          </span>
          <a href="/cv-khang-tran.pdf" download className="btn btn-quiet top-mobile-only" aria-label={ui.downloadCv}>
            <Download size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="top-cv-label">CV</span>
          </a>
          <a href="#message" className="btn btn-primary">
            {ui.message}
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
      <nav className="top-tabs" aria-label={ui.navLabel}>
        {SECTION_ORDER.map((id) => (
          <a key={id} href={`#${id}`} className="top-tab" data-current={active === id}>
            {ui.sections[id]}
          </a>
        ))}
      </nav>
    </header>
  );
}
