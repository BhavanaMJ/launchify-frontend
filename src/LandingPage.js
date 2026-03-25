import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FiMonitor, FiCpu, FiGlobe, FiLayers, FiShield, FiZap, FiMoon, FiSun, FiMenu, FiX } from "react-icons/fi";
import { FaRocket } from "react-icons/fa";
import "./LandingPage.css";

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.className = "dark";
  }, []);

  const floatingAnimation = {
    y: ["-10px", "10px"],
    transition: {
      duration: 3,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut",
    },
  };

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Why Us", href: "#why-us" },
    { name: "How It Works", href: "#how-it-works" },
  ];

  const features = [
    { icon: <FiCpu />, title: "AI Idea Generation", desc: "Turn your thoughts into structured startup ideas" },
    { icon: <FiGlobe />, title: "Market Intelligence", desc: "Understand demand, trends, and opportunities" },
    { icon: <FiShield />, title: "Competitor Analysis", desc: "See what exists and find your edge" },
    { icon: <FiLayout />, title: "Branding System", desc: "Get names, positioning, and identity" },
    { icon: <FiZap />, title: "Growth Strategy", desc: "Go-to-market plans and scaling ideas" },
    { icon: <FiMonitor />, title: "Pitch Deck Generator", desc: "Investor-ready presentations instantly" },
  ];

  function FiLayout(props) {
    return <FiLayers {...props} />;
  }

  return (
    <div className="landing-container dark">
      {/* Dynamic Background */}
      <div className="animated-bg">
        <div className="glow-sphere sphere-1"></div>
        <div className="glow-sphere sphere-2"></div>
        <div className="glow-sphere sphere-3"></div>
        <div className="network-grid"></div>
      </div>

      {/* NAVBAR */}
      <nav className="navbar glass glow-box">
        <div className="nav-logo">
          <FaRocket className="logo-icon" />
          <span>LaunchifyAI</span>
        </div>
        
        <div className="nav-links desktop-only">
          {navLinks.map((link, idx) => (
            <a key={idx} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </div>

        <div className="nav-actions desktop-only">
          <Link to="/login" className="btn btn-ghost">Login</Link>
          <Link to="/signup" className="btn btn-primary glass-btn">Get Started</Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mobile-menu glass"
        >
          {navLinks.map((link, idx) => (
            <a key={idx} href={link.href} className="nav-link mobile-link" onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </a>
          ))}
          <div className="mobile-actions">
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/signup" className="btn btn-primary glass-btn">Get Started</Link>
          </div>
        </motion.div>
      )}

      {/* HERO SECTION */}
      <section className="hero">
        {/* Floating 3D Elements */}
        <motion.div animate={floatingAnimation} className="floating-element el-1 glass">
          <FiCpu size={40} color="var(--primary-color)" />
        </motion.div>
        <motion.div animate={floatingAnimation} transition={{ delay: 0.5, duration: 4 }} className="floating-element el-2 glass">
          <FiZap size={40} color="var(--secondary-color)" />
        </motion.div>
        <motion.div animate={floatingAnimation} transition={{ delay: 1, duration: 3.5 }} className="floating-element el-3 glass">
          <FiShield size={40} color="var(--accent-color)" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <h1 className="hero-title">
            Build Your <span className="text-gradient">Startup</span>{' '}
            <Typewriter
              words={['with AI', 'in Minutes', 'Instantly']}
              loop={true}
              cursor
              cursorStyle='_'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </h1>
          <h2 className="hero-subtitle">
            From idea to investor-ready pitch — Launchify AI helps you validate, build, and present your startup in minutes.
          </h2>
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary btn-large glass-btn hover-3d">
              Get Started Free <FaRocket className="inline-icon" />
            </Link>
            <Link to="/signup" className="btn btn-outline btn-large glass hover-3d">Explore Demo</Link>
          </div>
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Next-Gen <span className="text-gradient">Features</span></h2>
          <p className="section-desc">Experience cutting-edge capabilities with our 3D interactive interface.</p>
        </div>
        
        <div className="features-grid">
          {features.map((feat, idx) => (
            <motion.div 
              key={idx}
              className="feature-card glass hover-3d-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
            >
              <div className="icon-wrapper glass glow-box icon-3d">
                {feat.icon}
              </div>
              <h3 className="card-title">{feat.title}</h3>
              <p className="card-desc">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY US SECTION */}
      <section id="why-us" className="why-us-section">
        <div className="why-us-container">
          <motion.div 
            className="why-us-content"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Why Choose <span className="text-gradient">LaunchifyAI?</span></h2>
            <p className="why-desc glass-text">
              Launchify AI acts as your AI co-founder. We merge deep multi-agent logic with an unyielding performance interface. Turn any raw idea into a structured, investor-ready startup in minutes without doing any of the tedious manual research.
            </p>
            <ul className="why-list">
              <li><FiZap className="list-icon" /> All-in-one startup builder</li>
              <li><FiMonitor className="list-icon" /> Faster than traditional research</li>
              <li><FiShield className="list-icon" /> Built for students, founders & innovators</li>
              <li><FiLayout className="list-icon" /> Structured outputs (not random AI text)</li>
              <li><FiCpu className="list-icon" /> Designed for real-world pitching</li>
            </ul>
          </motion.div>
          
          <motion.div 
            className="why-us-visual"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="visual-core glass glow-box floating-core">
               <FiCpu className="core-icon" />
               <div className="core-ring core-ring-1"></div>
               <div className="core-ring core-ring-2"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="features-section">
        <div className="section-header">
          <h2 className="section-title">How It <span className="text-gradient">Works</span></h2>
        </div>
        
        <div className="features-grid">
          <motion.div className="feature-card glass hover-3d-card" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <div className="icon-wrapper glass glow-box icon-3d" style={{fontSize: "40px", fontWeight: "bold"}}>1</div>
            <h3 className="card-title">Enter your idea or industry</h3>
          </motion.div>
          <motion.div className="feature-card glass hover-3d-card" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2, duration: 0.5 }}>
            <div className="icon-wrapper glass glow-box icon-3d" style={{fontSize: "40px", fontWeight: "bold"}}>2</div>
            <h3 className="card-title">AI builds your startup step-by-step</h3>
          </motion.div>
          <motion.div className="feature-card glass hover-3d-card" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.5 }}>
            <div className="icon-wrapper glass glow-box icon-3d" style={{fontSize: "40px", fontWeight: "bold"}}>3</div>
            <h3 className="card-title">Refine and export your pitch deck</h3>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer glass">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="nav-logo">
              <FaRocket className="logo-icon text-gradient" />
              <span>LaunchifyAI</span>
            </div>
            <p className="footer-slogan">Empowering the next generation of AI startups.</p>
          </div>
          <div className="footer-links-group">
            <h4>Quick Links</h4>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#why-us">Why Us</a>
          </div>
          <div className="footer-links-group">
            <h4>Legal</h4>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LaunchifyAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
