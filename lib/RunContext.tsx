"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { AGENT_IDS, type RunFrame } from "./run";
import type { AgentId } from "./content";
import type { SectionId } from "./surface";

// Shared state for the signature move: the brief the visitor picked travels
// from the inbox into the run, the case-study records and the message draft,
// and the run's live frame is mirrored by the sidebar roster and status bar.
type RunContextValue = {
  briefId: string;
  setBriefId: (id: string) => void;
  // true once the visitor picked a brief or watched a run finish; only then
  // does the message draft quote the brief back to them
  engaged: boolean;
  setEngaged: (v: boolean) => void;
  frame: RunFrame;
  setFrame: (f: RunFrame) => void;
  active: SectionId;
  setActive: (id: SectionId) => void;
};

const idleAgents = Object.fromEntries(AGENT_IDS.map((id) => [id, "idle"])) as RunFrame["agents"];

export const IDLE_FRAME: RunFrame = {
  started: false,
  phase: 0,
  runsShown: 0,
  outputsShown: 0,
  gate: false,
  complete: false,
  agents: idleAgents,
};

const RunContext = createContext<RunContextValue | null>(null);

export function RunProvider({ children }: { children: ReactNode }) {
  const [briefId, setBriefId] = useState("crm");
  const [engaged, setEngaged] = useState(false);
  const [frame, setFrame] = useState<RunFrame>(IDLE_FRAME);
  const [active, setActive] = useState<SectionId>("overview");
  return (
    <RunContext.Provider value={{ briefId, setBriefId, engaged, setEngaged, frame, setFrame, active, setActive }}>
      {children}
    </RunContext.Provider>
  );
}

export function useRun() {
  const ctx = useContext(RunContext);
  if (!ctx) throw new Error("useRun must be used within RunProvider");
  return ctx;
}

export type { AgentId };
