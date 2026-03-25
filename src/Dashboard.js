import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  FiLogOut, FiDownload, FiPlus, FiUser, 
  FiActivity, FiGlobe, FiShield, FiZap, FiMonitor, FiSettings, FiLayers, FiDollarSign, FiType, FiArrowRight
} from "react-icons/fi";
import { FaRocket } from "react-icons/fa";
import ReactMarkdown from "react-markdown";
import { API_BASE_URL } from "./config";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0); 
  const [activeStep, setActiveStep] = useState(0); // 0: Form1, 1: Name select, 2: Theme select, 3: Output
  const [currentFact, setCurrentFact] = useState(0);
  
  const startupFacts = [
    "Did you know? Airbnb's first pitch deck was rejected by 7 prominent Silicon Valley investors.",
    "Fact: 90% of startups fail. The AI is optimizing your strategy to put you in the top 10%.",
    "Fun Fact: Google was originally named 'BackRub'.",
    "Did you know? Slack was originally an internal communication tool developed for a gaming company.",
    "Fact: Y Combinator evaluates over 10,000 applications twice a year but accepts only about 1.5%.",
    "Fun Fact: Steve Jobs and Steve Wozniak originally sold a scientific calculator and a VW bus to fund Apple.",
    "Did you know? Facebook’s first angel investment was $500,000 from Peter Thiel in 2004.",
    "Fact: It takes an average of 6 months for a B2B startup to close its first enterprise deal.",
    "Fun Fact: Netflix was born after Reed Hastings got a $40 late fee for a VHS copy of Apollo 13.",
    "Fact: Brian Chesky sold 'Obama O's' and 'Cap'n McCain's' cereal to fund Airbnb's early days."
  ];

  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setCurrentFact((prev) => (prev + 1) % startupFacts.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const [formData, setFormData] = useState({
    industry: "",
    targetAudience: "General Consumers",
    problem: "Inefficiency & Time Loss",
    budget: "₹1L - ₹5L",
    region: "India",
    startupName: "",
    brandTheme: "Modern & Minimalist"
  });

  const [suggestedNames, setSuggestedNames] = useState([]);
  const [startupData, setStartupData] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const res = await fetch(`${API_BASE_URL}/my-startups`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.startups) {
        setHistory(data.startups.reverse());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextToNames = async (e) => {
    e.preventDefault();
    if (!formData.industry) return;
    
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/suggest-names`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ 
          industry: formData.industry, 
          audience: formData.targetAudience, 
          problem: formData.problem, 
          region: formData.region 
        })
      });
      const data = await res.json();
      if (data.names && data.names.length > 0) {
        setSuggestedNames(data.names);
        setActiveStep(1);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch startup names. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectName = (name) => {
    setFormData({ ...formData, startupName: name });
    setActiveStep(2);
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!formData.startupName || !formData.brandTheme) return;
    
    setLoading(true);
    setStartupData(null);
    setActiveStep(3);

    try {
      const token = localStorage.getItem("token");
      const headers = { "Content-Type": "application/json", "Authorization": `Bearer ${token}` };

      setLoadingStep(1);
      const ideaRes = await fetch(`${API_BASE_URL}/api/generate-idea`, {
        method: 'POST', headers, body: JSON.stringify({ industry: formData.industry, startup_name: formData.startupName })
      });
      const ideaData = await ideaRes.json();
      
      setLoadingStep(2);
      const marketRes = await fetch(`${API_BASE_URL}/api/analyze-market`, {
        method: 'POST', headers, body: JSON.stringify({ idea: ideaData.idea })
      });
      const marketData = await marketRes.json();

      setLoadingStep(3);
      const compRes = await fetch(`${API_BASE_URL}/api/analyze-competitors`, {
        method: 'POST', headers, body: JSON.stringify({ idea: ideaData.idea })
      });
      const compData = await compRes.json();

      setLoadingStep(4);
      const stratRes = await fetch(`${API_BASE_URL}/api/generate-strategy`, {
        method: 'POST', headers, body: JSON.stringify({ 
          idea: ideaData.idea, 
          market_analysis: marketData.market_analysis, 
          competitor_analysis: compData.competitor_analysis 
        })
      });
      const stratData = await stratRes.json();

      setLoadingStep(5);
      const pitchRes = await fetch(`${API_BASE_URL}/api/generate-pitch`, {
        method: 'POST', headers, body: JSON.stringify({ 
          name: formData.startupName,
          theme: formData.brandTheme,
          idea: ideaData.idea, 
          market_analysis: marketData.market_analysis, 
          competitor_analysis: compData.competitor_analysis,
          marketing: stratData.marketing,
          branding: stratData.branding
        })
      });
      const pitchData = await pitchRes.json();

      const finalData = {
        name: formData.startupName,
        industry: formData.industry,
        theme: formData.brandTheme,
        idea: ideaData.idea,
        market: marketData.market_analysis,
        competitors: compData.competitor_analysis,
        branding: stratData.branding,
        marketing: stratData.marketing,
        pitch: pitchData.pitch,
        pitch_deck: pitchData.pitch_deck
      };
      
      setStartupData(finalData);
      await fetchHistory();

    } catch (err) {
      console.error(err);
      alert("AI Generation failed.");
      setActiveStep(0);
    } finally {
      setLoading(false);
      setLoadingStep(0);
    }
  };

  const loadFromHistory = (item) => {
    setFormData({
      industry: item.industry || item.startup_idea?.substring(0, 15) || "",
      startupName: item.name || "Historical Startup",
      brandTheme: item.theme || "Modern"
    });
    setStartupData({
      name: item.name || "Historical Startup",
      industry: item.industry || "Unknown",
      theme: item.theme || "Modern",
      idea: item.startup_idea || item.idea,
      market: item.market_analysis || item.market,
      competitors: item.competitor_analysis || item.competitors,
      branding: item.branding,
      marketing: item.marketing,
      pitch: item.pitch,
      pitch_deck: item.pitch_deck || "pitch_deck.pptx"
    });
    setActiveStep(3);
  };

  const downloadPPT = async () => {
    if (!startupData || !startupData.pitch_deck) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/download-ppt?file=${encodeURIComponent(startupData.pitch_deck)}`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${startupData.name.replace(/\s+/g,"_")}_Pitch_Deck.pptx`;
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    } catch (error) {
      console.error("Error downloading PPT", error);
    }
  };

  const userProfile = JSON.parse(localStorage.getItem("userProfile") || "{}");
  const userName = userProfile.name || "Founder";

  return (
    <div className="dashboard-container dark">
      <div className="animated-bg">
        <div className="glow-sphere sphere-1"></div>
        <div className="glow-sphere sphere-2"></div>
      </div>

      <nav className="dashboard-nav glass">
        <div className="nav-logo">
          <FaRocket className="logo-icon text-gradient" />
          <span>LaunchifyAI</span>
        </div>
        <div className="nav-actions">
           <button onClick={() => navigate('/settings')} className="icon-btn" title="Settings"><FiSettings /></button>
           <button onClick={handleLogout} className="btn btn-ghost btn-sm" style={{marginLeft: "10px"}}>
             <FiLogOut className="inline-icon" /> Logout
           </button>
        </div>
      </nav>

      <div className="dashboard-layout">
        {/* LEFT SIDEBAR */}
        <aside className="dashboard-sidebar glass glow-box">
          <button className="btn btn-primary btn-full glass-btn" onClick={() => { setActiveStep(0); setStartupData(null); setFormData({...formData, industry: "", startupName: ""}); }}>
            <FiPlus className="inline-icon" /> New Startup
          </button>

          <div className="sidebar-history">
            <h4>Your Startups</h4>
            {history.length > 0 ? history.map((item, idx) => (
              <div key={idx} className="history-item hover-bg" onClick={() => loadFromHistory(item)}>
                {item.name || `Startup ${idx + 1}`}
              </div>
            )) : <p className="no-history">No recent startups</p>}
          </div>

          <div className="sidebar-footer">
            <div className="user-profile">
              <div className="user-avatar"><FiUser /></div>
              <span>{userName}</span>
            </div>
          </div>
        </aside>

        {/* MAIN WORKSPACE */}
        <main className="dashboard-workspace">
          {activeStep === 0 && !loading && (
            <motion.div className="form-workspace glass glow-box" initial={{opacity:0}} animate={{opacity:1}}>
              <div className="workspace-header">
                <h2>Phase 1: Market Fit</h2>
                <p>Define your core business parameters.</p>
              </div>
              
              <form onSubmit={handleNextToNames} className="startup-config-form">
                  <div className="input-group">
                    <label>Industry / Niche *</label>
                    <div className="input-wrapper">
                      <input type="text" name="industry" value={formData.industry} onChange={handleInputChange} placeholder="e.g. AI Healthcare, FinTech" required />
                    </div>
                  </div>
                  
                  <div className="input-group">
                    <label>Target Audience</label>
                    <div className="input-wrapper">
                      <select name="targetAudience" value={formData.targetAudience} onChange={handleInputChange}>
                        <option value="General Consumers">General Consumers (B2C)</option>
                        <option value="Small Businesses">Small Businesses (SMBs)</option>
                        <option value="Enterprise">Enterprise (B2B)</option>
                        <option value="Students">Students & Gen Z</option>
                        <option value="Freelancers">Freelancers & Creators</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Problem to Solve</label>
                    <div className="input-wrapper">
                      <select name="problem" value={formData.problem} onChange={handleInputChange}>
                        <option value="Inefficiency & Time Loss">Inefficiency & Time Loss</option>
                        <option value="High Costs">High Costs</option>
                        <option value="Lack of Accessibility">Lack of Accessibility</option>
                        <option value="Poor User Experience">Poor User Experience</option>
                        <option value="Security & Trust">Security & Trust</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="input-group">
                    <label>Budget Range</label>
                    <div className="input-wrapper">
                      <select name="budget" value={formData.budget} onChange={handleInputChange}>
                        <option value="₹10K - ₹50K">₹10K - ₹50K</option>
                        <option value="₹50K - ₹1L">₹50K - ₹1L</option>
                        <option value="₹1L - ₹5L">₹1L - ₹5L</option>
                        <option value="₹5L+">₹5L+</option>
                      </select>
                    </div>
                  </div>

                  <div className="input-group">
                    <label>Region</label>
                    <div className="input-wrapper">
                      <select name="region" value={formData.region} onChange={handleInputChange}>
                        <option value="India">India</option>
                        <option value="North America">North America</option>
                        <option value="Europe">Europe</option>
                        <option value="Global">Global</option>
                      </select>
                    </div>
                  </div>

                <button type="submit" className="btn btn-primary btn-large generate-btn btn-full hover-3d glass-btn">
                  Continue to Naming <FiArrowRight className="inline-icon" />
                </button>
              </form>
            </motion.div>
          )}

          {activeStep === 1 && !loading && (
            <motion.div className="form-workspace glass glow-box name-selector" initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}}>
              <div className="workspace-header">
                <h2>Phase 2: Brand Identity</h2>
                <p>Select a perfect name for your startup.</p>
              </div>
              <div className="name-options">
                {suggestedNames.map((name, i) => (
                  <button key={i} className="name-card glass hover-3d" onClick={() => handleSelectName(name)}>
                    <h3>{name}</h3>
                  </button>
                ))}
              </div>
              <button className="btn btn-ghost" onClick={() => setActiveStep(0)}>Back</button>
            </motion.div>
          )}

          {activeStep === 2 && !loading && (
            <motion.div className="form-workspace glass glow-box theme-selector" initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}}>
              <div className="workspace-header">
                <h2>Phase 3: Brand Theme</h2>
                <p>How should {formData.startupName} feel to customers?</p>
              </div>
              <form onSubmit={handleGenerate}>
                <div className="input-group">
                  <label>Select Aesthetic</label>
                  <div className="input-wrapper">
                    <select name="brandTheme" value={formData.brandTheme} onChange={handleInputChange}>
                      <option value="Modern & Minimalist">Modern & Minimalist</option>
                      <option value="Fiery & Bold">Fiery & Bold</option>
                      <option value="Calm & Cozy">Calm & Cozy</option>
                      <option value="Corporate & Professional">Corporate & Professional</option>
                      <option value="Playful & Creative">Playful & Creative</option>
                    </select>
                  </div>
                </div>
                <div style={{display: 'flex', gap: '15px', marginTop: '30px'}}>
                  <button type="button" className="btn btn-ghost" onClick={() => setActiveStep(1)}>Back</button>
                  <button type="submit" className="btn btn-primary btn-full glass-btn hover-3d">
                    Generate Startup <FaRocket className="inline-icon"/>
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {loading && (
            <motion.div className="loading-workspace glass glow-box" initial={{opacity:0}} animate={{opacity:1}}>
              <div className="ai-preloader">
                <div className="orb-core"></div>
                <div className="orb-ring orb-ring-1"></div>
                <div className="orb-ring orb-ring-2"></div>
                <span className="inner-emoji">🤖</span>
              </div>
              <h2 className="loading-title text-gradient">AI Co-Founder is Cooking...</h2>
              <div className="loading-steps-process">
                {loadingStep === 0 && <p className="active">Connecting to AI Agents...</p>}
                <p className={loadingStep >= 1 ? "active" : ""}>1. Generating Product Idea...</p>
                <p className={loadingStep >= 2 ? "active" : ""}>2. Analyzing Market & Trends...</p>
                <p className={loadingStep >= 3 ? "active" : ""}>3. Structuring Competitor Landscape...</p>
                <p className={loadingStep >= 4 ? "active" : ""}>4. Designing Brand & Growth Strategy...</p>
                <p className={loadingStep >= 5 ? "active" : ""}>5. Crafting Pitch Deck...</p>
              </div>
              <motion.div 
                key={currentFact}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.5 }}
                className="startup-fact-box" 
                style={{ marginTop: '30px', padding: '15px 25px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', fontStyle: 'italic', color: '#cbd5e1', textAlign: 'center', maxWidth: '80%' }}
              >
                <p style={{margin: 0, lineHeight: 1.5}}>💡 {startupFacts[currentFact]}</p>
              </motion.div>
            </motion.div>
          )}

          {activeStep === 3 && startupData && !loading && (
            <motion.div className="output-workspace" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}}>
              <div className="output-header glass glow-box">
                <div>
                  <h2 className="text-gradient" style={{margin: '0 0 5px 0', fontSize:'2.2rem'}}>{startupData.name}</h2>
                  <p style={{opacity: 0.8, margin: 0}}>{startupData.industry} • {startupData.theme}</p>
                </div>
                <button onClick={downloadPPT} className="btn btn-primary btn-large hover-3d glass-btn">
                  <FiDownload className="inline-icon" /> Pitch Deck
                </button>
              </div>

              <div className="output-stack">
                <div className="output-section glass">
                  <h3><FiZap className="section-icon" /> Executive Summary & Idea</h3>
                  <div className="markdown-content"><ReactMarkdown>{startupData.idea}</ReactMarkdown></div>
                </div>

                <div className="output-section glass">
                  <h3><FiMonitor className="section-icon" /> Market Insights</h3>
                  <div className="markdown-content"><ReactMarkdown>{startupData.market}</ReactMarkdown></div>
                </div>

                <div className="output-section glass">
                  <h3><FiShield className="section-icon" /> Competitor Landscape</h3>
                  <div className="markdown-content"><ReactMarkdown>{startupData.competitors}</ReactMarkdown></div>
                </div>

                <div className="output-section glass">
                  <h3><FiLayers className="section-icon" /> Brand Identity</h3>
                  <div className="markdown-content"><ReactMarkdown>{startupData.branding}</ReactMarkdown></div>
                </div>
                
                <div className="output-section glass">
                  <h3><FiActivity className="section-icon" /> Growth Strategy</h3>
                  <div className="markdown-content"><ReactMarkdown>{startupData.marketing}</ReactMarkdown></div>
                </div>

                <div className="output-section glass">
                  <h3><FiGlobe className="section-icon" /> Pitch Presentation Outline</h3>
                  <div className="markdown-content"><ReactMarkdown>{startupData.pitch}</ReactMarkdown></div>
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
