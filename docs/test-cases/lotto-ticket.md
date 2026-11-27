# Lotto ticket – test cases and traceability

Source: [acceptance criteria](../acceptance-criteria/lotto-ticket.md). Each case shows which automated test covers it.

| ID | AC | Title | Technique | Priority | Covered by |
| --- | --- | --- | --- | --- | --- |
| LOTTO-TC-01 | 1, 6, 9 | Buy a ticket with 7 valid numbers: 10 kr taken, ticket ID LL-0001 shown | Equivalence partitioning (valid) | High | `lotto.spec.ts` "buying a ticket…", Maestro `03-buy-ticket` |
| LOTTO-TC-02 | 1 | 6 numbers refused (one below the count) | Boundary value analysis | High | `rules.test.ts` "rejects 6 numbers", `lotto.spec.ts` "only 6 numbers" |
| LOTTO-TC-03 | 1, 4 | 8th number refused in the UI; number 8 stays unselected | Boundary value analysis | High | `lotto.spec.ts` "an 8th number", Maestro `04-eighth-number-refused` |
| LOTTO-TC-04 | 1 | 0 and 37 refused; 1 and 36 accepted | Boundary value analysis | Medium | `rules.test.ts` "ticket numbers" |
| LOTTO-TC-05 | 2 | Duplicate number refused | Error guessing | Medium | `rules.test.ts` "a duplicate number" |
| LOTTO-TC-06 | 3 | Tapping a picked number removes it; selected state is announced to assistive technology | State transition | Medium | `lotto.spec.ts` "marked as selected…" |
| LOTTO-TC-07 | 7 | 10 kr is enough, 9 kr is not | Boundary value analysis | High | `rules.test.ts` "buying a ticket" |
| LOTTO-TC-08 | 8 | 5th ticket allowed, 6th refused, no money taken | Boundary value analysis | High | `rules.test.ts`, `lotto.spec.ts` "the 6th ticket of the day" |
| LOTTO-TC-09 | 8, 7 | Daily limit is checked before the balance (correct message when both fail) | Decision table | Low | `rules.test.ts` "checks the daily limit before the balance" |
| LOTTO-TC-10 | 10 | Quick pick gives 7 unique sorted numbers (200 runs) and is repeatable with a fixed random source | Equivalence partitioning | Medium | `rules.test.ts` "quick pick", `lotto.spec.ts` "quick pick" |
| LOTTO-TC-11 | 10 | Clear removes all numbers | Equivalence partitioning | Low | `lotto.spec.ts` "clear removes…" |
| LOTTO-TC-12 | – | Number grid usable on a small phone: no overlap, all 36 tappable, buttons reachable by scrolling | Exploratory | Medium | Manual, see the charters in TEST_STRATEGY.md |
