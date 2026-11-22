import type { AgentId, WorkflowPhase } from "./content";

export type AgentStatus = "idle" | "working" | "done";

// One discrete frame of the agent run. The run section maps its scroll
// progress to one of these; nothing between two frames is painted, so React
// only re-renders when a run line, an artifact or a gate actually changes.
export type RunFrame = {
  started: boolean;
  phase: number; // index into phases, clamped to the last one
  runsShown: number; // run lines visible in the current phase
  outputsShown: number; // artifacts visible from the current phase
  gate: boolean; // current phase signed off
  complete: boolean;
  agents: Record<AgentId, AgentStatus>;
};

// Progress windows, as fractions of the pinned travel. The first sliver is
// the stage settling, the last sliver holds the completed run.
const START = 0.035;
const END = 0.94;
const RUN_AT = [0.1, 0.27, 0.44];
const OUTPUT_AT = [0.56, 0.64, 0.72];
const GATE_AT = 0.82;

export const AGENT_IDS: AgentId[] = ["po", "ba", "pm", "designer", "dev", "qa"];

export function phaseStart(index: number, total: number) {
  return START + ((END - START) * index) / total;
}

export function computeRun(p: number, phases: WorkflowPhase[]): RunFrame {
  const total = phases.length;
  const t = Math.min(Math.max((p - START) / (END - START), 0), 1) * total;
  const started = p >= START;
  const complete = p >= END;
  const phase = Math.min(Math.floor(t), total - 1);
  const local = complete ? 1 : t - phase;

  const runsShown = started ? RUN_AT.filter((at) => local >= at).length : 0;
  const outputsShown = started ? OUTPUT_AT.filter((at) => local >= at).length : 0;
  const gate = started && local >= GATE_AT;

  const agents = {} as Record<AgentId, AgentStatus>;
  for (const id of AGENT_IDS) agents[id] = "idle";
  if (started) {
    for (let i = 0; i < phase; i++) for (const id of phases[i].agents) agents[id] = "done";
    for (const id of phases[phase].agents) agents[id] = gate || complete ? "done" : "working";
  }

  return { started, phase, runsShown, outputsShown, gate, complete, agents };
}

export function frameKey(f: RunFrame) {
  return `${f.started ? 1 : 0}:${f.phase}:${f.runsShown}:${f.outputsShown}:${f.gate ? 1 : 0}:${f.complete ? 1 : 0}`;
}

const words = (s: string) => new Set(s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2));

// The brief's named artifact replaces the generic output it is a version of
// (most shared words), so "BRD: CRM sync" replaces "BRD / SRS" rather than
// sitting next to it. With no overlap it replaces the first output.
function withNamed(outputs: string[], named: string | undefined) {
  if (!named) return outputs;
  const nw = words(named);
  let best = 0;
  let bestScore = 0;
  outputs.forEach((o, i) => {
    const score = [...words(o)].filter((w) => nw.has(w)).length;
    if (score > bestScore) {
      best = i;
      bestScore = score;
    }
  });
  return outputs.map((o, i) => (i === best ? named : o));
}

// Artifacts produced so far: every output of finished phases plus the visible
// outputs of the current one, with one output per phase named for the brief.
export function artifactsSoFar(f: RunFrame, phases: WorkflowPhase[], named: string[]) {
  const list: { phase: number; name: string }[] = [];
  if (!f.started) return list;
  const lastPhase = f.complete ? phases.length - 1 : f.phase;
  for (let i = 0; i <= lastPhase; i++) {
    const outputs = withNamed(phases[i].outputs, named[i]);
    const count = i < f.phase || f.complete ? outputs.length : f.outputsShown;
    for (let k = 0; k < count; k++) list.push({ phase: i, name: outputs[k] });
  }
  return list;
}
