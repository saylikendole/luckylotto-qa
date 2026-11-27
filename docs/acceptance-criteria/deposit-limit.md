# Feature: Deposits and the weekly deposit limit

**User story:** As a player, I want a weekly deposit limit that I control, so that I only spend what I planned to.

## Acceptance criteria

1. Every new player starts with a weekly deposit limit of 500 kr.
2. A single deposit must be a whole number of kroner, at least 10 kr and at most 5000 kr.
3. The total deposited in a week cannot go above the weekly limit. A deposit that would go over it is refused, and the message says how much more the player can deposit this week.
4. The wallet shows the balance and how much more the player can deposit this week.
5. The player can change the weekly limit to any whole amount from 10 kr to 10000 kr.
6. Lowering the limit applies immediately.
7. Raising the limit only applies after 24 hours. Until then the old limit stays in force and the pending increase is shown.
8. Setting the limit to its current value is refused.
