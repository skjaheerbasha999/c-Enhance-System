import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import useTimeNavigationStack from '../hooks/useTimeNavigationStack';
import { 
  Plus, Trash2, ArrowLeft, LayoutDashboard, RefreshCw, 
  Clock, CheckCircle, AlertCircle, Target, Sparkles, Calendar, Save
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Helper function to calculate duration
export function calculateDuration(startTime, endTime) {
  if (!startTime || !endTime) return 0;
  const [startH, startM] = startTime.split(':').map(Number);
  const [endH, endM] = endTime.split(':').map(Number);
  
  let diffMinutes = (endH * 60 + endM) - (startH * 60 + startM);
  if (diffMinutes < 0) {
    diffMinutes += 24 * 60; // Midnight boundary
  }
  return Number((diffMinutes / 60).toFixed(1));
}

// Helper to calculate summary from rows
export function calculateSummary(rows) {
  const totalWorks = rows.length;
  let totalPlannedHours = 0;
  let completedWorks = 0;
  let pendingWorks = 0;
  let missedWorks = 0;
  let completedHours = 0;

  rows.forEach(row => {
    const duration = calculateDuration(row.startTime, row.endTime);
    totalPlannedHours += duration;
    if (row.status === 'Completed') {
      completedWorks++;
      completedHours += duration;
    } else if (row.status === 'Pending') {
      pendingWorks++;
    } else if (row.status === 'Missed') {
      missedWorks++;
    }
  });

  const productivityScore = totalWorks > 0 ? Math.round((completedWorks / totalWorks) * 100) : 0;

  return {
    totalWorks,
    totalPlannedHours: Number(totalPlannedHours.toFixed(1)),
    completedWorks,
    pendingWorks,
    missedWorks,
    completedHours: Number(completedHours.toFixed(1)),
    productivityScore
  };
}

// Helper to deduce productivity label rating
export function getProductivityRating(score) {
  if (score <= 20) return 'Distracted';
  if (score <= 40) return 'Irregular';
  if (score <= 60) return 'Improving';
  if (score <= 80) return 'Productive';
  return 'Highly Disciplined';
}

// Helper to calculate daily streak based on task completions
export function calculateDailyStreak(rows) {
  const completedRows = rows.filter(r => r.status === 'Completed' && r.date);
  if (completedRows.length === 0) {
    return { currentStreak: 0, bestStreak: 0, activeDays: 0, missedDays: 0 };
  }

  // Get sorted unique dates with completed tasks
  const completedDates = [...new Set(completedRows.map(r => r.date))].sort();
  const activeDays = completedDates.length;

  // Total unique dates scheduled overall
  const allDates = [...new Set(rows.map(r => r.date).filter(Boolean))];
  const missedDays = allDates.filter(d => !completedDates.includes(d)).length;

  let currentStreak = 0;
  let bestStreak = 0;
  let tempStreak = 0;

  const parseDate = (str) => {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  };

  const dateMsList = completedDates.map(d => parseDate(d).getTime());
  const todayStr = new Date().toISOString().split('T')[0];
  const todayMs = parseDate(todayStr).getTime();
  const yesterdayMs = todayMs - 24 * 60 * 60 * 1000;

  if (dateMsList.length > 0) {
    tempStreak = 1;
    bestStreak = 1;
    for (let i = 1; i < dateMsList.length; i++) {
      const diff = dateMsList[i] - dateMsList[i - 1];
      const oneDay = 24 * 60 * 60 * 1000;
      if (diff === oneDay) {
        tempStreak++;
      } else if (diff > oneDay) {
        if (tempStreak > bestStreak) {
          bestStreak = tempStreak;
        }
        tempStreak = 1;
      }
    }
    if (tempStreak > bestStreak) {
      bestStreak = tempStreak;
    }

    const latestMs = dateMsList[dateMsList.length - 1];
    if (latestMs === todayMs || latestMs === yesterdayMs) {
      currentStreak = 1;
      for (let i = dateMsList.length - 2; i >= 0; i--) {
        const diff = dateMsList[i + 1] - dateMsList[i];
        if (diff === 24 * 60 * 60 * 1000) {
          currentStreak++;
        } else {
          break;
        }
      }
    } else {
      currentStreak = 0;
    }
  }

  const calculatedBestStreak = Math.max(bestStreak, currentStreak);
  
  // Persist streak info to avoid mismatches
  localStorage.setItem('timeManagementStreak', currentStreak.toString());
  localStorage.setItem('timeManagementBestStreak', calculatedBestStreak.toString());

  return {
    currentStreak,
    bestStreak: calculatedBestStreak,
    activeDays,
    missedDays
  };
}

const CATEGORIES = [
  'Study',
  'Skill Practice',
  'Examination',
  'Health',
  'College',
  'Personal',
  'Break',
  'Sleep'
];

const PRIORITIES = [
  'High',
  'Medium',
  'Low'
];

const STATUSES = [
  'Pending',
  'Completed',
  'Missed'
];

const REPEATS = [
  'None',
  'Daily',
  'Weekly',
  'Monthly'
];

const getTodayDate = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
};

