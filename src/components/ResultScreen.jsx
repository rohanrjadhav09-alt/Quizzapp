import React from 'react';

function ResultScreen({ questions, userAnswers, timeUsed, onRestart }) {
  const correctCount = questions.reduce(
    (acc, q, idx) => (userAnswers[idx] === q.correctAnswer ? acc + 1 : acc),
    0
  );
  const percentage = Math.round((correctCount / questions.length) * 100);
  const minutes = Math.floor(timeUsed / 60);
  const seconds = String(timeUsed % 60).padStart(2, '0');

  const getMessage = () => {
    if (percentage >= 80) return 'Great Job! You know React well!';
    if (percentage >= 50) return 'Good Effort! Keep practicing.';
    return 'Keep Learning! Review the explanations and try again.';
  };

  return (
    <div className="card shadow-sm border-0 p-4 p-md-5 text-center">
      <div className="fs-1 mb-2">🏆</div>
      <h2 className="fw-bold mb-1">Quiz Completed!</h2>
      <p className="text-muted mb-4">{getMessage()}</p>

      
      <div className="row g-3 mb-4">
        <div className="col-4">
          <div className="p-3 rounded-3 bg-primary-subtle text-primary">
            <h5 className="fw-bold mb-1">
              {correctCount} / {questions.length}
            </h5>
            <small className="text-dark">Questions Correct</small>
          </div>
        </div>
        <div className="col-4">
          <div className="p-3 rounded-3 bg-info-subtle text-info">
            <h5 className="fw-bold mb-1">{percentage}%</h5>
            <small className="text-dark">Score Percentage</small>
          </div>
        </div>
        <div className="col-4">
          <div className="p-3 rounded-3 bg-success-subtle text-success">
            <h5 className="fw-bold mb-1">
              {minutes}:{seconds}
            </h5>
            <small className="text-dark">Time Used</small>
          </div>
        </div>
      </div>

    
      <h6 className="fw-bold mb-3">Question Review</h6>
      <div
        className="text-start mb-4 pe-1"
        style={{ maxHeight: '220px', overflowY: 'auto' }}
      >
        {questions.map((q, idx) => {
          const isCorrect = userAnswers[idx] === q.correctAnswer;
          return (
            <div
              key={q.id}
              className={`p-3 mb-2 rounded-3 border-start border-4 bg-light ${
                isCorrect ? 'border-success' : 'border-danger'
              }`}
            >
              <div className="d-flex justify-content-between fw-semibold small">
                <span>
                  Question {idx + 1}: {q.question}
                </span>
                <span className={isCorrect ? 'text-success' : 'text-danger'}>
                  {isCorrect ? '✔ Correct' : '✖ Wrong'}
                </span>
              </div>
              <small className="text-muted d-block mt-1">
                Correct Answer: {q.options[q.correctAnswer]}
              </small>
            </div>
          );
        })}
      </div>

      <div>
        <button className="btn btn-primary px-4 py-2 fw-semibold" onClick={onRestart}>
          ↻ Take Quiz Again
        </button>
      </div>
    </div>
  );
}

export default ResultScreen;