import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { 
  Flame, CheckSquare, Plus, 
  User, CheckCircle, ArrowLeft, 
  Trash2, Zap, Brain, ExternalLink, ShieldCheck, AlertCircle
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function SkillDashboard({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  // Extract skill and education objects directly from MongoDB user context
  const skillData = user?.skills || null;
  const educationData = user?.education || null;

  const profileName = user?.fullName || user?.email || 'N/A';
  const branchName = educationData?.branch || educationData?.degree || 'N/A';

  // Read real records from user database context
  const tasks = skillData?.tasks && Array.isArray(skillData.tasks) ? skillData.tasks : [];
  const logs = skillData?.logs && Array.isArray(skillData.logs) ? skillData.logs : [];
  const history = skillData?.history && Array.isArray(skillData.history) ? skillData.history : [];
  const score = skillData?.score !== undefined ? skillData.score : 0;
  const streak = skillData?.streak !== undefined ? skillData.streak : 0;

  const parentTitle = skillData?.parentTitle || educationData?.selectedTrack || null;
  const profileLinks = skillData?.profileLinks || null;

  const [newTaskText, setNewTaskText] = useState('');
  const [newLogText, setNewLogText] = useState('');
  const [logCategory, setLogCategory] = useState('Problem Solving');

  // Toggle dynamic task completion & save to MongoDB Atlas
  const handleToggleTask = async (taskId) => {
    const updatedTasks = tasks.map(t => {
      if (t.id === taskId) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });

    const completedCount = updatedTasks.filter(t => t.completed).length;
    const newScore = completedCount * 10;

    const updatedSkillData = {
      ...(skillData || {}),
      tasks: updatedTasks,
      score: newScore,
      updatedAt: new Date().toISOString()
    };

    await updateUserData('skills', updatedSkillData);
  };

  // Add custom task & save to MongoDB Atlas
  const handleAddCustomTask = async (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;

    const newTask = {
      id: `task_${Date.now()}`,
      text: newTaskText.trim(),
      completed: false,
      xp: 10
    };

    const updatedTasks = [...tasks, newTask];

    const updatedSkillData = {
      ...(skillData || {}),
      tasks: updatedTasks,
      updatedAt: new Date().toISOString()
    };

    await updateUserData('skills', updatedSkillData);
    setNewTaskText('');
  };

  // Delete custom task & save to MongoDB Atlas
  const handleDeleteTask = async (taskId) => {
    const updatedTasks = tasks.filter(t => t.id !== taskId);
    const completedCount = updatedTasks.filter(t => t.completed).length;
    const newScore = completedCount * 10;

    const updatedSkillData = {
      ...(skillData || {}),
      tasks: updatedTasks,
      score: newScore,
      updatedAt: new Date().toISOString()
    };

    await updateUserData('skills', updatedSkillData);
  };

  // Post accomplishment log & save to MongoDB Atlas
  const handleAddLog = async (e) => {
    e.preventDefault();
    if (!newLogText.trim()) return;

    const newLog = {
      id: Date.now(),
      text: newLogText.trim(),
      timestamp: new Date().toLocaleDateString(),
      category: logCategory,
    };

    const updatedLogs = [newLog, ...logs];
    const newStreak = streak > 0 ? streak + 1 : 1;

    const updatedSkillData = {
      ...(skillData || {}),
      logs: updatedLogs,
      streak: newStreak,
      updatedAt: new Date().toISOString()
    };

    await updateUserData('skills', updatedSkillData);
    setNewLogText('');
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-x-hidden font-sans relative flex flex-col transition-colors duration-200">
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow pt-24 pb-16">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-8 space-y-2">
            <div className="flex items-center justify-between">
              <Link 
                to="/dashboard" 
                className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Cockpit</span>
              </Link>

              <button 
                onClick={() => navigate('/education/technology-courses')}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 text-text-main bg-card-bg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Select Course Track
              </button>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-teal-600 dark:text-teal-400 uppercase bg-teal-500/10 border border-teal-500/20 rounded-md inline-block">
                  Skill Dashboard
                </span>
                <h1 className="text-3xl font-bold text-text-main font-display tracking-tight mt-1">
                  Technical Skill Dashboard
                </h1>
                <p className="text-sm text-text-muted mt-1">
                  Database records for authenticated user: <span className="font-semibold text-text-main">{profileName}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Metrics Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            
            {/* Student Name */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Student</span>
                <span className="text-sm font-bold text-text-main truncate block">{profileName}</span>
                <span className="text-xs text-text-muted truncate block">{branchName}</span>
              </div>
            </div>

            {/* Selected Course Track */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                <Brain className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Course Track</span>
                <span className="text-sm font-bold text-text-main truncate block">{parentTitle || 'No track selected'}</span>
              </div>
            </div>

            {/* Active Streak */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Streak Tracker</span>
                <span className="text-sm font-bold text-text-main block">{streak > 0 ? `${streak} Days Streak` : '0 Days'}</span>
              </div>
            </div>

            {/* XP Score */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Skill XP Score</span>
                <span className="text-sm font-bold text-text-main block">{score} XP</span>
              </div>
            </div>

          </div>

          {/* Main Dashboard Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Profile links */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                  Course & Profile Details
                </h3>

                {profileLinks ? (
                  <div className="space-y-2 text-xs">
                    {Object.entries(profileLinks).map(([k, v]) => (
                      <div key={k} className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-800">
                        <span className="text-text-muted font-medium">{k}:</span>
                        <span className="font-bold text-text-main">{v || 'N/A'}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-text-muted italic py-2">
                    No profile links configured yet.
                  </p>
                )}
              </div>

            </div>

            {/* CENTER COLUMN: checklist, logger, and historical graph */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Daily Task checklist */}
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-sm font-semibold text-text-main flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Daily Tasks Checklist</span>
                  </span>
                  <span className="text-xs text-text-muted font-mono">{tasks.filter(t => t.completed).length} / {tasks.length} Done</span>
                </h3>

                {tasks.length > 0 ? (
                  <div className="space-y-2 pt-1">
                    {tasks.map(task => (
                      <div 
                        key={task.id} 
                        className={`p-3 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                          task.completed 
                            ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-text-muted line-through' 
                            : 'bg-card-bg border-slate-200 dark:border-slate-700 text-text-main'
                        }`}
                      >
                        <label className="flex items-center gap-3 cursor-pointer select-none flex-grow min-w-0">
                          <input 
                            type="checkbox" 
                            checked={task.completed}
                            onChange={() => handleToggleTask(task.id)}
                            className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 cursor-pointer"
                          />
                          <span className="text-xs font-semibold truncate">{task.text}</span>
                        </label>

                        <div className="flex items-center gap-2 shrink-0">
                          <button 
                            type="button"
                            onClick={() => handleDeleteTask(task.id)}
                            className="p-1 text-text-muted hover:text-rose-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-text-muted italic text-center py-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-lg">
                    No tasks scheduled yet. Use the input below to add your daily skill practice tasks.
                  </p>
                )}

                {/* Add Custom Task Form */}
                <form onSubmit={handleAddCustomTask} className="flex gap-2 pt-2">
                  <input 
                    type="text" 
                    placeholder="Add custom task for today..."
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    className="flex-grow bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors cursor-pointer flex items-center gap-1 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Task
                  </button>
                </form>
              </div>

              {/* Practice hours historical graph */}
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                  Historical Skill Practice Hours
                </h3>
                
                {history.length > 0 ? (
                  <div className="h-44 w-full text-[10px] text-text-muted font-semibold">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#e2e8f0'} />
                        <XAxis dataKey="day" stroke="currentColor" />
                        <YAxis stroke="currentColor" />
                        <Tooltip />
                        <Bar dataKey="hrs" fill="#0d9488" radius={[4, 4, 0, 0]} name="Practice Hours" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="p-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-lg space-y-2">
                    <AlertCircle className="w-6 h-6 text-text-muted mx-auto" />
                    <p className="text-xs text-text-muted font-medium">
                      No historical data available for this chart
                    </p>
                  </div>
                )}
              </div>

              {/* Log Skill Accomplishment */}
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-sm font-semibold text-text-main flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>Log Skill Accomplishment</span>
                </h3>

                <form onSubmit={handleAddLog} className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={newLogText}
                      onChange={(e) => setNewLogText(e.target.value)}
                      className="flex-grow bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                      placeholder="e.g. Completed binary search module or pushed code commit"
                      required
                    />
                    
                    <select
                      value={logCategory}
                      onChange={(e) => setLogCategory(e.target.value)}
                      className="bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-text-main focus:border-teal-600 focus:outline-none transition-colors cursor-pointer sm:w-44"
                    >
                      <option value="Problem Solving">Problem Solving</option>
                      <option value="Project">Project Progress</option>
                      <option value="Commits">GitHub Commits</option>
                      <option value="Certificates">Certification</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-1 cursor-pointer shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Log Accomplishment</span>
                  </button>
                </form>
              </div>

              {/* Accomplishment Feed */}
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                  Accomplishment Log Feed
                </h3>
                
                {logs.length > 0 ? (
                  <div className="space-y-3">
                    {logs.map((log) => (
                      <div 
                        key={log.id} 
                        className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <span className="text-[9px] bg-teal-500/10 text-teal-600 dark:text-teal-400 px-2 py-0.5 rounded font-bold uppercase mr-2">
                            {log.category}
                          </span>
                          <span className="font-semibold text-text-main">{log.text}</span>
                        </div>
                        <span className="text-[10px] text-text-muted font-mono">{log.timestamp}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-text-muted italic py-2">
                    No accomplishment logs posted yet.
                  </p>
                )}
              </div>

            </div>

          </div>

        </main>
      </div>

    </div>
  );
}