const defaultRows = [
  { id: '1', task: 'Attend College Lectures', category: 'College', startTime: '09:00', endTime: '14:00', priority: 'High', status: 'Completed', reminderTime: '08:45', repeat: 'Daily', notes: 'Lectures on DBMS and OS', date: getTodayDate(0) },
  { id: '2', task: 'Solve DSA Arrays Sheet', category: 'Skill Practice', startTime: '15:30', endTime: '17:30', priority: 'High', status: 'Completed', reminderTime: '15:15', repeat: 'None', notes: 'Prefix sums and Kadane\'s', date: getTodayDate(0) },
  { id: '3', task: 'Revise Networking notes', category: 'Study', startTime: '19:00', endTime: '20:30', priority: 'Medium', status: 'Pending', reminderTime: '18:45', repeat: 'None', notes: 'Prepare for midterm exam', date: getTodayDate(0) },
  { id: '4', task: 'Gym session', category: 'Health', startTime: '21:00', endTime: '22:00', priority: 'Low', status: 'Pending', reminderTime: '20:45', repeat: 'Daily', notes: 'Cardio & Strength', date: getTodayDate(0) },
  { id: '5', task: 'Solve 3 LeetCode problems', category: 'Skill Practice', startTime: '16:00', endTime: '18:00', priority: 'High', status: 'Completed', reminderTime: '15:45', repeat: 'None', notes: 'Trees BFS', date: getTodayDate(-1) },
  { id: '6', task: 'DBMS assignment', category: 'Study', startTime: '20:00', endTime: '21:30', priority: 'Medium', status: 'Completed', reminderTime: '19:45', repeat: 'None', notes: 'SQL Queries', date: getTodayDate(-1) },
  { id: '7', task: 'OS lab prep', category: 'Study', startTime: '19:00', endTime: '21:00', priority: 'High', status: 'Completed', reminderTime: '18:45', repeat: 'None', notes: 'Revise paging', date: getTodayDate(-2) }
];

