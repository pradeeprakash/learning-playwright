# CLAUDE.md

This file guides Claude Code (claude.ai/code) when working in this repository.

## What this project is

A learning project for mastering **Playwright** end-to-end test automation with
**JavaScript** (migrating to TypeScript later). The owner is a manual/automation
tester upskilling to Playwright + JS/TS in order to change jobs. They are **new to
Playwright and to JavaScript**, so **teach step by step**: show the code, then
explain each line in plain terms. Favor clear explanations over terse answers, and
relate ideas back to their existing automation-testing experience where it helps.

## Tech stack

- **Test runner:** Playwright Test (`@playwright/test` v1.61)
- **Language:** JavaScript. Test files use ES module `import` syntax even though
  `package.json` is `type: commonjs` — Playwright transpiles test files internally,
  so `import` works inside them. (Migrate to TypeScript later.)
- **Runtime:** Node.js v24
- **Browser:** Chromium only for now. Firefox/WebKit are commented out in
  `playwright.config.js` and can be enabled later for cross-browser testing.

## Commands

| Command | What it does |
|---|---|
| `npx playwright test` | Run all tests (headless, no visible browser) |
| `npx playwright test --ui` | Interactive UI mode — best for learning & debugging |
| `npx playwright test --headed` | Run with a visible browser window |
| `npx playwright test example` | Run only files matching "example" |
| `npx playwright test --debug` | Step through tests with the Playwright Inspector |
| `npx playwright show-report` | Open the HTML report from the last run |
| `npx playwright codegen <url>` | Record clicks/typing and auto-generate test code |

## Project structure

- `tests/` — test files named `*.spec.js`. Currently `example.spec.js`.
- `playwright.config.js` — central config: browsers, base URL, reporter, retries, parallelism.
- `package.json` — dependencies and (optional) npm script shortcuts.
- `.gitignore` — ignores `node_modules/`, `test-results/`, `playwright-report/`.
- `playwright-report/` & `test-results/` — generated output; safe to delete (git-ignored).
- `learning/` — the `/teach` workspace: visual HTML lessons, `MISSION.md`, glossary, and progress records. Review past lessons here; start with `learning/MISSION.md`.

## Conventions

- Test files end in `.spec.js` and live under `tests/`.
- Prefer **user-facing locators** (`getByRole`, `getByText`, `getByLabel`) over
  CSS/XPath — the Playwright-recommended, resilient style.
- Playwright actions and web assertions are **asynchronous**: `await` every
  `page.*` call and every `expect(...)` web assertion. Playwright also
  **auto-waits** for elements, so explicit sleeps are rarely needed.
- Keep `test.only` out of committed code (`forbidOnly` fails CI if present).
