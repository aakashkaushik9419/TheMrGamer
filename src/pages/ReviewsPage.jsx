import React from 'react';
import { Helmet } from "react-helmet-async"; // Import Helmet for SEO
import BigCards from '../components/reviews/BigCards';
import SearchComponent from '../components/reviews/SearchComponent';
import SmallCards from '../components/reviews/SmallCards';

function ReviewsPage() {
  return (
    <>
      {/* SEO and OG Meta Tags */}
      <Helmet>
        <title>Game Reviews | Honest and Insightful Reviews on The Mr. Gamer</title>
        <meta
          name="description"
          content="Explore in-depth and insightful reviews on the latest games at The Mr. Gamer. Make informed choices and stay updated on trending games."
        />
        <meta
          name="keywords"
          content="game reviews, latest games, video game insights, trending games, gaming blogs, honest gaming reviews, best games to play"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Game Reviews | Honest and Insightful Reviews on The Mr. Gamer" />
        <meta
          property="og:description"
          content="Find honest, detailed reviews on trending games and stay updated with gaming insights at The Mr. Gamer."
        />
        <meta
          property="og:image"
          content="https://themrgamer.com/assets/tmgl-B_KmKoA0.webp" // Replace with a valid image URL
        />
        <meta
          property="og:url"
          content="https://themrgamer.com/ReviewsPage"
        />
        <meta property="og:site_name" content="The Mr. Gamer" />
      </Helmet>

      {/* Page Content */}
      <SearchComponent />
      <div className='w-full flex justify-center md:gap-10 md:p-20'>
        <BigCards />
        <SmallCards />
      </div>
    </>
  );
}

export default ReviewsPage;
