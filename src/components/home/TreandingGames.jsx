import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const TrendingGames = () => {
  const [games, setGames] = useState([]); // State to store games
  const scrollRef = useRef(null);

  // Fetch games from API
  useEffect(() => {
    axios
      .get("https://themrgamer.com/api/fetch_games.php")
      .then((response) => {
        setGames(response.data); // Update state with games from the database
      })
      .catch((error) => {
        console.error("Error fetching games:", error);
      });
  }, []);

  // Scroll functions
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  // Function to convert the title to a URL-friendly string
  const formatTitleForURL = (title) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  };

  return (
    <div className="pl-6 bg-gray-950 min-h-max md:mb-10">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8 md:mb-16">
        <h2 className="text-5xl font-bold text-gray-100">Trending Games</h2>
        <Link to="/ReviewsPage" className="text-sm font-medium text-white bg-custom-gradient px-4 py-2 mr-6 rounded hover:bg-blue-700 transition">
          View More
        </Link>
      </div>

      {/* Cards Section with Arrows */}
      <div className="relative">
      <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-transparent text-white rounded-full hover:scale-125 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 100 100">
            <polygon points="80,10 20,50 80,90 70,80 40,50 70,20" fill="#ffffff" />
          </svg>
        </button>
        <div
          ref={scrollRef}
          className="flex overflow-x-auto space-x-6 pb-4 mb-6 custom-scrollbar"
        >
        
          {games.length > 0 ? (
            games.map((game) => (
              <div
                key={game.id}
                className="min-h-max min-w-max p-0.5 bg-custom-gradient rounded-xl overflow-hidden"
              >
                <div className="flex-none h-full w-64 bg-gray-950 shadow rounded-xl p-4">
                  <Link
                    to={`/GameReview/${game.id}/${formatTitleForURL(game.title)}`}
                    className="group"
                  >
                    <img
                      src={`https://themrgamer.com/uploads/${game.image}`}
                      alt={game.title}
                      className="w-full h-40 object-cover rounded"
                    />
                    <h3 className="text-lg text-gray-300 font-semibold mt-2 mx-auto break-words">
                      {game.title}
                    </h3>
                    <p className="text-sm text-gray-500">{game.category}</p>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center">No games available</p>
          )}
        </div>
        <button
          onClick={scrollRight}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-transparent text-white rounded-full p-2 hover:scale-125 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 100 100">
            <polygon points="20,10 80,50 20,90 30,80 60,50 30,20" fill="#ffffff" />
          </svg>
        </button>
        
      </div>
    </div>
  );
};

export default TrendingGames;
