import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, ArrowRight, Check, UploadCloud, CheckCircle2 } from 'lucide-react';

const courseConfig = {
  "dsa": {
    title: "Data Structures & Algorithms Setup",
    category: "Coding",
    overview: "DSA helps students improve problem-solving skills and prepare for coding interviews and competitive programming.",
    learn: ["Arrays", "Strings", "Linked Lists", "Stacks and Queues", "Trees", "Graphs", "Dynamic Programming"],
    platforms: ["LeetCode", "CodeChef", "Codeforces", "HackerRank", "GeeksforGeeks"],
    proofs: ["Coding profile link", "Solved problems screenshot", "Contest screenshot", "GitHub repository"],
    formType: "coding"
  },
  "competitive-programming": {
    title: "Competitive Programming Setup",
    category: "Coding",
    overview: "Competitive Programming focuses on advanced algorithmic puzzles, math algorithms, optimization constraints, and contest preparation.",
    learn: ["Number Theory", "Segment Trees & Fenwick Trees", "Bit Manipulation", "Graph Theory", "Greedy & Game Theory"],
    platforms: ["Codeforces", "CodeChef", "AtCoder", "HackerEarth", "CSES"],
    proofs: ["Profile ranking URL", "Contest badge verification", "GitHub script repository"],
    formType: "coding"
  },
  "full-stack": {
    title: "Full Stack Development Setup",
    category: "Development",
    overview: "Full Stack Development helps students build complete web applications using frontend, backend, databases, APIs, authentication, and deployment.",
    learn: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "REST APIs", "Authentication", "Deployment"],
    platforms: ["GitHub", "LinkedIn", "Vercel", "Render", "Netlify"],
    proofs: ["GitHub repository link", "Live project URL", "Project screenshot", "Deployment screenshot", "Certificate"],
    formType: "full-stack"
  },
  "full-stack-development": {
    title: "Full Stack Development Setup",
    category: "Development",
    overview: "Full Stack Development helps students build complete web applications using frontend, backend, databases, APIs, authentication, and deployment.",
    learn: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "REST APIs", "Authentication", "Deployment"],
    platforms: ["GitHub", "LinkedIn", "Vercel", "Render", "Netlify"],
    proofs: ["GitHub repository link", "Live project URL", "Project screenshot", "Deployment screenshot", "Certificate"],
    formType: "full-stack"
  },
  "frontend": {
    title: "Frontend Development Setup",
    category: "Development",
    overview: "Frontend Development focuses on creating beautiful, responsive user interfaces, modular components, states, and client-side page routing.",
    learn: ["HTML5 & CSS3 layout rules", "Tailwind CSS components", "JavaScript ES6+ state scopes", "React.js hooks", "React Router hooks"],
    platforms: ["GitHub", "Vercel", "Netlify", "CodePen", "Figma"],
    proofs: ["GitHub portfolio link", "Live website URL", "UI screenshots folder", "Course completion certificates"],
    formType: "full-stack"
  },
  "backend": {
    title: "Backend Development Setup",
    category: "Development",
    overview: "Backend Development teaches server-side logic, API architectures, databases schema layouts, authentication protocols, and system scaling.",
    learn: ["Node.js scopes", "Express.js frameworks", "MongoDB / SQL databases", "RESTful APIs", "JWT Security", "AWS deployment"],
    platforms: ["GitHub", "Postman", "Render", "MongoDB Atlas", "Render Cloud"],
    proofs: ["GitHub repository link", "API documentation link", "Database schema screenshot", "Live backend deployment"],
    formType: "full-stack"
  },
  "ai-ml": {
    title: "AI / ML Setup",
    category: "AI / ML",
    overview: "AI / ML helps students build intelligent systems using data, models, algorithms, and machine learning workflows.",
    learn: ["Python", "NumPy", "Pandas", "Machine Learning", "Deep Learning", "Model Training", "Evaluation"],
    platforms: ["Kaggle", "GitHub", "Google Colab", "LinkedIn"],
    proofs: ["Kaggle profile", "GitHub ML project", "Colab notebook", "Certificate"],
    formType: "ai-ml"
  },
  "data-science": {
    title: "Data Science Setup",
    category: "Data Science",
    overview: "Data Science helps students clean datasets, build Power BI dashboards, write Python notebooks, and extract visual insights.",
    learn: ["Python scripts", "Pandas and NumPy arrays", "Matplotlib charts", "Power BI dashboard maps", "Excel macros"],
    platforms: ["Kaggle", "Power BI", "Excel", "GitHub", "Jupyter Notebooks"],
    proofs: ["Power BI report link", "Python notebook GitHub URL", "Cleaned datasets", "Analytical dashboard screens"],
    formType: "data-science"
  },
  "cloud-computing": {
    title: "Cloud Computing Setup",
    category: "Cloud",
    overview: "Cloud Computing helps students configure virtual systems, deploy server resources, manage object storage, and configure firewalls on AWS/Google Cloud.",
    learn: ["AWS EC2 and Lambda", "Azure virtual setups", "GCP storage nodes", "Firebase deployments", "Domain name configurations"],
    platforms: ["AWS console", "Azure console", "Google Cloud platform", "Firebase console"],
    proofs: ["AWS/Azure certificate verification", "Firebase project URL", "Deployed application dashboard screen"],
    formType: "cloud"
  },
  "cybersecurity": {
    title: "Cybersecurity Setup",
    category: "Cybersecurity",
    overview: "Cybersecurity helps students explore threat audit templates, learn ethical penetration checks, configure firewalls, and study cryptographical models.",
    learn: ["Ethical hacking basics", "Network scans & packet audits", "Web API vulnerabilities", "Symmetric cryptography", "CTF flag capture logs"],
    platforms: ["TryHackMe", "Hack The Box", "PortSwigger", "CTF platforms"],
    proofs: ["TryHackMe profile screenshot", "Hack The Box score URL", "Security scripts repo", "Certificates verification link"],
    formType: "cybersecurity"
  },
  "app-development": {
    title: "App Development Setup",
    category: "App Development",
    overview: "App Development focuses on building compiled native and cross-platform mobile apps for Android and iOS devices.",
    learn: ["Android Studio configurations", "Flutter SDK tools", "React Native state hooks", "Mobile UI layouts", "App compilation parameters"],
    platforms: ["GitHub", "Expo Go", "Google Play Console", "App Store Connect"],
    proofs: ["GitHub repository link", "App build APK file link", "Play Store app dashboard link", "UI screenshots folder"],
    formType: "app-development"
  },
  "devops": {
    title: "DevOps Setup",
    category: "DevOps",
    overview: "DevOps helps students containerize environments, scripting automation processes, setting pipelines, and deploying with version tracking.",
    learn: ["Git branch protocols", "Linux bash terminals", "Docker container configurations", "CI/CD automated triggers", "Vercel / Netlify web hooks"],
    platforms: ["GitHub Actions", "Docker Hub", "Vercel CLI", "Render build settings"],
    proofs: ["GitHub YAML build file link", "DockerHub image registry link", "Live CD run logs screenshot", "Bash shell scripts folder"],
    formType: "devops"
  },
  "core-cs": {
    title: "Core CS Subjects Setup",
    category: "Core CS Subjects",
    overview: "Core Computer Science subjects teach the baseline structural architecture of computing processors, logic gates, and software engineering guidelines.",
    learn: ["DBMS & normalizations", "CPU OS scheduling paged memory", "Computer network stacks", "Software engineering models", "TOC automatons & Compilers"],
    platforms: ["University Syllabus", "NPTEL", "GeeksforGeeks", "GitHub wikis"],
    proofs: ["Lecture study notes PDF", "Solved question bank folder", "Syllabus tracking document"],
    formType: "core-cs"
  }
};

