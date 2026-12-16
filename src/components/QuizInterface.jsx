import { useEffect, useState } from 'react';
import quizData from '../data/quizData.js';

function QuizInterface({ subject, onFinish, onExit }) {
  const questions = quizData[subject] || [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30);

  const question = questions[currentQuestion];

  useEffect(() => {
    setTimeLeft(30);

    const timer = setInterval(() => {
      setTimeLeft((previousTime) => Math.max(0, previousTime - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestion]);

  useEffect(() => {
    if (timeLeft === 0) {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((previous) => previous + 1);
      } else {
        finishQuiz();
      }
    }
  }, [timeLeft, currentQuestion, questions.length]);

  function selectAnswer(optionIndex) {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion]: optionIndex
    }));
  }

  function finishQuiz() {
    let score = 0;

    questions.forEach((item, index) => {
      if (answers[index] === item.answer) {
        score += 1;
      }
    });

    onFinish({
      score,
      total: questions.length,
      answers
    });
  }

  if (!question) {
    return <p>No questions available.</p>;
  }

  return (
    <div className="quiz-page">
      <header className="quiz-topbar">
        <div>
          <p className="eyebrow">YOUR QUIZ</p>
          <h1>{subject}</h1>
        </div>

        <button className="secondary-button" onClick={onExit}>
          Exit Quiz
        </button>
      </header>

      <div className="quiz-progress">
        <span>
          Question {currentQuestion + 1} of {questions.length}
        </span>

        <span className={timeLeft <= 10 ? 'timer danger' : 'timer'}>
          ⏱ {timeLeft}s
        </span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{
            width: `${((currentQuestion + 1) / questions.length) * 100}%`
          }}
        />
      </div>

      <section className="question-card">
        <p className="question-number">
          QUESTION {currentQuestion + 1}
        </p>

        <h2>{question.question}</h2>

        <div className="options-list">
          {question.options.map((option, index) => (
            <button
              key={option}
              className={
                answers[currentQuestion] === index
                  ? 'option-button selected'
                  : 'option-button'
              }
              onClick={() => selectAnswer(index)}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span>{option}</span>
            </button>
          ))}
        </div>

        <div className="quiz-navigation">
          <button
            className="secondary-button"
            disabled={currentQuestion === 0}
            onClick={() =>
              setCurrentQuestion((previous) => previous - 1)
            }
          >
            ← Previous
          </button>

          {currentQuestion < questions.length - 1 ? (
            <button
              className="primary-button"
              onClick={() =>
                setCurrentQuestion((previous) => previous + 1)
              }
            >
              Next Question →
            </button>
          ) : (
            <button className="primary-button" onClick={finishQuiz}>
              Submit Quiz
            </button>
          )}
        </div>
      </section>

      <p className="quiz-tip">
        Select an answer before moving to the next question.
      </p>
    </div>
  );
}

export default QuizInterface;