import React, { useState, useEffect } from 'react';
import Analyzer from './components/Analyzer';
import ResultCard from './components/ResultCard';
import History from './components/History';
import { analyzeComplaint } from './utils/analysisEngine';
import { MessageSquare, History as HistoryIcon, Shield, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { db } from './firebase';
import { collection, addDoc, query, orderBy, onSnapshot, limit } from "firebase/firestore";

import StatsCard from './components/StatsCard';
import { TrendingUp, Users, Zap, FileText } from 'lucide-react';

function App() {
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [history, setHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  useEffect(() => {
    // Real-time listener for Firestore history
    const q = query(collection(db, "complaints"), orderBy("timestamp", "desc"), limit(50));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const entries = [];
      querySnapshot.forEach((doc) => {
        entries.push({ id: doc.id, ...doc.data() });
      });
      setHistory(entries);
    });

    return () => unsubscribe();
  }, []);

  const stats = {
    total: history.length,
    negative: Math.round((history.filter(h => h.sentiment === 'Negative').length / (history.length || 1)) * 100),
    avgConfidence: Math.round(history.reduce((acc, curr) => acc + curr.confidence, 0) / (history.length || 1)),
    lastAnalyzed: history.length > 0 ? new Date(history[0].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'N/A'
  };

  const handleAnalyze = async (text) => {
    const result = analyzeComplaint(text);
    const newEntry = {
      text,
      ...result,
      timestamp: new Date().toISOString()
    };
    
    setCurrentAnalysis({ id: 'current', ...newEntry });
    
    try {
      await addDoc(collection(db, "complaints"), newEntry);
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-content">
          <motion.div 
            className="logo"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Shield className="icon-gold" />
            <span>Complaint<span className="text-gradient" style={{ backgroundClip: 'text', WebkitBackgroundClip: 'text' }}>AI</span></span>
          </motion.div>
          <div className="nav-actions">
            <span className="live-status">
              <span className="pulse-dot"></span>
              Live Database Sync
            </span>
          </div>
        </div>
      </nav>

      <main className="main-content">
        <header className="hero">
          <div>
            <h1 className="hero-title">
              Insights <span className="text-gradient">Dashboard</span>
            </h1>
            <p className="hero-subtitle">
              Monitor customer feedback and sentiments in real-time.
            </p>
          </div>
        </header>

        <section className="sidebar-col">
          <h3 className="label">Overview</h3>
          <StatsCard title="Total Complaints" value={stats.total} icon={FileText} trend={5} color="#3b82f6" />
          <StatsCard title="Negative Ratio" value={`${stats.negative}%`} icon={TrendingUp} trend={-2} color="#ef4444" />
          <StatsCard title="Avg. Confidence" value={`${stats.avgConfidence}%`} icon={Zap} color="#fbbf24" />
          <StatsCard title="Queue Status" value="Online" icon={Users} color="#10b981" />
        </section>

        <section className="center-col">
          <Analyzer onAnalyze={handleAnalyze} />
          <AnimatePresence>
            {currentAnalysis && <ResultCard data={currentAnalysis} />}
          </AnimatePresence>
        </section>

        <section className="sidebar-col">
          <h3 className="label">Recent History</h3>
          <div className="history-list static-sidebar">
            {history.slice(0, 8).map((item, index) => (
              <motion.div 
                key={item.id} 
                className="history-item"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setCurrentAnalysis(item)}
              >
                <p className="history-item-text">{item.text}</p>
                <div className="history-item-meta">
                  <span className="badge">{item.category}</span>
                  <span className={`sentiment-text ${item.sentiment}`}>
                    {item.sentiment}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <div className="bg-glow blur-1"></div>
      <div className="bg-glow blur-2"></div>
    </div>
  );
}

export default App;
