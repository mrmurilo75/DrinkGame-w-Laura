# Game Flow

## Lifecycle Overview

```mermaid
stateDiagram-v2
    [*] --> Setup: Page load
    Setup --> Validating: Click "Start Game"
    Validating --> Setup: Validation error\n(empty name / no players)
    Validating --> Playing: Valid player list
    Playing --> Playing: Draw card\nUndo card\nAdjust points
    Playing --> [*]: Page refresh / close
```

## Setup Phase

```mermaid
flowchart TD
    LOAD[Page loads] --> RENDER_INPUTS[renderPlayerInputs\nOne blank input shown]
    RENDER_INPUTS --> USER_INPUT{User action}

    USER_INPUT -->|Type name| EDIT[Edit input field]
    EDIT --> USER_INPUT

    USER_INPUT -->|Click Add Player| ADD[addPlayer\nAppend new input\nup to MAX_PLAYERS=10]
    ADD --> RENDER_INPUTS

    USER_INPUT -->|Click Remove ×| REMOVE[removePlayer index\nSplice from list]
    REMOVE --> RENDER_INPUTS

    USER_INPUT -->|Press Enter in last field| FOCUS[Focus next field\nor submit if last]
    FOCUS --> USER_INPUT

    USER_INPUT -->|Click Start Game| VALIDATE{Names valid?}
    VALIDATE -->|Empty or blank| ERROR[Show error message]
    ERROR --> USER_INPUT
    VALIDATE -->|All non-empty| START[startGame names]
```

## startGame Sequence

```mermaid
sequenceDiagram
    participant U as User
    participant JS as game.js
    participant DOM as DOM

    U->>JS: Click "Start Game"
    JS->>JS: Collect & trim player names
    JS->>JS: buildDeck() → 63 paths
    JS->>JS: shuffle(deck) Fisher-Yates
    JS->>JS: Initialise state:\n players, remainder, discard=[], current=null, drawCount=0
    JS->>DOM: Hide #setup-screen
    JS->>DOM: Show #game-screen
    JS->>JS: renderTopBar()
    JS->>JS: renderGame()
    JS->>DOM: Update top bar + card area
```

## Draw Card

```mermaid
flowchart TD
    CLICK[User clicks remainder stack] --> EMPTY{remainder empty?}
    EMPTY -->|Yes| NOOP[No-op — do nothing]
    EMPTY -->|No| OWNER[ownerIndex = drawCount % players.length]
    OWNER --> PUSH_DISCARD[Push current card + ownerIndex\nonto discard array]
    PUSH_DISCARD --> POP[Pop card from end of remainder]
    POP --> SET_CURRENT[state.current = new card + ownerIndex]
    SET_CURRENT --> INC[drawCount++]
    INC --> RENDER[renderGame]
    RENDER --> HIGHLIGHT[Highlight active player in top bar]
```

## Undo Card

```mermaid
flowchart TD
    CLICK[User clicks discard stack] --> EMPTY{current card exists?}
    EMPTY -->|No| NOOP[No-op]
    EMPTY -->|Yes| PUSH_BACK[Push current card back\nonto remainder]
    PUSH_BACK --> DEC[drawCount--]
    DEC --> DISCARD_EMPTY{discard array empty?}
    DISCARD_EMPTY -->|Yes| NULL[state.current = null]
    DISCARD_EMPTY -->|No| POP_DISCARD[Pop last entry from discard\nstate.current = that entry]
    NULL --> RENDER[renderGame]
    POP_DISCARD --> RENDER
```

## Points Adjustment

```mermaid
flowchart LR
    PLUS[Click + on player tile] -->|delta = +1| ADJUST
    MINUS[Click − on player tile] -->|delta = -1| ADJUST
    ADJUST[adjustPoints playerIndex, delta] --> CLAMP[max 0, current + delta]
    CLAMP --> UPDATE[state.players index .points updated]
    UPDATE --> RENDER[renderTopBar]
```

## Round-Robin Card Ownership

Cards are assigned to players in the order they are drawn, cycling through the player list:

```
Draw 1 → Player 0
Draw 2 → Player 1
Draw 3 → Player 2
Draw 4 → Player 0   (cycles back)
…
```

Undo preserves this ordering by decrementing `drawCount` and restoring state from the discard stack.
