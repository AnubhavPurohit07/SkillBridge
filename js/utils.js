/* ═══════════════════════════════════════════════
   utils.js  —  Navigation, Toast & Helpers
   ═══════════════════════════════════════════════ */

/* ── PAGE TITLES ── */
const pageTitles = {
  dashboard:   'Dashboard Overview',
  registration:'Student Registration',
  assessment:  'Online Assessment',
  skillgap:    'Skill Gap Analyzer',
  prediction:  'Placement Predictor',
  companies:   'Company Requirements',
  roadmap:     'Learning Roadmap',
  ranking:     'Student Rankings',
  algorithm:   'Algorithm Engine'
};

/* ── NAVIGATION ── */
function showPage(id, btn) {
  // hide all pages
  document.querySelectorAll('.page').forEach(p =>
    p.classList.remove('active')
  );

  // deactivate nav buttons
  document.querySelectorAll('.nav-btn').forEach(b =>
    b.classList.remove('active')
  );

  // show selected page
  document.getElementById('page-' + id).classList.add('active');

  if (btn) btn.classList.add('active');

  document.getElementById('pageTitle').textContent =
    pageTitles[id] || id;

  // page specific logic
  if (id === 'dashboard') refreshDashboard();

  if (id === 'ranking') renderRankings();

  if (id === 'algorithm') {
    drawDepGraph();
    drawBarChart();
  }

  if (id === 'assessment') populateAssessmentSelect();

  if (id === 'companies') loadCompanyMatch();

  if (id === 'skillgap') loadSkillGap();

  if (id === 'prediction') loadPrediction();

  if (id === 'roadmap') loadRoadmap();
}

/* ── POPULATE ALL STUDENT SELECT DROPDOWNS ── */
function populateStudentSelects() {
  const selectors = [
    'gap-student-select',
    'pred-student-select',
    'comp-student-select',
    'road-student-select'
  ];
  selectors.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const cur = sel.value;
    sel.innerHTML = '<option value="">— Select Student —</option>';
    getAllStudents().forEach(s => {
      sel.innerHTML += `<option value="${s.id}">${s.name} (${s.id})</option>`;
    });
    if (cur) sel.value = cur;
  });
}

/* ── BRANCH SHORT NAME ── */
function branchShortName(branch) {
  if (branch.includes('Computer') || branch.includes('CSE')) return 'CSE';
  if (branch.includes('Information Technology') || branch.includes('IT')) return 'IT';
  if (branch.includes('Electronics') || branch.includes('ECE')) return 'ECE';
  if (branch.includes('Mechanical') || branch.includes('ME')) return 'ME';
  if (branch.includes('Electrical') || branch.includes('EE')) return 'EE';
  return 'OTHER';
}

/* ── SHUFFLE ARRAY ── */
function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

/* ── TOAST NOTIFICATION ── */
function showToast(msg, type = 'success') {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.borderLeftColor = type === 'error' ? 'var(--red)' : 'var(--accent)';
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 3500);
}
