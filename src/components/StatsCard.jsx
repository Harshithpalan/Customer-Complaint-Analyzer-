import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon: Icon, trend, color }) => {
  return (
    <motion.div 
      className="bento-card stats-card"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <div className="stats-icon" style={{ backgroundColor: `${color}15`, color: color }}>
        <Icon size={20} />
      </div>
      <div className="stats-info">
        <span className="stats-label">{title}</span>
        <div className="stats-row">
          <span className="stats-value">{value}</span>
          {trend && (
            <span className={`stats-trend ${trend > 0 ? 'up' : 'down'}`}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
