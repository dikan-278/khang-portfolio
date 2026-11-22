"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Check, CircleCheck, LoaderCircle } from "lucide-react";
import { useCopy } from "@/lib/useCopy";
import { useRun } from "@/lib/RunContext";
import { artifactsSoFar, computeRun, frameKey, phaseStart } from "@/lib/run";
import { BrandLogoIcon, brandLogos, type BrandLogo } from "@/lib/brandLogos";

// Where each phase's documents live, in phase order (discover .. launch).
const PHASE_TOOL: BrandLogo[] = [
  brandLogos.confluence,
  brandLogos.confluence,
  brandLogos.drawio,
  brandLogos.jira,
  brandLogos.confluence,
  brandLogos.jira,
  brandLogos.confluence,
];

// The peak. A pinned stage holds while scroll advances a real run computed
// from the phase data: agents pick up work, artifacts land, Khang signs the
// gate, next phase. Scroll progress is read the same way the engine reads it
// for a pinned act, so the stepper can also jump to any phase.
export default function AgentRun() {
  const { ui, t, briefs } = useCopy();
  const { frame, setFrame, briefId, setEngaged } = useRun();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef("");
  const phases = t.agentWorkflow.phases;
  const agents = t.agentWorkflow.agents;
  const brief = briefs.find((b) => b.id === briefId) ?? briefs[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(rect.height - innerHeight, 1);
      const p = Math.min(Math.max(-rect.top / travel, 0), 1);
      const next = computeRun(p, phases);
      const key = frameKey(next);
      if (key === keyRef.current) return;
      keyRef.current = key;
      // what actually paints, for the verification harness's dead-scroll check
      stageRef.current?.setAttribute("data-sc-verify-state", key);
      setFrame(next);
      if (next.complete) setEngaged(true);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [phases, setFrame, setEngaged]);

  const jumpTo = (i: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const travel = Math.max(rect.height - innerHeight, 1);
    const top = scrollY + rect.top + (phaseStart(i, phases.length) + 0.012) * travel;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const phase = phases[frame.phase];
  const artifacts = artifactsSoFar(frame, phases, brief.artifacts);
  const recent = artifacts.slice(-6).reverse();
  const nameOf = (id: string) => agents.find((a) => a.id === id)?.name ?? id;

  let stateLabel = ui.runState.queued;
  let stateKind = "queued";
  if (frame.complete) {
    stateLabel = ui.runState.complete;
    stateKind = "complete";
  } else if (frame.started && frame.gate) {
    stateLabel = ui.runState.approved;
    stateKind = "approved";
  } else if (frame.started && frame.runsShown >= phase.runs.length && frame.outputsShown >= 3) {
    stateLabel = ui.runState.gate;
    stateKind = "gate";
  } else if (frame.started) {
    stateLabel = ui.runState.running;
    stateKind = "running";
  }

  return (
    <section
      ref={sectionRef}
      id="run"
      className="sec-run"
      data-sc-act="pin"
      data-sc-span="5.6"
      data-sc-drift="#E9ECF2"
      aria-labelledby="run-title"
    >
      <div ref={stageRef} data-sc-stage className="run-stage">
        <div className="run" data-kind={stateKind}>
          <header className="run-head">
            <div className="run-head-main">
              <h2 id="run-title" className="sec-title">
                {ui.runTitle}
              </h2>
              <p className="run-brief">
                <span className="run-brief-client">{brief.client}</span>
                <span className="run-brief-request">{brief.request}</span>
              </p>
            </div>
            <span className="run-state" data-kind={stateKind}>
              {stateKind === "running" && <LoaderCircle size={14} className="spin" aria-hidden="true" />}
              {(stateKind === "approved" || stateKind === "complete") && <Check size={14} aria-hidden="true" />}
              {stateLabel}
            </span>
          </header>
          <p className="run-replay">{ui.runReplay}</p>

          <ol className="steps" aria-label={ui.jumpToPhase}>
            {phases.map((ph, i) => {
              const state =
                frame.complete || (frame.started && i < frame.phase) || (frame.started && i === frame.phase && frame.gate)
                  ? "done"
                  : frame.started && i === frame.phase
                    ? "current"
                    : "todo";
              return (
                <li key={ph.id}>
                  <button
                    type="button"
                    className="step"
                    data-state={state}
                    aria-current={state === "current" ? "step" : undefined}
                    onClick={() => jumpTo(i)}
                  >
                    <span className="step-bar" aria-hidden="true" />
                    <span className="step-label">
                      <span className="step-n nums">{i + 1}</span>
                      <span className="step-title">{ph.title}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {frame.complete ? (
            <div className="run-done">
              <p className="run-done-line">
                <CircleCheck size={20} aria-hidden="true" />
                {ui.completeLine(phases.length, artifacts.length)}
              </p>
              <div className="run-outcome">
                <p className="label">{ui.outcomeLabel}</p>
                <p className="run-outcome-text">{brief.outcome}</p>
              </div>
              <ul className="run-done-files">
                {brief.artifacts.map((name, i) => (
                  <li key={name} className="file">
                    <BrandLogoIcon logo={PHASE_TOOL[i]} className="file-icon" />
                    <span className="file-name">{name}</span>
                  </li>
                ))}
              </ul>
              <a href="#work" className="btn btn-primary">
                {ui.openCase(brief.client)}
                <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              <div className="run-grid">
                <div className="run-col">
                  <p className="run-col-title">
                    {ui.agentsAtWork}
                    <span className="run-col-meta">
                      {phase.title} · {phase.owner}
                    </span>
                  </p>
                  {!frame.started && <p className="run-empty">{ui.queuedNote}</p>}
                  <ul className="runs">
                    {phase.runs.map((r, i) => {
                      const shown = frame.started && i < frame.runsShown;
                      const finished = shown && (i < frame.runsShown - 1 || frame.outputsShown > 0);
                      return (
                        <li key={`${frame.phase}-${i}`} className="runline" data-shown={shown} data-done={finished}>
                          <span className="runline-icon" aria-hidden="true">
                            {finished ? <Check size={14} /> : <LoaderCircle size={14} className="spin" />}
                          </span>
                          <span className="runline-agent">{nameOf(r.agent)}</span>
                          <span className="runline-text">{r.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="run-col">
                  <p className="run-col-title">
                    {ui.artifacts}
                    <span className="run-col-meta nums">{artifacts.length}</span>
                  </p>
                  {recent.length === 0 ? (
                    <p className="run-empty">{ui.noArtifacts}</p>
                  ) : (
                    <ul className="files">
                      {recent.map((a) => (
                        <li key={`${a.phase}-${a.name}`} className="file" data-fresh={a.phase === frame.phase}>
                          <BrandLogoIcon logo={PHASE_TOOL[a.phase]} className="file-icon" />
                          <span className="file-name">{a.name}</span>
                          <span className="file-phase nums">{a.phase + 1}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="gate" data-signed={frame.gate}>
                <div className="gate-main">
                  <p className="gate-label">{ui.checkpoint}</p>
                  <p className="gate-text">{phase.gate}</p>
                </div>
                <p className="gate-sign">
                  {frame.gate ? (
                    <>
                      <Check size={15} aria-hidden="true" />
                      {ui.signed}
                    </>
                  ) : stateKind === "gate" ? (
                    ui.runState.gate
                  ) : (
                    ui.pending
                  )}
                </p>
                <p className="gate-evidence">
                  <span className="label">{ui.evidence}</span> {phase.evidence}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
