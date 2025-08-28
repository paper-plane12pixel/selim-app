import "./styles/QuestionCard.css";

export default function QuestionCard({ question, options, onAnswer, selected, correctAnswer }) {
    const Buttons = ({options}) => (
        options.map((option, index) => {
            let btnClass = "optionButton";

            if (selected) {
                if (option[0] === correctAnswer) btnClass += " correct"; 
                if (option === selected && selected[0] !== correctAnswer) btnClass += " wrong"; 

            }

            return (
                <li key={index} className="option">
                <button
                    onClick={() => onAnswer(option)}
                    className={btnClass}
                    disabled={!!selected} 
                >
                    {option}
                </button>
                </li>
            );
        })
    )

    return (
        <div className="questionCard">
            <h2>{question}</h2>
            <ul className="optionsBox">
                <Buttons options={options}/>
            </ul>
        </div>
    )
}