export default function TimeManagementScheduler({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const { pushTimeRoute, goBackInTimeStack } = useTimeNavigationStack();

  const [rows, setRows] = useState(() => {
    const saved = localStorage.getItem('timeManagementRows');
    return saved ? JSON.parse(saved) : defaultRows;
  });

  const [streakData, setStreakData] = useState({ currentStreak: 3, bestStreak: 3, activeDays: 3, missedDays: 0 });
  const [saveStatus, setSaveStatus] = useState(null);

  // Sync state with rows
  useEffect(() => {
    const streaks = calculateDailyStreak(rows);
    setStreakData(streaks);
  }, [rows]);

  const summary = calculateSummary(rows);
  const rating = getProductivityRating(summary.productivityScore);

  const getRatingColor = (rate) => {
    switch (rate) {
      case 'Distracted': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      case 'Irregular': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'Improving': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'Productive': return 'text-teal-400 bg-teal-500/10 border-teal-500/20';
      default: return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20';
    }
  };

  const handleAddRow = () => {
    const newRow = {
      id: Date.now().toString(),
      task: '',
      category: 'Study',
      startTime: '',
      endTime: '',
      priority: 'Medium',
      status: 'Pending',
      reminderTime: '',
      repeat: 'None',
      notes: '',
      date: getTodayDate(0)
    };
    setRows([...rows, newRow]);
  };

  const handleDeleteRow = (id) => {
    setRows(rows.filter(r => r.id !== id));
  };

  const handleRowChange = (id, field, value) => {
    setRows(rows.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const handleSave = () => {
    localStorage.setItem('timeManagementRows', JSON.stringify(rows));
    localStorage.setItem('timeManagementSummary', JSON.stringify(summary));
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear the timetable scheduler sheet? All task records will be reset.")) {
      setRows([]);
      localStorage.removeItem('timeManagementRows');
      localStorage.removeItem('timeManagementSummary');
    }
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-x-hidden font-sans relative flex flex-col transition-colors duration-300">
      {/* Background blurs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full filter blur-[120px]" />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow pt-28 pb-12">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-8 space-y-2">
            <button 
              onClick={() => goBackInTimeStack('/time-dashboard')}
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Time Dashboard</span>
            </button>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 text-[10px] font-black tracking-widest text-cyan-600 dark:text-cyan-400 uppercase bg-cyan-500/10 border border-cyan-500/20 rounded-full inline-block">
                  S² Productivity Scheduler
                </span>
                <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight mt-1.5 flex items-center gap-2">
                  Time Management Scheduler
                </h1>
                <p className="text-sm text-text-muted mt-1">
                  Create your daily timetable, add works, set time slots, track completion, and improve productivity.
                </p>
              </div>

              {/* Action and Navigation Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleClearAll}
                  className="px-4 py-2.5 rounded-xl border border-rose-500/20 dark:border-rose-500/10 text-rose-500 hover:bg-rose-500/10 text-xs font-bold transition-all cursor-pointer"
                >
                  Clear All
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2.5 rounded-xl border border-cyan-400/20 text-cyan-400 hover:bg-cyan-500/10 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4 text-cyan-400" />
                  <span>Save Timetable</span>
                </button>
                <button 
                  onClick={() => {
                    handleSave();
                    pushTimeRoute('/time-dashboard');
                    navigate('/time-dashboard');
                  }}
                  className="px-4 py-2.5 rounded-xl text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 font-bold text-xs shadow-md shadow-cyan-500/15 hover:scale-[1.01] transition-transform cursor-pointer flex items-center gap-1"
                >
                  <LayoutDashboard className="w-4 h-4 text-slate-950" />
                  <span>Open Time Dashboard</span>
                </button>
              </div>
            </div>
          </div>

          {/* Success Toast */}
          <AnimatePresence>
            {saveStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-4 rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 text-xs font-bold flex items-center gap-2 shadow-lg"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span>Timetable and summary saved successfully to local repository!</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Productivity Stats Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            
            {/* Total Works */}
            <div className="glass rounded-3xl p-5 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-md flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Total Works</span>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-black text-text-main font-mono">{summary.totalWorks}</span>
                <span className="text-xs text-text-muted font-bold">tasks</span>
              </div>
            </div>

            {/* Total Planned Hours */}
            <div className="glass rounded-3xl p-5 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-md flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Planned Hours</span>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-black text-text-main font-mono">{summary.totalPlannedHours}</span>
                <span className="text-xs text-text-muted font-bold">hrs</span>
              </div>
            </div>

            {/* Completed Works */}
            <div className="glass rounded-3xl p-5 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-md flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Completed Works</span>
              <div className="mt-2 flex items-baseline gap-1 text-emerald-500">
                <span className="text-2xl font-black font-mono">{summary.completedWorks}</span>
                <span className="text-xs text-text-muted font-bold">tasks</span>
              </div>
            </div>

            {/* Current Streak */}
            <div className="glass rounded-3xl p-5 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-md flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Active Streak</span>
              <div className="mt-2 flex items-baseline gap-1 text-orange-500">
                <span className="text-2xl font-black font-mono">{streakData.currentStreak}</span>
                <span className="text-xs font-bold">days 🔥</span>
              </div>
            </div>

            {/* Active Days */}
            <div className="glass rounded-3xl p-5 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-md flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Active Days</span>
              <div className="mt-2 flex items-baseline gap-1 text-cyan-400">
                <span className="text-2xl font-black font-mono">{streakData.activeDays}</span>
                <span className="text-xs font-bold">days</span>
              </div>
            </div>

            {/* Productivity Score */}
            <div className="glass rounded-3xl p-5 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-md flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-bold uppercase tracking-wider block">Productivity Index</span>
              <div className="mt-2">
                <span className="text-2xl font-black text-text-main font-mono block">{summary.productivityScore}%</span>
                <span className={`text-[9px] font-black uppercase tracking-wider border rounded-md px-1.5 py-0.5 inline-block mt-1 truncate ${getRatingColor(rating)}`}>
                  {rating}
                </span>
              </div>
            </div>

          </div>

          {/* Excel-style table card */}
          <div className="glass rounded-3xl border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 dark:border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-400" />
                <h2 className="text-sm font-extrabold text-text-main">Excel Interactive Daily Scheduler</h2>
              </div>
              
              <button
                onClick={handleAddRow}
                className="px-4 py-2 rounded-xl text-slate-955 bg-gradient-to-r from-cyan-400 to-teal-400 font-bold text-xs transition-all shadow-md shadow-cyan-500/10 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-4 h-4 text-slate-955" /> Add Work
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1250px]">
                <thead>
                  <tr className="bg-slate-100/50 dark:bg-white/[0.02] border-b border-slate-200 dark:border-white/5 text-[10px] font-bold text-text-muted uppercase tracking-wider">
                    <th className="py-4 px-4 w-12 text-center">#</th>
                    <th className="py-4 px-4 min-w-[180px]">Work / Task Name</th>
                    <th className="py-4 px-4 w-36">Category</th>
                    <th className="py-4 px-4 w-28">Start Time</th>
                    <th className="py-4 px-4 w-28">End Time</th>
                    <th className="py-4 px-4 w-24 text-center">Duration</th>
                    <th className="py-4 px-4 w-28">Priority</th>
                    <th className="py-4 px-4 w-28">Status</th>
                    <th className="py-4 px-4 w-32">Reminder Time</th>
                    <th className="py-4 px-4 w-32">Repeat</th>
                    <th className="py-4 px-4 min-w-[150px]">Notes</th>
                    <th className="py-4 px-4 w-16 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                  <AnimatePresence initial={false}>
                    {rows.map((row, index) => {
                      const dur = calculateDuration(row.startTime, row.endTime);
                      return (
                        <motion.tr
                          key={row.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.15 }}
                          className="hover:bg-slate-100/30 dark:hover:bg-white/[0.01] transition-colors group"
                        >
                          {/* Row Number */}
                          <td className="py-3 px-4 text-xs font-mono font-bold text-center text-text-muted">
                            {index + 1}
                          </td>

                          {/* Task Name */}
                          <td className="py-3 px-4">
                            <input 
                              type="text"
                              value={row.task}
                              onChange={(e) => handleRowChange(row.id, 'task', e.target.value)}
                              placeholder="Describe work/task..."
                              className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-300 dark:hover:border-white/10 focus:border-cyan-400 focus:ring-0 text-xs font-semibold py-1 px-1 transition-all text-text-main focus:outline-none placeholder-text-muted/60"
                            />
                          </td>

                          {/* Category select */}
                          <td className="py-3 px-4">
                            <select
                              value={row.category}
                              onChange={(e) => handleRowChange(row.id, 'category', e.target.value)}
                              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-text-main focus:border-cyan-400 focus:outline-none transition-colors cursor-pointer"
                            >
                              {CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                              ))}
                            </select>
                          </td>

                          {/* Start Time */}
                          <td className="py-3 px-4">
                            <input 
                              type="time"
                              value={row.startTime}
                              onChange={(e) => handleRowChange(row.id, 'startTime', e.target.value)}
                              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-text-main focus:border-cyan-400 focus:outline-none transition-colors cursor-pointer"
                            />
                          </td>

                          {/* End Time */}
                          <td className="py-3 px-4">
                            <input 
                              type="time"
                              value={row.endTime}
                              onChange={(e) => handleRowChange(row.id, 'endTime', e.target.value)}
                              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-text-main focus:border-cyan-400 focus:outline-none transition-colors cursor-pointer"
                            />
                          </td>

                          {/* Auto Calculated Duration */}
                          <td className="py-3 px-4 text-xs font-mono font-extrabold text-center text-text-muted">
                            {dur > 0 ? `${dur} hrs` : '-'}
                          </td>

                          {/* Priority dropdown */}
                          <td className="py-3 px-4">
                            <select
                              value={row.priority}
                              onChange={(e) => handleRowChange(row.id, 'priority', e.target.value)}
                              className={`w-full bg-slate-100/50 dark:bg-slate-900/50 border rounded-lg px-2 py-1 text-xs font-bold focus:outline-none transition-colors cursor-pointer ${
                                row.priority === 'High' 
                                  ? 'text-rose-500 border-rose-500/20' 
                                  : row.priority === 'Medium' 
                                    ? 'text-orange-500 border-orange-500/20' 
                                    : 'text-emerald-500 border-emerald-500/20'
                              }`}
                            >
                              {PRIORITIES.map(priority => (
                                <option key={priority} value={priority}>{priority}</option>
                              ))}
                            </select>
                          </td>

                          {/* Status dropdown */}
                          <td className="py-3 px-4">
                            <select
                              value={row.status}
                              onChange={(e) => handleRowChange(row.id, 'status', e.target.value)}
                              className={`w-full bg-slate-100/50 dark:bg-slate-900/50 border rounded-lg px-2 py-1 text-xs font-black focus:outline-none transition-colors cursor-pointer ${
                                row.status === 'Completed' 
                                  ? 'text-emerald-555 dark:text-emerald-400 border-emerald-500/20' 
                                  : row.status === 'Pending' 
                                    ? 'text-amber-500 border-amber-500/20' 
                                    : 'text-rose-500 border-rose-500/20'
                              }`}
                            >
                              {STATUSES.map(status => (
                                <option key={status} value={status}>{status}</option>
                              ))}
                            </select>
                          </td>

                          {/* Reminder Time */}
                          <td className="py-3 px-4">
                            <input 
                              type="time"
                              value={row.reminderTime || ''}
                              onChange={(e) => handleRowChange(row.id, 'reminderTime', e.target.value)}
                              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-text-main focus:border-cyan-400 focus:outline-none transition-colors cursor-pointer"
                            />
                          </td>

                          {/* Repeat Dropdown */}
                          <td className="py-3 px-4">
                            <select
                              value={row.repeat || 'None'}
                              onChange={(e) => handleRowChange(row.id, 'repeat', e.target.value)}
                              className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-text-main focus:border-cyan-400 focus:outline-none transition-colors cursor-pointer"
                            >
                              {REPEATS.map(repeat => (
                                <option key={repeat} value={repeat}>{repeat}</option>
                              ))}
                            </select>
                          </td>

                          {/* Notes */}
                          <td className="py-3 px-4">
                            <input 
                              type="text"
                              value={row.notes}
                              onChange={(e) => handleRowChange(row.id, 'notes', e.target.value)}
                              placeholder="Remarks..."
                              className="w-full bg-transparent border-0 border-b border-transparent hover:border-slate-300 dark:hover:border-white/10 focus:border-cyan-400 focus:ring-0 text-xs py-1 px-1 transition-all text-text-muted/90 focus:outline-none placeholder-text-muted/40"
                            />
                          </td>

                          {/* Delete Action */}
                          <td className="py-3 px-4 text-center">
                            <button
                              type="button"
                              onClick={() => handleDeleteRow(row.id)}
                              className="p-1 rounded text-text-muted hover:text-rose-500 hover:bg-rose-500/10 transition-all cursor-pointer opacity-40 group-hover:opacity-100"
                              title="Delete task row"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan="12" className="py-12 text-center text-xs text-text-muted font-bold space-y-2">
                        <AlertCircle className="w-8 h-8 text-cyan-500/30 mx-auto" />
                        <p>Timetable is empty. Click "+ Add Work" to log schedule blocks dynamically.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-5 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs font-bold text-text-muted bg-slate-100/30 dark:bg-white/[0.01]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                <span>All changes auto-calculated. Remember to click "Save Timetable" to persist your records.</span>
              </div>
              <div>
                <span>Completed Hours: <span className="font-mono text-cyan-400 font-black">{summary.completedHours} hrs</span></span>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}

