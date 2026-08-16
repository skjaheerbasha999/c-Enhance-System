import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { GraduationCap, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Education({ theme, toggleTheme }) {
  const { updateUserData } = useAuth();
  const navigate = useNavigate();

  const handleSelection = (type) => {
    // Store type in active session storage or update context
    updateUserData('education', { educationType: type });
    navigate('/education/setup');
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-hidden font-sans relative flex flex-col transition-colors duration-300">
      
      {/* Background blurs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full filter blur-[120px]" />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8">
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
              Select Education Level
            </h1>
            <p className="text-sm text-text-muted max-w-md mx-auto">
              Choose your curriculum path to populate relevant branches and branch courses automatically.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            
            {/* UG Selection */}
            <div 
              onClick={() => handleSelection('UG')}
              className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl hover:scale-[1.02] hover:border-cyan-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main">Undergraduate</h3>
                  <p className="text-xs text-text-muted font-mono uppercase tracking-wider mt-0.5">UG Program</p>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Choose this if you are pursuing a Bachelor\'s degree (B.Tech, B.Sc, BCA, B.Com, etc.) to set academic course tracks.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-1 text-xs font-bold text-cyan-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span>Configure details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* PG Selection */}
            <div 
              onClick={() => handleSelection('PG')}
              className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl hover:scale-[1.02] hover:border-cyan-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main">Postgraduate</h3>
                  <p className="text-xs text-text-muted font-mono uppercase tracking-wider mt-0.5">PG Program</p>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Choose this if you are pursuing a Master\'s or higher degree (M.Tech, M.Sc, MCA, MBA, etc.) to configure PG metrics.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-450 group-hover:translate-x-1 transition-transform">
                <span>Configure details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
