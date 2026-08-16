import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { ArrowLeft, ArrowRight, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import useTimeNavigationStack from '../hooks/useTimeNavigationStack';

export default function TimeManagement({ theme, toggleTheme }) {
  const { updateUserData } = useAuth();
  const navigate = useNavigate();
  const { pushTimeRoute, goBackInTimeStack } = useTimeNavigationStack();

  useEffect(() => {
    pushTimeRoute('/time-management');
  }, []);

  const handleOpenDashboard = (e) => {
    e.preventDefault();
    // Register as configured so dashboard can be accessed directly from Cockpit
    updateUserData('timeManagement', { configured: true, dailyAvailableStudyTime: '4' });
    pushTimeRoute('/time-dashboard');
    navigate('/time-dashboard');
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
        <div className="max-w-xl w-full space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <button 
              onClick={() => goBackInTimeStack('/dashboard')}
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Main Dashboard</span>
            </button>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight">
              Time Management Open Section
            </h1>
            <p className="text-sm text-text-muted">
              Analyze study patterns, create interactive timetables, and track productivity scores.
            </p>
          </div>

          {/* Welcome Card */}
          <div className="glass rounded-3xl p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl dark:shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-500">
              <Clock className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-text-main">
                Ready to track your day?
              </h2>
              <p className="text-xs text-text-muted leading-relaxed">
                Unlock the premium interactive scheduler, streak heatmaps, and weekly analytics graphs. Design custom categories, set reminders, and log your progress.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-left pt-2 border-t border-slate-200 dark:border-white/5">
              <div className="flex items-start gap-2 text-xs font-semibold text-text-muted">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Interactive Excel Schedule Sheet</span>
              </div>
              <div className="flex items-start gap-2 text-xs font-semibold text-text-muted">
                <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Real-time Streak & Graph Tracking</span>
              </div>
            </div>

            {/* Transition Buttons */}
            <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => goBackInTimeStack('/dashboard')}
                className="w-full sm:w-1/3 inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold border border-cyan-400/20 text-text-muted hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all cursor-pointer"
              >
                Back to Main Dashboard
              </button>
              <button
                onClick={handleOpenDashboard}
                className="w-full sm:w-2/3 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-2 cursor-pointer focus:outline-none"
              >
                <span>Open Time Dashboard</span>
                <ArrowRight className="w-5 h-5 text-slate-950" />
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
