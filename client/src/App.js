import './App.css';
import React, { useEffect, useState } from 'react';
import Login from './components/Login';
import DSASheet from './components/DSASheet';
import axios from 'axios';

// Set API base URL from env or default to localhost
axios.defaults.baseURL = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  const handleLogin = (newToken) => {
    setToken(newToken);
  };

  const handleLogout = () => {
    setToken(null);
  };

  return (
    <div className="app-container">
      {!token ? (
        <div className="login">
          <div className="login-card">
            <Login onLogin={handleLogin} />
          </div>
        </div>
      ) : (
        <DSASheet onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;