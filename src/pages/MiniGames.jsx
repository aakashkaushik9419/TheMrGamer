import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const MiniGames = () => {
  return (
    <div className="bg-gray-950 text-white min-h-screen">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Mini-Games | Fun Zone</title>
        <meta
          name="description"
          content="Play interactive and fun mini-games specially curated for gamers."
        />
        <meta
          name="keywords"
          content="mini-games, fun zone, interactive games, gaming fun, The Mr. Gamer"
        />
      </Helmet>

      {/* Page Header */}
      <header className="relative h-[40vh] w-full bg-black">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-gray-900 flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold">Mini-Games</h1>
          <p className="mt-4 text-xl md:text-2xl max-w-3xl">
            Explore fun and challenging mini-games curated just for you.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 space-y-12">
        {/* Mini-Game: Memory Game */}
        <section className="bg-gradient-to-r from-blue-500 to-purple-700 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
          <h2 className="text-3xl font-bold mb-4">Memory Match</h2>
          <p className="text-gray-200">
            Test your memory by matching identical cards. How fast can you clear the board?
          </p>
          <Link to="MemoryMatch" className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform" >
            Play Now
          </Link>
        </section>

        {/* Mini-Game: Snake Game 
        <section className="bg-gradient-to-r from-green-500 to-teal-700 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
          <h2 className="text-3xl font-bold mb-4">Snake Game</h2>
          <p className="text-gray-200">
            Play the classic Snake game! Collect points by growing your snake without hitting the walls.
          </p>
          <Link to="SnakeGame" className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform">
            Play Now
          </Link>
        </section>
        Mini-Game: Rock, Paper, Scissors 
        <section className="bg-gradient-to-r from-yellow-400 to-pink-600 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
          <h2 className="text-3xl font-bold mb-4">PacMan</h2>
          <p className="text-gray-200">
          Navigate the maze, collect all the dots, and avoid ghosts in this thrilling modern take on the classic Pac-Man game. Can you achieve the highest score without being caught?
          </p>
          <Link to="/ComingSoon" className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform">
            Play Now
          </Link>
        </section>*/}
        <section className="bg-gradient-to-r from-yellow-400 to-pink-600 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
         <h2 className="text-3xl font-bold mb-4">Slow Roads</h2>
          <p className="text-gray-200">
           Enjoy a relaxing drive through endless scenic landscapes. Choose your vehicle, explore vast open roads, and experience a stress-free journey at your own pace.
          </p>
          <Link to="https://slowroads.io" className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform">
           Play Now
          </Link>
        </section>

        <section className="bg-gradient-to-r from-red-500 to-gray-800 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
          <h2 className="text-3xl font-bold mb-4">Dead Shot</h2>
       <p className="text-gray-200">
           Test your sharpshooting skills in this intense multiplayer FPS. Take down enemies with precision, strategize your moves, and dominate the leaderboard in fast-paced combat action.
         </p>
          <Link to="https://deadshot.io" className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform">
          Play Now
          </Link>
        </section>
        <section className="bg-gradient-to-r from-purple-500 to-blue-800 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
  <h2 className="text-3xl font-bold mb-4">Star Blast</h2>
  <p className="text-gray-200">
    Pilot your spaceship, mine asteroids, and engage in thrilling space battles. Upgrade your ship, form alliances, and dominate the galaxy in this action-packed multiplayer space shooter.
  </p>
  <Link to="https://starblast.io" className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform">
    Play Now
  </Link>
</section>

<section className="bg-gradient-to-r from-blue-500 to-indigo-800 p-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
  <h2 className="text-3xl font-bold mb-4">Wings</h2>
  <p className="text-gray-200">
    Take to the skies in this fast-paced aerial combat game. Pilot your fighter jet, shoot down opponents, and dominate the leaderboard in intense dogfights.
  </p>
  <Link to="https://wings.io" className="inline-block mt-4 px-6 py-3 text-white font-semibold bg-black rounded-lg hover:bg-gray-800 transition-transform">
    Play Now
  </Link>
</section>


      </main>
    </div>
  );
};

export default MiniGames;
