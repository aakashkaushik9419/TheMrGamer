import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { title, description, imageUrl, discount, rating, price, script } = product;

  // Truncate description to a maximum of 100 characters
  const truncateDescription = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
  };

  return (
    <div className="relative h-full max-w-sm md:w-96 bg-gray-900 shadow-lg p-4 rounded-lg overflow-hidden hover:bg-gray-800">
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
          {discount}%
        </div>
      )}

      {/* Product Image */}
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />

      {/* Product Details */}
      <div className="p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-200">{truncateDescription(title, 20)}</h2>
          <p className="text-sm text-gray-400 mt-1">{truncateDescription(description, 100)}</p>
        </div>
        <div>
          {/* Rating and Price */}
          <div className="mt-4 flex items-center justify-between">
            {/* Rating Stars */}
            <div className="flex items-center">
              {Array.from({ length: 5 }, (_, i) => {
                const fullStar = i < Math.floor(rating);
                const halfStar = i === Math.floor(rating) && rating % 1 >= 0.5;

                if (fullStar) return <div key={i} className="h-4 w-4 text-yellow-500">★</div>;
                if (halfStar) return <div key={i} className="h-4 w-4 text-yellow-500">☆</div>;
                return <div key={i} className="h-4 w-4 text-gray-300">★</div>;
              })}
            </div>

            {/* Price */}
            <div className="text-right">
              <span className="text-lg font-bold text-gray-300">Rs.{price}</span>
            </div>
          </div>

          {/* Buy Now Button */}
          <Link
            to={script}
            className="mt-4 w-full bg-custom-gradient text-white py-2 px-4 rounded hover:opacity-80 text-center block"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
};

const PopularProducts = ({ selectedCategory }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://themrgamer.store/api/fetch_products.php');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((product) => product.category === selectedCategory)
    : products;

  return (
    <div className="flex flex-wrap gap-6 justify-center mt-10">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      {filteredProducts.length === 0 && (
        <div className="text-gray-300 text-xl">No products found for the selected category.</div>
      )}
    </div>
  );
};

export default PopularProducts;
