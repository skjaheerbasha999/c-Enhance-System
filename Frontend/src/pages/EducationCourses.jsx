import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { ArrowRight, ArrowLeft, Plus, Check, Trash } from 'lucide-react';

export default function EducationCourses({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  const education = user?.education || {};
  const branch = (education.branch || '').toLowerCase();

  // Define course catalog by branch patterns
  const getCatalog = () => {
    if (branch.includes('computer') || branch.includes('cs') || branch.includes('software') || branch.includes('it')) {
      return [
        'Data Structures & Algorithms',
        'Database Management Systems',
        'Operating Systems',
        'Software Engineering',
        'Web Development',
        'Artificial Intelligence',
      ];
    } else if (branch.includes('mechanical') || branch.includes('mech') || branch.includes('aero')) {
      return [
        'Thermodynamics',
        'Fluid Mechanics',
        'Computer Aided Design (CAD)',
        'Heat and Mass Transfer',
        'Solid Mechanics',
        'Kinematics of Machinery',
      ];
    } else if (branch.includes('electrical') || branch.includes('electronics') || branch.includes('ece') || branch.includes('ee')) {
      return [
        'Circuit Theory & Analysis',
        'Digital Electronics',
        'Signals & Systems',
        'Microprocessors & Microcontrollers',
        'Control Systems Engineering',
        'Electromagnetic Fields',
      ];
    } else if (branch.includes('civil') || branch.includes('structural')) {
      return [
        'Structural Analysis',
        'Fluid Dynamics',
        'Concrete Technology',
        'Geotechnical Engineering',
        'Surveying & Leveling',
        'Environmental Engineering',
      ];
    } else {
      return [
        'Advanced Mathematics',
        'Engineering Physics',
        'Communication Skills',
        'Professional Ethics',
        'Environmental Sciences',
        'Project Management',
      ];
    }
  };

  const catalog = getCatalog();

  // Selected courses state
  const [selectedCourses, setSelectedCourses] = useState(education.courses || catalog.slice(0, 3));
  const [customCourse, setCustomCourse] = useState('');

  const toggleCourse = (course) => {
    if (selectedCourses.includes(course)) {
      setSelectedCourses(selectedCourses.filter(c => c !== course));
    } else {
      setSelectedCourses([...selectedCourses, course]);
    }
  };

  const addCustomCourse = (e) => {
    e.preventDefault();
    if (customCourse.trim() && !selectedCourses.includes(customCourse.trim())) {
      setSelectedCourses([...selectedCourses, customCourse.trim()]);
      setCustomCourse('');
    }
  };

  const removeCourse = (course) => {
    setSelectedCourses(selectedCourses.filter(c => c !== course));
  };

  const handleSubmit = () => {
    const updatedEdu = {
      ...education,
      courses: selectedCourses,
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
              to="/education/setup" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Form</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight">
              Select Semester Courses
            </h1>
            <p className="text-sm text-text-muted">
              Here are recommended courses for <strong className="text-text-main font-semibold capitalize">{education.branch || 'your branch'}</strong>. Toggle selection or add custom ones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Left side: catalog checklist */}
            <div className="md:col-span-7 glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl space-y-4">
              <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Recommended Course Catalog</h3>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                {catalog.map((course) => {
                  const isChecked = selectedCourses.includes(course);
                  return (
                    <div
                      key={course}
                      onClick={() => toggleCourse(course)}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer select-none transition-all ${
                        isChecked
                          ? 'bg-cyan-500/5 dark:bg-white/[0.02] border-cyan-400/30'
                          : 'border-slate-200 dark:border-white/5 hover:bg-slate-100/50 dark:hover:bg-white/[0.01]'
                      }`}
                    >
                      <span className="text-sm font-medium text-text-main">{course}</span>
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                        isChecked ? 'bg-cyan-500 border-cyan-500 text-slate-950' : 'border-slate-300 dark:border-white/20'
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add Custom form */}
              <form onSubmit={addCustomCourse} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={customCourse}
                  onChange={(e) => setCustomCourse(e.target.value)}
                  className="flex-grow bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2 text-xs text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                  placeholder="Add custom course (e.g. Cyber Security)"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 hover:bg-cyan-500/20 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </form>
            </div>

            {/* Right side: selected courses list */}
            <div className="md:col-span-5 glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider">Selected Courses</h3>
                <span className="text-[10px] bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 px-2 py-0.5 rounded font-black font-mono">
                  {selectedCourses.length} Courses
                </span>
              </div>

              {selectedCourses.length === 0 ? (
                <div className="py-8 text-center text-xs text-text-muted">
                  No courses selected yet. Choose from recommended list or add custom courses.
                </div>
              ) : (
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {selectedCourses.map((course) => (
                    <div 
                      key={course}
                      className="flex items-center justify-between p-3 bg-slate-100/40 dark:bg-white/[0.02] border border-slate-200 dark:border-white/5 rounded-xl text-xs"
                    >
                      <span className="font-semibold text-text-main truncate max-w-[140px]">{course}</span>
                      <button
                        onClick={() => removeCourse(course)}
                        className="text-text-muted hover:text-rose-500 p-1 rounded hover:bg-rose-500/5 transition-colors cursor-pointer"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Action button */}
          <div className="pt-4 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={selectedCourses.length === 0}
              className="w-full inline-flex items-center justify-center rounded-xl px-6 py-4 text-base font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-2 cursor-pointer focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Next: Tracking Options</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
