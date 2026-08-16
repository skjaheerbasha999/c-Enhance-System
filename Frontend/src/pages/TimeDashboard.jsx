import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { 
  ArrowLeft, Edit2, AlertCircle, ChevronRight, Check
} from 'lucide-react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

export default function TimeDashboard({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const { user, updateUserData } = useAuth();

  // Read time management object directly from authenticated user's MongoDB record
  const timeData = user?.timeManagement || null;
  const rows = (timeData?.rows && Array.isArray(timeData.rows)) ? timeData.rows : [];

  const handleToggleRowStatus = async (rowId) => {
    const updatedRows = rows.map(r => {
      if (r.id === rowId) {
        const nextStatus = r.status === 'Completed' ? 'Pending' : 'Completed';
        return { ...r, status: nextStatus };
      }
      return r;
    });

    const updatedTimeData = {
      ...(timeData || {}),
      rows: updatedRows,
      updatedAt: new Date().toISOString()
    };

    await updateUserData('timeManagement', updatedTimeData);
  };

  // Helper calculations on real user records
  const calculateDuration = (startTime, endTime) => {
    if (!startTime || !endTime) return 0;
    const [sH, sM] = startTime.split(':').map(Number);
    const [eH, eM] = endTime.split(':').map(Number);
    if (isNaN(sH) || isNaN(eH)) return 0;
    let dur = (eH + eM / 60) - (sH + sM / 60);
    return dur > 0 ? dur : 0;
  };

  let plannedHours = 0;
  let completedHours = 0;
  let completedCount = 0;
  let pendingCount = 0;

  rows.forEach(r => {
    const dur = calculateDuration(r.startTime, r.endTime);
    plannedHours += dur;
    if (r.status === 'Completed') {
      completedHours += dur;
      completedCount++;
    } else {
      pendingCount++;
    }
  });

  const completionPercent = rows.length > 0 ? Math.round((completedCount / rows.length) * 100) : 0;

  const taskCompletionChartData = [
    { name: 'Completed', value: completedCount, color: '#0d9488' },
    { name: 'Pending', value: pendingCount, color: '#d97706' }
  ].filter(item => item.value > 0);

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-x-hidden font-sans relative flex flex-col transition-colors duration-200">
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow pt-24 pb-16">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-8 space-y-2">
            <Link 
              to="/dashboard" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Cockpit</span>
            </Link>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-teal-600 dark:text-teal-400 uppercase bg-teal-500/10 border border-teal-500/20 rounded-md inline-block">
                  Time Analytics
                </span>
                <h1 className="text-3xl font-bold text-text-main font-display tracking-tight mt-1 flex items-center gap-2">
                  <span>Time Management Dashboard</span>
                </h1>
                <p className="text-xs text-text-muted mt-1">
                  Database records for authenticated user: <span className="font-semibold text-text-main">{user?.fullName || user?.email}</span>
                </p>
              </div>

              <button 
                onClick={() => navigate('/time-management/scheduler')}
                className="px-4 py-2.5 rounded-lg text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 font-semibold text-xs transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <Edit2 className="w-4 h-4" />
                <span>Configure Timetable Sheet</span>
              </button>
            </div>
          </div>

          {/* Empty state if user has no rows scheduled */}
          {rows.length === 0 && (
            <div className="rounded-xl p-8 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm text-center space-y-4 my-8">
              <div className="w-12 h-12 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mx-auto border border-teal-500/20">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-text-main">
                No tasks scheduled yet
              </h2>
              <p className="text-xs text-text-muted max-w-md mx-auto leading-relaxed">
                You have not added any daily tasks or timetable slots. Create your schedule to track time usage and productivity metrics.
              </p>
              <button
                onClick={() => navigate('/time-management/scheduler')}
                className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-1.5 cursor-pointer shadow-sm"
              >
                <span>Create Timetable Schedule</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Productivity Stats Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Planned Hours</span>
              <div className="mt-2 text-lg font-bold text-text-main">
                {plannedHours > 0 ? `${plannedHours.toFixed(1)} hrs` : '0 hrs'}
              </div>
            </div>

            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Completed Hours</span>
              <div className="mt-2 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {completedHours > 0 ? `${completedHours.toFixed(1)} hrs` : '0 hrs'}
              </div>
            </div>

            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Completed Tasks</span>
              <div className="mt-2 text-lg font-bold text-text-main">
                {rows.length > 0 ? `${completedCount} / ${rows.length}` : '0'}
              </div>
            </div>

            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Completion Rate</span>
              <div className="mt-2 text-lg font-bold text-teal-600 dark:text-teal-400">
                {rows.length > 0 ? `${completionPercent}%` : 'N/A'}
              </div>
            </div>
          </div>

          {rows.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
              
              {/* Task Breakdown Pie Chart */}
              <div className="lg:col-span-4 rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                  Task Status Proportions
                </h3>

                {taskCompletionChartData.length > 0 ? (
                  <div className="w-full h-48 text-[10px] text-text-muted font-bold relative flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={taskCompletionChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={65}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {taskCompletionChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <p className="text-xs text-text-muted italic py-4 text-center">
                    No task breakdown available.
                  </p>
                )}
              </div>

              {/* Scheduled Rows List */}
              <div className="lg:col-span-8 rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider">
                    Scheduled Timetable Tasks
                  </h3>
                  <span className="text-xs text-text-muted">{completedCount} / {rows.length} Completed</span>
                </div>

                <div className="space-y-2">
                  {rows.map((row) => (
                    <div
                      key={row.id}
                      onClick={() => handleToggleRowStatus(row.id)}
                      className={`flex items-center justify-between p-3.5 rounded-lg border cursor-pointer select-none transition-colors duration-150 ${
                        row.status === 'Completed'
                          ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-text-muted opacity-70'
                          : 'bg-card-bg border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                          row.status === 'Completed' ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-300 dark:border-slate-600'
                        }`}>
                          {row.status === 'Completed' && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <div>
                          <span className={`text-xs font-semibold block ${row.status === 'Completed' ? 'line-through' : 'text-text-main'}`}>
                            {row.task}
                          </span>
                          <span className="text-[10px] text-text-muted font-mono">{row.startTime} - {row.endTime} ({row.category})</span>
                        </div>
                      </div>

                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        row.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      }`}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}
