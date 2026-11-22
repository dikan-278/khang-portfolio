"use client";

import { useCopy } from "@/lib/useCopy";

// Administrative facts, compressed: two small tables and the capability list
// as plain grouped text, not a grid of cards.
export default function Credentials() {
  const { ui, t } = useCopy();

  return (
    <section id="credentials" className="sec sec-credentials" aria-labelledby="credentials-title">
      <h2 id="credentials-title" className="sec-title">
        {ui.credentialsTitle}
      </h2>
      <div className="cred-grid" data-sc-in data-sc-stagger="60">
        <div className="cred-block">
          <h3 className="cred-h">{ui.education}</h3>
          <ul className="cred-list">
            {t.education.map((e) => (
              <li key={e.degree}>
                <p className="cred-name">{e.degree}</p>
                <p className="cred-sub">
                  {e.institution} <span className="label">{e.period}</span>
                </p>
              </li>
            ))}
          </ul>
          <h3 className="cred-h">{ui.certifications}</h3>
          <ul className="cred-list">
            {t.certifications.map((c) => (
              <li key={c.name}>
                <p className="cred-name">{c.name}</p>
                <p className="cred-sub">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="cred-block">
          <h3 className="cred-h">{ui.capabilities}</h3>
          <dl className="caps">
            {t.skills.map((g) => (
              <div key={g.category} className="cap">
                <dt>{g.category}</dt>
                <dd>{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
