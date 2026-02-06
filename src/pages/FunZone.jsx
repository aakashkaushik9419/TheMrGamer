import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const FunZone = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Fun Zone | The Mr. Gamer</title>
        <meta
          name="description"
          content="Explore mini-games, quizzes, trivia, and more in the Fun Zone! A space created for gamers to unwind and connect with fun activities."
        />
        <meta
          name="keywords"
          content="gaming fun, fun zone, gaming trivia, mini-games, gaming quizzes, interactive gaming, The Mr. Gamer"
        />
      </Helmet>

      {/* Header Section */}
      <header className="relative h-[60vh] w-full bg-black">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-gray-900 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold">Welcome to the Fun Zone</h1>
          <p className="mt-4 text-xl md:text-2xl max-w-3xl">
            Enjoy engaging activities, quizzes, and mini-games designed for the ultimate gamer!
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 space-y-12">
        {/* Section: Gaming Trivia */}
        <section className="bg-gradient-to-r from-blue-500 to-purple-700 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
          <h2 className="text-3xl font-bold mb-4">Gaming Trivia</h2>
          <p className="text-gray-200">
            Test your knowledge with exciting trivia about your favorite games and gaming culture!
          </p>
          <Link
            to="/Trivia"
            className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform"
          >
            Take the Quiz
          </Link>
        </section>

        {/* Section: Featured Mini-Games */}
        <section className="bg-gradient-to-r from-yellow-400 to-pink-600 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
          <h2 className="text-3xl font-bold mb-4">Mini-Games</h2>
          <p className="text-gray-200">
            Dive into our collection of fun and addictive mini-games to kill time and have fun.
          </p>
          <Link
            to="/Mini-Games"
            className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform"
          >
            Play Mini-Games
          </Link>
        </section>

        {/* Section: Community Poll */}
        <section className="bg-gradient-to-r from-green-500 to-teal-700 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
          <h2 className="text-3xl font-bold mb-4">Community Poll</h2>
          <p className="text-gray-200">
            Participate in our latest poll and share your opinion with the gaming community.
          </p>
          <Link
            to="/ComingSoon"
            className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform"
          >
            Vote Now
          </Link>
        </section>
      </main>
    </div>
  );
};

export default FunZone;
