# learning-playwright 🎭

My journey learning **Playwright** end-to-end test automation with **JavaScript**
(migrating to TypeScript later) — going from manual/automation tester to an employable
Playwright + JS/TS automation engineer.

Lessons are taught step-by-step in **Tanglish** (Tamil + English) with beautiful,
interactive HTML lessons.

## 📚 Learning workspace

Open **[`learning/index.html`](learning/index.html)** — a dashboard with:

- 📊 Progress ring, study streak, and job-ready countdown
- ▶️ "Continue" straight to the next lesson
- 🗺️ All lessons across 4 phases (JavaScript → Playwright → TypeScript → Advanced)
- 🗓️ Day-wise [roadmap](learning/ROADMAP.html) and a JS [cheat sheet](learning/reference/js-syntax.html)
- ✍️ Personal notes (saved in the browser)

Lessons so far:

1. [Variables — `const` / `let`](learning/lessons/0001-variables-const-let.html) ✅
2. [Values & types — string, number, boolean](learning/lessons/0002-values-and-types.html)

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
