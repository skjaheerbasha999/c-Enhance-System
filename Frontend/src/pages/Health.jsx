import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { ArrowLeft, ArrowRight, Activity } from 'lucide-react';

export default function Health({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  const existingHealth = user?.health || {};

  const [formData, setFormData] = useState({
    age: existingHealth.age || '',
    height: existingHealth.height || '',
    weight: existingHealth.weight || '',
    sleepHours: existingHealth.sleepHours || '7',
    waterIntake: existingHealth.waterIntake || '2.5',
    exerciseTime: existingHealth.exerciseTime || '30',
    screenTime: existingHealth.screenTime || '5',
    stressLevel: existingHealth.stressLevel || 'Medium',
    foodHabit: existingHealth.foodHabit || 'Balanced',
    healthGoal: existingHealth.healthGoal || 'Weight Management',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUserData('health', formData);
    navigate('/health-dashboard');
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
        <div className="max-w-3xl w-full space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <Link 
              to="/dashboard" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Dashboard</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight">
              Health & Habits Setup
            </h1>
            <p className="text-sm text-text-muted">
              Configure parameters to manage stress, sleeping cycles, screen time limits, and water logging.
            </p>
          </div>

          {/* Form Card */}
          <div className="glass rounded-3xl p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl dark:shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Column: Physical metrics */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2 font-mono">Vitals Metrics</h3>
                  
                  {/* Age */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Age (Years)</label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="e.g. 21"
                      required
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Height & Weight */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Height (cm)</label>
                      <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        placeholder="e.g. 175"
                        required
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Weight (kg)</label>
                      <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        placeholder="e.g. 68"
                        required
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Food habit */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Food Habit Type</label>
                    <select
                      name="foodHabit"
                      value={formData.foodHabit}
                      onChange={handleChange}
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Balanced">Balanced Diet</option>
                      <option value="Vegetarian">Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                      <option value="Keto / Low-Carb">Keto / Low-Carb</option>
                      <option value="Fast Food / Variable">Variable Diet</option>
                    </select>
                  </div>

                  {/* Health Goal */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Primary Health Goal</label>
                    <select
                      name="healthGoal"
                      value={formData.healthGoal}
                      onChange={handleChange}
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Weight Management">Weight Management (Loss/Gain)</option>
                      <option value="Cardio Fitness">Improve Cardio Fitness</option>
                      <option value="Stress Reduction">Stress Reduction</option>
                      <option value="Better Sleep Cycles">Regulate Sleep Habits</option>
                      <option value="Active Productivity">Overall Health & Productivity</option>
                    </select>
                  </div>

                </div>

                {/* Right Column: daily habits sliders */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2 font-mono">Daily Target Cycles</h3>
                  
                  {/* Sleep Hours Slider */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Sleep Hours Target</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        name="sleepHours"
                        min="4"
                        max="10"
                        value={formData.sleepHours}
                        onChange={handleChange}
                        className="flex-grow accent-cyan-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                      />
                      <span className="text-sm font-black text-cyan-600 dark:text-cyan-400 w-12 text-right">
                        {formData.sleepHours}h
                      </span>
                    </div>
                  </div>

                  {/* Water intake Slider */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Daily Water Target (Liters)</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        name="waterIntake"
                        min="1"
                        max="6"
                        step="0.5"
                        value={formData.waterIntake}
                        onChange={handleChange}
                        className="flex-grow accent-cyan-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                      />
                      <span className="text-sm font-black text-cyan-600 dark:text-cyan-400 w-12 text-right">
                        {formData.waterIntake}L
                      </span>
                    </div>
                  </div>

                  {/* Exercise hours Slider */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Daily Exercise Target (Mins)</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        name="exerciseTime"
                        min="10"
                        max="120"
                        step="5"
                        value={formData.exerciseTime}
                        onChange={handleChange}
                        className="flex-grow accent-cyan-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                      />
                      <span className="text-sm font-black text-cyan-600 dark:text-cyan-400 w-12 text-right">
                        {formData.exerciseTime}m
                      </span>
                    </div>
                  </div>

                  {/* Screen Time Slider */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Daily Screen Limit (Hours)</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        name="screenTime"
                        min="2"
                        max="12"
                        value={formData.screenTime}
                        onChange={handleChange}
                        className="flex-grow accent-cyan-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                      />
                      <span className="text-sm font-black text-cyan-600 dark:text-cyan-400 w-12 text-right">
                        {formData.screenTime}h
                      </span>
                    </div>
                  </div>

                  {/* Stress Level select */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Stress Level Rating</label>
                    <select
                      name="stressLevel"
                      value={formData.stressLevel}
                      onChange={handleChange}
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2.5 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Low">Low (Relaxed & Productive)</option>
                      <option value="Medium">Medium (Manageable)</option>
                      <option value="High">High (High Pressure)</option>
                    </select>
                  </div>

                </div>

              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-4">
                <Link to="/dashboard" className="w-full sm:w-1/3">
                  <button
                    type="button"
                    className="w-full inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold border border-cyan-400/20 text-text-muted hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </Link>
                <button
                  type="submit"
                  className="w-full sm:w-2/3 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-2 cursor-pointer focus:outline-none"
                >
                  <span>Register Vitals & View Dashboard</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>

    </div>
  );
}
