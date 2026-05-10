/* ═══════════════════════════════════════════════
   app.js  —  App Init + Auth + UI Control
   ═══════════════════════════════════════════════ */

/* ── SHOW MAIN APP ── */
function showApp() {
  document.getElementById("auth-page").style.display = "none";
  document.getElementById("app").style.display = "block";

  updateProfileTab();
  toggleLogoutButton();
  updateAssessmentStatus();

  showPage('dashboard', document.querySelectorAll('.nav-btn')[0]);
  refreshDashboard();
}

/* ── LOGOUT ── */
function logoutStudent(){
  currentStudent = null;
  localStorage.removeItem("currentStudent");

  document.getElementById("app").style.display = "none";
  document.getElementById("auth-page").style.display = "block";

  updateProfileTab();
  toggleLogoutButton();
  updateAssessmentStatus();
}

/* ── UPDATE PROFILE TAB TEXT ── */
function updateProfileTab() {
  const el = document.getElementById('profileTabText');
  const s  = getCurrentStudent();
  if (!el) return;

  el.textContent = s ? 'My Profile' : 'Register / Login';
}

/* ── LOGOUT BUTTON VISIBILITY ── */
function toggleLogoutButton() {
  const btn = document.getElementById('logoutBtn');
  if (!btn) return;

  btn.style.display = getCurrentStudent() ? 'inline-block' : 'none';
}

/* ── ASSESSMENT STATUS ── */
function updateAssessmentStatus() {
  const el = document.getElementById('assessment-status');
  const s  = getCurrentStudent();
  if (!el) return;

  el.textContent = s ? `Hello ${s.name}` : 'Login/Register First';
}

/* ── PAGE NAVIGATION ── */
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  document.getElementById('page-' + id).classList.add('active');
  if (btn) btn.classList.add('active');

  document.getElementById('pageTitle').textContent = pageTitles[id] || id;

  updateProfileTab();
  toggleLogoutButton();
  updateAssessmentStatus();

  if (id === 'dashboard')   refreshDashboard();
  if (id === 'ranking')     renderRankings();
  if (id === 'companies')   loadCompanyMatch();
  if (id === 'skillgap')    loadSkillGap();
  if (id === 'prediction')  loadPrediction();
  if (id === 'roadmap')     loadRoadmap();

  if (id === 'registration') renderProfile();
}

/* ── INITIAL LOAD ── */
document.addEventListener('DOMContentLoaded', () => {

  drawDepGraph();
  populateAssessmentSelect();

  const current = getCurrentStudent();

  if (current) {
    showApp();
  } else {
    document.getElementById("auth-page").style.display = "block";
    document.getElementById("app").style.display = "none";
  }

  setTimeout(() => {
    document.querySelectorAll('.skill-bar-fill').forEach(el => {
      const w = el.style.width;
      el.style.width = '0%';
      setTimeout(() => { el.style.width = w; }, 50);
    });
  }, 300);

  console.log('%c SkillBridge v2.0 Loaded ✓',
    'color:#16a34a;font-weight:bold;font-size:14px;');
});

function switchAuth(type) {
  const login = document.getElementById('loginForm');
  const register = document.getElementById('registerForm');

  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');

  if (type === 'login') {
    login.style.display = 'block';
    register.style.display = 'none';

    loginTab.classList.add('active');
    registerTab.classList.remove('active');
  } else {
    login.style.display = 'none';
    register.style.display = 'block';

    loginTab.classList.remove('active');
    registerTab.classList.add('active');
  }
}