import React, { useState } from 'react';
import active from "../../assets/Logo_The_Mr_Gamer.png";

const ImageSwitcher = () => {
  const [activeImage, setActiveImage] = useState('https://via.placeholder.com/300?text=Image+1');

  const images = [
    {
      id: 1,
      text: 'Latest Game Releases',
      description: 'Get access to reviews, ratings, and recommendations.',
      url: 'https://via.placeholder.com/300?text=Image+1',
    },
    {
      id: 2,
      text: 'Expert Reviews',
      description: 'Read in-depth reviews from our expert team.',
      url: 'https://via.placeholder.com/300?text=Image+2',
    },
    {
      id: 3,
      text: 'Stay Updated',
      description: 'Discover the latest game releases and updates.',
      url: 'https://via.placeholder.com/300?text=Image+3',
    },
  ];

  return (
    <div className="flex flex-col md:flex-row p-4 h-[100vh] items-center justify-center">
      {/* Left Div */}
      <div className="w-1/2 flex items-center justify-center">
        <img src={active} alt="Active" className="rounded-lg shadow-lg" />
      </div> 

      {/* Right Div */}
      <div className="w-full md:w-1/2 flex flex-col gap-4 items-start tg-imgswitch-right">
        {images.map((image) => (
          <div
            key={image.id}
            className="w-full md:w-max flex flex-col gap-2 justify-center mt-4 p-4 cursor-pointer rounded-lg shadow-md tg-imgswitch-card hover:scale-105 transition-transform hover:border-s-2"
            onClick={() => setActiveImage(image.url)}
          >
            <h2 className="text-2xl font-bold tg-imgswitch-title">{image.text}</h2>
            <p className="text-lg tg-imgswitch-desc text-left">{image.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageSwitcher;
