# Reviewing AI-drafted test cases

AI drafts save time on the first version. They are never used as they come. Before a draft moves into this folder, check:

- [ ] **Every expected result matches the acceptance criteria word for word** (messages, amounts, limits). Drafts often invent messages or round numbers.
- [ ] **No invented rules.** Delete any case that tests behaviour the criteria do not describe, or move it to "Questions for the team".
- [ ] **Boundaries are on both sides** (for example 9 / 10 kr and 500 / 501 kr), not only the valid side.
- [ ] **Duplicates removed.** Two cases that would catch the same bug become one.
- [ ] **Priority follows risk.** Age checks, breaks and limits are High: a bug there harms players and breaks gambling rules.
- [ ] **"Automate at" is the lowest sensible level.** Rules go to unit tests; user journeys to e2e; look and feel to exploratory testing.
- [ ] **No personal data** in the criteria or the output (the script masks emails, CPR and card numbers, but check anyway).
- [ ] **Traceability.** Each kept case points to the automated test that covers it, or says "manual".
