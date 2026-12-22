"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, GitBranch, ListChecks, Table2, Info } from "lucide-react";
import { useLanguage } from "@/lib/LanguageProvider";
import { samplesContent, type Sample, type SamplesContent, type FlowStep } from "@/lib/samples";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

type TabId = "brd" | "flow" | "stories" | "rules";
const TAB_ICONS: Record<TabId, typeof FileText> = {
  brd: FileText,
  flow: GitBranch,
  stories: ListChecks,
  rules: Table2,
};

// ---------------------------------------------------------------------------
// Swimlane diagram — steps laid out left→right, one row per lane, sequential arrows.
// ---------------------------------------------------------------------------
const LANE_H = 92;
const LABEL_W = 132;
const COL_W = 156;
const NODE_W = 124;
const NODE_H = 48;

function wrap(text: string, max = 18): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

function Node({ step, cx, cy }: { step: FlowStep; cx: number; cy: number }) {
  const lines = wrap(step.label, step.kind === "gateway" ? 14 : 18);
  const text = (
    <text x={cx} y={cy - ((lines.length - 1) * 13) / 2} textAnchor="middle" className="fill-foreground" fontSize={11.5}>
      {lines.map((l, i) => (
        <tspan key={i} x={cx} dy={i === 0 ? 4 : 13}>
          {l}
        </tspan>
      ))}
    </text>
  );
  if (step.kind === "gateway") {
    const r = 40;
    return (
      <g>
        <polygon
          points={`${cx},${cy - r} ${cx + r + 18},${cy} ${cx},${cy + r} ${cx - r - 18},${cy}`}
          fill="#FFF7E6"
          stroke="#E0A100"
          strokeWidth={1.5}
        />
        {text}
      </g>
    );
  }
  if (step.kind === "start" || step.kind === "end") {
    const isEnd = step.kind === "end";
    return (
      <g>
        <rect
          x={cx - NODE_W / 2}
          y={cy - NODE_H / 2}
          width={NODE_W}
          height={NODE_H}
          rx={NODE_H / 2}
          fill={isEnd ? "#E6FAF2" : "#E8F0FD"}
          stroke={isEnd ? "#00A86B" : "#0859D4"}
          strokeWidth={isEnd ? 2.5 : 1.5}
        />
        {text}
      </g>
    );
  }
  return (
    <g>
      <rect
        x={cx - NODE_W / 2}
        y={cy - NODE_H / 2}
        width={NODE_W}
        height={NODE_H}
        rx={8}
        fill="#fff"
        stroke="rgba(29,29,31,0.35)"
        strokeWidth={1.2}
      />
      {text}
    </g>
  );
}

