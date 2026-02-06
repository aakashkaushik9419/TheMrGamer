import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

const generateCards = (level) => {
  const size = level * 2 + 2; // Level-based grid size
  const uniqueCards = Math.floor((size * size) / 2);
  const cardData = Array.from({ length: uniqueCards }, (_, i) => `🔷 ${i + 1}`);

  // Create pairs and shuffle
  const cards = cardData.concat(cardData).sort(() => Math.random() - 0.5);
  return cards.map((value, id) => ({ id, value, flipped: false }));
};

const MemoryMatch = () => {
  const [level, setLevel] = useState(1);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moveCount, setMoveCount] = useState(0);
  const [players, setPlayers] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState("Player 1");
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    // Generate cards based on the current level
    setCards(generateCards(level));
    setFlipped([]);
    setMatched([]);
    setMoveCount(0);
  }, [level]);

  const handleFlip = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].id)) {
      return;
    }

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped.map((i) => cards[i]);

      // Match check
      if (first.value === second.value) {
        setMatched((prev) => [...prev, first.id, second.id]);
      }

      setTimeout(() => setFlipped([]), 1000);
      setMoveCount((prev) => prev + 1);
    }
  };

  const isFlipped = (index) => flipped.includes(index) || matched.includes(cards[index].id);

  const handleLevelUp = () => {
    if (matched.length === cards.length) {
      const updatedLeaderboard = [...leaderboard];
      updatedLeaderboard.push({ player: currentPlayer, moves: moveCount });
      updatedLeaderboard.sort((a, b) => a.moves - b.moves); // Sort by moves
      setLeaderboard(updatedLeaderboard);
      setLevel((prev) => prev + 1);
    }
  };

  const handleNewPlayer = () => {
    const newPlayer = `Player ${players.length + 1}`;
    setPlayers((prev) => [...prev, newPlayer]);
    setCurrentPlayer(newPlayer);
    setLevel(1);
  };

  const handlePlayerSwitch = (player) => {
    setCurrentPlayer(player);
    setLevel(1);
    setCards(generateCards(1));
    setMatched([]);
    setMoveCount(0);
  };

  const handlePlayerNameChange = (playerIndex, newName) => {
    const updatedPlayers = [...players];
    updatedPlayers[playerIndex] = newName;
    setPlayers(updatedPlayers);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-4 space-y-8">
      {/* SEO Metadata */}
      <Helmet>
        <title>Memory Match Game - Match the Cards to Win!</title>
        <meta name="description" content="Play the Memory Match game. Match the pairs of cards to progress and challenge yourself to level up!" />
        <meta name="keywords" content="memory match, card game, levels, game, players" />
        <meta property="og:title" content="Memory Match Game" />
        <meta property="og:description" content="Match the cards to complete the levels and compete with other players." />
        <meta property="og:image" content="URL_TO_IMAGE" />
      </Helmet>

      {/* Header */}
      <header className="text-center mb-12"><br/><br/>
        <h1 className="text-5xl font-bold">Memory Match Game</h1>
        <p className="mt-2 text-xl">
          Match cards to progress! Current Player: <strong>{currentPlayer}</strong>
        </p>
      </header>

      {/* Leaderboard */}
      <div className="flex flex-col md:flex-row justify-between w-full max-w-6xl gap-6">
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg flex-1">
          <button
            onClick={handleNewPlayer}
            className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-700 transition w-full text-lg"
          >
            Add New Player
          </button>
          {players.length > 0 && (
            <ul className="mt-4 space-y-2">
              {players.map((player, index) => (
                <li key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      type="text"
                      value={player}
                      onChange={(e) => handlePlayerNameChange(index, e.target.value)}
                      className="px-2 py-1 bg-gray-700 rounded-lg text-white border border-gray-600 focus:outline-none"
                    />
                  </div>
                  <span
                    onClick={() => handlePlayerSwitch(player)}
                    className="cursor-pointer text-blue-400 hover:text-blue-600"
                  >
                    Switch
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Updated leaderboard */}
        <div className="bg-gray-800 p-4 rounded-lg shadow-lg flex-1">
          <h2 className="text-2xl font-semibold text-center mb-4">Leaderboard</h2>
          <ul className="mt-4 space-y-2">
            {leaderboard.map((entry, idx) => (
              <li key={idx} className="flex justify-between text-gray-300">
                <span>{idx + 1}. {entry.player}</span> <span>{entry.moves} moves</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Game Board */}
      <div
        className="grid gap-4 bg-gray-800 p-6 rounded-lg shadow-md transition-all"
        style={{ gridTemplateColumns: `repeat(${level + 2}, 1fr)` }}
      >
        {cards.map((card, index) => (
          <div
            key={index}
            className={`relative w-20 h-28 bg-gradient-to-t from-purple-600 to-indigo-600 rounded-lg shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105 ${
              matched.includes(card.id) ? "opacity-50 pointer-events-none" : ""
            }`}
            onClick={() => handleFlip(index)}
          >
            <div
              className={`absolute inset-0 flex items-center justify-center text-2xl font-bold text-white transition-all duration-300 transform ${
                isFlipped(index) ? "rotate-y-0" : "rotate-y-180"
              }`}
              style={{ backfaceVisibility: "hidden" }}
            >
              {isFlipped(index) ? card.value : ""}
            </div>
            <div
              className="absolute inset-0 bg-black rounded-lg"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Level Completion */}
      {matched.length === cards.length && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-10">
          <div className="text-center bg-gray-800 p-6 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold mb-4 text-green-400">🎉 Level {level} Complete! 🎉</h2>
            <button
              onClick={handleLevelUp}
              className="px-4 py-2 bg-green-500 rounded hover:bg-green-700 transition"
            >
              Next Level
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemoryMatch;
