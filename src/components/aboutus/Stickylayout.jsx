import React from "react";

const StickyLayout = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center">
      {/* Left Section */}
      <div className="w-full md:w-1/3 p-4 md:sticky top-0 h-max flex flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-8 tg-heading md:mt-20">Welcome to the Future of Gaming</h1>
          <p className="tg-subtext mb-10">
            Gaming is more than just entertainment—it's a lifestyle,
            a community, and a realm of endless possibilities.
            With cutting-edge graphics and immersive storytelling, 
            our platform brings the latest in technology and creativity right to your fingertips. 
            Join millions of players in experiencing the next generation of games today.
          </p>
        </div>
        {/* Optional CTA Button */}
        {/* <button className="bg-custom-gradient text-white px-4 py-2 rounded-xl hover:opacity-80">
          Join our Community
        </button> */}
      </div>

      {/* Right Section */}
      <div className="w-full md:w-3/6 flex flex-col gap-8 p-4 ">
        {[
          {
            title: "Browse Games",
            desc: "Explore a wide range of game reviews across various genres and platforms.",
            rotate: "-rotate-2"
          },
          {
            title: "Read Reviews",
            desc: "Get detailed insights and opinions on the latest games from our expert reviewers.",
            rotate: "rotate-2"
          },
          {
            title: "Join the Community",
            desc: "Connect with fellow gamers, share your thoughts, and participate in discussions.",
            rotate: "-rotate-2"
          },
          {
            title: "Stay Updated",
            desc: "Receive notifications about new reviews, trending games, and exclusive offers.",
            rotate: "rotate-2"
          }
        ].map((item, index) => (
          <div key={index} className={`p-1 mb-6 bg-custom-gradient rounded shadow sticky top-10 ${item.rotate}`}>
            <div className="w-full h-full tg-card p-5">
              <h2 className="text-xl font-semibold mb-2 tg-heading">{item.title}</h2>
              <p className="tg-subtext">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StickyLayout;
