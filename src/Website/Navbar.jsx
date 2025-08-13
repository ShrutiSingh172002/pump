import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logoImage from "./logo.jpg";
import { useNavigate } from "react-router-dom";
import { AuthService } from "../services/authService";

const Navbar = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuthStatus();
    
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        checkAuthStatus();
      }
    };
    
    const interval = setInterval(checkAuthStatus, 5000); 
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const checkAuthStatus = async () => {
    try {
      const authenticated = await AuthService.isAuthenticated();
      setIsAuthenticated(authenticated);
    } catch (error) {
      console.error('Auth check error:', error);
      setIsAuthenticated(false);
    }
  };

  const handleLogout = async () => {
    try {
      await AuthService.logoutUser();
      setIsAuthenticated(false);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      setIsAuthenticated(false);
      navigate('/');
    }
  };

  return (
    <div className="navbar">
      <div className="navbar-logo" onClick={() => navigate("/")}>
        <img src={logoImage} alt="Company Logo" />
      </div>
      <div className="navbar-links">
        <span className="navbar-link" onClick={() => navigate("/")}>
          Home
        </span>
        <span className="navbar-link" onClick={() => navigate("/products")}>
          Products
        </span>
        <span className="navbar-link" onClick={() => navigate("/services")}>
          Services
        </span>
        <span className="navbar-link" onClick={() => navigate("/contact")}>
          Contact Us
        </span>
        
        {isAuthenticated ? (
          <span className="navbar-link logout-link" onClick={handleLogout}>
            Logout
          </span>
        ) : (
          <span className="navbar-link" onClick={() => navigate("/login")}>
            Login
          </span>
        )}
      </div>
    </div>
  );
};

export default Navbar;
