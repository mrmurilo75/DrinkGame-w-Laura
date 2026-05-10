# UI Components

## Screen Layout

The app has two full-screen views. Only one is visible at a time; JS toggles `display` to switch between them.

```mermaid
graph TD
    subgraph index.html
        SETUP["#setup-screen\n(visible on load)"]
        GAME["#game-screen\n(hidden on load)"]
    end

    SETUP -->|startGame| GAME
```

## Setup Screen Structure

```mermaid
graph TD
    SETUP[#setup-screen]
    SETUP --> H1[h1 'DrinkGame']
    SETUP --> INPUTS[#player-inputs\ndynamic list of name rows]
    SETUP --> ADD[button 'Add Player'\naddPlayer]
    SETUP --> START[button 'Start Game'\nstartGame]
    SETUP --> ERR[#error-msg\nhidden until validation fails]

    INPUTS --> ROW["player-row div × N\n(renderPlayerInputs)"]
    ROW --> INPUT[input type=text\nplayer name]
    ROW --> REMOVE[button '×'\nremovePlayer index]
```

## Game Screen Structure

```mermaid
graph TD
    GAME[#game-screen]
    GAME --> TOP[#top-bar\nrenderTopBar]
    GAME --> CARD[#current-card\nrenderGame]
    GAME --> BOT[#bottom-bar\nrenderGame]

    TOP --> SLOT["player-slot div × N"]
    SLOT --> NAME[span player name]
    SLOT --> PTS[span points]
    SLOT --> MINUS[button '−'\nadjustPoints delta=-1]
    SLOT --> PLUS[button '+'\nadjustPoints delta=+1]

    BOT --> DISCARD[#discard-stack\nundoCard on click]
    BOT --> REMAIN[#remainder-stack\ndrawCard on click]
    DISCARD --> DTOP[img top of discard\nor empty placeholder]
    REMAIN --> RIMG[img card back\nor empty placeholder]
    REMAIN --> RCOUNT[span card count]
```

## Render Functions

### `renderTopBar()`

Rebuilds the entire `#top-bar` innerHTML on every call. Each player gets a tile; the tile for the current active player (`drawCount % players.length`) receives the `active` CSS class, which renders it in gold.

```mermaid
sequenceDiagram
    participant JS as game.js
    participant DOM as #top-bar

    JS->>JS: Compute activeIndex = drawCount % players.length
    loop For each player
        JS->>DOM: Append player-slot div\nwith name, points, +/- buttons
        JS->>DOM: Add class "active" if index === activeIndex
    end
```

### `renderGame()`

Updates three regions based on current state:

```mermaid
flowchart LR
    STATE[state] --> C{current\ncard?}
    C -->|Yes| IMG[#current-card img\nset src to card path]
    C -->|No| EMPTY[#current-card show placeholder]

    STATE --> D{discard\nnon-empty?}
    D -->|Yes| DIMG[#discard-stack img\nset src to top of discard]
    D -->|No| DEMPTY[#discard-stack dim / disabled]

    STATE --> R{remainder\nnon-empty?}
    R -->|Yes| RIMG[#remainder-stack\nshow card count]
    R -->|No| REMPTY[#remainder-stack dim / disabled]
```

## CSS Highlights

| Selector / Rule | Effect |
|---|---|
| `body` | `background: #12121e`, full-height `100dvh` flex column |
| `.player-slot.active` | `border-color: #f5c518`, name text in gold — marks whose card it is |
| `#current-card img` | Entrance animation: scale from 0.92 + fade-in over 200 ms |
| `.stack:hover` | `translateY(-4px)` lift for tactile feel |
| `.stack.empty` | Reduced opacity, `cursor: default` |
| `+` / `−` buttons | 28 × 28 px touch target; yellow on dark, rounded |
