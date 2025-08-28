import { useState } from "react";
import QuestionCard from "./QuestionCard";
import "./styles/quiz.css";

function Quiz({questions}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const handleAnswer = (option) => {
    if (selected) return; 

    setSelected(option);

   
    if (option[0] === questions[currentIndex].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelected(null); // reset for next question
    } else {
      alert(`Quiz finished! Your score: ${score}/${questions.length}`);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelected(null); // reset for previous question
    }
  };

  return (
    <div className="quizContainer">
      <QuestionCard
        question={questions[currentIndex].question}
        options={questions[currentIndex].options}
        onAnswer={handleAnswer}
        selected={selected}
        correctAnswer={questions[currentIndex].answer}
      />

      <div className="moveButtons">
        <button onClick={prevQuestion}>👈 </button>
        <button onClick={nextQuestion}> 👉</button>
      </div>

      <h3>Score: {score}</h3>
    </div>
  );
}

export default Quiz;
