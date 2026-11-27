# LuckyLotto QA

[![Web tests](https://github.com/saylikendole/luckylotto-qa/actions/workflows/web-tests.yml/badge.svg)](https://github.com/saylikendole/luckylotto-qa/actions/workflows/web-tests.yml)

Test automation for a **fictional lottery app** that runs on the **web and on mobile** from one Expo (React Native) codebase.

| Level | Tool | Tests |
| --- | --- | --- |
| Unit | Vitest | 41 tests of the business rules (boundaries, decision tables) |
| Web end-to-end | Playwright + TypeScript, Page Object Model | 26 tests × 2 screen sizes (desktop and phone) = 52 runs |
| Mobile end-to-end | Maestro | 6 flows on the Android app |
| AI-assisted test design | Node script + LLM | Drafts test cases from acceptance criteria; a person reviews every one |
| CI | GitHub Actions | Web tests on every push; Android + Maestro started by hand |

> LuckyLotto is invented for this portfolio. No real money, no real company, no backend.

<p>
  <img src="docs/images/lobby.png" width="260" alt="Lobby screen with balance and menu">
  <img src="docs/images/lotto.png" width="260" alt="Lotto screen after buying a ticket">
</p>

## What is being tested

A player logs in, picks 7 numbers from 1–36 and buys a ticket for 10 kr. The interesting part is the **responsible-gaming rules**, because a bug there harms players and breaks gambling rules:

- players **under 18 cannot log in**
- a **weekly deposit limit** (default 500 kr). Lowering it applies at once; **raising it waits 24 hours**
- at most **5 tickets per day**
- a player can **take a 30-day break**, which logs them out and blocks login

Demo accounts (password `Lucky123!` for all): `player@luckylotto.test` (adult, 100 kr), `teen@luckylotto.test` (17), `onbreak@luckylotto.test` (on a break).

See **[TEST_STRATEGY.md](TEST_STRATEGY.md)** for the risks, why each test lives at its level, the test design techniques, and exploratory charters.

## Run it

Requirements: Node.js 20+ (22 recommended) and Git.

```bash
npm install
npx playwright install chromium   # first time only

npm run web              # open the app in your browser (press w if it does not open)
npm run test:unit        # Vitest unit tests
npm run test:e2e         # Playwright, builds the web app first (about 1 minute)
npm run test:e2e:smoke   # only tests tagged @smoke
npm run test:e2e:ui      # Playwright UI mode: watch the tests step by step
npm run test:e2e:report  # open the last HTML report
npm test                 # type check + unit + e2e
```

### Mobile (Android + Maestro)

Needs Android Studio with an emulator, JDK 17, and the [Maestro CLI](https://maestro.mobile.dev).

```bash
npm run android          # builds the app and installs it on the running emulator
npm run test:mobile      # runs every flow in .maestro/flows
maestro test .maestro/flows/03-buy-ticket.yaml   # one flow
```

The same `testID` values are used by Playwright (as `data-testid` on web) and Maestro (as the element id on Android/iOS), so one set of IDs serves both.

### AI-assisted test design

```bash
cp .env.example .env     # add your ANTHROPIC_API_KEY
npm run ai:testcases -- lotto-ticket             # draft into ai-drafts/
npm run ai:testcases -- lotto-ticket --dry-run   # no API call, writes the prompt only
```

The script masks emails, CPR numbers and card numbers before anything is sent. Drafts are never committed as they are. They are checked against the [review checklist](docs/test-cases/REVIEW_CHECKLIST.md). Reviewed cases with traceability to the automated tests are in [docs/test-cases](docs/test-cases/lotto-ticket.md).

## Project structure

```
App.tsx                    app state and navigation
src/logic/                 business rules (pure TypeScript, unit tested)
src/screens/               the 5 screens
src/ui.tsx                 shared buttons, fields and messages (every control has a testID)
tests/unit/                Vitest
tests/e2e/pages/           Page Objects
tests/e2e/specs/           Playwright specs
tests/e2e/fixtures.ts      custom fixtures (page objects, logged-in player)
tests/e2e/data/            test data and expected messages
.maestro/flows/            Maestro flows
.maestro/subflows/         reusable Maestro steps (login)
scripts/                   AI test-case script and data masking
docs/acceptance-criteria/  the requirements the tests trace back to
docs/test-cases/           reviewed test cases + review checklist
.github/workflows/         CI
```

## A defect the tests found

The Playwright test for picking numbers failed on web: the selected state of a number was not passed to the browser, so a screen reader could not tell which numbers were picked. The fix and details are in [TEST_STRATEGY.md](TEST_STRATEGY.md#7-defects-found-while-building-this-project).

## Author

Sayli Kendole – QA / Test Automation Engineer, Copenhagen · [GitHub](https://github.com/saylikendole)
