// SearchBar.jsx
import React from "react";

const SearchBar = () => {
  return (
      <div className="p-10 w-full h-24 absolute top-0 left-1/2 transform -translate-x-1/2 mt-14 md:mt-3 md:p-0 w-full max-w-md z-50">
        <div className="flex items-center bg-gray-900 border border-orange-700 rounded-md shadow-md">
          <input
            type="text"
            placeholder="Search..."
            className="w-full px-4 py-2 bg-transparent focus:outline-none text-gray-200 focus:ring-2 focus:ring-orange-700"
          />
          <button className="px-4 py-2 bg-custom-gradient text-white font-semibold rounded-r-md hover:opacity-50 transition duration-200">
            Search
          </button>
        </div>
      </div>
  );
};

export default SearchBar;
