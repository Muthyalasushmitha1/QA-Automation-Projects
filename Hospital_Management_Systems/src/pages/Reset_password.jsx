import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Reset_password() {
  const [tokenValid, setTokenValid] = useState(false);
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('reset_token');
    if (token) {
      setTokenValid(true);
    } else {
      setTokenValid(false);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pw !== pw2) {
      setError('Passwords do not match');
      return;
    }
    if (pw.length < 6) {
      setError('Password too short (min 6 characters)');
      return;
    }
    console.log('Password reset for', localStorage.getItem('reset_email'));
    localStorage.removeItem('reset_token');
    localStorage.removeItem('reset_email');

    alert('Password reset successful. Redirecting to login.');
    navigate('/');
  };

  if (!tokenValid) {
    return (
      <div style={{ padding: 20 }}>
        <p>Invalid or expired token. Please request a new reset link.</p>
        <Link to="/forgot-password">Go to Forgot Password</Link>
      </div>
    );
  }

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'center', 
      height: '100vh', background: '#f5f5f5'
    }}>
      <form onSubmit={handleSubmit} style={{
        background: 'white', padding: 24, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        minWidth: 300
      }}>
        <h2>Set New Password</h2>

        <div>
          <label>New Password</label><br/>
          <input
            type="password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            style={{ width: '100%', padding: 8, marginBottom: 12 }}
            required
          />
        </div>

        <div>
          <label>Confirm Password</label><br/>
          <input
            type="password"
            value={pw2}
            onChange={e => setPw2(e.target.value)}
            style={{ width: '100%', padding: 8, marginBottom: 8 }}
            required
          />
        </div>
        {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}

        <button type="submit" style={{
          width: '100%', padding: 10, background: '#007bff', color: 'white',
          border: 'none', borderRadius: 4
        }}>
          Reset Password
        </button>

        <div style={{ marginTop: 12 }}>
          <Link to="/">Back to Login</Link>
        </div>
      </form>
    </div>
  );
}

export default Reset_password;
