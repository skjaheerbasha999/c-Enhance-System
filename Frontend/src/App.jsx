import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import EducationLevel from './pages/EducationLevel';
import UGOptions from './pages/UGOptions';
import UGAcademicSetup from './pages/UGAcademicSetup';
import BTechLearningTracks from './pages/BTechLearningTracks';
import CourseSetup from './pages/CourseSetup';
import DSASubcourses from './pages/DSASubcourses';
import DSASubcourseSetup from './pages/DSASubcourseSetup';
import SkillEnhancement from './pages/SkillEnhancement';
import SkillDashboard from './pages/SkillDashboard';
import Examination from './pages/Examination';
import ExamDashboard from './pages/ExamDashboard';
import HealthDashboard from './pages/HealthDashboard';
import HealthSetup from './pages/HealthSetup';
import TimeManagement from './pages/TimeManagement';
import TimeManagementScheduler from './pages/TimeManagementScheduler';
import TimeDashboard from './pages/TimeDashboard';

function App() {
  // Initialize theme state from localStorage or system preferences
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Landing Page */}
          <Route 
            path="/" 
            element={<Home theme={theme} toggleTheme={toggleTheme} />} 
          />

          {/* Authentication Pages */}
          <Route 
            path="/signup" 
            element={<Signup />} 
          />
          <Route 
            path="/login" 
            element={<Login />} 
          />

          {/* Protected Main Student Cockpit Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />

          {/* Protected Education Section Setup Routes */}
          <Route
            path="/education"
            element={
              <ProtectedRoute>
                <EducationLevel theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/education/level"
            element={
              <ProtectedRoute>
                <EducationLevel theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/education/ug-options"
            element={
              <ProtectedRoute>
                <UGOptions theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/education/ug-profile-setup"
            element={
              <ProtectedRoute>
                <UGAcademicSetup theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/education/technology-courses"
            element={
              <ProtectedRoute>
                <BTechLearningTracks theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/education/course-setup/:courseId"
            element={
              <ProtectedRoute>
                <CourseSetup theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/education/dsa-subcourses"
            element={
              <ProtectedRoute>
                <DSASubcourses theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/education/dsa-subcourse-setup/:subcourseId"
            element={
              <ProtectedRoute>
                <DSASubcourseSetup theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />

          {/* Protected Skill Enhancement Routes */}
          <Route
            path="/skill-enhancement"
            element={
              <ProtectedRoute>
                <SkillEnhancement theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/skill-dashboard"
            element={
              <ProtectedRoute>
                <SkillDashboard theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />

          {/* Protected Examination Routes */}
          <Route
            path="/examination"
            element={
              <ProtectedRoute>
                <Examination theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/exam-dashboard"
            element={
              <ProtectedRoute>
                <ExamDashboard theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />

          {/* Protected Health Routes */}
          <Route
            path="/health"
            element={
              <ProtectedRoute>
                <HealthDashboard theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/health/setup"
            element={
              <ProtectedRoute>
                <HealthSetup theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/health-dashboard"
            element={
              <ProtectedRoute>
                <HealthDashboard theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />

          {/* Protected Time Management Routes */}
          <Route
            path="/time-management"
            element={
              <ProtectedRoute>
                <TimeManagement theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/time-dashboard"
            element={
              <ProtectedRoute>
                <TimeDashboard theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/time-management/scheduler"
            element={
              <ProtectedRoute>
                <TimeManagementScheduler theme={theme} toggleTheme={toggleTheme} />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
