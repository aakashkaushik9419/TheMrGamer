import React, { useState } from 'react';
import LoginForm from './LoginForm';

function Login() {
  const [showLoginForm, setShowLoginForm] = useState(true);

  return (
    <>
      {/* Uncomment these sections when needed */}
      {/* <HeroSection
        overlayTitle="Welcome to The Mr. Gamer"
        overlayText="Your Ultimate Destination for Honest & Insightful Game Reviews, News, and Gaming Trends"
      />
      <TrendingGames />
      <FunZone />
      <GameCategories />
      <GameVideo head="Get review of the latest games." />
      <SubscriptionLetter /> */}


      {/* Show Login Form only if `showLoginForm` is true */}
      {showLoginForm && <LoginForm onClose={() => setShowLoginForm(false)} />}
    </>
  );
}

export default Login;
