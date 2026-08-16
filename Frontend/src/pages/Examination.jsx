import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { ArrowLeft, ArrowRight, FileUp, Check } from 'lucide-react';

export default function Examination({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  const existingExams = user?.exams || {};

  const [formData, setFormData] = useState({
    year: existingExams.year || '1st Year',
    semester: existingExams.semester || '1st Semester',
    subjects: existingExams.subjects || '',
    targetMarks: existingExams.targetMarks || '85',
    targetCGPA: existingExams.targetCGPA || '8.5',
    examDate: existingExams.examDate || '',
    completionTarget: existingExams.completionTarget || '90',
    optionalTimetable: existingExams.optionalTimetable || '',
  });

  const [uploadedSyllabus, setUploadedSyllabus] = useState(existingExams.uploadedSyllabus || '');
  const [dragActive, setDragActive] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedSyllabus(file.name);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      setUploadedSyllabus(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const examsData = {
      ...formData,
      uploadedSyllabus,
    };
    updateUserData('exams', examsData);
    navigate('/exam-dashboard');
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
              to="/education/ug-options" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to UG Growth Path</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight">
              Examination Targets Configuration
            </h1>
            <p className="text-sm text-text-muted">
              Configure your exam syllabus milestone dates, upload documents, and define grades targets.
            </p>
          </div>

          {/* Form Card */}
          <div className="glass rounded-3xl p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl dark:shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Side: year, sem, subjects */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Academic Term</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Current Year</label>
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

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Semester</label>
                      <select
                        name="semester"
                        value={formData.semester}
                        onChange={handleChange}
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

                  {/* Target marks & target CGPA */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Target Marks (%)</label>
                      <input
                        type="number"
                        name="targetMarks"
                        min="35"
                        max="100"
                        value={formData.targetMarks}
                        onChange={handleChange}
                        required
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Target CGPA</label>
                      <input
                        type="number"
                        name="targetCGPA"
                        min="1"
                        max="10"
                        step="0.1"
                        value={formData.targetCGPA}
                        onChange={handleChange}
                        required
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subjects Textarea */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Subjects to Track</label>
                    <textarea
                      name="subjects"
                      value={formData.subjects}
                      onChange={handleChange}
                      rows="3"
                      placeholder="e.g. Mathematics-III, Operating Systems, Machine Learning"
                      required
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main placeholder-text-muted focus:border-cyan-400/50 focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Right Side: dates and syllabus upload */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Deadlines & Planning</h3>
                  
                  {/* Exam Date */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Tentative Exam Start Date</label>
                    <input
                      type="date"
                      name="examDate"
                      value={formData.examDate}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                    />
                  </div>

                  {/* Syllabus Completion slider */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Syllabus Completion Target</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        name="completionTarget"
                        min="50"
                        max="100"
                        value={formData.completionTarget}
                        onChange={handleChange}
                        className="flex-grow accent-cyan-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                      />
                      <span className="text-sm font-black text-cyan-600 dark:text-cyan-400 w-12 text-right">
                        {formData.completionTarget}%
                      </span>
                    </div>
                  </div>

                  {/* Optional timetable */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Study Timetable Notes (Optional)</label>
                    <textarea
                      name="optionalTimetable"
                      value={formData.optionalTimetable}
                      onChange={handleChange}
                      rows="3"
                      placeholder="e.g. Study Math on Mondays 4-6 PM, OS on Wednesdays..."
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-main placeholder-text-muted focus:border-cyan-400/50 focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

              </div>

              {/* Syllabus File upload */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Syllabus Sheet Upload</label>
                
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-3xl p-6 text-center transition-all ${
                    dragActive 
                      ? 'border-cyan-400 bg-cyan-500/5' 
                      : uploadedSyllabus 
                        ? 'border-emerald-500/55 bg-emerald-500/[0.01]' 
                        : 'border-slate-300 dark:border-cyan-400/10 hover:border-cyan-400/20'
                  }`}
                >
                  <input
                    type="file"
                    id="syllabus-upload"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  
                  {uploadedSyllabus ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                        <Check className="w-5 h-5 stroke-[3]" />
                      </div>
                      <div className="text-sm font-extrabold text-text-main">Syllabus Sheet Attached</div>
                      <div className="text-xs text-text-muted font-mono">{uploadedSyllabus}</div>
                      <label 
                        htmlFor="syllabus-upload" 
                        className="text-xs text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer font-bold mt-2"
                      >
                        Change sheet details
                      </label>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-1">
                        <FileUp className="w-5 h-5" />
                      </div>
                      <div className="text-sm font-semibold text-text-main">
                        Drag & drop syllabus PDF/DOC file here
                      </div>
                      <label 
                        htmlFor="syllabus-upload" 
                        className="px-4 py-2 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 hover:bg-cyan-500/20 text-xs font-bold transition-all cursor-pointer inline-block mt-2"
                      >
                        Choose Syllabus File
                      </label>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-4">
                <Link to="/education/ug-options" className="w-full sm:w-1/3">
                  <button
                    type="button"
                    className="w-full inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold border border-cyan-400/20 text-text-muted hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                </Link>
                <button
                  type="submit"
                  className="w-full sm:w-2/3 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold text-slate-955 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-2 cursor-pointer focus:outline-none"
                >
                  <span>Lock Target & Open Dashboard</span>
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
