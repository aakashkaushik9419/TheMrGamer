import React from 'react';

const WhyJoinUs = () => {
  return (
    <section className="bg-gray-950 py-16">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-100 mb-10">
          Why Join Our Community?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature Block 1 */}
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-center transform transition-transform duration-300 hover:scale-105">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="text-xl font-semibold text-gray-100 mb-2">Exclusive Reviews</h3>
            <p className="text-gray-400">
              Access detailed reviews from passionate gamers like you.
            </p>
          </div>
          
          {/* Feature Block 2 */}
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-center transform transition-transform duration-300 hover:scale-105">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-xl font-semibold text-gray-100 mb-2">Engaging Discussions</h3>
            <p className="text-gray-400">
              Debate, discuss, and dive deep into your favorite games.
            </p>
          </div>
          
          {/* Feature Block 3 */}
          <div className="bg-gray-900 p-6 rounded-lg shadow-lg text-center transform transition-transform duration-300 hover:scale-105">
            <div className="text-4xl mb-4">🎁</div>
            <h3 className="text-xl font-semibold text-gray-100 mb-2">Earn Rewards</h3>
            <p className="text-gray-400">
              Get badges, points, and unlock special features as you participate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyJoinUs;
