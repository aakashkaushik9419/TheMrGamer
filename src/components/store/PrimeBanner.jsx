import React from 'react';
import { Link } from 'react-router-dom';

const PrimeBanner = () => {
  return (
    <div className="bg-custom-gradient text-white p-6 sm:p-8 md:p-10 md:mt-24 md:mb-24 rounded-lg shadow-lg flex flex-col sm:flex-row justify-center items-center max-w-4xl mx-auto">
      <div className="text-center sm:text-left">
        <h2 className="text-3xl sm:text-4xl font-semibold">Get Amazon Prime Membership</h2>
        <p className="mt-4 text-base sm:text-lg">Enjoy exclusive benefits, fast delivery, and more. Sign up today!</p>
      </div>
      <Link to="https://www.amazon.in/tryprime?tag=themrgamer-21" className="bg-black text-white py-3 px-8 sm:py-4 sm:px-10 ml-0 sm:ml-8 mt-4 sm:mt-0 rounded-lg font-bold text-lg sm:text-xl hover:bg-gray-800 transition duration-300">
        Join Now
      </Link>
    </div>
  );
};

export default PrimeBanner;
