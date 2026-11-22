"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useCopy } from "@/lib/useCopy";
import { employerLogos } from "@/lib/clientLogos";

const VISIBLE = 2;

// A plain history log, newest first. The list wipes in top to bottom as the
// reader arrives (reveal); nothing here is held or pinned.
export default function History() {
  const { ui, t } = useCopy();
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <section id="career" className="sec sec-career" data-sc-act="flow" aria-labelledby="career-title">
      <h2 id="career-title" className="sec-title">
        {ui.careerTitle}
      </h2>
      <ol className="log" data-sc-reveal="up" data-sc-reveal-at="0.04 0.5">
        {t.experience.map((job) => {
          const expanded = open[job.logoKey] ?? false;
          const bullets = expanded ? job.bullets : job.bullets.slice(0, VISIBLE);
          const logo = employerLogos[job.logoKey];
          const listId = `bullets-${job.logoKey}`;
          return (
            <li key={job.logoKey} className="log-entry">
              <p className="log-period label">{job.period}</p>
              <div className="log-body">
                <div className="log-head">
                  {logo ? (
                    <span className="log-logo">
                      <Image src={logo} alt="" fill sizes="96px" className="logo-img" />
                    </span>
                  ) : null}
                  <div>
                    <h3 className="log-role">{job.role}</h3>
                    <p className="log-company">{job.company}</p>
                  </div>
                </div>
                <ul id={listId} className="log-bullets">
                  {bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {job.bullets.length > VISIBLE && (
                  <button
                    type="button"
                    className="log-more"
                    aria-expanded={expanded}
                    aria-controls={listId}
                    onClick={() => setOpen((o) => ({ ...o, [job.logoKey]: !expanded }))}
                  >
                    {expanded ? ui.showLess : `${ui.showMore} (${job.bullets.length})`}
                    <ChevronDown size={14} aria-hidden="true" className="log-more-icon" />
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
