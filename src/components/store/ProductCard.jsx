import React from 'react';

const ProductCard = ({ product }) => {
  const { name, description, image, price, discount, rating } = product;

  const discountedPrice = price - (price * discount) / 100;

  return (
    <div className="relative h-full max-w-sm md:w-96 bg-gray-900 shadow-lg p-4 rounded-lg overflow-hidden hover:bg-gray-800">
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
          {discount}%
        </div>
      )}

      {/* Product Image */}
      <img src={image} alt={name} className="w-full h-48 object-cover" />

      {/* Product Details */}
      <div className="p-4 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-200">{name}</h2>
          <p className="text-sm text-gray-400 mt-1">{description}</p>
        </div>
        <div>
          {/* Stars and Price Side by Side */}
          <div className="mt-4 flex items-center justify-between">
            {/* Stars */}
            <div className="flex items-center">
              {Array.from({ length: 5 }, (_, i) => {
                const fullStar = i < Math.floor(rating);
                const halfStar = i === Math.floor(rating) && rating % 1 >= 0.5;

                if (fullStar) {
                  return (
                    <svg
                      key={i}
                      className="h-4 w-4 text-yellow-500"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  );
                }

                if (halfStar) {
                  return (
                    <svg
                      key={i}
                      className="h-4 w-4 text-yellow-500"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <defs>
                        <clipPath id={`half-star-${i}`}>
                          <rect x="0" y="0" width="12" height="24" />
                        </clipPath>
                      </defs>
                      <path
                        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                        fill="white"
                      />
                      <path
                        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                        fill="currentColor"
                        clipPath={`url(#half-star-${i})`}
                      />
                    </svg>
                  );
                }

                return (
                  <svg
                    key={i}
                    className="h-4 w-4 text-gray-300"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                );
              })}
            </div>

            {/* Price */}
            <div className="text-right">
              <span className="text-lg font-bold text-gray-300">
                ${discountedPrice.toFixed(2)}
              </span>
              {discount > 0 && (
                <span className="text-sm text-gray-500 line-through ml-2">
                  ${price.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <button className="mt-4 w-full bg-custom-gradient text-white py-2 px-4 rounded hover:opacity-80">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
