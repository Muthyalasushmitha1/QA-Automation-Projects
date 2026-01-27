import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Forgot_password() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validateEmail = (em) => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(em);
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
    if (!e.target.value) {
      setError('Email is required');
    } else if (!validateEmail(e.target.value)) {
      setError('Invalid email format');
    } else {
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || error) return;

    const token = Math.random().toString(36).substring(2) + Date.now();
    localStorage.setItem('reset_token', token);
    localStorage.setItem('reset_email', email);

    alert('Reset link sent to your email');

    navigate('/reset-password');
  };

  const isValid = email && !error;

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center', 
      height: '100vh', background: '#f5f5f5'
    }}>
      <form onSubmit={handleSubmit} style={{
        background: 'white', padding: 24, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        minWidth: 300
      }}>
        <h2>Reset Password</h2>

        <div>
          <label>Email</label><br/>
          <input
            type="email"
            value={email}
            onChange={handleChange}
            placeholder="you@example.com"
            style={{ width: '100%', padding: 8, marginBottom: 8 }}
          />
          {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}
        </div>

        <button type="submit" disabled={!isValid} style={{
          width: '100%', padding: 10, background: isValid ? '#007bff' : '#ccc',
          color: 'white', border: 'none', borderRadius: 4
        }}>
          Send Reset Link
        </button>

        <div style={{ marginTop: 12 }}>
          <Link to="/">Back to Login</Link>
        </div>
      </form>
    </div>
  );
}

export default Forgot_password;
