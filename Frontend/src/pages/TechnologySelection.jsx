import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, Search, Plus, Trash2, 
  BookOpen, Layers, Award, Shield, Cpu, Code 
} from 'lucide-react';

// Unified default technologies catalog
const defaultTechnologies = [
  // Programming
  { name: 'C Programming', category: 'Programming', description: 'Procedural programming language for systems and firmware.', difficulty: 'Beginner', estTime: '4 Weeks' },
  { name: 'C++', category: 'Programming', description: 'General-purpose OOP language for high-performance apps.', difficulty: 'Intermediate', estTime: '6 Weeks' },
  { name: 'Java', category: 'Programming', description: 'Class-based OOP language for enterprise and Android systems.', difficulty: 'Intermediate', estTime: '8 Weeks' },
  { name: 'Python', category: 'Programming', description: 'High-level script language for script utilities and AI models.', difficulty: 'Beginner', estTime: '4 Weeks' },
  { name: 'JavaScript', category: 'Programming', description: 'Core programming language powering modern web applications.', difficulty: 'Beginner', estTime: '5 Weeks' },
  { name: 'TypeScript', category: 'Programming', description: 'Strict syntactical superset adding static types to JS.', difficulty: 'Intermediate', estTime: '6 Weeks' },

  // Core CS
  { name: 'Data Structures & Algorithms', category: 'Core CS', description: 'Fundamental algorithms and collection structures.', difficulty: 'Advanced', estTime: '12 Weeks' },
  { name: 'Object Oriented Programming', category: 'Core CS', description: 'OOP design paradigms: inheritance, encapsulation, polymorphism.', difficulty: 'Intermediate', estTime: '4 Weeks' },
  { name: 'Database Management Systems', category: 'Core CS', description: 'Relational data structures, SQL queries, transactional schemas.', difficulty: 'Intermediate', estTime: '6 Weeks' },
  { name: 'Operating Systems', category: 'Core CS', description: 'Process kernels, thread scheduler, memory allocation blocks.', difficulty: 'Advanced', estTime: '8 Weeks' },
  { name: 'Computer Networks', category: 'Core CS', description: 'TCP/IP layers routing, network protocols, sockets.', difficulty: 'Intermediate', estTime: '6 Weeks' },
  { name: 'Software Engineering', category: 'Core CS', description: 'Agile methodologies, SDLC steps, system specifications.', difficulty: 'Beginner', estTime: '4 Weeks' },
  { name: 'Compiler Design', category: 'Core CS', description: 'Lexical analysis parsing, AST structures, code generation.', difficulty: 'Advanced', estTime: '10 Weeks' },
  { name: 'Theory of Computation', category: 'Core CS', description: 'Automata states, Turing machines, grammar languages.', difficulty: 'Advanced', estTime: '8 Weeks' },
  { name: 'Computer Organization & Architecture', category: 'Core CS', description: 'CPU registers, memory access bus, assembly instructions.', difficulty: 'Advanced', estTime: '8 Weeks' },
  { name: 'System Design', category: 'Core CS', description: 'Scalability setups, load balancers, caching, microservices.', difficulty: 'Advanced', estTime: '10 Weeks' },

  // Web Development
  { name: 'HTML', category: 'Web Development', description: 'HyperText Markup Language defining web page structure.', difficulty: 'Beginner', estTime: '1 Week' },
  { name: 'CSS', category: 'Web Development', description: 'Cascading Style Sheets describing design structures.', difficulty: 'Beginner', estTime: '2 Weeks' },
  { name: 'Tailwind CSS', category: 'Web Development', description: 'Utility-first styling framework for rapid responsive layouts.', difficulty: 'Beginner', estTime: '1 Week' },
  { name: 'React.js', category: 'Web Development', description: 'Component-based library for rendering reactive frontend panels.', difficulty: 'Intermediate', estTime: '6 Weeks' },
  { name: 'Node.js', category: 'Web Development', description: 'JavaScript runtime engine for scalable server-side systems.', difficulty: 'Intermediate', estTime: '6 Weeks' },
  { name: 'Express.js', category: 'Web Development', description: 'Minimalist REST API routing framework built on Node.js.', difficulty: 'Intermediate', estTime: '3 Weeks' },
  { name: 'MongoDB', category: 'Web Development', description: 'NoSQL document storage mapping relational JSON items.', difficulty: 'Intermediate', estTime: '4 Weeks' },
  { name: 'SQL', category: 'Web Development', description: 'Relational data query syntax matching tables.', difficulty: 'Beginner', estTime: '3 Weeks' },
  { name: 'REST API', category: 'Web Development', description: 'Architectural route standards for server data syncs.', difficulty: 'Intermediate', estTime: '2 Weeks' },
  { name: 'Full Stack Development', category: 'Web Development', description: 'Connecting frontend clients, backend routers, and databases.', difficulty: 'Advanced', estTime: '12 Weeks' },

  // AI / ML
  { name: 'Artificial Intelligence', category: 'AI / ML', description: 'Foundational concepts of heuristic search and logic models.', difficulty: 'Intermediate', estTime: '8 Weeks' },
  { name: 'Machine Learning', category: 'AI / ML', description: 'Supervised and unsupervised models for classification algorithms.', difficulty: 'Advanced', estTime: '10 Weeks' },
  { name: 'Deep Learning', category: 'AI / ML', description: 'Neural network layers, backpropagation, weights metrics.', difficulty: 'Advanced', estTime: '10 Weeks' },
  { name: 'Natural Language Processing', category: 'AI / ML', description: 'Semantic token text analysis, translation transformers models.', difficulty: 'Advanced', estTime: '8 Weeks' },
  { name: 'Computer Vision', category: 'AI / ML', description: 'Image processing networks, CNN object detection models.', difficulty: 'Advanced', estTime: '8 Weeks' },
  { name: 'Generative AI', category: 'AI / ML', description: 'LLMs, prompt fine-tuning configurations, diffusion weights.', difficulty: 'Intermediate', estTime: '6 Weeks' },

  // Data Science
  { name: 'Data Analysis', category: 'Data Science', description: 'Cleaning raw data feeds, generating trends index graphs.', difficulty: 'Intermediate', estTime: '6 Weeks' },
  { name: 'Pandas', category: 'Data Science', description: 'Python data manipulation dataframe libraries.', difficulty: 'Intermediate', estTime: '3 Weeks' },
  { name: 'NumPy', category: 'Data Science', description: 'Mathematical arrays processing matrix library.', difficulty: 'Beginner', estTime: '2 Weeks' },
  { name: 'Matplotlib', category: 'Data Science', description: 'Standard plotting figures data representation tools.', difficulty: 'Beginner', estTime: '2 Weeks' },
  { name: 'Power BI', category: 'Data Science', description: 'Business intelligence metrics dashboard designer.', difficulty: 'Beginner', estTime: '4 Weeks' },
  { name: 'Excel', category: 'Data Science', description: 'Spreadsheets formulas calculations, lookup tables formatting.', difficulty: 'Beginner', estTime: '2 Weeks' },
  { name: 'Data Visualization', category: 'Data Science', description: 'Representing complex variables cleanly through visual metrics.', difficulty: 'Intermediate', estTime: '3 Weeks' },

  // Cloud
  { name: 'Cloud Computing', category: 'Cloud', description: 'Virtual host deployments, serverless functions models.', difficulty: 'Beginner', estTime: '4 Weeks' },
  { name: 'AWS', category: 'Cloud', description: 'Amazon Web Services cloud nodes catalog (EC2, S3, RDS).', difficulty: 'Intermediate', estTime: '8 Weeks' },
  { name: 'Azure', category: 'Cloud', description: 'Microsoft cloud service directories configuration panels.', difficulty: 'Intermediate', estTime: '8 Weeks' },
  { name: 'Google Cloud', category: 'Cloud', description: 'Google server frameworks, BigQuery clusters storage.', difficulty: 'Intermediate', estTime: '8 Weeks' },
  { name: 'Firebase', category: 'Cloud', description: 'BaaS suite covering NoSQL datastores, auth hooks, cloud hosting.', difficulty: 'Beginner', estTime: '3 Weeks' },

  // Cybersecurity
  { name: 'Cybersecurity Basics', category: 'Cybersecurity', description: 'Security fundamentals, virus signatures, firewalls models.', difficulty: 'Beginner', estTime: '4 Weeks' },
  { name: 'Network Security', category: 'Cybersecurity', description: 'DNS protection, port scans, firewalls configurations, VPN hooks.', difficulty: 'Intermediate', estTime: '6 Weeks' },
  { name: 'Ethical Hacking', category: 'Cybersecurity', description: 'Penetration testing vectors, vulnerability assessments.', difficulty: 'Advanced', estTime: '10 Weeks' },
  { name: 'Cryptography', category: 'Cybersecurity', description: 'Encryption standards, public key verification systems.', difficulty: 'Advanced', estTime: '8 Weeks' },
  { name: 'Web Security', category: 'Cybersecurity', description: 'XSS vectors protection, CSRF check, SQL injection guards.', difficulty: 'Intermediate', estTime: '5 Weeks' },

  // App Development
  { name: 'Android Development', category: 'App Development', description: 'Native mobile builds using Kotlin and Android SDK.', difficulty: 'Intermediate', estTime: '10 Weeks' },
  { name: 'Flutter', category: 'App Development', description: 'Cross-platform mobile UI frame using Dart compiler.', difficulty: 'Beginner', estTime: '8 Weeks' },
  { name: 'React Native', category: 'App Development', description: 'Render mobile panels compiled dynamically from JS/TS.', difficulty: 'Intermediate', estTime: '8 Weeks' },

  // DevOps
  { name: 'Git & GitHub', category: 'DevOps', description: 'Branch control repository, commits log history.', difficulty: 'Beginner', estTime: '2 Weeks' },
  { name: 'Docker', category: 'DevOps', description: 'Virtual containers configurations, environment setups.', difficulty: 'Intermediate', estTime: '4 Weeks' },
  { name: 'Linux Basics', category: 'DevOps', description: 'Command shell files routing, access permissions.', difficulty: 'Beginner', estTime: '3 Weeks' },
  { name: 'CI/CD', category: 'DevOps', description: 'Continuous integration actions workflows (GitHub Actions, Jenkins).', difficulty: 'Advanced', estTime: '6 Weeks' },
  { name: 'Deployment', category: 'DevOps', description: 'Hosting live server environments (Vercel, AWS, Nginx).', difficulty: 'Intermediate', estTime: '3 Weeks' },

  // B.Tech Core
  { name: 'Engineering Mathematics', category: 'B.Tech Core', description: 'Calculus, linear algebra structures, probability indices.', difficulty: 'Intermediate', estTime: '12 Weeks' },
  { name: 'Digital Logic Design', category: 'B.Tech Core', description: 'Boolean algebra simplifications, logic gates, flip-flop registers.', difficulty: 'Beginner', estTime: '6 Weeks' },
  { name: 'Microprocessors', category: 'B.Tech Core', description: '8085/8086 processor configurations, assembly codes.', difficulty: 'Advanced', estTime: '8 Weeks' },
  { name: 'Embedded Systems', category: 'B.Tech Core', description: 'Microcontrollers registers programming, physical signal ports.', difficulty: 'Advanced', estTime: '10 Weeks' },
  { name: 'Internet of Things', category: 'B.Tech Core', description: 'Sensors arrays setups, edge cloud data syncing integrations.', difficulty: 'Intermediate', estTime: '6 Weeks' },
  { name: 'Blockchain Basics', category: 'B.Tech Core', description: 'Decentralized ledgers, consensus nodes hashing, smart contracts.', difficulty: 'Advanced', estTime: '8 Weeks' },
];

