import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Code, Target, 
  Heart, Calendar, Flame, CheckCircle2 
} from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' } 
    },
  };

  const handleExploreScroll = (e) => {
    e.preventDefault();
    const featuresSection = document.getElementById('features');
    featuresSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="pt-28 pb-16 relative bg-main-bg min-h-[90vh] flex items-center border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Text Block */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Tagline Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 bg-card-bg border border-slate-200 dark:border-slate-700 rounded-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-teal-600 dark:bg-teal-400" />
              <span className="text-xs font-semibold text-text-main tracking-wide">
                Student Productivity & Development Platform
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl font-bold tracking-tight text-text-main leading-tight font-display"
            >
              Enhance Yourself. <br />
              Build Skills. <br />
              <span className="text-teal-600 dark:text-teal-400">Stay Consistent.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={itemVariants}
              className="text-text-muted text-base sm:text-lg leading-relaxed max-w-xl"
            >
              S² Enhance helps students manage education, skill development, exam preparation, health habits, and time management through clear dashboards, streaks, and progress tracking.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link to="/signup" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-2 cursor-pointer shadow-sm focus:outline-none">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>

              <a href="#features" onClick={handleExploreScroll} className="w-full sm:w-auto">
                <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-text-main bg-card-bg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                  Explore Features
                </button>
              </a>
            </motion.div>

            {/* Metrics summary */}
            <motion.div 
              variants={itemVariants} 
              className="pt-6 flex items-center gap-8 border-t border-slate-200 dark:border-slate-800"
            >
              <div>
                <span className="block text-2xl font-bold text-text-main font-display">98%</span>
                <span className="text-xs text-text-muted font-medium">Streak Retention</span>
              </div>
              <div className="w-px h-8 bg-slate-200 dark:bg-slate-800" />
              <div>
                <span className="block text-2xl font-bold text-text-main font-display">Unified</span>
                <span className="text-xs text-text-muted font-medium">All-in-One Cockpit</span>
              </div>
            </motion.div>
          </div>

          {/* Right Static Cards Preview Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* CARD 1: Consistency Streak */}
            <div className="sm:col-span-2 bg-card-bg rounded-xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-text-muted block font-semibold uppercase tracking-wider">Consistency Streak</span>
                <span className="text-lg text-text-main font-bold font-display flex items-center gap-1">
                  14 Days Active 🔥
                </span>
              </div>
            </div>

            {/* CARD 2: Skill Progress */}
            <div className="bg-card-bg rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Code className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-text-muted block font-semibold">Skill Progress</span>
                  <span className="text-xs text-text-main font-bold">LeetCode</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-800">
                <span className="text-text-muted font-mono">Solved Today</span>
                <span className="text-teal-600 dark:text-teal-400 font-bold">+15 Pts</span>
              </div>
            </div>

            {/* CARD 3: Exam Target */}
            <div className="bg-card-bg rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-text-muted block font-semibold">Exam Target</span>
                  <span className="text-xs text-text-main font-bold">Physics Midterm</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-text-muted font-medium">
                  <span>Coverage</span>
                  <span className="text-teal-600 dark:text-teal-400 font-bold">75%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-teal-600 dark:bg-teal-400 h-full rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
            </div>

            {/* CARD 4: Health Routine */}
            <div className="bg-card-bg rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span className="text-xs text-text-muted font-semibold">Health Routine</span>
                </div>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold font-mono">Normal</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-text-main text-xs font-semibold pt-1">
                <div className="p-1.5 bg-slate-100 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-700 text-center">
                  <span className="block text-[9px] text-text-muted font-normal">Sleep</span>
                  <span>7.5h</span>
                </div>
                <div className="p-1.5 bg-slate-100 dark:bg-slate-800/60 rounded border border-slate-200 dark:border-slate-700 text-center">
                  <span className="block text-[9px] text-text-muted font-normal">Water</span>
                  <span>2.2L</span>
                </div>
              </div>
            </div>

            {/* CARD 5: Time Management */}
            <div className="bg-card-bg rounded-xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-text-muted block font-semibold">Time Management</span>
                  <span className="text-xs text-text-main font-bold">Today Schedule</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-800">
                <span className="flex items-center gap-1 text-teal-600 dark:text-teal-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Tasks
                </span>
                <span className="text-text-muted">4 / 5 Done</span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
