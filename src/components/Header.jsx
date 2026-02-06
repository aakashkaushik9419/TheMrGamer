import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import gamerAvatar from "../assets/default-user.jpg"; // Default gamer avatar
import logo from "../assets/tmg_main.png";
import LoginForm from "../pages/LoginForm"; // Import LoginForm component

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Login status
  const [showLoginForm, setShowLoginForm] = useState(false); // Show login form
  const [user, setUser] = useState({
    name: "John Parker",
    avatar: null, // User avatar or default
  });

  const navigate = useNavigate();

  const handleLoginClick = () => {
    setShowLoginForm(true);
  };

  const handleLoginSuccess = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    sessionStorage.setItem("user", JSON.stringify(userData)); // ✅ Use sessionStorage
    setShowLoginForm(false);
    navigate("/"); // Redirect after successful login
  };

  const handleCloseLogin = () => {
    setShowLoginForm(false);
  };
  

  return (
    <header className="bg-transparent absolute top-0 left-0 right-0 z-50 border-b border-white border-opacity-30">
      {/* Login Modal */}
      {showLoginForm && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative bg-gray-900 rounded-lg max-w-fit w-full">
            <button 
              onClick={handleCloseLogin}
              className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 z-10"
            >
              ×
            </button>
            <LoginForm onSuccess={handleLoginSuccess} onClose={handleCloseLogin} />
          </div>
        </div>
      )}


      <div className="max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-white">
              <img src={logo} alt="Logo" className="h-20" />
            </Link>
          </div>

          {/* Desktop Menu and Profile */}
          <div className="flex items-center">
            <nav className="hidden sm:flex sm:items-center sm:ml-6 space-x-4">
              <NavLink
                to="/ReviewsPage"
                className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium relative group transition duration-300 ease-in-out transform hover:scale-105"
              >
                Reviews
              </NavLink>
              <NavLink
                to="/Store"
                className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium relative group transition duration-300 ease-in-out transform hover:scale-105"
              >
                Store
              </NavLink>
              <NavLink
                to="/AboutUs"
                className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium relative group transition duration-300 ease-in-out transform hover:scale-105"
              >
                About
              </NavLink>
              <NavLink
                to="/ContactUs"
                className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium relative group transition duration-300 ease-in-out transform hover:scale-105"
              >
                Contact
              </NavLink>
              <NavLink
                to="/FunZone"
                className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium relative group transition duration-300 ease-in-out transform hover:scale-105"
              >
                FunZone
              </NavLink>
            </nav>

            {/* Profile Section - Desktop */}
            <div className="hidden sm:flex sm:items-center hover:bg-gray-600 p-2 hover:rounded-xl">
              {isLoggedIn ? (
                <Link
                  to="/profile"
                  className="flex items-center hover:opacity-80 transition-opacity"
                >
                  <span className="text-white text-sm mr-2 underline">
                    Hey, <span>{user.name.split(" ")[0]}</span>
                  </span>
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition duration-300 overflow-hidden">
                    <img
                      src={user.avatar || gamerAvatar}
                      alt={user.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </Link>
              ) : (
                <button
                  onClick={handleLoginClick}
                  className="text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium relative group transition duration-300 ease-in-out transform hover:scale-105"
                >
                  Login
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="sm:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-gray-200 hover:bg-white hover:bg-opacity-10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              >
                <span className="block text-xl" aria-hidden="true">
                  {isMenuOpen ? "X" : "☰"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`sm:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-70" : "max-h-0"
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-black bg-opacity-50">
          {isLoggedIn ? (
            <NavLink
              to="/profile"
              className="flex items-center text-white hover:text-gray-200 block px-3 py-2 rounded-md text-base font-medium"
            >
              <span className="mr-2">{user.name.split(" ")[0]}</span>
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-white bg-opacity-20 overflow-hidden">
                <img
                  src={user.avatar || gamerAvatar}
                  alt={user.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </NavLink>
          ) : (
            <button
              onClick={handleLoginClick}
              className="text-white hover:text-gray-200 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
            >
              Login
            </button>
          )}
          <NavLink
            to="/ReviewsPage"
            className="text-white hover:text-gray-200 block px-3 py-2 rounded-md text-base font-medium"
          >
            Reviews
          </NavLink>
          <NavLink
            to="/Store"
            className="text-white hover:text-gray-200 block px-3 py-2 rounded-md text-base font-medium"
          >
            Store
          </NavLink>
          <NavLink
            to="/AboutUs"
            className="text-white hover:text-gray-200 block px-3 py-2 rounded-md text-base font-medium"
          >
            About
          </NavLink>
          <NavLink
            to="/ContactUs"
            className="text-white hover:text-gray-200 block px-3 py-2 rounded-md text-base font-medium"
          >
            Contact
          </NavLink>
          <NavLink
            to="/FunZone"
            className="text-white hover:text-gray-200 block px-3 py-2 rounded-md text-base font-medium"
          >
            FunZone
          </NavLink>
        </div>
      </div>
    </header>
  );
}
