import React from "react";
import gamerAvatar from '../assets/default-user.jpg';
import GameFriendsDashboard from "../components/profile/GameFriendsDashboard";
import ProfileCard from "../components/profile/ProfileCard";
import UserMenu from "../components/profile/UserMenu";


function Profile(){
    const games = [
        { id: 1, title: 'Cyberpunk 2077', playTime: 3560 },
        { id: 2, title: 'Elden Ring', playTime: 2890 },
        { id: 3, title: 'Valorant', playTime: 1540 },
        { id: 4, title: 'League of Legends', playTime: 5420 },
        { id: 5, title: 'Apex Legends', playTime: 1870 },
        { id: 6, title: 'Fortnite', playTime: 3210 }, // Will trigger scroll
        { id: 7, title: 'Call of Duty', playTime: 2450 }
      ];
    
      const friends = [
        { id: 1, name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?img=1', online: true },
        { id: 2, name: 'Sam Wilson', avatar: 'https://i.pravatar.cc/150?img=2', online: false, lastSeen: '2h ago' },
        { id: 3, name: 'Taylor Swift', avatar: 'https://i.pravatar.cc/150?img=3', online: true },
        { id: 4, name: 'John Doe', avatar: 'https://i.pravatar.cc/150?img=4', online: true },
        { id: 5, name: 'Jane Smith', avatar: 'https://i.pravatar.cc/150?img=5', online: false, lastSeen: '1d ago' },
        { id: 6, name: 'Mike Johnson', avatar: 'https://i.pravatar.cc/150?img=6', online: true } // Will trigger scroll
      ];

    return(
        <>
        <div className="bg-gray-950 p-2 mt-20 mb-10 flex-col w-full max-w-2xl mx-auto rounded-xl border-2 border-gray-700">
        <ProfileCard 
            imageUrl={gamerAvatar}
            name="John Parker"
            userId="x7b9k42m"
            followers={0}
            Badges={0}
            />
        <GameFriendsDashboard games={games} friends={friends} />
        <UserMenu/>
        </div>
        </>
    )
}
export default Profile