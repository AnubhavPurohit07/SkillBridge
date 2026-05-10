/* ═══════════════════════════════════════════════
   dashboard.js  —  Student-Specific Dashboard
   ═══════════════════════════════════════════════ */

/* ── POPULATE DASHBOARD STUDENT SELECT ── */
/*function populateDashSelect() {
  const sel = document.getElementById('dash-student-select');
  if (!sel) return;
  const cur = sel.value;
  sel.innerHTML = '<option value="">— Select a Student —</option>';
  getAllStudents().forEach(s => {
    sel.innerHTML += `<option value="${s.id}">${s.name} (${s.id})</option>`;
  });
  if (cur) sel.value = cur;
}*/

/* ── MAIN REFRESH ── */
function refreshDashboard() {

  const s = getCurrentStudent();

  if (!s) {
    document.getElementById('dash-empty').style.display = 'block';
    document.getElementById('dash-body').style.display = 'none';
    return;
  }

  document.getElementById('dash-empty').style.display = 'none';
  document.getElementById('dash-body').style.display = 'block';

  renderProfileBanner(s);
  renderStatBoxes(s);
  renderSkillBars(s);
  renderFactorBars(s);
  renderCompanyList(s);
  drawRadarChartForStudent(s);
}

/* ── PROFILE BANNER ── */
function renderProfileBanner(s) {
  const pred      = s.assessment ? decisionTree(s) : { score: null, level: 'N/A' };
  const lvlColor  = pred.level === 'HIGH'
    ? '#4ade80' : pred.level === 'MEDIUM' ? '#fbbf24' : pred.level === 'LOW' ? '#f87171' : 'rgba(255,255,255,0.4)';

  document.getElementById('dash-avatar').textContent   = s.name[0].toUpperCase();
  document.getElementById('dash-name').textContent     = s.name;
  document.getElementById('dash-id-branch').textContent= `${s.id}  ·  ${branchShortName(s.branch)}`;
  document.getElementById('dash-chip-year').textContent= `Batch ${s.year}`;
  document.getElementById('dash-chip-cgpa').textContent= `CGPA: ${s.cgpa}`;
  document.getElementById('dash-chip-backlogs').textContent = s.backlogs === 0 ? '✓ No Backlogs' : `${s.backlogs} Backlog${s.backlogs > 1 ? 's' : ''}`;
  document.getElementById('dash-chip-email').textContent = s.email || 'No email';

  const scoreEl = document.getElementById('dash-big-score');
  const levelEl = document.getElementById('dash-big-level');
  if (pred.score !== null) {
    scoreEl.textContent    = pred.score + '%';
    scoreEl.style.color    = lvlColor;
    levelEl.textContent    = pred.level + ' PROBABILITY';
    levelEl.style.color    = lvlColor;
  } else {
    scoreEl.textContent    = '—';
    scoreEl.style.color    = 'rgba(255,255,255,0.3)';
    levelEl.textContent    = 'Assessment pending';
    levelEl.style.color    = 'rgba(255,255,255,0.4)';
  }
}

/* ── STAT BOXES ── */
function renderStatBoxes(s) {
  const a = s.assessment;
  const branch = branchShortName(s.branch);

  // Skill score
  const skillEl = document.getElementById('dash-skill-score');
  const skillNt = document.getElementById('dash-skill-note');
  if (a) {
    skillEl.textContent = a.overall + '%';
    const grade = a.overall >= 75 ? '▲ Good standing' : a.overall >= 50 ? '→ Needs improvement' : '▼ Below threshold';
    skillNt.textContent = grade;
    skillNt.className   = 'stat-change ' + (a.overall >= 75 ? 'up' : '');
  } else {
    skillEl.textContent = '—';
    skillNt.textContent = 'Pending assessment';
  }

  // Aptitude
  const aptEl = document.getElementById('dash-apt-score');
  const aptNt = document.getElementById('dash-apt-note');
  if (a) {
    aptEl.textContent = a.aptitude + '%';
    aptNt.textContent = a.aptitude >= 70 ? '▲ Strong aptitude' : a.aptitude >= 50 ? '→ Average' : '▼ Needs work';
    aptNt.className   = 'stat-change ' + (a.aptitude >= 70 ? 'up' : '');
  } else {
    aptEl.textContent = '—';
    aptNt.textContent = 'Pending assessment';
  }

  // Eligible companies
  const cosEl = document.getElementById('dash-eligible-cos');
  const cosNt = document.getElementById('dash-eligible-note');
  const sk = a ? a.overall : 0;
  const ap = a ? a.aptitude : 0;
  const eligCount = companies.filter(c =>
    s.cgpa >= c.minCGPA && sk >= c.minSkill && ap >= c.minAptitude &&
    s.backlogs <= c.backlogs && c.branches.includes(branch)
  ).length;
  cosEl.textContent = a ? eligCount : '—';
  cosNt.textContent = eligCount > 0 ? `${eligCount} of 8 companies` : 'Complete assessment first';

  // Skill gaps
  const gapEl = document.getElementById('dash-gap-count');
  const gapNt = document.getElementById('dash-gap-note');
  if (a) {
    const gaps = Object.keys(requiredSkills).filter(k => (a[k] || 0) < requiredSkills[k]).length;
    gapEl.textContent = gaps;
    gapNt.textContent = gaps === 0 ? '✓ All skills met!' : `${gaps} domain${gaps > 1 ? 's' : ''} need attention`;
    gapNt.className   = 'stat-change ' + (gaps === 0 ? 'up' : 'down');
  } else {
    gapEl.textContent = '—';
    gapNt.textContent = 'Pending assessment';
  }
}

/* ── SKILL BARS ── */
function renderSkillBars(s) {
  const el = document.getElementById('dash-skill-bars');
  if (!s.assessment) {
    el.innerHTML = `<div style="text-align:center;padding:40px 0;color:var(--text3);font-size:13px;">
      Complete the assessment to view skill breakdown.<br>
      <button class="btn btn-primary btn-sm mt16" style="margin-top:12px;"
              onclick="goDashAction('assessment')">Take Assessment →</button>
    </div>`;
    return;
  }
  const a = s.assessment;
  el.innerHTML = Object.keys(domainNames).map(k => {
    const score = a[k] || 0;
    const req   = requiredSkills[k];
    const color = score >= req ? 'bar-green' : score >= req * 0.7 ? 'bar-yellow' : 'bar-red';
    return `
      <div class="skill-row">
        <div class="skill-header">
          <span class="skill-name">${domainNames[k]}</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:10px;color:var(--text3);font-family:'JetBrains Mono',monospace;">req ${req}%</span>
            <span class="skill-score">${score}%</span>
          </div>
        </div>
        <div class="skill-bar-bg">
          <div class="skill-bar-fill ${color}" style="width:${score}%"></div>
        </div>
      </div>`;
  }).join('');
}

