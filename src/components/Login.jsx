import { useState } from 'react';
import { getApiErrorMessage } from '../services/apiClient';
import { loginUser } from '../services/authApi';

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const loggedInUser = await loginUser({ email, password });
      const displayName = loggedInUser?.fullName || loggedInUser?.name || loggedInUser?.email || 'User';
      setMessage('Login successful! Welcome, ' + displayName);
      onLoginSuccess?.(loggedInUser);
    } catch (error) {
      setMessage(getApiErrorMessage(error, 'Login failed!'));
    }
  };

  return (
    <div style={{ maxWidth: '300px', margin: '20px auto', textAlign: 'left' }}>
      <h3>User Login</h3>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: '10px' }}>
          <label>Email: </label><br/>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '6px' }} />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password: </label><br/>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%', padding: '6px' }} />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#007BFF', color: 'white', border: 'none', cursor: 'pointer' }}>
          Login
        </button>
      </form>
      <p style={{ marginTop: '10px', color: 'blue' }}>{message}</p>
    </div>
  );
}

export default Login;