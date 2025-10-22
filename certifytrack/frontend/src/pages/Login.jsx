import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, setAuthToken, setStoredUser } from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authAPI.login(formData);
      const { access_token, user } = response.data;
      
      setAuthToken(access_token);
      setStoredUser(user);
      
      // Redirect based on user role
      if (user.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/student-dashboard');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.response) {
        // Server responded with error status
        setError(error.response?.data?.detail || `Server error: ${error.response.status}`);
      } else if (error.request) {
        // Request was made but no response received
        setError('No response from server. Please check if the backend is running.');
      } else {
        // Something else happened
        setError('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to CertifyTrack
          </h2>
        </div>
        <form className="mt-8" onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
            <div>
              <label htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                style={{borderTopLeftRadius: '0.375rem', borderTopRightRadius: '0.375rem'}}
              />
            </div>
            <div>
              <label htmlFor="password">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                style={{borderBottomLeftRadius: '0.375rem', borderBottomRightRadius: '0.375rem'}}
              />
            </div>
          </div>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
              style={{width: '100%', justifyContent: 'center'}}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>

          <div className="text-center">
            <Link
              to="/register"
              className="text-blue-600"
              style={{textDecoration: 'none'}}
            >
              Don't have an account? Register here
            </Link>
          </div>

          <div className="mt-4 bg-gray-100 rounded-md" style={{padding: '1rem'}}>
            <h3 className="text-sm font-medium text-gray-700">Demo Accounts:</h3>
            <p className="text-xs text-gray-600 mt-1">
              Student: student@certifytrack.com / student123
            </p>
            <p className="text-xs text-gray-600">
              Admin: admin@certifytrack.com / admin123
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;