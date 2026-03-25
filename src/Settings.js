import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLogOut, FiMoon, FiSun, FiUser, FiArrowLeft, FiSettings } from 'react-icons/fi';
import './Settings.css';

function Settings() {
  const navigate = useNavigate();
  const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="settings-page dark">
      <div className="animated-bg">
        <div className="glow-sphere sphere-1"></div>
      </div>
      
      <motion.div 
        className="settings-container glass"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="settings-header">
          <button className="icon-btn back-btn" onClick={() => navigate('/dashboard')}><FiArrowLeft /></button>
          <h2><FiSettings className="inline-icon" /> Settings</h2>
          <div></div>
        </div>

        <div className="settings-content">
          <div className="settings-section">
            <h3>Profile Information</h3>
            <div className="settings-card glass">
              <div className="profile-row">
                <div className="profile-avatar"><FiUser size={40} /></div>
                <div className="profile-details">
                  <h4>{userProfile.name || 'Founder'}</h4>
                  <p>{userProfile.role || 'Entrepreneur'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h3>Account</h3>
            <div className="settings-card glass flex-between">
              <div>
                <h4>Sign Out</h4>
                <p>Log out of your account on this device</p>
              </div>
              <button className="btn btn-ghost danger-btn" onClick={handleLogout}>
                <FiLogOut className="inline-icon" /> Logout
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Settings;
