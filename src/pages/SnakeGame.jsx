import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import bgMusicFile from "../sounds/bgMusic.mp3"; // Add your background music file here
import eatSoundFile from "../sounds/eatSound.mp3";
import gameOverSoundFile from "../sounds/gameOverSound.mp3";
import moveSoundFile from "../sounds/moveSound.mp3";

const SnakeGame = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [snake, setSnake] = useState([[10, 10]]);
  const [food, setFood] = useState([15, 15]);
  const [direction, setDirection] = useState("RIGHT");
  const [speed, setSpeed] = useState(200);
  const [gameOver, setGameOver] = useState(false);
  const [playGameOverSoundTwice, setPlayGameOverSoundTwice] = useState(false);

  const [canvasSize, setCanvasSize] = useState(400);
  const gridSize = 20;

  const isMobileDevice = window.innerWidth <= 768;

  // Preload Sounds
  const eatSound = useRef(new Audio(eatSoundFile));
  const gameOverSound = useRef(new Audio(gameOverSoundFile));
  const moveSound = useRef(new Audio(moveSoundFile));
  const bgMusic = useRef(new Audio(bgMusicFile)); // Background music

  useEffect(() => {
    eatSound.current.load();
    gameOverSound.current.load();
    moveSound.current.load();
    bgMusic.current.load();
  }, []);

  useEffect(() => {
    const newSize = isMobileDevice
      ? Math.min(window.innerWidth, window.innerHeight * 0.6)
      : 400;
    setCanvasSize(newSize);
  }, [isMobileDevice]);

  const changeDirection = (e) => {
    const key = e.key;
    if (key === "ArrowUp" && direction !== "DOWN") {
      setDirection("UP");
      moveSound.current.play();
    }
    if (key === "ArrowDown" && direction !== "UP") {
      setDirection("DOWN");
      moveSound.current.play();
    }
    if (key === "ArrowLeft" && direction !== "RIGHT") {
      setDirection("LEFT");
      moveSound.current.play();
    }
    if (key === "ArrowRight" && direction !== "LEFT") {
      setDirection("RIGHT");
      moveSound.current.play();
    }
  };

  const moveSnake = () => {
    const newSnake = [...snake];
    const head = newSnake[newSnake.length - 1];

    let newHead;
    if (direction === "UP") newHead = [head[0], head[1] - 1];
    if (direction === "DOWN") newHead = [head[0], head[1] + 1];
    if (direction === "LEFT") newHead = [head[0] - 1, head[1]];
    if (direction === "RIGHT") newHead = [head[0] + 1, head[1]];

    if (
      newHead[0] < 0 ||
      newHead[1] < 0 ||
      newHead[0] >= gridSize ||
      newHead[1] >= gridSize ||
      newSnake.some((segment) => segment[0] === newHead[0] && segment[1] === newHead[1])
    ) {
      if (!gameOver) {
        setPlayGameOverSoundTwice(true);
        gameOverSound.current.play();
      }
      setGameOver(true);
      bgMusic.current.pause(); // Stop background music
      return;
    }

    newSnake.push(newHead);

    if (newHead[0] === food[0] && newHead[1] === food[1]) {
      setScore(score + 10);
      eatSound.current.play();
      setFood([
        Math.floor(Math.random() * gridSize),
        Math.floor(Math.random() * gridSize),
      ]);
      if ((score + 10) % 50 === 0) {
        setLevel(level + 1);
        setSpeed((prevSpeed) => Math.max(50, prevSpeed - 20));
      }
    } else {
      newSnake.shift();
    }

    setSnake(newSnake);
  };

  useEffect(() => {
    if (gameOver && playGameOverSoundTwice) {
      gameOverSound.current.play();
      setPlayGameOverSoundTwice(false);
    }
  }, [gameOver, playGameOverSoundTwice]);

  useEffect(() => {
    if (!gameOver) {
      bgMusic.current.loop = true; // Loop background music
      bgMusic.current.play(); // Start playing background music when game is running
    }
    const timer = setInterval(moveSnake, speed);
    return () => clearInterval(timer);
  }, [snake, direction, speed, gameOver]);

  useEffect(() => {
    window.addEventListener("keydown", changeDirection);
    return () => window.removeEventListener("keydown", changeDirection);
  }, [direction]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Clear the canvas
    ctx.fillStyle = "#111827"; // dark gray background
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // Draw food
    ctx.fillStyle = "#facc15"; // yellow food
    ctx.fillRect(
      (food[0] * canvasSize) / gridSize,
      (food[1] * canvasSize) / gridSize,
      canvasSize / gridSize,
      canvasSize / gridSize
    );

    // Draw snake
    ctx.fillStyle = "#22c55e"; // green snake
    snake.forEach(([x, y]) => {
      ctx.fillRect(
        (x * canvasSize) / gridSize,
        (y * canvasSize) / gridSize,
        canvasSize / gridSize,
        canvasSize / gridSize
      );
    });
  }, [snake, food, canvasSize]);

  const handleTouchControl = (dir) => {
    if (dir === "UP" && direction !== "DOWN") setDirection("UP");
    if (dir === "DOWN" && direction !== "UP") setDirection("DOWN");
    if (dir === "LEFT" && direction !== "RIGHT") setDirection("LEFT");
    if (dir === "RIGHT" && direction !== "LEFT") setDirection("RIGHT");
    moveSound.current.play();
  };

  return (
    <div
      className="bg-cover bg-center min-h-screen flex flex-col items-center justify-center"
      style={{
        backgroundImage: "url('https://png.pngtree.com/thumb_back/fh260/background/20230612/pngtree-black-snake-resting-in-the-dark-image_2875031.jpg')",
      }}
    >
      <Helmet>
        <title>Snake Game | Fun Zone</title>
        <meta
          name="description"
          content="Play the classic Snake Game with levels and a modern theme."
        />
      </Helmet>
      <div className="text-center text-white mt-16">
        <h1 className="text-4xl font-bold mb-6">Snake Game</h1>
        <div className="text-xl">Level: {level} | Score: {score}</div>
      </div>
      <canvas
        ref={canvasRef}
        width={canvasSize}
        height={canvasSize}
        className="border-4 border-gray-800 rounded-lg bg-black opacity-80"
      ></canvas>
      {gameOver && (
        <div className="mt-6 text-center">
          <p className="text-2xl font-bold text-red-500">Game Over</p>
          <button
            onClick={() => {
              setScore(0);
              setLevel(1);
              setSpeed(200);
              setSnake([[10, 10]]);
              setFood([15, 15]);
              setDirection("RIGHT");
              setGameOver(false);
              bgMusic.current.play(); // Restart background music when restarting game
            }}
            className="mt-4 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-500"
          >
            Restart
          </button>
        </div>
      )}

      {/* Mobile Controls (only show on mobile devices) */}
      {isMobileDevice && (
        <div className="fixed bottom-5 left-5 flex flex-col items-center gap-3">
          <button
            onClick={() => handleTouchControl("UP")}
            className="bg-gray-600/50 text-white text-xl rounded-full w-16 h-16 flex items-center justify-center"
          >
            ↑
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => handleTouchControl("LEFT")}
              className="bg-gray-600/50 text-white text-xl rounded-full w-16 h-16 flex items-center justify-center"
            >
              ←
            </button>
            <button
              onClick={() => handleTouchControl("RIGHT")}
              className="bg-gray-600/50 text-white text-xl rounded-full w-16 h-16 flex items-center justify-center"
            >
              →
            </button>
          </div>
          <button
            onClick={() => handleTouchControl("DOWN")}
            className="bg-gray-600/50 text-white text-xl rounded-full w-16 h-16 flex items-center justify-center"
          >
            ↓
          </button>
        </div>
      )}
    </div>
  );
};

export default SnakeGame;
