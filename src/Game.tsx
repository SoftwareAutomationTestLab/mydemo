import React, { useState, useEffect, useCallback } from 'react';
import './Game.css';

interface Position {
  x: number;
  y: number;
}

export const Game: React.FC = () => {
  const GRID_SIZE = 25;
  const INITIAL_SNAKE: Position[] = [{ x: 12, y: 12 }];
  const INITIAL_FOOD: Position = { x: 17, y: 17 };

  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>(INITIAL_FOOD);
  const [direction, setDirection] = useState<Position>({ x: 1, y: 0 });
  const [nextDirection, setNextDirection] = useState<Position>({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
          e.preventDefault();
          break;
        case 'ArrowDown':
          if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
          e.preventDefault();
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
          e.preventDefault();
          break;
        case 'ArrowRight':
          if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
          e.preventDefault();
          break;
        case ' ':
          setIsRunning(!isRunning);
          e.preventDefault();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction, isRunning]);

   // Generate random food position
  const generateFood = useCallback((occupiedSnake?: Position[]): Position => {
    // ensure variable is initialized to satisfy TS strict checks
    let newFood: Position = { x: 0, y: 0 };
    let isValid = false;
    const snakeToCheck = occupiedSnake ?? snake;

    while (!isValid) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      isValid = !snakeToCheck.some((segment: Position) => segment.x === newFood.x && segment.y === newFood.y);
    }

    return newFood;
  }, [snake]);

  // Game loop
  useEffect(() => {
    if (!isRunning || gameOver) return;

    const gameLoop = setInterval(() => {
      // update direction first (avoid calling setState inside setState updater)
      setDirection(nextDirection);

      setSnake((prevSnake) => {
        // Calculate new head position
        const newHead: Position = {
          x: (prevSnake[0].x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
          y: (prevSnake[0].y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
        };

        // Check self collision
        if (prevSnake.some((segment: Position) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          setIsRunning(false);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((prev) => prev + 5);
          // ensure new food doesn't appear on the newly grown snake
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 150);

    return () => clearInterval(gameLoop);
  }, [isRunning, gameOver, food, nextDirection, generateFood]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(INITIAL_FOOD);
    setDirection({ x: 1, y: 0 });
    setNextDirection({ x: 1, y: 0 });
    setGameOver(false);
    setScore(0);
    setIsRunning(false);
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>🐍 Snake Game</h1>
        <div className="score">Score: {score}</div>
      </div>

      <div className="game-grid">
        {Array.from({ length: GRID_SIZE }).map((_, y) => {
          return (
            <div key={`row-${y}`} className="grid-row">
              {Array.from({ length: GRID_SIZE }).map((_, x) => {
                const isSnake = snake.some((segment: Position) => segment.x === x && segment.y === y);
                const isFood = food.x === x && food.y === y;
                const head = snake[0] ?? { x: -1, y: -1 };
                const isHead = head.x === x && head.y === y;

                return (
                  <div
                    key={`${x}-${y}`}
                    className={`grid-cell ${isHead ? 'head' : isSnake ? 'body' : ''} ${
                      isFood ? 'food' : ''
                    }`}
                  />
                );
              })}
            </div>
          );
        })}
      </div>

      <div className="game-controls">
        <button onClick={() => setIsRunning(!isRunning)} className="control-btn">
          {isRunning ? '⏸ Pause' : '▶ Play'}
        </button>
        <button onClick={resetGame} className="control-btn reset-btn">
          🔄 Reset
        </button>
      </div>

      {gameOver && (
        <div className="game-over-modal">
          <div className="modal-content">
            <h2>Game Over!</h2>
            <p>Final Score: {score}</p>
            <button onClick={resetGame} className="modal-btn">
              Play Again
            </button>
          </div>
        </div>
      )}

      <div className="instructions">
        <h3>Controls</h3>
        <ul>
          <li>Use <strong>Arrow Keys</strong> to move</li>
          <li>Press <strong>Space</strong> to play/pause</li>
          <li>Eat the <span className="food-indicator">🍎</span> to grow</li>
          <li>Don't hit yourself!</li>
        </ul>
      </div>
    </div>
  );
};
