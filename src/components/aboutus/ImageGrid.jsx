import React, { useEffect, useState } from "react";
import "./ImageGrid.css";

const Slider = ({ images, width, height, reverse }) => {
  return (
    <div
      className="slider"
      style={{
        "--width": `${width}px`,
        "--height": `${height}px`,
        "--quantity": images.length,
      }}
      reverse={reverse ? "true" : "false"}
    >
      <div className="list">
        {images.map((image, index) => (
          <div
            className="item"
            style={{ "--position": index + 1 }}
            key={index}
          >
            <img
              src={image}
              alt={`Slider ${index + 1}`}
              // Removed onError handler
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const ImageGrid = () => {
  const [slider2Images, setSlider2Images] = useState([]);

  useEffect(() => {
    const fetchSlider2Images = async () => {
      try {
        const response = await fetch("https://themrgamer.com/api/fetch_images.php");
        const data = await response.json();
        console.log("Fetched Images Data:", data);

        // Validate if the response is an array of image paths
        if (Array.isArray(data) && data.length > 0) {
          const validImages = data.map((item) => `https://themrgamer.com/uploads/${item.image}`);
          setSlider2Images(validImages);
        } else {
          console.error("Invalid API response for slider2Images:", data);
        }
      } catch (error) {
        console.error("Error fetching slider2Images:", error);
      }
    };

    fetchSlider2Images();
  }, []); // Empty dependency array to run the fetch only once when the component mounts

  return (
    <div className="pt-20 pb-20">
      <Slider images={slider2Images} width={200} height={200} reverse={true} />
    </div>
  );
};

export default ImageGrid;
