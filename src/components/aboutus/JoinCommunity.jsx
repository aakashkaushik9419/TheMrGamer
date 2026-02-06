import React from 'react';
import { Link } from 'react-router-dom';

const JoinCommunity = () => {
  return (
    <div className="flex justify-center items-center h-96">
      <div className="h-max w-max tg-join-outer hover:-rotate-2 hover:scale-105 duration-200">
        <div className="flex flex-col md:flex-row justify-between items-center p-6 md:w-[80vw] tg-join-box shadow-lg -rotate-1 rounded-lg">
          <div className="text-left pt-10 pb-10">
            <h2 className="text-4xl font-bold tg-join-heading mb-2">
              Join our community of gamers!
            </h2>
            <p className="text-xl mt-6 tg-join-text">
              Stay up to date with the latest game reviews, news, and updates.
            </p>
          </div>
          <Link
            to="https://discord.gg/RtzyPzVb"
            className="px-6 py-3 tg-join-button rounded-lg font-semibold hover:opacity-80 transition duration-300"
          >
            Join Discord
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JoinCommunity;
