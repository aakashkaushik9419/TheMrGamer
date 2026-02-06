import React from 'react';
import { Helmet } from 'react-helmet-async'; // Import Helmet for SEO
import FAQSection from '../components/aboutus/FAQSection';
import HeroComponent from '../components/aboutus/HeroComponent';
import ImageGrid from '../components/aboutus/ImageGrid';
import ImageSwitcher from '../components/aboutus/ImageSwitcher';
import JoinCommunity from '../components/aboutus/JoinCommunity';
import StickyLayout from '../components/aboutus/Stickylayout';

function AboutUs() {
  return (
    <>
      {/* SEO and OG Meta Tags */}
      <Helmet>
        <title>About Us | The Mr. Gamer</title>
        <meta
          name="description"
          content="Learn more about The Mr. Gamer - our mission, values, and community for honest and insightful game reviews, news, and gaming trends."
        />
        <meta
          name="keywords"
          content="About The Mr. Gamer, gaming community, game reviews, gaming trends, gaming blogs, The Mr. Gamer team, join the community"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About Us | The Mr. Gamer" />
        <meta
          property="og:description"
          content="Join The Mr. Gamer community and explore our mission and values for delivering honest gaming reviews, news, and trends."
        />
        <meta
          property="og:image"
          content="https://themrgamer.com/assets/tmgl-B_KmKoA0.webp" // Replace with the correct URL of an image representing the "About Us" page
        />
        <meta property="og:url" content="https://themrgamer.com/AboutUs" />
        <meta property="og:site_name" content="The Mr. Gamer" />
      </Helmet>

      {/* Page Components */}
      <HeroComponent />
      <ImageGrid />
      <JoinCommunity />
      <ImageSwitcher />
      <StickyLayout />
      <FAQSection />
    </>
  );
}

export default AboutUs;
