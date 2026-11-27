# Feature: Age check and taking a break (self-exclusion)

**User story:** As the operator, I must stop under-18s from playing and let players take a break, so that we play responsibly and follow gambling rules.

## Acceptance criteria

1. A player under 18 cannot log in: "You must be 18 or older to play." The player turns 18 on their 18th birthday.
2. A wrong password and an unknown email show the same message: "Email or password is incorrect." The message must not reveal whether the account exists, is under 18 or is on a break.
3. A player can take a 30-day break from the Responsible gaming page. They must confirm first, and can cancel.
4. Taking a break logs the player out at once and shows the date the break ends.
5. A player on a break cannot log in until the break has ended. The message shows the end date.
