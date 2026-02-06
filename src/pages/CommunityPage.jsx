import React from 'react';
import { Helmet } from "react-helmet-async"; // Import Helmet for SEO
import HeroComponent from '../components/HeroComponent';
import CallToAction from '../components/communitypage/CallToAction';
import HowToJoin from '../components/communitypage/HowToJoin';
import WhyJoinUs from '../components/communitypage/WhyJoinUs';

function CommunityPage() {

  return (
    <>
      {/* SEO and OG Meta Tags */}
      <Helmet>
        <title>Gaming Community | The Mr. Gamer</title>
        <meta
          name="description"
          content="Join The Mr. Gamer's ultimate gaming community! Connect with like-minded gamers, share your reviews, and shape the future of gaming."
        />
        <meta
          name="keywords"
          content="gaming community, join gamers, gaming forums, game reviews, connect with gamers, gaming enthusiasts"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Gaming Community | The Mr. Gamer" />
        <meta
          property="og:description"
          content="Become part of an epic gaming community. Meet other gamers, exchange reviews, and stay at the forefront of gaming trends!"
        />
        <meta
          property="og:image"
          content="https://themrgamer.com/assets/tmgl-B_KmKoA0.webp"
        />
        <meta
          property="og:url"
          content="https://themrgamer.com/CommunityPage"
        />
        <meta property="og:site_name" content="The Mr. Gamer" />
      </Helmet>

      {/* Page Content */}
      <HeroComponent
        heading="Join the Ultimate Gaming Community!"
        subheading="Connect with gamers, share reviews, and shape the gaming world."
        btn1="Join Discord Now"
        btn2="Learn More"
      />
      <WhyJoinUs />
      <HowToJoin />
      {/* <TestimonialsSection /> Uncomment if needed */}
      <CallToAction />
    </>
  );
}

export default CommunityPage;
