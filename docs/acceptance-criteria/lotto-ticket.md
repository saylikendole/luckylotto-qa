# Feature: Buy a Lotto ticket

**User story:** As a logged-in adult player, I want to pick my numbers and buy a Lotto ticket, so that I can take part in the draw.

## Acceptance criteria

1. A ticket has exactly 7 numbers, each between 1 and 36.
2. A number can only be picked once on the same ticket.
3. Tapping a picked number again removes it.
4. When 7 numbers are picked, picking an 8th is refused with the message "You have already picked 7 numbers. Remove one first."
5. "Buy ticket" with fewer than 7 numbers is refused with "Pick exactly 7 numbers."
6. One ticket costs 10 kr. The price is taken from the wallet balance when the ticket is bought.
7. A player with less than 10 kr cannot buy a ticket: "Not enough money in your wallet. Please deposit first."
8. A player can buy at most 5 tickets per day. The 6th is refused: "You can buy at most 5 tickets per day." No money is taken.
9. After buying, the player sees a ticket ID (format LL-0001, counting up) and their numbers.
10. "Quick pick" picks 7 different random numbers. "Clear" removes all picked numbers.
