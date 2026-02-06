import axios from "axios";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useNavigate, useParams } from "react-router-dom";

const HeroSection = () => {
  const { id } = useParams(); // Get game ID from the URL
  const [gameData, setGameData] = useState(null); // State for storing game details
  const [gameDetails, setGameDetails] = useState(null); // State for storing detailed data
  const [rating, setRating] = useState(0); // State for storing the rating
  const navigate = useNavigate(); // Initialize navigate hook

  useEffect(() => {
    if (id) {
      // Fetch the game title and main data
      axios
        .get(`https://themrgamer.com/api/get_game.php?id=${id}`)
        .then((response) => {
          setGameData(response.data); // Save game data
          setRating(response.data.rating); // Set the rating based on response
        })
        .catch((error) => {
          console.error("Error fetching game data:", error);
        });

      // Fetch additional details of the game
      axios
        .get(`https://themrgamer.com/api/get_game_details.php?id=${id}`)
        .then((response) => {
          setGameDetails(response.data); // Save detailed data
        })
        .catch((error) => {
          console.error("Error fetching game details:", error);
        });
    }
  }, [id]);

  // Handle Play Now button click
  const handlePlayNowClick = () => {
    navigate("/ComingSoon"); // Navigate to ComingSoon component
  };

  // Display loading while data is fetching
  if (!gameData || !gameDetails) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-950 text-white">
        <p>Loading...</p>
      </div>
    );
  }

  // Rating Logic: Display stars based on rating (including half stars)
  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => {
      // Full star if index is less than the floor of the rating
      const fullStar = i < Math.floor(rating);
      // Half star if index is the floor of rating and the decimal is above 0.25
      const halfStar = i === Math.floor(rating) && rating % 1 >= 0.25 && rating % 1 < 0.75;
      // Empty star if index is greater than or equal to the ceil of the rating
      const emptyStar = i >= Math.ceil(rating);
  
      if (fullStar) {
        return (
          <svg
            key={i}
            className="h-6 w-6 text-yellow-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        );
      }
  
      if (halfStar) {
        return (
          <svg
            key={i}
            className="h-6 w-6 text-yellow-500"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <defs>
              <clipPath id={`half-star-${i}`}>
                <rect x="0" y="0" width="12" height="24" />
              </clipPath>
            </defs>
            <path
              d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
              fill="white"
            />
            <path
              d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
              fill="currentColor"
              clipPath={`url(#half-star-${i})`}
            />
          </svg>
        );
      }
  
      // Empty star
      return (
        <svg
          key={i}
          className="h-6 w-6 text-gray-300"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      );
    });
  };

  return (
    <>
      {/* Dynamic SEO and OG Tags */}
      <Helmet>
        <title>{gameData.title} | The Mr. Gamer</title>
        <meta
          name="description"
          content={gameDetails.overview || "Discover exciting games and reviews!"}
        />
        <meta name="keywords" content={`${gameData.title}, games, reviews, The Mr. Gamer`} />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content={`${gameData.title} | The Mr. Gamer`}
        />
        <meta property="og:description" content={gameDetails.overview} />
        <meta
          property="og:image"
          content={`https://themrgamer.com/uploads/${gameDetails.main_image}`}
        />
        <meta property="og:url" content={`https://themrgamer.com/GameReviews/${id}/${gameData.title}`} />
        <meta property="og:site_name" content="The Mr. Gamer" />
      </Helmet>

      <div className="flex flex-col md:flex-row items-center bg-gray-950 text-white p-6 mt-20 md:p-12">
        {/* Image Section */}
        <div className="w-full md:w-1/2 aspect-w-16 aspect-h-9">
          <img
            src={`https://themrgamer.com/uploads/${gameDetails.main_image}`} // Main game image
            alt={gameData.title}
            className="object-cover w-full h-full rounded-lg shadow-md"
          />
        </div>

        {/* Content Section */}
        <div className="w-full md:w-1/2 mt-6 md:mt-0 md:ml-12">
          <h1 className="text-5xl font-bold mb-4 text-transparent bg-custom-gradient bg-clip-text break-words">
            {gameData.title} {/* Dynamic game title */}
          </h1>
          <p className="text-lg md:text-xl text-gray-300">
            {gameDetails.overview} {/* Game description */}
          </p>
          <div className="mt-6">
            <button
              onClick={handlePlayNowClick}
              className="bg-custom-gradient hover:opacity-80 text-white font-semibold py-2 px-6 rounded-md shadow"
            >
              Play Now
            </button>
          </div>

          {/* Star Rating */}
          <div className="mt-4 flex items-center">
            {renderStars()} {/* Render the rating stars */}
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
