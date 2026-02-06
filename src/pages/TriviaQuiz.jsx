import { motion } from "framer-motion";
import React, { useState } from "react";
import { Helmet } from "react-helmet-async";

const allQuestions = [
  {
    question: "Which game popularized the battle royale genre?",
    options: ["Call of Duty", "Fortnite", "PUBG", "Apex Legends"],
    answer: "PUBG",
  },
  {
    question: "Who is the main protagonist in The Legend of Zelda series?",
    options: ["Zelda", "Ganondorf", "Link", "Epona"],
    answer: "Link",
  },
  {
    question: "What is the highest-selling video game of all time?",
    options: ["Minecraft", "Tetris", "GTA V", "Super Mario Bros"],
    answer: "Minecraft",
  },
  {
    question: "Which company developed the Halo series?",
    options: ["Sony", "Bungie", "Ubisoft", "Nintendo"],
    answer: "Bungie",
  },
  {
    question: "Which gaming console was released first?",
    options: ["PlayStation", "Xbox", "Nintendo 64", "Sega Genesis"],
    answer: "Sega Genesis",
  },
  {
    question: "In which game do players compete to control a payload?",
    options: ["Overwatch", "Counter-Strike", "League of Legends", "Doom"],
    answer: "Overwatch",
  },
  {
    question: "Which of these is NOT a Pokémon type?",
    options: ["Dark", "Light", "Fairy", "Steel"],
    answer: "Light",
  }
];

const shuffleQuestions = (questions) => {
  return [...questions].sort(() => Math.random() - 0.5);
};

const TriviaQuiz = () => {
  const [questions, setQuestions] = useState(shuffleQuestions(allQuestions));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen flex flex-col items-center justify-center px-6">
      <Helmet>
        <title>Trivia Quiz | The Mr. Gamer</title>
      </Helmet>

      <motion.header 
        className="text-center py-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-5xl font-bold">Gaming Trivia Challenge</h1>
        {/*<p className="mt-3 text-lg">Test your knowledge and claim the top spot on the leaderboard!</p>*/}
      </motion.header>

      <main className="w-full max-w-2xl">
        {showResult ? (
          <div className="bg-gradient-to-r from-purple-600 to-blue-700 p-6 text-center rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold">Quiz Completed!</h2>
            <p className="mt-4 text-lg">Your Score: {score} / {questions.length}</p>
            {/*<Link to="/leaderboard">
              <button className="mt-6 bg-black text-white px-6 py-2 rounded-lg hover:scale-110 transition-transform">
                View Leaderboard
              </button>
            </Link>*/}
          </div>
        ) : (
          <div className="bg-gradient-to-r from-blue-500 to-purple-700 p-6 text-center rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">{questions[currentQuestion].question}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {questions[currentQuestion].options.map((option, index) => (
                <motion.div key={index} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <button 
                    className="w-full bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition"
                    onClick={() => handleAnswer(option)}
                  >
                    {option}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default TriviaQuiz;
