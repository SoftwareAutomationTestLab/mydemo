# AI Coding Agent Instructions for MyGame

## Project Overview
MyGame is a **Snake game built with React 18 + TypeScript**, using Vite as the build tool. The architecture is monolithic with a single game component (`Game.tsx`) managing all game logic, state, and rendering.

## Architecture & Key Components

### Core Game Logic ([Game.tsx](../src/Game.tsx))
- **Single component responsibility**: All game mechanics (movement, collision, food generation, scoring) live in the `Game` component
- **State management**: Uses React hooks (`useState`, `useEffect`, `useCallback`) for game state without external state libraries
- **Game loop**: Interval-based at 100ms tick rate, controlled by `isRunning` flag
- **Direction handling**: Uses a `nextDirection` buffer to queue moves before the next game loop tick (prevents issues when user changes direction multiple times per tick)

### State Structure
```typescript
snake: Position[]          // Array of {x, y} positions
food: Position             // Single {x, y} position
direction: Position        // Current direction after last tick
nextDirection: Position    // Queued direction for next tick
gameOver: boolean         // Game state flag
score: number             // Points accumulated (10 per food)
isRunning: boolean        // Pause/play state
```

### Key Game Mechanics
1. **Grid-based movement**: 20x20 grid with wrap-around edges (modulo arithmetic)
2. **Food collision**: Detects when snake head reaches food position, spawns new food
3. **Self-collision**: Checks if new head position overlaps any snake body segment
4. **Food placement**: Uses `generateFood()` callback with optional parameter to check against current or future snake positions

## Critical Developer Workflows

### Development
```bash
npm run dev          # Start Vite dev server on http://localhost:5173
npm run build        # TypeScript compilation + Vite production build
npm run preview      # Preview production build locally
npm run lint         # ESLint with strict TypeScript warnings
```

### Key Build Configuration
- **TypeScript strict mode enabled**: `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- **Vite + React plugin**: Standard React 18 JSX setup with React Fast Refresh
- **No custom path aliases**: Import paths are relative

## Project-Specific Conventions & Patterns

### React Hook Dependencies
- **Game loop effect** ([Game.tsx lines 74-107](../src/Game.tsx#L74-L107)): Depends on `isRunning`, `gameOver`, `food`, `nextDirection`, `generateFood`
  - When modifying game speed or mechanics, update the 100ms interval and effect dependencies carefully
  - The `generateFood` callback uses `useCallback` with `[snake]` dependency to avoid stale closures in the game loop

### Position Interface
- All grid coordinates use `{x: number, y: number}` interface
- Coordinates are 0-indexed in the 20x20 grid
- No separate Point or Vector types—keep it simple

### CSS Grid Rendering
- Grid is rendered as nested divs with CSS Grid layout (lines 131-151 in [Game.tsx](../src/Game.tsx#L131-L151))
- Cell classes: `.head` (bright green with glow), `.body` (light green), `.food` (red radial gradient)
- Grid gap is 1px; cells are 25px each—total visible grid ~525px²

### Game Constants
- `GRID_SIZE = 20` (hardcoded, not parameterized)
- `INITIAL_SNAKE = [{ x: 10, y: 10 }]` (center start)
- `INITIAL_FOOD = { x: 15, y: 15 }` (fixed initial position)
- Game tick: `100ms` interval
- Points per food: `10`

## Integration Points & External Dependencies

### React Dependencies
- `react@^18.3.1`, `react-dom@^18.3.1` — standard setup, no hooks or context libraries
- **Event handling**: Direct `window.addEventListener` for keyboard input in effect cleanup pattern
- **No state management library**: No Redux, Zustand, or Context API needed for this project

### No External Game Libraries
- No Phaser, Babylon.js, or Konva—pure React rendering
- Grid rendering is done with HTML/CSS, not canvas or WebGL

### Keyboard Input System
- Arrow keys change `nextDirection` (queued direction)
- Spacebar toggles `isRunning` (pause/play)
- Input validation prevents 180° turns (e.g., can't go Up if moving Down)

## Common Tasks & Patterns

### Adding a Feature
1. **New game state variable**: Add to Game component state, initialize in `resetGame()`
2. **New game mechanic**: Modify the game loop effect or `generateFood()` logic
3. **UI element**: Add JSX in the return statement; style in `Game.css`

### Debugging Game Logic
- Enable console logs in the game loop to inspect snake position and food spawning
- Check `nextDirection` vs `direction` if movement feels unresponsive
- Verify modulo arithmetic for wrap-around: `(position + GRID_SIZE) % GRID_SIZE`

### Styling Changes
- All game styles in `Game.css` (~208 lines)
- Global styles in `index.css` (color scheme, fonts)
- Use CSS classes (`.head`, `.body`, `.food`, `.control-btn`, etc.) for game elements

## Important Notes
- **No entity/system architecture**: Game logic is intentionally simple—everything in one component
- **Tight React coupling**: Food generation and collision detection happen within state setters to maintain correctness
- **TypeScript strict mode**: All Position types must be explicit; null checks required before accessing optional objects
