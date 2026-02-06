import React, { useEffect, useState } from "react";

const PacManGame = () => {
  const [pacman, setPacman] = useState({ x: 6, y: 4 });
  const [ghosts, setGhosts] = useState([{ x: 7, y: 6 }]); // Ghost positions
  const [map, setMap] = useState([
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2, 1],
    [1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1],
    [1, 2, 2, 2, 1, 1, 5, 1, 1, 2, 2, 2, 1],
    [1, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1],
    [1, 2, 1, 1, 2, 2, 1, 4, 2, 1, 1, 2, 1],
    [1, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ]);
  const [gameOver, setGameOver] = useState(false);

  const handleKeyDown = (event) => {
    if (gameOver) return;

    const { keyCode } = event;
    const direction = {
      37: { x: -1, y: 0 }, // Left
      38: { x: 0, y: -1 }, // Up
      39: { x: 1, y: 0 }, // Right
      40: { x: 0, y: 1 }, // Down
    }[keyCode];

    if (!direction) return;

    const newX = pacman.x + direction.x;
    const newY = pacman.y + direction.y;

    if (map[newY] && map[newY][newX] !== 1) {
      setMap((prevMap) => {
        const newMap = [...prevMap];
        newMap[pacman.y][pacman.x] = 3; // Set current position to ground
        newMap[newY][newX] = 5; // Set new position to Pac-Man
        return newMap;
      });
      setPacman({ x: newX, y: newY });
    }

    checkGameState(newX, newY);
  };

  const moveGhosts = () => {
    setGhosts((prevGhosts) =>
      prevGhosts.map((ghost) => {
        const directions = [
          { x: 0, y: -1 }, // Up
          { x: 0, y: 1 }, // Down
          { x: -1, y: 0 }, // Left
          { x: 1, y: 0 }, // Right
        ];

        const validMoves = directions.filter(
          (dir) => map[ghost.y + dir.y] && map[ghost.y + dir.y][ghost.x + dir.x] !== 1
        );

        const targetDirection = validMoves.sort(
          (a, b) =>
            Math.abs(ghost.x + a.x - pacman.x) +
            Math.abs(ghost.y + a.y - pacman.y) -
            (Math.abs(ghost.x + b.x - pacman.x) +
              Math.abs(ghost.y + b.y - pacman.y))
        )[0];

        if (targetDirection) {
          return {
            x: ghost.x + targetDirection.x,
            y: ghost.y + targetDirection.y,
          };
        }
        return ghost; // No valid moves
      })
    );
  };

  const checkGameState = (x, y) => {
    if (map[y] && map[y][x] === 2) {
      setMap((prevMap) => {
        const newMap = [...prevMap];
        newMap[y][x] = 3;
        return newMap;
      });
    }

    if (ghosts.some((ghost) => ghost.x === x && ghost.y === y)) {
      setGameOver(true);
      alert("Game Over! Pac-Man was caught by a ghost.");
    }

    if (!map.some((row) => row.includes(2))) {
      setGameOver(true);
      alert("Congratulations! You collected all the coins. You win!");
    }
  };

  useEffect(() => {
    const handleKeyDownEvent = (event) => handleKeyDown(event);

    document.addEventListener("keydown", handleKeyDownEvent);

    return () => {
      document.removeEventListener("keydown", handleKeyDownEvent);
    };
  }, [handleKeyDown]);

  useEffect(() => {
    if (!gameOver) {
      const ghostTimer = setInterval(() => {
        moveGhosts();
        if (
          ghosts.some((ghost) => ghost.x === pacman.x && ghost.y === pacman.y)
        ) {
          setGameOver(true);
          alert("Game Over! Pac-Man was caught by a ghost.");
        }
      }, 500);

      return () => clearInterval(ghostTimer);
    }
  }, [ghosts, pacman, gameOver]);

  const cellStyles = {
    width: "40px",
    height: "40px",
    display: "inline-block",
    border: "1px solid #000",
  };

  const pacmanStyles = {
    backgroundColor: "yellow",
    borderRadius: "50%",
  };

  const ghostStyles = (color) => ({
    backgroundColor: color,
    borderRadius: "50%",
  });

  const wallStyles = {
    backgroundColor: "#333",
  };

  const coinStyles = {
    backgroundColor: "gold",
    borderRadius: "50%",
  };

  return (
    <div style={{ marginTop: "100px", textAlign: "center" }}>
      <div
        id="world"
        style={{
          backgroundColor: "black",
          padding: "10px",
          display: "inline-block",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0, 0, 0, 0.5)",
        }}
      >
        {map.map((row, rowIndex) => (
          <div key={rowIndex} style={{ display: "flex" }}>
            {row.map((cell, colIndex) => {
              let cellStyle = {};
              if (cell === 1) {
                cellStyle = wallStyles; // Wall
              } else if (cell === 2) {
                cellStyle = coinStyles; // Coin
              } else if (cell === 3) {
                cellStyle = {}; // Empty space
              } else if (cell === 4) {
                cellStyle = ghostStyles("red"); // Ghost
              } else if (cell === 5) {
                cellStyle = pacmanStyles; // Pac-Man
              }

              return (
                <div
                  key={colIndex}
                  style={{
                    ...cellStyles,
                    ...cellStyle,
                  }}
                ></div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PacManGame;
