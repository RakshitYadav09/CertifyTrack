import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { getStoredUser, removeAuthToken } from '../services/api';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getStoredUser();

  const handleLogout = () => {
    removeAuthToken();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <nav className="nav">
      <div className="nav-container">
        <div className="nav-content">
          <div className="flex items-center">
            <Link to="/" style={{textDecoration: 'none'}}>
              <span className="text-xl font-bold text-blue-600">CertifyTrack</span>
            </Link>
          </div>

          <div className="flex items-center" style={{gap: '1rem'}}>
            <span className="text-gray-700">
              Welcome, {user.name} ({user.role})
            </span>
            
            {user.role === 'student' && (
              <Link
                to="/student-dashboard"
                className={`nav-link ${
                  location.pathname === '/student-dashboard' ? 'active' : ''
                }`}
              >
                Dashboard
              </Link>
            )}
            
            {user.role === 'admin' && (
              <Link
                to="/admin-dashboard"
                className={`nav-link ${
                  location.pathname === '/admin-dashboard' ? 'active' : ''
                }`}
              >
                Admin Panel
              </Link>
            )}
            
            <Link
              to="/verify"
              className={`nav-link ${
                location.pathname === '/verify' ? 'active' : ''
              }`}
            >
              Verify Certificate
            </Link>
            
            <button
              onClick={handleLogout}
              className="btn btn-danger"
              style={{fontSize: '0.875rem'}}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;