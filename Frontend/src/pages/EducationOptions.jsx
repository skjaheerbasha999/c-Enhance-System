import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Award, Brain, ArrowLeft, ArrowRight } from 'lucide-react';

export default function EducationOptions({ theme, toggleTheme }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-hidden font-sans relative flex flex-col transition-colors duration-300">
      
      {/* Background blurs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full filter blur-[120px]" />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow flex items-center justify-center pt-28 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <Link 
              to="/education/courses" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Courses</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight">
              Tracking Focus Area
            </h1>
            <p className="text-sm text-text-muted">
              Choose which educational stream you wish to configure next. Both sections can be accessed anytime from the main cockpit.
            </p>
          </div>

          {/* Flow cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            
            {/* Skill Enhancement Card */}
            <div 
              onClick={() => navigate('/skill-enhancement')}
              className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl hover:scale-[1.02] hover:border-cyan-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main">Skill Enhancement</h3>
                  <p className="text-xs text-text-muted font-mono uppercase tracking-wider mt-0.5">Hands-on tracking</p>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Track project builds, GitHub checkins, coding profile stats, certifications, and upload validation proofs.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-1 text-xs font-bold text-cyan-600 dark:text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span>Start Setup Flow</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Examination Card */}
            <div 
              onClick={() => navigate('/examination')}
              className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl hover:scale-[1.02] hover:border-cyan-400/30 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-main">Examination</h3>
                  <p className="text-xs text-text-muted font-mono uppercase tracking-wider mt-0.5">Academic Goals</p>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Track subjects, syllabus completion benchmarks, exam dates, optional study timetables, and target grades.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-1 text-xs font-bold text-teal-600 dark:text-teal-450 group-hover:translate-x-1 transition-transform">
                <span>Start Setup Flow</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>

          <div className="text-center pt-6">
            <Link 
              to="/dashboard"
              className="text-xs text-text-muted hover:text-text-main hover:underline font-semibold"
            >
              Skip setup and go to Dashboard
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}
