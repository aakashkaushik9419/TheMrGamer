import React, { useState } from 'react';

const FAQSection = () => {
  const faqs = [
    {
      question: "How do you decide game ratings?",
      answer: "Our ratings are based on a combination of gameplay, graphics, story, and user feedback."
    },
    {
      question: "Can I submit a game review?",
      answer: "Yes! Registered users can submit reviews by navigating to the game page and clicking 'Submit Review.'"
    },
    {
      question: "What platforms do you review games for?",
      answer: "We review games for PC, PlayStation, Xbox, Nintendo, and select mobile platforms."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 mt-20 mb-20">
      <h1 className="text-2xl font-bold mb-6 text-center tg-faq-heading">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <FAQItem key={index} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </div>
  );
};

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="tg-faq-box rounded-lg p-4">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="text-lg font-medium tg-faq-question">{question}</h2>
        <span
          className={`transform transition-transform tg-faq-question ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          &#9660;
        </span>
      </div>
      {isOpen && <p className="mt-2 tg-faq-answer">{answer}</p>}
    </div>
  );
};

export default FAQSection;
