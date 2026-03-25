import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiZap, FiCpu, FiMonitor, FiLayout, FiArrowRight, FiUser, FiActivity, FiAward } from 'react-icons/fi';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    setProfile(savedProfile);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="home-guide-page dark">
      <div className="animated-bg">
        <div className="glow-sphere sphere-1"></div>
        <div className="glow-sphere sphere-2"></div>
      </div>
      
      <div className="home-content-wrapper">
        {/* Profile Sidebar */}
        <motion.div 
          className="profile-sidebar glass hover-3d-card"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="profile-header">
            <div className="profile-avatar-large">
              <FiUser size={50} />
            </div>
            <h2>{profile.name || 'Founder'}</h2>
            <p className="text-gradient font-bold">{profile.role || 'Entrepreneur'}</p>
          </div>
          
          <div className="profile-stats">
            <div className="stat-item">
              <FiAward className="stat-icon" />
              <div>
                <h4>Experience</h4>
                <p>{profile.experienceLevel || 'Beginner'}</p>
              </div>
            </div>
            <div className="stat-item">
              <FiActivity className="stat-icon" />
              <div>
                <h4>Focus</h4>
                <p>{profile.interests || 'Tech & AI'}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Guide Container */}
        <motion.div 
          className="home-guide-container glass hover-3d-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="guide-header">
            <h1>{getGreeting()}, {profile.name ? profile.name.split(' ')[0] : 'Founder'}!</h1>
            <p>Welcome to your intelligent startup partner.</p>
          </div>

          <div className="guide-content">
            <div className="guide-section glass glow-box">
              <h3>What is Launchify AI?</h3>
              <p style={{ opacity: 0.8, marginBottom: "15px" }}>It acts as your autonomous multi-agent co-founder to:</p>
              <ul className="guide-list">
                <li><FiZap className="list-icon" /> Brainstorm and validate ideas</li>
                <li><FiMonitor className="list-icon" /> Analyze market gaps & trends</li>
                <li><FiLayout className="list-icon" /> Architect brand & growth strategy</li>
                <li><FiCpu className="list-icon" /> Instantly generate PPT pitch decks</li>
              </ul>
            </div>

            <div className="guide-section glass glow-box">
              <h3>Your Journey Starts Here</h3>
              <ol className="guide-steps">
                <li>Define your target industry and niche</li>
                <li>Review the AI-generated competitor analysis</li>
                <li>Tweak your brand messaging and aesthetics</li>
                <li>Download your investor-ready pitch presentation</li>
              </ol>
            </div>
          </div>

          <div className="guide-actions">
            <button 
              className="btn btn-primary btn-large glass-btn hover-3d launch-btn"
              onClick={() => navigate('/dashboard')}
            >
              Enter Dashboard <FiArrowRight className="inline-icon" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;
