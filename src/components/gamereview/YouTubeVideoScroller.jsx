import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const YouTubeVideoScroller = () => {
  const { id } = useParams(); // Get game ID from the URL
  const [videoLinks, setVideoLinks] = useState([]); // Store YouTube video links
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      // Fetch YouTube video links for the specified game ID
      axios
        .get(`https://themrgamer.com/api/get_youtube_videos.php?game_id=${id}`)
        .then((response) => {
          if (response.data && Array.isArray(response.data)) {
            const validVideoLinks = response.data.filter((entry) => entry.youtube_link);
            if (validVideoLinks.length > 0) {
              setVideoLinks(validVideoLinks);
            } else {
              setError("No valid YouTube video links found.");
            }
          } else {
            setError("No videos found for this game.");
          }
        })
        .catch((error) => {
          console.error("Error fetching YouTube links:", error);
          setError("Error fetching YouTube links.");
        })
        .finally(() => {
          setLoading(false); // Turn off loading state
        });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto my-8">
        <h2 className="text-3xl font-bold mb-10 text-transparent bg-custom-gradient bg-clip-text text-center md:text-left">
          YouTube Video Gallery
        </h2>
        <p className="mt-4 text-gray-500 text-center">Loading videos...</p>
      </div>
    );
  }

  if (error || !videoLinks || videoLinks.length === 0) {
    return (
      <div className="container mx-auto my-8">
        <h2 className="text-3xl font-bold mb-10 text-transparent bg-custom-gradient bg-clip-text text-center md:text-left">
          YouTube Video Gallery
        </h2>
        <p className="mt-4 text-gray-500 text-center">
          {error || "No videos available for this game."}
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto my-8">
      <h2 className="text-3xl font-bold mb-10 text-transparent bg-custom-gradient bg-clip-text text-center md:text-left">
        YouTube Video Gallery
      </h2>
      <div className="flex overflow-x-scroll space-x-4 pb-4 custom-scrollbar">
        {videoLinks.map((video, index) => (
          <div key={index} className="flex-shrink-0 w-72">
            <iframe
              width="100%"
              height="315"
              src={video.youtube_link} // Directly using the youtube_link returned from DB
              title={`YouTube video player ${index + 1}`}
              frameBorder="0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
};

export default YouTubeVideoScroller;
