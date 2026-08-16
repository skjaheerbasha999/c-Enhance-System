import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Award, Brain, Activity, Clock, ChevronRight } from 'lucide-react';

export default function ProfileSetup() {
  const { user, completeProfile } = useAuth();
  const navigate = useNavigate();

  // Onboarding form state
  const [studentName, setStudentName] = useState(user?.fullName || '');
  const [educationType, setEducationType] = useState('UG'); // UG or PG
  const [branch, setBranch] = useState('');
  const [year, setYear] = useState('1st Year');
  const [semester, setSemester] = useState('1st Semester');
  const [mainGoal, setMainGoal] = useState('Skill Enhancement'); // default category

  const categories = [
    { name: 'Education', icon: GraduationCap, desc: 'Academics & branches progress' },
    { name: 'Skill Enhancement', icon: Award, desc: 'Coding, projects & streaks' },
    { name: 'Examination', icon: Brain, desc: 'Set syllabus & preparation schedules' },
    { name: 'Health', icon: Activity, desc: 'Track sleep, screen times, and habits' },
    { name: 'Time Management', icon: Clock, desc: 'Daily calendars & schedules' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentName || !branch) {
      alert('Please fill out all fields.');
      return;
    }

    const profileData = {
      studentName,
      educationType,
      branch,
      year,
      semester,
      mainGoal,
    };

    const res = completeProfile(profileData);
    if (res.success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-hidden font-sans relative flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      
      {/* Background blurs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-2xl w-full relative z-10 space-y-6">
        
        {/* Header */}
        <div className="text-center">
          <span className="px-3 py-1 text-xs font-semibold tracking-wider text-cyan-550 dark:text-cyan-400 uppercase bg-cyan-500/10 border border-cyan-500/20 rounded-full inline-block mb-3">
            Onboarding Profile Setup
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-main font-display tracking-tight leading-tight">
            Configure your growth path
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            Tell us about your academic curriculum and what you wish to track most
          </p>
        </div>

        {/* Setup Form Card */}
        <div className="glass rounded-3xl p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl dark:shadow-2xl">
          
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Left Column: Input fields */}
              <div className="space-y-4">
                
                {/* Student Name */}
                <div>
                  <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
                    Student Display Name
                  </label>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                {/* Education Type tabs */}
                <div>
                  <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
                    Education Level
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setEducationType('UG')}
                      className={`py-3 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                        educationType === 'UG'
                          ? 'bg-gradient-to-r from-cyan-400/20 to-teal-400/20 border-cyan-400 text-cyan-600 dark:text-cyan-400'
                          : 'border-slate-200 dark:border-white/5 bg-slate-100/20 dark:bg-white/[0.01] hover:bg-slate-100/40 dark:hover:bg-white/[0.03] text-text-muted'
                      }`}
                    >
                      Undergraduate (UG)
                    </button>
                    <button
                      type="button"
                      onClick={() => setEducationType('PG')}
                      className={`py-3 rounded-xl border text-sm font-bold transition-all cursor-pointer ${
                        educationType === 'PG'
                          ? 'bg-gradient-to-r from-cyan-400/20 to-teal-400/20 border-cyan-400 text-cyan-600 dark:text-cyan-400'
                          : 'border-slate-200 dark:border-white/5 bg-slate-100/20 dark:bg-white/[0.01] hover:bg-slate-100/40 dark:hover:bg-white/[0.03] text-text-muted'
                      }`}
                    >
                      Postgraduate (PG)
                    </button>
                  </div>
                </div>

                {/* Branch */}
                <div>
                  <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
                    Branch / Major
                  </label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    placeholder="e.g. Computer Science, Mechanical"
                    required
                  />
                </div>

                {/* Year and Semester Selection dropdowns */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
                      Academic Year
                    </label>
                    <select
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-text-muted mb-1.5 uppercase tracking-wider">
                      Current Semester
                    </label>
                    <select
                      value={semester}
                      onChange={(e) => setSemester(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                    >
                      {Array.from({ length: 8 }).map((_, i) => (
                        <option key={i} value={`${i + 1}st Semester`}>
                          Sem {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              {/* Right Column: Path selector Category list */}
              <div className="space-y-4">
                <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">
                  Select Main Focus Track
                </label>
                
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = mainGoal === cat.name;
                    return (
                      <div
                        key={cat.name}
                        onClick={() => setMainGoal(cat.name)}
                        className={`p-3 rounded-xl border flex items-center gap-3.5 cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-slate-200/50 dark:bg-white/5 border-cyan-400/60 shadow-sm shadow-cyan-500/5 scale-[1.01]'
                            : 'bg-slate-100/20 dark:bg-white/[0.01] border-slate-200 dark:border-white/5 hover:bg-slate-100/40 dark:hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all ${
                          isSelected 
                            ? 'bg-cyan-500/10 border-cyan-400/30 text-cyan-600 dark:text-cyan-400' 
                            : 'border-slate-200 dark:border-white/5 text-text-muted'
                        }`}>
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-text-main">{cat.name}</div>
                          <div className="text-[10px] text-text-muted leading-tight mt-0.5">{cat.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Bottom Form Action */}
            <hr className="border-slate-200 dark:border-white/5 my-4" />

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-xl px-6 py-4 text-base font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-2 cursor-pointer focus:outline-none"
            >
              <span>Complete Profile Setup</span>
              <ChevronRight className="w-5 h-5" />
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}
