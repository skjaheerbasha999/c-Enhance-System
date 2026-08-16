import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { GraduationCap, Activity, Clock, ChevronRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Dashboard({ theme, toggleTheme }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Retrieve module data strictly from authenticated user's MongoDB record
  const educationSetup = user?.education || null;
  const healthSetup = user?.health || null;
  const timeSetup = user?.timeManagement || null;

  const getEducationPath = () => {
    if (user?.skills || educationSetup?.selectedTrack) return '/skill-dashboard';
    if (user?.exams) return '/exam-dashboard';
    if (educationSetup) return '/education/ug-options';
    return '/education';
  };

  const sections = [
    {
      id: 'education',
      title: 'Education & Career',
      subtitle: 'Manage UG/PG, branch, courses, skills, and exams.',
      description: 'Configure your active educational path, map relevant semester course modules, set target scores, and link validation files for skill milestones.',
      icon: GraduationCap,
      status: educationSetup 
        ? `Configured (${educationSetup.degree || educationSetup.branch || 'Active'})`
        : 'Not Configured',
      isConfigured: !!educationSetup,
      path: '/education',
      dashboardPath: getEducationPath(),
    },
    {
      id: 'health',
      title: 'Health & Wellness',
      subtitle: 'Track sleep, water, exercise, screen time, and vitals.',
      description: 'Balance academic pressure with vital habit tracking. Set parameters for restful sleep, hydration, screen limits, and smartwatch vitals.',
      icon: Activity,
      status: healthSetup 
        ? `Configured`
        : 'Not Configured',
      isConfigured: !!healthSetup,
      path: '/health/setup',
      dashboardPath: healthSetup ? '/health-dashboard' : '/health/setup',
    },
    {
      id: 'time',
      title: 'Time Management',
      subtitle: 'Manage daily tasks, weekly goals, timetable, and reminders.',
      description: 'Coordinate available research and study hours. Map out college timings, skill-building blocks, breaks, and track daily goals with checklist syncs.',
      icon: Clock,
      status: timeSetup 
        ? `Configured`
        : 'Not Configured',
      isConfigured: !!timeSetup,
      path: '/time-management',
      dashboardPath: timeSetup ? '/time-dashboard' : '/time-management/scheduler',
    },
  ];

  return (
    <div className="min-h-screen bg-main-bg text-text-main font-sans transition-colors duration-200">
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        
        {/* Welcome Banner */}
        <div className="rounded-xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
              Student Cockpit
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-text-main font-display tracking-tight">
              Welcome, {user?.fullName || user?.email || 'Student'}!
            </h1>
            <p className="text-xs md:text-sm text-text-muted max-w-2xl leading-relaxed">
              Unified control panel for Education, Health, and Time Management modules. Select any section below to manage its details.
            </p>
          </div>
        </div>

        {/* 3 Main Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div 
                key={section.id} 
                className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Top Row: Icon & Status Tag */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    
                    {/* Configuration Indicator Tag */}
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold border ${
                      section.isConfigured 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' 
                        : 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400'
                    }`}>
                      {section.isConfigured ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5" />
                      )}
                      <span>{section.status}</span>
                    </span>
                  </div>

                  {/* Title & Subtitles */}
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold tracking-tight text-text-main">
                      {section.title}
                    </h2>
                    <p className="text-xs text-text-muted font-medium">
                      {section.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-text-muted leading-relaxed">
                    {section.description}
                  </p>
                </div>

                {/* Actions Block */}
                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <button
                    onClick={() => navigate(section.dashboardPath)}
                    className="w-full inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-1.5 cursor-pointer shadow-sm"
                  >
                    <span>Open Section</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  
                  {section.isConfigured && (
                    <button
                      onClick={() => navigate(section.path)}
                      className="w-full text-center text-xs font-medium text-text-muted hover:text-text-main transition-colors py-1 cursor-pointer"
                    >
                      Reconfigure parameters
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </main>
    </div>
  );
}
