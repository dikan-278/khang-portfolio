"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { useCopy } from "@/lib/useCopy";
import { useRun } from "@/lib/RunContext";

const CASE_LOGO: Record<string, string> = {
  "vietravel-crm": "/logos/logo-vietravel.png",
  "astrazeneca-lms": "/logos/astrazeneca.svg",
  "kbank-lucky-draw": "/logos/kbank.svg",
};

// A record view: list on one side, the open record on the other. It opens on
// the case behind the brief the visitor ran, which is the brief travelling.
export default function Records() {
  const { ui, t, briefs } = useCopy();
  const { briefId, engaged } = useRun();
  const brief = briefs.find((b) => b.id === briefId) ?? briefs[0];
  // a manual pick only holds while the same brief is selected upstream
  const [picked, setPicked] = useState<{ slug: string; forBrief: string } | null>(null);
  const selectedSlug = picked && picked.forBrief === briefId ? picked.slug : brief.caseSlug;
  const cases = t.caseStudies;
  const cs = cases.find((c) => c.slug === selectedSlug) ?? cases[0];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (slug: string) => setPicked({ slug, forBrief: briefId });

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + cases.length) % cases.length;
    select(cases[next].slug);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="work" className="sec sec-work" aria-labelledby="work-title">
      <div data-sc-in>
        <h2 id="work-title" className="sec-title">
          {ui.recordsTitle}
        </h2>

        <div className="records">
          <div className="record-list" role="tablist" aria-orientation="vertical" aria-labelledby="work-title">
            {cases.map((c, i) => {
              const selected = c.slug === cs.slug;
              return (
                <button
                  key={c.slug}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${c.slug}`}
                  aria-selected={selected}
                  aria-controls="record-panel"
                  tabIndex={selected ? 0 : -1}
                  className="record-tab"
                  onClick={() => select(c.slug)}
                  onKeyDown={(e) => onKey(e, i)}
                >
                  <span className="record-tab-client">{c.client}</span>
                  <span className="record-tab-title">{c.title}</span>
                  <span className="record-tab-meta">
                    <span className="badge" data-status={c.status}>
                      {c.status === "live" ? ui.statusLive : ui.statusShipped}
                    </span>
                    <span className="label">{c.period}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <article id="record-panel" role="tabpanel" aria-labelledby={`tab-${cs.slug}`} className="panel record" tabIndex={0}>
            <header className="record-head">
              {CASE_LOGO[cs.slug] && (
                <span className="record-logo">
                  <Image src={CASE_LOGO[cs.slug]} alt={cs.client} fill sizes="120px" className="logo-img" />
                </span>
              )}
              <div>
                <h3 className="record-title">{cs.title}</h3>
                {engaged && cs.slug === brief.caseSlug && <p className="record-yours label">{ui.fromYourBrief}</p>}
              </div>
            </header>

            <dl className="props props-compact">
              <div className="prop">
                <dt>{ui.recordFields.client}</dt>
                <dd>{cs.client}</dd>
              </div>
              <div className="prop">
                <dt>{ui.recordFields.role}</dt>
                <dd>{cs.role}</dd>
              </div>
              <div className="prop">
                <dt>{ui.recordFields.period}</dt>
                <dd>{cs.period}</dd>
              </div>
              <div className="prop">
                <dt>{ui.recordFields.team}</dt>
                <dd>{cs.team}</dd>
              </div>
              <div className="prop">
                <dt>{ui.recordFields.result}</dt>
                <dd className="record-result">{cs.heroMetric}</dd>
              </div>
            </dl>

            <div className="record-body">
              <div>
                <h4 className="record-h">{ui.problem}</h4>
                <p>{cs.problem}</p>
              </div>
              <div>
                <h4 className="record-h">{ui.approach}</h4>
                <p>{cs.approach}</p>
              </div>
              <div>
                <h4 className="record-h">{ui.outcome}</h4>
                <p>{cs.outcome}</p>
              </div>
              {cs.aiNote && (
                <div className="record-ai">
                  <h4 className="record-h">{ui.aiNote}</h4>
                  <p>{cs.aiNote}</p>
                </div>
              )}
            </div>

            <ul className="chips record-tags" aria-label="Tags">
              {cs.tags.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
