# MyGame - Snake Game

A fun and interactive Snake game built with **React** and **TypeScript**, featuring smooth gameplay, score tracking, and responsive design.

## Features

🐍 **Classic Snake Gameplay** - Navigate the snake to eat food and grow longer
🎮 **Smooth Controls** - Arrow keys for movement, spacebar to pause/play
🎯 **Score System** - Earn points for each food eaten
📱 **Responsive Design** - Plays great on desktop and mobile devices
🎨 **Modern UI** - Beautiful gradient background with smooth animations
⏸️ **Pause Feature** - Pause and resume the game at any time

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd MyGame
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Game

Start the development server:

```bash
npm run dev
```

The game will open in your browser at `http://localhost:5173`

### Building for Production

Create an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## How to Play

- **Move the snake**: Use the Arrow Keys (↑ ↓ ← →)
- **Pause/Resume**: Press the Spacebar or click the Pause button
- **Reset game**: Click the Reset button to start over

## Gameplay Rules

- Guide the snake to eat the red food (🍎)
- Each food eaten adds **10 points** to your score
- The snake grows longer with each food consumed
- Game ends if the snake collides with itself
- The game wraps around the edges (snake comes back on the other side)

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and development server
- **CSS 3** - Styling with animations and gradients

## Project Structure

```
MyGame/
├── src/
│   ├── Game.tsx          # Main game component with logic
│   ├── Game.css          # Game styling
│   ├── App.tsx           # App wrapper component
│   ├── main.tsx          # React entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── index.html            # HTML template
├── package.json          # Project dependencies
├── vite.config.ts        # Vite configuration
└── tsconfig.json         # TypeScript configuration
```

## Future Enhancements

- 🥇 Leaderboard to track high scores
- 🎮 Multiple difficulty levels
- 🎨 Theme selector (dark/light mode)
- 🔊 Sound effects and background music
- 🎯 Power-ups and special food items
- 🏆 Achievements system

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to fork this repository and submit pull requests.

## Troubleshooting

**Game not running?**
- Make sure Node.js is installed: `node --version`
- Try clearing node_modules and reinstalling: `rm -rf node_modules && npm install`

**Port already in use?**
- The default port is 5173. If it's in use, Vite will automatically use the next available port.

Enjoy playing! 🎮
