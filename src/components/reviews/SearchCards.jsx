import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const formatTitleForURL = (title) => {
  return title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

const DataCard = ({ image, title, date, link }) => {
  return (
    <div className="flex items-center justify-between w-full rounded-lg bg-gray-900 shadow-sm p-4 space-x-4 mb-6">
      <img
        src={`https://themrgamer.com/uploads/${image}`}
        alt={title}
        className="w-16 h-16 object-cover rounded-md"
      />
      <div className="flex flex-col justify-between flex-1">
        <h3 className="text-lg font-semibold text-gray-200">{title}</h3>
        <div className="flex items-center justify-between space-x-4 mt-2">
          <Link
            to={link}
            className="text-center bg-custom-gradient text-white py-1 px-4 rounded-lg hover:bg-blue-600 transition"
          >
            Visit
          </Link>
          <p className="text-sm text-gray-500">{date}</p>
        </div>
      </div>
    </div>
  );
};

const SearchCards = () => {
  const { query } = useParams();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('https://themrgamer.com/api/articles.php')
      .then((response) => {
        if (response.data.success) {
          setData(response.data.data);
        } else {
          setError('Failed to fetch data');
        }
      })
      .catch(() => {
        setError('An error occurred while fetching data');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredData = data.filter((item) => {
    const searchTerm = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(searchTerm) ||
      item.description?.toLowerCase().includes(searchTerm)
    );
  });

  if (loading)
    return (
      <div
        className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-800"
        style={{
          backgroundImage: `url('https://themrgamer.com/background.png')`, // Replace with your background image URL
          backgroundSize: 'cover',
          backgroundBlendMode: 'overlay',
        }}
      >
        <p className="text-gray-400 text-lg">
          Fetching search results for "<span className="text-white">{query}</span>"...
        </p>
      </div>
    );

  if (error)
    return (
      <div
        className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-black to-gray-800"
        style={{
          backgroundImage: `url('https://themrgamer.com/background.png')`,
          backgroundSize: 'cover',
          backgroundBlendMode: 'overlay',
        }}
      >
        <p className="text-red-500 text-lg">Error: {error}</p>
      </div>
    );

  return (
    <div
      className="flex flex-col items-center justify-start min-h-screen pt-24 bg-gradient-to-br from-purple-900 via-black to-gray-800 p-6"
      style={{
        backgroundImage: `url('https://wallpapers.com/images/hd/4k-gaming-background-kxkj1h3ze99j3pkq.jpg')`,
        backgroundSize: 'cover',
        backgroundBlendMode: 'overlay',
      }}
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-red-500">
          Results Found for "{query}"
        </h2>
        <p className="text-gray-300 text-lg mt-2">
          Explore your favorite games and dive into thrilling reviews!
        </p>
      </div>
      {filteredData.length > 0 ? (
        <div className="flex flex-wrap justify-center items-center w-full max-w-4xl gap-4">
          {filteredData.map((item, index) => (
            <DataCard
              key={index}
              image={item.image}
              title={item.title}
              date={new Date(item.created_at).toLocaleDateString()}
              link={`/GameReview/${item.id}/${formatTitleForURL(item.title)}`}
            />
          ))}
        </div>
      ) : (
        <div className="text-center mt-10">
          <p className="text-gray-300 text-2xl font-bold mb-2">No Results Found</p>
          <p className="text-gray-400 text-lg">
            Sorry, we couldn't find any matches for "
            <span className="text-white font-semibold">{query}</span>".
          </p>
          <p className="text-gray-400">
            Please try refining your search or explore other sections of our site.
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchCards;
