import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// Helper function to format the title for the URL
const formatTitleForURL = (title) => {
  return title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

const DataCard = ({ image, title, date, link }) => {
  return (
    <div className="themed-card flex items-center justify-between w-full rounded-lg shadow-sm p-4 space-x-4 mb-6">
      {/* Image on the left */}
      <img 
        src={`https://themrgamer.com/uploads/${image}`} 
        alt={title} 
        className="w-16 h-16 object-cover rounded-md" 
      />

      {/* Content on the right */}
      <div className="flex flex-col justify-between flex-1">
        {/* Title */}
        <h3 className="text-lg font-semibold">{title}</h3>

        {/* Button and Date Published side by side */}
        <div className="flex items-center justify-between space-x-4 mt-2">
          {/* Button */}
          <Link
            to={link}
            className="text-center bg-custom-gradient text-white py-1 px-4 rounded-lg hover:opacity-80 transition"
          >
            Visit
          </Link>

          {/* Date Published */}
          <p className="text-sm">{date}</p>
        </div>
      </div>
    </div>
  );
};

const SmallCards = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from API
  useEffect(() => {
    axios
      .get('https://themrgamer.com/api/articles.php')
      .then((response) => {
        if (response.data.success) {
          setData(response.data.data);
        } else {
          setError(response.data.message || 'Failed to fetch data');
        }
      })
      .catch(() => {
        setError('An error occurred while fetching data');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="flex flex-col items-center p-2 w-full md:w-1/3">
      {data.map((item, index) => (
        <DataCard 
          key={index}
          image={item.image}
          title={item.title}
          date={new Date(item.created_at).toLocaleDateString()}
          link={`/GameReview/${item.id}/${formatTitleForURL(item.title)}`}
        />
      ))}
    </div>
  );
};

export default SmallCards;
