import { useState } from 'react';
import StudentLogin from './components/StudentLogin.jsx';
import SubjectDashboard from './components/SubjectDashboard.jsx';
import QuizInterface from './components/QuizInterface.jsx';
import QuizResult from './components/QuizResult.jsx';
import './QuizApplication.css';

function QuizApplication() {
  const [student, setStudent] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [result, setResult] = useState(null);

  function handleLogin(studentData) {
    setStudent(studentData);
  }

  function handleLogout() {
    setStudent(null);
    setSelectedSubject(null);
    setResult(null);
  }

  function handleSelectSubject(subject) {
    setSelectedSubject(subject);
    setResult(null);
  }

  function handleFinishQuiz(quizResult) {
    setResult(quizResult);
  }

  function handleBackToDashboard() {
    setSelectedSubject(null);
    setResult(null);
  }

  return (
    <div className="app-container">
      {!student ? (
        <StudentLogin onLogin={handleLogin} />
      ) : result ? (
        <QuizResult
          student={student}
          result={result}
          subject={selectedSubject}
          onRetry={() => setResult(null)}
          onDashboard={handleBackToDashboard}
        />
      ) : selectedSubject ? (
        <QuizInterface
          subject={selectedSubject}
          onFinish={handleFinishQuiz}
          onExit={handleBackToDashboard}
        />
      ) : (
        <SubjectDashboard
          student={student}
          onSelectSubject={handleSelectSubject}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default QuizApplication;