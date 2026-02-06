import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const formatTitleForURL = (title) => {
  return title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

// Individual DataCard component
const DataCard = ({ image, title, description, link, date }) => {
  return (
    <div className="themed-card flex flex-col items-center min-w-full rounded-lg shadow-lg p-4 space-y-4 mb-6">
      <img
        src={`https://themrgamer.com/uploads/${image}`}
        alt={title}
        className="w-full object-cover rounded-md"
      />
      <h3 className="text-3xl font-semibold self-start">
        {title}
      </h3>
      <p className="text-base">{description}</p>
      <div className="flex items-center justify-between space-x-4 w-full">
        <Link
          to={link}
          className="text-center bg-custom-gradient text-white py-1 px-4 rounded-lg hover:opacity-80 transition"
        >
          Visit Complete Page
        </Link>
        <p className="mt-4 mx-4 px-4 py-2 bg-transparent border font-semibold rounded-lg hover:bg-white hover:text-[#fa0e5f]">
          {new Date(date).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

// BigCards Component
const BigCards = () => {
  const [data, setData] = useState([]);
  const [visibleArticles, setVisibleArticles] = useState(2); // Initial number of articles to show
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch("https://themrgamer.com/api/database.php");
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const result = await response.json();
        setData(result);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError(true);
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Something went wrong. Please try again later.</p>;
  }

  if (data.length === 0) {
    return <p className="text-gray-500 text-base">Articles not uploaded by the admin.</p>;
  }

  const handleShowMore = () => {
    setVisibleArticles((prev) => prev + 2); // Increment articles by 2
  };

  return (
    <div className="hidden md:block flex flex-col items-center p-2 w-2/3">
      {data.slice(0, visibleArticles).map((item) => (
        <DataCard
          key={item.id}
          image={item.main_image}
          title={item.main_title}
          description={item.blog_description.slice(0, 150) + "..."}
          link={`/BlogPage/${item.id}/${formatTitleForURL(item.main_title)}`}
          date={item.date || item.date_published || "N/A"}
        />
      ))}

      {visibleArticles < data.length && (
        <button
          onClick={handleShowMore}
          className="mt-4 mx-4 px-4 py-2 bg-transparent border border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[#fa0e5f]"
        >
          Show More
        </button>
      )}
    </div>
  );
};

export default BigCards;
