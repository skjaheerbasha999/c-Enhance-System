import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { Brain, Calendar, Award, CheckSquare, Clock, ArrowLeft, Check, AlertCircle, ChevronRight } from 'lucide-react';

export default function ExamDashboard({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  // Read exams object directly from authenticated user's MongoDB record
  const exams = user?.exams || null;

  // Convert subjects string into array of items only if exams exists
  const parseSubjects = () => {
    if (!exams?.subjects) return [];
    const subjectsStr = typeof exams.subjects === 'string' ? exams.subjects : Array.isArray(exams.subjects) ? exams.subjects.join(',') : '';
    return subjectsStr
      .split(/[,;\n]/)
      .map(s => s.trim())
      .filter(s => s.length > 0)
      .map((sub, idx) => ({
        id: idx,
        name: sub,
        done: false,
      }));
  };

  const [subjectList, setSubjectList] = useState(parseSubjects());

  const toggleSubject = async (id) => {
    const updated = subjectList.map(s => s.id === id ? { ...s, done: !s.done } : s);
    setSubjectList(updated);

    if (exams) {
      const updatedExams = {
        ...exams,
        subjectProgress: updated,
        updatedAt: new Date().toISOString()
      };
      await updateUserData('exams', updatedExams);
    }
  };

  const completedCount = subjectList.filter(s => s.done).length;
  const currentCompletionPercent = subjectList.length > 0 ? Math.round((completedCount / subjectList.length) * 100) : 0;

  const calculateDaysRemaining = () => {
    if (!exams?.examDate) return 'N/A';
    const examDateObj = new Date(exams.examDate);
    if (isNaN(examDateObj.getTime())) return 'N/A';
    
    const today = new Date();
    const diffTime = examDateObj.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} Days` : 'Starts Today';
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-x-hidden font-sans relative flex flex-col transition-colors duration-200">
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow pt-24 pb-16">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button & Title header */}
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
                  Sub-Cockpit Track
                </span>
                <h1 className="text-3xl font-bold text-text-main font-display tracking-tight mt-1 flex items-center gap-2">
                  <Brain className="w-7 h-7 text-teal-600 dark:text-teal-400" />
                  <span>Examination Dashboard</span>
                </h1>
                <p className="text-xs text-text-muted mt-1">
                  Database records for authenticated user: <span className="font-semibold text-text-main">{user?.fullName || user?.email}</span>
                </p>
              </div>

              {/* Configure button */}
              <button 
                onClick={() => navigate('/examination')}
                className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-text-main bg-card-bg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer self-start sm:self-auto shadow-sm"
              >
                {exams ? 'Update Exam Targets' : 'Configure Exam Targets'}
              </button>
            </div>
          </div>

          {/* Empty state if user has not configured exams in MongoDB */}
          {!exams && (
            <div className="rounded-xl p-8 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm text-center space-y-4 my-8">
              <div className="w-12 h-12 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mx-auto border border-teal-500/20">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-text-main">
                No exam data available yet
              </h2>
              <p className="text-xs text-text-muted max-w-md mx-auto leading-relaxed">
                You have not configured your upcoming semester exams, target CGPA, or syllabus sheets. Set up your exam targets to track progress.
              </p>
              <button
                onClick={() => navigate('/examination')}
                className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-1.5 cursor-pointer shadow-sm"
              >
                <span>Configure Exam Targets</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Stats blocks overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            
            {/* Days Remaining countdown */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Time to Exam</span>
                <span className="text-base font-bold text-text-main leading-tight block">{calculateDaysRemaining()}</span>
              </div>
            </div>

            {/* Target CGPA */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">CGPA Target</span>
                <span className="text-base font-bold text-text-main leading-tight block">
                  {exams?.targetCGPA ? `${exams.targetCGPA} / 10.0` : 'N/A'}
                </span>
              </div>
            </div>

            {/* Target Marks percentage */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Marks Target</span>
                <span className="text-base font-bold text-text-main leading-tight block">
                  {exams?.targetMarks ? `${exams.targetMarks}% Average` : 'N/A'}
                </span>
              </div>
            </div>

            {/* Target Syllabus Completion */}
            <div className="rounded-xl p-5 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <CheckSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider block">Syllabus Progress</span>
                <span className="text-base font-bold text-text-main leading-tight block">
                  {subjectList.length > 0 ? `${currentCompletionPercent}% Finished` : 'N/A'}
                </span>
              </div>
            </div>

          </div>

          {exams && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column: Exam Details & Notes */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                
                <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                    Exam Profile Parameters
                  </h3>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-text-muted font-medium">Academic Year:</span>
                      <span className="font-bold text-text-main">{exams.year || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-text-muted font-medium">Semester:</span>
                      <span className="font-bold text-text-main">{exams.semester || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-text-muted font-medium">Target Completion:</span>
                      <span className="font-bold text-text-main">{exams.completionTarget ? `${exams.completionTarget}%` : 'N/A'}</span>
                    </div>
                  </div>
                </div>

                {/* Optional study notes */}
                {exams.optionalTimetable && (
                  <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-2">
                    <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                      Study Schedule Notes
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed font-mono whitespace-pre-line">
                      {exams.optionalTimetable}
                    </p>
                  </div>
                )}

              </div>

              {/* Right Column: Subject checklist planner */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                
                <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-text-main uppercase tracking-wider">Subject Syllabus Milestones</h3>
                      <p className="text-xs text-text-muted mt-0.5">Check off completed subjects</p>
                    </div>
                    <span className="text-xs bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 px-3 py-1 rounded font-bold">
                      {completedCount} / {subjectList.length} Done
                    </span>
                  </div>

                  {subjectList.length > 0 ? (
                    <div className="space-y-2 pt-1">
                      {subjectList.map((subject) => (
                        <div
                          key={subject.id}
                          onClick={() => toggleSubject(subject.id)}
                          className={`flex items-center justify-between p-3.5 rounded-lg border cursor-pointer select-none transition-colors duration-150 ${
                            subject.done
                              ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60'
                              : 'bg-card-bg border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                              subject.done ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-300 dark:border-slate-600'
                            }`}>
                              {subject.done && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <span className={`text-xs font-semibold ${subject.done ? 'line-through text-text-muted' : 'text-text-main'}`}>
                              {subject.name}
                            </span>
                          </div>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                            subject.done ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                          }`}>
                            {subject.done ? 'Completed' : 'Pending'}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-text-muted italic py-4 text-center">
                      No subjects configured for this exam target.
                    </p>
                  )}
                </div>

              </div>

            </div>
          )}

        </main>
      </div>

    </div>
  );
}
