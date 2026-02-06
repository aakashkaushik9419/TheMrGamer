// Import React
import React, { useState } from "react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      avatar: "https://via.placeholder.com/80",
      quote: "Joining this community made gaming even more fun!",
      username: "Gamer123",
    },
    {
      avatar: "https://via.placeholder.com/80",
      quote: "I've met amazing people here!",
      username: "ProPlayer",
    },
    {
      avatar: "https://via.placeholder.com/80",
      quote: "This is the best platform for gamers!",
      username: "NoScope99",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="bg-gray-950 text-white py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Hear from Our Members</h2>
        <div className="relative">
          <div className="p-4">
            <div className="bg-gray-900 p-6 rounded-lg shadow-lg flex flex-col items-center">
              <img
                src={testimonials[currentIndex].avatar}
                alt={testimonials[currentIndex].username}
                className="w-20 h-20 rounded-full mb-4"
              />
              <p className="text-lg italic text-gray-300 mb-4">"{testimonials[currentIndex].quote}"</p>
              <h3 className="text-xl font-semibold">{testimonials[currentIndex].username}</h3>
            </div>
          </div>
          <div className="absolute top-1/2 transform -translate-y-1/2 w-full flex justify-between px-4">
            <button
              onClick={handlePrev}
              className="hover:bg-gray-700 text-white p-2 rounded-full"
            >
              &#9001;
            </button>
            <button
              onClick={handleNext}
              className="hover:bg-gray-700 text-white p-2 rounded-full"
            >
              &#9002;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
