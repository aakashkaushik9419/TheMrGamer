import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const GameCategories = () => {
  const [activeCategory, setActiveCategory] = useState("action");
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    { name: "Action", id: "action" },
    { name: "Adventure", id: "adventure" },
    { name: "Puzzle", id: "puzzle" },
    { name: "Strategic", id: "strategic" },
    { name: "Racing", id: "racing" },
  ];

  const categoryDescriptions = {
    action: "Action games are all about fast-paced gameplay and reflexes.",
    adventure: "Adventure games often have a story-driven experience.",
    puzzle: "Puzzle games challenge your mind with brain teasers.",
    strategic: "Strategic games challenge players to plan, build, and outsmart opponents with tactical precision.",
    racing: "Racing games focus on high-speed competition on various tracks.",
  };

  const formatTitleForURL = (title) => {
    return title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  };

  const fetchGames = async (category) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `https://themrgamer.com/api/fetch_games1.php?category=${category}`
      );
      if (response.data.error) {
        console.error(response.data.error);
      } else {
        setGames(response.data);
      }
    } catch (error) {
      console.error("Error fetching games:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames(activeCategory);
  }, [activeCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-5xl font-bold text-gray-100 mb-6 md:mb-10 md:mt-4">Game Categories</h1>

      {/* Scrollable Categories (Horizontal) */}
      <div className="flex overflow-x-auto space-x-6 pb-4 mb-4 custom-scrollbar">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-3 text-white rounded-lg font-semibold transition-all duration-300 ${
              activeCategory === category.id
                ? "bg-custom-gradient scale-105"
                : "bg-gray-500 hover:bg-custom-gradient"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Category Description */}
      <div className="text-center mb-6">
        <p className="text-lg text-gray-400 md:w-max rounded-2xl p-4 bg-gray-900">
          {categoryDescriptions[activeCategory]}
        </p>
      </div>

      {/* Category Game List */}
      {loading ? (
        <p className="text-center text-gray-400">Loading games...</p>
      ) : (
        <div className="space-y-6">
          {games.map((game, index) => (
  <div
    key={index}
    className="relative bg-gradient-to-r from-orange-500 to-pink-500 p-[2px] rounded-lg shadow-lg transition-all duration-500 ease-in-out"
  >
    <Link to={`/GameReview/${game.id}/${formatTitleForURL(game.title)}`}>
      <div className="flex flex-col w-full bg-gray-800 p-6 rounded-lg">
        <div className="flex flex-col md:flex-row items-center space-x-4">
          <img
            src={`https://themrgamer.com/uploads/${game.image}`}
            alt={game.title}
            className="w-full md:w-64 h-full object-contain rounded-lg mb-4 md:mb-0"
          />
          <div className="flex flex-col text-center md:text-left">
            <h3 className="text-xl font-semibold text-transparent bg-custom-gradient bg-clip-text">{game.title}</h3>
            <p className="text-white">{game.description}</p>
          </div>
        </div>
      </div>
    </Link>
  </div>
))}
        </div>
      )}
    </div>
  );
};
 
export default GameCategories;
