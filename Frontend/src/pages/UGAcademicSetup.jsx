import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, User, Mail, Phone, MapPin, 
  School, CheckCircle2, Bookmark
} from 'lucide-react';

export default function UGAcademicSetup({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  // Load existing setup details if they exist in localStorage
  const initialData = () => {
    const saved = localStorage.getItem('ugAcademicProfile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
    return {
      fullName: user?.fullName || '',
      email: user?.email || '',
      phone: '',
      collegeName: '',
      location: '',
      degree: 'B.Tech',
      branch: 'Computer Science Engineering',
      year: '1st Year',
      semester: 'Semester 1',
      rollNumber: '',
      currentCGPA: '',
      targetCGPA: '',
    };
  };

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateStep = () => {
    let stepErrors = {};

    if (step === 1) {
      if (!formData.fullName.trim()) stepErrors.fullName = 'Full Name is required.';
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.email.trim()) {
        stepErrors.email = 'Email Address is required.';
      } else if (!emailRegex.test(formData.email)) {
        stepErrors.email = 'Please enter a valid email address.';
      }

      const cleanPhone = formData.phone.replace(/[\s-()+]/g, '');
      if (!formData.phone.trim()) {
        stepErrors.phone = 'Phone Number is required.';
      } else if (cleanPhone.length < 10) {
        stepErrors.phone = 'Phone number must be at least 10 digits.';
      }

      if (!formData.collegeName.trim()) stepErrors.collegeName = 'College / University name is required.';
      if (!formData.location.trim()) stepErrors.location = 'College Location is required.';
    }

    if (step === 2) {
      if (!formData.rollNumber.trim()) {
        stepErrors.rollNumber = 'Roll Number / Student ID is required.';
      }
      
      const currentVal = parseFloat(formData.currentCGPA);
      if (!formData.currentCGPA.toString().trim()) {
        stepErrors.currentCGPA = 'Current CGPA is required.';
      } else if (isNaN(currentVal) || currentVal < 0 || currentVal > 10) {
        stepErrors.currentCGPA = 'CGPA must be between 0.0 and 10.0.';
      }

      const targetVal = parseFloat(formData.targetCGPA);
      if (!formData.targetCGPA.toString().trim()) {
        stepErrors.targetCGPA = 'Target CGPA is required.';
      } else if (isNaN(targetVal) || targetVal < 0 || targetVal > 10) {
        stepErrors.targetCGPA = 'Target CGPA must be between 0.0 and 10.0.';
      } else if (currentVal && targetVal < currentVal) {
        stepErrors.targetCGPA = 'Target CGPA should be greater than or equal to current CGPA.';
      }
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      // Save form data temporarily in localStorage
      localStorage.setItem('ugAcademicProfile', JSON.stringify(formData));

      // Update active user context as well
      updateUserData('profile', formData);

      // Navigate to /education/technology-courses
      navigate('/education/technology-courses');
    }
  };

  // Step names for progress header (2 steps)
  const stepsHeader = [
    { num: 1, label: 'Basic Details' },
    { num: 2, label: 'Academic Details' }
  ];

  // Framer motion variants
  const slideVariants = {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 }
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
              <span>Back to Growth Path</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight leading-tight">
              UG Academic Profile Setup
            </h1>
            <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
              Enter your academic details so S² Enhance can recommend suitable B.Tech courses, technologies, and goals.
            </p>
          </div>

          {/* Wizard Progress Indicator */}
          <div className="glass rounded-3xl p-5 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-lg flex items-center justify-between gap-4 max-w-xl mx-auto">
            {stepsHeader.map((s, idx) => (
              <React.Fragment key={s.num}>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono border transition-all ${
                    step >= s.num
                      ? 'bg-gradient-to-r from-cyan-400 to-teal-400 border-cyan-400 text-slate-950 shadow-md shadow-cyan-500/10'
                      : 'border-slate-200 dark:border-white/5 bg-slate-100/20 dark:bg-white/[0.01] text-text-muted'
                  }`}>
                    {step > s.num ? <CheckCircle2 className="w-5 h-5 text-slate-950 stroke-[2.5]" /> : s.num}
                  </div>
                  <span className={`text-xs font-bold ${
                    step === s.num ? 'text-cyan-600 dark:text-cyan-400' : 'text-text-muted'
                  }`}>
                    {s.label}
                  </span>
                </div>
                {idx < stepsHeader.length - 1 && (
                  <div className={`flex-grow h-0.5 max-w-[40px] rounded-full transition-colors ${
                    step > s.num ? 'bg-gradient-to-r from-cyan-400 to-teal-400' : 'bg-slate-200 dark:bg-slate-800'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Form Card container */}
          <div className="glass rounded-3xl p-6 md:p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl dark:shadow-2xl overflow-hidden min-h-[460px] flex flex-col justify-between">
            <form onSubmit={step === 2 ? handleSubmit : (e) => e.preventDefault()}>
              
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">
                      Step 1: Basic Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                      
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Full Name</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
                            <User className="w-4 h-4" />
                          </span>
                          <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.fullName && <p className="text-rose-500 text-[11px] font-semibold">{errors.fullName}</p>}
                      </div>

                      {/* Email Address */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Email Address</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
                            <Mail className="w-4 h-4" />
                          </span>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.email && <p className="text-rose-500 text-[11px] font-semibold">{errors.email}</p>}
                      </div>

                      {/* Phone Number */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Phone Number</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
                            <Phone className="w-4 h-4" />
                          </span>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="1234567890"
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.phone && <p className="text-rose-500 text-[11px] font-semibold">{errors.phone}</p>}
                      </div>

                      {/* College Name */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">College / University Name</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
                            <School className="w-4 h-4" />
                          </span>
                          <input
                            type="text"
                            name="collegeName"
                            value={formData.collegeName}
                            onChange={handleChange}
                            placeholder="e.g. Stanford University"
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.collegeName && <p className="text-rose-500 text-[11px] font-semibold">{errors.collegeName}</p>}
                      </div>

                      {/* College Location */}
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">College Location</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
                            <MapPin className="w-4 h-4" />
                          </span>
                          <input
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="e.g. Bangalore, India"
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.location && <p className="text-rose-500 text-[11px] font-semibold">{errors.location}</p>}
                      </div>

                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    variants={slideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">
                      Step 2: Academic Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                      
                      {/* Degree Program Dropdown */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Degree Program</label>
                        <select
                          name="degree"
                          value={formData.degree}
                          onChange={handleChange}
                          className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="B.Tech">B.Tech</option>
                          <option value="B.E">B.E</option>
                          <option value="B.Sc">B.Sc</option>
                          <option value="BCA">BCA</option>
                          <option value="B.Com">B.Com</option>
                          <option value="BA">BA</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      {/* Branch / Major Dropdown */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Branch / Major</label>
                        <select
                          name="branch"
                          value={formData.branch}
                          onChange={handleChange}
                          className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="Computer Science Engineering">Computer Science Engineering</option>
                          <option value="Information Technology">Information Technology</option>
                          <option value="Artificial Intelligence & Machine Learning">Artificial Intelligence & Machine Learning</option>
                          <option value="Data Science">Data Science</option>
                          <option value="Electronics and Communication">Electronics and Communication</option>
                          <option value="Electrical and Electronics">Electrical and Electronics</option>
                          <option value="Mechanical">Mechanical</option>
                          <option value="Civil">Civil</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      {/* Current Year Dropdown */}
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

                      {/* Current Semester Dropdown */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Current Semester</label>
                        <select
                          name="semester"
                          value={formData.semester}
                          onChange={handleChange}
                          className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="Semester 1">Semester 1</option>
                          <option value="Semester 2">Semester 2</option>
                          <option value="Semester 3">Semester 3</option>
                          <option value="Semester 4">Semester 4</option>
                          <option value="Semester 5">Semester 5</option>
                          <option value="Semester 6">Semester 6</option>
                          <option value="Semester 7">Semester 7</option>
                          <option value="Semester 8">Semester 8</option>
                        </select>
                      </div>

                      {/* Roll Number / Student ID */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Roll Number / Student ID</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
                            <Bookmark className="w-4 h-4" />
                          </span>
                          <input
                            type="text"
                            name="rollNumber"
                            value={formData.rollNumber}
                            onChange={handleChange}
                            placeholder="e.g. 1RV22CS001"
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.rollNumber && <p className="text-rose-500 text-[11px] font-semibold">{errors.rollNumber}</p>}
                      </div>

                      {/* Current CGPA */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Current CGPA</label>
                        <input
                          type="number"
                          name="currentCGPA"
                          step="0.01"
                          min="0"
                          max="10"
                          value={formData.currentCGPA}
                          onChange={handleChange}
                          placeholder="e.g. 8.5"
                          className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                        />
                        {errors.currentCGPA && <p className="text-rose-500 text-[11px] font-semibold">{errors.currentCGPA}</p>}
                      </div>

                      {/* Target CGPA */}
                      <div className="space-y-1.5 md:col-span-2">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Target CGPA</label>
                        <input
                          type="number"
                          name="targetCGPA"
                          step="0.01"
                          min="0"
                          max="10"
                          value={formData.targetCGPA}
                          onChange={handleChange}
                          placeholder="e.g. 9.0"
                          className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                        />
                        {errors.targetCGPA && <p className="text-rose-500 text-[11px] font-semibold">{errors.targetCGPA}</p>}
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Wizard navigation buttons */}
              <div className="pt-6 border-t border-slate-200 dark:border-white/5 flex gap-4 mt-8">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex-1 inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-bold border border-cyan-400/20 text-text-muted hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all duration-300 cursor-pointer"
                  >
                    Back
                  </button>
                ) : null}

                {step < 2 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-1.5 cursor-pointer focus:outline-none"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="flex-grow inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-1.5 cursor-pointer focus:outline-none"
                  >
                    <span>Show Recommended Courses</span>
                    <ArrowRight className="w-4.5 h-4.5 text-slate-950" />
                  </button>
                )}
              </div>

            </form>
          </div>

        </div>
      </div>

    </div>
  );
}
