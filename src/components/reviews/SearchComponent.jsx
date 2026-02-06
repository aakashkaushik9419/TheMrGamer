import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchComponent = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      navigate(`/search/${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-gray-950 mt-28">
      <h1 className="text-4xl font-semibold text-center text-transparent bg-custom-gradient bg-clip-text mb-4">Search Your Game</h1>
      <p className="text-lg text-gray-400 text-center mb-6">Use the search bar below to find what you're looking for.</p>

      <div className="flex justify-center space-x-2">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown} // Added event listener for Enter key
          placeholder="Search..."
          className="px-4 py-2 w-3/4 bg-gray-900 text-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-700"
        />
        <button
          onClick={handleSearchSubmit}
          className="px-4 py-2 bg-custom-gradient text-white rounded-md hover:bg-custom-gradient transition"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchComponent;
