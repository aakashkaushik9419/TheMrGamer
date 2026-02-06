import React from 'react';
import consoleImg from '../../assets/Category_images/1.png';
import monitorImg from '../../assets/Category_images/2.png';
import routerImg from '../../assets/Category_images/3.png';
import graphicsCardImg from '../../assets/Category_images/4.png';
import laptopImg from '../../assets/Category_images/5.png';
import cpuImg from '../../assets/Category_images/6.png';
import gamingFurnitureImg from '../../assets/Category_images/7.png';
import gamingAccessoriesImg from '../../assets/Category_images/8.png';

const CategoryButtons = ({ onCategoryClick }) => {
  const categories = [
    { name: 'Console', image: consoleImg },
    { name: 'Monitor', image: monitorImg },
    { name: 'Router', image: routerImg },
    { name: 'Graphic Cards', image: graphicsCardImg },
    { name: 'Laptop', image: laptopImg },
    { name: 'CPU', image: cpuImg },
    { name: 'Gaming Furniture', image: gamingFurnitureImg },
    { name: 'Gaming Accessories', image: gamingAccessoriesImg },
  ];

  return (
    <div className="min-h-max mt-10 flex flex-col items-center justify-center">
      <h1 className="ml-10 text-5xl font-bold mb-6 text-gray-100">Shop by Category</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 max-w-4xl">
        {categories.map((category, index) => (
          <button
            key={index}
            className="flex flex-col items-center justify-center p-4 bg-gray-950 rounded-lg shadow-md hover:shadow-lg duration-400 hover:bg-gray-800 hover:scale-105 border-gray-800 border-2"
            onClick={() => onCategoryClick(category.name)}
          >
            <div className="mb-2">
              <img src={category.image} alt={category.name} className="bg-custom-gradient h-40 rounded-lg" />
            </div>
            <span className="text-lg font-medium text-gray-200">{category.name}</span>
          </button>
        ))}
        {/* Button to reset filter */}
        {/*<button
          className="col-span-2 md:col-span-4 text-gray-200 text-lg font-semibold mt-4 bg-red-500 px-4 py-2 rounded shadow-lg hover:bg-red-400"
          onClick={() => onCategoryClick('')}
        >
          Show All Products
        </button>*/}
      </div>
    </div>
  );
};

export default CategoryButtons;
