import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Search, ArrowLeft, Clock, Award, Compass, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const dsaSubcourses = [
  // === BASIC ===
  {
    id: "arrays",
    title: "Arrays",
    level: "Basic",
    description: "Practice indexing, prefix sums, Kadane’s algorithm, sorting-based problems, and two-pointer techniques.",
    estimatedTime: "2-3 weeks",
    keywords: ["array", "prefix sum", "kadane", "two pointer", "indexing"]
  },
  {
    id: "strings",
    title: "Strings",
    level: "Basic",
    description: "Master string matching, palindromes, substring problems, and sliding window conversions.",
    estimatedTime: "1-2 weeks",
    keywords: ["string", "palindrome", "substring", "anagram", "sliding window"]
  },
  {
    id: "linked-lists",
    title: "Linked Lists",
    level: "Basic",
    description: "Implement single/double pointer logic, cycles, nodes reversal, and list mergers.",
    estimatedTime: "2 weeks",
    keywords: ["linked list", "singly", "doubly", "pointer", "cycle", "reverse"]
  },
  {
    id: "stacks",
    title: "Stacks",
    level: "Basic",
    description: "Learn LIFO patterns, expression parsing, parentheses matching, and monotonic stacks.",
    estimatedTime: "1-2 weeks",
    keywords: ["stack", "lifo", "parentheses", "expression", "monotonic"]
  },
  {
    id: "queues",
    title: "Queues",
    level: "Basic",
    description: "Learn FIFO layouts, circular queues, deques, and priority queues implementation.",
    estimatedTime: "1 week",
    keywords: ["queue", "fifo", "circular", "deque", "priority"]
  },
  {
    id: "searching",
    title: "Searching",
    level: "Basic",
    description: "Practice linear search, binary search on value range, bounds, and divisions.",
    estimatedTime: "1 week",
    keywords: ["search", "binary search", "bounds", "linear"]
  },
  {
    id: "sorting",
    title: "Sorting",
    level: "Basic",
    description: "Analyze quicksort, mergesort, count-sort, and heap sort bounds.",
    estimatedTime: "2 weeks",
    keywords: ["sort", "quicksort", "mergesort", "heap", "complexity"]
  },
  {
    id: "time-complexity",
    title: "Time and Space Complexity",
    level: "Basic",
    description: "Deduce Big-O, Theta, Omega boundaries, recursion master theorems, and call stacks.",
    estimatedTime: "1 week",
    keywords: ["complexity", "big o", "theta", "omega", "recurrence", "master theorem"]
  },
  {
    id: "stl-cpp",
    title: "STL in C++",
    level: "Basic",
    description: "Operate vectors, lists, sets, maps, queues, iterators, and custom comparators.",
    estimatedTime: "1 week",
    keywords: ["stl", "cpp", "c++", "vector", "set", "map", "containers"]
  },

  // === INTERMEDIATE ===
  {
    id: "recursion",
    title: "Recursion",
    level: "Intermediate",
    description: "Solve dividing tasks, call stacks depth, tree call diagrams, and helper parameters.",
    estimatedTime: "2 weeks",
    keywords: ["recursion", "call stack", "divide and conquer", "trees"]
  },
  {
    id: "backtracking",
    title: "Backtracking",
    level: "Intermediate",
    description: "Learn subsets generation, permutations, sudoku solvers, and N-Queens.",
    estimatedTime: "2 weeks",
    keywords: ["backtracking", "subsets", "sudoku", "queens", "permutations"]
  },
  {
    id: "hashing",
    title: "Hashing",
    level: "Intermediate",
    description: "Implement custom hashes, handles collisions, maps index, and lookup maps.",
    estimatedTime: "1 week",
    keywords: ["hashing", "hashmap", "collisions", "index", "lookup"]
  },
  {
    id: "two-pointers",
    title: "Two Pointers",
    level: "Intermediate",
    description: "Practice opposites, slow-fast runs, cycles detection, and sorted pairs.",
    estimatedTime: "1-2 weeks",
    keywords: ["two pointer", "pointers", "cycles", "pairs", "sorted"]
  },
  {
    id: "sliding-window",
    title: "Sliding Window",
    level: "Intermediate",
    description: "Analyze dynamic sub-array bounds, character repeats, and range maximums.",
    estimatedTime: "2 weeks",
    keywords: ["sliding window", "subarray", "repeat", "range"]
  },
  {
    id: "greedy-algorithms",
    title: "Greedy Algorithms",
    level: "Intermediate",
    description: "Deduce interval schedulings, optimal splits, Huffman trees, and knapsacks.",
    estimatedTime: "2 weeks",
    keywords: ["greedy", "interval", "huffman", "knapsack", "scheduling"]
  },
  {
    id: "trees",
    title: "Trees",
    level: "Intermediate",
    description: "Learn n-ary structures, height calculations, depth tracks, and common paths.",
    estimatedTime: "2 weeks",
    keywords: ["tree", "generic", "height", "depth", "paths"]
  },
  {
    id: "binary-trees",
    title: "Binary Trees",
    level: "Intermediate",
    description: "Implement recursive/iterative traversals (DFS/BFS), views, and node counts.",
    estimatedTime: "2 weeks",
    keywords: ["binary tree", "traversal", "dfs", "bfs", "views", "nodes"]
  },
  {
    id: "binary-search-trees",
    title: "Binary Search Trees",
    level: "Intermediate",
    description: "Master insert, search, delete, predecessor, successor, and self-balancing trees.",
    estimatedTime: "2 weeks",
    keywords: ["bst", "binary search tree", "insert", "delete", "successor"]
  },
  {
    id: "heaps",
    title: "Heaps",
    level: "Intermediate",
    description: "Deduce min/max heaps, heapify array index, and merge k sorted streams.",
    estimatedTime: "2 weeks",
    keywords: ["heap", "minheap", "maxheap", "priority queue", "k sorted"]
  },
  {
    id: "matrix-problems",
    title: "Matrix Problems",
    level: "Intermediate",
    description: "Learn matrix rotations, search space splits, spirals, and traversals.",
    estimatedTime: "1 week",
    keywords: ["matrix", "grid", "2d array", "rotation", "spiral", "search"]
  },

  // === ADVANCED ===
  {
    id: "graphs",
    title: "Graphs",
    level: "Advanced",
    description: "Learn adjacency lists, connectivity metrics, cycles, and topological sorting.",
    estimatedTime: "3 weeks",
    keywords: ["graph", "adjacency list", "cycle", "topological", "dags"]
  },
  {
    id: "graph-traversal",
    title: "Graph Traversal",
    level: "Advanced",
    description: "Master BFS and DFS patterns, bipartiteness, and connected components.",
    estimatedTime: "2 weeks",
    keywords: ["bfs", "dfs", "traversal", "bipartite", "components"]
  },
  {
    id: "shortest-path-algorithms",
    title: "Shortest Path Algorithms",
    level: "Advanced",
    description: "Implement Dijkstra, Bellman-Ford, and Floyd-Warshall path weight loops.",
    estimatedTime: "2 weeks",
    keywords: ["shortest path", "dijkstra", "bellman ford", "floyd warshall"]
  },
  {
    id: "dynamic-programming",
    title: "Dynamic Programming",
    level: "Advanced",
    description: "Optimize recursive states, memoization, bottom-up tabulations, and knapsacks.",
    estimatedTime: "4 weeks",
    keywords: ["dp", "dynamic programming", "memoization", "tabulation", "knapsack"]
  },
  {
    id: "bit-manipulation",
    title: "Bit Manipulation",
    level: "Advanced",
    description: "Manipulate bit operations, masks, power-of-two tests, and subset codes.",
    estimatedTime: "1 week",
    keywords: ["bit", "bitwise", "mask", "xor", "subsets"]
  },
  {
    id: "number-theory",
    title: "Number Theory",
    level: "Advanced",
    description: "Master prime sieves, GCD algorithms, modular inverse, and Fermat's theorems.",
    estimatedTime: "2 weeks",
    keywords: ["math", "primes", "sieve", "gcd", "modular", "fermat"]
  },
  {
    id: "disjoint-set-union",
    title: "Disjoint Set Union",
    level: "Advanced",
    description: "Implement path compression, union by rank, and cycle checks on graphs.",
    estimatedTime: "2 weeks",
    keywords: ["dsu", "union find", "path compression", "sets"]
  },
  {
    id: "tries",
    title: "Tries",
    level: "Advanced",
    description: "Build prefix trees, word search matches, and auto-complete structures.",
    estimatedTime: "2 weeks",
    keywords: ["trie", "prefix tree", "autocomplete", "strings"]
  },
  {
    id: "segment-tree",
    title: "Segment Tree",
    level: "Advanced",
    description: "Construct range query trees, point queries, and lazy propagation runs.",
    estimatedTime: "3 weeks",
    keywords: ["segment tree", "range query", "lazy propagation"]
  },
  {
    id: "binary-indexed-tree",
    title: "Binary Indexed Tree",
    level: "Advanced",
    description: "Implement Fenwick trees for prefix sums and point/range updates.",
    estimatedTime: "2 weeks",
    keywords: ["bit", "fenwick", "prefix sum", "range query"]
  }
];

