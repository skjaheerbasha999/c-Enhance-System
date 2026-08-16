import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Search, ArrowLeft, Terminal, Layout, Cpu, Database, Cloud, Shield, Smartphone, Infinity as InfinityIcon, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Complete list of 163 B.Tech courses categorized by sector
const coursesData = [
  // ==================== CODING (20 courses) ====================
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    category: "Coding",
    level: "Advanced",
    description: "Master arrays, linked lists, trees, graphs, and dynamic programming for coding interviews.",
    keywords: ["dsa", "coding", "algorithms", "problem solving", "structures", "cpp", "java", "python"]
  },
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    category: "Coding",
    level: "Advanced",
    description: "Optimize logic and solve complex mathematical and algorithmic challenges on Codeforces/CodeChef.",
    keywords: ["cp", "coding", "competitive", "problem solving", "codeforces", "codechef", "hackerrank"]
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    category: "Coding",
    level: "Beginner",
    description: "Develop logical thinking, trace code, and construct algorithmic solutions systematically.",
    keywords: ["logic", "coding", "problem solving", "thinking", "puzzles", "aptitude"]
  },
  {
    id: "c-programming",
    title: "C Programming",
    category: "Coding",
    level: "Beginner",
    description: "Learn the fundamentals of programming, including pointers, structures, and memory management in C.",
    keywords: ["c", "coding", "basics", "pointer", "syntax", "procedural"]
  },
  {
    id: "cpp",
    title: "C++",
    category: "Coding",
    level: "Beginner",
    description: "Master standard C++ programming, memory management, pointers, and low-level control structures.",
    keywords: ["cpp", "c++", "coding", "oop", "pointers", "stl"]
  },
  {
    id: "java",
    title: "Java",
    category: "Coding",
    level: "Beginner",
    description: "Understand object-oriented programming, garbage collection, and JVM concepts with Java.",
    keywords: ["java", "coding", "oop", "backend", "classes", "jvm"]
  },
  {
    id: "python",
    title: "Python",
    category: "Coding",
    level: "Beginner",
    description: "Learn clean syntax, scripts, and general-purpose development using Python.",
    keywords: ["python", "coding", "scripting", "basics", "modules"]
  },
  {
    id: "javascript",
    title: "JavaScript",
    category: "Coding",
    level: "Intermediate",
    description: "Build dynamic behaviors and learn asynchronous execution, DOM manipulation, and ES6+ features.",
    keywords: ["javascript", "js", "coding", "web", "frontend", "async"]
  },
  {
    id: "typescript",
    title: "TypeScript",
    category: "Coding",
    level: "Intermediate",
    description: "Add static types to JavaScript to build highly maintainable and robust codebases.",
    keywords: ["typescript", "ts", "coding", "web", "frontend", "types", "interfaces"]
  },
  {
    id: "oop-coding",
    title: "Object Oriented Programming",
    category: "Coding",
    level: "Intermediate",
    description: "Learn encapsulation, inheritance, polymorphism, and core OOP design patterns.",
    keywords: ["oop", "classes", "objects", "design patterns", "coding", "abstraction"]
  },
  {
    id: "recursion",
    title: "Recursion",
    category: "Coding",
    level: "Intermediate",
    description: "Understand call stacks, base cases, and solving complex problems with divide-and-conquer.",
    keywords: ["recursion", "coding", "math", "algorithms", "stack"]
  },
  {
    id: "backtracking",
    title: "Backtracking",
    category: "Coding",
    level: "Advanced",
    description: "Solve constraint satisfaction problems like N-Queens, Sudoku, and subset generation.",
    keywords: ["backtracking", "coding", "algorithms", "recursion", "dfs"]
  },
  {
    id: "greedy-algorithms",
    title: "Greedy Algorithms",
    category: "Coding",
    level: "Intermediate",
    description: "Make locally optimal choices at each stage to find global optimums for sorting and optimization.",
    keywords: ["greedy", "coding", "algorithms", "optimization", "huffman"]
  },
  {
    id: "dynamic-programming",
    title: "Dynamic Programming",
    category: "Coding",
    level: "Advanced",
    description: "Optimize recursive solutions using memoization and tabular bottom-up approaches.",
    keywords: ["dp", "dynamic programming", "coding", "algorithms", "optimization", "memoization"]
  },
  {
    id: "graph-algorithms",
    title: "Graph Algorithms",
    category: "Coding",
    level: "Advanced",
    description: "Learn Breadth-First Search, Depth-First Search, Dijkstra's, Minimum Spanning Trees, and routing.",
    keywords: ["graphs", "coding", "algorithms", "bfs", "dfs", "dijkstra", "mst"]
  },
  {
    id: "tree-algorithms",
    title: "Tree Algorithms",
    category: "Coding",
    level: "Intermediate",
    description: "Master tree traversals, Binary Search Trees, AVL trees, Segments, and Trie data structures.",
    keywords: ["trees", "coding", "algorithms", "bst", "trie", "avl", "segment"]
  },
  {
    id: "sorting-searching",
    title: "Sorting and Searching",
    category: "Coding",
    level: "Beginner",
    description: "Implement binary search, quicksort, mergesort, heapsort, and standard searching methods.",
    keywords: ["sorting", "searching", "coding", "algorithms", "binary search", "bubble", "quick", "merge"]
  },
  {
    id: "bit-manipulation",
    title: "Bit Manipulation",
    category: "Coding",
    level: "Intermediate",
    description: "Manipulate binary bits directly for fast mathematical operations and space-saving flags.",
    keywords: ["bits", "binary", "coding", "algorithms", "bitwise", "and", "or", "xor"]
  },
  {
    id: "number-theory",
    title: "Number Theory",
    category: "Coding",
    level: "Advanced",
    description: "Study prime numbers, modular arithmetic, GCD, and cryptography-related calculations.",
    keywords: ["math", "primes", "modular", "coding", "algorithms", "sieve", "gcd"]
  },
  {
    id: "stl-cpp",
    title: "STL in C++",
    category: "Coding",
    level: "Intermediate",
    description: "Utilize containers, vectors, maps, queues, stacks, and algorithms in C++ STL.",
    keywords: ["stl", "cpp", "c++", "coding", "vectors", "maps", "containers", "templates"]
  },

  // ==================== DEVELOPMENT (26 courses) ====================
  {
    id: "full-stack-development",
    title: "Full Stack Development",
    category: "Development",
    level: "Advanced",
    description: "Build complete client-server architectures with database integration, state management, and production pipelines.",
    keywords: ["full-stack", "full stack", "web", "development", "react", "node", "express", "database", "mongodb", "mysql"]
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    category: "Development",
    level: "Intermediate",
    description: "Develop interactive, responsive client-side user interfaces using modern layouts and scripts.",
    keywords: ["frontend", "web", "development", "react", "html", "css", "js", "javascript"]
  },
  {
    id: "backend-development",
    title: "Backend Development",
    category: "Development",
    level: "Intermediate",
    description: "Create scalable server engines, handle business logic, database queries, and secure API gateways.",
    keywords: ["backend", "web", "development", "node", "express", "api", "database", "sql", "nosql"]
  },
  {
    id: "web-development",
    title: "Web Development",
    category: "Development",
    level: "Beginner",
    description: "Learn fundamental web architectures, domains, HTTP cycles, and code responsive pages.",
    keywords: ["web", "development", "html", "css", "basics", "internet", "hosting"]
  },
  {
    id: "mern-stack",
    title: "MERN Stack",
    category: "Development",
    level: "Advanced",
    description: "Construct modern JavaScript full-stack apps with MongoDB, Express, React, and Node.js.",
    keywords: ["mern", "react", "node", "mongodb", "express", "development", "javascript", "db"]
  },
  {
    id: "html",
    title: "HTML",
    category: "Development",
    level: "Beginner",
    description: "Structure standard compliant documents using modern semantic HTML5 and tag structures.",
    keywords: ["html", "web", "development", "markup", "basics", "semantic"]
  },
  {
    id: "css",
    title: "CSS",
    category: "Development",
    level: "Beginner",
    description: "Format visual elements, responsive grids, flexbox alignments, animations, and typography layouts.",
    keywords: ["css", "web", "development", "styling", "layout", "flexbox", "grid"]
  },
  {
    id: "react-js",
    title: "React.js",
    category: "Development",
    level: "Intermediate",
    description: "Build reusable UI components, manage state hooks, handle side effects, and optimize virtual DOMs.",
    keywords: ["react", "react.js", "frontend", "web", "development", "javascript", "components", "hooks", "state"]
  },
  {
    id: "next-js",
    title: "Next.js",
    category: "Development",
    level: "Advanced",
    description: "Implement server-side rendering, static generation, API routes, and optimized routing setups.",
    keywords: ["next.js", "nextjs", "react", "frontend", "web", "development", "ssr", "ssg", "routing"]
  },
  {
    id: "tailwind-css",
    title: "Tailwind CSS",
    category: "Development",
    level: "Beginner",
    description: "Implement utility-first CSS classes directly in your markup to build premium custom components fast.",
    keywords: ["tailwind", "css", "web", "styling", "development", "utility-first"]
  },
  {
    id: "bootstrap",
    title: "Bootstrap",
    category: "Development",
    level: "Beginner",
    description: "Utilize pre-styled grids, layouts, buttons, and theme templates for rapid page mockups.",
    keywords: ["bootstrap", "css", "web", "styling", "development", "grid"]
  },
  {
    id: "node-js",
    title: "Node.js",
    category: "Development",
    level: "Intermediate",
    description: "Run backend server processes, handle filesystems, and control asynchronous events in JavaScript.",
    keywords: ["node", "nodejs", "backend", "javascript", "development", "v8", "runtime"]
  },
  {
    id: "express-js",
    title: "Express.js",
    category: "Development",
    level: "Intermediate",
    description: "Code routing middleware, parse JSON payloads, and configure HTTP server handlers.",
    keywords: ["express", "expressjs", "backend", "javascript", "development", "routing", "middleware"]
  },
  {
    id: "mongodb",
    title: "MongoDB",
    category: "Development",
    level: "Intermediate",
    description: "Design flexible document collections, indexing methods, and aggregate queries using MongoDB.",
    keywords: ["mongodb", "nosql", "database", "backend", "development", "collections", "mongoose"]
  },
  {
    id: "mysql",
    title: "MySQL",
    category: "Development",
    level: "Intermediate",
    description: "Define schemas, manage relational tables, perform joins, and optimize indexes.",
    keywords: ["mysql", "sql", "database", "relational", "development", "tables"]
  },
  {
    id: "postgresql",
    title: "PostgreSQL",
    category: "Development",
    level: "Advanced",
    description: "Deploy heavy-duty relational databases with advanced query plans and ACID standards.",
    keywords: ["postgresql", "postgres", "sql", "database", "relational", "pg"]
  },
  {
    id: "firebase-dev",
    title: "Firebase",
    category: "Development",
    level: "Intermediate",
    description: "Integrate Realtime Databases, Firebase Auth, cloud firestore, and backend functions easily.",
    keywords: ["firebase", "firestore", "nosql", "database", "cloud", "backend", "development"]
  },
  {
    id: "rest-api",
    title: "REST API",
    category: "Development",
    level: "Intermediate",
    description: "Design standard stateless HTTP APIs with proper endpoints, methods, and status codes.",
    keywords: ["rest", "api", "backend", "http", "development", "endpoints"]
  },
  {
    id: "authentication-system",
    title: "Authentication System",
    category: "Development",
    level: "Intermediate",
    description: "Create secure sign-ups, logins, password hashing, hashing algorithms, and session managers.",
    keywords: ["auth", "authentication", "login", "backend", "development", "sessions", "cookies"]
  },
  {
    id: "jwt-authentication",
    title: "JWT Authentication",
    category: "Development",
    level: "Advanced",
    description: "Secure cross-domain API communications using signed JSON Web Tokens for authorization.",
    keywords: ["jwt", "token", "authentication", "security", "backend", "auth", "tokenization"]
  },
  {
    id: "api-integration",
    title: "API Integration",
    category: "Development",
    level: "Intermediate",
    description: "Interact with external JSON APIs, parse replies, handle errors, and manage application state.",
    keywords: ["api", "integration", "frontend", "fetch", "axios", "endpoints"]
  },
  {
    id: "portfolio-development",
    title: "Portfolio Development",
    category: "Development",
    level: "Beginner",
    description: "Structure personal developer profiles, list works, detail experiences, and share contacts.",
    keywords: ["portfolio", "resume", "web", "frontend", "development", "github-pages"]
  },
  {
    id: "crud-applications",
    title: "CRUD Applications",
    category: "Development",
    level: "Intermediate",
    description: "Program primary Create, Read, Update, Delete forms with interactive table dashboards.",
    keywords: ["crud", "applications", "full stack", "development", "database"]
  },
  {
    id: "deployment-dev",
    title: "Deployment",
    category: "Development",
    level: "Intermediate",
    description: "Deploy frontend pages, cloud build tools, and backend server targets to production.",
    keywords: ["deployment", "hosting", "web", "development", "production", "builds"]
  },

  // ==================== AI / ML (18 courses) ====================
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    category: "AI / ML",
    level: "Intermediate",
    description: "Study heuristic searches, games minimax algorithms, logic syntax, and reasoning systems.",
    keywords: ["ai", "artificial intelligence", "logic", "agents", "heuristics", "games"]
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    category: "AI / ML",
    level: "Intermediate",
    description: "Train models using structured dataset features, handling classification and regression problems.",
    keywords: ["ml", "machine learning", "regression", "classification", "scikit-learn", "algorithms"]
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    category: "AI / ML",
    level: "Advanced",
    description: "Build neural network layers, custom activation parameters, and optimize weight matrices.",
    keywords: ["dl", "deep learning", "neural networks", "ai", "mlp", "backpropagation"]
  },
  {
    id: "natural-language-processing",
    title: "Natural Language Processing",
    category: "AI / ML",
    level: "Advanced",
    description: "Process text strings, construct tokenizers, and configure sequence transformers.",
    keywords: ["nlp", "text", "transformers", "language", "ai", "bert", "gpt", "tokenization"]
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    category: "AI / ML",
    level: "Advanced",
    description: "Classify visual pixels, configure convolutional layers, and detect objects in images.",
    keywords: ["cv", "vision", "images", "cnn", "ai", "opencv", "yolo"]
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    category: "AI / ML",
    level: "Advanced",
    description: "Configure Large Language Models, learn diffusion patterns, and build AI agents.",
    keywords: ["genai", "llm", "generative", "diffusion", "ai", "rag", "agents"]
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    category: "AI / ML",
    level: "Beginner",
    description: "Learn zero-shot, few-shot prompts, configure context boundaries, and direct LLMs.",
    keywords: ["prompts", "gpt", "llm", "ai", "engineering", "system-prompt"]
  },
  {
    id: "supervised-learning",
    title: "Supervised Learning",
    category: "AI / ML",
    level: "Intermediate",
    description: "Analyze labeled inputs using regression lines, decision trees, and random forests.",
    keywords: ["supervised", "ml", "labeled", "regression", "classification", "trees"]
  },
  {
    id: "unsupervised-learning",
    title: "Unsupervised Learning",
    category: "AI / ML",
    level: "Intermediate",
    description: "Group records, identify core distributions, and scale parameters using PCA.",
    keywords: ["unsupervised", "clustering", "pca", "ml", "k-means"]
  },
  {
    id: "regression",
    title: "Regression",
    category: "AI / ML",
    level: "Beginner",
    description: "Train models to forecast numeric continuous values using mathematical cost optimizers.",
    keywords: ["regression", "math", "ml", "prediction", "linear", "loss"]
  },
  {
    id: "classification",
    title: "Classification",
    category: "AI / ML",
    level: "Beginner",
    description: "Separate categorical values using sigmoid boundaries, support vectors, and forests.",
    keywords: ["classification", "ml", "predict", "labels", "binary", "logistic"]
  },
  {
    id: "clustering",
    title: "Clustering",
    category: "AI / ML",
    level: "Intermediate",
    description: "Group elements by distance using K-Means, DBScan, and hierarchical trees.",
    keywords: ["clustering", "kmeans", "dbscan", "ml", "groups", "unsupervised"]
  },
  {
    id: "neural-networks",
    title: "Neural Networks",
    category: "AI / ML",
    level: "Advanced",
    description: "Connect multi-layered networks, configure backpropagation formulas, and prevent overfitting.",
    keywords: ["neural", "networks", "ann", "backpropagation", "ai", "layers", "weights"]
  },
  {
    id: "tensorflow",
    title: "TensorFlow",
    category: "AI / ML",
    level: "Advanced",
    description: "Deploy deep network structures using Google's open-source library TensorFlow.",
    keywords: ["tensorflow", "tf", "dl", "python", "neural", "keras"]
  },
  {
    id: "pytorch",
    title: "PyTorch",
    category: "AI / ML",
    level: "Advanced",
    description: "Write dynamic networks and optimize model tensors easily with PyTorch.",
    keywords: ["pytorch", "torch", "dl", "python", "neural", "tensors"]
  },
  {
    id: "scikit-learn",
    title: "Scikit-learn",
    category: "AI / ML",
    level: "Intermediate",
    description: "Preprocess data features, divide arrays, and train basic algorithms in Python.",
    keywords: ["scikit", "sklearn", "ml", "python", "preprocessing"]
  },
  {
    id: "model-evaluation",
    title: "Model Evaluation",
    category: "AI / ML",
    level: "Intermediate",
    description: "Assess accuracy scores, precision curves, recall levels, and validation runs.",
    keywords: ["evaluation", "metrics", "f1", "validation", "ml", "accuracy", "cross-validation"]
  },
  {
    id: "ai-project-building",
    title: "AI Project Building",
    category: "AI / ML",
    level: "Intermediate",
    description: "Design end-to-end applications integrating ML models into simple web forms.",
    keywords: ["ai", "projects", "ml", "deployment", "integration", "full-stack"]
  },

  // ==================== DATA SCIENCE (17 courses) ====================
  {
    id: "data-science",
    title: "Data Science",
    category: "Data Science",
    level: "Intermediate",
    description: "Combine statistics, programming, and sector expertise to extract meaningful insights from data.",
    keywords: ["data", "science", "statistics", "analysis", "pandas", "python"]
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    category: "Data Science",
    level: "Beginner",
    description: "Inspect, clean, and summarize datasets to discover patterns and support business decisions.",
    keywords: ["analysis", "data", "insights", "exploration", "summaries"]
  },
  {
    id: "python-data-science",
    title: "Python for Data Science",
    category: "Data Science",
    level: "Beginner",
    description: "Apply general Python scripting structure to data ingestion, arrays, and analysis.",
    keywords: ["python", "science", "pandas", "numpy", "jupyter", "notebooks"]
  },
  {
    id: "pandas",
    title: "Pandas",
    category: "Data Science",
    level: "Intermediate",
    description: "Manipulate structured data tables, merge disparate frames, and compute aggregations.",
    keywords: ["pandas", "dataframes", "python", "manipulation", "series"]
  },
  {
    id: "numpy",
    title: "NumPy",
    category: "Data Science",
    level: "Beginner",
    description: "Learn memory-efficient vector arrays, mathematical operations, and matrix slicing in Python.",
    keywords: ["numpy", "arrays", "python", "math", "vectors", "matrices"]
  },
  {
    id: "matplotlib",
    title: "Matplotlib",
    category: "Data Science",
    level: "Beginner",
    description: "Create static, animated, and interactive visualizations in Python with subplots.",
    keywords: ["matplotlib", "plots", "python", "visualization", "charts"]
  },
  {
    id: "seaborn",
    title: "Seaborn",
    category: "Data Science",
    level: "Intermediate",
    description: "Render elegant statistical visuals, distributions, and relationship trends in Python.",
    keywords: ["seaborn", "charts", "python", "visualization", "graphics"]
  },
  {
    id: "power-bi",
    title: "Power BI",
    category: "Data Science",
    level: "Intermediate",
    description: "Connect business databases, model schemas, and build interactive executive dashboards.",
    keywords: ["powerbi", "bi", "dashboards", "business", "microsoft", "dax"]
  },
  {
    id: "excel",
    title: "Excel",
    category: "Data Science",
    level: "Beginner",
    description: "Master logical functions, sorting tables, pivot views, and simple data models.",
    keywords: ["excel", "spreadsheets", "pivot", "formulas", "vlookup", "sheets"]
  },
  {
    id: "sql-data-analysis",
    title: "SQL for Data Analysis",
    category: "Data Science",
    level: "Intermediate",
    description: "Write queries using groupings, aggregate limits, subqueries, and window partitions.",
    keywords: ["sql", "queries", "analysis", "joins", "group-by", "aggregates"]
  },
  {
    id: "data-cleaning",
    title: "Data Cleaning",
    category: "Data Science",
    level: "Intermediate",
    description: "Address missing values, fix bad formats, standardize texts, and remove outliers.",
    keywords: ["cleaning", "wrangling", "outliers", "nulls", "imputation"]
  },
  {
    id: "data-visualization",
    title: "Data Visualization",
    category: "Data Science",
    level: "Beginner",
    description: "Communicate findings effectively through customized, readable plots and charts.",
    keywords: ["visualization", "charts", "graphs", "dashboard", "storytelling"]
  },
  {
    id: "exploratory-data-analysis",
    title: "Exploratory Data Analysis",
    category: "Data Science",
    level: "Intermediate",
    description: "Generate summary tables and correlation heatmaps to understand datasets.",
    keywords: ["eda", "exploratory", "correlations", "patterns", "statistics"]
  },
  {
    id: "statistics-data-science",
    title: "Statistics for Data Science",
    category: "Data Science",
    level: "Intermediate",
    description: "Understand probability concepts, hypothesis testing, confidence bands, and distributions.",
    keywords: ["statistics", "math", "probability", "hypothesis", "p-value", "z-score"]
  },
  {
    id: "dashboard-building",
    title: "Dashboard Building",
    category: "Data Science",
    level: "Intermediate",
    description: "Structure interactive visual reports using modern analytics applications.",
    keywords: ["dashboard", "visuals", "powerbi", "tableau", "insights"]
  },
  {
    id: "kaggle-practice",
    title: "Kaggle Practice",
    category: "Data Science",
    level: "Intermediate",
    description: "Solve dataset challenges, write Kaggle kernels, and learn from global data communities.",
    keywords: ["kaggle", "competitions", "datasets", "notebooks", "kernels"]
  },
  {
    id: "business-analytics",
    title: "Business Analytics",
    category: "Data Science",
    level: "Intermediate",
    description: "Leverage data science insights to guide marketing, product design, and revenue plans.",
    keywords: ["business", "analytics", "decisions", "strategy", "metrics"]
  },

  // ==================== CLOUD (15 courses) ====================
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    category: "Cloud",
    level: "Beginner",
    description: "Learn cloud infrastructure models, SaaS/PaaS/IaaS structures, and virtualization layers.",
    keywords: ["cloud", "computing", "network", "virtualization", "infrastructure", "deployment"]
  },
  {
    id: "aws",
    title: "AWS",
    category: "Cloud",
    level: "Intermediate",
    description: "Build server environments and file storage buckets using Amazon Web Services consoles.",
    keywords: ["aws", "amazon", "cloud", "ec2", "s3", "iam", "deployment"]
  },
  {
    id: "microsoft-azure",
    title: "Microsoft Azure",
    category: "Cloud",
    level: "Intermediate",
    description: "Configure Virtual Machines, Blob storages, and resource groups in Microsoft Azure.",
    keywords: ["azure", "microsoft", "cloud", "vms", "storage", "deployment"]
  },
  {
    id: "google-cloud-platform",
    title: "Google Cloud Platform",
    category: "Cloud",
    level: "Intermediate",
    description: "Manage virtual machines, storage blocks, and BigQuery analytics engines inside GCP.",
    keywords: ["gcp", "google", "cloud", "compute", "bigquery", "deployment"]
  },
  {
    id: "firebase-cloud",
    title: "Firebase",
    category: "Cloud",
    level: "Beginner",
    description: "Host web apps, connect document databases, and manage authentications with Google Firebase.",
    keywords: ["firebase", "cloud", "backend", "hosting", "auth", "deployment"]
  },
  {
    id: "cloud-deployment",
    title: "Cloud Deployment",
    category: "Cloud",
    level: "Intermediate",
    description: "Set up production-ready web servers with domain redirects on the cloud.",
    keywords: ["deployment", "cloud", "hosting", "production", "ci-cd"]
  },
  {
    id: "aws-ec2",
    title: "AWS EC2",
    category: "Cloud",
    level: "Intermediate",
    description: "Deploy, secure, and SSH into Amazon Elastic Compute Cloud virtual server setups.",
    keywords: ["ec2", "vps", "aws", "compute", "instances", "ssh"]
  },
  {
    id: "aws-s3",
    title: "AWS S3",
    category: "Cloud",
    level: "Beginner",
    description: "Create object storage buckets, configure bucket policies, and host static sites on S3.",
    keywords: ["s3", "storage", "aws", "buckets", "static-hosting"]
  },
  {
    id: "aws-lambda",
    title: "AWS Lambda",
    category: "Cloud",
    level: "Advanced",
    description: "Write event-driven serverless routines that run in response to HTTP calls and database events.",
    keywords: ["lambda", "serverless", "aws", "functions", "trigger"]
  },
  {
    id: "cloud-databases",
    title: "Cloud Databases",
    category: "Cloud",
    level: "Intermediate",
    description: "Set up and manage scalable relational (RDS) and NoSQL (DynamoDB) cloud databases.",
    keywords: ["databases", "cloud", "rds", "dynamodb", "aurora", "nosql"]
  },
  {
    id: "serverless-computing",
    title: "Serverless Computing",
    category: "Cloud",
    level: "Advanced",
    description: "Build scalable web components without managing operating systems and compute infrastructure.",
    keywords: ["serverless", "lambda", "functions", "cloud", "fargate"]
  },
  {
    id: "hosting-web-apps",
    title: "Hosting Web Apps",
    category: "Cloud",
    level: "Beginner",
    description: "Deploy application bundles using continuous deployment tools on Vercel, Netlify, or Render.",
    keywords: ["hosting", "web", "deploy", "vercel", "netlify", "render"]
  },
  {
    id: "domain-configuration",
    title: "Domain Configuration",
    category: "Cloud",
    level: "Intermediate",
    description: "Configure DNS records, CNAME variables, security SSL parameters, and subdomains.",
    keywords: ["dns", "domain", "ssl", "cname", "nameservers", "route53"]
  },
  {
    id: "cloud-security-basics",
    title: "Cloud Security Basics",
    category: "Cloud",
    level: "Intermediate",
    description: "Configure IAM users, VPC boundaries, security groups, and encryption protocols.",
    keywords: ["security", "iam", "vpc", "firewall", "cloud", "encryption"]
  },
  {
    id: "cloud-certificates",
    title: "Cloud Certificates",
    category: "Cloud",
    level: "Intermediate",
    description: "Study and review guides to obtain professional AWS, Azure, or GCP credentials.",
    keywords: ["certificates", "exams", "aws", "azure", "cert", "gcp"]
  },

  // ==================== CYBERSECURITY (15 courses) ====================
  {
    id: "cybersecurity-basics",
    title: "Cybersecurity Basics",
    category: "Cybersecurity",
    level: "Beginner",
    description: "Learn foundational concepts of information security, threat vectors, and vulnerabilities.",
    keywords: ["cyber", "security", "vulnerabilities", "cia", "hacks", "basics"]
  },
  {
    id: "ethical-hacking",
    title: "Ethical Hacking",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Perform penetration scans, identify target system weaknesses, and patch exploits.",
    keywords: ["hacking", "ethical", "penetration", "exploits", "nmap", "kali"]
  },
  {
    id: "network-security",
    title: "Network Security",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Analyze network traffic packets, setup firewalls, and detect intrusion attempts.",
    keywords: ["network", "packets", "wireshark", "security", "firewalls", "ids"]
  },
  {
    id: "web-security",
    title: "Web Security",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Protect web applications against SQL injections, XSS scripts, and session hijackings.",
    keywords: ["web", "security", "xss", "csrf", "sqli", "cookies", "headers"]
  },
  {
    id: "cryptography",
    title: "Cryptography",
    category: "Cybersecurity",
    level: "Advanced",
    description: "Learn cipher structures, public-key pairs, hash verifications, and digital signatures.",
    keywords: ["cryptography", "crypto", "encryption", "hashing", "keys", "rsa", "aes"]
  },
  {
    id: "ctf-practice",
    title: "CTF Practice",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Solve cyber riddles, reverse-engineer binary codes, and decode hidden flags.",
    keywords: ["ctf", "practice", "challenges", "reversing", "steganography", "forensics"]
  },
  {
    id: "tryhackme",
    title: "TryHackMe",
    category: "Cybersecurity",
    level: "Beginner",
    description: "Train in guided hacking rooms covering shell basics, web bugs, and network tools.",
    keywords: ["tryhackme", "thm", "labs", "learning", "gamified"]
  },
  {
    id: "hack-the-box",
    title: "Hack The Box",
    category: "Cybersecurity",
    level: "Advanced",
    description: "Practice real-world offensive attacks against vulnerable Linux and Windows machines.",
    keywords: ["hackthebox", "htb", "boxes", "exploits", "privilege-escalation"]
  },
  {
    id: "linux-for-security",
    title: "Linux for Security",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Audit processes, manage file rights, edit shell parameters, and scan systems.",
    keywords: ["linux", "bash", "privileges", "security", "terminal", "logs"]
  },
  {
    id: "owasp-top-10",
    title: "OWASP Top 10",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Analyze, exploit, and remediate the ten most critical web application security risks.",
    keywords: ["owasp", "vulnerabilities", "web", "security", "risks", "mitigation"]
  },
  {
    id: "penetration-testing-basics",
    title: "Penetration Testing Basics",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Design offensive tests, identify targets, execute scripts, and document findings.",
    keywords: ["penetration", "testing", "pentesting", "exploits", "reconnaissance"]
  },
  {
    id: "vulnerability-assessment",
    title: "Vulnerability Assessment",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Scan network targets, catalog open ports, and rank remediation strategies.",
    keywords: ["vulnerabilities", "assessment", "scanning", "audits", "nessus"]
  },
  {
    id: "password-security",
    title: "Password Security",
    category: "Cybersecurity",
    level: "Beginner",
    description: "Learn safe storage strategies, salting, encryption functions, and brute force defenses.",
    keywords: ["passwords", "hashing", "security", "bruteforce", "bcrypt"]
  },
  {
    id: "secure-authentication",
    title: "Secure Authentication",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Configure multi-factor tokens, single sign-on parameters, and OAuth flows.",
    keywords: ["auth", "mfa", "oauth", "security", "saml", "sso"]
  },
  {
    id: "security-tools",
    title: "Security Tools",
    category: "Cybersecurity",
    level: "Intermediate",
    description: "Operate major tools like Nmap, Wireshark, Burp Suite, and Metasploit.",
    keywords: ["tools", "nmap", "wireshark", "burp", "metasploit", "aircrack"]
  },

  // ==================== APP DEVELOPMENT (14 courses) ====================
  {
    id: "app-development",
    title: "App Development",
    category: "App Development",
    level: "Beginner",
    description: "Learn basic mobile application layout rules, view components, and navigation loops.",
    keywords: ["app", "mobile", "development", "android", "ios", "views"]
  },
  {
    id: "android-development",
    title: "Android Development",
    category: "App Development",
    level: "Intermediate",
    description: "Build native Android apps using activities, services, layouts, and SQLite tables.",
    keywords: ["android", "mobile", "development", "native", "sdk", "studio"]
  },
  {
    id: "flutter",
    title: "Flutter",
    category: "App Development",
    level: "Intermediate",
    description: "Implement highly interactive cross-platform UI screens using Dart and Flutter.",
    keywords: ["flutter", "dart", "mobile", "development", "cross-platform", "widgets"]
  },
  {
    id: "react-native",
    title: "React Native",
    category: "App Development",
    level: "Intermediate",
    description: "Write JavaScript/React code that renders native mobile UI elements on iOS and Android.",
    keywords: ["react native", "rn", "javascript", "mobile", "development", "typescript"]
  },
  {
    id: "kotlin",
    title: "Kotlin",
    category: "App Development",
    level: "Intermediate",
    description: "Write clean, modern native Android codes using Kotlin's null safety features.",
    keywords: ["kotlin", "android", "native", "mobile", "sdk"]
  },
  {
    id: "java-for-android",
    title: "Java for Android",
    category: "App Development",
    level: "Beginner",
    description: "Master core Java OOP logic needed to program standard native Android templates.",
    keywords: ["java", "android", "native", "mobile", "oop"]
  },
  {
    id: "dart",
    title: "Dart",
    category: "App Development",
    level: "Beginner",
    description: "Learn Dart variables, OOP classes, asynchronous streams, and types for Flutter apps.",
    keywords: ["dart", "flutter", "coding", "mobile", "asynchronous"]
  },
  {
    id: "mobile-ui-design",
    title: "Mobile UI Design",
    category: "App Development",
    level: "Beginner",
    description: "Apply standard UI/UX guidelines to design responsive screens and tab structures.",
    keywords: ["ui", "ux", "mobile", "design", "layout", "figma", "material"]
  },
  {
    id: "firebase-for-apps",
    title: "Firebase for Apps",
    category: "App Development",
    level: "Intermediate",
    description: "Add cloud sync, push notifications, user analytics, and database logs to apps.",
    keywords: ["firebase", "mobile", "database", "backend", "push-notifications"]
  },
  {
    id: "api-integration-in-apps",
    title: "API Integration in Apps",
    category: "App Development",
    level: "Intermediate",
    description: "Integrate remote database servers, handle exceptions, and display lists in device grids.",
    keywords: ["api", "integration", "mobile", "http", "fetch", "retrofit", "axios"]
  },
  {
    id: "mobile-authentication",
    title: "Mobile Authentication",
    category: "App Development",
    level: "Intermediate",
    description: "Authenticate app users using biometric prompts, phone codes, or credentials.",
    keywords: ["auth", "authentication", "login", "mobile", "biometrics", "jwt"]
  },
  {
    id: "apk-building",
    title: "APK Building",
    category: "App Development",
    level: "Beginner",
    description: "Compile and bundle project codes into APK binaries ready for device testing.",
    keywords: ["apk", "build", "android", "bundle", "gradle", "signing"]
  },
  {
    id: "play-store-deployment",
    title: "Play Store Deployment",
    category: "App Development",
    level: "Intermediate",
    description: "Submit applications, specify release targets, and configure Google Play developer pages.",
    keywords: ["play store", "google play", "deployment", "publish", "release"]
  },
  {
    id: "cross-platform-development",
    title: "Cross-platform Development",
    category: "App Development",
    level: "Intermediate",
    description: "Design and program single source codes that compile to iOS and Android applications.",
    keywords: ["cross-platform", "flutter", "react native", "mobile", "codebase"]
  },

  // ==================== DEVOPS (16 courses) ====================
  {
    id: "git-and-github",
    title: "Git & GitHub",
    category: "DevOps",
    level: "Beginner",
    description: "Track document changes, handle code branches, review pull requests, and cooperate on GitHub.",
    keywords: ["git", "github", "version control", "commits", "branches", "merge"]
  },
  {
    id: "linux-basics",
    title: "Linux Basics",
    category: "DevOps",
    level: "Beginner",
    description: "Learn standard file system navigations, edit texts, and run shell prompts in Linux terminals.",
    keywords: ["linux", "command line", "bash", "cli", "shell", "files"]
  },
  {
    id: "docker",
    title: "Docker",
    category: "DevOps",
    level: "Intermediate",
    description: "Package application codes inside container images and control isolated run configurations.",
    keywords: ["docker", "containers", "devops", "images", "dockerfile"]
  },
  {
    id: "ci-cd",
    title: "CI/CD",
    category: "DevOps",
    level: "Advanced",
    description: "Integrate automatic syntax tests, build actions, and deployments into your code commits.",
    keywords: ["cicd", "ci/cd", "pipelines", "automation", "devops", "deployments"]
  },
  {
    id: "github-actions",
    title: "GitHub Actions",
    category: "DevOps",
    level: "Intermediate",
    description: "Write yaml instructions to execute tests, build releases, and publish deploy targets from GitHub.",
    keywords: ["github", "actions", "ci/cd", "devops", "yaml", "workflows"]
  },
  {
    id: "deployment-devops",
    title: "Deployment",
    category: "DevOps",
    level: "Intermediate",
    description: "Set up and manage continuous deployment targets for application web servers.",
    keywords: ["deployment", "devops", "release", "production", "hosting"]
  },
  {
    id: "vercel",
    title: "Vercel",
    category: "DevOps",
    level: "Beginner",
    description: "Host client-side frontends and API routes with zero server config on Vercel.",
    keywords: ["vercel", "hosting", "deploy", "frontend", "nextjs"]
  },
  {
    id: "render",
    title: "Render",
    category: "DevOps",
    level: "Beginner",
    description: "Configure web servers, background runners, cron tasks, and relational databases on Render.",
    keywords: ["render", "hosting", "deploy", "backend", "databases"]
  },
  {
    id: "netlify",
    title: "Netlify",
    category: "DevOps",
    level: "Beginner",
    description: "Publish static webpages, configure build steps, and link repository branches.",
    keywords: ["netlify", "hosting", "deploy", "frontend", "static"]
  },
  {
    id: "railway",
    title: "Railway",
    category: "DevOps",
    level: "Intermediate",
    description: "Deploy databases and microservice codes dynamically from connected repositories.",
    keywords: ["railway", "hosting", "deploy", "database", "microservices"]
  },
  {
    id: "nginx-basics",
    title: "Nginx Basics",
    category: "DevOps",
    level: "Intermediate",
    description: "Configure custom web routing proxies, configure SSL files, and set load balancers.",
    keywords: ["nginx", "proxy", "servers", "load-balancer", "reverse-proxy"]
  },
  {
    id: "shell-scripting",
    title: "Shell Scripting",
    category: "DevOps",
    level: "Intermediate",
    description: "Write bash instructions, process variables, handle conditions, and automate system tasks.",
    keywords: ["shell", "scripting", "bash", "linux", "automation", "scripts"]
  },
  {
    id: "version-control",
    title: "Version Control",
    category: "DevOps",
    level: "Beginner",
    description: "Study how to keep code clean, revert bad logs, and coordinate with large developer teams.",
    keywords: ["git", "version control", "github", "commits", "history"]
  },
  {
    id: "environment-variables",
    title: "Environment Variables",
    category: "DevOps",
    level: "Beginner",
    description: "Inject keys, databases credentials, and configurations into servers securely.",
    keywords: ["env", "variables", "secrets", "config", "dotenv"]
  },
  {
    id: "build-and-release",
    title: "Build and Release",
    category: "DevOps",
    level: "Intermediate",
    description: "Automate code minification, bundle setups, and release tagging for production environments.",
    keywords: ["build", "release", "devops", "compilation", "bundling"]
  },
  {
    id: "monitoring-basics",
    title: "Monitoring Basics",
    category: "DevOps",
    level: "Advanced",
    description: "Audit running processes, visualize system performance logs, and set health alerts.",
    keywords: ["monitoring", "logs", "metrics", "alerts", "grafana", "prometheus"]
  },

  // ==================== CORE CS SUBJECTS (22 courses) ====================
  {
    id: "dbms",
    title: "Database Management Systems",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Master entity diagrams, normal forms, transaction schedules, and custom SQL queries.",
    keywords: ["dbms", "sql", "database", "relational", "schema", "normalization", "transactions"]
  },
  {
    id: "operating-systems",
    title: "Operating Systems",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Learn thread models, CPU scheduler parameters, memory tables, deadlocks, and disk storage.",
    keywords: ["os", "operating systems", "kernel", "threads", "memory", "deadlocks", "scheduling"]
  },
  {
    id: "computer-networks",
    title: "Computer Networks",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Study network layer architectures, TCP/UDP packets, routing algorithms, and protocol standards.",
    keywords: ["networks", "tcp", "ip", "routing", "internet", "layers", "osi", "sockets"]
  },
  {
    id: "software-engineering",
    title: "Software Engineering",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Learn software life cycles, UML layout standards, testing types, and project planning.",
    keywords: ["software", "engineering", "sdlc", "agile", "design", "testing", "uml"]
  },
  {
    id: "computer-organization-architecture",
    title: "Computer Organization & Architecture",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Understand processor registers, instruction cycles, memory organization, and input/output channels.",
    keywords: ["coa", "architecture", "hardware", "cpu", "registers", "pipelining", "cache"]
  },
  {
    id: "theory-of-computation",
    title: "Theory of Computation",
    category: "Core CS Subjects",
    level: "Advanced",
    description: "Analyze context-free grammars, Pushdown Automata, Turing machine models, and decidability scales.",
    keywords: ["toc", "automata", "theory", "grammar", "turing", "languages"]
  },
  {
    id: "compiler-design",
    title: "Compiler Design",
    category: "Core CS Subjects",
    level: "Advanced",
    description: "Construct parsing tables, lexical scanners, syntax tree representations, and code optimizers.",
    keywords: ["compiler", "parsers", "lexical", "ast", "syntax", "tokens", "optimization"]
  },
  {
    id: "digital-logic-design",
    title: "Digital Logic Design",
    category: "Core CS Subjects",
    level: "Beginner",
    description: "Build logic maps, boolean tables, logic gates, multiplexers, and counter designs.",
    keywords: ["dld", "logic", "gates", "circuits", "digital", "boolean", "flip-flops"]
  },
  {
    id: "microprocessors",
    title: "Microprocessors",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Learn assembly code controls, pins, and register targets in 8085/8086 microprocessors.",
    keywords: ["microprocessor", "assembly", "hardware", "registers", "8085", "8086", "interrupts"]
  },
  {
    id: "embedded-systems",
    title: "Embedded Systems",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Program microcontrollers, configure timers, write firmware, and interface hardware peripherals.",
    keywords: ["embedded", "microcontrollers", "firmware", "hardware", "rtos"]
  },
  {
    id: "internet-of-things",
    title: "Internet of Things",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Configure network sensors, process device data streams, and build connected smart nodes.",
    keywords: ["iot", "sensors", "networking", "embedded", "smart-devices"]
  },
  {
    id: "blockchain-basics",
    title: "Blockchain Basics",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Master peer networks, block structures, proof schemes, and write basic smart contracts.",
    keywords: ["blockchain", "crypto", "bitcoin", "ethereum", "smart-contracts", "consensus"]
  },
  {
    id: "engineering-mathematics",
    title: "Engineering Mathematics",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Solve linear equations, calculus equations, matrices, and differential parameters.",
    keywords: ["math", "calculus", "algebra", "vectors", "matrices", "integration"]
  },
  {
    id: "discrete-mathematics",
    title: "Discrete Mathematics",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Master boolean functions, sets, relations, trees, graphs, and combinatorial math.",
    keywords: ["discrete", "math", "logic", "graphs", "sets", "relations", "combinatorics"]
  },
  {
    id: "probability-and-statistics",
    title: "Probability and Statistics",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Understand bayesian calculations, random variables, hypothesis tests, and standard distributions.",
    keywords: ["probability", "statistics", "math", "bayes", "variance", "distributions"]
  },
  {
    id: "design-and-analysis-of-algorithms",
    title: "Design and Analysis of Algorithms",
    category: "Core CS Subjects",
    level: "Advanced",
    description: "Analyze complexity limits, divide-and-conquer strategies, dynamic paradigms, and NP cases.",
    keywords: ["daa", "algorithms", "complexity", "big o", "asymptotic", "np-complete"]
  },
  {
    id: "object-oriented-programming-core",
    title: "Object Oriented Programming",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Understand abstract modeling patterns, interface contracts, polymorphism, and solid layouts.",
    keywords: ["oop", "classes", "objects", "abstraction", "encapsulation", "inheritance", "polymorphism"]
  },
  {
    id: "computer-graphics",
    title: "Computer Graphics",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Study line drawing math, 3D projections, rasterizations, textures, and custom shaders.",
    keywords: ["graphics", "rendering", "3d", "opengl", "pixels", "rasterization", "projection"]
  },
  {
    id: "artificial-intelligence-core",
    title: "Artificial Intelligence",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Program puzzle solvers, minimax adversarial game bots, and knowledge reasoning trees.",
    keywords: ["ai", "logic", "heuristic", "games", "search", "agents"]
  },
  {
    id: "cloud-computing-core",
    title: "Cloud Computing",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Study virtualization techniques, distributed file systems, and resource scaling algorithms.",
    keywords: ["cloud", "virtualization", "grid", "network", "distributed-systems"]
  },
  {
    id: "data-mining",
    title: "Data Mining",
    category: "Core CS Subjects",
    level: "Intermediate",
    description: "Extract hidden relationships, run association rules, and perform data clustering.",
    keywords: ["mining", "patterns", "data", "databases", "warehouse", "kdd"]
  },
  {
    id: "big-data-analytics",
    title: "Big Data Analytics",
    category: "Core CS Subjects",
    level: "Advanced",
    description: "Analyze massive logs using MapReduce, Spark, and Hadoop clusters.",
    keywords: ["big data", "hadoop", "spark", "mapreduce", "analytics", "distributed"]
  }
];

