import React from 'react';
import { motion } from 'framer-motion';

export default function FeatureCard({ icon: Icon, title, description, badgeColor = 'cyan', index }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, delay: index * 0.05, ease: 'easeOut' }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className="bg-card-bg rounded-xl p-6 md:p-8 transition-colors duration-200 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm"
    >
      {/* Icon frame */}
      <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 dark:border-teal-500/20 mb-5">
        {Icon && <Icon className="w-5 h-5" />}
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-text-main mb-2">
        {title}
      </h3>
      <p className="text-text-muted text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
