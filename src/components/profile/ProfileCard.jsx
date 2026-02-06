import React, { useEffect, useState } from "react";
import defaultAvatar from "../../assets/default-user.jpg";

const ProfileCard = ({ userId, followers, Badges }) => {
  const [user, setUser] = useState({
    name: "Guest User",
    avatar: defaultAvatar,
  });

  // Get user details after login
  useEffect(() => {
    const loggedInUser = JSON.parse(sessionStorage.getItem("user"));
    if (loggedInUser) {
      setUser({
        name: loggedInUser.name || "Guest User",
        avatar: loggedInUser.avatar || defaultAvatar,
      });
    }
  }, []);

  return (
    <div
      className="max-w-xs rounded-lg shadow-lg overflow-hidden p-6 
                   sm:max-w-sm md:max-w-md lg:max-w-2xl transition-all hover:shadow-xl"
    >
      {/* Profile Image - Centered */}
      <div className="flex justify-center mb-4">
        <img
          src={user.avatar}
          alt={`${user.name}'s profile`}
          className="w-24 h-24 rounded-full object-cover border-4 border-orange-600
                   sm:w-28 sm:h-28 md:w-32 md:h-32"
        />
      </div>

      {/* Name, ID, and Username - Centered Below Image */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-gray-100">{user.name}</h2>
        <p className="text-sm text-gray-400 mt-2">@{user.name.replace(/\s/g, "").toLowerCase()}</p>
        <p className="text-xs font-mono text-gray-300 mt-1 bg-gray-700 inline-block px-2 py-1 rounded">
          ID: {userId}
        </p>
      </div>

      {/* Stats Container */} 
      <div className="flex justify-between px-4">
        {/* Followers - Left Side */}
        <div className="text-center">
          <p className="text-sm font-bold text-rose-600">Followers</p>
          <p className="text-2xl font-bold text-rose-600">{followers.toLocaleString()}</p>
        </div>

        {/* Hours Played - Right Side */}
        <div className="text-center">
          <p className="text-sm font-bold text-orange-600">Badges</p>
          <p className="text-2xl font-bold text-orange-600">{Badges.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
