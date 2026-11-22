"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Download, MapPin, Phone, Send } from "lucide-react";
import { useCopy } from "@/lib/useCopy";
import { useRun } from "@/lib/RunContext";
import { LinkedinIcon } from "./icons";

// The close: the surface hands over an input. The draft quotes the brief the
// visitor ran. Sending opens their own mail client (said on the button's
// note); nothing is stored or sent from this page.
export default function Composer() {
  const { ui, t, briefs, locale } = useCopy();
  const { briefId, engaged } = useRun();
  const brief = briefs.find((b) => b.id === briefId) ?? briefs[0];
  const draft = ui.draft(engaged ? brief.client : null);
  // the visitor's own edits win; they belong to the brief and language they
  // were written under, so a new pick or a language switch starts a fresh draft
  const [edit, setEdit] = useState<{ text: string; key: string } | null>(null);
  const draftKey = `${locale}:${engaged ? briefId : "-"}`;
  const body = edit && edit.key === draftKey ? edit.text : draft;
  const [copied, setCopied] = useState(false);
  const { profile } = t;

  const send = (e: FormEvent) => {
    e.preventDefault();
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(ui.subjectValue)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="message" className="sec sec-message" aria-labelledby="message-title">
      <div className="msg-wrap" data-sc-in>
        <h2 id="message-title" className="sec-title">
          {ui.messageTitle}
        </h2>
        <p className="msg-lead">{ui.messageLead}</p>

        {/* Without scripts the browser posts the form to the mail client as
            text/plain, never as a GET with the message in a URL. */}
        <form className="panel msg" action={`mailto:${profile.email}`} method="post" encType="text/plain" onSubmit={send}>
          <div className="msg-row">
            <span className="msg-key">{ui.to}</span>
            <span className="msg-val">{profile.email}</span>
            <button type="button" className="btn btn-quiet btn-sm" onClick={copy}>
              {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              {copied ? ui.copied : ui.copyEmail}
            </button>
          </div>
          <div className="msg-row">
            <span className="msg-key">{ui.subject}</span>
            <span className="msg-val">{ui.subjectValue}</span>
          </div>
          <label className="msg-body">
            <span className="sr-only">{ui.body}</span>
            <textarea
              name="message"
              rows={6}
              value={body}
              onChange={(e) => setEdit({ text: e.target.value, key: draftKey })}
            />
          </label>
          <div className="msg-actions">
            <button type="submit" className="btn btn-primary btn-lg">
              <Send size={15} aria-hidden="true" />
              {ui.send}
            </button>
            <p className="msg-note">{ui.sendNote}</p>
          </div>
        </form>

        <ul className="msg-links">
          <li>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              <LinkedinIcon size={15} />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>
              <Phone size={15} aria-hidden="true" />
              {profile.phone}
            </a>
          </li>
          <li>
            <a href="/cv-khang-tran.pdf" download>
              <Download size={15} aria-hidden="true" />
              {ui.downloadCv}
            </a>
          </li>
          <li>
            <span>
              <MapPin size={15} aria-hidden="true" />
              {profile.location}
            </span>
          </li>
        </ul>

        <p className="msg-foot">
          © {new Date().getFullYear()} {profile.name} · {ui.footer}
        </p>
      </div>
    </section>
  );
}
