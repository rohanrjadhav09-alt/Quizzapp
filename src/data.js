export const quizQuestions = [
  {
    id: 1,
    question: "What does JSX stand for?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JavaScript Extension",
      "Java Standard XML"
    ],
    correctAnswer: 0,
    explanation: "JSX stands for JavaScript XML. It allows you to write HTML-like syntax in JavaScript."
  },
  {
    id: 2,
    question: "Which hook is used to manage state in a functional component?",
    options: ["useEffect", "useState", "useContext", "useRef"],
    correctAnswer: 1,
    explanation: "useState returns a stateful value and a function to update it."
  },
  {
    id: 3,
    question: "How do you pass data from a parent component to a child component?",
    options: ["Using State", "Using Props", "Using Redux", "Using Refs"],
    correctAnswer: 1,
    explanation: "Props (properties) are used to pass read-only data down from parent to child components."
  },
  {
    id: 4,
    question: "What is the Virtual DOM in React?",
    options: [
      "A direct copy of the database",
      "A lightweight JavaScript representation of the real DOM",
      "A browser extension for debugging",
      "A CSS styling engine"
    ],
    correctAnswer: 1,
    explanation: "React keeps a lightweight copy of the DOM in memory and syncs only changed elements with the real DOM."
  }
];