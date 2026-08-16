import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import {
  Activity,
  ArrowLeft,
  Heart,
  Flame,
  Droplet,
  Moon,
  Smile,
  Compass,
  FileText,
  User,
  Upload,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar
} from 'recharts';

export default function HealthDashboard({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  // Read health object directly from authenticated user's MongoDB record
  const healthData = user?.health || null;

  // File upload state for reports
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState('');

  // Extract real user health values from database or null
  const profile = healthData?.profile || (healthData?.age || healthData?.gender || healthData?.height ? healthData : null);
  const vitals = healthData?.vitals || (healthData?.heartRate || healthData?.bloodPressure ? healthData : null);
  const report = healthData?.report || null;
  const history = healthData?.history && Array.isArray(healthData.history) && healthData.history.length > 0 ? healthData.history : [];

  // Calculate Health Condition Score (Out of 100) ONLY from real user entries
  const getHealthScoreDetails = () => {
    if (!profile && !vitals) {
      return { score: 'N/A', rating: 'No data recorded', ratingColor: 'text-text-muted' };
    }

    let score = 0;
    let metricsCount = 0;

    if (profile?.sleepHours) {
      const sleep = parseFloat(profile.sleepHours);
      if (sleep >= 7 && sleep <= 9) score += 25;
      else if (sleep >= 5) score += 15;
      else score += 5;
      metricsCount++;
    }

    if (profile?.waterIntake) {
      const water = parseFloat(profile.waterIntake);
      if (water >= 2.5) score += 25;
      else if (water >= 1.5) score += 15;
      else score += 5;
      metricsCount++;
    }

    if (vitals?.heartRate) {
      const hr = parseFloat(vitals.heartRate);
      if (hr >= 60 && hr <= 100) score += 25;
      else if (hr > 0) score += 10;
      metricsCount++;
    }

    if (vitals?.stressLevel) {
      const stress = vitals.stressLevel;
      if (stress === 'Low') score += 25;
      else if (stress === 'Medium') score += 15;
      else score += 5;
      metricsCount++;
    }

    if (metricsCount === 0) {
      return { score: 'N/A', rating: 'Insufficient records', ratingColor: 'text-text-muted' };
    }

    const finalScore = Math.min(100, Math.round((score / (metricsCount * 25)) * 100));

    let rating = 'Average Health';
    let ratingColor = 'text-amber-500';
    if (finalScore >= 80) {
      rating = 'Excellent Health';
      ratingColor = 'text-emerald-500';
    } else if (finalScore >= 60) {
      rating = 'Good Health';
      ratingColor = 'text-teal-500';
    } else if (finalScore < 40) {
      rating = 'Needs Attention';
      ratingColor = 'text-rose-500';
    }

    return { score: `${finalScore}`, rating, ratingColor };
  };

  const scoreDetails = getHealthScoreDetails();

  // Handle report file upload to MongoDB Atlas
  const handleDashboardFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setUploading(true);

    const newReport = {
      reportName: file.name,
      reportDate: new Date().toISOString().split('T')[0],
      doctorNotes: `Report file '${file.name}' attached to user account.`,
      reportStatus: 'Uploaded',
    };

    const updatedHealth = {
      ...(healthData || {}),
      report: newReport,
    };

    await updateUserData('health', updatedHealth);
    setUploading(false);
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-x-hidden font-sans relative flex flex-col transition-colors duration-200">
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow pt-24 pb-16">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header section */}
          <div className="mb-8 space-y-2">
            <Link 
              to="/dashboard" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Cockpit</span>
            </Link>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-teal-600 dark:text-teal-400 uppercase bg-teal-500/10 border border-teal-500/20 rounded-md inline-block">
                  Sub-Cockpit Diagnostics
                </span>
                <h1 className="text-3xl font-bold text-text-main font-display tracking-tight mt-1 flex items-center gap-2">
                  <Activity className="w-7 h-7 text-teal-600 dark:text-teal-400" />
                  <span>Health & Wellness Dashboard</span>
                </h1>
                <p className="text-sm text-text-muted mt-1">
                  Database records for logged-in user: <span className="font-semibold text-text-main">{profile?.fullName || user?.fullName || user?.email}</span>
                </p>
              </div>

              {/* Reconfigure button */}
              <button
                onClick={() => navigate('/health/setup')}
                className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-text-main bg-card-bg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer self-start md:self-auto shadow-sm"
              >
                {healthData ? 'Edit Health Details' : 'Configure Health Setup'}
              </button>
            </div>
          </div>

          {/* If user has no health configuration at all */}
          {!healthData && (
            <div className="rounded-xl p-8 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm text-center space-y-4 my-8">
              <div className="w-12 h-12 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mx-auto border border-teal-500/20">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-text-main">
                Health details not added yet
              </h2>
              <p className="text-xs text-text-muted max-w-md mx-auto leading-relaxed">
                You have not saved any health details or smartwatch vitals yet. Fill out your health setup form to view personalized wellness analytics.
              </p>
              <button
                onClick={() => navigate('/health/setup')}
                className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-1.5 cursor-pointer shadow-sm"
              >
                <span>Enter Health Details</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            
            {/* 1. Wellness Score */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Wellness Score</span>
                  <span className="text-lg font-bold text-text-main">
                    {scoreDetails.score} {scoreDetails.score !== 'N/A' && <span className="text-xs font-normal text-text-muted">/ 100</span>}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 ${scoreDetails.ratingColor}`}>
                  {scoreDetails.rating}
                </span>
              </div>
            </div>

            {/* 2. Heart Rate */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-rose-500/10 text-rose-500 flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Heart Rate</span>
                  <span className="text-lg font-bold text-text-main">
                    {vitals?.heartRate ? `${vitals.heartRate} bpm` : 'Not recorded'}
                  </span>
                </div>
              </div>
              <div className="mt-4 text-[10px] text-text-muted font-medium">
                {vitals?.heartRate ? 'Recorded' : 'Not recorded'}
              </div>
            </div>

            {/* 3. Blood Pressure */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Blood Pressure</span>
                  <span className="text-base font-bold text-text-main truncate">
                    {vitals?.bloodPressure || 'Not recorded'}
                  </span>
                </div>
              </div>
              <div className="mt-4 text-[10px] text-text-muted font-medium">
                {vitals?.bloodPressure ? 'Recorded' : 'Not recorded'}
              </div>
            </div>

            {/* 4. Sleep Target */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-violet-500/10 text-violet-500 flex items-center justify-center">
                  <Moon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Sleep Target</span>
                  <span className="text-lg font-bold text-text-main">
                    {profile?.sleepHours ? `${profile.sleepHours} hrs` : 'Not recorded'}
                  </span>
                </div>
              </div>
              <div className="mt-4 text-[10px] text-text-muted font-medium">
                {profile?.sleepHours ? 'Configured' : 'Not recorded'}
              </div>
            </div>

            {/* 5. Oxygen Level */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 text-sky-500 flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Oxygen Level</span>
                  <span className="text-lg font-bold text-text-main">
                    {vitals?.oxygenLevel ? `${vitals.oxygenLevel}% SpO2` : 'Not recorded'}
                  </span>
                </div>
              </div>
              <div className="mt-4 text-[10px] text-text-muted font-medium">
                {vitals?.oxygenLevel ? 'Recorded' : 'Not recorded'}
              </div>
            </div>

            {/* 6. Steps Logged */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Steps Logged</span>
                  <span className="text-lg font-bold text-text-main">
                    {vitals?.stepsCount ? `${vitals.stepsCount} steps` : 'Not recorded'}
                  </span>
                </div>
              </div>
              <div className="mt-4 text-[10px] text-text-muted font-medium">
                {vitals?.stepsCount ? 'Recorded' : 'Not recorded'}
              </div>
            </div>

            {/* 7. Water Intake */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Droplet className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Water Target</span>
                  <span className="text-lg font-bold text-text-main">
                    {profile?.waterIntake ? `${profile.waterIntake} L` : 'Not recorded'}
                  </span>
                </div>
              </div>
              <div className="mt-4 text-[10px] text-text-muted font-medium">
                {profile?.waterIntake ? 'Configured' : 'Not recorded'}
              </div>
            </div>

            {/* 8. Stress Level */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex flex-col justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center">
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Stress Level</span>
                  <span className="text-lg font-bold text-text-main">
                    {vitals?.stressLevel || 'Not recorded'}
                  </span>
                </div>
              </div>
              <div className="mt-4 text-[10px] text-text-muted font-medium">
                {vitals?.stressLevel ? 'Recorded' : 'Not recorded'}
              </div>
            </div>

          </div>

          {/* Double Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
            
            {/* Left Side: Profile Summary & MediSync Report */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              
              {/* User Health Summary Card */}
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>User Health Profile Details</span>
                </h3>

                {profile ? (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                      <div className="space-y-0.5">
                        <span className="text-text-muted font-semibold uppercase tracking-wider block">Full Name</span>
                        <p className="font-bold text-text-main text-sm">{profile.fullName || user?.fullName || 'Not provided'}</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-text-muted font-semibold uppercase tracking-wider block">Age</span>
                        <p className="font-bold text-text-main text-sm">{profile.age ? `${profile.age} Yrs` : 'Not provided'}</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-text-muted font-semibold uppercase tracking-wider block">Gender</span>
                        <p className="font-bold text-text-main text-sm">{profile.gender || 'Not provided'}</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-text-muted font-semibold uppercase tracking-wider block">Height / Weight</span>
                        <p className="font-bold text-text-main text-sm">
                          {profile.height ? `${profile.height} cm` : 'Not provided'} / {profile.weight ? `${profile.weight} kg` : 'Not provided'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs pt-2 border-t border-slate-200 dark:border-slate-800">
                      <div className="space-y-0.5">
                        <span className="text-text-muted font-semibold uppercase tracking-wider block">Diet Type</span>
                        <p className="font-bold text-text-main">{profile.dietType || 'Not provided'}</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-text-muted font-semibold uppercase tracking-wider block">Fitness Goal</span>
                        <p className="font-bold text-text-main">{profile.fitnessGoal || 'Not provided'}</p>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-text-muted font-semibold uppercase tracking-wider block">Medical Conditions</span>
                        <p className="font-bold text-text-main truncate">{profile.medicalConditions || 'None reported'}</p>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-text-muted italic py-2">
                    Health details not added yet.
                  </p>
                )}
              </div>

              {/* MediSync Report Analysis Card */}
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-2">
                    <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Health Report Analysis</span>
                  </h3>
                  
                  {report && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                      Status: {report.reportStatus || 'Recorded'}
                    </span>
                  )}
                </div>

                {report ? (
                  <div className="space-y-4 text-xs">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-text-muted font-semibold block uppercase tracking-wider">Report Name</span>
                        <span className="font-bold text-text-main">{report.reportName}</span>
                      </div>
                      <div>
                        <span className="text-text-muted font-semibold block uppercase tracking-wider">Date</span>
                        <span className="font-bold text-text-main">{report.reportDate}</span>
                      </div>
                    </div>

                    {report.doctorNotes && (
                      <div className="p-3 bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg">
                        <span className="text-[10px] font-semibold text-text-muted block uppercase tracking-wider mb-1">Notes / File Attachments</span>
                        <p className="text-xs text-text-main italic">
                          "{report.doctorNotes}"
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-text-muted py-2">
                    No health report uploaded yet.
                  </p>
                )}

                <div className="pt-2">
                  <label className="w-full inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-2 cursor-pointer shadow-sm">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Attaching File...' : 'Upload Health Report'}</span>
                    <input type="file" className="hidden" onChange={handleDashboardFileUpload} />
                  </label>
                </div>
              </div>

            </div>

            {/* Right Side: Dynamic Charts based ONLY on real database history */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              
              {/* Historical Vitals Trend Graph */}
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                  Historical Vitals Trend
                </h3>

                {history.length > 0 ? (
                  <div className="w-full h-56 text-[10px] text-text-muted font-semibold">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#e2e8f0'} />
                        <XAxis dataKey="date" stroke="currentColor" />
                        <YAxis stroke="currentColor" />
                        <Tooltip />
                        <Line type="monotone" dataKey="heartRate" stroke="#14b8a6" strokeWidth={2} name="Heart Rate" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="p-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-lg space-y-2">
                    <Activity className="w-6 h-6 text-text-muted mx-auto" />
                    <p className="text-xs text-text-muted font-medium">
                      No historical data available for this chart
                    </p>
                  </div>
                )}
              </div>

              {/* Activity / Steps Log Graph */}
              <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                  Daily Activity Log
                </h3>

                {history.length > 0 ? (
                  <div className="w-full h-56 text-[10px] text-text-muted font-semibold">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={history}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#334155' : '#e2e8f0'} />
                        <XAxis dataKey="date" stroke="currentColor" />
                        <YAxis stroke="currentColor" />
                        <Tooltip />
                        <Bar dataKey="steps" fill="#0d9488" radius={[4, 4, 0, 0]} name="Steps" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="p-8 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-lg space-y-2">
                    <Flame className="w-6 h-6 text-text-muted mx-auto" />
                    <p className="text-xs text-text-muted font-medium">
                      No activity data available
                    </p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
