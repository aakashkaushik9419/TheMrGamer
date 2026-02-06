import React from 'react';
import { Link } from 'react-router-dom';

const HeroComponent = () => {
  return (
    <section className="relative content-center py-16 px-6 sm:px-12" style={{height:"70vh"}}>
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-4xl md:text-5xl p-4 font-extrabold mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#fa0e5f] via-[#ff7b19] to-[#fa0e5f]">
            Welcome to The Mr. Gamer
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8">
        Your ultimate destination for honest and in-depth game reviews. 
        Discover the latest games, read expert opinions, and make informed decisions on your next gaming adventure.
        </p>
        <div className="flex flex-wrap justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link to="/ReviewsPage" className="w-full sm:w-auto bg-white text-[#fa0e5f] font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition transform hover:-translate-y-1">
            Explore Reviews
          </Link>
          <Link to="/CommunityPage" className="w-full sm:w-auto bg-transparent border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-[#fa0e5f] transition transform hover:-translate-y-1">
            Join Our Community
          </Link>
        </div>
      </div>
      </section>
  );
};

export default HeroComponent;
