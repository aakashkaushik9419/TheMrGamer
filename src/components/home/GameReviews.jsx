import React from "react";

const GameReviews = () => {
  return (
    <div className="text-center my-10">
      <h2 className="text-2xl text-gray-100 font-semibold mb-6">
        Introduction to The Mr. Gamer
      </h2>
      <div className="max-w-4xl mx-auto">
        <iframe
          className="w-full aspect-video"
          src="https://www.youtube.com/embed/erMUROh9fno?autoplay=1&loop=1&playlist=erMUROh9fno"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="YouTube Video"
        ></iframe>
      </div>
    </div>
  );
};

export default GameReviews;
