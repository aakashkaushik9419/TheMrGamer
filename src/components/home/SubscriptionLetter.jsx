import React, { useState } from "react";

const SubscriptionLetter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch("https://themrgamer.com/api/subscribe.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();
      if (result.success) {
        setIsSubscribed(true);
      } else {
        setError(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Unable to connect to the server. Please try again.");
    }
  };

  return (
    <div className="max-w-full mx-auto md:mx-32 md:my-20 p-8 bg-custom-gradient rounded-xl">
      {isSubscribed ? (
        <div className="text-center text-white">
          <h2 className="text-3xl font-semibold">Thank you for subscribing!</h2>
          <p className="mt-4 text-lg">
            You’ll now receive our latest updates in your inbox.
          </p>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 text-white text-center md:text-left">
            <h2 className="text-3xl font-semibold">Stay in the loop!</h2>
            <p className="mt-2 text-lg">
              Subscribe to our newsletter and never miss an update.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="md:w-1/2 mt-8 md:mt-0 text-center md:text-left">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full p-4 mt-4 text-lg rounded-xl bg-white text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-blue-400 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="mt-6 w-full bg-gray-950 text-white text-lg font-semibold py-3 px-6 rounded-xl hover:bg-gray-800 focus:ring-2 focus:ring-gray-300"
            >
              Subscribe Now
            </button>
          </form>
          {error && <p className="text-white-500 text-center mt-4">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default SubscriptionLetter;
