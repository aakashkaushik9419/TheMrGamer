import React, { useState } from 'react';
import CategoryButtons from './CategoryButtons';
import PopularProducts from './PopularProducts';

const ProductPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-100">
      {/* Category Buttons */}
      <CategoryButtons onCategoryClick={handleCategoryClick} />

      {/* Products */}
      <PopularProducts selectedCategory={selectedCategory} />
    </div>
  );
};

export default ProductPage;
