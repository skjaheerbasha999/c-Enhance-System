import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { GraduationCap, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function EducationLevel({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const [showPgMessage, setShowPgMessage] = useState(false);

  const handleUgSelection = () => {
    navigate('/education/ug-options');
  };

  const handlePgSelection = () => {
    setShowPgMessage(true);
    setTimeout(() => setShowPgMessage(false), 4000);
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-x-hidden font-sans relative flex flex-col transition-colors duration-300">
      
      {/* Background blurs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full filter blur-[120px]" />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow flex items-center justify-center pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full space-y-8">
          
          {/* Header */}
          <div className="text-center space-y-3">
            <Link 
              to="/dashboard" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Dashboard</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-text-main font-display tracking-tight">
              Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500">Education Level</span>
            </h1>
            <p className="text-sm text-text-muted max-w-md mx-auto">
              Select your current education level so S² Enhance can personalize your learning journey.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            
            {/* UG Selection Card */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleUgSelection}
              className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl hover:border-cyan-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-450 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main">Undergraduate (UG)</h3>
                  <p className="text-xs text-text-muted font-mono uppercase tracking-wider mt-0.5">Degree Students</p>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  For B.Tech, B.E, B.Sc, BCA, and degree students.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-1 text-xs font-bold text-cyan-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span>Select & Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>

            {/* PG Selection Card */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePgSelection}
              className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl hover:border-cyan-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-650 dark:text-teal-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main">Postgraduate (PG)</h3>
                  <p className="text-xs text-text-muted font-mono uppercase tracking-wider mt-0.5">Master's Students</p>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  For M.Tech, M.Sc, MCA, MBA, and postgraduate students.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:translate-x-1 transition-transform">
                <span>Explore Track</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>

          </div>

          {/* Coming Soon Message */}
          {showPgMessage && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-semibold max-w-md mx-auto"
            >
              Postgraduate (PG) track is coming soon! For now, please explore our Undergraduate (UG) track options.
            </motion.div>
          )}

        </div>
      </div>

    </div>
  );
}
