# Architecture

## File Structure

```
DrinkGame-w-Laura/
├── index.html        UI skeleton — two screens (setup + game)
├── style.css         Dark theme, mobile-first layout
├── game.js           All game logic and DOM manipulation
├── resources/        63 PNG card images (6 themed groups)
│   ├── Prancheta 1-0.png … Prancheta 1-4.png   (5 cards)
│   ├── Prancheta 2-0.png … Prancheta 2-20.png  (21 cards)
│   ├── Prancheta 3-0.png … Prancheta 3-2.png   (3 cards)
│   ├── Prancheta 4-0.png … Prancheta 4-4.png   (5 cards)
│   ├── Prancheta 5-0.png … Prancheta 5-14.png  (15 cards)
│   └── Prancheta 6-0.png … Prancheta 6-13.png  (14 cards)
├── docs/             This documentation
├── README.md         User-facing instructions
└── PLAN.md           Original design notes
```

## Component Diagram

```mermaid
graph TD
    subgraph Browser
        HTML[index.html<br/>DOM skeleton]
        CSS[style.css<br/>Visual layer]
        JS[game.js<br/>Logic + rendering]
        RES[resources/<br/>63 card PNGs]
    end

    HTML -->|styled by| CSS
    HTML -->|manipulated by| JS
    JS -->|loads via src| RES

    subgraph game.js
        CONST[Constants<br/>CARD_GROUPS, MAX_PLAYERS]
        STATE[State object<br/>players, remainder, discard, current, drawCount]
        SETUP[Setup functions<br/>renderPlayerInputs, addPlayer, removePlayer]
        DECK[Deck functions<br/>buildDeck, shuffle]
        GAME[Game actions<br/>startGame, drawCard, undoCard]
        RENDER[Render functions<br/>renderTopBar, renderGame]
        UTIL[Utilities<br/>imgSrc, esc]
    end

    CONST --> STATE
    STATE --> GAME
    STATE --> RENDER
    SETUP --> DECK
    DECK --> GAME
    GAME --> RENDER
    UTIL --> RENDER
    UTIL --> SETUP
```

## Layers of Responsibility

| Layer | File | Responsibility |
|---|---|---|
| Structure | `index.html` | Static DOM shells for both screens; all dynamic content injected by JS |
| Presentation | `style.css` | Colors, layout, animations, responsive breakpoints |
| Logic | `game.js` | State, game rules, DOM rendering, event wiring |
| Assets | `resources/` | Card images referenced by path; no preprocessing required |

## Deployment

Because there is no build step the whole repo root is served directly by GitHub Pages. No bundler, transpiler, or server is needed.

```mermaid
graph LR
    REPO[GitHub repo<br/>main branch] -->|GitHub Pages| CDN[Static CDN]
    CDN -->|HTTP| BROWSER[Player's browser]
```
