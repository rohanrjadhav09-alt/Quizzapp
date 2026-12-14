import React from 'react';

function StartScreen({ totalQuestions, totalTime, onStart }) {
  const minutes = Math.floor(totalTime / 60);

  return (
    <div className="card shadow-sm border-0 p-4 p-md-5 text-center">
      <div className="mb-3">
        <span className="badge bg-primary-subtle text-primary fs-4 px-3 py-2 rounded-3">
          📖
        </span>
      </div>
      <h2 className="fw-bold mb-2">React Knowledge Quiz</h2>
      <p className="text-muted mb-4">
        Test your knowledge of React, JavaScript, and web development. Answer
        multiple choice questions and see how well you know the fundamentals!
      </p>

    
      <div className="row g-3 mb-4">
        <div className="col-4">
          <div className="p-3 rounded-3 bg-primary-subtle text-primary">
            <h5 className="fw-bold mb-1">{totalQuestions}</h5>
            <small className="text-dark">Questions</small>
          </div>
        </div>
        <div className="col-4">
          <div className="p-3 rounded-3 bg-danger-subtle text-danger">
            <h5 className="fw-bold mb-1">{minutes}:00</h5>
            <small className="text-dark">Minutes</small>
          </div>
        </div>
        <div className="col-4">
          <div className="p-3 rounded-3 bg-success-subtle text-success">
            <h5 className="fw-bold mb-1">100%</h5>
            <small className="text-dark">Max Score</small>
          </div>
        </div>
      </div>

    
      <div className="text-start bg-light p-3 rounded-3 mb-4">
        <h6 className="fw-bold text-center mb-3">Quiz Rules</h6>
        <ul className="list-unstyled mb-0 small">
          <li className="mb-2">
            <span className="badge bg-primary me-2">1</span>
            Each question has multiple choice answers
          </li>
          <li className="mb-2">
            <span className="badge bg-primary me-2">2</span>
            You have {minutes} minutes to complete all questions
          </li>
          <li className="mb-2">
            <span className="badge bg-primary me-2">3</span>
            Once you select an answer, you'll see the explanation
          </li>
          <li>
            <span className="badge bg-primary me-2">4</span>
            You can navigate back to previous questions
          </li>
        </ul>
      </div>

      <div>
        <button className="btn btn-primary px-4 py-2 fw-semibold" onClick={onStart}>
          ▶ Start Quiz
        </button>
      </div>
    </div>
  );
}

export default StartScreen;