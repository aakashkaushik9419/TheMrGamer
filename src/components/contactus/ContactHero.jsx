import React from 'react';

const ContactHero = () => {
  return (
    <section className="relative content-center text-white py-16 px-6 sm:px-12" style={{height:"70vh"}}>
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold p-4 mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#fa0e5f] via-[#ff7b19] to-[#fa0e5f]">
          We'd Love to Hear From You
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-8">
          Whether you have a question about features, pricing, or anything else, 
          our team is ready to answer all your questions. Reach out today!
        </p>
        <div className="flex flex-wrap justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          {/*<button className="w-full sm:w-auto bg-white text-[#fa0e5f] font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition transform hover:-translate-y-1">
            Contact Us
          </button>
          <button className="w-full sm:w-auto bg-transparent border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-[#fa0e5f] transition transform hover:-translate-y-1">
            Learn More
          </button>*/}
        </div>
      </div>
      </section>
  );
};

export default ContactHero;