function Swimlane({ flow, hint, id }: { flow: Sample["flow"]; hint: string; id: string }) {
  const { lanes, steps } = flow;
  const width = LABEL_W + steps.length * COL_W + 16;
  const height = lanes.length * LANE_H;
  const pos = steps.map((s, i) => ({
    cx: LABEL_W + i * COL_W + COL_W / 2,
    cy: s.lane * LANE_H + LANE_H / 2,
  }));
  const edgeOut = (i: number) => (steps[i].kind === "gateway" ? 58 : NODE_W / 2);
  const markerId = `arrow-${id}`;

  return (
    <div>
      <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">{hint}</p>
      <div className="overflow-x-auto rounded-card border border-border bg-white">
        <svg
          width={width}
          height={height + 26}
          viewBox={`0 0 ${width} ${height + 26}`}
          role="img"
          aria-label={steps.map((s) => s.label).join(" → ")}
          className="block"
        >
          <defs>
            <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#5f5f66" />
            </marker>
          </defs>
          {lanes.map((lane, i) => (
            <g key={lane}>
              <rect x={0} y={i * LANE_H} width={width} height={LANE_H} fill={i % 2 ? "#FAFAFA" : "#fff"} />
              <line x1={0} x2={width} y1={(i + 1) * LANE_H} y2={(i + 1) * LANE_H} stroke="rgba(29,29,31,0.10)" />
              <rect x={0} y={i * LANE_H} width={LABEL_W - 16} height={LANE_H} fill="#F2F2F2" />
              {wrap(lane, 14).map((l, k, arr) => (
                <text
                  key={k}
                  x={12}
                  y={i * LANE_H + LANE_H / 2 + 4 - ((arr.length - 1) * 14) / 2 + k * 14}
                  fontSize={12}
                  fontWeight={600}
                  className="fill-foreground"
                >
                  {l}
                </text>
              ))}
            </g>
          ))}

          {steps.slice(0, -1).map((s, i) => {
            const a = pos[i];
            const b = pos[i + 1];
            const x1 = a.cx + edgeOut(i);
            const x2 = b.cx - edgeOut(i + 1) - 2;
            const midX = (x1 + x2) / 2;
            const d =
              a.cy === b.cy
                ? `M${x1},${a.cy} L${x2},${b.cy}`
                : `M${x1},${a.cy} L${midX},${a.cy} L${midX},${b.cy} L${x2},${b.cy}`;
            return (
              <g key={i}>
                <path d={d} fill="none" stroke="#5f5f66" strokeWidth={1.3} markerEnd={`url(#${markerId})`} />
                {s.kind === "gateway" && s.yes && (
                  <text x={x1 + 6} y={a.cy - 6} fontSize={10.5} fontWeight={600} fill="#00A86B">
                    {s.yes}
                  </text>
                )}
              </g>
            );
          })}

          {steps.map((s, i) => (
            <g key={i}>
              <Node step={s} cx={pos[i].cx} cy={pos[i].cy} />
              {s.kind === "gateway" && s.no && (
                <>
                  <line
                    x1={pos[i].cx}
                    x2={pos[i].cx}
                    y1={pos[i].cy + 40}
                    y2={pos[i].cy + LANE_H / 2 + 4}
                    stroke="#C0392B"
                    strokeDasharray="3 3"
                  />
                  {wrap(s.no, 24).map((l, k) => (
                    <text
                      key={k}
                      x={pos[i].cx}
                      y={pos[i].cy + LANE_H / 2 + 18 + k * 12}
                      textAnchor="middle"
                      fontSize={10.5}
                      fill="#C0392B"
                    >
                      {l}
                    </text>
                  ))}
                </>
              )}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((it) => (
          <li key={it} className="flex gap-2 text-[15px] leading-[1.45] text-foreground/85">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Brd({ brd, labels }: { brd: Sample["brd"]; labels: SamplesContent["brdLabels"] }) {
  return (
    <div className="space-y-6">
      <div className="rounded-card bg-accent-soft p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">{labels.objective}</p>
        <p className="mt-1.5 text-[15px] leading-[1.5] text-foreground/90">{brd.objective}</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        <BulletList title={labels.inScope} items={brd.inScope} />
        <BulletList title={labels.outScope} items={brd.outScope} />
        <BulletList title={labels.kpis} items={brd.kpis} />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">{labels.rules}</p>
        <div className="mt-2 divide-y divide-border rounded-card border border-border">
          {brd.rules.map((r) => (
            <div key={r.id} className="flex gap-4 px-4 py-2.5">
              <span className="w-12 shrink-0 font-mono text-xs font-semibold leading-[1.9] text-accent">{r.id}</span>
              <span className="text-[14.5px] leading-[1.45] text-foreground/85">{r.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stories({ stories, labels }: { stories: Sample["stories"]; labels: SamplesContent["storyLabels"] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {stories.map((s) => (
        <div key={s.id} className="flex flex-col rounded-card border border-border p-4">
          <span className="font-mono text-xs font-semibold text-accent">{s.id}</span>
          <p className="mt-2 text-[15px] leading-[1.45] text-foreground/90">
            <span className="text-muted">{labels.asA}</span> <strong className="font-semibold">{s.asA}</strong>,{" "}
            <span className="text-muted">{labels.iWant}</span> {s.iWant},{" "}
            <span className="text-muted">{labels.soThat}</span> {s.soThat}.
          </p>
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-widest text-muted">{labels.ac}</p>
          <ul className="mt-1.5 space-y-1 font-mono text-[12px] leading-[1.5]">
            {s.ac.map((line) => {
              const [kw, ...rest] = line.split(" ");
              return (
                <li key={line}>
                  <span className="font-semibold text-accent">{kw}</span>{" "}
                  <span className="text-foreground/80">{rest.join(" ")}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Rules({ table }: { table: Sample["table"] }) {
  return (
    <div>
      <div className="overflow-x-auto rounded-card border border-border">
        <table className="w-full min-w-[520px] text-left text-[14px]">
          <thead className="bg-surface-2">
            <tr>
              <th className="px-3 py-2 font-mono text-[11px] font-semibold text-muted">#</th>
              {table.conditions.map((c) => (
                <th key={c} className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted">
                  {c}
                </th>
              ))}
              <th className="border-l border-border px-3 py-2 text-xs font-semibold uppercase tracking-wide text-accent">
                → {table.action}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {table.rows.map((r, i) => (
              <tr key={i}>
                <td className="px-3 py-2 font-mono text-xs text-muted">R{i + 1}</td>
                {r.values.map((v, k) => (
                  <td key={k} className="px-3 py-2 text-foreground/85">
                    {v}
                  </td>
                ))}
                <td className="border-l border-border px-3 py-2 font-semibold">{r.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-3 text-[13px] leading-[1.45] text-muted">{table.note}</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
export default function WorkSamples() {
  const { locale } = useLanguage();
  const c = samplesContent[locale];
  const [sampleIdx, setSampleIdx] = useState(0);
  const [tab, setTab] = useState<TabId>("brd");
  const sample = c.samples[sampleIdx];

  return (
    <section id="samples" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeader label={c.label} title={c.title} subtitle={c.subtitle} />

      <Reveal>
        <div className="mt-6 flex items-start gap-2 text-[13px] leading-[1.45] text-muted">
          <Info size={14} className="mt-0.5 shrink-0" />
          <span>{c.disclaimer}</span>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {c.samples.map((s, i) => {
            const active = i === sampleIdx;
            return (
              <button
                key={s.slug}
                onClick={() => setSampleIdx(i)}
                aria-pressed={active}
                className={`card-hover overflow-hidden rounded-card border bg-white text-left transition-colors ${
                  active ? "border-accent ring-1 ring-accent" : "border-border"
                }`}
              >
                <div className="h-1.5" style={{ background: s.gradient }} />
                <div className="p-5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    SAMPLE-{String(i + 1).padStart(2, "0")} · {s.domain}
                  </span>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.45] text-muted">{s.summary}</p>
                </div>
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-6 overflow-hidden rounded-card border border-border bg-white shadow-subtle">
          <div role="tablist" className="flex gap-1 overflow-x-auto border-b border-border bg-surface-2/60 p-1.5">
            {(Object.keys(c.tabs) as TabId[]).map((id) => {
              const Icon = TAB_ICONS[id];
              const active = id === tab;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-chip px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    active ? "bg-foreground text-white" : "text-foreground/70 hover:bg-white"
                  }`}
                >
                  <Icon size={14} />
                  {c.tabs[id]}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${sample.slug}-${tab}-${locale}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              className="p-5 sm:p-8"
            >
              {tab === "brd" && <Brd brd={sample.brd} labels={c.brdLabels} />}
              {tab === "flow" && <Swimlane flow={sample.flow} hint={c.flowHint} id={sample.slug} />}
              {tab === "stories" && <Stories stories={sample.stories} labels={c.storyLabels} />}
              {tab === "rules" && <Rules table={sample.table} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
