# SkillBridge — Student Skill Gap Analyzer & Placement Predictor

> A data-driven web application that analyzes student technical skills, predicts placement probability using algorithmic methods, and provides personalized learning roadmaps.

---

## 📁 Project Structure

```
SkillBridge/
├── index.html              ← Main HTML shell (all pages)
├── README.md
├── css/
│   ├── style.css           ← Theme variables, layout, typography
│   └── components.css      ← Cards, buttons, forms, tables, skill bars
└── js/
    ├── data.js             ← Question bank, companies DB, constants
    ├── store.js            ← Hash table state management
    ├── utils.js            ← Navigation, toast, helper functions
    ├── charts.js           ← Radar chart, bar chart, SVG dependency graph
    ├── registration.js     ← Student registration & search
    ├── assessment.js       ← MCQ engine, timer, scoring
    ├── skillgap.js         ← Skill gap analyzer (sorted by severity)
    ├── prediction.js       ← Decision tree placement predictor
    ├── companies.js        ← Company eligibility matching
    ├── roadmap.js          ← Personalized learning roadmap
    ├── rankings.js         ← Priority queue student rankings
    ├── dashboard.js        ← Dashboard stats and charts
    └── app.js              ← Initialization & DOMContentLoaded
```

---

## 🚀 How to Run in VS Code

### Option 1 — Live Server (Recommended)
1. Install the **Live Server** extension by Ritwick Dey (`Ctrl+Shift+X`)
2. Open the `SkillBridge` folder in VS Code
3. Right-click `index.html` → **Open with Live Server**
4. Opens at `http://127.0.0.1:5500`

### Option 2 — Direct Browser
1. Open File Explorer and navigate to the `SkillBridge` folder
2. Double-click `index.html` — it opens directly in your browser

> **No Node.js, no npm install, no server setup required.**  
> Everything runs in the browser as plain HTML + CSS + JavaScript.

---

## 🧩 Modules

| Module | Description |
|---|---|
| **Dashboard** | System overview with radar & bar charts, student roster |
| **Registration** | Student profile form with hash-indexed storage |
| **Assessment** | 30+ MCQ questions across 6 domains with live timer |
| **Skill Gap** | Priority-sorted gap analysis vs. industry standards |
| **Prediction** | Decision tree with 5-factor weighted scoring |
| **Companies** | Eligibility matching engine against 8 companies |
| **Roadmap** | Week-by-week personalized improvement plan |
| **Rankings** | Max-heap sorted leaderboard by placement score |
| **Algorithms** | Visual decision tree, dependency graph, complexity table |

---

## ⚙️ Algorithms Used

| Algorithm | Purpose | Time Complexity |
|---|---|---|
| Hash Table (Polynomial) | Student data retrieval | O(1) avg |
| Merge Sort | Rank skill gaps by severity | O(n log n) |
| Max-Heap (Priority Queue) | Student leaderboard | O(log n) |
| Decision Tree | Placement probability prediction | O(log n) |
| BFS / Graph Traversal | Skill dependency mapping | O(V + E) |
| Linear Scan | Company eligibility matching | O(c) |

---

## 🎨 Theme

- **Color Scheme:** Dark Green (replaces Dark Blue)
- **Fonts:** Syne (headings), DM Sans (body), JetBrains Mono (code/data)
- **Primary Accent:** `#00e676` (Green)
- **Secondary Accent:** `#ff6b35` (Orange)

---

## 📌 Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Properties), Vanilla JavaScript (ES6+)
- **Backend Logic:** Client-side only (no server required)
- **Charts:** HTML5 Canvas API
- **Database:** In-memory hash table (students object)

---

## 🏫 Academic Context

**Programming Languages:** C / C++ / Java concepts implemented in JavaScript  
**Concepts:** ML (Decision Tree), DSA (Heap, Hash, Graph, Sort), Probability, Statistics, DBMS, OS  
**Domains Assessed:** DSA, Programming, DBMS, OS, Aptitude, Web Development
