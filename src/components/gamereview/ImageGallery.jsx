import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ImageGallery = () => {
  const { id } = useParams(); // Retrieve the game ID from the URL
  const [images, setImages] = useState([]); // Store images from the database
  const [loading, setLoading] = useState(true); // Track loading state
  const [fullscreenImage, setFullscreenImage] = useState(null); // Track which image is open in fullscreen

  // Fetch images from the backend
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(
          `https://themrgamer.com/api/get_game_details.php?id=${id}`
        );
        const data = response.data;

        // Extract gameplay images from the response
        const gameplayImages = [];
        for (let i = 1; i <= 5; i++) {
          const imageKey = `gameplay_image_${i}`;
          if (data[imageKey]) {
            gameplayImages.push({
              src: `https://themrgamer.com/uploads/${data[imageKey]}`,
              alt: `Gameplay Image ${i}`,
            });
          }
        }

        setImages(gameplayImages);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching game details:", error);
        setLoading(false);
      }
    };

    fetchImages();
  }, [id]);

  return (
    <div className="p-10">
      {loading ? (
        <p className="text-center text-gray-500">Loading gameplay images...</p>
      ) : images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-md hover:scale-105 transform transition duration-300"
              onClick={() => setFullscreenImage(image)}
            >
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover cursor-pointer"
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No gameplay images available.</p>
      )}

      {/* Fullscreen Modal */}
      {fullscreenImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-50"
          onClick={() => setFullscreenImage(null)}
        >
          <img
            src={fullscreenImage.src}
            alt={fullscreenImage.alt}
            className="max-w-full max-h-full object-contain"
          />
          <button
            className="absolute top-4 right-4 text-white text-3xl font-bold"
            onClick={() => setFullscreenImage(null)}
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
