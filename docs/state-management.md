# State Management

## Central State Object

All mutable runtime data lives in a single `state` object in `game.js`. There is no persistence — refreshing the page resets everything.

```mermaid
classDiagram
    class State {
        players: Player[]
        remainder: string[]
        discard: DiscardEntry[]
        current: DiscardEntry | null
        drawCount: number
    }

    class Player {
        name: string
        points: number
    }

    class DiscardEntry {
        card: string
        playerIndex: number
    }

    State "1" *-- "1..*" Player
    State "1" *-- "0..*" DiscardEntry : discard
    State "1" o-- "0..1" DiscardEntry : current
```

### Field Reference

| Field | Type | Description |
|---|---|---|
| `players` | `Player[]` | Ordered list of players; index is stable for the game session |
| `remainder` | `string[]` | Image paths for undrawn cards; cards are drawn from the **end** (pop) |
| `discard` | `DiscardEntry[]` | History of drawn cards; last element is the most recently discarded |
| `current` | `DiscardEntry \| null` | The card currently displayed; `null` before first draw |
| `drawCount` | `number` | Total draws so far; used to derive active player via modulo |

## Deck Data Model

```mermaid
graph LR
    GROUPS["CARD_GROUPS\n[[1,5],[2,21],[3,3],[4,5],[5,15],[6,14]]"]
    BUILD[buildDeck]
    PATHS["63 image paths\n'resources/Prancheta G-N.png'"]
    SHUFFLE[shuffle Fisher-Yates]
    REMAINDER[state.remainder]

    GROUPS --> BUILD --> PATHS --> SHUFFLE --> REMAINDER
```

`buildDeck` expands each `[groupId, count]` pair into individual paths:

```
[1, 5] → "resources/Prancheta 1-0.png" … "resources/Prancheta 1-4.png"
[2,21] → "resources/Prancheta 2-0.png" … "resources/Prancheta 2-20.png"
…
```

## State Transitions

```mermaid
stateDiagram-v2
    [*] --> Initial: startGame()
    note right of Initial
        players populated
        remainder = shuffled 63 cards
        discard = []
        current = null
        drawCount = 0
    end note

    Initial --> CardShowing: drawCard()
    note right of CardShowing
        current = { card, playerIndex }
        remainder shrank by 1
        drawCount++
    end note

    CardShowing --> CardShowing: drawCard()
    note right of CardShowing
        previous current → discard
        new card becomes current
    end note

    CardShowing --> PreviousCard: undoCard()
    note right of PreviousCard
        current card pushed back to remainder
        last discard entry restored to current
        drawCount--
    end note

    PreviousCard --> Initial: undoCard() until discard empty
    PreviousCard --> PreviousCard: undoCard()
    PreviousCard --> CardShowing: drawCard()
```

## Undo Stack Invariant

`discard` acts as an append-only history with one entry per successfully drawn card (excluding the card currently shown). Undo is always fully reversible because:

1. `current` is pushed to `remainder` (restoring deck order at the tail)
2. The last `discard` entry becomes the new `current`
3. `drawCount` is decremented to keep ownership in sync

This means undo can be called repeatedly back to the very first draw.
