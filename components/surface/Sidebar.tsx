"use client";

import { Download } from "lucide-react";
import { useCopy } from "@/lib/useCopy";
import { useRun } from "@/lib/RunContext";
import { AGENT_IDS } from "@/lib/run";
import { SECTION_ORDER } from "@/lib/surface";
import { sectionIcons } from "./icons";
import LanguageSwitch from "./LanguageSwitch";

// The app chrome is the navigation (live-surface grammar): section list,
// the agent roster mirroring the run, language and the CV.
export default function Sidebar() {
  const { ui, t } = useCopy();
  const { active, frame } = useRun();
  const agents = t.agentWorkflow.agents;

  return (
    <aside className="side" aria-label={ui.workspace}>
      <a href="#top" className="side-brand">
        <span className="side-mark" aria-hidden="true">KT</span>
        <span className="side-brand-text">
          <span className="side-brand-name">{t.profile.name}</span>
          <span className="side-brand-sub">{ui.workspace}</span>
        </span>
      </a>

      <nav className="side-nav" aria-label={ui.navLabel}>
        <ul>
          {SECTION_ORDER.map((id) => {
            const Icon = sectionIcons[id];
            const current = active === id;
            return (
              <li key={id}>
                <a href={`#${id}`} className="side-link" data-current={current} aria-current={current ? "true" : undefined}>
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  {ui.sections[id]}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="side-agents">
        <p className="side-heading">{ui.agentsLabel}</p>
        <ul>
          {AGENT_IDS.map((id) => {
            const agent = agents.find((a) => a.id === id);
            const status = frame.agents[id];
            return (
              <li key={id} className="side-agent" data-status={status}>
                <span className="agent-dot" aria-hidden="true" />
                <span className="side-agent-name">{agent?.name}</span>
                <span className="side-agent-state">{ui.agentState[status]}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="side-foot">
        <LanguageSwitch />
        <a href="/cv-khang-tran.pdf" download className="side-cv">
          <Download size={15} strokeWidth={1.75} aria-hidden="true" />
          {ui.downloadCv}
        </a>
      </div>
    </aside>
  );
}
