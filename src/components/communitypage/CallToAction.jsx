import React from 'react';

const CallToAction = () => {
  return (
    <section className="bg-custom-gradient text-white py-20 px-6 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">
        Ready to Level Up Your Gaming Experience?
      </h2>
      <p className="text-lg sm:text-xl mb-6">
        Join thousands of gamers today and be part of the conversation.
      </p>
      <a
        href="https://discord.gg/RtzyPzVb"
        className="bg-gray-950 hover:bg-gray-900 text-white font-bold py-3 px-8 rounded-lg transition duration-300"
      >
        Join Now
      </a>
    </section>
  );
};

export default CallToAction;
