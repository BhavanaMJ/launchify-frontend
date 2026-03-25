import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { FaRocket } from "react-icons/fa";
import { API_BASE_URL } from "./config";
import "./Auth.css";

function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok && data.access_token) {
        localStorage.setItem("token", data.access_token);
        setToken(data.access_token);
        navigate("/dashboard");
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      console.error(error);
      alert("Error logging in");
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
            Build the Future <br/>
            <span className="text-gradient">Faster Than Ever.</span>
          </h1>
          <p className="auth-catchy-subtitle">
            Experience the power of multiple autonomous AI agents architecting your startup in seconds.
          </p>
          
          <div className="auth-floating-graphics">
             <div className="visual-core glass glow-box floating-core">
               <FaRocket className="core-icon text-gradient" />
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
          initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="auth-header">
            <h2>Welcome Back</h2>
            <p>Continue building your startup journey</p>
          </div>

          <form onSubmit={handleLogin} className="auth-form">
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
              Login <FiArrowRight className="inline-icon" />
            </button>
          </form>

          <p className="auth-footer">
            Don’t have an account?{" "}
            <Link to="/signup" className="auth-link">Create one</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default Login;