/* ── FACTOR BARS (prediction breakdown) ── */
function renderFactorBars(s) {
  const el = document.getElementById('dash-factor-bars');
  if (!s.assessment) {
    el.innerHTML = `<div style="text-align:center;padding:40px 0;color:var(--text3);font-size:13px;">
      Complete the assessment to view placement factor analysis.
    </div>`;
    return;
  }
  const cgpaPts  = s.cgpa >= 8.5 ? 30 : s.cgpa >= 7.5 ? 22 : s.cgpa >= 7.0 ? 16 : s.cgpa >= 6.5 ? 10 : 4;
  const skillPts = Math.round((s.assessment.overall || 0) * 0.35);
  const aptPts   = Math.round((s.assessment.aptitude || 0) * 0.20);
  const backPts  = s.backlogs === 0 ? 10 : s.backlogs === 1 ? 5 : s.backlogs === 2 ? 2 : 0;
  const acadAvg  = ((s.score10 || 0) + (s.score12 || 0)) / 2;
  const acadPts  = acadAvg >= 85 ? 5 : acadAvg >= 70 ? 3 : 0;

  const factors = [
    { label: 'CGPA Weight',      pts: cgpaPts,  max: 30, color: 'bar-blue' },
    { label: 'Technical Skills', pts: skillPts, max: 35, color: 'bar-green' },
    { label: 'Aptitude',         pts: aptPts,   max: 20, color: 'bar-yellow' },
    { label: 'Backlog Record',   pts: backPts,  max: 10, color: 'bar-purple' },
    { label: 'Academic Record',  pts: acadPts,  max: 5,  color: 'bar-blue' },
  ];

  el.innerHTML = factors.map(f => `
    <div class="skill-row">
      <div class="skill-header">
        <span class="skill-name">${f.label}</span>
        <span style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--accent2);">
          ${f.pts} / ${f.max} pts
        </span>
      </div>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill ${f.color}" style="width:${Math.round(f.pts / f.max * 100)}%"></div>
      </div>
    </div>`).join('');
}

