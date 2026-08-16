import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { 
  ArrowLeft, 
  ArrowRight, 
  Activity, 
  User, 
  Flame, 
  Droplet, 
  Moon, 
  Heart, 
  Upload, 
  FileText, 
  Check, 
  ShieldAlert,
  AlertCircle 
} from 'lucide-react';

export default function HealthSetup({ theme, toggleTheme }) {
  const { user, updateUserData } = useAuth();
  const navigate = useNavigate();

  // Helper to safely extract existing health sub-objects from user context
  const getInitialHealth = () => {
    const hData = user?.health || {};
    const pData = hData.profile || (hData.age || hData.gender || hData.height ? hData : {});
    const vData = hData.vitals || (hData.heartRate || hData.bloodPressure ? hData : {});
    const rData = hData.report || (hData.reportName ? hData : {});

    return {
      profile: {
        fullName: pData.fullName || user?.fullName || '',
        age: pData.age !== undefined && pData.age !== null ? pData.age : '',
        gender: pData.gender || '',
        height: pData.height !== undefined && pData.height !== null ? pData.height : '',
        weight: pData.weight !== undefined && pData.weight !== null ? pData.weight : '',
        dietType: pData.dietType || pData.foodHabit || 'Vegetarian',
        fitnessGoal: pData.fitnessGoal || pData.healthGoal || 'General Health',
        medicalConditions: pData.medicalConditions || '',
        allergies: pData.allergies || '',
        waterIntake: pData.waterIntake || '2.5',
        sleepHours: pData.sleepHours || '7',
        screenTime: pData.screenTime || '6',
        exerciseTime: pData.exerciseTime || '30',
      },
      vitals: {
        heartRate: vData.heartRate || '',
        bloodPressure: vData.bloodPressure || '',
        oxygenLevel: vData.oxygenLevel || '',
        stepsCount: vData.stepsCount || '',
        caloriesBurned: vData.caloriesBurned || '',
        stressLevel: vData.stressLevel || 'Medium',
      },
      report: {
        reportName: rData.reportName || '',
        reportDate: rData.reportDate || '',
        doctorNotes: rData.doctorNotes || '',
        reportStatus: rData.reportStatus || 'Uploaded',
      }
    };
  };

  const initial = getInitialHealth();
  const [profile, setProfile] = useState(initial.profile);
  const [vitals, setVitals] = useState(initial.vitals);
  const [report, setReport] = useState(initial.report);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveError, setSaveError] = useState('');

  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [fileName, setFileName] = useState('');

  // Sync state whenever user context updates
  useEffect(() => {
    if (user?.health) {
      const hData = user.health;
      const pData = hData.profile || (hData.age || hData.gender || hData.height ? hData : {});
      const vData = hData.vitals || (hData.heartRate || hData.bloodPressure ? hData : {});
      const rData = hData.report || (hData.reportName ? hData : {});

      setProfile(prev => ({
        ...prev,
        fullName: pData.fullName || user?.fullName || prev.fullName,
        age: pData.age !== undefined && pData.age !== null ? pData.age : prev.age,
        gender: pData.gender || prev.gender,
        height: pData.height !== undefined && pData.height !== null ? pData.height : prev.height,
        weight: pData.weight !== undefined && pData.weight !== null ? pData.weight : prev.weight,
        dietType: pData.dietType || prev.dietType,
        fitnessGoal: pData.fitnessGoal || prev.fitnessGoal,
        medicalConditions: pData.medicalConditions || prev.medicalConditions,
        allergies: pData.allergies || prev.allergies,
        waterIntake: pData.waterIntake || prev.waterIntake,
        sleepHours: pData.sleepHours || prev.sleepHours,
        screenTime: pData.screenTime || prev.screenTime,
        exerciseTime: pData.exerciseTime || prev.exerciseTime,
      }));

      setVitals(prev => ({
        ...prev,
        heartRate: vData.heartRate || prev.heartRate,
        bloodPressure: vData.bloodPressure || prev.bloodPressure,
        oxygenLevel: vData.oxygenLevel || prev.oxygenLevel,
        stepsCount: vData.stepsCount || prev.stepsCount,
        caloriesBurned: vData.caloriesBurned || prev.caloriesBurned,
        stressLevel: vData.stressLevel || prev.stressLevel,
      }));

      setReport(prev => ({
        ...prev,
        reportName: rData.reportName || prev.reportName,
        reportDate: rData.reportDate || prev.reportDate,
        doctorNotes: rData.doctorNotes || prev.doctorNotes,
        reportStatus: rData.reportStatus || prev.reportStatus,
      }));
    }
  }, [user]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleVitalsChange = (e) => {
    const { name, value } = e.target;
    setVitals(prev => ({ ...prev, [name]: value }));
  };

  const handleReportChange = (e) => {
    const { name, value } = e.target;
    setReport(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setUploading(true);
    setUploadSuccess(false);

    setTimeout(() => {
      setReport({
        reportName: file.name,
        reportDate: new Date().toISOString().split('T')[0],
        doctorNotes: `Attached medical report file '${file.name}'.`,
        reportStatus: 'Uploaded',
      });
      setUploading(false);
      setUploadSuccess(true);
    }, 800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveError('');
    setIsSubmitting(true);

    try {
      const hMeters = parseFloat(profile.height) / 100;
      const wKg = parseFloat(profile.weight);
      const bmiVal = (hMeters > 0 && wKg > 0) ? (wKg / (hMeters * hMeters)).toFixed(1) : 'N/A';
      
      const profileWithBmi = { ...profile, bmi: bmiVal };

      const completeHealthData = {
        profile: profileWithBmi,
        vitals,
        report: report.reportName ? report : null,
        updatedAt: new Date().toISOString()
      };

      // Also update root fullName if changed
      if (profile.fullName && profile.fullName !== user?.fullName) {
        await updateUserData('fullName', profile.fullName);
      }

      const response = await updateUserData('health', completeHealthData);

      if (response && response.success) {
        navigate('/health-dashboard');
      } else {
        setSaveError('Unable to save health details. Please try again.');
      }
    } catch (err) {
      console.error('Health Save Exception:', err);
      setSaveError('Unable to save health details. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-x-hidden font-sans relative flex flex-col transition-colors duration-200">
      
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow pt-24 pb-16">
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-8 space-y-2">
            <Link 
              to="/dashboard" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Cockpit</span>
            </Link>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-teal-600 dark:text-teal-400 uppercase bg-teal-500/10 border border-teal-500/20 rounded-md inline-block">
                  Health Profile Setup
                </span>
                <h1 className="text-3xl font-bold text-text-main font-display tracking-tight mt-1 flex items-center gap-2">
                  <Activity className="w-7 h-7 text-teal-600 dark:text-teal-400" />
                  <span>Configure Health & Vitals Details</span>
                </h1>
                <p className="text-sm text-text-muted mt-1 max-w-2xl">
                  Fill in your details below. They will be saved to your user database record and displayed on your health dashboard.
                </p>
              </div>
            </div>
          </div>

          {/* Error Banner */}
          {saveError && (
            <div className="mb-6 p-4 rounded-lg bg-rose-500/10 border border-rose-500/20 text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{saveError}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Column: Personal Profile & Target Habits */}
              <div className="lg:col-span-7 flex flex-col gap-8">
                
                {/* 1. Basic Details */}
                <div className="rounded-xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-6">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                    <User className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>1. Basic Health Profile</span>
                  </h3>

                  <div className="space-y-4">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        name="fullName"
                        value={profile.fullName}
                        onChange={handleProfileChange}
                        placeholder="e.g. Rahul"
                        required
                        className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      {/* Age */}
                      <div className="space-y-1">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Age (Yrs)</label>
                        <input
                          type="number"
                          name="age"
                          value={profile.age}
                          onChange={handleProfileChange}
                          placeholder="e.g. 22"
                          required
                          min="1"
                          max="120"
                          className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Gender */}
                      <div className="space-y-1">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Gender</label>
                        <select
                          name="gender"
                          value={profile.gender}
                          onChange={handleProfileChange}
                          required
                          className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-2 text-sm text-text-main focus:border-teal-600 focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="">Select</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      {/* Diet Type */}
                      <div className="space-y-1">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Diet Type</label>
                        <select
                          name="dietType"
                          value={profile.dietType}
                          onChange={handleProfileChange}
                          required
                          className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-2 text-sm text-text-main focus:border-teal-600 focus:outline-none transition-colors cursor-pointer"
                        >
                          <option value="Vegetarian">Vegetarian</option>
                          <option value="Non-Vegetarian">Non-Vegetarian</option>
                          <option value="Vegan">Vegan</option>
                          <option value="Mixed">Mixed</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Height */}
                      <div className="space-y-1">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Height (cm)</label>
                        <input
                          type="number"
                          name="height"
                          value={profile.height}
                          onChange={handleProfileChange}
                          placeholder="e.g. 175"
                          required
                          min="50"
                          max="250"
                          className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Weight */}
                      <div className="space-y-1">
                        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Weight (kg)</label>
                        <input
                          type="number"
                          name="weight"
                          value={profile.weight}
                          onChange={handleProfileChange}
                          placeholder="e.g. 70"
                          required
                          min="10"
                          max="300"
                          className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Fitness Goal */}
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Fitness / Health Goal</label>
                      <select
                        name="fitnessGoal"
                        value={profile.fitnessGoal}
                        onChange={handleProfileChange}
                        className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-text-main focus:border-teal-600 focus:outline-none transition-colors cursor-pointer"
                      >
                        <option value="Cardio Fitness">Cardio Fitness</option>
                        <option value="General Health">General Health & Well-being</option>
                        <option value="Weight Loss">Weight Loss</option>
                        <option value="Weight Gain">Weight Gain</option>
                        <option value="Muscle Gain">Muscle Gain & Strength</option>
                        <option value="Better Sleep">Regulated Sleep Cycles</option>
                      </select>
                    </div>

                    {/* Medical Conditions */}
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Medical Conditions (Optional)</label>
                      <input
                        type="text"
                        name="medicalConditions"
                        value={profile.medicalConditions}
                        onChange={handleProfileChange}
                        placeholder="e.g. Asthma, None"
                        className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-sm text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Habit Targets */}
                <div className="rounded-xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-6">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>2. Daily Target Settings</span>
                  </h3>

                  <div className="space-y-4">
                    {/* Water intake */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-semibold text-text-muted uppercase tracking-wider">
                        <span>Water Intake Target</span>
                        <span className="text-teal-600 dark:text-teal-400 font-bold">{profile.waterIntake} L</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Droplet className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                        <input
                          type="range"
                          name="waterIntake"
                          min="1"
                          max="6"
                          step="0.1"
                          value={profile.waterIntake}
                          onChange={handleProfileChange}
                          className="flex-grow accent-teal-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Sleep Hours */}
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-semibold text-text-muted uppercase tracking-wider">
                        <span>Sleep Target</span>
                        <span className="text-teal-600 dark:text-teal-400 font-bold">{profile.sleepHours} Hours</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Moon className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                        <input
                          type="range"
                          name="sleepHours"
                          min="4"
                          max="12"
                          step="0.5"
                          value={profile.sleepHours}
                          onChange={handleProfileChange}
                          className="flex-grow accent-teal-600 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Vitals entry & Report upload */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                
                {/* 3. Vitals Entry */}
                <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>3. Smartwatch / Current Vitals (Optional)</span>
                  </h3>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Heart Rate (bpm)</label>
                      <input
                        type="number"
                        name="heartRate"
                        value={vitals.heartRate}
                        onChange={handleVitalsChange}
                        placeholder="e.g. 72"
                        className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Blood Pressure (mmHg)</label>
                      <input
                        type="text"
                        name="bloodPressure"
                        value={vitals.bloodPressure}
                        onChange={handleVitalsChange}
                        placeholder="e.g. 120/80"
                        className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Oxygen Level (% SpO2)</label>
                      <input
                        type="number"
                        name="oxygenLevel"
                        value={vitals.oxygenLevel}
                        onChange={handleVitalsChange}
                        placeholder="e.g. 98"
                        className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Daily Steps Logged</label>
                      <input
                        type="number"
                        name="stepsCount"
                        value={vitals.stepsCount}
                        onChange={handleVitalsChange}
                        placeholder="e.g. 8000"
                        className="w-full bg-card-bg border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-text-main focus:border-teal-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Report Upload */}
                <div className="rounded-xl p-6 border border-slate-200 dark:border-slate-800 bg-card-bg shadow-sm space-y-4">
                  <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>4. Attach Health Report</span>
                  </h3>

                  <div className="space-y-3">
                    <div className="border border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-4 text-center cursor-pointer hover:border-teal-600 transition-colors relative">
                      <input type="file" onChange={handleFileUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                      <Upload className="w-5 h-5 text-teal-600 dark:text-teal-400 mx-auto mb-1" />
                      <span className="text-xs font-semibold text-text-main block">
                        {uploading ? "Attaching file..." : (fileName || report.reportName || "Click to upload medical document")}
                      </span>
                    </div>

                    {uploadSuccess && (
                      <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
                        <Check className="w-4 h-4 shrink-0" />
                        <span>File '{fileName}' attached!</span>
                      </div>
                    )}
                  </div>
                </div>

              </div>

            </div>

            {/* Warning banner */}
            <div className="p-3.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-400 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>Note:</strong> S² Enhance provides wellness tracking. It does not replace professional medical advice.
              </span>
            </div>

            {/* Submit button */}
            <div className="flex gap-4 pt-2">
              <Link to="/health-dashboard" className="w-1/3">
                <button
                  type="button"
                  className="w-full rounded-lg px-4 py-3 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-text-muted hover:text-text-main bg-card-bg transition-colors"
                >
                  Cancel
                </button>
              </Link>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-2/3 inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 transition-colors gap-2 cursor-pointer shadow-sm disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Saving to Database...' : 'Save Health Profile to Database'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        </main>
      </div>
    </div>
  );
}
