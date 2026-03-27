import React, { useState } from 'react';
import { Search, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Analyzer = ({ onAnalyze }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
      setText(''); // Auto-clear for next feedback
    }
  };

  return (
    <motion.div 
      className="glass-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <form onSubmit={handleSubmit} className="analyzer-container">
        <div className="label">
          <Search size={16} style={{ marginBottom: '-3px', marginRight: '8px' }} />
          Input Customer Feedback
        </div>
        <textarea
          className="complaint-input"
          placeholder="Paste or type customer feedback here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <motion.button 
          type="submit" 
          className="analyze-button"
          disabled={!text.trim()}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Send size={18} />
          Analyze Now
        </motion.button>
      </form>
    </motion.div>
  );
};

export default Analyzer;
