import React, { useRef } from "react";

const LatestGames = () => {
  // Sample data for the games
  const games = [
    {
      id: 1,
      image: "https://via.placeholder.com/150",
      title: "Game Title 1",
      category: "Category 1",
    },
    {
      id: 2,
      image: "https://via.placeholder.com/150",
      title: "Game Title 2",
      category: "Category 2",
    },
    {
      id: 3,
      image: "https://via.placeholder.com/150",
      title: "Game Title 3",
      category: "Category 3",
    },
    {
      id: 4,
      image: "https://via.placeholder.com/150",
      title: "Game Title 4",
      category: "Category 4",
    },
    {
      id: 5,
      image: "https://via.placeholder.com/150",
      title: "Game Title 5",
      category: "Category 5",
    },
    {
      id: 6,
      image: "https://via.placeholder.com/150",
      title: "Game Title 6",
      category: "Category 6",
    },
    {
      id: 7,
      image: "https://via.placeholder.com/150",
      title: "Game Title 7",
      category: "Category 7",
    },
    {
      id: 8,
      image: "https://via.placeholder.com/150",
      title: "Game Title 8",
      category: "Category 8",
    },
  ];

  const scrollRef = useRef(null);

  // Scroll functions
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Latest</h2>
      </div>

      {/* Cards Section with Arrows */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-2 rounded-full shadow hover:bg-blue-700 transition z-10"
          onClick={scrollLeft}
        >
          &#8592;
        </button>

        {/* Scrollable Cards */}
        <div
          className="flex space-x-4 overflow-hidden scroll-smooth"
          ref={scrollRef}
        >
          {games.map((game) => (
            <div key={game.id} className="min-h-max min-w-max p-1 bg-blue-400 rounded-xl overflow-hidden">
                <div className="flex-none w-64 bg-white shadow rounded-lg p-4">
                <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-40 object-cover rounded"
                    />
                <h3 className="text-lg font-semibold mt-2">{game.title}</h3>
                <p className="text-sm text-gray-600">{game.category}</p>
                </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-2 rounded-full shadow hover:bg-blue-700 transition z-10"
          onClick={scrollRight}
        >
          &#8594;
        </button>
      </div>
    </div>
  );
};

export default LatestGames;
