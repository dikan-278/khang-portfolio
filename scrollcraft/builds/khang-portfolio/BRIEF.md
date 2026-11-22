# BRIEF: khang-portfolio

Interviewed (four questions answered in chat on 2026-11-22), the rest authored
from the CV in `lib/content.ts`. Authored decisions are marked **[authored]**.

## The eight topics

1. **Vibe.** User chose "Sáng, sạch": light ground, one cobalt accent, the feel
   of a well-made work tool. [authored] References: a Linear issue view at 9am,
   a printed project charter, the quiet of an empty JIRA board after a release.
2. **Journey, in the user's terms.** Rebuild the whole page (user's choice),
   keep every CV fact, EN/VI, and the CV download. [authored order] Who he is,
   proof it is real, a brief arrives, the agent team runs it, the case studies,
   the career behind it, then a message to him.
3. **Energy curve.** [authored] Calm and orderly at the top, one long held
   build in the middle (the run), quiet and plain after it, a small still close.
4. **Feeling, stage by stage, and the one moment.** User's choice for the
   moment: **"Đội agent chạy thật"** (the agent team actually running). The
   feeling curve is below.
5. **One thing no other site does.** [authored, seeded by answer 4] The visitor
   hands his agent team a brief and scrolls it through seven delivery phases.
   The brief they picked follows them into the case studies and the message.
6. **Range.** User chose light and clean over dark premium, editorial or dense.
7. **One world or distinct scenes.** User chose the **live surface** grammar:
   the page is the workspace itself, not a brochure about it.
8. **Assets.** CV facts, client and employer logos in `public/logos/`, the CV
   PDF. No photography, no generated imagery, no KIE key. Nothing is generated.

## Grammar: live surface (§2.3)

Chosen by the user. Why the other seven lost:

- Filmic one-shot: no footage, and a film is the opposite of "watch it work".
- Chaptered editorial: the claim is about operating, not about reading.
- Continuous world: there is no geography in a BA's work.
- Typographic poster: the asset is a working system, not a sentence.
- Gallery: only three case studies; a collection of three is thin.
- Split stage: "manual vs AI" would cast his own past work as the losing side.
- Rhythmic cutlist: wrong energy for a recruiter reading carefully.

Constraints honoured: no wordmark + CTA bar, no scrims, no photography, no
kinetic headlines, no 6rem display type. App chrome is the navigation (sidebar,
breadcrumb, status bar). Hero is the surface already in a state. The close is a
real input. Bans: scrub, kinetic, spotlight, drift past two stops.

**Honesty rule.** Every panel in the run is real markup computing its state
from the data arrays in `lib/content.ts` and `lib/surface.ts`. The run says on
its face that it is a replay on a sample brief. Every outcome line is a CV fact.

## Journey

```
1  Recognition   a real workspace, already open on his profile
2  Trust         the real numbers land on the telemetry panel
3  Turn          a brief arrives in the inbox and the visitor picks one
4  Substance     six agents work it through seven phases, he signs each gate
5  Range         the case studies, opened on the brief they picked
6  Depth         the career history and credentials behind it
7  Commitment    a message composer, already addressed, with the brief in it
```

## Feeling curve

```
1  Curiosity    the page is a tool, not a brochure: sidebar, properties, status bar
2  Trust        four real figures count up on a telemetry panel
3  Anticipation one message waiting in an inbox, nothing else moving (authored quiet)
4  Awe → control  agents light up in the sidebar, artifacts land, a gate is signed
5  Confidence   a record view with the real outcome of the brief they chose
6  Calm         a plain history log, rows wiping in, nothing held
7  Resolve      a cursor-ready message field with their brief already quoted
```

No two adjacent lines share a feeling. Act 3 is the authored silence in front
of the peak: one message on a plain ground, a short act, no counters.

## The peak

> "You pick a project and his six AI agents actually run it, phase by phase,
> while you scroll, and he signs off every step."

Lives in act 4, the agent run. It gets the largest span on the page (5.6 vh),
the only pinned stage on the page, and the sidebar roster as its echo. Its
quiet act before it is the inbox (authored silence, not dead scroll).

## Tell-someone sentence

It's the site where you hand his AI agent team a brief and watch them take it
from a meeting to a go-live checklist, and then that brief is waiting for you
in the message to him.

## Signature move

**The brief that travels.** The visitor picks one of three real engagements in
the inbox. The run recomputes its artifacts for that brief, the case-study
record view opens on it, and the message composer quotes it. The sidebar agent
roster mirrors the run's live state from anywhere on the page.

## Score

| Beat | Device | Why |
|---|---|---|
| Recognition | `flow` + `in` (greet) | The surface is already in a state; nothing to wait for |
| Trust | `count` (fires once) | Real CV figures, ticking once on entry |
| Turn | `reveal` | The brief arriving is a change of state |
| Substance (peak) | `pin` 5.6 vh + bespoke `--sc-p` state | The surface holds while the run advances |
| Range | `flow` + `in` + record selection | Information, not experience: compress it |
| Depth | `reveal` per history row | Rows land, nothing is held |
| Commitment | `flow`, the close holds | The surface hands over an input |

Families: flow, count, reveal, pin (4). No family twice in a row. One pin.
Drift: two stops (`#F4F5F7` page, `#ECEEF2` under the run).
Total length is set by content, roughly 11 vh on desktop.

## Feel check (cold scroll, 2026-11-22)

| Act | Intended | Felt | Change |
|---|---|---|---|
| Overview | Curiosity | Orientation, "this is a tool" | none |
| Telemetry | Trust | Trust, but it shares the first screen with the overview | accepted: it is the hero's right column, not its own act |
| Inbox | Anticipation | Anticipation; the pick feels like input | none |
| Run (peak) | Awe, then control | Engagement; the gate sign-off is the beat that lands | queued state read as empty: added a "brief received" line |
| Records | Confidence | Confidence; opening on the picked brief is noticed | none |
| Career | Calm | Calm | none |
| Message | Resolve | Resolve; the quoted brief closes the loop | none |

The peak is the largest span (5.6 vh) and the largest visual change on the
contact sheet. The close holds with content on screen.

## Verification

- `shoot.mjs` desktop 1440x900, phone 390x844, compact 360x640, reduced motion:
  no dead scroll, no console errors, no failed requests. The run publishes its
  painted state on `data-sc-verify-state` so the dead-scroll check covers it.
- Contact sheets read by eye. Fixed from them: duplicate artifact names,
  wrapped mobile brand, email breaking mid-word, a squeezed run on 360x640.
- Functional: brief pick carries into run, records and draft; stepper jumps;
  EN/VI switch keeps the run state; record tabs work with arrow keys.
- Not verified: a real phone (iOS Safari), and the mailto hand-off in a real
  mail client. The harness's contrast pass only grades engine cues, and this
  page uses none, so contrast was checked from the token pairs instead.
