import React from 'react';
import { Helmet } from 'react-helmet-async';
import videoSrc from '../../assets/Hero.mp4';

const HeroSection = ({ overlayTitle, overlayText }) => {
  return (
    <>
      {/* SEO Meta Tags */}
      <Helmet>
        <title>The Mr. Gamer | Your Ultimate Destination for Honest & Insightful Game Reviews, News, and Gaming Trends</title>
        <meta
          name="description"
          content="Your Ultimate Destination for Honest & Insightful Game Reviews, News, and Gaming Trends"
        />
        <meta
          name="keywords"
          content="Gaming reviews, best games, game news, The Mr. Gamer, video game insights, trending gaming, gaming blogs, honest reviews, gamer trends"
        />
      </Helmet>

      <div className="relative h-screen w-full overflow-hidden" style={{ height: '80vh' }}>
        {/* Video Background */}
        <video
          className="absolute top-0 left-0 min-w-full min-h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(3,7,18,1)] via-[rgba(3,7,18,0)] to-transparent flex flex-col items-center justify-center px-4">
          <h1 className="text-white text-4xl md:text-6xl font-bold text-center mb-4">
            {overlayTitle}
          </h1>
          <p className="text-white text-xl md:text-2xl text-center max-w-2xl">
            {overlayText}
          </p>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
