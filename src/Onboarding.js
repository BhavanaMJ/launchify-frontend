import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiSkipForward } from "react-icons/fi";
import { FaRocket } from "react-icons/fa";
import "./Onboarding.css";

function Onboarding() {
  const navigate = useNavigate();
  const [prefs, setPrefs] = useState({
    name: "",
    role: "Founder",
    interests: "",
    experience: "Beginner"
  });

  const handleSkip = () => {
    localStorage.setItem("userProfile", JSON.stringify({ skipped: true }));
    navigate("/home");
  };

  const handleContinue = () => {
    localStorage.setItem("userProfile", JSON.stringify(prefs));
    navigate("/home");
  };

  return (
    <div className="onboarding-page dark">
       <div className="animated-bg">
        <div className="glow-sphere sphere-1"></div>
        <div className="glow-sphere sphere-2"></div>
      </div>

      <div className="onboarding-container glass">
        <div className="onboarding-header">
          <FaRocket className="logo-icon text-gradient" />
          <h2>Profile Setup</h2>
          <p>Personalize your AI co-founder experience.</p>
        </div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <label className="onboarding-label">Your Name</label>
          <input 
            type="text" 
            placeholder="John Doe" 
            value={prefs.name}
            onChange={e => setPrefs({...prefs, name: e.target.value})}
            className="onboarding-select"
          />

          <label className="onboarding-label">Role</label>
          <select 
            className="onboarding-select"
            value={prefs.role}
            onChange={e => setPrefs({...prefs, role: e.target.value})}
          >
            <option value="Student">Student</option>
            <option value="Founder">Founder</option>
            <option value="Developer">Developer</option>
          </select>

          <label className="onboarding-label">Interests (e.g. Edtech, Fintech)</label>
          <input 
            type="text" 
            placeholder="AI, Healthtech..." 
            value={prefs.interests}
            onChange={e => setPrefs({...prefs, interests: e.target.value})}
            className="onboarding-select"
          />



          <div className="onboarding-actions">
            <button onClick={handleSkip} className="btn btn-ghost">Skip for now <FiSkipForward/></button>
            <button onClick={handleContinue} className="btn btn-primary glass-btn">Continue <FiArrowRight/></button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Onboarding;
