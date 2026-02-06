import React from "react";

const Steps = ({
  step1Title = "You Hit Send",
  step1Description = "Got a suggestion, request or a question? Fire off that email—we’re ready for it!",
  step2Title = "We Receive It",
  step2Description = "Your mail lands in our inbox, and we’re all ears.",
  step3Title = "We Get to Work",
  step3Description = "Our team dives in, addressing your requests or resolving your queries with precision.",
  step4Title = "We Deliver",
  step4Description = "Whether it’s an update or a detailed response, we’ll send it right back to you!",
}) => {
  return (
    <div className="p-3 py-16 md:mb-20 flex flex-col items-center justify-center w-full">
      <div className="flex flex-col lg:flex-row gap-16 w-full max-w-6xl">
        {/* Header Section */}
        <div className="top-10 md:w-1/2 flex flex-col gap-6">
          <h2 className="text-3xl font-bold text-gray-200 dark:text-white">
            We’re Here to Support You Every Step of the Way!
          </h2>
          <p className="text-lg text-gray-400 dark:text-gray-300">
            The moment your email reaches us, we give it our full attention. 
            Whether it’s addressing your questions or working on updates,
            our dedicated team ensures every detail is carefully handled. 
            You can count on us to provide thoughtful, thorough, 
            and reliable responses that truly meet your needs!
          </p>
        </div>

        {/* Steps Cards Section */}
        <div className="md:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Common card classes based on body themes */}
          {[1, 2, 3, 4].map((step, idx) => {
            const titles = [step1Title, step2Title, step3Title, step4Title];
            const descs = [step1Description, step2Description, step3Description, step4Description];
            const rotate = idx % 2 === 0 ? "-rotate-2" : "rotate-2";
            const stepBgClass =
              "bg-themes-card p-6 rounded-lg shadow-md transform transition-transform hover:scale-105 relative";

            return (
              <div key={step} className={`${stepBgClass} ${rotate}`}>
                <h2 className="text-xl font-bold themed-text">{titles[idx]}</h2>
                <p className="text-sm themed-subtext block text-center mt-4">{descs[idx]}</p>
                <label className="absolute top-2 right-2 text-4xl font-bold text-gray-800 themed-label">
                  {`0${step}`}
                </label>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Steps;
