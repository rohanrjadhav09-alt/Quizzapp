import React from 'react';

function QuizScreen({
  question,
  currentIndex,
  totalQuestions,
  selectedAnswer,
  timeLeft,
  onSelectAnswer,
  onNext,
  onPrev
}) {
  const progress = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(timeLeft % 60).padStart(2, '0');
  const isAnswered = selectedAnswer !== undefined;

  const getOptionStyle = (index) => {
    if (!isAnswered) return 'btn-outline-secondary text-dark';
    if (index === question.correctAnswer) return 'btn-success text-white';
    if (index === selectedAnswer) return 'btn-danger text-white';
    return 'btn-outline-secondary text-muted';
  };

  return (
    <div className="card shadow-sm border-0 p-4 p-md-5">
    
      <div className="d-flex justify-content-between align-items-center mb-2 small fw-semibold">
        <span>
          Question {currentIndex + 1} of {totalQuestions}
        </span>
        <div>
          <span className="me-3 text-muted">{progress}%</span>
          <span className="text-success">
            ⏱ {minutes}:{seconds}
          </span>
        </div>
      </div>

      <div className="progress mb-4" style={{ height: '6px' }}>
        <div
          className="progress-bar bg-primary"
          style={{ width: `${progress}%` }}
        />
      </div>

     
      <h5 className="fw-bold mb-4">{question.question}</h5>

     
      <div className="d-grid gap-3 mb-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`btn text-start p-3 d-flex justify-content-between align-items-center ${getOptionStyle(
              index
            )}`}
            onClick={() => !isAnswered && onSelectAnswer(index)}
            disabled={isAnswered}
          >
            <span>{option}</span>
            {isAnswered && index === question.correctAnswer && <span>✔</span>}
            {isAnswered &&
              index === selectedAnswer &&
              index !== question.correctAnswer && <span>✖</span>}
          </button>
        ))}
      </div>

     
      {isAnswered && (
        <div className="alert alert-info border-0 border-start border-4 border-primary mb-4">
          <div className="fw-bold mb-1">💡 Explanation:</div>
          <small>{question.explanation}</small>
        </div>
      )}

      {/* Navigation */}
      <div className="d-flex justify-content-between">
        <button
          className="btn btn-light border"
          onClick={onPrev}
          disabled={currentIndex === 0}
        >
          ← Previous
        </button>
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={!isAnswered}
        >
          {currentIndex === totalQuestions - 1 ? 'Finish Quiz' : 'Next Quiz →'}
        </button>
      </div>
    </div>
  );
}

export default QuizScreen;