/* ── TOP ELIGIBLE COMPANIES ── */
function renderCompanyList(s) {
  const el     = document.getElementById('dash-company-list');
  const branch = branchShortName(s.branch);
  const sk     = s.assessment ? s.assessment.overall  : 0;
  const ap     = s.assessment ? s.assessment.aptitude : 0;

  const sorted = companies.map(c => {
    const cgpaOk    = s.cgpa     >= c.minCGPA;
    const skillOk   = sk         >= c.minSkill;
    const aptOk     = ap         >= c.minAptitude;
    const backlogOk = s.backlogs <= c.backlogs;
    const branchOk  = c.branches.includes(branch);
    const met       = [cgpaOk, skillOk, aptOk, backlogOk, branchOk].filter(Boolean).length;
    const status    = (!branchOk || !backlogOk) ? 'ineligible' : met >= 4 ? 'eligible' : met >= 3 ? 'partial' : 'ineligible';
    return { ...c, status, met };
  }).sort((a, b) => {
    const order = { eligible: 0, partial: 1, ineligible: 2 };
    return order[a.status] - order[b.status] || b.ctc - a.ctc;
  });

  if (!s.assessment) {
    el.innerHTML = `<div style="text-align:center;padding:40px 0;color:var(--text3);font-size:13px;">
      Complete assessment to see company eligibility.
    </div>`;
    return;
  }

  el.innerHTML = sorted.slice(0, 5).map(c => {
    const ic   = c.status === 'eligible' ? 'tag-green' : c.status === 'partial' ? 'tag-yellow' : 'tag-red';
    const dot  = c.status === 'eligible' ? '●' : c.status === 'partial' ? '◐' : '○';
    const dc   = c.status === 'eligible' ? 'var(--green)' : c.status === 'partial' ? 'var(--yellow)' : 'var(--red)';
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;
                  padding:10px 12px;background:var(--bg3);border:1px solid var(--border);
                  border-radius:8px;margin-bottom:6px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="color:${dc};font-size:14px;">${dot}</span>
          <div>
            <div style="font-weight:600;font-size:13px;">${c.name}</div>
            <div style="font-size:11px;color:var(--text3);">${c.role}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--accent2);font-weight:700;">₹${c.ctc}L</div>
          <span class="tag ${ic}" style="font-size:9px;">${c.status.toUpperCase()}</span>
        </div>
      </div>`;
  }).join('');
}

/* ── RADAR CHART FOR SINGLE STUDENT ── */
function drawRadarChartForStudent(s) {
  const canvas = document.getElementById('radarChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const cx = W / 2, cy = H / 2 + 10;
  const r  = Math.min(W, H) / 2 - 42;
  const labels = ['DSA', 'Prog', 'DBMS', 'OS', 'Aptitude', 'Web Dev'];
  const keys   = ['dsa', 'prog', 'dbms', 'os', 'aptitude', 'webdev'];
  const N = labels.length;

  const scores  = s.assessment ? keys.map(k => s.assessment[k] || 0) : new Array(N).fill(0);
  const reqSc   = [75, 70, 65, 60, 70, 55];

  function polar(angle, val) {
    const a = angle - Math.PI / 2;
    return { x: cx + val * r * Math.cos(a) / 100, y: cy + val * r * Math.sin(a) / 100 };
  }

  // Grid rings
  [20, 40, 60, 80, 100].forEach(lvl => {
    ctx.beginPath();
    for (let i = 0; i < N; i++) {
      const p = polar(2 * Math.PI * i / N, lvl);
      i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.closePath();
    ctx.strokeStyle = '#d1e4d8'; ctx.lineWidth = 1; ctx.stroke();
    // level label
    const lp = polar(-Math.PI / 2, lvl);
    ctx.font = '9px JetBrains Mono, monospace';
    ctx.fillStyle = '#aac5b4'; ctx.textAlign = 'center';
    ctx.fillText(lvl + '%', lp.x + 14, lp.y + 3);
  });

  // Axes
  for (let i = 0; i < N; i++) {
    const p = polar(2 * Math.PI * i / N, 100);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = '#d1e4d8'; ctx.lineWidth = 1; ctx.stroke();
  }

  // Required polygon
  ctx.beginPath();
  reqSc.forEach((v, i) => {
    const p = polar(2 * Math.PI * i / N, v);
    i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.strokeStyle = 'rgba(234,88,12,0.45)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle   = 'rgba(234,88,12,0.06)'; ctx.fill();

  // Student polygon
  if (s.assessment) {
    ctx.beginPath();
    scores.forEach((v, i) => {
      const p = polar(2 * Math.PI * i / N, v);
      i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.strokeStyle = 'rgba(22,163,74,0.85)'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle   = 'rgba(22,163,74,0.12)'; ctx.fill();

    // Dots
    scores.forEach((v, i) => {
      const p = polar(2 * Math.PI * i / N, v);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle   = '#16a34a'; ctx.fill();
      ctx.strokeStyle = '#fff';    ctx.lineWidth = 1.5; ctx.stroke();
    });
  }

  // Labels
  ctx.font = '11px JetBrains Mono, monospace';
  ctx.fillStyle = '#3d6b4f'; ctx.textAlign = 'center';
  labels.forEach((l, i) => {
    const p = polar(2 * Math.PI * i / N, 118);
    ctx.fillText(l, p.x, p.y + 4);
  });

  // Legend
  ctx.textAlign = 'left'; ctx.font = '11px DM Sans, sans-serif';
  ctx.fillStyle = 'rgba(22,163,74,0.85)'; ctx.fillRect(12, H - 28, 12, 3);
  ctx.fillStyle = '#3d6b4f'; ctx.fillText(s.name.split(' ')[0], 28, H - 22);
  ctx.fillStyle = 'rgba(234,88,12,0.6)'; ctx.fillRect(110, H - 28, 12, 3);
  ctx.fillStyle = '#3d6b4f'; ctx.fillText('Required', 126, H - 22);
}

/* ── QUICK ACTION BUTTONS ── */
function goDashAction(page) {
  const navBtns = document.querySelectorAll('.nav-btn');

  const map = {
    assessment: 2,
    skillgap: 3,
    prediction: 4,
    companies: 5,
    roadmap: 6
  };

  showPage(page, navBtns[map[page]]);

  const s = getCurrentStudent();
  if (!s) return;

  if (page === 'skillgap') loadSkillGap();
  if (page === 'prediction') loadPrediction();
  if (page === 'companies') loadCompanyMatch();
  if (page === 'roadmap') loadRoadmap();
}
