import React from 'react';
import { Target, TrendingUp, AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ResultCard = ({ data }) => {
  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case 'Positive': return <CheckCircle2 className="sentiment-dot" style={{ background: '#10b981' }} />;
      case 'Negative': return <AlertCircle className="sentiment-dot" style={{ background: '#ef4444' }} />;
      default: return <HelpCircle className="sentiment-dot" style={{ background: '#94a3b8' }} />;
    }
  };

  return (
    <motion.div 
      className="glass-card results-grid"
      key={data.id}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 100 }}
    >
      <div className="result-item">
        <div className="label">Category</div>
        <div className="value">
          <motion.span 
            className="badge"
            initial={{ backgroundColor: "rgba(251, 191, 36, 0)" }}
            animate={{ backgroundColor: "rgba(251, 191, 36, 0.1)" }}
          >
            {data.category}
          </motion.span>
        </div>
      </div>
      
      <div className="result-item">
        <div className="label">Sentiment</div>
        <div className={`value sentiment-${data.sentiment}`}>
          {getSentimentIcon(data.sentiment)}
          {data.sentiment}
        </div>
      </div>

      <div className="result-item">
        <div className="label">Confidence Score</div>
        <div className="value" style={{ color: 'var(--accent-gold)' }}>
          {data.confidence}%
        </div>
      </div>

      <div className="result-item">
        <div className="label">Focus Area</div>
        <div className="value" style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>
          {data.summary}
        </div>
      </div>
    </motion.div>
  );
};

export default ResultCard;
