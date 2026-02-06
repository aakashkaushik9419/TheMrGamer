import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const BlogVideo = ({ head }) => {
  const { id } = useParams(); // Get the ID from the URL parameters
  const [youtubeLink, setYoutubeLink] = useState('');

  useEffect(() => {
    if (id) {
      // Fetch the YouTube link from the server based on the blog ID
      fetch(`https://themrgamer.com/api/fetch_video.php?id=${id}`)
        .then((response) => response.json())
        .then((data) => {
          if (data.youtube_link) {
            setYoutubeLink(data.youtube_link); // Use the fetched URL if it exists
          } else {
            console.error('Error fetching video link:', data.error || 'Invalid data structure.');
          }
        })
        .catch((error) => console.error('Fetch error:', error));
    } else {
      console.error('No blog ID provided in the URL.');
    }
  }, [id]); // Ensure the hook runs when 'id' changes

  return (
    <div className="text-center my-10">
      <h2 className="text-2xl text-gray-100 font-semibold mb-6">{head}</h2>
      <div className="max-w-4xl mx-auto">
        {youtubeLink ? (
          <iframe
            className="w-full aspect-video"
            src={youtubeLink} // Directly use the fetched YouTube URL
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
            title="YouTube video"
          ></iframe>
        ) : (
          <p className="text-gray-300">Loading video...</p>
        )}
      </div>
    </div>
  );
};

export default BlogVideo;
