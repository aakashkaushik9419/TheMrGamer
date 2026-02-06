import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const UserMenu = () => {
  const [activeItem, setActiveItem] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear authentication tokens or session storage
    localStorage.removeItem('authToken'); // Example for token-based auth
    sessionStorage.removeItem('userSession'); // Example for session-based auth

    // Redirect user to login page
    navigate('/'); // Adjust this to your actual login route
  };

  const menuItems = [
   /* {
      id: 'settings',
      label: 'Settings',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
        </svg>
      )
    },*/
    {
      id: 'privacy',
      label: 'Privacy Policy',
      link: '/PrivacyPolicy',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2-2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
      )
    },
   /* {
      id: 'help',
      label: 'Help Center',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
      )
    },*/
    {
      id: 'logout',
      label: 'Exit',
      action: handleLogout, // Calls the logout function
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
        </svg>
      )
    }
  ];

  const handleAction = (item) => {
    setActiveItem(item.id);
    if (item.action) item.action();
  };

  return (
    <div className="max-w-2xl mt-4 mb-4 shadow-lg overflow-hidden transition-all duration-200">
      <ul className="divide-y divide-gray-100 dark:divide-gray-700">
        {menuItems.map((item) => (
          <li key={item.id}>
            {item.link ? (
              <Link to={item.link} className="w-full flex items-center px-4 py-3 space-x-3 transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300">
                <span className="text-gray-400 dark:text-gray-500 transition-colors duration-200">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            ) : (
              <button
                onClick={() => handleAction(item)}
                className="w-full px-4 py-3 text-left flex items-center space-x-3 transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-700 dark:text-gray-300"
              >
                <span className="text-gray-400 dark:text-gray-500 transition-colors duration-200">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserMenu;