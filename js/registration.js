/* ═══════════════════════════════════════════════
   registration.js  —  Profile + Registration Logic
   ═══════════════════════════════════════════════ */

/* ── RENDER PROFILE ── */
function renderProfile() {
  const s = getCurrentStudent();

  if (!s) {
    document.getElementById('profile-details').innerHTML =
      '<div class="empty-msg">No user logged in</div>';
    return;
  }

  document.getElementById('profile-details').innerHTML = `
    <div class="grid-2">
      <div><b>Name:</b> ${s.name}</div>
      <div><b>ID:</b> ${s.id}</div>
      <div><b>Email:</b> ${s.email || '—'}</div>
      <div><b>Phone:</b> ${s.phone || '—'}</div>
      <div><b>Branch:</b> ${s.branch}</div>
      <div><b>Year:</b> ${s.year}</div>
      <div><b>CGPA:</b> ${s.cgpa}</div>
      <div><b>Backlogs:</b> ${s.backlogs}</div>
      <div class="full"><b>Skills:</b> ${(s.skills || []).join(', ')}</div>
    </div>
  `;
}

/* ── ENABLE EDIT ── */
function enableEditProfile() {
  const s = getCurrentStudent();
  if (!s) return;

  document.getElementById('reg-name').value = s.name || '';
  document.getElementById('reg-email').value = s.email || '';
  document.getElementById('reg-phone').value = s.phone || '';
  document.getElementById('reg-cgpa').value = s.cgpa || 0;
  document.getElementById('reg-backlogs').value = s.backlogs || 0;
  document.getElementById('reg-skills').value = (s.skills || []).join(', ');

  document.getElementById('profile-view').style.display = 'none';
  document.getElementById('profile-edit').style.display = 'block';
}

/* ── CANCEL EDIT ── */
function cancelEditProfile() {
  document.getElementById('profile-view').style.display = 'block';
  document.getElementById('profile-edit').style.display = 'none';
}

/* ── UPDATE PROFILE ── */
function updateProfile() {
  const s = getCurrentStudent();
  if (!s) return;

  s.name     = document.getElementById('reg-name').value;
  s.email    = document.getElementById('reg-email').value;
  s.phone    = document.getElementById('reg-phone').value;
  s.cgpa     = parseFloat(document.getElementById('reg-cgpa').value) || 0;
  s.backlogs = parseInt(document.getElementById('reg-backlogs').value) || 0;
  s.skills   = document.getElementById('reg-skills').value
                .split(',')
                .map(x => x.trim())
                .filter(Boolean);

  addStudent(s);
  setCurrentStudent(s);

  cancelEditProfile();
  renderProfile();
  refreshDashboard();

  showToast('✓ Profile updated');
}