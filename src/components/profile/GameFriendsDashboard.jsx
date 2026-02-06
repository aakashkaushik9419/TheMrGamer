import axios from 'axios';
import { useEffect, useState } from 'react';

const GameFriendsDashboard = ({ friends = [] }) => {
  const [activeTab, setActiveTab] = useState('games');
  const [searchQuery, setSearchQuery] = useState('');
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get('https://themrgamer.com/api/articles.php')
      .then((response) => {
        if (response.data.success) {
          setGames(response.data.data);
        } else {
          setError(response.data.message || 'Failed to fetch games');
        }
      })
      .catch(() => {
        setError('An error occurred while fetching games');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredGames = games.filter(game =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-2xl mt-4 rounded-xl shadow-lg overflow-hidden">
      <div className="flex border-t border-gray-200">
        <button
          onClick={() => setActiveTab('games')}
          className={`flex-1 py-3 px-4 font-medium text-sm ${
            activeTab === 'games' 
              ? 'text-orange-600 border-b-2 border-orange-600' 
              : 'text-gray-200 hover:bg-gray-700'
          }`}
        >
          Played Games
        </button>
        <button
          onClick={() => setActiveTab('friends')}
          className={`flex-1 py-3 px-4 font-medium text-sm ${
            activeTab === 'friends' 
              ? 'text-orange-600 border-b-2 border-orange-600' 
              : 'text-gray-200 hover:bg-gray-700'
          }`}
        >
          Friends
        </button>
      </div>

      <div className="p-4">
        <div className="relative">
          <input
            type="text"
            placeholder={`Search ${activeTab === 'games' ? 'games' : 'friends'}...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-900 text-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-700 focus:border-transparent"
          />
        </div>
      </div>

      <div className="relative overflow-hidden max-h-[400px] overflow-y-auto custom-scrollbar">
        <div className={`transition-all duration-300 ${
            activeTab === 'games' ? 'opacity-100' : 'absolute opacity-0 -translate-x-full'
          }`}>
          <div className="divide-y divide-gray-200">
            {loading ? (
              <p className="p-4 text-center text-gray-500">Loading...</p>
            ) : error ? (
              <p className="p-4 text-center text-red-500">{error}</p>
            ) : filteredGames.length > 0 ? (
              <div className="custom-scrollbar max-h-[400px] overflow-y-auto">
                {filteredGames.map((game) => (
                  <div key={game.id} className="p-4 hover:bg-gray-900 border-b border-gray-700">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 mr-4">
                        {game.image ? (
                          <img
                            src={`https://themrgamer.com/uploads/${game.image}`}
                            alt={game.title}
                            className="w-16 h-16 object-cover rounded-md"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center">
                            <span className="text-xs text-gray-500">No Image</span>
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-medium text-gray-200 truncate">{game.title}</h3>
                        <p className="text-sm text-gray-500">
                          0h 0m played
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="p-4 text-center text-gray-500">No games found</p>
            )}
          </div>
        </div>
      </div>
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1a1a1a;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ff6600, #cc3300);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default GameFriendsDashboard;
