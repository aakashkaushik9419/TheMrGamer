import React, { useState } from "react";
import character from "../../assets/Char4.png";
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [responseMessage, setResponseMessage] = useState(""); // For displaying server response messages

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://themrgamer.com/api/save_contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setResponseMessage(data.message || "Thanks For Contacting Us!");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setResponseMessage(data.message || "An error occurred. Please try again.");
      }
    } catch (error) {
      setResponseMessage("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className="h-max w-full md:w-max p-2 lg:p-1 md:mx-auto md:mb-20 bg-gradient-to-r from-[#fa0e5f] via-[#ff7b19] to-[#fa0e5f]">
      <section className="max-w-6xl mx-auto p-6 sm:p-8 bg-gray-950 rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row items-center">
      <div className="w-full md:w-1/2">
        <h1 className="text-3xl sm:text-4xl font-bold text-white text-center mb-4 sm:mb-6">
          Contact Us
        </h1>
        <p className="text-center text-white mb-4 sm:mb-6 opacity-90 text-sm sm:text-lg">
          We’d love to hear your thoughts! Fill out the form below to submit your query, suggestion, or request.
        </p>

        {/* Response Message */}
        {responseMessage && (
          <p className={`text-center mb-4 ${responseMessage.includes("success") ? "text-green-500" : "text-red-500"}`}>
            {responseMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-white">
              Your Name:
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-3 sm:p-4 mt-2 bg-gray-900 text-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-700 transition-all duration-300 hover:shadow-xl hover:ring-2 hover:ring-orange-700"
              placeholder="Enter your name"
            />
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-white">
              Your Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-3 sm:p-4 mt-2 bg-gray-900 text-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-700 transition-all duration-300 hover:shadow-xl hover:ring-2 hover:ring-orange-700"
              placeholder="Enter your email"
            />
          </div>

          {/* Subject Field */}
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-white">
              Subject:
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full p-3 sm:p-4 mt-2 bg-gray-900 text-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-700 transition-all duration-300 hover:shadow-xl hover:ring-2 hover:ring-orange-700"
              placeholder="Subject of your query"
            />
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-white">
              Message:
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full p-3 sm:p-4 mt-2 bg-gray-900 text-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-700 transition-all duration-300 hover:shadow-xl hover:ring-2 hover:ring-orange-700"
              placeholder="Enter your message"
              rows="4"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="px-4 sm:px-6 py-2 sm:py-3 bg-custom-gradient text-white font-semibold rounded-lg hover:opacity-80 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Submit
            </button>
          </div>
        </form>
        </div>
        <div className="hidden md:block w-1/2 flex justify-center items-center">
          <img
            src={character}
            alt="Contact Us"
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>
      </section>
    </div>
  );
};

export default ContactForm;
