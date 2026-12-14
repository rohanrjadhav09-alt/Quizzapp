import React, { useState, useEffect } from 'react';
import { quizQuestions } from './data';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';

const TOTAL_TIME = 300; // 5 minutes in seconds

function App() {
  const [screen, setScreen] = useState('start'); // 'start' | 'quiz' | 'result'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  useEffect(() => {
    if (screen !== 'quiz') return;

    if (timeLeft <= 0) {
      setScreen('result');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, timeLeft]);

  const handleStart = () => {
    setCurrentIndex(0);
    setUserAnswers({});
    setTimeLeft(TOTAL_TIME);
    setScreen('quiz');
  };

  const handleSelectAnswer = (optionIndex) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setScreen('result');
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center py-4">
      <div className="container" style={{ maxWidth: '720px' }}>
        {screen === 'start' && (
          <StartScreen
            totalQuestions={quizQuestions.length}
            totalTime={TOTAL_TIME}
            onStart={handleStart}
          />
        )}

        {screen === 'quiz' && (
          <QuizScreen
            question={quizQuestions[currentIndex]}
            currentIndex={currentIndex}
            totalQuestions={quizQuestions.length}
            selectedAnswer={userAnswers[currentIndex]}
            timeLeft={timeLeft}
            onSelectAnswer={handleSelectAnswer}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}

        {screen === 'result' && (
          <ResultScreen
            questions={quizQuestions}
            userAnswers={userAnswers}
            timeUsed={TOTAL_TIME - timeLeft}
            onRestart={handleStart}
          />
        )}
      </div>
    </div>
  );
}

export default App;