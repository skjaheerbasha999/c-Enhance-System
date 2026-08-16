import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Flame, CheckSquare, Heart, 
  TrendingUp, Moon, Droplet, Check 
} from 'lucide-react';

export default function DashboardPreview() {
  // Interactive mock tasks
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Complete 2 LeetCode Mediums', done: true, points: 5 },
    { id: 2, title: 'Revise Database Indexing notes', done: false, points: 4 },
    { id: 3, title: 'Sleep 7.5 hours (Fitbit Sync)', done: true, points: 3 },
    { id: 4, title: 'Log 3 Liters of Water', done: false, points: 2 },
    { id: 5, title: 'Submit Operating Systems Assignment', done: false, points: 6 },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const maxPoints = tasks.reduce((sum, t) => sum + t.points, 0);
  const earnedPoints = tasks.filter(t => t.done).reduce((sum, t) => sum + t.points, 0);
  const taskCompletionRate = Math.round((tasks.filter(t => t.done).length / tasks.length) * 100);

  const baseGrowthScore = 65;
  const growthScore = Math.min(100, Math.round(baseGrowthScore + (earnedPoints / maxPoints) * 35));

  const weeklyData = [
    { day: 'Mon', score: 68 },
    { day: 'Tue', score: 72 },
    { day: 'Wed', score: 78 },
    { day: 'Thu', score: 85 },
    { day: 'Fri', score: growthScore },
    { day: 'Sat', score: 88 },
    { day: 'Sun', score: 92 },
  ];

  return (
    <section id="dashboard-preview" className="py-20 relative bg-main-bg border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-teal-600 dark:text-teal-400 uppercase bg-teal-500/10 border border-teal-500/20 rounded-md inline-block mb-3">
            Live Interactive Preview
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-text-main tracking-tight leading-tight">
            See your progress materialize <br />
            <span className="text-teal-600 dark:text-teal-400">in one unified dashboard.</span>
          </h2>
          <p className="mt-3 text-text-muted text-base md:text-lg">
            Check off daily tasks in the interactive preview below to see your overall growth metrics dynamically update.
          </p>
        </div>

        {/* Dashboard Frame Container */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-card-bg p-4 md:p-8 shadow-sm relative"
        >
          {/* Window Buttons Chrome */}
          <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="text-xs text-text-muted font-medium ml-4 font-mono">
              demo.s2enhance.com/dashboard
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* COLUMN 1: LEFT SIDEBAR WIDGETS */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Overall growth score widget */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col items-center justify-center text-center bg-card-bg shadow-sm">
                <h3 className="text-sm font-semibold text-text-muted mb-4">Overall Growth Score</h3>
                
                {/* SVG radial graph */}
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle 
                      cx="50" cy="50" r="40" 
                      className="stroke-slate-200 dark:stroke-slate-700" 
                      strokeWidth="8" 
                      fill="transparent" 
                    />
                    <motion.circle 
                      cx="50" cy="50" r="40" 
                      className="stroke-teal-600 dark:stroke-teal-400" 
                      strokeWidth="8" 
                      fill="transparent"
                      strokeDasharray="251.2"
                      animate={{ strokeDashoffset: 251.2 - (251.2 * growthScore) / 100 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-bold text-text-main font-display">
                      {growthScore}%
                    </span>
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> +4.2%
                    </span>
                  </div>
                </div>

                <div className="mt-4 text-xs text-text-muted">
                  Combined Academic + Skill + Health Index
                </div>
              </div>

              {/* Streak Tracker Widget */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex items-center justify-between bg-card-bg shadow-sm">
                <div className="space-y-1">
                  <span className="text-xs text-text-muted font-semibold">Active Streak</span>
                  <div className="text-2xl font-bold text-text-main font-display">
                    14 Days
                  </div>
                  <p className="text-xs text-text-muted">Next milestone: 21 Days</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                  <Flame className="w-6 h-6" />
                </div>
              </div>

              {/* Skill score & Exam target summary */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 bg-card-bg shadow-sm">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-text-muted">Skill Level Score</span>
                    <span className="text-text-main">780 / 1000</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div className="bg-teal-600 dark:bg-teal-400 h-full rounded-full" style={{ width: '78%' }} />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-text-muted">Exam Target (Midterms)</span>
                    <span className="text-text-main">85% Covered</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div className="bg-teal-600 dark:bg-teal-400 h-full rounded-full" style={{ width: '85%' }} />
                  </div>
                </div>
              </div>

            </div>

            {/* COLUMN 2: CENTER WIDGETS */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Top row: Weekly graph & Health indices */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Health Metric Summaries */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-4 bg-card-bg shadow-sm">
                  <h3 className="text-sm font-semibold text-text-main flex items-center gap-2">
                    <Heart className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Wellness Indices</span>
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center gap-3">
                      <Moon className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                      <div>
                        <div className="text-[10px] text-text-muted uppercase font-semibold">Sleep</div>
                        <div className="text-sm font-bold text-text-main">7.5 Hrs</div>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center gap-3">
                      <Droplet className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                      <div>
                        <div className="text-[10px] text-text-muted uppercase font-semibold">Water</div>
                        <div className="text-sm font-bold text-text-main">2.2L / 3L</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-text-muted">
                      <span>Screen Time Limit</span>
                      <span className="text-amber-600 dark:text-amber-400">4.2 Hrs / 5 Hrs Max</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: '84%' }} />
                    </div>
                  </div>
                </div>

                {/* Weekly progress graph */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between bg-card-bg shadow-sm">
                  <h3 className="text-sm font-semibold text-text-main flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Weekly Efficiency Graph</span>
                  </h3>
                  
                  <div className="h-28 flex items-end justify-between gap-2 pt-4">
                    {weeklyData.map((item, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full relative bg-slate-200 dark:bg-slate-700 rounded-t-sm h-20 flex items-end overflow-hidden">
                          <motion.div 
                            className="w-full bg-teal-600 dark:bg-teal-400 rounded-t-sm"
                            initial={{ height: 0 }}
                            animate={{ height: `${item.score}%` }}
                            transition={{ duration: 0.4, delay: idx * 0.04 }}
                          />
                        </div>
                        <span className="text-[10px] text-text-muted font-medium">
                          {item.day}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Bottom Row: Dynamic Daily Task Planner */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 bg-card-bg shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-text-main flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Daily Task Planner</span>
                  </h3>
                  <span className="text-xs bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 px-2 py-0.5 rounded font-semibold">
                    {taskCompletionRate}% Complete
                  </span>
                </div>

                <div className="space-y-2.5">
                  {tasks.map((task) => (
                    <div 
                      key={task.id}
                      onClick={() => toggleTask(task.id)}
                      className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors duration-150 select-none ${
                        task.done 
                          ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60' 
                          : 'bg-card-bg border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                          task.done 
                            ? 'bg-emerald-600 border-emerald-600 text-white' 
                            : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {task.done && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className={`text-sm font-medium ${task.done ? 'line-through text-text-muted' : 'text-text-main'}`}>
                          {task.title}
                        </span>
                      </div>
                      
                      <span className="text-xs text-text-muted font-mono font-semibold">
                        +{task.points} pts
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
