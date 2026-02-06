import React, { useState, useEffect } from "react";
import SearchBar from "./SearchBar";

const HeroSection = () => {
  const slides = [
    {
      id: 1,
      title: "Level Up Your Gaming Experience",
      description: "Discover the latest consoles, games, and accessories—all in one epic store!",
      image: "https://cdn.pixabay.com/photo/2021/12/30/12/09/gaming-computer-6903836_1280.jpg",
    },
    {
        id: 2,
        title: "Unleash the Gamer Within",
        description: "From retro classics to next-gen hits, your ultimate gaming adventure starts here.",
        image: "https://cdn.pixabay.com/photo/2022/08/27/00/16/interior-design-7413418_640.jpg",
    },
    {
      id: 3,
      title: "Play. Compete. Conquer.",
      description: "Gear up with cutting-edge tech and exclusive deals crafted for gamers like you.",
      image: "https://cdn.pixabay.com/photo/2020/10/01/16/53/game-controller-5619105_1280.jpg",
    },
    {
      id: 4,
      title: "Your Gaming Haven Awaits",
      description: "Shop the best in gaming, from high-performance gear to unbeatable bundles.",
      image: "https://cdn.pixabay.com/photo/2020/10/21/18/07/laptop-5673901_1280.jpg",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval); // Cleanup on unmount
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Slides */}
      <SearchBar />
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
        >

        {slides.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0 h-screen relative">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute p-10 inset-0 flex flex-col justify-center items-center bg-gradient-to-t from-[rgba(3,7,18,1)] to-[rgba(3,7,18,0.5)] text-white">
              <h1 className="text-5xl font-bold mb-10">{slide.title}</h1>
              <p className="text-2xl">{slide.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={handlePrev}
        className="hidden md:block absolute top-1/2 left-4 transform -translate-y-1/2 text-white p-4 rounded-full hover:bg-gray-600"
      >
        ❮
      </button>
      <button
        onClick={handleNext}
        className="hidden md:block absolute top-1/2 right-4 transform -translate-y-1/2 text-white p-4 rounded-full hover:bg-gray-600"
      >
        ❯
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-white" : "bg-gray-500"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
