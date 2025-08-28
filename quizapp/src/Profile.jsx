import { useState } from "react";
import "./styles/Profile.css";
import Quiz from "./quiz";
import BiologyQ from "./BiologyQ.json";
import ChemistryQ from "./ChemistryQ.json";
import PhysicsQ from "./PhysicsQ.json";
import selim from "./selim.jpeg"

function Profile() {
  const [subject, setSubject] = useState(null);

  const closeQuiz = () => setSubject(null);

  const getQuestions = () => {
    switch (subject) {
      case "Physics":
        return PhysicsQ;
      case "Chemistry":
        return ChemistryQ;
      case "Biology":
        return BiologyQ;
      default:
        return [];
    }
  };

  return (
    <>
      <div className="profileBox">
        <img src={selim} alt="img" />
        <ul className="optionsList">
          <li onClick={() => setSubject("Physics")} className="options">Physics</li>
          <li onClick={() => setSubject("Chemistry")} className="options">Chemistry</li>
          <li onClick={() => setSubject("Biology")} className="options">Biology</li>
        </ul>
      </div>

      {subject && (
        <div className="quizModal">
          <button className="closeBtn" onClick={closeQuiz}>✖</button>
          <Quiz questions={getQuestions()} />
        </div>
      )}
    </>
  );
}

export default Profile;
