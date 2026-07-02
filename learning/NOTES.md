# Teaching Notes & Learner Preferences

Working notes for how to teach this learner. Refer back before designing each lesson.

## Confirmed preferences
- **On any "let's start" signal, open the dashboard first.** Whenever theneshaa says
  "let's start" / "start" / invokes `/teach` / similar, the FIRST action is
  `open learning/index.html`, then continue teaching. (Saved to memory too.)
- **Language: TANGLISH (Tamil + English, in Latin script).** The learner is from Tamil
  medium and finds all-English lessons heavy (2026-07-01). Teaching rule:
  - **Explanations / prose → Tanglish** (natural code-mixed Tamil + English, e.g.
    "Oru variable-na oru label pota box madhiri"). Not pure Tamil — a comfortable mix.
  - **Code, keywords, and technical terms → keep in English** (`const`, `let`,
    `variable`, `value`, `string`, `TypeError`, Playwright API names). They must
    recognise these English terms for real code and interviews.
  - **No Tamil (unicode) script** — romanised Tanglish only, so it renders everywhere.
  - Applies to lessons, chat replies, and reference sheets. Ask the learner to calibrate
    the mix (heavier/lighter Tamil) — they review and will tell me.
- **Absolute beginner** in JavaScript, TypeScript, and Playwright. Experienced in
  manual/automation testing — relate new ideas back to that where it helps.
- **Strong visual learner.** Lessons must be beautiful, self-contained HTML that can be
  re-opened and reviewed later.
- **Wants rich, animated visuals** — explicitly asked (2026-07-01) for animations,
  diagrams, and mind-maps. Every lesson should include at least one *interactive* visual
  and one *diagram/flow* where the concept allows. Reusable visual toolkit lives in
  `assets/diagrams.css` + `assets/var-demo.js`; build on it, don't reinvent per lesson.
  Consistent meaning-coding: **green = value won't change (const), amber = value will
  change (let)** — extend this colour-encodes-meaning idea to future concepts.
- **Tight loop:** teach one small basic → check with a few quick questions → track
  progress → advance only when demonstrated. One atom per lesson.
- **The learner reviews my teaching** and will tell me when they want changes to style,
  pace, or depth. Watch for that feedback and update this file + a learning record.

## Cadence / mechanics
- Curriculum order is fixed: JS fundamentals → Playwright basics → TypeScript →
  advanced Playwright. Don't jump ahead.
- Quiz answers are kept the same length (words + characters) so formatting gives no clues.
- Every lesson: mission tie-in, one primary source to read, a reminder to ask me
  followups, links to the reference sheet.
- Only write a learning record after the learner **demonstrates** understanding
  (passes the quiz / explains it back) — not on mere coverage.

## Schedule / availability
- **5 days/week (Mon–Fri), 1 hour+ per session** (confirmed 2026-07-01). ~2 lessons +
  practice per day. Target: **job-ready in ~4 weeks (1 month)**. Full day-wise plan lives
  in `learning/ROADMAP.html`. Fridays = review/practice, not new lessons.
- Curriculum = 27 lessons across 4 phases (JS → Playwright → TS → Advanced). See ROADMAP.

## Session log (light)
- **2026-07-01:** Set up workspace foundation (`lesson.css`, `quiz.js`, `diagrams.css`,
  `var-demo.js`, `typeof-demo.js`, `js-syntax.html` reference, `RESOURCES.md`).
  - Delivered **Lesson 1** (variables const/let) — demonstrated & LR-0001 written.
  - Added rich visuals (animated box, decision diagram, interactive sandbox) per request.
  - Switched all teaching to **Tanglish** per learner request (see memory + MISSION).
  - Delivered **Lesson 2** (values & types: string/number/boolean, `typeof` detector).
    Awaiting learner's quiz/demonstration before LR-0002 + advancing to L3 (operators).
  - Built `ROADMAP.html` — day-wise plan, 5 days/week Mon–Fri, ~4 weeks to job-ready.
  - Built `index.html` **dashboard/home** (learner: theneshaa) — progress ring, stat chips
    (done / streak / countdown), Continue card, all-27-lessons grid, quick links, personal
    notes (localStorage). Added a **🏠 Home** topbar link to every page. `MISSION.html` created.

## IMPORTANT — keeping progress in sync (do this every time a lesson is demonstrated)
When a lesson is passed/demonstrated, update ALL of these so the dashboard + roadmap stay honest:
1. `index.html` → `LESSONS` array: set that lesson `status:'done'`, next lesson `status:'next'`
   (progress ring / %/ counts auto-compute from statuses).
2. `ROADMAP.html` → lesson badge (DONE ✓ / NEXT), `.progress-fill` width, progress-label text.
3. Write the learning-record, and append the JS reference-sheet card if new syntax was taught.
Countdown target in index.html = `JOB_READY_TARGET = '2026-07-29'`. Streak/notes = learner's browser localStorage (`pw_*`).
