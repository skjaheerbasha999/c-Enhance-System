import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { ArrowLeft, ArrowRight, AlertCircle, FileUp, Check } from 'lucide-react';

export default function SkillEnhancement({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  const existingSkills = user?.skills || {};

  const [formData, setFormData] = useState({
    skillCategory: existingSkills.skillCategory || 'Web Development',
    currentLevel: existingSkills.currentLevel || 'Beginner',
    targetLevel: existingSkills.targetLevel || 'Expert',
    dailyTimeCommitment: existingSkills.dailyTimeCommitment || '2',
    codingProfileLink: existingSkills.codingProfileLink || '',
    githubLink: existingSkills.githubLink || '',
    projectLink: existingSkills.projectLink || '',
    certificateLink: existingSkills.certificateLink || '',
  });

  const [uploadedFileName, setUploadedFileName] = useState(existingSkills.uploadedFileName || '');
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      setError('');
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
      setUploadedFileName(file.name);
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check validation: at least one link or one file proof
    const hasLink = 
      formData.codingProfileLink.trim() || 
      formData.githubLink.trim() || 
      formData.projectLink.trim() || 
      formData.certificateLink.trim();
    const hasFile = !!uploadedFileName;

    if (!hasLink && !hasFile) {
      setError('Validation Error: You must upload at least one proof file OR provide at least one link (Coding Profile, GitHub, Project, or Certificate) to submit.');
      return;
    }

    const skillsData = {
      ...formData,
      uploadedFileName,
    };

    updateUserData('skills', skillsData);
    navigate('/skill-dashboard');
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
              Skill Enhancement Details
            </h1>
            <p className="text-sm text-text-muted">
              Configure your learning parameters, link repository profiles, or attach certificates to enable dashboard metrics tracking.
            </p>
          </div>

          {/* Form Card */}
          <div className="glass rounded-3xl p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl dark:shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-xl text-sm flex items-start gap-2.5 animate-shake">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Left Side: General skill metadata */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Skill Settings</h3>
                  
                  {/* Skill Category */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Skill Category</label>
                    <select
                      name="skillCategory"
                      value={formData.skillCategory}
                      onChange={handleChange}
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="Web Development">Web Development (Fullstack)</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="Data Structures & Algorithms">Data Structures & Algorithms</option>
                      <option value="Data Science & ML">Data Science & ML</option>
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="Cloud Engineering">Cloud Engineering & DevOps</option>
                    </select>
                  </div>

                  {/* Level Toggles */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Current Level</label>
                      <select
                        name="currentLevel"
                        value={formData.currentLevel}
                        onChange={handleChange}
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Target Level</label>
                      <select
                        name="targetLevel"
                        value={formData.targetLevel}
                        onChange={handleChange}
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                        <option value="Expert">Expert</option>
                      </select>
                    </div>
                  </div>

                  {/* Daily Time Commitment */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Daily Time Commitment (Hours)</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        name="dailyTimeCommitment"
                        min="1"
                        max="8"
                        value={formData.dailyTimeCommitment}
                        onChange={handleChange}
                        className="flex-grow accent-cyan-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
                      />
                      <span className="text-sm font-black text-cyan-600 dark:text-cyan-400 w-12 text-right">
                        {formData.dailyTimeCommitment} Hrs
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Links configuration */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Profile & Project Links</h3>
                  
                  {/* GitHub link */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">GitHub Link</label>
                    <input
                      type="url"
                      name="githubLink"
                      value={formData.githubLink}
                      onChange={handleChange}
                      placeholder="https://github.com/username"
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Coding profiles links */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Coding Profile Link (LeetCode/GFG)</label>
                    <input
                      type="url"
                      name="codingProfileLink"
                      value={formData.codingProfileLink}
                      onChange={handleChange}
                      placeholder="https://leetcode.com/username"
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Project Links */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Active Project Link</label>
                    <input
                      type="url"
                      name="projectLink"
                      value={formData.projectLink}
                      onChange={handleChange}
                      placeholder="https://myproject.vercel.app"
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Certificate Link */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Certificate Link</label>
                    <input
                      type="url"
                      name="certificateLink"
                      value={formData.certificateLink}
                      onChange={handleChange}
                      placeholder="https://coursera.org/verify/..."
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

              </div>

              {/* Drag and Drop Upload container */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Proof Upload Verification</label>
                
                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-3xl p-6 text-center transition-all ${
                    dragActive 
                      ? 'border-cyan-400 bg-cyan-500/5' 
                      : uploadedFileName 
                        ? 'border-emerald-500/55 bg-emerald-500/[0.01]' 
                        : 'border-slate-300 dark:border-cyan-400/10 hover:border-cyan-400/20'
                  }`}
                >
                  <input
                    type="file"
                    id="proof-upload"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  
                  {uploadedFileName ? (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                        <Check className="w-5 h-5 stroke-[3]" />
                      </div>
                      <div className="text-sm font-extrabold text-text-main">File Attached Successfully</div>
                      <div className="text-xs text-text-muted font-mono">{uploadedFileName}</div>
                      <label 
                        htmlFor="proof-upload" 
                        className="text-xs text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer font-bold mt-2"
                      >
                        Change attached file
                      </label>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-1">
                        <FileUp className="w-5 h-5" />
                      </div>
                      <div className="text-sm font-semibold text-text-main">
                        Drag and drop verification file here
                      </div>
                      <div className="text-xs text-text-muted">
                        Supports PDF, PNG, JPG (Max 5MB)
                      </div>
                      <div className="text-xs text-text-muted py-1">or</div>
                      <label 
                        htmlFor="proof-upload" 
                        className="px-4 py-2 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 hover:bg-cyan-500/20 text-xs font-bold transition-all cursor-pointer inline-block"
                      >
                        Browse Files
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
                  className="w-full sm:w-2/3 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-2 cursor-pointer focus:outline-none"
                >
                  <span>Register Skills & Open Dashboard</span>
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
