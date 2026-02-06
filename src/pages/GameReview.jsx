import React from 'react';
import { Outlet } from "react-router-dom";
import HeroSection from '../components/gamereview/HeroSection';
import LatestUpdate from '../components/gamereview/LatestUpdate';
import GameplayComponent from '../components/gamereview/GameplayComponent';
import ImageGallery from '../components/gamereview/ImageGallery';
import TipsAndTricks from '../components/gamereview/TipsAndTricks';
import YouTubeVideoScroller from '../components/gamereview/YouTubeVideoScroller';
import GameRequirements from '../components/gamereview/GameRequirements';




function GameReview() {

  return (
    <>
    <HeroSection/>
    <LatestUpdate/>
    <GameplayComponent 
      title="Gameplay" 
      description="Experience thrilling action and adventure in this game!" 
    />
    <ImageGallery />
    <GameRequirements/>
    <TipsAndTricks/>
    <YouTubeVideoScroller/>
    </>
  )
}

export default GameReview