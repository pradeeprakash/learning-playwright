# learning-playwright 🎭

My journey learning **Playwright** end-to-end test automation with **JavaScript**
(migrating to TypeScript later) — going from manual/automation tester to an employable
Playwright + JS/TS automation engineer.

Lessons are taught step-by-step in **Tanglish** (Tamil + English) with beautiful,
interactive HTML lessons.

## 🚀 Getting started on any computer (no Claude needed)

```bash
# 1. Clone the repo
git clone https://github.com/pradeeprakash/learning-playwright.git
cd learning-playwright

# 2. Open the learning dashboard — this is all you need for the lessons.
#    (No install required; lessons are plain HTML.)
open learning/index.html         # macOS
start learning\index.html        # Windows
xdg-open learning/index.html     # Linux
```

That's it for studying. Open the dashboard, click **Continue**, do the lesson, and
**tick each lesson done** on the dashboard — your progress, streak, and notes are saved
automatically in that browser.

### To also run the Playwright tests (optional)

```bash
npm install                # install dependencies (needs Node.js v18+)
npx playwright install     # download the browsers Playwright drives
npx playwright test        # run all tests (headless)
npx playwright test --ui   # interactive UI mode — best for learning
```

> **Progress tracking:** the dashboard saves progress/streak/notes in your **browser's
> localStorage** — so it works fully offline, without Claude. Note this is **per-device**:
> progress ticked on one laptop is not automatically synced to another. On a new laptop
> you start fresh and tick as you go.

## 📚 Learning workspace

Open **[`learning/index.html`](learning/index.html)** — a dashboard with:

- 📊 Progress ring, study streak, and job-ready countdown
- ▶️ "Continue" straight to the next lesson
- 🗺️ All lessons across 4 phases (JavaScript → Playwright → TypeScript → Advanced)
- 🗓️ Day-wise [roadmap](learning/ROADMAP.html) and a JS [cheat sheet](learning/reference/js-syntax.html)
- ✍️ Personal notes (saved in the browser)

Lessons so far:

**Phase 1 — JavaScript** (L1–L10): variables, types, operators, functions, arrays, objects, conditionals, loops, async/await.

**Phase 2 — Playwright** (started): [L11 Install & run tests](learning/lessons/0011-install-run-tests.html).

Open the [dashboard](learning/index.html) for the full list — tick each lesson done as you finish.

## 🧪 Playwright project

| Command | What it does |
|---|---|
| `npx playwright test` | Run all tests (headless) |
| `npx playwright test --ui` | Interactive UI mode — best for learning |
| `npx playwright test --headed` | Run with a visible browser |
| `npx playwright show-report` | Open the HTML report from the last run |
| `npx playwright codegen <url>` | Record clicks/typing and auto-generate test code |

## 🛠️ Tech stack

- Playwright Test (`@playwright/test`) · Node.js · Chromium
- JavaScript today, TypeScript later
