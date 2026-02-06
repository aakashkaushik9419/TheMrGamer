import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const SystemRequirements = ({ minRequirements, recRequirements }) => {
  return (
    <div className="flex flex-col md:p-10 pb-0">
     &nbsp;&nbsp;&nbsp; <h1 className="text-4xl font-bold mb-6 text-transparent bg-custom-gradient bg-clip-text">System Requirements</h1>

      <div className="w-full md:w-max bg-gray-950 p-6 rounded-lg shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-4 text-transparent bg-custom-gradient bg-clip-text">Minimum System Requirements</h2>
        <ul className="list-disc pl-5 text-gray-400">
          {minRequirements.map((req, index) => (
            <li key={index}>{req}</li>
          ))}
        </ul>
      </div>

      <div className="w-full md:w-max bg-gray-950 p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-transparent bg-custom-gradient bg-clip-text">Recommended System Requirements</h2>
        <ul className="list-disc pl-5 text-gray-400">
          {recRequirements.map((req, index) => (
            <li key={index}>{req}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const GameRequirements = () => {
  const { id } = useParams(); // Retrieve game ID from URL
  const [minRequirements, setMinRequirements] = useState([]);
  const [recRequirements, setRecRequirements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequirements = async () => {
      try {
        const response = await axios.get(
          `https://themrgamer.com/api/get_system_requirements.php?id=${id}`
        );

        const data = response.data;
        setMinRequirements(data.minRequirements || []);
        setRecRequirements(data.recRequirements || []);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching system requirements:", error);
        setLoading(false);
      }
    };

    fetchRequirements();
  }, [id]);

  return loading ? (
    <p className="text-center text-gray-500">Loading system requirements...</p>
  ) : (
    <SystemRequirements minRequirements={minRequirements} recRequirements={recRequirements} />
  );
};

export default GameRequirements;
