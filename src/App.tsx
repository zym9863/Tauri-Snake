import { useState, useEffect, useCallback } from "react";
import "./App.css";

interface Position {
  x: number;
  y: number;
}

enum Direction {
  UP = "UP",
  DOWN = "DOWN",
  LEFT = "LEFT",
  RIGHT = "RIGHT",
}

const GRID_SIZE = 20;
const CANVAS_SIZE = 400;

function App() {
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(Direction.RIGHT);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const generateFood = useCallback((): Position => {
    const x = Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE));
    const y = Math.floor(Math.random() * (CANVAS_SIZE / GRID_SIZE));
    return { x, y };
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood());
    setDirection(Direction.RIGHT);
    setGameOver(false);
    setScore(0);
    setGameStarted(false);
  };

  const startGame = () => {
    setGameStarted(true);
  };

  const moveSnake = useCallback(() => {
    if (!gameStarted || gameOver) return;

    setSnake((prevSnake) => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };

      switch (direction) {
        case Direction.UP:
          head.y -= 1;
          break;
        case Direction.DOWN:
          head.y += 1;
          break;
        case Direction.LEFT:
          head.x -= 1;
          break;
        case Direction.RIGHT:
          head.x += 1;
          break;
      }

      // 检查边界碰撞
      if (
        head.x < 0 ||
        head.x >= CANVAS_SIZE / GRID_SIZE ||
        head.y < 0 ||
        head.y >= CANVAS_SIZE / GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // 检查自身碰撞
      if (newSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return prevSnake;
      }

      newSnake.unshift(head);

      // 检查是否吃到食物
      if (head.x === food.x && head.y === food.y) {
        setScore((prev) => prev + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, gameStarted, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!gameStarted) return;

      switch (e.key) {
        case "ArrowUp":
          if (direction !== Direction.DOWN) setDirection(Direction.UP);
          break;
        case "ArrowDown":
          if (direction !== Direction.UP) setDirection(Direction.DOWN);
          break;
        case "ArrowLeft":
          if (direction !== Direction.RIGHT) setDirection(Direction.LEFT);
          break;
        case "ArrowRight":
          if (direction !== Direction.LEFT) setDirection(Direction.RIGHT);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [direction, gameStarted]);

  useEffect(() => {
    const gameInterval = setInterval(moveSnake, 150);
    return () => clearInterval(gameInterval);
  }, [moveSnake]);

  const renderGame = () => {
    const cells = [];
    
    for (let y = 0; y < CANVAS_SIZE / GRID_SIZE; y++) {
      for (let x = 0; x < CANVAS_SIZE / GRID_SIZE; x++) {
        let cellType = "empty";
        
        if (snake.some((segment) => segment.x === x && segment.y === y)) {
          cellType = "snake";
        } else if (food.x === x && food.y === y) {
          cellType = "food";
        }
        
        cells.push(
          <div
            key={`${x}-${y}`}
            className={`cell ${cellType}`}
            style={{
              left: x * GRID_SIZE,
              top: y * GRID_SIZE,
            }}
          />
        );
      }
    }
    
    return cells;
  };

  return (
    <main className="container">
      <h1>🐍 贪吃蛇游戏</h1>
      
      <div className="game-info">
        <div className="score">得分: {score}</div>
        {gameOver && <div className="game-over">游戏结束!</div>}
      </div>

      <div className="game-board">
        {renderGame()}
      </div>

      <div className="controls">
        {!gameStarted && !gameOver && (
          <button onClick={startGame} className="start-btn">
            开始游戏
          </button>
        )}
        
        {gameOver && (
          <button onClick={resetGame} className="restart-btn">
            重新开始
          </button>
        )}
      </div>

      <div className="instructions">
        <p>使用方向键控制蛇的移动</p>
        <p>🔼 ⬇️ ⬅️ ➡️</p>
      </div>
    </main>
  );
}

export default App;
