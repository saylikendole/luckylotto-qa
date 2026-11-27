# Test strategy – LuckyLotto

LuckyLotto is a fictional lottery app (web, Android, iOS from one Expo codebase). This strategy decides **what to test, at which level, and in what order**, based on risk.

## 1. Risks, highest first

| # | Risk | Why it matters | Main safeguards |
| --- | --- | --- | --- |
| R1 | An under-18 can play | Legal and licence risk; harms a minor | Unit (age boundary on the birthday), web e2e, Maestro |
| R2 | A player on a break can log in | Breaks the self-exclusion promise; legal risk | Unit, web e2e, Maestro |
| R3 | Deposits go above the weekly limit | Responsible-gaming rule broken | Unit (boundaries), web e2e, Maestro |
| R4 | A limit increase applies at once | Removes the cooling-off period | Unit (decision table), web e2e |
| R5 | Money taken without a valid ticket, or a ticket without payment | Direct financial error, trust | Unit, web e2e (balance checked after every buy) |
| R6 | Login messages reveal whether an account exists | Privacy and account-guessing | Unit, web e2e |
| R7 | App unusable on small screens or with a screen reader | Lost players, accessibility | Mobile-viewport Playwright project, exploratory |

## 2. Test levels (the pyramid)

| Level | Tool | What it covers | Runs |
| --- | --- | --- | --- |
| Unit | Vitest | Business rules in `src/logic` and the AI masking helper: boundaries, decision tables, edge cases | Every push, < 1 s |
| Web end-to-end | Playwright + TypeScript, Page Object Model | User journeys in a real browser, on a desktop and a phone-sized screen | Every push and pull request |
| Mobile end-to-end | Maestro | The key journeys on the real Android app | Manually started CI job, or locally on an emulator |
| Exploratory | Charters below | Usability, layout, things no script thought of | Before each release |

**Why this split:** rules change often and are cheap to check at unit level, so most cases live there. End-to-end tests prove that the pieces work together, so they cover the journeys and the highest risks, not every combination. Mobile flows are slower and need an emulator, so they cover the smoke path and responsible-gaming rules only.

## 3. Test design techniques used

- **Boundary value analysis:** age 17/18 on the birthday; 6/7/8 numbers; 0/1 and 36/37; 9/10 kr; 500/501 kr; 5th/6th ticket.
- **Equivalence partitioning:** valid and invalid deposits (numbers, text, empty, decimals).
- **Decision table:** changing the weekly limit (lower / same / higher / out of range).
- **State transition:** a number goes unpicked → picked → unpicked; a player goes logged in → on a break → blocked.
- **Error guessing:** duplicate numbers, the same limit again, both the balance and the daily limit failing at once.

## 4. Test data

Demo accounts are created by `src/logic/users.ts`. Birth dates are worked out from today's date, so the 17-year-old stays 17 and the tests never "age out". All state is in memory: reloading the app resets it, so tests are independent and can run in parallel.

| Account | Purpose |
| --- | --- |
| player@luckylotto.test | Adult, 100 kr – the happy path |
| teen@luckylotto.test | 17 years old – age check |
| onbreak@luckylotto.test | Break ends in 10 days – self-exclusion |

Password for all: `Lucky123!` (fake, only for this demo app).

## 5. Exploratory charters

1. **Small phone:** explore the Lotto screen on a 360 px wide screen to find layout and tap-target problems.
2. **Screen reader:** explore login and ticket buying with VoiceOver/TalkBack to check every control is announced with its state.
3. **Fast tapping:** explore double taps on Buy and Deposit to look for double charges.
4. **Odd input:** explore deposit and limit fields with spaces, leading zeros, very long numbers and pasted text.

## 6. Entry and exit criteria

- **Start testing a change when:** it builds, and its acceptance criteria are written down.
- **Ready to release when:** all unit and web tests pass on CI; the Maestro smoke flows pass on Android; no open High-priority defect on R1–R5; exploratory charters done for changed screens.

## 7. Defects found while building this project

| Found by | Defect | Fix |
| --- | --- | --- |
| Playwright `lotto.spec.ts` | On web, a picked number was not announced as selected. The `accessibilityState` prop (first `selected`, then `checked`) was not passed to the browser by react-native-web, so screen readers could not tell which numbers were picked. | Numbers use `role="checkbox"` with `aria-checked`, which react-native-web passes to the browser (React Native maps the same props to Android and iOS accessibility). The test now checks `toBeChecked()`. |

## 8. AI in testing

`npm run ai:testcases -- <feature>` drafts test cases from the acceptance criteria. Personal data is masked first. Drafts land in `ai-drafts/` (not committed). A person reviews each one against [the review checklist](docs/test-cases/REVIEW_CHECKLIST.md) before it moves into `docs/test-cases/`. The AI suggests; the tester decides.
