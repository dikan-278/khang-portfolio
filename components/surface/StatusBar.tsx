"use client";

import { useCopy } from "@/lib/useCopy";
import { useRun } from "@/lib/RunContext";

// A status line, the surface's own idiom for "what is happening right now".
// It mirrors the run frame from anywhere on the page.
export default function StatusBar() {
  const { ui, t, briefs } = useCopy();
  const { frame, briefId } = useRun();
  const phases = t.agentWorkflow.phases;
  const brief = briefs.find((b) => b.id === briefId) ?? briefs[0];

  let state: string = ui.statusBar.idle;
  if (frame.complete) state = `${ui.runState.complete} · ${brief.client}`;
  else if (frame.started) {
    const phase = phases[frame.phase];
    const label = frame.gate ? ui.runState.approved : ui.runState.running;
    state = `${ui.phaseOf(frame.phase + 1, phases.length)} · ${phase.title} · ${label}`;
  }

  return (
    <footer className="status" aria-label="Status">
      <span className="status-item">
        <span className="status-dot" aria-hidden="true" />
        {ui.statusBar.connected}
      </span>
      <span className="status-item status-run">
        {state}
      </span>
      <span className="status-item status-open">{ui.openToWork}</span>
    </footer>
  );
}