const categoriesList = [
  'All',
  'Coding',
  'Development',
  'AI / ML',
  'Data Science',
  'Cloud',
  'Cybersecurity',
  'App Development',
  'DevOps',
  'Core CS Subjects'
];

export default function BTechLearningTracks({ theme, toggleTheme }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();

  // Search logic executes first through all courses.
  const searchedCourses = coursesData.filter(course => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    
    return (
      course.title.toLowerCase().includes(term) ||
      course.category.toLowerCase().includes(term) ||
      course.description.toLowerCase().includes(term) ||
      course.level.toLowerCase().includes(term) ||
      (course.keywords && course.keywords.some(kw => kw.toLowerCase().includes(term)))
    );
  });

  // Then apply the category filter if the active tab is not 'All'.
  const filteredCourses = activeTab === 'All'
    ? searchedCourses
    : searchedCourses.filter(course => course.category === activeTab);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'Coding': return <Terminal className="w-4 h-4 text-cyan-400" />;
      case 'Development': return <Layout className="w-4 h-4 text-indigo-400" />;
      case 'AI / ML': return <Cpu className="w-4 h-4 text-emerald-400" />;
      case 'Data Science': return <Database className="w-4 h-4 text-amber-400" />;
      case 'Cloud': return <Cloud className="w-4 h-4 text-sky-400" />;
      case 'Cybersecurity': return <Shield className="w-4 h-4 text-rose-400" />;
      case 'App Development': return <Smartphone className="w-4 h-4 text-purple-400" />;
      case 'DevOps': return <InfinityIcon className="w-4 h-4 text-teal-400" />;
      case 'Core CS Subjects': return <BookOpen className="w-4 h-4 text-orange-400" />;
      default: return <Terminal className="w-4 h-4 text-cyan-400" />;
    }
  };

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
              to="/education/ug-profile-setup" 
              className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-main text-xs font-semibold transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Profile Setup</span>
            </Link>
            
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-text-main font-display tracking-tight leading-tight">
                  Select Your <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">B.Tech Courses & Technologies</span>
                </h1>
                <p className="text-sm text-text-muted max-w-2xl mt-1.5 leading-relaxed">
                  Choose a course or technology you want to improve. S² Enhance will collect related profiles, proofs, tasks, and progress data.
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
                  placeholder="Search courses or technologies like DSA, React, DBMS..."
                  className="w-full bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm text-text-main placeholder-text-muted focus:border-cyan-400/50 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Categories Tab Scrollbar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 -mx-4 px-4 scrollbar-none">
            {categoriesList.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 cursor-pointer flex items-center gap-1.5 border ${
                  activeTab === cat
                    ? 'bg-gradient-to-r from-cyan-400 to-teal-400 border-cyan-400 text-slate-950 shadow-md shadow-cyan-500/10'
                    : 'bg-card-bg border-slate-200 dark:border-white/5 text-text-muted hover:text-text-main hover:border-cyan-400/20'
                }`}
              >
                {cat !== 'All' && getCategoryIcon(cat)}
                <span>{cat}</span>
              </button>
            ))}
          </div>

          {/* Total & Filtered Counter Badges */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8 text-sm text-text-muted font-semibold bg-slate-100/30 dark:bg-slate-900/30 border border-slate-200/50 dark:border-white/5 rounded-2xl px-5 py-3.5 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <span>
                {activeTab === 'All' 
                  ? `Showing ${filteredCourses.length} courses` 
                  : `Showing ${filteredCourses.length} ${activeTab} courses`}
              </span>
            </div>
            <div className="text-xs text-text-muted/90 bg-slate-100/70 dark:bg-slate-950/60 border border-slate-200 dark:border-white/10 px-3.5 py-1.5 rounded-full shadow-sm">
              <span className="text-cyan-400 font-bold">{coursesData.length}</span> Courses Available
            </div>
          </div>

          {/* Grid Layout */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredCourses.length > 0 ? (
                filteredCourses.map(course => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    key={`${course.id}-${course.category}`}
                    className="glass rounded-3xl p-6 border border-slate-200/60 dark:border-cyan-400/10 bg-card-bg shadow-xl flex flex-col justify-between hover:border-cyan-400/30 hover:shadow-cyan-500/5 transition-all duration-300 group"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-text-muted font-bold">
                          {getCategoryIcon(course.category)}
                          <span>{course.category}</span>
                        </div>
                        <span className={`px-2.5 py-0.5 text-[9px] font-black tracking-wider rounded-full uppercase border ${
                          course.level === 'Advanced'
                            ? 'text-rose-500 bg-rose-500/10 border-rose-500/25'
                            : course.level === 'Intermediate'
                              ? 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
                              : 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
                        }`}>
                          {course.level}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-text-main tracking-tight font-display group-hover:text-cyan-400 transition-colors duration-250">
                        {course.title}
                      </h3>
                      
                      <p className="text-xs text-text-muted leading-relaxed min-h-[40px]">
                        {course.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                      <span className="text-[10px] text-text-muted font-mono tracking-wider">Track parameters</span>
                      
                      <button
                        onClick={() => navigate(`/education/course-setup/${course.id}`)}
                        className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 shadow-md shadow-cyan-500/15 hover:scale-[1.02] hover:shadow-cyan-500/25 active:scale-[0.98] transition-all duration-300 cursor-pointer"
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
