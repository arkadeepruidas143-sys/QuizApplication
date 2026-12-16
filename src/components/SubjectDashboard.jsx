const subjects = [
  {
    name: 'DSA',
    description: 'Data Structures and Algorithms',
    icon: '🧩'
  },
  {
    name: 'Java',
    description: 'Java Programming and OOP',
    icon: '☕'
  },
  {
    name: 'DBMS',
    description: 'Database Management System',
    icon: '🗄️'
  },
  {
    name: 'Full Stack Development',
    description: 'HTML, CSS, JavaScript and React',
    icon: '💻'
  }
];

function SubjectDashboard({ student, onSelectSubject, onLogout }) {
  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>QUIZ APPLICATION</h1>
          <p>Test your knowledge. Improve every day.</p>
        </div>

        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </header>

      <section className="welcome-section">
        <p className="eyebrow">STUDENT DASHBOARD</p>
        <h2>Welcome, {student.studentName}!</h2>
        <p>Student Code: {student.studentCode}</p>
      </section>

      <section className="subjects-section">
        <h2>Choose Your Subject</h2>
        <p className="section-description">
          Select a subject to start your quiz.
        </p>

        <div className="subject-grid">
          {subjects.map((subject) => (
            <button
              className="subject-card"
              key={subject.name}
              onClick={() => onSelectSubject(subject.name)}
            >
              <span className="subject-icon">{subject.icon}</span>
              <h3>{subject.name}</h3>
              <p>{subject.description}</p>
              <span className="question-count">10 Questions · 30 sec each</span>
              <span className="start-link">Start Quiz →</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default SubjectDashboard;