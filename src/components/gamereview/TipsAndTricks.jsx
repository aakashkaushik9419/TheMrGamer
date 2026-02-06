import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const TipsAndTricks = () => {
  const { id } = useParams(); // Get game ID from URL
  const [tips, setTips] = useState([]); // Store the tips_tricks array

  useEffect(() => {
    if (id) {
      // Fetch the game details based on ID
      axios
        .get(`https://themrgamer.com/api/get_game_details.php?id=${id}`)
        .then((response) => {
          if (response.data && response.data.tips_tricks) {
            setTips(response.data.tips_tricks.split('\n') || []); // Assuming tips_tricks are separated by new lines
          }
        })
        .catch((error) => {
          console.error("Error fetching tips and tricks:", error); // Handle error
        });
    }
  }, [id]);

  if (tips.length === 0) {
    return <p className="text-gray-300">No tips and tricks available for this game.</p>;
  }

  return (
    <div className="p-10 bg-gray-950 text-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-transparent bg-custom-gradient bg-clip-text mb-8">Game Tips and Tricks</h2>
      <div className="space-y-4">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="bg-gray-900 p-4 rounded-lg cursor-pointer hover:bg-gray-800"
          >
            <h3 className="text-xl font-semibold">{tip}</h3> {/* Displaying the individual tip */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TipsAndTricks;
