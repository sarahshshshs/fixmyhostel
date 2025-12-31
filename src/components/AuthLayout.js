import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './Auth.css'; // We will create this file next

function AuthLayout() {
  return (
    <div className="auth-container">
      <div className="auth-header">
        {/* You can replace this with your actual logo */}
        <div className="logo">
          <svg /* A simple placeholder icon */
            width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M19 8V14M16 11H22" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1>FixMyHostel</h1>
        <p>Complaint & Feedback System</p>
      </div>

      <div className="auth-card">
        <div className="auth-tabs">
          <NavLink 
            to="/login"
            className={({ isActive }) => (isActive ? 'active-tab' : '')}
          >
            Login
          </NavLink>
          <NavLink 
            to="/signup"
            className={({ isActive }) => (isActive ? 'active-tab' : '')}
          >
            Sign Up
          </NavLink>
        </div>
        
        {/* This Outlet will render either <Login /> or <SignUp /> */}
        <div className="auth-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
