"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useCopy } from "@/lib/useCopy";
import { clientLogos } from "@/lib/clientLogos";
import { BrandLogoIcon, brandLogos } from "@/lib/brandLogos";
import { LinkedinIcon } from "./icons";

const TOOLS = [brandLogos.claude, brandLogos.jira, brandLogos.confluence, brandLogos.figma, brandLogos.drawio];

// "8" + ",000+" -> target "8,000", suffix "+". The count device animates the
// target; the suffix is static text after it.
function splitStat(value: string, suffix: string) {
  const full = `${value}${suffix}`;
  const m = full.match(/^([\d.,]+)(.*)$/);
  return m ? { target: m[1], tail: m[2] } : { target: value, tail: suffix };
}

// The first screen is the workspace already open on a record: a page title,
// a properties table and a telemetry panel. No marketing hero.
export default function Overview() {
  const { ui, t } = useCopy();
  const { profile } = t;

  return (
    <section id="overview" className="sec sec-overview" aria-labelledby="overview-title">
      <div className="ov-grid">
        <article className="ov-doc" data-sc-in data-sc-stagger="55">
          <p className="label ov-path">people / khang-tran</p>
          <h1 id="overview-title" className="ov-title">
            {profile.name}
          </h1>
          <p className="ov-role">{profile.title}</p>

          <dl className="props">
            <div className="prop">
              <dt>{ui.props.status}</dt>
              <dd>
                <span className="open-dot" aria-hidden="true" />
                {ui.props.statusValue}
              </dd>
            </div>
            <div className="prop">
              <dt>{ui.props.basedIn}</dt>
              <dd>{profile.location}</dd>
            </div>
            <div className="prop">
              <dt>{ui.props.experience}</dt>
              <dd>{ui.props.experienceValue}</dd>
            </div>
            <div className="prop">
              <dt>{ui.props.domains}</dt>
              <dd className="chips">
                {t.domains.map((d) => (
                  <span key={d} className="chip">
                    {d}
                  </span>
                ))}
              </dd>
            </div>
            <div className="prop">
              <dt>{ui.props.deliveredFor}</dt>
              <dd className="logos">
                {t.workedWith.map((name) => {
                  const src = clientLogos[name];
                  return src ? (
                    <span key={name} className="logo-slot">
                      <Image src={src} alt={name} fill sizes="112px" className="logo-img" />
                    </span>
                  ) : (
                    <span key={name} className="chip">
                      {name}
                    </span>
                  );
                })}
              </dd>
            </div>
            <div className="prop">
              <dt>{ui.props.toolkit}</dt>
              <dd className="tools">
                {TOOLS.map((logo) => (
                  <span key={logo.title} className="tool">
                    <BrandLogoIcon logo={logo} className="tool-icon" />
                    {logo.title === "draw.io" ? "Draw.io" : logo.title}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <p className="ov-summary">{profile.exitStory}</p>

          <div className="ov-actions">
            <a href="#inbox" className="btn btn-primary btn-lg">
              {ui.runCta}
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-quiet btn-lg">
              <LinkedinIcon size={15} />
              LinkedIn
            </a>
          </div>
        </article>

        <aside className="panel ov-telemetry" aria-labelledby="telemetry-title" data-sc-in>
          <p id="telemetry-title" className="panel-title">
            {ui.telemetry}
          </p>
          <ul className="stats">
            {t.statHighlights.map((s, i) => {
              const { target, tail } = splitStat(s.value, s.suffix);
              return (
                <li key={i} className="stat">
                  <p className="stat-value">
                    <span className="nums" data-sc-count={`0 ${target}`}>
                      {target}
                    </span>
                    <span className="stat-tail">{tail}</span>
                  </p>
                  <p className="stat-label">{s.label}</p>
                  <p className="stat-sub">{s.sub}</p>
                </li>
              );
            })}
          </ul>
          <p className="panel-note">{ui.telemetryNote}</p>
        </aside>
      </div>
    </section>
  );
}
