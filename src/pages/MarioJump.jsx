import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";

const MarioJump = () => {
  const canvasRef = useRef(null);
  const [mario, setMario] = useState({
    x: 50,
    y: 300,
    vy: 0,
    jumping: false,
  });
  const [obstacles, setObstacles] = useState([]);
  const [airObstacles, setAirObstacles] = useState([]);
  const [platforms, setPlatforms] = useState([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const canvasWidth = 800;
  const canvasHeight = 400;
  const gravity = 0.6;
  const jumpPower = -15;
  const obstacleSpeed = 4;
  const airObstacleSpeed = 6;

  const isMobile = window.innerWidth <= 768;

  const startGame = () => {
    setMario({ x: 50, y: 300, vy: 0, jumping: false });
    setObstacles([]);
    setAirObstacles([]);
    setPlatforms([]);
    setScore(0);
    setGameOver(false);
  };

  const handleJump = () => {
    if (!mario.jumping) {
      setMario((prev) => ({ ...prev, vy: jumpPower, jumping: true }));
    }
  };

  const spawnObstacle = () => {
    const obstacleHeight = 40 + Math.random() * 20;
    setObstacles((prev) => [
      ...prev,
      { x: canvasWidth, y: canvasHeight - obstacleHeight - 30, width: 30, height: obstacleHeight },
    ]);
  };

  const spawnAirObstacle = () => {
    const airY = 100 + Math.random() * 150;
    setAirObstacles((prev) => [
      ...prev,
      { x: canvasWidth, y: airY, width: 40, height: 30 },
    ]);
  };

  const spawnPlatform = () => {
    const platformY = 150 + Math.random() * 100;
    setPlatforms((prev) => [
      ...prev,
      { x: canvasWidth, y: platformY, width: 100, height: 10 },
    ]);
  };

  const moveObjects = () => {
    setObstacles((prev) =>
      prev
        .map((obs) => ({ ...obs, x: obs.x - obstacleSpeed }))
        .filter((obs) => obs.x + obs.width > 0)
    );
    setAirObstacles((prev) =>
      prev
        .map((obs) => ({ ...obs, x: obs.x - airObstacleSpeed }))
        .filter((obs) => obs.x + obs.width > 0)
    );
    setPlatforms((prev) =>
      prev
        .map((platform) => ({ ...platform, x: platform.x - obstacleSpeed }))
        .filter((platform) => platform.x + platform.width > 0)
    );
  };

  const detectCollision = () => {
    // Ground obstacles
    for (const obs of obstacles) {
      if (
        mario.x < obs.x + obs.width &&
        mario.x + 40 > obs.x &&
        mario.y + 40 > obs.y
      ) {
        setGameOver(true);
        return true;
      }
    }

    // Air obstacles
    for (const obs of airObstacles) {
      if (
        mario.x < obs.x + obs.width &&
        mario.x + 40 > obs.x &&
        mario.y < obs.y + obs.height &&
        mario.y + 40 > obs.y
      ) {
        setGameOver(true);
        return true;
      }
    }

    return false;
  };

  const updateGame = () => {
    if (gameOver) return;

    setMario((prev) => {
      const newY = prev.y + prev.vy;
      const newVy = prev.vy + gravity;

      // Collision with ground
      if (newY >= canvasHeight - 70) {
        return { ...prev, y: canvasHeight - 70, vy: 0, jumping: false };
      }

      // Collision with platforms
      for (const platform of platforms) {
        if (
          prev.vy > 0 && // Falling
          prev.y + 40 <= platform.y &&
          newY + 40 >= platform.y &&
          prev.x + 40 > platform.x &&
          prev.x < platform.x + platform.width
        ) {
          return { ...prev, y: platform.y - 40, vy: 0, jumping: false };
        }
      }

      return { ...prev, y: newY, vy: newVy };
    });

    // Move obstacles, air obstacles, and platforms
    moveObjects();

    // Update score
    if (!detectCollision()) {
      setScore((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (gameOver) return;

    const gameInterval = setInterval(updateGame, 20);
    const obstacleInterval = setInterval(spawnObstacle, 2000);
    const airObstacleInterval = setInterval(spawnAirObstacle, 3000);
    const platformInterval = setInterval(spawnPlatform, 4000);

    return () => {
      clearInterval(gameInterval);
      clearInterval(obstacleInterval);
      clearInterval(airObstacleInterval);
      clearInterval(platformInterval);
    };
  }, [gameOver]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Load Mario character image
    const marioImg = new Image();
    marioImg.src = "https://themrgamer.com/mario/mario.png";

    const birdImg = new Image();
    birdImg.src = "https://cdn.pixabay.com/photo/2016/03/31/20/17/bird-1297955_1280.png"; // Sample bird graphic

    marioImg.onload = birdImg.onload = () => {
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      // Draw background
      ctx.fillStyle = "#87CEEB"; // Sky blue
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Draw ground
      ctx.fillStyle = "#228B22"; // Green ground
      ctx.fillRect(0, canvasHeight - 30, canvasWidth, 30);

      // Draw Mario
      ctx.drawImage(marioImg, mario.x, mario.y, 40, 40);

      // Draw obstacles
      ctx.fillStyle = "#8B4513"; // Brown obstacles
      obstacles.forEach((obs) => {
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      });

      // Draw air obstacles
      airObstacles.forEach((obs) => {
        ctx.drawImage(birdImg, obs.x, obs.y, obs.width, obs.height);
      });

      // Draw platforms
      ctx.fillStyle = "#FFD700"; // Gold platforms
      platforms.forEach((platform) => {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
      });

      // Draw score
      ctx.fillStyle = "#fff";
      ctx.font = "20px Arial";
      ctx.fillText(`Score: ${score}`, 10, 30);
    };
  }, [mario, obstacles, airObstacles, platforms, score]);

  return (
    <div className="bg-gray-800 text-white min-h-screen flex flex-col items-center justify-center">
      <Helmet>
        <title>Mario Jump Game</title>
        <meta name="description" content="Play the exciting Mario Jump Game with enhanced features!" />
      </Helmet>
      <h1 className="text-3xl font-bold mb-4">Mario Jump Game</h1>
      <canvas
        ref={canvasRef}
        width={canvasWidth}
        height={canvasHeight}
        className="border-4 border-gray-700 rounded-lg"
      ></canvas>
      {gameOver && (
        <div className="mt-4 text-center">
          <p className="text-2xl font-bold text-red-500">Game Over</p>
          <button
            onClick={startGame}
            className="mt-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-500"
          >
            Restart
          </button>
        </div>
      )}
      {isMobile && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
          <button
            onClick={handleJump}
            className="bg-gray-600/50 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl shadow-lg"
          >
            Jump
          </button>
        </div>
      )}
    </div>
  );
};

export default MarioJump;
