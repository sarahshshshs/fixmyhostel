import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [emailOrMatric, setEmailOrMatric] = useState('');
  const [password, setPassword] = useState('');
  const [alertMessage, setAlertMessage] = useState({ message: '', type: '' });

  const fakeAccounts = [
    {
      role: 'student',
      email: 'amira@student.usm.my',
      matric: '124322',
      password: 'amira123',
      redirect: '/student-dashboard',
    },
    {
      role: 'admin',
      email: 'admin@usm.my',
      matric: 'A123456',
      password: 'admin123',
      redirect: '/admin-dashboard',
    },
    {
      role: 'maintenance',
      email: 'maintenance@usm.my',
      matric: 'M123456',
      password: 'maint123',
      redirect: '/maintenance-dashboard',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = fakeAccounts.find(
      (acc) =>
        (acc.email === emailOrMatric || acc.matric === emailOrMatric) &&
        acc.password === password
    );

    if (user) {
      setAlertMessage({
        message: `✅ Welcome, ${user.role.toUpperCase()}! Redirecting...`,
        type: 'success',
      });
      setTimeout(() => {
        navigate(user.redirect);
      }, 1500);
    } else {
      setAlertMessage({
        message: '❌ Invalid credentials. Please try again.',
        type: 'error',
      });
      setTimeout(() => {
        setAlertMessage({ message: '', type: '' });
      }, 12000);
    }
  };

  return (
     <div className="auth-card">
      {/* ✅ Alert message ABOVE the auth card */}
      {alertMessage.message && (
        <div className={`custom-alert ${alertMessage.type}`}>
          {alertMessage.message}
        </div>
      )}

     
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Welcome Back</h2>
          <p>Login to access your account</p>

          <label htmlFor="loginId">Email / Matric Number</label>
          <input
            type="text"
            id="loginId"
            placeholder="student@student.usm.my"
            value={emailOrMatric}
            onChange={(e) => setEmailOrMatric(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary">
            Login
          </button>

          <div className="login-hint">
            <p><strong>Test Credentials:</strong></p>
            <ul>
              <li>👩‍🎓 Student → <code>amira@student.usm.my</code> / <code>amira123</code></li>
              <li>👩‍💼 Admin → <code>admin@usm.my</code> / <code>admin123</code></li>
              <li>👷 Maintenance → <code>maintenance@usm.my</code> / <code>maint123</code></li>
            </ul>
          </div>
        </form>
      </div>
  
  );
}

export default Login;
