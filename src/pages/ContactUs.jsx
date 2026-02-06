import React from 'react';
import { Helmet } from 'react-helmet-async'; // Import Helmet for SEO
import ContactForm from '../components/contactus/ContactForm';
import ContactHero from '../components/contactus/ContactHero';
import JoinYouTube from '../components/contactus/JoinYoutube';
import Steps from '../components/contactus/Steps';

function ContactUs() {
  return (
    <>
      {/* SEO and OG Meta Tags */}
      <Helmet>
        <title>Contact Us | The Mr. Gamer</title>
        <meta
          name="description"
          content="Get in touch with The Mr. Gamer team for inquiries, partnerships, and collaborations. Your feedback is valuable to us!"
        />
        <meta
          name="keywords"
          content="Contact The Mr. Gamer, gaming queries, gaming collaborations, partnerships, gaming feedback"
        />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact Us | The Mr. Gamer" />
        <meta
          property="og:description"
          content="Reach out to The Mr. Gamer for any inquiries, feedback, or partnership opportunities. We’d love to hear from you!"
        />
        <meta
          property="og:image"
          content="https://themrgamer.com/assets/tmgl-B_KmKoA0.webp" // Replace with a representative image URL
        />
        <meta property="og:url" content="https://themrgamer.com/ContactUs" />
        <meta property="og:site_name" content="The Mr. Gamer" />
      </Helmet>

      {/* Page Components */}
      <ContactHero />
      <Steps />
      <ContactForm />
      <hr className="mx-auto opacity-70" style={{ width: '80vw' }} />
      <JoinYouTube />
    </>
  );
}

export default ContactUs;
