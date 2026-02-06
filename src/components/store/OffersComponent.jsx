import React from "react";

const OffersComponent = () => {
  const data = [
    {
      title: "Epic Gaming Accessories | Enjoy Up to 55% Off",
      images: [
        "https://images.pexels.com/photos/6679651/pexels-photo-6679651.jpeg",  // Gaming Mouse
        "https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg",  // Gaming Headset
        "https://images.pexels.com/photos/1028685/pexels-photo-1028685.jpeg",  // Gaming Keyboard
        "https://images.pexels.com/photos/4260246/pexels-photo-4260246.jpeg",  // Gaming Controller
      ],
      tags: ["Gaming Mouse", "Gaming Headset", "Gaming Keyboard", "Gaming Controller"],
    },
    {
      title: "Next-Level Performance: Upgrade Your PC with These Top Picks",
      images: [
        "https://images.pexels.com/photos/3408745/pexels-photo-3408745.jpeg",  // Processor
        "https://images.pexels.com/photos/2397650/pexels-photo-2397650.jpeg",  // Graphics Card
        "https://images.pexels.com/photos/3408741/pexels-photo-3408741.jpeg",  // DDR5 RAM
        "https://images.pexels.com/photos/2646622/pexels-photo-2646622.jpeg",  // SSD
      ],
      tags: ["Processor", "Graphics card", "DDR5 RAM", "SSD"],
    },
    {
      title: "Top Gaming Brands: Unleash Peak Performance",
      images: [
        "https://images.pexels.com/photos/5077807/pexels-photo-5077807.jpeg",  // HyperX
        "https://images.pexels.com/photos/3408746/pexels-photo-3408746.jpeg",  // RedGear
        "https://images.pexels.com/photos/2397654/pexels-photo-2397654.jpeg",  // Razor
        "https://images.pexels.com/photos/3408740/pexels-photo-3408740.jpeg",  // Cosmic Byte
      ],
      tags: ["HyperX", "RedGear", "Razor", "Cosmic Byte"],
    },
    {
      title: "Future-Proof Your Gaming: Best PC Components to Boost Your Setup",
      images: [
        "https://images.pexels.com/photos/4260250/pexels-photo-4260250.jpeg",  // Mouse
        "https://images.pexels.com/photos/2676017/pexels-photo-2676017.jpeg",  // Keyboard
        "https://images.pexels.com/photos/3408748/pexels-photo-3408748.jpeg",  // Headset
        "https://images.pexels.com/photos/3408747/pexels-photo-3408747.jpeg",  // Console
      ],
      tags: ["Mouse", "Keyboard", "Headset", "Console"],
    },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6 p-4 mt-10">
      {data.map((item, index) => (
        <div
          key={index}
          className="bg-gray-900 shadow-md p-4 w-full sm:w-80 md:w-96 lg:w-80 xl:w-80 text-center"
        >
          <h2 className="text-xl font-semibold text-gray-200 mb-4 text-start">
            {item.title}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-2">
            {item.images.map((image, imgIndex) => (
              <div key={imgIndex} className="text-center">
                <img
                  src={image}
                  alt={`Image ${imgIndex + 1}`}
                  className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 object-cover mx-auto"
                />
                <p className="text-sm text-gray-500 hover:text-gray-200 mt-2">
                  {item.tags[imgIndex]}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OffersComponent;
