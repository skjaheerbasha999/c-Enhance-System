import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function EducationSetup({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  // Load existing details if any
  const existingEducation = user?.education || {};
  const educationType = existingEducation.educationType || 'UG';

  const [formData, setFormData] = useState({
    fullName: existingEducation.fullName || user?.fullName || '',
    collegeName: existingEducation.collegeName || '',
    degree: existingEducation.degree || '',
    year: existingEducation.year || '1st Year',
    semester: existingEducation.semester || '1st Semester',
    branch: existingEducation.branch || '',
    rollNumber: existingEducation.rollNumber || '',
    location: existingEducation.location || '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedEdu = {
      ...existingEducation,
      ...formData,
      educationType,
    };
    updateUserData('education', updatedEdu);
    navigate('/education/options');
  };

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
              to="/education" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Selection ({educationType})</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight">
              Academic Profile Setup
            </h1>
            <p className="text-sm text-text-muted">
              Configure your specific registration parameters for {educationType === 'UG' ? 'Undergraduate' : 'Postgraduate'} level.
            </p>
          </div>

          {/* Form Card */}
          <div className="glass rounded-3xl p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl dark:shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    placeholder="Enter full name"
                    required
                  />
                </div>

                {/* College Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                    College / University Name
                  </label>
                  <input
                    type="text"
                    name="collegeName"
                    value={formData.collegeName}
                    onChange={handleChange}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    placeholder="Enter college name"
                    required
                  />
                </div>

                {/* Degree */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                    Degree Program
                  </label>
                  <input
                    type="text"
                    name="degree"
                    value={formData.degree}
                    onChange={handleChange}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    placeholder="e.g. B.Tech, M.Sc, BCA"
                    required
                  />
                </div>

                {/* Branch / Major */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                    Branch / Major
                  </label>
                  <input
                    type="text"
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    placeholder="e.g. Computer Science, Electrical"
                    required
                  />
                </div>

                {/* Academic Year Selector */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                    Current Year
                  </label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>

                {/* Semester Selector */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                    Current Semester
                  </label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                  >
                    {Array.from({ length: 8 }).map((_, i) => (
                      <option key={i} value={`${i + 1}st Semester`}>
                        Semester {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Roll Number */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                    Roll Number / ID
                  </label>
                  <input
                    type="text"
                    name="rollNumber"
                    value={formData.rollNumber}
                    onChange={handleChange}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    placeholder="Enter roll number"
                    required
                  />
                </div>

                {/* Location */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                    College Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    placeholder="e.g. Hyderabad, India"
                    required
                  />
                </div>

              </div>

              {/* Submit Button */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/5">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center rounded-xl px-6 py-4 text-base font-bold text-slate-955 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-2 cursor-pointer focus:outline-none"
                >
                  <span>Choose Learning Path</span>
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
