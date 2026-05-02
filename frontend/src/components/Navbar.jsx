import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Cloud, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <Cloud className="brand-icon" />
          <span>CloudSync Notes</span>
        </Link>
        
        <div className="navbar-links">
          {user ? (
            <>
              <span className="user-email">Logged in as: {user.email}</span>
              <Link to="/dashboard" className="nav-link active">Dashboard</Link>
              <button className="btn-logout" onClick={handleLogout}>
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="btn-primary btn-sm">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
