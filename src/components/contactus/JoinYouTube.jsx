import React from "react";
import { Link } from "react-router-dom";
import tmgl from "../../assets/youtube.webp";

const JoinYouTube = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-around p-4 rounded-lg shadow-lg h-[60vh]">
      <div className="text-white mb-4 md:mb-0">
      <Link to="https://www.youtube.com/@TheMrGamer0620"><h2 className="text-4xl font-bold mb-2 pb-4 text-transparent bg-clip-text bg-custom-gradient">Join Our YouTube Channel!</h2></Link>
        <p className="text-2xl">Subscribe now for the latest videos and updates.</p>
      </div>
      <div>
        <Link to="https://www.youtube.com/@TheMrGamer0620">
        <img
          src={tmgl}  // Dummy image URL
          alt="YouTube Channel"
          className="w-40 h-40 rounded-lg object-cover"
        /></Link>
      </div>
    </div>
  );
};

export default JoinYouTube;
