"use client";

import { ArrowRight } from "lucide-react";
import { useCopy } from "@/lib/useCopy";
import { useRun } from "@/lib/RunContext";

// The quiet act before the peak: one inbox, three sample briefs. Picking one
// is the visitor's first real input and the seed of the signature move.
export default function Inbox() {
  const { ui, briefs } = useCopy();
  const { briefId, setBriefId, setEngaged } = useRun();

  return (
    <section id="inbox" className="sec sec-inbox" data-sc-act="flow" aria-labelledby="inbox-title">
      <div className="inbox" data-sc-reveal="up" data-sc-reveal-at="0.06 0.4">
        <header className="inbox-head">
          <h2 id="inbox-title" className="sec-title">
            {ui.inboxTitle}
          </h2>
          <p className="label">{ui.sampleBriefs}</p>
        </header>
        <p className="inbox-hint">{ui.inboxHint}</p>

        <fieldset className="briefs">
          <legend className="sr-only">{ui.sampleBriefs}</legend>
          {briefs.map((b) => {
            const selected = b.id === briefId;
            return (
              <label key={b.id} className="brief" data-selected={selected}>
                <input
                  type="radio"
                  name="brief"
                  value={b.id}
                  checked={selected}
                  onChange={() => {
                    setBriefId(b.id);
                    setEngaged(true);
                  }}
                  className="brief-input"
                />
                <span className="brief-meta">
                  <span className="brief-radio" aria-hidden="true" />
                  <span className="brief-from">
                    {b.from} · {b.client}
                  </span>
                  <span className="brief-scope label">{b.scope}</span>
                </span>
                <span className="brief-request">{b.request}</span>
              </label>
            );
          })}
        </fieldset>

        <a href="#run" className="btn btn-primary inbox-go">
          {ui.runIt}
          <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
