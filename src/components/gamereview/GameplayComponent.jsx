import React from "react";

// Example props: { title: "Gameplay", description: "Experience thrilling action and adventure in this game!" }
const GameplayComponent = ({ title, description }) => {
  return (
    <div className="max-w-full mx-10 md:ps-0 p-6 bg-gray-950 text-white rounded-lg shadow-md">
      <h1 className="text-4xl font-bold mb-4 text-transparent bg-custom-gradient bg-clip-text">{title}</h1>
      <p className="text-lg leading-relaxed">{description}</p>
    </div>
  );
};

export default GameplayComponent;

// Example usage:
// <GameplayComponent 
//   title="Gameplay" 
//   description="Experience thrilling action and adventure in this game!" 
// />
