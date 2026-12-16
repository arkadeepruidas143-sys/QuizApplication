import { useState } from 'react';

function StudentLogin({ onLogin }) {
  const [studentName, setStudentName] = useState('');
  const [studentCode, setStudentCode] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleLogin(event) {
    event.preventDefault();

    if (
      !studentName.trim() ||
      !studentCode.trim() ||
      !password.trim()
    ) {
      setError('Please fill in all fields.');
      return;
    }

    onLogin({
      studentName: studentName.trim(),
      studentCode: studentCode.trim()
    });
  }

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <div className="logo">Q</div>

        <h1>QUIZ APPLICATION</h1>
        <p className="subtitle">Student Login Portal</p>

        {error && <p className="error-message">{error}</p>}

        <label htmlFor="studentName">Student Name</label>
        <input
          id="studentName"
          type="text"
          placeholder="Enter your full name"
          value={studentName}
          onChange={(event) => setStudentName(event.target.value)}
        />

        <label htmlFor="studentCode">Student Code</label>
        <input
          id="studentCode"
          type="text"
          placeholder="Enter your student code"
          value={studentCode}
          onChange={(event) => setStudentCode(event.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button type="submit" className="primary-button">
          Login to Continue
        </button>

        <p className="login-note">
          Demo version · No database connected
        </p>
      </form>
    </div>
  );
}

export default StudentLogin;