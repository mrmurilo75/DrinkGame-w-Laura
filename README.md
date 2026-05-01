# DrinkGame

I you to build a WebApp (static) cards game (from png images).

1. **Initial Setup**: The initial screen setup allows to input the name of the players (max. 4).
2. **Game Setup**: 
    - **Top bar**: shows player names and respective points counter. An indicator highlights the player that own the current card in display (if any -- show the first player otherwise).
    - At the **center**, the last retrieved card is displayed.
    - At the **bottom**, are 2 stacks: (1) discard, at the left, and (2) remainder, at the right.
3. **Play**:
    1. When a card is taken from the remainders (by clicking on the *remainders stack*), it is placed into the center and the player that owns that card is highlighted.
    2. The card that was previously in display goes into the *discards stack*.
    3. The user can click on the *discards stack* to undo 1 round: the card in display goes back to the remainder, the previous player is highlighted, and the card that was last added to the *discards pile* is put into display.

## Deployment Strategy

Consider that the project should be deployed to github pages