export default function CourseSetup({ theme, toggleTheme }) {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const selectedCourse = courseConfig[courseId];

  const [proofFileName, setProofFileName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [dragActive, setDragActive] = useState(false);

  // States for each form
  const [codingFields, setCodingFields] = useState({
    leetcodeUrl: '',
    codechefUrl: '',
    codeforcesUrl: '',
    hackerrankUrl: '',
    gfgUrl: '',
    githubUrl: '',
    solvedProblems: '',
    highestRating: '',
    dailyTarget: '3',
    weeklyContestTarget: '1',
    // CP specific fields
    atcoderUrl: '',
    currentRating: '',
    contestCount: ''
  });

  const [fullstackFields, setFullstackFields] = useState({
    githubUrl: '',
    linkedinUrl: '',
    portfolioUrl: '',
    projectGithubLinks: '',
    liveProjectLinks: '',
    completedProjects: '',
    currentProjectTitle: '',
    dailyDevTime: '2 hours'
  });

  const [aimlFields, setAimlFields] = useState({
    kaggleUrl: '',
    githubUrl: '',
    colabLinks: '',
    mlProjectLinks: '',
    datasetLinks: '',
    certificates: '',
    mlLevel: 'Beginner',
    dailyLearningTarget: '1 Notebook'
  });

  const [datascienceFields, setDatascienceFields] = useState({
    kaggleUrl: '',
    githubUrl: '',
    powerBiLinks: '',
    excelLinks: '',
    pythonNotebookLinks: '',
    datasetLinks: '',
    certificates: ''
  });

  const [cloudFields, setCloudFields] = useState({
    awsCertLink: '',
    azureCertLink: '',
    gcpCertLink: '',
    firebaseProjectLink: '',
    deployedProjectLink: ''
  });

  const [cybersecurityFields, setCybersecurityFields] = useState({
    tryhackmeUrl: '',
    hacktheboxUrl: '',
    ctfUrl: '',
    securityProjectLinks: '',
    certificates: ''
  });

  const [appdevFields, setAppdevFields] = useState({
    githubUrl: '',
    appProjectLinks: '',
    apkLink: '',
    playstoreLink: ''
  });

  const [devopsFields, setDevopsFields] = useState({
    githubUrl: '',
    dockerProjectLinks: '',
    linuxPracticeProof: '',
    cicdWorkflowLinks: '',
    deploymentLinks: ''
  });

  const [corecsFields, setCorecsFields] = useState({
    subject: selectedCourse ? selectedCourse.title.replace(' Setup', '') : 'DBMS',
    currentSemester: 'Semester 1',
    unitTarget: '5 Units',
    dailyStudyTime: '1 hour',
    importantQuestionsUpload: '',
    targetCompletionDate: ''
  });

  useEffect(() => {
    if (courseId === 'dsa') {
      const saved = localStorage.getItem('mainCourseSetup');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.formData) {
            const fd = parsed.formData;
            setCodingFields({
              leetcodeUrl: fd.leetcode || '',
              codechefUrl: fd.codechef || '',
              codeforcesUrl: fd.codeforces || '',
              hackerrankUrl: fd.hackerrank || '',
              gfgUrl: fd.geeksforgeeks || '',
              githubUrl: fd.github || '',
              solvedProblems: fd.solvedProblems || '',
              highestRating: fd.highestRating || '',
              dailyTarget: fd.dailyTarget || '3',
              weeklyContestTarget: fd.weeklyContestTarget || '1',
              atcoderUrl: '',
              currentRating: '',
              contestCount: ''
            });
            if (fd.proof) {
              setProofFileName(fd.proof);
            }
          }
        } catch (e) {
          console.error("Error loading mainCourseSetup", e);
        }
      }
    } else {
      const saved = localStorage.getItem('selectedCourseSetup');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && parsed.courseId === courseId && parsed.formData) {
            const fd = parsed.formData;
            if (selectedCourse?.formType === 'coding') {
              setCodingFields({
                leetcodeUrl: fd.leetcodeUrl || '',
                codechefUrl: fd.codechefUrl || '',
                codeforcesUrl: fd.codeforcesUrl || '',
                hackerrankUrl: fd.hackerrankUrl || '',
                gfgUrl: fd.gfgUrl || '',
                githubUrl: fd.githubUrl || '',
                solvedProblems: fd.solvedProblems || '',
                highestRating: fd.highestRating || '',
                dailyTarget: fd.dailyTarget || '3',
                weeklyContestTarget: fd.weeklyContestTarget || '1',
                atcoderUrl: fd.atcoderUrl || '',
                currentRating: fd.currentRating || '',
                contestCount: fd.contestCount || ''
              });
            } else if (selectedCourse?.formType === 'full-stack') {
              setFullstackFields(prev => ({ ...prev, ...fd }));
            } else if (selectedCourse?.formType === 'ai-ml') {
              setAimlFields(prev => ({ ...prev, ...fd }));
            } else if (selectedCourse?.formType === 'data-science') {
              setDatascienceFields(prev => ({ ...prev, ...fd }));
            } else if (selectedCourse?.formType === 'cloud') {
              setCloudFields(prev => ({ ...prev, ...fd }));
            } else if (selectedCourse?.formType === 'cybersecurity') {
              setCybersecurityFields(prev => ({ ...prev, ...fd }));
            } else if (selectedCourse?.formType === 'app-development') {
              setAppdevFields(prev => ({ ...prev, ...fd }));
            } else if (selectedCourse?.formType === 'devops') {
              setDevopsFields(prev => ({ ...prev, ...fd }));
            } else if (selectedCourse?.formType === 'core-cs') {
              setCorecsFields(prev => ({ ...prev, ...fd }));
            }
            if (fd.proof) {
              setProofFileName(fd.proof);
            }
          }
        } catch (e) {
          console.error("Error loading selectedCourseSetup", e);
        }
      }
    }
  }, [courseId, selectedCourse]);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProofFileName(file.name);
      setErrorMsg('');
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
      setProofFileName(file.name);
      setErrorMsg('');
    }
  };

  if (!selectedCourse) {
    return (
      <div className="min-h-screen bg-main-bg text-text-main flex flex-col items-center justify-center font-sans">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <div className="text-center p-8 glass rounded-3xl border border-slate-200 dark:border-cyan-400/10 bg-card-bg shadow-xl max-w-md mx-auto">
          <h2 className="text-2xl font-extrabold text-text-main font-display">Course not found</h2>
          <p className="text-sm text-text-muted mt-2 leading-relaxed">The selected learning track parameter is not configured or does not exist.</p>
          <Link to="/education/technology-courses" className="mt-6 inline-block px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 rounded-xl text-xs font-bold shadow-lg shadow-cyan-500/15">
            Back to Tracks
          </Link>
        </div>
      </div>
    );
  }

  const submitSetup = (formData) => {
    if (courseId === 'dsa') {
      const hasCodingProfileOrGit = [
        formData.leetcodeUrl,
        formData.codechefUrl,
        formData.codeforcesUrl,
        formData.hackerrankUrl,
        formData.gfgUrl,
        formData.githubUrl
      ].some(url => url && url.trim() !== '');

      if (!hasCodingProfileOrGit && !proofFileName) {
        setErrorMsg("Please add at least one coding profile link, GitHub link, or proof to continue.");
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const payload = {
        courseId: "dsa",
        courseTitle: "Data Structures & Algorithms",
        category: "Coding",
        formData: {
          leetcode: formData.leetcodeUrl || '',
          codechef: formData.codechefUrl || '',
          codeforces: formData.codeforcesUrl || '',
          hackerrank: formData.hackerrankUrl || '',
          geeksforgeeks: formData.gfgUrl || '',
          github: formData.githubUrl || '',
          solvedProblems: formData.solvedProblems || '',
          highestRating: formData.highestRating || '',
          dailyTarget: formData.dailyTarget || '3',
          weeklyContestTarget: formData.weeklyContestTarget || '1',
          proof: proofFileName || ''
        },
        submittedAt: new Date().toISOString()
      };

      localStorage.setItem('mainCourseSetup', JSON.stringify(payload));
      localStorage.setItem('activeCourseId', 'dsa');
      navigate('/education/dsa-subcourses');
    } else {
      let hasValidCredential = false;
      Object.keys(formData).forEach(key => {
        const val = formData[key];
        if (typeof val === 'string' && val.trim() !== '') {
          hasValidCredential = true;
        }
      });
      if (proofFileName) {
        hasValidCredential = true;
      }

      if (!hasValidCredential) {
        setErrorMsg("Please add at least one profile, project link, certificate, or proof to continue.");
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const payload = {
        courseId,
        courseTitle: selectedCourse.title.replace(' Setup', ''),
        category: selectedCourse.category,
        formData: {
          ...formData,
          proof: proofFileName || ''
        },
        submittedAt: new Date().toISOString()
      };

      localStorage.setItem('selectedCourseSetup', JSON.stringify(payload));
      localStorage.setItem('activeCourseId', courseId);
      localStorage.setItem('s2_streak_count', '1');
      localStorage.setItem('s2_xp_earned', '15');
      navigate('/skill-dashboard');
    }
  };

  const actionButtons = (
    <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex gap-4">
      <button
        type="button"
        onClick={() => navigate('/education/technology-courses')}
        className="flex-1 inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-bold border border-cyan-400/20 text-text-muted hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all duration-300 cursor-pointer text-center"
      >
        Back
      </button>
      <button
        type="submit"
        className="flex-grow inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-1.5 cursor-pointer focus:outline-none text-center"
      >
        <span>{courseId === 'dsa' ? 'Save & Choose Subcourses' : 'Save & Open Skill Dashboard'}</span>
        <ArrowRight className="w-4.5 h-4.5 text-slate-950 animate-pulse" />
      </button>
    </div>
  );

  const proofSection = (label = "Verification File Proof") => (
    <div className="space-y-2 pt-2">
      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">{label}</label>
      <div 
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-3xl p-6 text-center transition-all ${
          dragActive 
            ? 'border-cyan-400 bg-cyan-500/5' 
            : proofFileName 
              ? 'border-emerald-500/50 bg-emerald-500/[0.01]' 
              : 'border-slate-200 dark:border-cyan-400/10 hover:border-cyan-400/20 bg-slate-100/10 dark:bg-slate-900/10'
        }`}
      >
        <input type="file" id="proof-upload" onChange={handleFileUpload} className="hidden" />
        {proofFileName ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-555 dark:text-emerald-400 flex items-center justify-center">
              <Check className="w-5 h-5 stroke-[3]" />
            </div>
            <div className="text-sm font-extrabold text-text-main">Proof File Attached</div>
            <div className="text-xs text-text-muted font-mono">{proofFileName}</div>
            <label htmlFor="proof-upload" className="text-xs text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer font-bold mt-2">Replace file proof</label>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center mb-1">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div className="text-sm font-semibold text-text-main">Drag & drop profile screenshots, live links proof, or notes PDF here</div>
            <label htmlFor="proof-upload" className="px-4 py-2 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 hover:bg-cyan-500/20 text-xs font-bold transition-all cursor-pointer inline-block mt-2">Upload Proof File</label>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-main-bg text-text-main overflow-x-hidden font-sans relative flex flex-col transition-colors duration-300">
      
      {/* Background blurs */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-500/5 rounded-full filter blur-[120px]" />
      </div>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <div className="relative z-10 flex-grow pt-28 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-8 space-y-2">
            <Link 
              to="/education/technology-courses" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Course Tracks</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight leading-tight">
              {selectedCourse.title}
            </h1>
            <p className="text-sm text-text-muted">
              Configure parameters to automatically track and feed milestone items to your dashboard.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold">
              {errorMsg}
            </div>
          )}

          {/* Dynamic Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Course Overview */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Track Overview</h3>
                <p className="text-xs text-text-muted leading-relaxed">{selectedCourse.overview}</p>
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold text-text-muted uppercase tracking-wider">What you will learn:</p>
                  <ul className="text-xs text-text-muted space-y-1.5">
                    {selectedCourse.learn.map((concept, index) => (
                      <li key={index} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Recommended Platforms</h3>
                <div className="grid grid-cols-2 gap-3 text-xs text-text-muted">
                  {selectedCourse.platforms.map((platform, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{platform}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Proof Examples</h3>
                <p className="text-xs text-text-muted">Provide credentials, screenshots, or profile links to verify these tracking milestones:</p>
                <ul className="text-xs text-text-muted list-disc pl-4 space-y-1">
                  {selectedCourse.proofs.map((proof, idx) => (
                    <li key={idx} className="capitalize">{proof}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Dynamic Form Render */}
            <div className="lg:col-span-7">
              <div className="glass rounded-3xl p-6 md:p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl dark:shadow-2xl">
                
                {/* 1. Coding Form */}
                {selectedCourse.formType === "coding" && (
                  <CodingForm 
                    fields={codingFields} 
                    setFields={setCodingFields} 
                    proofSection={proofSection()} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(codingFields)} 
                    courseId={courseId}
                  />
                )}

                {/* 2. Full Stack Form */}
                {selectedCourse.formType === "full-stack" && (
                  <FullStackForm 
                    fields={fullstackFields} 
                    setFields={setFullstackFields} 
                    proofSection={proofSection()} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(fullstackFields)} 
                    courseId={courseId}
                  />
                )}

                {/* 3. AI / ML Form */}
                {selectedCourse.formType === "ai-ml" && (
                  <AIMLForm 
                    fields={aimlFields} 
                    setFields={setAimlFields} 
                    proofSection={proofSection()} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(aimlFields)} 
                  />
                )}

                {/* 4. Data Science Form */}
                {selectedCourse.formType === "data-science" && (
                  <DataScienceForm 
                    fields={datascienceFields} 
                    setFields={setDatascienceFields} 
                    proofSection={proofSection()} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(datascienceFields)} 
                  />
                )}

                {/* 5. Cloud Form */}
                {selectedCourse.formType === "cloud" && (
                  <CloudForm 
                    fields={cloudFields} 
                    setFields={setCloudFields} 
                    proofSection={proofSection()} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(cloudFields)} 
                  />
                )}

                {/* 6. Cybersecurity Form */}
                {selectedCourse.formType === "cybersecurity" && (
                  <CybersecurityForm 
                    fields={cybersecurityFields} 
                    setFields={setCybersecurityFields} 
                    proofSection={proofSection()} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(cybersecurityFields)} 
                  />
                )}

                {/* 7. App Dev Form */}
                {selectedCourse.formType === "app-development" && (
                  <AppDevelopmentForm 
                    fields={appdevFields} 
                    setFields={setAppdevFields} 
                    proofSection={proofSection("UI Screenshots")} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(appdevFields)} 
                  />
                )}

                {/* 8. DevOps Form */}
                {selectedCourse.formType === "devops" && (
                  <DevOpsForm 
                    fields={devopsFields} 
                    setFields={setDevopsFields} 
                    proofSection={proofSection()} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(devopsFields)} 
                  />
                )}

                {/* 9. Core CS Form */}
                {selectedCourse.formType === "core-cs" && (
                  <CoreCSForm 
                    fields={corecsFields} 
                    setFields={setCorecsFields} 
                    proofSection={proofSection("Notes / Questions Upload")} 
                    actionButtons={actionButtons} 
                    onSubmit={() => submitSetup(corecsFields)} 
                  />
                )}

              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}

// Form sub-components definitions

function CodingForm({ fields, setFields, proofSection, actionButtons, onSubmit, courseId }) {
  if (courseId === 'competitive-programming') {
    return (
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
        <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Competitive Programming Details</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Codeforces Profile URL</label>
            <input type="text" placeholder="https://codeforces.com/profile/username" value={fields.codeforcesUrl} onChange={(e) => setFields({...fields, codeforcesUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">CodeChef Profile URL</label>
            <input type="text" placeholder="https://codechef.com/users/username" value={fields.codechefUrl} onChange={(e) => setFields({...fields, codechefUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">LeetCode Profile URL</label>
            <input type="text" placeholder="https://leetcode.com/username" value={fields.leetcodeUrl} onChange={(e) => setFields({...fields, leetcodeUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">AtCoder Profile URL</label>
            <input type="text" placeholder="https://atcoder.jp/users/username" value={fields.atcoderUrl} onChange={(e) => setFields({...fields, atcoderUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current Rating</label>
            <input type="number" placeholder="e.g. 1400" value={fields.currentRating} onChange={(e) => setFields({...fields, currentRating: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
          </div>
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Highest Rating</label>
            <input type="number" placeholder="e.g. 1500" value={fields.highestRating} onChange={(e) => setFields({...fields, highestRating: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Contest Count</label>
            <input type="number" placeholder="e.g. 15" value={fields.contestCount} onChange={(e) => setFields({...fields, contestCount: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
          </div>
        </div>
        {proofSection}
        {actionButtons}
      </form>
    );
  }

  // DSA / Default Coding
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Coding Profile Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">LeetCode Profile URL</label>
          <input type="text" placeholder="https://leetcode.com/username" value={fields.leetcodeUrl} onChange={(e) => setFields({...fields, leetcodeUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">CodeChef Profile URL</label>
          <input type="text" placeholder="https://codechef.com/users/username" value={fields.codechefUrl} onChange={(e) => setFields({...fields, codechefUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Codeforces Profile URL</label>
          <input type="text" placeholder="https://codeforces.com/profile/username" value={fields.codeforcesUrl} onChange={(e) => setFields({...fields, codeforcesUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">HackerRank Profile URL</label>
          <input type="text" placeholder="https://hackerrank.com/username" value={fields.hackerrankUrl} onChange={(e) => setFields({...fields, hackerrankUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GeeksforGeeks Profile URL</label>
          <input type="text" placeholder="https://auth.geeksforgeeks.org/user/username" value={fields.gfgUrl} onChange={(e) => setFields({...fields, gfgUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Solutions Repository URL</label>
          <input type="text" placeholder="https://github.com/username" value={fields.githubUrl} onChange={(e) => setFields({...fields, githubUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current Total Solved Problems</label>
          <input type="number" placeholder="e.g. 120" value={fields.solvedProblems} onChange={(e) => setFields({...fields, solvedProblems: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current Highest Rating</label>
          <input type="number" placeholder="e.g. 1500" value={fields.highestRating} onChange={(e) => setFields({...fields, highestRating: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily Problem Target</label>
          <input type="number" value={fields.dailyTarget} onChange={(e) => setFields({...fields, dailyTarget: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Weekly Contest Target</label>
          <input type="number" value={fields.weeklyContestTarget} onChange={(e) => setFields({...fields, weeklyContestTarget: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}

function FullStackForm({ fields, setFields, proofSection, actionButtons, onSubmit, courseId }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Full Stack Development Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
          <input type="text" placeholder="https://github.com/username" value={fields.githubUrl} onChange={(e) => setFields({...fields, githubUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">LinkedIn URL</label>
          <input type="text" placeholder="https://linkedin.com/in/username" value={fields.linkedinUrl} onChange={(e) => setFields({...fields, linkedinUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Portfolio Link</label>
          <input type="text" placeholder="https://username.github.io" value={fields.portfolioUrl} onChange={(e) => setFields({...fields, portfolioUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Main Project Repository</label>
          <input type="text" placeholder="GitHub Repository URL for project" value={fields.projectGithubLinks} onChange={(e) => setFields({...fields, projectGithubLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Live Project Link</label>
          <input type="text" placeholder="Live web hosting URL" value={fields.liveProjectLinks} onChange={(e) => setFields({...fields, liveProjectLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}

function AIMLForm({ fields, setFields, proofSection, actionButtons, onSubmit }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">AI / ML Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Kaggle Profile URL</label>
          <input type="text" placeholder="https://kaggle.com/username" value={fields.kaggleUrl} onChange={(e) => setFields({...fields, kaggleUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
          <input type="text" placeholder="https://github.com/username" value={fields.githubUrl} onChange={(e) => setFields({...fields, githubUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Google Colab Notebook Links</label>
          <input type="text" placeholder="Colab document links" value={fields.colabLinks} onChange={(e) => setFields({...fields, colabLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">ML Project Links</label>
          <input type="text" placeholder="Model repositories" value={fields.mlProjectLinks} onChange={(e) => setFields({...fields, mlProjectLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Dataset Links</label>
          <input type="text" placeholder="Dataset URLs" value={fields.datasetLinks} onChange={(e) => setFields({...fields, datasetLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Certificates URL</label>
          <input type="text" placeholder="Verification links" value={fields.certificates} onChange={(e) => setFields({...fields, certificates: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current ML Level</label>
          <select 
            value={fields.mlLevel}
            onChange={(e) => setFields({...fields, mlLevel: e.target.value})}
            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily Learning Target</label>
          <input type="text" value={fields.dailyLearningTarget} onChange={(e) => setFields({...fields, dailyLearningTarget: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}

function DataScienceForm({ fields, setFields, proofSection, actionButtons, onSubmit }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Data Science Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Kaggle Profile URL</label>
          <input type="text" placeholder="https://kaggle.com/username" value={fields.kaggleUrl} onChange={(e) => setFields({...fields, kaggleUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
          <input type="text" placeholder="https://github.com/username" value={fields.githubUrl} onChange={(e) => setFields({...fields, githubUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Power BI Dashboard Links</label>
          <input type="text" placeholder="Power BI URLs" value={fields.powerBiLinks} onChange={(e) => setFields({...fields, powerBiLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Excel Project Links</label>
          <input type="text" placeholder="Excel repository sheets link" value={fields.excelLinks} onChange={(e) => setFields({...fields, excelLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Python Notebook Links</label>
          <input type="text" placeholder="GitHub Repository URLs" value={fields.pythonNotebookLinks} onChange={(e) => setFields({...fields, pythonNotebookLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Dataset Links</label>
          <input type="text" placeholder="Dataset URLs" value={fields.datasetLinks} onChange={(e) => setFields({...fields, datasetLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Certificates URL</label>
          <input type="text" placeholder="Verification links" value={fields.certificates} onChange={(e) => setFields({...fields, certificates: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}

function CloudForm({ fields, setFields, proofSection, actionButtons, onSubmit }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Cloud Computing Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">AWS Certificate Link</label>
          <input type="text" placeholder="AWS cert verification URL" value={fields.awsCertLink} onChange={(e) => setFields({...fields, awsCertLink: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Azure Certificate Link</label>
          <input type="text" placeholder="Microsoft cert verification URL" value={fields.azureCertLink} onChange={(e) => setFields({...fields, azureCertLink: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Google Cloud Certificate Link</label>
          <input type="text" placeholder="Google cert verification URL" value={fields.gcpCertLink} onChange={(e) => setFields({...fields, gcpCertLink: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Firebase Project Link</label>
          <input type="text" placeholder="Firebase hosting URL" value={fields.firebaseProjectLink} onChange={(e) => setFields({...fields, firebaseProjectLink: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Cloud Deployed Project Link</label>
          <input type="text" placeholder="Production deployment URL" value={fields.deployedProjectLink} onChange={(e) => setFields({...fields, deployedProjectLink: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}

function CybersecurityForm({ fields, setFields, proofSection, actionButtons, onSubmit }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Cybersecurity Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">TryHackMe Profile URL</label>
          <input type="text" placeholder="https://tryhackme.com/p/username" value={fields.tryhackmeUrl} onChange={(e) => setFields({...fields, tryhackmeUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Hack The Box Profile URL</label>
          <input type="text" placeholder="https://hackthebox.com/users/username" value={fields.hacktheboxUrl} onChange={(e) => setFields({...fields, hacktheboxUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">CTF Profile URL</label>
          <input type="text" placeholder="CTF handles" value={fields.ctfUrl} onChange={(e) => setFields({...fields, ctfUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Security Project Links</label>
          <input type="text" placeholder="GitHub Repository URLs" value={fields.securityProjectLinks} onChange={(e) => setFields({...fields, securityProjectLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Certificates URL</label>
          <input type="text" placeholder="Verification links" value={fields.certificates} onChange={(e) => setFields({...fields, certificates: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}

function AppDevelopmentForm({ fields, setFields, proofSection, actionButtons, onSubmit }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">App Development Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
          <input type="text" placeholder="https://github.com/username" value={fields.githubUrl} onChange={(e) => setFields({...fields, githubUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">App Project Links</label>
          <input type="text" placeholder="Mobile repository URLs" value={fields.appProjectLinks} onChange={(e) => setFields({...fields, appProjectLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-950/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">APK / Demo Link</label>
          <input type="text" placeholder="e.g. build file drive link" value={fields.apkLink} onChange={(e) => setFields({...fields, apkLink: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Play Store Link</label>
          <input type="text" placeholder="Play Store app link" value={fields.playstoreLink} onChange={(e) => setFields({...fields, playstoreLink: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}

function DevOpsForm({ fields, setFields, proofSection, actionButtons, onSubmit }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">DevOps Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">GitHub Profile URL</label>
          <input type="text" placeholder="https://github.com/username" value={fields.githubUrl} onChange={(e) => setFields({...fields, githubUrl: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Docker Project Links</label>
          <input type="text" placeholder="DockerHub / registry link" value={fields.dockerProjectLinks} onChange={(e) => setFields({...fields, dockerProjectLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Linux Practice Proof</label>
          <input type="text" placeholder="Describe Linux / bash environment scripts link" value={fields.linuxPracticeProof} onChange={(e) => setFields({...fields, linuxPracticeProof: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">CI/CD Workflow Links</label>
          <input type="text" placeholder="e.g. GitHub Actions workflow link" value={fields.cicdWorkflowLinks} onChange={(e) => setFields({...fields, cicdWorkflowLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Deployment Links</label>
          <input type="text" placeholder="Staging environment URL" value={fields.deploymentLinks} onChange={(e) => setFields({...fields, deploymentLinks: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}

function CoreCSForm({ fields, setFields, proofSection, actionButtons, onSubmit }) {
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">Core CS Subject Details</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Selected Subject</label>
          <select 
            value={fields.subject}
            onChange={(e) => setFields({...fields, subject: e.target.value})}
            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
          >
            <option value="DBMS">DBMS</option>
            <option value="OS">OS</option>
            <option value="CN">CN</option>
            <option value="DSA">DSA</option>
            <option value="OOP">OOP</option>
            <option value="Software Engineering">Software Engineering</option>
            <option value="COA">COA</option>
            <option value="TOC">TOC</option>
            <option value="Compiler Design">Compiler Design</option>
            <option value={fields.subject}>{fields.subject}</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Current Semester</label>
          <select 
            value={fields.currentSemester}
            onChange={(e) => setFields({...fields, currentSemester: e.target.value})}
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

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Unit Completion Target</label>
          <select 
            value={fields.unitTarget}
            onChange={(e) => setFields({...fields, unitTarget: e.target.value})}
            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
          >
            <option value="1 Unit">1 Unit</option>
            <option value="3 Units">3 Units</option>
            <option value="5 Units">5 Units</option>
            <option value="All Units">All Units</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Daily Study Time</label>
          <select 
            value={fields.dailyStudyTime}
            onChange={(e) => setFields({...fields, dailyStudyTime: e.target.value})}
            className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer"
          >
            <option value="30 minutes">30 minutes</option>
            <option value="1 hour">1 hour</option>
            <option value="2 hours">2 hours</option>
            <option value="3+ hours">3+ hours</option>
          </select>
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">Target Completion Date</label>
          <input type="date" value={fields.targetCompletionDate} onChange={(e) => setFields({...fields, targetCompletionDate: e.target.value})} className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors cursor-pointer" />
        </div>
      </div>

      {proofSection}
      {actionButtons}
    </form>
  );
}
