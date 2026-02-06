import { faFacebook, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";
import logo from '../assets/tmg_main.png';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-white py-8 border-t border-gray-700">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Column 1: Logo and Description */}
          <div className="flex flex-col items-center md:items-start">
          <img className="spinlogo h-20 mb-4" src={logo} alt="The Mr. Gamer" />
            <p className="text-gray-400">
              Your Ultimate Destination for Honest & Insightful Game Reviews, News, and Gaming Trends
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="" className="text-gray-400 hover:text-white">Home</Link>
              </li>
              <li>
                <Link to="/AboutUs" className="text-gray-400 hover:text-white">About Us</Link>
              </li>
              <li>
                <Link to="/ReviewsPage" className="text-gray-400 hover:text-white">Reviews</Link>
              </li>
              <li>
                <Link to="/ContactUs" className="text-gray-400 hover:text-white">Contact</Link>
              </li>
              <li>
                <Link to="/PrivacyPolicy" className="text-gray-400 hover:text-white">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <ul className="flex justify-center md:justify-start space-x-4">
              {/* YouTube */}
              <li>
                <a href="https://www.youtube.com/@TheMrGamer0620" className="text-gray-400 hover:text-white" aria-label="YouTube">
                  <FontAwesomeIcon icon={faYoutube} className="text-2xl" />
                </a>
              </li>

              {/* Instagram */}
              <li>
                <a href="https://instagram.com/themrgamer0620" className="text-gray-400 hover:text-white" aria-label="Instagram">
                  <FontAwesomeIcon icon={faInstagram} className="text-2xl" />
                </a>
              </li>

              {/* Facebook */}
              <li>
                <a href="https://facebook.com/themrgamer0620" className="text-gray-400 hover:text-white" aria-label="Facebook">
                  <FontAwesomeIcon icon={faFacebook} className="text-2xl" />
                </a>
              </li>

              {/* Twitter 
              <li>
                <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitter">
                  <FontAwesomeIcon icon={faTwitter} className="text-2xl" />
                </a>
              </li>*/}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} The Mr. Gamer All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
