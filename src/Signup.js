import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiUserPlus, FiArrowRight } from "react-icons/fi";
import { FaRocket } from "react-icons/fa";
import { API_BASE_URL } from "./config";
import "./Auth.css";

function Signup({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.detail || "Signup failed");
        return;
      }

      const loginRes = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const loginData = await loginRes.json();

      if (loginData.access_token) {
        localStorage.setItem("token", loginData.access_token);
        setToken(loginData.access_token);
        navigate("/onboarding");
      }
    } catch (error) {
      console.error(error);
      alert("Error during signup");
    }
  };

  return (
    <div className="auth-page">
      {/* 🚀 Left Hero Section */}
      <div className="auth-hero desktop-only">
        <div className="animated-bg">
          <div className="glow-sphere sphere-1"></div>
          <div className="glow-sphere sphere-2"></div>
          <div className="glow-sphere sphere-3"></div>
          <div className="network-grid"></div>
        </div>
        <motion.div 
          className="auth-hero-content"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="auth-catchy-title">
            Your Startup Journey<br/>
            <span className="text-gradient">Starts Here.</span>
          </h1>
          <p className="auth-catchy-subtitle">
            Meet your dedicated AI co-founder and generate unparalleled market insights instantly.
          </p>
          
          <div className="auth-floating-graphics">
             <div className="visual-core glass glow-box floating-core">
               <FiUserPlus className="core-icon text-gradient" />
               <div className="core-ring core-ring-1"></div>
               <div className="core-ring core-ring-2"></div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 🔐 Right Auth Content */}
      <div className="auth-content">
        <Link to="/" className="back-to-home">
          <FaRocket className="logo-icon text-gradient" /> LaunchifyAI
        </Link>

        <motion.div 
          className="auth-box glass hover-3d-card"
          initial={{ opacity: 0, y: -50, rotateY: 10 }}
          animate={{ opacity: 1, y: 0, rotateY: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="auth-header">
            <h2><FiUserPlus className="inline-icon text-gradient" /> Start Your Startup Journey</h2>
            <p>Create your AI-powered startup in minutes</p>
          </div>

          <form onSubmit={handleSignup} className="auth-form">
            <div className="input-group">
              <input
                type="email"
                placeholder="Email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full hover-3d glass-btn">
              Sign Up <FiArrowRight className="inline-icon" />
            </button>
          </form>

          <p className="auth-footer">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">Log in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default Signup;
