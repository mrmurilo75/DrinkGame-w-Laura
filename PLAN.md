# DrinkGame — Implementation Plan

## What exists
- 63 card images in `resources/` named `Prancheta X-Y.png`, grouped into 6 sets (sizes: 5, 21, 3, 5, 15, 14)
- No code yet — pure static files needed (HTML + CSS + JS for GitHub Pages)

---

## Screen 1 — Player Setup
- Text inputs for up to 4 player names (minimum 1)
- A "Start Game" button
- Validates at least one name is entered before proceeding

## Screen 2 — Game View

**Top bar:** Player name + points for each player. The player who "owns" the currently displayed card is highlighted.

**Center:** The current card (full image display).

**Bottom row:**
- Left: Discard pile (clickable to undo)
- Right: Remainder pile (clickable to draw next card)

## Game Logic
- On load: shuffle all 63 cards into the remainder pile
- **Draw** (click remainder): move center card → discard, pull next card → center, assign/highlight owning player
- **Undo** (click discard): move center card → back on top of remainder, pop top of discard → center, restore previous player highlight
- Player ownership: cards are assigned round-robin by draw order (1st draw → player 1, 2nd → player 2, etc.)

## File Structure
```
index.html
style.css
game.js
resources/   ← existing card images
```

## Deployment
- GitHub Pages serves `index.html` from `main` branch root — no build step needed

---

## Open Questions

1. **Points scoring** — the README mentions a points counter but not how points are earned. How should points be assigned? (e.g., per card drawn? manually incremented? based on card group/type?)
2. **Card back** — should the remainder pile show a card-back image, or a generic placeholder?
3. **Shuffling** — should the deck be shuffled, or played in a fixed order?
4. **End state** — what happens when the remainder pile is empty?
