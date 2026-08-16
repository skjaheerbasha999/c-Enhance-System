import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { ArrowLeft, ArrowRight, Check, UploadCloud, Edit, Lock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const dsaSubcourses = [
  // === BASIC ===
  { id: "arrays", title: "Arrays", level: "Basic", description: "Practice indexing, prefix sums, Kadane’s algorithm, sorting-based problems, and two-pointer techniques." },
  { id: "strings", title: "Strings", level: "Basic", description: "Master string matching, palindromes, substring problems, and sliding window conversions." },
  { id: "linked-lists", title: "Linked Lists", level: "Basic", description: "Implement single/double pointer logic, cycles, nodes reversal, and list mergers." },
  { id: "stacks", title: "Stacks", level: "Basic", description: "Learn LIFO patterns, expression parsing, parentheses matching, and monotonic stacks." },
  { id: "queues", title: "Queues", level: "Basic", description: "Learn FIFO layouts, circular queues, deques, and priority queues implementation." },
  { id: "searching", title: "Searching", level: "Basic", description: "Practice linear search, binary search on value range, bounds, and divisions." },
  { id: "sorting", title: "Sorting", level: "Basic", description: "Analyze quicksort, mergesort, count-sort, and heap sort bounds." },
  { id: "time-complexity", title: "Time and Space Complexity", level: "Basic", description: "Deduce Big-O, Theta, Omega boundaries, recursion master theorems, and call stacks." },
  { id: "stl-cpp", title: "STL in C++", level: "Basic", description: "Operate vectors, lists, sets, maps, queues, iterators, and custom comparators." },

  // === INTERMEDIATE ===
  { id: "recursion", title: "Recursion", level: "Intermediate", description: "Solve dividing tasks, call stacks depth, tree call diagrams, and helper parameters." },
  { id: "backtracking", title: "Backtracking", level: "Intermediate", description: "Learn subsets generation, permutations, sudoku solvers, and N-Queens." },
  { id: "hashing", title: "Hashing", level: "Intermediate", description: "Implement custom hashes, handles collisions, maps index, and lookup maps." },
  { id: "two-pointers", title: "Two Pointers", level: "Intermediate", description: "Practice opposites, slow-fast runs, cycles detection, and sorted pairs." },
  { id: "sliding-window", title: "Sliding Window", level: "Intermediate", description: "Analyze dynamic sub-array bounds, character repeats, and range maximums." },
  { id: "greedy-algorithms", title: "Greedy Algorithms", level: "Intermediate", description: "Deduce interval schedulings, optimal splits, Huffman trees, and knapsacks." },
  { id: "trees", title: "Trees", level: "Intermediate", description: "Learn n-ary structures, height calculations, depth tracks, and common paths." },
  { id: "binary-trees", title: "Binary Trees", level: "Intermediate", description: "Implement recursive/iterative traversals (DFS/BFS), views, and node counts." },
  { id: "binary-search-trees", title: "Binary Search Trees", level: "Intermediate", description: "Master insert, search, delete, predecessor, successor, and self-balancing trees." },
  { id: "heaps", title: "Heaps", level: "Intermediate", description: "Deduce min/max heaps, heapify array index, and merge k sorted streams." },
  { id: "matrix-problems", title: "Matrix Problems", level: "Intermediate", description: "Learn matrix rotations, search space splits, spirals, and traversals." },

  // === ADVANCED ===
  { id: "graphs", title: "Graphs", level: "Advanced", description: "Learn adjacency lists, connectivity metrics, cycles, and topological sorting." },
  { id: "graph-traversal", title: "Graph Traversal", level: "Advanced", description: "Master BFS and DFS patterns, bipartiteness, and connected components." },
  { id: "shortest-path-algorithms", title: "Shortest Path Algorithms", level: "Advanced", description: "Implement Dijkstra, Bellman-Ford, and Floyd-Warshall path weight loops." },
  { id: "dynamic-programming", title: "Dynamic Programming", level: "Advanced", description: "Optimize recursive states, memoization, bottom-up tabulations, and knapsacks." },
  { id: "bit-manipulation", title: "Bit Manipulation", level: "Advanced", description: "Manipulate bit operations, masks, power-of-two tests, and subset codes." },
  { id: "number-theory", title: "Number Theory", level: "Advanced", description: "Master prime sieves, GCD algorithms, modular inverse, and Fermat's theorems." },
  { id: "disjoint-set-union", title: "Disjoint Set Union", level: "Advanced", description: "Implement path compression, union by rank, and cycle checks on graphs." },
  { id: "tries", title: "Tries", level: "Advanced", description: "Build prefix trees, word search matches, and auto-complete structures." },
  { id: "segment-tree", title: "Segment Tree", level: "Advanced", description: "Construct range query trees, point queries, and lazy propagation runs." },
  { id: "binary-indexed-tree", title: "Binary Indexed Tree", level: "Advanced", description: "Implement Fenwick trees for prefix sums and point/range updates." }
];

export default function DSASubcourseSetup({ theme, toggleTheme }) {
  const { subcourseId } = useParams();
  const navigate = useNavigate();

  const [mainCourseSetup, setMainCourseSetup] = useState(null);
  const [proofFileName, setProofFileName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [dragActive, setDragActive] = useState(false);

  // Dynamic configuration lookup
  const selectedSubcourse = dsaSubcourses.find(item => item.id === subcourseId);

  // Subcourse specific states
  const [formFields, setFormFields] = useState({
    practiceSheetLink: '',
    notesLink: '',
    solvedProblemsInSubcourse: '',
    targetProblemsInSubcourse: '',
    dailyTarget: '2',
    weeklyRevisionTarget: '1'
  });

  useEffect(() => {
    const rawMain = localStorage.getItem('mainCourseSetup');
    if (rawMain) {
      try {
        setMainCourseSetup(JSON.parse(rawMain));
      } catch (err) {
        console.error("Error parsing mainCourseSetup", err);
      }
    }

    const rawSubcourses = localStorage.getItem('dsaSubcourseSetups');
    if (rawSubcourses) {
      try {
        const setups = JSON.parse(rawSubcourses);
        if (setups && setups[subcourseId]) {
          const subData = setups[subcourseId].subcourseData;
          if (subData) {
            setFormFields({
              practiceSheetLink: subData.practiceSheetLink || '',
              notesLink: subData.notesLink || '',
              solvedProblemsInSubcourse: subData.solvedProblemsInSubcourse || '',
              targetProblemsInSubcourse: subData.targetProblemsInSubcourse || '',
              dailyTarget: subData.dailyTarget || '2',
              weeklyRevisionTarget: subData.weeklyRevisionTarget || '1'
            });
            if (subData.proof) {
              setProofFileName(subData.proof);
            }
          }
        }
      } catch (err) {
        console.error("Error parsing dsaSubcourseSetups", err);
      }
    }
  }, [subcourseId]);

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

  if (!selectedSubcourse) {
    return (
      <div className="min-h-screen bg-main-bg text-text-main flex flex-col items-center justify-center font-sans">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <div className="text-center p-8 glass rounded-3xl border border-slate-200 dark:border-cyan-400/10 bg-card-bg shadow-xl max-w-md mx-auto">
          <h2 className="text-2xl font-extrabold text-text-main font-display">Subcourse not found</h2>
          <p className="text-sm text-text-muted mt-2 leading-relaxed">The requested subcourse ID does not exist in our curriculum map.</p>
          <Link to="/education/dsa-subcourses" className="mt-6 inline-block px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 rounded-xl text-xs font-bold shadow-lg shadow-cyan-500/15">
            Back to Subcourses
          </Link>
        </div>
      </div>
    );
  }

  // Pre-verification: mainCourseSetup must exist and must be DSA setup
  const isMainSetupValid = mainCourseSetup && mainCourseSetup.courseId === "dsa";

  if (!isMainSetupValid) {
    return (
      <div className="min-h-screen bg-main-bg text-text-main flex flex-col items-center justify-center font-sans">
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <div className="text-center p-8 glass rounded-3xl border border-slate-200 dark:border-cyan-400/10 bg-card-bg shadow-xl max-w-md mx-auto space-y-4">
          <h2 className="text-2xl font-extrabold text-text-main font-display">DSA Main Setup Required</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Please complete DSA Main Course Setup first. Profile links will be inherited automatically from the parent configuration.
          </p>
          <button 
            onClick={() => navigate('/education/course-setup/dsa')}
            className="mt-6 inline-block px-6 py-3 bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-950 rounded-xl text-xs font-bold shadow-lg shadow-cyan-500/15 cursor-pointer hover:scale-[1.01] transition-transform"
          >
            Complete DSA Main Setup
          </button>
        </div>
      </div>
    );
  }

  const validateAndSubmit = (e) => {
    e.preventDefault();

    const isValid = 
      formFields.practiceSheetLink.trim() !== '' ||
      formFields.notesLink.trim() !== '' ||
      formFields.solvedProblemsInSubcourse.trim() !== '' ||
      formFields.targetProblemsInSubcourse.trim() !== '' ||
      proofFileName !== '';

    if (!isValid) {
      setErrorMsg("Please add at least one practice link, notes link, solved count, target, or proof to continue.");
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Retrieve previous subcourse setups
    const existingSetups = JSON.parse(localStorage.getItem('dsaSubcourseSetups')) || {};

    // Save as dynamic keyed map
    existingSetups[subcourseId] = {
      parentCourseId: "dsa",
      parentCourseTitle: "Data Structures & Algorithms",
      subcourseId: subcourseId,
      subcourseTitle: selectedSubcourse.title,
      level: selectedSubcourse.level,
      inheritedMainCourseData: mainCourseSetup,
      subcourseData: {
        practiceSheetLink: formFields.practiceSheetLink,
        notesLink: formFields.notesLink,
        solvedProblemsInSubcourse: formFields.solvedProblemsInSubcourse,
        targetProblemsInSubcourse: formFields.targetProblemsInSubcourse,
        dailyTarget: formFields.dailyTarget,
        weeklyRevisionTarget: formFields.weeklyRevisionTarget,
        proof: proofFileName || ''
      },
      submittedAt: new Date().toISOString()
    };

    localStorage.setItem('dsaSubcourseSetups', JSON.stringify(existingSetups));
    localStorage.setItem('activeDSASubcourse', subcourseId);
    
    // Save Gamified Points / Streaks
    const currentXP = parseInt(localStorage.getItem('s2_xp_earned') || '15', 10);
    localStorage.setItem('s2_xp_earned', (currentXP + 20).toString());
    const currentStreak = parseInt(localStorage.getItem('s2_streak_count') || '1', 10);
    localStorage.setItem('s2_streak_count', (currentStreak + 1).toString());

    navigate('/skill-dashboard');
  };

  const title = selectedSubcourse.title;
  const inheritedData = mainCourseSetup.formData || {};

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
              to="/education/dsa-subcourses" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Subcourses List</span>
            </Link>
            <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight leading-tight">
              Setup <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">{title} Setup</span>
            </h1>
            <p className="text-sm text-text-muted">
              Configure parameters specific to the {title} module. Coding handles are loaded below automatically.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Inherited DSA Profiles Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 pb-3">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <h3 className="text-sm font-extrabold text-text-main font-display">Inherited DSA Profiles</h3>
                  </div>
                  
                  <button
                    onClick={() => navigate('/education/course-setup/dsa')}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-600 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    <Edit className="w-3 h-3" />
                    <span>Edit Links</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Render standard coding links */}
                  {[
                    { label: "LeetCode Profile", val: inheritedData.leetcode },
                    { label: "CodeChef Profile", val: inheritedData.codechef },
                    { label: "Codeforces Profile", val: inheritedData.codeforces },
                    { label: "HackerRank Profile", val: inheritedData.hackerrank },
                    { label: "GeeksforGeeks Profile", val: inheritedData.geeksforgeeks },
                    { label: "GitHub Repository", val: inheritedData.github },
                    { label: "Current Total Solved Problems", val: inheritedData.solvedProblems },
                    { label: "Current Rating", val: inheritedData.highestRating }
                  ].map((field) => {
                    if (!field.val) return null;
                    return (
                      <div key={field.label} className="space-y-1">
                        <span className="block text-[10px] font-bold text-text-muted uppercase tracking-wider">{field.label}</span>
                        <div className="text-xs text-text-main font-mono bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 rounded-lg p-2.5 break-all flex items-center gap-1.5 select-all">
                          <CheckCircle className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                          <span>{field.val}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Subcourse Form Card */}
            <div className="lg:col-span-7">
              <div className="glass rounded-3xl p-6 md:p-8 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl">
                
                <form onSubmit={validateAndSubmit} className="space-y-6">
                  <h3 className="text-xs font-black text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">
                    {title} Setup Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Practice Sheet Link */}
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                        {title} Practice Sheet Link
                      </label>
                      <input 
                        type="text" 
                        placeholder={`e.g. https://leetcode.com/tag/${title.toLowerCase().replace(' ', '-')}`} 
                        value={formFields.practiceSheetLink}
                        onChange={(e) => setFormFields({...formFields, practiceSheetLink: e.target.value})}
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-all" 
                      />
                    </div>

                    {/* Notes Link */}
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                        {title} Notes Link
                      </label>
                      <input 
                        type="text" 
                        placeholder={`Google Drive link, Notion link, or GitHub wiki notes for ${title}`} 
                        value={formFields.notesLink}
                        onChange={(e) => setFormFields({...formFields, notesLink: e.target.value})}
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-all" 
                      />
                    </div>

                    {/* Solved Problems in this Subcourse */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                        Current Solved Problems In {title}
                      </label>
                      <input 
                        type="number" 
                        placeholder="e.g. 10" 
                        value={formFields.solvedProblemsInSubcourse}
                        onChange={(e) => setFormFields({...formFields, solvedProblemsInSubcourse: e.target.value})}
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-all" 
                      />
                    </div>

                    {/* Target Problems in this Subcourse */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                        Target Problems For {title}
                      </label>
                      <input 
                        type="number" 
                        placeholder="e.g. 50" 
                        value={formFields.targetProblemsInSubcourse}
                        onChange={(e) => setFormFields({...formFields, targetProblemsInSubcourse: e.target.value})}
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-all" 
                      />
                    </div>

                    {/* Daily Target */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                        Daily {title} Problem Target
                      </label>
                      <input 
                        type="number" 
                        value={formFields.dailyTarget}
                        onChange={(e) => setFormFields({...formFields, dailyTarget: e.target.value})}
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-all" 
                      />
                    </div>

                    {/* Weekly Revision Target */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                        Weekly Revision Target
                      </label>
                      <input 
                        type="number" 
                        value={formFields.weeklyRevisionTarget}
                        onChange={(e) => setFormFields({...formFields, weeklyRevisionTarget: e.target.value})}
                        className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:border-cyan-400/50 focus:outline-none transition-all" 
                      />
                    </div>
                  </div>

                  {/* Drag and Drop File Verification */}
                  <div className="space-y-2 pt-2">
                    <label className="block text-xs font-bold text-text-muted uppercase tracking-wider border-b border-slate-200 dark:border-white/5 pb-2">
                      {title} Verification File Proof
                    </label>
                    <p className="text-[10px] text-text-muted leading-relaxed italic">
                      Accepted proofs: Solved problems screenshot, GitHub repository screenshot, Notes screenshot, Coding profile screenshot, Contest screenshot.
                    </p>
                    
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
                          <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-550 dark:text-emerald-400 flex items-center justify-center">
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
                          <div className="text-sm font-semibold text-text-main">Drag & drop your verification screenshot here</div>
                          <label htmlFor="proof-upload" className="px-4 py-2 rounded-xl bg-cyan-500/10 text-cyan-650 dark:text-cyan-400 border border-cyan-500/25 hover:bg-cyan-500/20 text-xs font-bold transition-all cursor-pointer inline-block mt-2">Upload Proof File</label>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submission triggers */}
                  <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex gap-4">
                    <button
                      type="button"
                      onClick={() => navigate('/education/dsa-subcourses')}
                      className="flex-1 inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-bold border border-cyan-400/20 text-text-muted hover:text-text-main hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all duration-300 cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-grow inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-teal-400 to-cyan-500 shadow-lg shadow-cyan-500/25 hover:scale-[1.01] hover:shadow-cyan-500/40 transition-all duration-300 gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <span>Save & Complete Subcourse Setup</span>
                      <ArrowRight className="w-4.5 h-4.5 text-slate-950" />
                    </button>
                  </div>

                </form>

              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
