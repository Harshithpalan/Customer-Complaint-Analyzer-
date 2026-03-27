import React from 'react';
import { X, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const History = ({ isOpen, onClose, items, onSelect }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className="history-overlay open" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose} 
          />
          <motion.aside 
            className="history-sidebar open"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>History</h2>
              <button 
                onClick={onClose}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: 'var(--text-secondary)', 
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                <X size={24} />
              </button>
            </div>

            <div className="history-list">
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>
                  <Clock size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                  <p>No analysis history yet.</p>
                </div>
              ) : (
                items.map((item, index) => (
                  <motion.div 
                    key={item.id} 
                    className="history-item"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => onSelect(item)}
                  >
                    <p className="history-item-text">{item.text}</p>
                    <div className="history-item-meta">
                      <span className="badge">{item.category}</span>
                      <span style={{ 
                        color: item.sentiment === 'Negative' ? '#ef4444' : 
                               item.sentiment === 'Positive' ? '#10b981' : 'var(--text-secondary)' 
                      }}>
                        {item.sentiment}
                      </span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default History;
