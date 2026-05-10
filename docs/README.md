# DrinkGame Documentation

A browser-based card drinking game for 1–10 players, deployable as a static site on GitHub Pages.

## Contents

| File | Description |
|---|---|
| [architecture.md](./architecture.md) | Overall project structure and component relationships |
| [game-flow.md](./game-flow.md) | Game lifecycle from setup to play, including draw/undo |
| [state-management.md](./state-management.md) | Central state object, transitions, and data model |
| [ui-components.md](./ui-components.md) | HTML structure, screens, and rendering functions |

## Quick Overview

```mermaid
graph TD
    A[Player opens index.html] --> B[Setup Screen]
    B -->|Enter names, click Start| C[Game Screen]
    C -->|Click remainder stack| D[Draw Card]
    D --> C
    C -->|Click discard stack| E[Undo Card]
    E --> C
    C -->|+/- buttons| F[Adjust Points]
    F --> C
```

## Tech Stack

- **HTML/CSS/JS** — no build step, no framework dependencies
- **Static hosting** — deploys directly from the repo root on GitHub Pages
- **63 card images** — PNG assets in `resources/`, split across 6 themed groups
