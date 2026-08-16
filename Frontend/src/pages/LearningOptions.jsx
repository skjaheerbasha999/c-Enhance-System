import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, Code, Layers, Monitor, Server, 
  Brain, BarChart, Cloud, Shield, Smartphone, Terminal, 
  BookOpen, GraduationCap, Upload, AlertCircle, CheckCircle2, 
  Sparkles, Check
} from 'lucide-react';

// Option path details
const paths = [
  {
    id: 'coding',
    title: 'Coding / Competitive Programming',
    description: 'Track coding profiles, solved problems, contests, ratings, and daily problem-solving consistency.',
    tracks: ['LeetCode', 'CodeChef', 'Codeforces', 'HackerRank', 'GeeksforGeeks', 'Solved problems', 'Contest rating', 'Daily streak'],
    icon: Code,
    storageKey: 'codingProfileData'
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description: 'Track frontend, backend, database, APIs, GitHub projects, and deployed full-stack applications.',
    tracks: ['GitHub repositories', 'Live project links', 'Frontend skills', 'Backend skills', 'Database skills', 'API development', 'Deployment links'],
    icon: Layers,
    storageKey: 'fullStackProfileData'
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Track HTML, CSS, JavaScript, React, Tailwind CSS, UI projects, and deployed frontend websites.',
    tracks: ['GitHub projects', 'Live website links', 'UI screenshots', 'React projects', 'Portfolio projects'],
    icon: Monitor,
    storageKey: 'frontendProfileData'
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Track Node.js, Express.js, MongoDB, SQL, REST APIs, authentication, and server-side projects.',
    tracks: ['API projects', 'GitHub repositories', 'Database projects', 'Authentication systems', 'Backend deployment links'],
    icon: Server,
    storageKey: 'backendProfileData'
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    description: 'Track machine learning projects, datasets, notebooks, models, certificates, and AI learning progress.',
    tracks: ['Kaggle profile', 'Google Colab notebooks', 'GitHub ML projects', 'Dataset links', 'Model accuracy', 'Certificates'],
    icon: Brain,
    storageKey: 'aiMlProfileData'
  },
  {
    id: 'datascience',
    title: 'Data Science',
    description: 'Track data analysis, dashboards, visualization projects, Excel, Power BI, Pandas, and NumPy practice.',
    tracks: ['Kaggle profile', 'Power BI dashboards', 'Excel projects', 'Python notebooks', 'GitHub repositories', 'Data visualization projects'],
    icon: BarChart,
    storageKey: 'dataScienceProfileData'
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    description: 'Track AWS, Azure, Google Cloud, Firebase, cloud certificates, deployments, and cloud projects.',
    tracks: ['Cloud certificates', 'Deployed apps', 'AWS projects', 'Firebase projects', 'Cloud profile links'],
    icon: Cloud,
    storageKey: 'cloudProfileData'
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description: 'Track cybersecurity basics, ethical hacking practice, CTF profiles, network security, and web security.',
    tracks: ['TryHackMe profile', 'Hack The Box profile', 'CTF participation', 'Security notes', 'Certificates'],
    icon: Shield,
    storageKey: 'cybersecurityProfileData'
  },
  {
    id: 'appdev',
    title: 'App Development',
    description: 'Track Android, Flutter, React Native, mobile app projects, GitHub repositories, and APK/demo links.',
    tracks: ['App project links', 'GitHub repositories', 'APK links', 'Play Store links', 'UI screenshots'],
    icon: Smartphone,
    storageKey: 'appDevelopmentProfileData'
  },
  {
    id: 'devops',
    title: 'DevOps',
    description: 'Track Git, GitHub, Docker, Linux, CI/CD, deployment, and automation skills.',
    tracks: ['GitHub repositories', 'Docker projects', 'Deployment links', 'CI/CD workflows', 'Linux practice'],
    icon: Terminal,
    storageKey: 'devopsProfileData'
  },
  {
    id: 'corecs',
    title: 'Core CS Subjects',
    description: 'Track academic subjects like DBMS, OS, CN, DSA, COA, TOC, compiler design, and software engineering.',
    tracks: ['Subject progress', 'Notes', 'Unit completion', 'Practice questions', 'Important topics'],
    icon: BookOpen,
    storageKey: 'coreSubjectsProfileData'
  },
  {
    id: 'examprep',
    title: 'Examination Preparation',
    description: 'Track semester subjects, syllabus upload, target marks, study timetable, and previous semester score.',
    tracks: ['Semester subjects', 'Syllabus progress', 'Target marks', 'Study timetable', 'Previous marks', 'Exam preparation graph'],
    icon: GraduationCap,
    isNavigation: true
  }
];

