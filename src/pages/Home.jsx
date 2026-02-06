import React from 'react';
import FunZone from '../components/home/FunZone';
import GameCategories from '../components/home/GameCategories';
import GameReviews from '../components/home/GameReviews';
import HeroSection from '../components/home/HeroSection';
import SubscriptionLetter from '../components/home/SubscriptionLetter';
import TrendingGames from '../components/home/TreandingGames';


function Home() {

  return (
    <>
    <HeroSection
     overlayTitle="Welcome to The Mr. Gamer"
     overlayText="Your Ultimate Destination for Honest & Insightful Game Reviews, News, and Gaming Trends"
    />
    <TrendingGames/>
    <FunZone/>
    <GameCategories/>
    <GameReviews/>
    <SubscriptionLetter/>
    </>
  )
}

export default Home