const categoriesList = ['All', 'Basic', 'Intermediate', 'Advanced'];

export default function DSASubcourses({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  // Search logic executed globally across fields, then filtered by level category
  const searchedSubcourses = dsaSubcourses.filter(sub => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    
    return (
      sub.title.toLowerCase().includes(term) ||
      sub.level.toLowerCase().includes(term) ||
      sub.description.toLowerCase().includes(term) ||
      (sub.keywords && sub.keywords.some(k => k.toLowerCase().includes(term)))
    );
  });

  const filteredSubcourses = activeTab === 'All'
    ? searchedSubcourses
    : searchedSubcourses.filter(sub => sub.level === activeTab);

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
          <div className="mb-8 space-y-3">
            <Link 
              to="/education/course-setup/dsa" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to DSA Main Setup</span>
            </Link>
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight leading-tight">
                  Choose Your <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">DSA Subcourse</span>
                </h1>
                <p className="text-sm text-text-muted max-w-2xl mt-1.5 leading-relaxed">
                  Select the DSA topic you want to improve. Each topic has its own setup, targets, proofs, tasks, streaks, and progress tracking.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-text-muted">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search DSA topics like Arrays, Graphs, DP..."
                  className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-text-main placeholder-text-muted focus:border-cyan-400/50 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Level Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 -mx-4 px-4 scrollbar-none">
            {categoriesList.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 cursor-pointer border ${
                  activeTab === cat
                    ? 'bg-gradient-to-r from-cyan-400 to-teal-400 border-cyan-400 text-slate-950 shadow-md shadow-cyan-500/10'
                    : 'bg-card-bg border-slate-200 dark:border-white/5 text-text-muted hover:text-text-main hover:border-cyan-400/20'
                }`}
              >
                <span>{cat} Level</span>
              </button>
            ))}
          </div>

          {/* Counts Info Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8 text-sm text-text-muted font-semibold bg-slate-100/30 dark:bg-slate-900/30 border border-slate-200/50 dark:border-white/5 rounded-2xl px-5 py-3.5 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>
                {activeTab === 'All' 
                  ? `Showing ${filteredSubcourses.length} topics` 
                  : `Showing ${filteredSubcourses.length} ${activeTab} level topics`}
              </span>
            </div>
            <div className="text-xs text-text-muted/90 bg-slate-100/70 dark:bg-slate-950/60 border border-slate-200 dark:border-white/10 px-3.5 py-1.5 rounded-full shadow-sm">
              <span className="text-cyan-400 font-bold">{dsaSubcourses.length}</span> Subcourses Available
            </div>
          </div>

          {/* Subcourses Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredSubcourses.length > 0 ? (
                filteredSubcourses.map((sub, idx) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2, delay: Math.min(idx * 0.02, 0.2) }}
                    key={sub.id}
                    className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl flex flex-col justify-between hover:border-cyan-400/30 hover:shadow-cyan-500/5 transition-all duration-300 group"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-text-muted font-bold">
                          <Compass className="w-4 h-4 text-cyan-400 animate-spin-slow" />
                          <span>DSA Track</span>
                        </div>
                        <span className={`px-2.5 py-0.5 text-[9px] font-black tracking-wider rounded-full uppercase border ${
                          sub.level === 'Advanced'
                            ? 'text-rose-500 bg-rose-500/10 border-rose-500/25'
                            : sub.level === 'Intermediate'
                              ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
                              : 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
                        }`}>
                          {sub.level}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-text-main tracking-tight font-display group-hover:text-cyan-400 transition-colors duration-250">
                        {sub.title}
                      </h3>
                      
                      <p className="text-xs text-text-muted leading-relaxed min-h-[40px]">
                        {sub.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[10px] text-text-muted font-mono uppercase tracking-wider">
                        <Clock className="w-3.5 h-3.5 text-cyan-500" />
                        <span>{sub.estimatedTime}</span>
                      </div>
                      
                      <button
                        onClick={() => navigate(`/education/dsa-subcourse-setup/${sub.id}`)}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 shadow-md shadow-cyan-500/15 hover:scale-[1.02] hover:shadow-cyan-500/25 transition-all duration-300 cursor-pointer"
                      >
                        Open Setup
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full text-center py-20 space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center mx-auto">
                    <Search className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-text-main">No courses found</h3>
                    <p className="text-sm text-text-muted">
                      No matching courses found. Try another keyword.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>

    </div>
  );
}
