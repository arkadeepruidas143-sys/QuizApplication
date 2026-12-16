function QuizResult({
  student,
  result,
  subject,
  onRetry,
  onDashboard
}) {
  const percentage =
    result.total > 0
      ? Math.round((result.score / result.total) * 100)
      : 0;

  const passed = percentage >= 40;

  return (
    <div className="result-container">
      <section className="result-card">
        <div className="result-icon">
          {passed ? '🏆' : '📚'}
        </div>

        <p className="eyebrow">QUIZ COMPLETED</p>
        <h1>{passed ? 'Congratulations!' : 'Keep Practising!'}</h1>

        <p className="result-student">
          {student.studentName} · {student.studentCode}
        </p>

        <p className="result-subject">Subject: {subject}</p>

        <div className="score-circle">
          <strong>{percentage}%</strong>
          <span>Score</span>
        </div>

        <div className="result-stats">
          <div>
            <strong>{result.score}</strong>
            <span>Correct</span>
          </div>

          <div>
            <strong>{result.total - result.score}</strong>
            <span>Incorrect / Unanswered</span>
          </div>

          <div>
            <strong>{result.total}</strong>
            <span>Total Questions</span>
          </div>
        </div>

        <p className={passed ? 'pass-message' : 'fail-message'}>
          {passed
            ? 'You passed the demo quiz!'
            : 'You need at least 40% to pass this demo quiz.'}
        </p>

        <div className="result-actions">
          <button className="primary-button" onClick={onRetry}>
            Try Again
          </button>

          <button className="secondary-button" onClick={onDashboard}>
            Back to Dashboard
          </button>
        </div>
      </section>
    </div>
  );
}

export default QuizResult;