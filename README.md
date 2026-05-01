# DrinkGame

A static WebApp card game built from PNG images, deployable to GitHub Pages.

## How to Play

1. **Setup**: Enter 1–4 player names and tap **Start Game**.
2. **Draw**: Tap the **Remainder** stack (right) to flip the top card into the center. The player who owns that card is highlighted in the top bar.
3. **Undo**: Tap the **Discard** stack (left) to undo the last draw — the current card returns to the top of the remainder and the previous card is restored.
4. **Points**: Use the **−** and **+** buttons next to each player's name to track their score.

Cards are assigned to players in round-robin order (1st draw → Player 1, 2nd → Player 2, …).

## Project Structure

```
index.html      — setup screen and game screen
style.css       — dark theme, mobile-friendly layout
game.js         — game logic (shuffle, draw, undo, points)
resources/      — 63 card images (Prancheta X-Y.png)
```

## Deployment

The app is fully static. To deploy to GitHub Pages:

1. Push to the `main` branch.
2. In the repository settings, enable GitHub Pages with source set to the root of `main`.
3. The game will be live at `https://<username>.github.io/<repo>/`.
