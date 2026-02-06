import axios from "axios";
import React, { useEffect, useState } from "react";

const AdminPanel = () => {
  const [games, setGames] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null); // For image upload
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    axios.get("http://themrgamer.great-site.net/api/fetch_games.php").then((res) => {
      setGames(res.data);
    });
  }, [refresh]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("image", image);

    axios
      .post("http://themrgamer.great-site.net/api/add_game.php", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then(() => {
        setRefresh(!refresh);
        setTitle("");
        setCategory("");
        setImage(null);
        alert("Game added successfully!");
      })
      .catch((err) => {
        alert("Error adding game!");
        console.error(err);
      });
  };

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
      <div className="mb-6">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block font-medium text-gray-700">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="block w-full border-gray-300 rounded-lg p-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium text-gray-700">Category</label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="block w-full border-gray-300 rounded-lg p-2"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block font-medium text-gray-700">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="block w-full border-gray-300 rounded-lg p-2"
              required
            />
            <p className="text-gray-600 text-sm mt-1">
              Only images with 150x150 dimensions are allowed.
            </p>
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg"
          >
            Add Game
          </button>
        </form>
      </div>
      <h2 className="text-xl font-medium text-gray-800 mb-3">Game List</h2>
      <ul className="bg-white p-4 shadow rounded-lg">
        {games.map((game) => (
          <li
            key={game.id}
            className="flex items-center justify-between py-2 border-b"
          >
            <div>
              <h3 className="font-bold">{game.title}</h3>
              <p>{game.category}</p>
            </div>
            <img
              src={`http://themrgamer.great-site.net/uploads/${game.image}`}
              alt={game.title}
              className="w-16 h-16 rounded"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;
