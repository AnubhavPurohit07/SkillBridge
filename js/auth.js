/* ═══════════════════════════════════════════════
   auth.js  —  Login / Signup (Entry System)
   ═══════════════════════════════════════════════ */

/* ── REGISTER FROM AUTH PAGE ── */
function authRegister() {

  const id = document.getElementById('auth-reg-id').value.trim().toUpperCase();
  const name = document.getElementById('auth-reg-name').value.trim();

  if (!id || !name) {
    showToast("⚠ Name & ID required", "error");
    return;
  }

  if (getStudent(id)) {
    showToast("⚠ User already exists", "error");
    return;
  }

  const student = {
    id,
    name,
    email: document.getElementById('auth-reg-email').value,
    phone: document.getElementById('auth-reg-phone').value,
    password: document.getElementById('auth-reg-password').value,
    branch: document.getElementById('auth-reg-branch').value,
    year: document.getElementById('auth-reg-year').value,
    cgpa: parseFloat(document.getElementById('auth-reg-cgpa').value) || 0,
    backlogs: parseInt(document.getElementById('auth-reg-backlogs').value) || 0,
    score10: parseFloat(document.getElementById('auth-reg-10th').value) || 0,
    score12: parseFloat(document.getElementById('auth-reg-12th').value) || 0,
    skills: document.getElementById('auth-reg-skills').value
              .split(',').map(s => s.trim()).filter(Boolean),
    assessment: null,
    hashKey: hashId(id),
    registered: new Date().toLocaleDateString()
  };

  addStudent(student);
  setCurrentStudent(student);

  showToast("✓ Registered Successfully");

  showApp();
}

/* ── LOGIN FROM AUTH PAGE ── */
function authLogin() {

  const id = document.getElementById('auth-login-id').value.trim().toUpperCase();
  const pass = document.getElementById('auth-login-password').value;

  const user = getStudent(id);

  if (!user) {
    showToast("⚠ User not found", "error");
    return;
  }

  if (user.password !== pass) {
    showToast("⚠ Incorrect password", "error");
    return;
  }

  setCurrentStudent(user);

  showToast(`✓ Welcome ${user.name}`);

  showApp();
}