export default function TechnologySelection({ theme, toggleTheme }) {
  const navigate = useNavigate();

  // Selected technologies list
  const [selectedTechs, setSelectedTechs] = useState(() => {
    const saved = localStorage.getItem('selectedTechnologies');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return ['Data Structures & Algorithms', 'Web Development'];
  });

  // Current active preview technology
  const [activePreview, setActivePreview] = useState('Data Structures & Algorithms');

  // Categories list
  const categories = [
    'All', 'Programming', 'Core CS', 'Web Development', 'AI / ML', 
    'Data Science', 'Cloud', 'Cybersecurity', 'App Development', 'DevOps', 'B.Tech Core'
  ];

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [customTechInput, setCustomTechInput] = useState('');
  const [customTechList, setCustomTechList] = useState([]);
  const [validationError, setValidationError] = useState('');

  // Combine default with custom additions
  const combinedCatalog = [...defaultTechnologies, ...customTechList];

  // Filters catalog
  const filteredCatalog = combinedCatalog.filter(tech => {
    const matchesCategory = activeCategory === 'All' || tech.category === activeCategory;
    const matchesSearch = tech.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tech.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Custom Technology details generator based on name / category
  const getTechnologyDetails = (techName) => {
    // If DSA
    if (techName === 'Data Structures & Algorithms') {
      return {
        name: 'Data Structures & Algorithms',
        category: 'Core CS',
        difficulty: 'Advanced',
        estTime: '12 Weeks',
        overview: 'DSA helps students improve problem-solving skills and prepare for coding interviews and competitive programming.',
        whatYouWillLearn: ['Arrays', 'Strings', 'Linked Lists', 'Stacks and Queues', 'Trees', 'Graphs', 'Dynamic Programming'],
        recommendedProfiles: ['LeetCode', 'CodeChef', 'Codeforces', 'HackerRank', 'GeeksforGeeks'],
        proofsRequired: ['Coding profile link', 'Solved problems screenshot', 'Contest participation screenshot', 'GitHub repository link'],
        projectIdeas: ['Sorting visualizer', 'Graph traversal visualizer', 'DSA problem tracker'],
        dailyTasks: ['Solve 3 problems daily', 'Revise one topic daily', 'Participate in one contest weekly'],
      };
    }

    const techObj = combinedCatalog.find(t => t.name === techName) || {
      name: techName,
      category: 'Specialization',
      difficulty: 'Intermediate',
      estTime: '6 Weeks',
      description: 'Custom specialization track.',
    };

    // If Web Development item
    const isWeb = techObj.category === 'Web Development' || techName.toLowerCase().includes('web') || techName.toLowerCase().includes('full stack');
    if (isWeb) {
      return {
        name: techObj.name,
        category: techObj.category,
        difficulty: techObj.difficulty,
        estTime: techObj.estTime,
        overview: 'Web Development covers building interactive front-end designs, server-side APIs, database schemas, and full-stack deployment.',
        whatYouWillLearn: ['HTML & CSS structure', 'Responsive Layouts with Tailwind', 'State management in React', 'REST APIs with Express', 'NoSQL / SQL Databases'],
        recommendedProfiles: ['GitHub', 'LinkedIn', 'Vercel live project link', 'Netlify live project link'],
        proofsRequired: ['GitHub repo', 'Live project URL', 'Screenshots', 'Certificate link'],
        projectIdeas: ['Portfolio website', 'Student dashboard', 'Task manager', 'Full-stack CRUD app'],
        dailyTasks: ['Write 50 lines of code daily', 'Review one framework concept daily', 'Commit active updates daily'],
      };
    }

    // Default template builders based on categories
    switch (techObj.category) {
      case 'Programming':
        return {
          name: techObj.name,
          category: techObj.category,
          difficulty: techObj.difficulty,
          estTime: techObj.estTime,
          overview: `Learn core syntax, variables, conditional loops, object-oriented paradigms, and compiler memory footprints using ${techObj.name}.`,
          whatYouWillLearn: ['Syntax and Primitive Operations', 'Variable Scopes & Classes', 'File I/O Streams', 'OOP Encapsulation structure'],
          recommendedProfiles: ['GitHub', 'HackerRank', 'LeetCode'],
          proofsRequired: ['GitHub repository link', 'Solved challenges handles', 'Uploaded certificate validation'],
          projectIdeas: [`CLI application in ${techObj.name}`, `Memory structures parser in ${techObj.name}`, `Custom package utilities in ${techObj.name}`],
          dailyTasks: ['Solve 2 coding syntax challenges daily', 'Optimize 1 custom module weekly', 'Review syntax cheat sheets'],
        };
      case 'AI / ML':
        return {
          name: techObj.name,
          category: techObj.category,
          difficulty: techObj.difficulty,
          estTime: techObj.estTime,
          overview: `Develop automated analytical models, neural net layers, semantic token parsers, or image processors using ${techObj.name}.`,
          whatYouWillLearn: ['Regression & Classification math', 'Model training parameters validation', 'Neural nets architecture layers', 'Fine-tuning weights parameters'],
          recommendedProfiles: ['Kaggle profile', 'GitHub repository', 'Hugging Face profile'],
          proofsRequired: ['GitHub code repository', 'Kaggle submission scores screenshots', 'Model training log figures'],
          projectIdeas: ['Object classifier model', 'Sentiment prediction index classifier', 'Stock regression value forecaster'],
          dailyTasks: ['Analyze 1 Kaggle dataset daily', 'Read 1 ML research paper weekly', 'Train network weight layers daily'],
        };
      case 'DevOps':
        return {
          name: techObj.name,
          category: techObj.category,
          difficulty: techObj.difficulty,
          estTime: techObj.estTime,
          overview: `Automate code builds, virtual environment containers setups, deployment routers, and CI/CD triggers using ${techObj.name}.`,
          whatYouWillLearn: ['Container virtualization environments', 'CI/CD pipeline actions parameters', 'Deployment proxies configurations', 'Shell script commands routing'],
          recommendedProfiles: ['GitHub', 'LinkedIn', 'DockerHub link'],
          proofsRequired: ['GitHub Actions logs screenshots', 'Live deployment host URL', 'Configuration files repository'],
          projectIdeas: ['Automated deployment scripts', 'Containerized web servers stack', 'Continuous testing verification pipelines'],
          dailyTasks: ['Review deployment status daily', 'Optimize configuration setups weekly', 'Monitor server health status daily'],
        };
      default:
        return {
          name: techObj.name,
          category: techObj.category,
          difficulty: techObj.difficulty,
          estTime: techObj.estTime,
          overview: `${techObj.name} is key for student career paths, enhancing research output and industrial implementation readiness.`,
          whatYouWillLearn: ['Foundational logic structures', 'Development environment configurations', 'Real-world deployment integrations', 'Metrics logs tracking'],
          recommendedProfiles: ['GitHub', 'LinkedIn', 'ResearchGate / Portfolio link'],
          proofsRequired: ['Project repository link', 'Demonstration screen capture logs', 'Verification certificate file upload'],
          projectIdeas: [`Interactive sandbox in ${techObj.name}`, `Real-time data visualizer in ${techObj.name}`],
          dailyTasks: ['Read 1 documentation section daily', 'Solve 1 custom configuration task weekly', 'Log daily project progress'],
        };
    }
  };

  const currentDetails = getTechnologyDetails(activePreview);

  // Toggle selection state
  const handleSelectToggle = (techName) => {
    setValidationError('');
    if (selectedTechs.includes(techName)) {
      setSelectedTechs(selectedTechs.filter(t => t !== techName));
    } else {
      setSelectedTechs([...selectedTechs, techName]);
    }
  };

  // Add custom technology
  const handleAddCustom = (e) => {
    e.preventDefault();
    const name = customTechInput.trim();
    if (!name) return;

    // Check if already in combined catalog
    const exists = combinedCatalog.some(t => t.name.toLowerCase() === name.toLowerCase());
    if (exists) {
      setCustomTechInput('');
      return;
    }

    const newTech = {
      name,
      category: activeCategory === 'All' ? 'Programming' : activeCategory,
      description: 'Custom added specialization technology.',
      difficulty: 'Intermediate',
      estTime: '6 Weeks',
    };

    setCustomTechList([...customTechList, newTech]);
    setSelectedTechs([...selectedTechs, name]);
    setActivePreview(name);
    setCustomTechInput('');
  };

  const handleContinue = () => {
    if (selectedTechs.length === 0) {
      setValidationError('Please select at least one technology to personalize your learning path.');
      return;
    }

    // Capture selected technologies data dynamically
    const savedData = selectedTechs.map(name => getTechnologyDetails(name));
    localStorage.setItem('selectedTechnologies', JSON.stringify(selectedTechs));
    localStorage.setItem('selectedTechnologiesDetails', JSON.stringify(savedData));

    navigate('/education/options');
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
        <div className="max-w-7xl w-full space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <Link 
              to="/education/setup" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Form</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight leading-tight">
              Select Your Technologies
            </h1>
            <p className="text-sm text-text-muted leading-relaxed">
              Choose the technologies you want to learn and track. S² Enhance will personalize your roadmap, proofs, tasks, and progress dashboard based on your selection.
            </p>
          </div>

          {/* Validation Alert */}
          {validationError && (
            <div className="max-w-xl mx-auto p-4 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-455 rounded-2xl text-xs flex items-center gap-2.5 animate-shake">
              <span className="font-bold">Error:</span>
              <span>{validationError}</span>
            </div>
          )}

          {/* Middle Body Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* LEFT COLUMN: Technology Catalog list */}
            <div className="lg:col-span-6 glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl flex flex-col justify-between min-h-[560px]">
              
              <div className="space-y-4">
                {/* Search Bar & Category filters */}
                <div className="space-y-3">
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted pointer-events-none">
                      <Search className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-xs text-text-main focus:border-cyan-400/50 focus:outline-none transition-colors"
                      placeholder="Search technologies (e.g. React, C++)..."
                    />
                  </div>

                  {/* Horizontal Category Filters */}
                  <div className="flex gap-1.5 overflow-x-auto pb-2 pr-1 select-none scrollbar-thin">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                          activeCategory === cat
                            ? 'bg-cyan-500/10 border-cyan-400/30 text-cyan-600 dark:text-cyan-400 font-extrabold'
                            : 'border-slate-200 dark:border-white/5 bg-slate-100/20 dark:bg-white/[0.01] hover:bg-slate-100/40 dark:hover:bg-white/[0.02] text-text-muted'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Catalog items list */}
                <div className="max-h-[380px] overflow-y-auto pr-2 custom-scrollbar space-y-2">
                  <AnimatePresence mode="popLayout">
                    {filteredCatalog.map((tech) => {
                      const isSelected = selectedTechs.includes(tech.name);
                      const isActive = activePreview === tech.name;
                      return (
                        <motion.div
                          layout
                          key={tech.name}
                          onClick={() => setActivePreview(tech.name)}
                          className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                            isSelected 
                              ? 'border-cyan-400/80 bg-cyan-500/[0.02]' 
                              : isActive 
                                ? 'border-cyan-400/30 bg-slate-100/30 dark:bg-white/[0.01]' 
                                : 'border-slate-200 dark:border-white/5 hover:bg-slate-100/40 dark:hover:bg-white/[0.01]'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-text-main">{tech.name}</span>
                              <span className={`text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded ${
                                tech.difficulty === 'Beginner' 
                                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-450' 
                                  : tech.difficulty === 'Intermediate' 
                                    ? 'bg-amber-500/10 text-amber-600 dark:text-amber-450' 
                                    : 'bg-indigo-500/10 text-indigo-400'
                              }`}>
                                {tech.difficulty}
                              </span>
                            </div>
                            <p className="text-[11px] text-text-muted truncate max-w-[280px]">{tech.description}</p>
                          </div>

                          <div className="flex items-center gap-3.5">
                            <span className="text-[10px] text-text-muted font-mono">{tech.estTime}</span>
                            
                            {/* Checkbox select */}
                            <div 
                              onClick={(e) => { e.stopPropagation(); handleSelectToggle(tech.name); }}
                              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                                isSelected ? 'bg-cyan-500 border-cyan-500 text-slate-950' : 'border-slate-350 dark:border-white/20'
                              }`}
                            >
                              {isSelected && <span className="font-bold text-xs">✓</span>}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>

              {/* Add Custom technology form */}
              <form onSubmit={handleAddCustom} className="flex gap-2 pt-4 border-t border-slate-200 dark:border-white/5 mt-4">
                <input
                  type="text"
                  value={customTechInput}
                  onChange={(e) => setCustomTechInput(e.target.value)}
                  className="flex-grow bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2.5 text-xs text-text-main placeholder-text-muted focus:border-cyan-400/50 focus:outline-none transition-colors"
                  placeholder="Add custom technology (e.g. Blockchain, Robotics)"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/25 hover:bg-cyan-500/20 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </form>

            </div>

            {/* RIGHT COLUMN: Selection previews & Details panels */}
            <div className="lg:col-span-6 glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl flex flex-col gap-6 justify-between min-h-[560px]">
              
              <div className="space-y-4">
                {/* Active selected chips and count */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider">Selected Stack</h3>
                    <span className="text-[10px] bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 px-2 py-0.5 rounded font-black font-mono">
                      {selectedTechs.length} Selected
                    </span>
                  </div>

                  {/* Selected chips collection */}
                  <div className="flex flex-wrap gap-1.5 max-h-[85px] overflow-y-auto pr-1">
                    {selectedTechs.length === 0 ? (
                      <span className="text-xs text-text-muted italic">No items selected yet. Choose from left catalog.</span>
                    ) : (
                      selectedTechs.map((name) => (
                        <div 
                          key={name}
                          onClick={() => setActivePreview(name)}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                            activePreview === name 
                              ? 'bg-cyan-500/10 border-cyan-400 text-cyan-600 dark:text-cyan-400' 
                              : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-white/5 text-text-muted hover:text-text-main'
                          }`}
                        >
                          <span className="truncate max-w-[120px]">{name}</span>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); handleSelectToggle(name); }}
                            className="text-text-muted hover:text-rose-500 font-extrabold focus:outline-none ml-0.5"
                          >
                            ×
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Technology Details block */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/5">
                  <div className="flex items-center justify-between mb-3.5">
                    <div>
                      <h4 className="text-lg font-black text-text-main font-display leading-tight">{currentDetails.name}</h4>
                      <span className="text-[9px] text-text-muted font-bold uppercase tracking-wider">{currentDetails.category}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-slate-150 dark:bg-slate-800 text-text-muted rounded">
                        {currentDetails.difficulty}
                      </span>
                      <span className="text-[9px] font-bold px-2 py-0.5 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded font-mono">
                        {currentDetails.estTime}
                      </span>
                    </div>
                  </div>

                  {/* Scrollable details panel */}
                  <div className="max-h-[260px] overflow-y-auto pr-1 space-y-3.5 text-xs text-text-muted leading-relaxed">
                    
                    {/* Overview */}
                    <div className="space-y-1">
                      <span className="font-bold text-text-main uppercase tracking-wider text-[10px] block">Overview</span>
                      <p>{currentDetails.overview}</p>
                    </div>

                    {/* What you will learn */}
                    {currentDetails.whatYouWillLearn && (
                      <div className="space-y-1">
                        <span className="font-bold text-text-main uppercase tracking-wider text-[10px] block">What you will learn</span>
                        <ul className="grid grid-cols-2 gap-1 bg-slate-100/50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-slate-200/50 dark:border-white/5">
                          {currentDetails.whatYouWillLearn.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-cyan-500" />
                              <span className="truncate">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Profiles & Proofs required */}
                    <div className="grid grid-cols-2 gap-4">
                      {currentDetails.recommendedProfiles && (
                        <div className="space-y-1">
                          <span className="font-bold text-text-main uppercase tracking-wider text-[10px] block">Recommended Platforms</span>
                          <ul className="space-y-1 font-semibold text-cyan-600 dark:text-cyan-400">
                            {currentDetails.recommendedProfiles.map((prof, idx) => (
                              <li key={idx} className="truncate">• {prof}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {currentDetails.proofsRequired && (
                        <div className="space-y-1">
                          <span className="font-bold text-text-main uppercase tracking-wider text-[10px] block">Proofs Required</span>
                          <ul className="space-y-0.5 italic">
                            {currentDetails.proofsRequired.map((proof, idx) => (
                              <li key={idx} className="truncate">• {proof}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Project practice ideas & Daily task samples */}
                    <div className="grid grid-cols-2 gap-4 pt-1">
                      {currentDetails.projectIdeas && (
                        <div className="space-y-1.5">
                          <span className="font-bold text-text-main uppercase tracking-wider text-[10px] block">Practice Projects</span>
                          <ul className="space-y-1 font-mono text-[10px] text-text-muted">
                            {currentDetails.projectIdeas.map((idea, idx) => (
                              <li key={idx} className="truncate">↳ {idea}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {currentDetails.dailyTasks && (
                        <div className="space-y-1.5">
                          <span className="font-bold text-text-main uppercase tracking-wider text-[10px] block">Daily Task Examples</span>
                          <ul className="space-y-1 font-mono text-[10px] text-text-muted">
                            {currentDetails.dailyTasks.map((task, idx) => (
                              <li key={idx} className="truncate">↳ {task}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                  </div>
                </div>
              </div>

              {/* Card toggle select status */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-text-muted">Currently Active Preview:</span>
                <button
                  type="button"
                  onClick={() => handleSelectToggle(currentDetails.name)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedTechs.includes(currentDetails.name)
                      ? 'bg-rose-500/10 border border-rose-500/20 text-rose-500 hover:bg-rose-500/20'
                      : 'bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/20'
                  }`}
                >
                  {selectedTechs.includes(currentDetails.name) ? 'Deselect Technology' : 'Select Technology'}
                </button>
              </div>

            </div>

          </div>

          {/* Action buttons footer */}
          <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row gap-4">
            <Link to="/education/setup" className="w-full sm:w-1/3">
              <button
                type="button"
                className="w-full inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold border border-cyan-400/20 text-text-muted hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all cursor-pointer"
              >
                Back to Form
              </button>
            </Link>
            <button
              onClick={handleContinue}
              className="w-full sm:w-2/3 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-2 cursor-pointer focus:outline-none"
            >
              <span>Continue</span>
              <ArrowRight className="w-5 h-5 text-slate-955" />
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
