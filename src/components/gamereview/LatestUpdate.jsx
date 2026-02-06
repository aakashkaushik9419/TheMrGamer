import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const LatestUpdate = () => {
  const { id } = useParams(); // Get the game_id from the URL
  const [items, setItems] = useState([]); // Store the blog data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatTitleForURL = (title) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  };

  useEffect(() => {
    // Fetch data from PHP backend using game_id from the URL
    if (id) {
      axios
        .get(`https://themrgamer.com/api/blog_fetch.php?game_id=${id}`)
        .then((response) => {
          if (response.data && Array.isArray(response.data)) {
            setItems(response.data); // Set the fetched data to state
          } else if (response.data && response.data.error) {
            setError(response.data.error); // Set error message if there's an issue
          } else {
            setError("No blogs found for this game.");
          }
        })
        .catch((error) => {
          console.error("Error fetching blog data:", error);
          setError("Error fetching blog data.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="w-full py-4 ps-10 mt-10">
        <h2 className="text-4xl font-bold text-gray-100 mb-8">Latest Updates</h2>
        <p className="mt-4 text-gray-500">Loading blogs...</p>
      </div>
    );
  }
  if (items.length === 0) {
    return <p className="text-gray-300"> &nbsp;&nbsp;&nbsp;No Blogs or Updates available for this game.</p>;
  }
  if (error) {
    return (
      <div className="w-full py-4 ps-10 mt-10">
        <h2 className="text-4xl font-bold text-gray-100 mb-8">Latest Updates</h2>
        <p className="mt-4 text-gray-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full py-4 ps-10 mt-10">
      <h2 className="text-4xl font-bold text-transparent bg-custom-gradient bg-clip-text mb-8">Latest Updates</h2>
      <div className="flex overflow-x-auto space-x-6 pb-4 mb-6 custom-scrollbar">
        <div className="flex gap-4">
          {items.map((item) => (
            <Link
              key={item.id}
              to={`/BlogPage/${item.id}/${formatTitleForURL(item.main_title)}`} // Linking to BlogPage/:id
              className="flex-none w-64 bg-white rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105"
            >
              <div className="aspect-w-16 aspect-h-9">
                <img
                  src={`https://themrgamer.com/uploads/${item.thumbnail}`}
                  alt={item.main_title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">{item.main_title}</h3>
                <p className="text-sm text-gray-500">Published: {item.date_published}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestUpdate;
