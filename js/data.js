/* ═══════════════════════════════════════════════
   data.js  —  Static Data & Constants
   ═══════════════════════════════════════════════ */

/* ── DOMAIN NAMES ── */
const domainNames = {
  dsa:      'DSA',
  prog:     'Programming',
  dbms:     'DBMS',
  os:       'Operating Systems',
  aptitude: 'Aptitude',
  webdev:   'Web Dev'
};

/* ── REQUIRED SKILL THRESHOLDS ── */
const requiredSkills = {
  dsa:      75,
  prog:     70,
  dbms:     65,
  os:       60,
  aptitude: 70,
  webdev:   55
};

/* ── QUESTION BANK ── */
const qBank = {
  dsa: [
    { q: 'What is the time complexity of binary search?', opts: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], ans: 1 },
    { q: 'Which data structure uses LIFO order?', opts: ['Queue', 'Linked List', 'Stack', 'Tree'], ans: 2 },
    { q: 'What is the worst-case time complexity of QuickSort?', opts: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], ans: 2 },
    { q: 'Which traversal gives sorted output in a BST?', opts: ['Pre-order', 'Post-order', 'In-order', 'Level-order'], ans: 2 },
    { q: 'A min-heap supports extractMin in O(?)', opts: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'], ans: 2 },
    { q: 'What data structure is used in BFS traversal?', opts: ['Stack', 'Queue', 'Heap', 'Tree'], ans: 1 },
    { q: 'Time complexity of inserting into a hash table (average)?', opts: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], ans: 2 },
  ],
  prog: [
    { q: 'Which OOP concept allows a class to inherit from multiple classes?', opts: ['Encapsulation', 'Multiple Inheritance', 'Polymorphism', 'Abstraction'], ans: 1 },
    { q: 'What does "static" mean in Java?', opts: ['Object method', 'Constant value', 'Class-level member', 'Private access'], ans: 2 },
    { q: 'Recursion uses which data structure internally?', opts: ['Queue', 'Heap', 'Stack', 'Array'], ans: 2 },
    { q: 'Which keyword is used for exception handling in C++?', opts: ['handle', 'except', 'try', 'rescue'], ans: 2 },
    { q: 'What is Big-O of accessing array element by index?', opts: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'], ans: 2 },
    { q: 'Which principle states a class should have one reason to change?', opts: ['DRY', 'SOLID – Single Responsibility', 'YAGNI', 'Open-Closed'], ans: 1 },
    { q: 'What is function overloading?', opts: ['Different return types', 'Same name, different parameters', 'Calling itself', 'Inheriting methods'], ans: 1 },
  ],
  dbms: [
    { q: 'Which SQL clause filters results after grouping?', opts: ['WHERE', 'HAVING', 'GROUP BY', 'FILTER'], ans: 1 },
    { q: 'ACID stands for:', opts: ['Access, Commit, Index, Data', 'Atomicity, Consistency, Isolation, Durability', 'Async, Control, Integration, Data', 'None of these'], ans: 1 },
    { q: 'Which normal form removes transitive dependencies?', opts: ['1NF', '2NF', '3NF', 'BCNF'], ans: 2 },
    { q: 'A foreign key references which column of another table?', opts: ['Any column', 'Primary key', 'Foreign key', 'Unique key'], ans: 1 },
    { q: 'Which JOIN returns only matching rows from both tables?', opts: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL OUTER JOIN'], ans: 2 },
    { q: 'What does DDL stand for?', opts: ['Data Definition Language', 'Data Deployment Language', 'Database Design Layer', 'Dynamic Data Link'], ans: 0 },
    { q: 'Which SQL keyword removes duplicate rows from result?', opts: ['UNIQUE', 'DISTINCT', 'FILTER', 'GROUP'], ans: 1 },
  ],
  os: [
    { q: 'Deadlock requires which of these?', opts: ['Preemption', 'Circular Wait', 'Single process', 'Unlimited resources'], ans: 1 },
    { q: 'Which scheduling algorithm is optimal for minimizing average wait time?', opts: ['FCFS', 'SJF', 'Round Robin', 'Priority'], ans: 1 },
    { q: 'Virtual memory uses which technique?', opts: ['Caching', 'Paging', 'Hashing', 'Queuing'], ans: 1 },
    { q: 'Semaphore is used for:', opts: ['Memory allocation', 'Process synchronization', 'File management', 'CPU scheduling'], ans: 1 },
    { q: 'Which is a non-preemptive scheduling algorithm?', opts: ['Round Robin', 'SRTF', 'FCFS', 'Multilevel Queue'], ans: 2 },
    { q: 'What is thrashing in OS?', opts: ['CPU overuse', 'Excessive paging causing low CPU utilization', 'Memory leak', 'Stack overflow'], ans: 1 },
    { q: 'Which system call creates a new process in Unix?', opts: ['create()', 'new()', 'fork()', 'spawn()'], ans: 2 },
  ],
  aptitude: [
    { q: 'If 5 machines make 5 widgets in 5 minutes, how many machines make 100 widgets in 100 minutes?', opts: ['100', '5', '10', '50'], ans: 1 },
    { q: 'Find next in series: 2, 6, 12, 20, 30, ?', opts: ['40', '42', '44', '46'], ans: 1 },
    { q: 'A train 250m long passes a pole in 10 seconds. Speed (m/s)?', opts: ['25', '30', '20', '15'], ans: 0 },
    { q: 'Logical: All A are B. Some B are C. Conclusion?', opts: ['All A are C', 'Some A are C', 'No A is C', 'Cannot determine'], ans: 3 },
    { q: 'If BOOK = 2+15+15+11=43, then COOK = ?', opts: ['43', '44', '45', '41'], ans: 1 },
    { q: 'A is twice as old as B. 10 years ago A was 3× B. A\'s current age?', opts: ['30', '40', '20', '50'], ans: 0 },
    { q: 'P is 40% more than Q. Q is what % less than P?', opts: ['28.57%', '40%', '30%', '25%'], ans: 0 },
  ],
  webdev: [
    { q: 'Which CSS property makes an element a flex container?', opts: ['display:block', 'display:flex', 'position:flex', 'float:flex'], ans: 1 },
    { q: 'REST API uses which protocol?', opts: ['FTP', 'SMTP', 'HTTP', 'TCP'], ans: 2 },
    { q: 'What does DOM stand for?', opts: ['Document Object Model', 'Data Object Module', 'Dynamic Object Model', 'Document Order Map'], ans: 0 },
    { q: 'Which HTTP method is used to update a resource?', opts: ['GET', 'POST', 'PUT', 'DELETE'], ans: 2 },
    { q: 'JavaScript is?', opts: ['Compiled', 'Interpreted', 'Assembly', 'Bytecode only'], ans: 1 },
    { q: 'Which HTML tag is used for the largest heading?', opts: ['<h6>', '<head>', '<h1>', '<title>'], ans: 2 },
    { q: 'What is the purpose of CSS media queries?', opts: ['Fetch data', 'Responsive design', 'Animation only', 'JavaScript events'], ans: 1 },
  ]
};

/* ── COMPANY DATABASE ── */
const companies = [
  { name: 'Google',        role: 'SWE Intern',       ctc: 30, minCGPA: 8.0, minSkill: 80, minAptitude: 75, backlogs: 0, branches: ['CSE', 'IT'],             domain: 'Product' },
  { name: 'Microsoft',     role: 'SDE',              ctc: 25, minCGPA: 7.5, minSkill: 75, minAptitude: 70, backlogs: 0, branches: ['CSE', 'IT', 'ECE'],       domain: 'Product' },
  { name: 'Amazon',        role: 'SDE-1',            ctc: 22, minCGPA: 7.0, minSkill: 70, minAptitude: 65, backlogs: 0, branches: ['CSE', 'IT', 'ECE'],       domain: 'Product' },
  { name: 'Goldman Sachs', role: 'SWE Analyst',      ctc: 18, minCGPA: 8.0, minSkill: 72, minAptitude: 75, backlogs: 0, branches: ['CSE', 'IT'],             domain: 'Finance' },
  { name: 'Deloitte',      role: 'Business Analyst', ctc: 10, minCGPA: 7.0, minSkill: 55, minAptitude: 60, backlogs: 0, branches: ['CSE', 'IT', 'ECE'],       domain: 'Consulting' },
  { name: 'Infosys',       role: 'System Engineer',  ctc: 6.5,minCGPA: 6.0, minSkill: 50, minAptitude: 50, backlogs: 2, branches: ['CSE', 'IT', 'ECE', 'ME', 'EE'], domain: 'Service' },
  { name: 'TCS',           role: 'Analyst',          ctc: 7,  minCGPA: 6.0, minSkill: 45, minAptitude: 45, backlogs: 2, branches: ['CSE', 'IT', 'ECE', 'ME', 'EE'], domain: 'Service' },
  { name: 'Wipro',         role: 'Project Engineer', ctc: 6,  minCGPA: 6.0, minSkill: 45, minAptitude: 45, backlogs: 3, branches: ['CSE', 'IT', 'ECE', 'ME', 'EE'], domain: 'Service' },
];

/* ── SKILL DEPENDENCY GRAPH ── */
const skillNodes = [
  { id: 'math',      label: 'Math',     x: 190, y: 30,  color: '#0891b2' },
  { id: 'prog',      label: 'Prog',     x: 80,  y: 90,  color: '#16a34a' },
  { id: 'ds',        label: 'DS',       x: 300, y: 90,  color: '#16a34a' },
  { id: 'algo',      label: 'Algo',     x: 190, y: 140, color: '#ea580c' },
  { id: 'dbms',      label: 'DBMS',     x: 60,  y: 190, color: '#15803d' },
  { id: 'os',        label: 'OS',       x: 160, y: 200, color: '#d97706' },
  { id: 'web',       label: 'Web',      x: 270, y: 190, color: '#0891b2' },
  { id: 'dsa',       label: 'DSA+',    x: 350, y: 200, color: '#ea580c' },
  { id: 'placement', label: '🏆 Placed', x: 190, y: 260, color: '#16a34a' },
];
const skillEdges = [
  ['math', 'algo'], ['prog', 'ds'],   ['prog', 'dbms'], ['prog', 'os'],
  ['ds',   'algo'], ['ds',   'dsa'],  ['algo', 'dsa'],  ['algo', 'placement'],
  ['dbms', 'placement'], ['os', 'placement'],
  ['web',  'placement'], ['dsa',  'placement'],
];

/* ── ROADMAP TEMPLATES ── */
const roadmapTemplates = {
  dsa:      { title: 'Master DSA',               weeks: 8, color: 'var(--accent)',  desc: 'Arrays, Linked Lists, Trees, Graphs, DP. Practice 150+ LeetCode problems.',           resources: 'LeetCode, GeeksforGeeks, Striver\'s A2Z DSA Sheet' },
  prog:     { title: 'Strengthen Programming',   weeks: 6, color: 'var(--accent3)', desc: 'OOP concepts, Design Patterns, Java/C++ mastery, Clean Code practices.',              resources: 'Effective Java, Clean Code book, HackerRank' },
  dbms:     { title: 'Database Mastery',         weeks: 4, color: 'var(--green)',   desc: 'SQL advanced queries, Normalization, Transactions, Indexing strategies.',             resources: 'SQLZoo, DB Fiddle, MySQL Documentation' },
  os:       { title: 'Operating Systems',        weeks: 4, color: 'var(--yellow)',  desc: 'Process management, Memory, File systems, Scheduling algorithms.',                    resources: 'GATE lectures, OS by Galvin, Neso Academy' },
  aptitude: { title: 'Aptitude & Reasoning',     weeks: 3, color: 'var(--accent2)', desc: 'Quantitative aptitude, Logical reasoning, Verbal ability practice.',                  resources: 'IndiaBIX, R.S. Aggarwal, Testbook' },
  webdev:   { title: 'Web Development',          weeks: 5, color: '#ec4899',       desc: 'HTML/CSS/JS fundamentals, React basics, REST APIs, Responsive design.',              resources: 'MDN Web Docs, freeCodeCamp, The Odin Project' },
};

/* ── AVATAR COLORS ── */
const avatarColors = ['#00e676', '#ff6b35', '#00bfa5', '#69f0ae', '#ffd600'];