export default function LearningOptions({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState('');
  const [studentBranch, setStudentBranch] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Individual Form States
  const [codingForm, setCodingForm] = useState({
    primaryGoal: 'DSA for Placements',
    leetcodeUrl: '',
    codechefUrl: '',
    codeforcesUrl: '',
    hackerrankUrl: '',
    geeksforgeeksUrl: '',
    solvedProblems: '',
    highestRating: '',
    dailyTarget: '',
    weeklyContestTarget: '',
    proofFileName: ''
  });

  const [fullstackForm, setFullstackForm] = useState({
    frontendSkills: [],
    backendSkills: [],
    databaseSkills: [],
    githubUrl: '',
    linkedinUrl: '',
    projectGithubLinks: '',
    liveProjectLinks: '',
    completedProjectsCount: '',
    currentProjectTitle: '',
    dailyDevTime: '2 hours',
    proofFileName: ''
  });

  const [frontendForm, setFrontendForm] = useState({
    githubUrl: '',
    portfolioUrl: '',
    reactProjectLinks: '',
    liveWebsiteLinks: '',
    skillsSelected: [],
    dailyUiTarget: '',
    proofFileName: ''
  });

  const [backendForm, setBackendForm] = useState({
    githubUrl: '',
    apiProjectLinks: '',
    databaseProjectLinks: '',
    backendDeploymentLinks: '',
    authProjectProof: false,
    skillsSelected: [],
    dailyBackendTarget: '',
    proofFileName: ''
  });

  const [aimlForm, setAimlForm] = useState({
    kaggleUrl: '',
    githubUrl: '',
    colabLinks: '',
    mlProjectLinks: '',
    datasetLinks: '',
    certificates: '',
    mlLevel: 'Beginner',
    dailyTarget: '',
    proofFileName: ''
  });

  const [datascienceForm, setDatascienceForm] = useState({
    kaggleUrl: '',
    githubUrl: '',
    powerBiLinks: '',
    excelLinks: '',
    pythonNotebookLinks: '',
    datasetLinks: '',
    certificates: '',
    proofFileName: ''
  });

  const [cloudForm, setCloudForm] = useState({
    awsCertLink: '',
    azureCertLink: '',
    gcpCertLink: '',
    firebaseProjectLink: '',
    deployedProjectLink: '',
    proofFileName: ''
  });

  const [cybersecurityForm, setCybersecurityForm] = useState({
    tryhackmeUrl: '',
    hacktheboxUrl: '',
    ctfUrl: '',
    securityProjectLinks: '',
    certificates: '',
    proofFileName: ''
  });

  const [appdevForm, setAppdevForm] = useState({
    githubUrl: '',
    appProjectLinks: '',
    apkLink: '',
    playstoreLink: '',
    uiScreenshotsDescription: '',
    proofFileName: ''
  });

  const [devopsForm, setDevopsForm] = useState({
    githubUrl: '',
    dockerProjectLinks: '',
    linuxPracticeProof: '',
    cicdWorkflowLinks: '',
    deploymentLinks: '',
    proofFileName: ''
  });

  const [corecsForm, setCorecsForm] = useState({
    subjects: [],
    currentSemester: 'Semester 1',
    targetDate: '',
    dailyStudyTime: '1 hour',
    notesDescription: '',
    unitTarget: '',
    proofFileName: ''
  });

  // Load branch name from local storage on mount
  useEffect(() => {
    const profile = localStorage.getItem('ugAcademicProfile');
    if (profile) {
      try {
        const parsed = JSON.parse(profile);
        if (parsed.branch) {
          setStudentBranch(parsed.branch);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Check if a path is recommended based on branch selection
  const isPathRecommended = (pathId) => {
    if (!studentBranch) return true; // Default recommend all if branch is not configured yet
    const normalizedBranch = studentBranch.toLowerCase();
    
    // CS/IT related branches
    const isCsOrIt = normalizedBranch.includes('computer') || 
                      normalizedBranch.includes('information') || 
                      normalizedBranch.includes('artificial') || 
                      normalizedBranch.includes('data science') || 
                      normalizedBranch.includes('bca') || 
                      normalizedBranch.includes('software');

    if (isCsOrIt) {
      return true; // All 12 paths recommended
    }

    // ECE / EEE related
    if (normalizedBranch.includes('electronics') || normalizedBranch.includes('electrical')) {
      return ['coding', 'cloud', 'cybersecurity', 'appdev', 'corecs', 'examprep'].includes(pathId);
    }

    // Mechanical / Civil / Other
    return ['coding', 'examprep', 'corecs', 'datascience'].includes(pathId);
  };

  // Mock proof file upload handler
  const handleMockUpload = (formType, fieldName = 'proofFileName') => {
    const files = ['profile_screenshot.png', 'contest_rating_cert.pdf', 'github_commit_log.png', 'project_dashboard_proof.png', 'course_certificate.pdf'];
    const randomFile = files[Math.floor(Math.random() * files.length)];
    
    const setterMap = {
      coding: setCodingForm,
      fullstack: setFullstackForm,
      frontend: setFrontendForm,
      backend: setBackendForm,
      aiml: setAimlForm,
      datascience: setDatascienceForm,
      cloud: setCloudForm,
      cybersecurity: setCybersecurityForm,
      appdev: setAppdevForm,
      devops: setDevopsForm,
      corecs: setCorecsForm
    };

    if (setterMap[formType]) {
      setterMap[formType](prev => ({ ...prev, [fieldName]: randomFile }));
      setErrorMessage('');
    }
  };

  // Common submission & validation validator
  const handleSavePathData = (e, pathId) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    let isValid = false;
    let dataToSave = {};
    let storageKey = '';

    const path = paths.find(p => p.id === pathId);
    if (!path) return;
    storageKey = path.storageKey;

    switch (pathId) {
      case 'coding':
        // Must provide at least one link or upload a proof file
        if (
          codingForm.leetcodeUrl.trim() || 
          codingForm.codechefUrl.trim() || 
          codingForm.codeforcesUrl.trim() || 
          codingForm.hackerrankUrl.trim() || 
          codingForm.geeksforgeeksUrl.trim() || 
          codingForm.proofFileName
        ) {
          isValid = true;
          dataToSave = codingForm;
        }
        break;

      case 'fullstack':
        if (
          fullstackForm.githubUrl.trim() || 
          fullstackForm.linkedinUrl.trim() || 
          fullstackForm.projectGithubLinks.trim() || 
          fullstackForm.liveProjectLinks.trim() || 
          fullstackForm.proofFileName
        ) {
          isValid = true;
          dataToSave = fullstackForm;
        }
        break;

      case 'frontend':
        if (
          frontendForm.githubUrl.trim() || 
          frontendForm.portfolioUrl.trim() || 
          frontendForm.reactProjectLinks.trim() || 
          frontendForm.liveWebsiteLinks.trim() || 
          frontendForm.proofFileName
        ) {
          isValid = true;
          dataToSave = frontendForm;
        }
        break;

      case 'backend':
        if (
          backendForm.githubUrl.trim() || 
          backendForm.apiProjectLinks.trim() || 
          backendForm.databaseProjectLinks.trim() || 
          backendForm.backendDeploymentLinks.trim() || 
          backendForm.proofFileName
        ) {
          isValid = true;
          dataToSave = backendForm;
        }
        break;

      case 'aiml':
        if (
          aimlForm.kaggleUrl.trim() || 
          aimlForm.githubUrl.trim() || 
          aimlForm.colabLinks.trim() || 
          aimlForm.mlProjectLinks.trim() || 
          aimlForm.datasetLinks.trim() || 
          aimlForm.proofFileName
        ) {
          isValid = true;
          dataToSave = aimlForm;
        }
        break;

      case 'datascience':
        if (
          datascienceForm.kaggleUrl.trim() || 
          datascienceForm.githubUrl.trim() || 
          datascienceForm.powerBiLinks.trim() || 
          datascienceForm.excelLinks.trim() || 
          datascienceForm.pythonNotebookLinks.trim() || 
          datascienceForm.proofFileName
        ) {
          isValid = true;
          dataToSave = datascienceForm;
        }
        break;

      case 'cloud':
        if (
          cloudForm.awsCertLink.trim() || 
          cloudForm.azureCertLink.trim() || 
          cloudForm.gcpCertLink.trim() || 
          cloudForm.firebaseProjectLink.trim() || 
          cloudForm.deployedProjectLink.trim() || 
          cloudForm.proofFileName
        ) {
          isValid = true;
          dataToSave = cloudForm;
        }
        break;

      case 'cybersecurity':
        if (
          cybersecurityForm.tryhackmeUrl.trim() || 
          cybersecurityForm.hacktheboxUrl.trim() || 
          cybersecurityForm.ctfUrl.trim() || 
          cybersecurityForm.securityProjectLinks.trim() || 
          cybersecurityForm.proofFileName
        ) {
          isValid = true;
          dataToSave = cybersecurityForm;
        }
        break;

      case 'appdev':
        if (
          appdevForm.githubUrl.trim() || 
          appdevForm.appProjectLinks.trim() || 
          appdevForm.apkLink.trim() || 
          appdevForm.playstoreLink.trim() || 
          appdevForm.proofFileName
        ) {
          isValid = true;
          dataToSave = appdevForm;
        }
        break;

      case 'devops':
        if (
          devopsForm.githubUrl.trim() || 
          devopsForm.dockerProjectLinks.trim() || 
          devopsForm.linuxPracticeProof.trim() || 
          devopsForm.cicdWorkflowLinks.trim() || 
          devopsForm.deploymentLinks.trim() || 
          devopsForm.proofFileName
        ) {
          isValid = true;
          dataToSave = devopsForm;
        }
        break;

      case 'corecs':
        if (
          corecsForm.subjects.length > 0 || 
          corecsForm.notesDescription.trim() || 
          corecsForm.proofFileName
        ) {
          isValid = true;
          dataToSave = corecsForm;
        }
        break;

      default:
        break;
    }

    if (!isValid) {
      setErrorMessage("Please add at least one profile, project link, certificate, or proof to continue.");
      // Scroll to error
      window.scrollTo({ top: document.getElementById('form-error-anchor')?.offsetTop - 120, behavior: 'smooth' });
      return;
    }

    // Save selected path and details to localStorage
    localStorage.setItem(storageKey, JSON.stringify(dataToSave));
    localStorage.setItem('selectedLearningPath', pathId);
    
    // Maintain a list of all configured paths
    const activePaths = JSON.parse(localStorage.getItem('configuredPaths') || '[]');
    if (!activePaths.includes(pathId)) {
      activePaths.push(pathId);
      localStorage.setItem('configuredPaths', JSON.stringify(activePaths));
    }

    setSuccessMessage(`Success! Configured your path: "${path.title}". Your progress details are saved.`);
    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);
  };

  // Toggle skills selected array
  const toggleSkillSelection = (formType, skillName) => {
    if (formType === 'fullstack') {
      const isFrontend = ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'].includes(skillName);
      const isBackend = ['Node.js', 'Express.js', 'Django', 'Spring Boot'].includes(skillName);
      const isDb = ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'].includes(skillName);

      if (isFrontend) {
        setFullstackForm(prev => ({
          ...prev,
          frontendSkills: prev.frontendSkills.includes(skillName) 
            ? prev.frontendSkills.filter(s => s !== skillName) 
            : [...prev.frontendSkills, skillName]
        }));
      } else if (isBackend) {
        setFullstackForm(prev => ({
          ...prev,
          backendSkills: prev.backendSkills.includes(skillName) 
            ? prev.backendSkills.filter(s => s !== skillName) 
            : [...prev.backendSkills, skillName]
        }));
      } else if (isDb) {
        setFullstackForm(prev => ({
          ...prev,
          databaseSkills: prev.databaseSkills.includes(skillName) 
            ? prev.databaseSkills.filter(s => s !== skillName) 
            : [...prev.databaseSkills, skillName]
        }));
      }
    } else if (formType === 'frontend') {
      setFrontendForm(prev => ({
        ...prev,
        skillsSelected: prev.skillsSelected.includes(skillName) 
          ? prev.skillsSelected.filter(s => s !== skillName) 
          : [...prev.skillsSelected, skillName]
      }));
    } else if (formType === 'backend') {
      setBackendForm(prev => ({
        ...prev,
        skillsSelected: prev.skillsSelected.includes(skillName) 
          ? prev.skillsSelected.filter(s => s !== skillName) 
          : [...prev.skillsSelected, skillName]
      }));
    }
  };

  // Toggle subjects in Core CS Subjects Form
  const toggleSubjectSelection = (subjectName) => {
    setCorecsForm(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subjectName)
        ? prev.subjects.filter(s => s !== subjectName)
        : [...prev.subjects, subjectName]
    }));
  };

  const handleCardClick = (path) => {
    if (path.isNavigation) {
      navigate('/examination');
    } else {
      setSelectedPath(path.id);
      setErrorMessage('');
      setSuccessMessage('');
      // Delay scrolling slightly to let the animation start
      setTimeout(() => {
        const element = document.getElementById('details-form-panel');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-main-bg text-text-main font-sans relative flex flex-col transition-colors duration-300">
      
      {/* Background blurs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full filter blur-[120px]" />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Top Navigation & Title */}
          <div className="space-y-4">
            <Link 
              to="/education/setup" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors group mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back to Academic Form</span>
            </Link>

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
              <div className="space-y-2 max-w-3xl">
                <span className="px-2.5 py-0.5 text-[10px] font-black tracking-widest text-cyan-600 dark:text-cyan-400 uppercase bg-cyan-500/10 border border-cyan-500/20 rounded-full inline-block">
                  S² ENHANCE SYSTEM
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-text-main font-display tracking-tight">
                  Choose Your Learning Path
                </h1>
                <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                  Select what you want to improve. S² Enhance will collect your profiles, projects, proofs, and goals based on your selected path.
                </p>
              </div>

              {studentBranch && (
                <div className="glass px-4 py-2.5 rounded-2xl border border-cyan-500/10 text-xs font-semibold bg-card-bg">
                  <span className="text-text-muted">Branch: </span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-bold">{studentBranch}</span>
                </div>
              )}
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paths.map((path) => {
              const IconComp = path.icon;
              const isSelected = selectedPath === path.id;
              const recommended = isPathRecommended(path.id);

              return (
                <div
                  key={path.id}
                  onClick={() => handleCardClick(path)}
                  className={`glass rounded-3xl p-6 border bg-card-bg shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
                    isSelected 
                      ? 'border-cyan-400 glow-cyan ring-1 ring-cyan-400/50' 
                      : 'border-slate-200/60 dark:border-cyan-400/10 hover:border-cyan-400/30'
                  }`}
                >
                  {/* Subtle hover gradient glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 duration-300 ${
                        isSelected 
                          ? 'bg-cyan-500 text-slate-950 font-bold' 
                          : 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400'
                      }`}>
                        <IconComp className="w-6 h-6" />
                      </div>
                      
                      {recommended && (
                        <span className="px-2 py-0.5 text-[9px] font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/20 rounded-full">
                          Recommended
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-text-main tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {path.title}
                      </h3>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {path.description}
                      </p>
                    </div>

                    {/* Tracked elements bullet summary */}
                    <div className="pt-2">
                      <span className="text-[9px] font-black uppercase text-text-muted tracking-widest block mb-1.5">Track Details</span>
                      <div className="flex flex-wrap gap-1">
                        {path.tracks.slice(0, 4).map((t, idx) => (
                          <span key={idx} className="text-[9px] bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/5 px-2 py-0.5 rounded-md text-text-muted font-medium">
                            {t}
                          </span>
                        ))}
                        {path.tracks.length > 4 && (
                          <span className="text-[9px] bg-cyan-500/5 px-2 py-0.5 rounded-md text-cyan-600 dark:text-cyan-400 font-bold">
                            +{path.tracks.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between text-xs font-bold relative z-10 pt-2 border-t border-slate-100 dark:border-white/5">
                    <span className="text-text-muted">
                      {path.isNavigation ? 'Custom Sub-Cockpit' : 'Configure Path Details'}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(path);
                      }}
                      className={`px-4 py-1.5 rounded-xl border font-bold transition-all duration-300 flex items-center gap-1 cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-500 border-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 hover:scale-105'
                          : 'border-cyan-400/20 dark:border-white/10 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10'
                      }`}
                    >
                      <span>Open</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Form Anchor */}
          <div id="form-error-anchor" className="pt-2" />

          {/* Expandable Form section */}
          <AnimatePresence mode="wait">
            {selectedPath && (
              <motion.div
                key={selectedPath}
                id="details-form-panel"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="glass rounded-3xl p-6 md:p-8 border border-cyan-400/30 bg-card-bg shadow-2xl relative overflow-hidden"
              >
                
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-cyan-400 to-teal-400" />
                
                {/* Form Title & Close */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-200 dark:border-white/5 mb-6">
                  <div>
                    <span className="text-[10px] font-black uppercase text-cyan-600 dark:text-cyan-400 tracking-widest block">Active Setup Panel</span>
                    <h2 className="text-2xl font-black text-text-main flex items-center gap-2">
                      {paths.find(p => p.id === selectedPath)?.title} Setup
                    </h2>
                  </div>
                  <button 
                    onClick={() => { setSelectedPath(''); setErrorMessage(''); setSuccessMessage(''); }}
                    className="px-3 py-1.5 text-xs border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl font-semibold text-text-muted hover:text-text-main transition-colors cursor-pointer"
                  >
                    Close Form
                  </button>
                </div>

                {/* Form Status Messages */}
                {errorMessage && (
                  <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-455 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-3 animate-shake">
                    <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {successMessage && (
                  <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-2xl text-xs sm:text-sm font-semibold flex items-center gap-3 animate-pulse">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                    <span>{successMessage}</span>
                  </div>
                )}

                {/* Dynamic Form Renderers */}
                <form onSubmit={(e) => handleSavePathData(e, selectedPath)} className="space-y-6">
                  
                  {/* --- 1. CP/Coding Profile Form --- */}
                  {selectedPath === 'coding' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Primary Coding Goal</label>
                          <select 
                            value={codingForm.primaryGoal} 
                            onChange={(e) => setCodingForm({...codingForm, primaryGoal: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main cursor-pointer"
                          >
                            <option value="Competitive Programming">Competitive Programming</option>
                            <option value="DSA for Placements">DSA for Placements</option>
                            <option value="Interview Preparation">Interview Preparation</option>
                            <option value="Problem Solving Practice">Problem Solving Practice</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">LeetCode Profile URL</label>
                          <input 
                            type="url" 
                            placeholder="https://leetcode.com/username"
                            value={codingForm.leetcodeUrl} 
                            onChange={(e) => setCodingForm({...codingForm, leetcodeUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">CodeChef Profile URL</label>
                          <input 
                            type="url" 
                            placeholder="https://www.codechef.com/users/username"
                            value={codingForm.codechefUrl} 
                            onChange={(e) => setCodingForm({...codingForm, codechefUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Codeforces Profile URL</label>
                          <input 
                            type="url" 
                            placeholder="https://codeforces.com/profile/username"
                            value={codingForm.codeforcesUrl} 
                            onChange={(e) => setCodingForm({...codingForm, codeforcesUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">HackerRank Profile URL</label>
                          <input 
                            type="url" 
                            placeholder="https://www.hackerrank.com/username"
                            value={codingForm.hackerrankUrl} 
                            onChange={(e) => setCodingForm({...codingForm, hackerrankUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GeeksforGeeks Profile URL</label>
                          <input 
                            type="url" 
                            placeholder="https://auth.geeksforgeeks.org/user/username"
                            value={codingForm.geeksforgeeksUrl} 
                            onChange={(e) => setCodingForm({...codingForm, geeksforgeeksUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current Total Solved Problems</label>
                          <input 
                            type="number" 
                            placeholder="e.g. 240"
                            value={codingForm.solvedProblems} 
                            onChange={(e) => setCodingForm({...codingForm, solvedProblems: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current Highest Rating</label>
                          <input 
                            type="number" 
                            placeholder="e.g. 1650"
                            value={codingForm.highestRating} 
                            onChange={(e) => setCodingForm({...codingForm, highestRating: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily Problem Target</label>
                          <input 
                            type="number" 
                            placeholder="e.g. 3"
                            value={codingForm.dailyTarget} 
                            onChange={(e) => setCodingForm({...codingForm, dailyTarget: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Weekly Contest Target</label>
                          <input 
                            type="number" 
                            placeholder="e.g. 2"
                            value={codingForm.weeklyContestTarget} 
                            onChange={(e) => setCodingForm({...codingForm, weeklyContestTarget: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 2. Full Stack Profile Form --- */}
                  {selectedPath === 'fullstack' && (
                    <div className="space-y-4">
                      {/* Skill Subsets */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider">Frontend Skills Selection</h4>
                        <div className="flex flex-wrap gap-2">
                          {['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'].map(skill => (
                            <button
                              type="button" key={skill}
                              onClick={() => toggleSkillSelection('fullstack', skill)}
                              className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                                fullstackForm.frontendSkills.includes(skill)
                                  ? 'bg-cyan-500/15 border-cyan-400 text-cyan-600 dark:text-cyan-400'
                                  : 'border-slate-200 dark:border-white/5 bg-slate-100/30 dark:bg-white/[0.01] text-text-muted'
                              }`}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider">Backend Skills Selection</h4>
                        <div className="flex flex-wrap gap-2">
                          {['Node.js', 'Express.js', 'Django', 'Spring Boot'].map(skill => (
                            <button
                              type="button" key={skill}
                              onClick={() => toggleSkillSelection('fullstack', skill)}
                              className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                                fullstackForm.backendSkills.includes(skill)
                                  ? 'bg-cyan-500/15 border-cyan-400 text-cyan-600 dark:text-cyan-400'
                                  : 'border-slate-200 dark:border-white/5 bg-slate-100/30 dark:bg-white/[0.01] text-text-muted'
                              }`}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider">Database Skills Selection</h4>
                        <div className="flex flex-wrap gap-2">
                          {['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase'].map(skill => (
                            <button
                              type="button" key={skill}
                              onClick={() => toggleSkillSelection('fullstack', skill)}
                              className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                                fullstackForm.databaseSkills.includes(skill)
                                  ? 'bg-cyan-500/15 border-cyan-400 text-cyan-600 dark:text-cyan-400'
                                  : 'border-slate-200 dark:border-white/5 bg-slate-100/30 dark:bg-white/[0.01] text-text-muted'
                              }`}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Profile Inputs */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
                          <input 
                            type="url" placeholder="https://github.com/username"
                            value={fullstackForm.githubUrl} 
                            onChange={(e) => setFullstackForm({...fullstackForm, githubUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">LinkedIn Profile URL</label>
                          <input 
                            type="url" placeholder="https://linkedin.com/in/username"
                            value={fullstackForm.linkedinUrl} 
                            onChange={(e) => setFullstackForm({...fullstackForm, linkedinUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Project GitHub Repository Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. github.com/username/project1, github.com/username/project2"
                            value={fullstackForm.projectGithubLinks} 
                            onChange={(e) => setFullstackForm({...fullstackForm, projectGithubLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Live Project Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. myproject.vercel.app, liveapp.netlify.app"
                            value={fullstackForm.liveProjectLinks} 
                            onChange={(e) => setFullstackForm({...fullstackForm, liveProjectLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Completed Projects Count</label>
                          <input 
                            type="number" placeholder="e.g. 4"
                            value={fullstackForm.completedProjectsCount} 
                            onChange={(e) => setFullstackForm({...fullstackForm, completedProjectsCount: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current Working Project Title</label>
                          <input 
                            type="text" placeholder="e.g. E-Commerce Platform"
                            value={fullstackForm.currentProjectTitle} 
                            onChange={(e) => setFullstackForm({...fullstackForm, currentProjectTitle: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5 md:col-span-2">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily Development Commitment</label>
                          <select 
                            value={fullstackForm.dailyDevTime} 
                            onChange={(e) => setFullstackForm({...fullstackForm, dailyDevTime: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main cursor-pointer"
                          >
                            <option value="1 hour">1 hour</option>
                            <option value="2 hours">2 hours</option>
                            <option value="3+ hours">3+ hours</option>
                            <option value="None">None</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 3. Frontend Profile Form --- */}
                  {selectedPath === 'frontend' && (
                    <div className="space-y-4">
                      {/* Custom checkboxes for frontend skills */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Skills Selected</label>
                        <div className="flex flex-wrap gap-2">
                          {['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS', 'Next.js', 'Vue.js', 'TypeScript'].map(skill => (
                            <button
                              type="button" key={skill}
                              onClick={() => toggleSkillSelection('frontend', skill)}
                              className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                                frontendForm.skillsSelected.includes(skill)
                                  ? 'bg-cyan-500/15 border-cyan-400 text-cyan-600 dark:text-cyan-400'
                                  : 'border-slate-200 dark:border-white/5 bg-slate-100/30 dark:bg-white/[0.01] text-text-muted'
                              }`}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
                          <input 
                            type="url" placeholder="https://github.com/username"
                            value={frontendForm.githubUrl} 
                            onChange={(e) => setFrontendForm({...frontendForm, githubUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Portfolio URL</label>
                          <input 
                            type="url" placeholder="https://portfolio.me"
                            value={frontendForm.portfolioUrl} 
                            onChange={(e) => setFrontendForm({...frontendForm, portfolioUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">React Project Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. github.com/username/react-app"
                            value={frontendForm.reactProjectLinks} 
                            onChange={(e) => setFrontendForm({...frontendForm, reactProjectLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Live Website Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. app.vercel.app, site.netlify.app"
                            value={frontendForm.liveWebsiteLinks} 
                            onChange={(e) => setFrontendForm({...frontendForm, liveWebsiteLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5 md:col-span-2">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily UI Practice Target</label>
                          <input 
                            type="text" placeholder="e.g. 1 component / layout design"
                            value={frontendForm.dailyUiTarget} 
                            onChange={(e) => setFrontendForm({...frontendForm, dailyUiTarget: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 4. Backend Profile Form --- */}
                  {selectedPath === 'backend' && (
                    <div className="space-y-4">
                      {/* Backend Skills selection */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Skills Selected</label>
                        <div className="flex flex-wrap gap-2">
                          {['Node.js', 'Express.js', 'MongoDB', 'SQL', 'APIs', 'JWT / Auth', 'PostgreSQL', 'Docker', 'Django'].map(skill => (
                            <button
                              type="button" key={skill}
                              onClick={() => toggleSkillSelection('backend', skill)}
                              className={`px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                                backendForm.skillsSelected.includes(skill)
                                  ? 'bg-cyan-500/15 border-cyan-400 text-cyan-600 dark:text-cyan-400'
                                  : 'border-slate-200 dark:border-white/5 bg-slate-100/30 dark:bg-white/[0.01] text-text-muted'
                              }`}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
                          <input 
                            type="url" placeholder="https://github.com/username"
                            value={backendForm.githubUrl} 
                            onChange={(e) => setBackendForm({...backendForm, githubUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">API Project Links</label>
                          <input 
                            type="text" placeholder="e.g. github.com/username/api-routes"
                            value={backendForm.apiProjectLinks} 
                            onChange={(e) => setBackendForm({...backendForm, apiProjectLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Database Project Links</label>
                          <input 
                            type="text" placeholder="e.g. github.com/username/db-app"
                            value={backendForm.databaseProjectLinks} 
                            onChange={(e) => setBackendForm({...backendForm, databaseProjectLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Backend Deployment Links</label>
                          <input 
                            type="url" placeholder="e.g. my-server.render.com"
                            value={backendForm.backendDeploymentLinks} 
                            onChange={(e) => setBackendForm({...backendForm, backendDeploymentLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily Backend Practice Target</label>
                          <input 
                            type="text" placeholder="e.g. 2 endpoints / db optimizations"
                            value={backendForm.dailyBackendTarget} 
                            onChange={(e) => setBackendForm({...backendForm, dailyBackendTarget: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        {/* Authentication checkbox */}
                        <div className="flex items-center gap-3 bg-slate-100/40 dark:bg-white/[0.01] border border-slate-200 dark:border-white/10 p-4 rounded-xl self-end">
                          <input 
                            type="checkbox" id="auth-proj"
                            checked={backendForm.authProjectProof} 
                            onChange={(e) => setBackendForm({...backendForm, authProjectProof: e.target.checked})}
                            className="w-4 h-4 rounded text-cyan-600 bg-slate-100 border-slate-350 focus:ring-cyan-500 focus:ring-2 cursor-pointer"
                          />
                          <label htmlFor="auth-proj" className="text-xs font-bold text-text-main cursor-pointer select-none">
                            Includes Auth System (JWT, OAuth, or Sessions)
                          </label>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 5. AI / ML Profile Form --- */}
                  {selectedPath === 'aiml' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Kaggle Profile URL</label>
                          <input 
                            type="url" placeholder="https://kaggle.com/username"
                            value={aimlForm.kaggleUrl} 
                            onChange={(e) => setAimlForm({...aimlForm, kaggleUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
                          <input 
                            type="url" placeholder="https://github.com/username"
                            value={aimlForm.githubUrl} 
                            onChange={(e) => setAimlForm({...aimlForm, githubUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Google Colab Notebook Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. colab.research.google.com/drive/..."
                            value={aimlForm.colabLinks} 
                            onChange={(e) => setAimlForm({...aimlForm, colabLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">ML Project Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. github.com/username/image-classifier"
                            value={aimlForm.mlProjectLinks} 
                            onChange={(e) => setAimlForm({...aimlForm, mlProjectLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Dataset Links</label>
                          <input 
                            type="text" placeholder="e.g. kaggle.com/datasets/dataset-name"
                            value={aimlForm.datasetLinks} 
                            onChange={(e) => setAimlForm({...aimlForm, datasetLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Certificates (URLs/Names)</label>
                          <input 
                            type="text" placeholder="e.g. Coursera Deep Learning Specialization"
                            value={aimlForm.certificates} 
                            onChange={(e) => setAimlForm({...aimlForm, certificates: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current ML Knowledge Level</label>
                          <select 
                            value={aimlForm.mlLevel} 
                            onChange={(e) => setAimlForm({...aimlForm, mlLevel: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main cursor-pointer"
                          >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily Learning Target</label>
                          <input 
                            type="text" placeholder="e.g. 1 research paper / model training review"
                            value={aimlForm.dailyTarget} 
                            onChange={(e) => setAimlForm({...aimlForm, dailyTarget: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 6. Data Science Profile Form --- */}
                  {selectedPath === 'datascience' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Kaggle Profile URL</label>
                          <input 
                            type="url" placeholder="https://kaggle.com/username"
                            value={datascienceForm.kaggleUrl} 
                            onChange={(e) => setDatascienceForm({...datascienceForm, kaggleUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
                          <input 
                            type="url" placeholder="https://github.com/username"
                            value={datascienceForm.githubUrl} 
                            onChange={(e) => setDatascienceForm({...datascienceForm, githubUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Power BI Dashboard Links</label>
                          <input 
                            type="url" placeholder="https://app.powerbi.com/groups/..."
                            value={datascienceForm.powerBiLinks} 
                            onChange={(e) => setDatascienceForm({...datascienceForm, powerBiLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Excel Project Links</label>
                          <input 
                            type="text" placeholder="e.g. OneDrive spreadsheet links"
                            value={datascienceForm.excelLinks} 
                            onChange={(e) => setDatascienceForm({...datascienceForm, excelLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Python Notebook Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. github.com/username/pandas-analysis.ipynb"
                            value={datascienceForm.pythonNotebookLinks} 
                            onChange={(e) => setDatascienceForm({...datascienceForm, pythonNotebookLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Dataset Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. links to datasets processed"
                            value={datascienceForm.datasetLinks} 
                            onChange={(e) => setDatascienceForm({...datascienceForm, datasetLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5 md:col-span-2">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Data Science Certificates</label>
                          <input 
                            type="text" placeholder="e.g. IBM Data Science Professional Certificate"
                            value={datascienceForm.certificates} 
                            onChange={(e) => setDatascienceForm({...datascienceForm, certificates: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 7. Cloud Computing Profile Form --- */}
                  {selectedPath === 'cloud' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">AWS Certificate Link</label>
                          <input 
                            type="url" placeholder="AWS Practitioner / SDE Cert link"
                            value={cloudForm.awsCertLink} 
                            onChange={(e) => setCloudForm({...cloudForm, awsCertLink: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Azure Certificate Link</label>
                          <input 
                            type="url" placeholder="Azure Fundamentals / Admin Cert link"
                            value={cloudForm.azureCertLink} 
                            onChange={(e) => setCloudForm({...cloudForm, azureCertLink: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Google Cloud Profile/Certificate Link</label>
                          <input 
                            type="url" placeholder="GCP Qwiklabs / Cloud Engineer Link"
                            value={cloudForm.gcpCertLink} 
                            onChange={(e) => setCloudForm({...cloudForm, gcpCertLink: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Firebase Project Link</label>
                          <input 
                            type="url" placeholder="e.g. my-app-firebase.web.app"
                            value={cloudForm.firebaseProjectLink} 
                            onChange={(e) => setCloudForm({...cloudForm, firebaseProjectLink: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5 md:col-span-2">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Cloud Deployed Project Link</label>
                          <input 
                            type="url" placeholder="e.g. deployed-node-app.amazonaws.com"
                            value={cloudForm.deployedProjectLink} 
                            onChange={(e) => setCloudForm({...cloudForm, deployedProjectLink: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 8. Cybersecurity Profile Form --- */}
                  {selectedPath === 'cybersecurity' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">TryHackMe Profile URL</label>
                          <input 
                            type="url" placeholder="https://tryhackme.com/p/username"
                            value={cybersecurityForm.tryhackmeUrl} 
                            onChange={(e) => setCybersecurityForm({...cybersecurityForm, tryhackmeUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Hack The Box Profile URL</label>
                          <input 
                            type="url" placeholder="https://app.hackthebox.com/users/..."
                            value={cybersecurityForm.hacktheboxUrl} 
                            onChange={(e) => setCybersecurityForm({...cybersecurityForm, hacktheboxUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">CTF Profile URL</label>
                          <input 
                            type="url" placeholder="e.g. ctftime.org/team/..."
                            value={cybersecurityForm.ctfUrl} 
                            onChange={(e) => setCybersecurityForm({...cybersecurityForm, ctfUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Security Project Links</label>
                          <textarea 
                            rows="2" placeholder="e.g. GitHub repos for scanners, security tools"
                            value={cybersecurityForm.securityProjectLinks} 
                            onChange={(e) => setCybersecurityForm({...cybersecurityForm, securityProjectLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>

                        <div className="space-y-1.5 md:col-span-2">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Cybersecurity Certificates</label>
                          <input 
                            type="text" placeholder="e.g. CompTIA Security+, CEH, EJPT"
                            value={cybersecurityForm.certificates} 
                            onChange={(e) => setCybersecurityForm({...cybersecurityForm, certificates: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 9. App Development Profile Form --- */}
                  {selectedPath === 'appdev' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
                          <input 
                            type="url" placeholder="https://github.com/username"
                            value={appdevForm.githubUrl} 
                            onChange={(e) => setAppdevForm({...appdevForm, githubUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">App Project Links</label>
                          <input 
                            type="text" placeholder="e.g. github.com/username/flutter-app"
                            value={appdevForm.appProjectLinks} 
                            onChange={(e) => setAppdevForm({...appdevForm, appProjectLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">APK/Demo Links</label>
                          <input 
                            type="url" placeholder="e.g. Google Drive/Expo link to demo app"
                            value={appdevForm.apkLink} 
                            onChange={(e) => setAppdevForm({...appdevForm, apkLink: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Play Store Link</label>
                          <input 
                            type="url" placeholder="https://play.google.com/store/apps/details?id=..."
                            value={appdevForm.playstoreLink} 
                            onChange={(e) => setAppdevForm({...appdevForm, playstoreLink: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5 md:col-span-2">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">UI Screenshots & App Description</label>
                          <textarea 
                            rows="3" placeholder="Describe the screens built or summarize UI layouts designed."
                            value={appdevForm.uiScreenshotsDescription} 
                            onChange={(e) => setAppdevForm({...appdevForm, uiScreenshotsDescription: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 10. DevOps Profile Form --- */}
                  {selectedPath === 'devops' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
                          <input 
                            type="url" placeholder="https://github.com/username"
                            value={devopsForm.githubUrl} 
                            onChange={(e) => setDevopsForm({...devopsForm, githubUrl: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Docker Project Links</label>
                          <input 
                            type="text" placeholder="e.g. Dockerhub repositories or Dockerfiles links"
                            value={devopsForm.dockerProjectLinks} 
                            onChange={(e) => setDevopsForm({...devopsForm, dockerProjectLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Linux Practice Proof / Notes Link</label>
                          <input 
                            type="text" placeholder="e.g. bash commands practices repo link"
                            value={devopsForm.linuxPracticeProof} 
                            onChange={(e) => setDevopsForm({...devopsForm, linuxPracticeProof: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">CI/CD Workflow Links</label>
                          <input 
                            type="text" placeholder="e.g. github.com/username/project/actions"
                            value={devopsForm.cicdWorkflowLinks} 
                            onChange={(e) => setDevopsForm({...devopsForm, cicdWorkflowLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5 md:col-span-2">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">DevOps Deployment Links</label>
                          <input 
                            type="url" placeholder="e.g. Vercel deployment, GCP Instance IP"
                            value={devopsForm.deploymentLinks} 
                            onChange={(e) => setDevopsForm({...devopsForm, deploymentLinks: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* --- 11. Core CS Subjects Form --- */}
                  {selectedPath === 'corecs' && (
                    <div className="space-y-4">
                      {/* Select subjects checkboxes */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Select Subjects to Track</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {[
                            'Data Structures', 'DBMS', 'Operating Systems', 
                            'Computer Networks', 'OOP', 'Software Engineering', 
                            'Computer Organization', 'Theory of Computation', 'Compiler Design'
                          ].map(subject => {
                            const isSelected = corecsForm.subjects.includes(subject);
                            return (
                              <button
                                type="button" key={subject}
                                onClick={() => toggleSubjectSelection(subject)}
                                className={`px-3 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors flex items-center justify-between text-left ${
                                  isSelected
                                    ? 'bg-cyan-500/15 border-cyan-400 text-cyan-600 dark:text-cyan-400 font-extrabold'
                                    : 'border-slate-200 dark:border-white/5 bg-slate-100/30 dark:bg-white/[0.01] text-text-muted hover:text-text-main'
                                }`}
                              >
                                <span>{subject}</span>
                                {isSelected && <Check className="w-3.5 h-3.5 text-cyan-500 flex-shrink-0 ml-1" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current Semester</label>
                          <select 
                            value={corecsForm.currentSemester} 
                            onChange={(e) => setCorecsForm({...corecsForm, currentSemester: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main cursor-pointer"
                          >
                            {Array.from({ length: 8 }).map((_, i) => (
                              <option key={i} value={`Semester ${i + 1}`}>Semester {i + 1}</option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Target Completion Date</label>
                          <input 
                            type="date"
                            value={corecsForm.targetDate} 
                            onChange={(e) => setCorecsForm({...corecsForm, targetDate: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily Study Time</label>
                          <select 
                            value={corecsForm.dailyStudyTime} 
                            onChange={(e) => setCorecsForm({...corecsForm, dailyStudyTime: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main cursor-pointer"
                          >
                            <option value="30 minutes">30 minutes</option>
                            <option value="1 hour">1 hour</option>
                            <option value="2 hours">2 hours</option>
                            <option value="3+ hours">3+ hours</option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Unit Completion Target</label>
                          <input 
                            type="number" placeholder="e.g. 5 units"
                            value={corecsForm.unitTarget} 
                            onChange={(e) => setCorecsForm({...corecsForm, unitTarget: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main"
                          />
                        </div>

                        <div className="space-y-1.5 md:col-span-2">
                          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Core Subjects Notes / Details Description</label>
                          <textarea 
                            rows="2" placeholder="Brief details about where you collect notes or summary of units."
                            value={corecsForm.notesDescription} 
                            onChange={(e) => setCorecsForm({...corecsForm, notesDescription: e.target.value})}
                            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:border-cyan-400/55 focus:outline-none text-text-main resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Unified Mock Proof Upload Panel */}
                  <div className="p-5 bg-cyan-500/[0.02] border border-cyan-400/20 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-text-main flex items-center gap-1.5">
                        <Upload className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        <span>Verification Proof / Screenshot Upload</span>
                      </h4>
                      <p className="text-[11px] text-text-muted leading-relaxed">
                        Upload a screenshot of your profile page, deployment dashboard, certificate, or notes.
                      </p>
                      
                      {/* Check if current form has uploaded file */}
                      {(() => {
                        const form = {
                          coding: codingForm,
                          fullstack: fullstackForm,
                          frontend: frontendForm,
                          backend: backendForm,
                          aiml: aimlForm,
                          datascience: datascienceForm,
                          cloud: cloudForm,
                          cybersecurity: cybersecurityForm,
                          appdev: appdevForm,
                          devops: devopsForm,
                          corecs: corecsForm
                        }[selectedPath];

                        if (form?.proofFileName) {
                          return (
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 mt-1 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 self-start">
                              ✓ Uploaded: {form.proofFileName}
                            </span>
                          );
                        }
                        return null;
                      })()}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleMockUpload(selectedPath)}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10 text-xs font-extrabold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <span>Simulate File Upload</span>
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Form Submission Buttons */}
                  <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-3 justify-end">
                    <button
                      type="button"
                      onClick={() => { setSelectedPath(''); setErrorMessage(''); setSuccessMessage(''); }}
                      className="px-5 py-3 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-xs font-bold text-text-muted hover:text-text-main transition-colors cursor-pointer"
                    >
                      Cancel Setup
                    </button>

                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl text-slate-950 font-extrabold bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 hover:scale-[1.01] hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 text-xs cursor-pointer focus:outline-none"
                    >
                      Save Path Configuration
                    </button>
                  </div>

                </form>

              </motion.div>
            )}
          </AnimatePresence>

          {/* Core Footer Navigation Buttons */}
          <div className="pt-6 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <Link to="/education/setup" className="w-full sm:w-auto">
              <button
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-xs font-bold border border-cyan-500/20 text-text-muted hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all cursor-pointer"
              >
                Back to Academic Form
              </button>
            </Link>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={() => navigate('/examination')}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-xs font-bold border border-cyan-550/20 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 gap-1.5 cursor-pointer"
              >
                <span>Go to Examination</span>
                <GraduationCap className="w-4 h-4 text-cyan-550 dark:text-cyan-400" />
              </button>

              <button
                onClick={() => navigate('/skill-dashboard')}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-xs font-black text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-1.5 cursor-pointer focus:outline-none"
              >
                <span>Continue to Skill Dashboard</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
