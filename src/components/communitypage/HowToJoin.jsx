import React from "react";

const HowToJoin = () => {
  return (
    <section className="bg-gray-950 py-12 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-100 mb-6">It’s Easy to Join!</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="bg-gray-900 p-6 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105">
            <div className="flex items-center justify-center w-12 h-12 bg-custom-gradient  text-white rounded-full mx-auto mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold text-gray-100 mb-2">Create Your Account</h3>
            <p className="text-gray-300">Sign up with your email or gaming tag.</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105">
            <div className="flex items-center justify-center w-12 h-12 bg-custom-gradient text-white rounded-full mx-auto mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold text-gray-100 mb-2">Customize Your Profile</h3>
            <p className="text-gray-300">Add your favorite games and interests.</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg shadow-md transform transition-transform duration-300 hover:scale-105">
            <div className="flex items-center justify-center w-12 h-12 bg-custom-gradient text-white rounded-full mx-auto mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold text-gray-100 mb-2">Start Connecting</h3>
            <p className="text-gray-300">Dive into discussions and share reviews.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToJoin;
