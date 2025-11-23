import React, { useState } from 'react';
import { FaArrowRight, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

const OnboardingQuestions = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      id: 1,
      question: 'What type of content do you primarily create?',
      type: 'multiple',
      options: ['YouTube Videos', 'Instagram Posts', 'Blog Articles', 'TikTok Videos', 'Podcasts', 'Multiple Platforms'],
    },
    {
      id: 2,
      question: 'How often do you post content across all platforms?',
      type: 'single',
      options: ['Daily', '3-5 times per week', '1-2 times per week', 'Few times a month', 'Irregularly'],
    },
    {
      id: 3,
      question: 'What is your biggest challenge in content creation?',
      type: 'single',
      options: ['Finding content ideas', 'Creating consistent content', 'Managing multiple platforms', 'Video/image editing', 'Scheduling and posting', 'Audience engagement'],
    },
    {
      id: 4,
      question: 'How much time do you spend on content creation per week?',
      type: 'single',
      options: ['Less than 5 hours', '5-10 hours', '10-20 hours', '20-30 hours', 'More than 30 hours'],
    },
    {
      id: 5,
      question: 'What tools do you currently use for content management?',
      type: 'multiple',
      options: ['Native platform apps', 'Scheduling tools (Buffer, Hootsuite)', 'Design tools (Canva, Photoshop)', 'Video editors', 'Analytics tools', 'None/Manual process'],
    },
    {
      id: 6,
      question: 'What is your current audience size (total across platforms)?',
      type: 'single',
      options: ['Less than 1K', '1K - 10K', '10K - 50K', '50K - 100K', '100K - 500K', 'More than 500K'],
    },
    {
      id: 7,
      question: 'What are your main content goals for the next 6 months?',
      type: 'multiple',
      options: ['Grow audience', 'Increase engagement', 'Monetize content', 'Build personal brand', 'Collaborate with brands', 'Improve content quality'],
    },
    {
      id: 8,
      question: 'How important is AI-powered automation for your workflow?',
      type: 'single',
      options: ['Critical - Would save me hours', 'Very important', 'Somewhat important', 'Nice to have', 'Not a priority'],
    },
    {
      id: 9,
      question: 'What would make you switch to a new content management platform?',
      type: 'multiple',
      options: ['All-in-one solution', 'Better analytics', 'AI content suggestions', 'Time-saving features', 'Affordable pricing', 'Better collaboration tools'],
    },
  ];

  const handleAnswer = (answer) => {
    const currentQ = questions[currentQuestion];
    if (currentQ.type === 'multiple') {
      const currentAnswers = answers[currentQ.id] || [];
      const newAnswers = currentAnswers.includes(answer)
        ? currentAnswers.filter((a) => a !== answer)
        : [...currentAnswers, answer];
      setAnswers({ ...answers, [currentQ.id]: newAnswers });
    } else {
      setAnswers({ ...answers, [currentQ.id]: answer });
    }
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    const completeData = {
      ...userData,
      onboardingAnswers: answers,
      completedAt: new Date().toISOString(),
    };
    localStorage.setItem('userData', JSON.stringify(completeData));
    onComplete(completeData);
  };

  const currentQ = questions[currentQuestion];
  const isAnswered = answers[currentQ.id] && (
    Array.isArray(answers[currentQ.id]) ? answers[currentQ.id].length > 0 : true
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto py-6">
      {/* Themed Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjE1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
        {/* Floating Shapes */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-300/20 rounded-full filter blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="relative w-full max-w-xl mx-4">
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-white font-semibold text-xs">Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-white/90 text-xs">{Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-1.5 backdrop-blur-sm">
            <div
              className="bg-white rounded-full h-1.5 transition-all duration-500 shadow-lg"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl p-4 md:p-5 animate-fade-in-up border-2 border-white/60">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
            {currentQ.question}
          </h2>

          <div className="space-y-1.5">
            {currentQ.options.map((option, index) => {
              const isSelected = Array.isArray(answers[currentQ.id])
                ? answers[currentQ.id].includes(option)
                : answers[currentQ.id] === option;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className={`w-full text-left p-2.5 rounded-lg border-2 transition-all duration-300 ${
                    isSelected
                      ? 'border-primary-600 bg-gradient-to-r from-primary-50 to-purple-50 shadow-md'
                      : 'border-gray-200 hover:border-primary-300 hover:bg-gradient-to-r hover:from-gray-50 hover:to-primary-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900 text-xs">{option}</span>
                    {isSelected && <FaCheckCircle className="text-primary-600 text-base" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-4 pt-3 border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-semibold text-xs transition-all ${
                currentQuestion === 0
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              <FaArrowLeft />
              Previous
            </button>

            {currentQuestion < questions.length - 1 ? (
              <button
                onClick={handleNext}
                disabled={!isAnswered}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-lg font-semibold text-xs transition-all ${
                  isAnswered
                    ? 'bg-gradient-to-r from-primary-600 to-primary-700 text-white hover:shadow-lg transform hover:scale-105'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next
                <FaArrowRight />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!isAnswered}
                className={`flex items-center gap-1.5 px-6 py-2 rounded-lg font-bold text-xs transition-all ${
                  isAnswered
                    ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:shadow-lg transform hover:scale-105'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                Submit
                <FaCheckCircle />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingQuestions;
