import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const Trivia = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Trivia | The Mr. Gamer</title>
        <meta
          name="description"
          content="Challenge your gaming knowledge with exciting trivia questions. Unlock achievements, gain points, and dominate the leaderboard!"
        />
        <meta
          name="keywords"
          content="gaming trivia, quiz games, leaderboards, gaming challenges, The Mr. Gamer"
        />
      </Helmet>

      {/* Header Section */}
      <header className="relative h-[50vh] w-full bg-black">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-gray-900 flex items-center justify-center text-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold">Gaming Trivia</h1>
            <p className="mt-4 text-xl md:text-2xl px-4">
              Dive into the world of gaming trivia and see if you’ve got what it takes to claim the title of Ultimate Gamer!
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 space-y-12">
        {/* About Trivia Section */}
        <section className="bg-gradient-to-r from-blue-500 to-purple-700 p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-center">What’s Gaming Trivia All About?</h2>
          <p className="text-gray-200 mb-4">
            Trivia is your chance to challenge yourself with fascinating questions about your favorite games, genres, and iconic characters. 
          </p>
          <p className="text-gray-200 mb-4">
            Whether you’re a casual gamer or a hardcore enthusiast, we have something for everyone to test their gaming knowledge and have fun!
          </p>
          <p className="text-gray-200">
            Join the trivia, score points, unlock exciting achievements, and see your name on the leaderboard.
          </p>
        </section>

        {/* How to Play Section */}
        <section className="bg-gradient-to-r from-green-500 to-teal-700 p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-center">How to Play</h2>
          <div className="space-y-4 text-gray-200">
            <p>1. <b>Read</b> the trivia questions carefully.</p>
            <p>2. <b>Choose</b> the correct answer from the options provided.</p>
            <p>3. <b>Score</b> points for each correct answer!</p>
            <p>4. Compete on the leaderboard and <b>challenge your friends</b>.</p>
          </div>
        </section>

        {/* Interactive Call to Action */}
        <section className="bg-gradient-to-r from-yellow-500 to-pink-600 p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-gray-200 mb-6">
            Jump right into the action and see how far your gaming knowledge can take you. Play now and become a trivia champion!
          </p>
          <Link
            to="/TriviaQuiz"
            className="inline-block px-8 py-4 text-white font-semibold bg-black rounded-lg hover:scale-110 transition-transform"
          >
            Start Playing
          </Link>
        </section>

        {/* Trivia Fun Fact Section */}
        <section className="bg-gradient-to-r from-indigo-600 to-blue-800 p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-center">Did You Know?</h2>
          <p className="text-gray-200 text-center">
            The longest video game marathon was over 35 hours, played on the original Super Mario Bros in 2020!
          </p>
        </section>
      </main>
    </div>
  );
};

export default Trivia;
