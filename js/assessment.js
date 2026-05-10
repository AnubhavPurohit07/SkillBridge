/* ═══════════════════════════════════════════════
   assessment.js  —  Online Assessment Engine
   ═══════════════════════════════════════════════ */

let assessmentTimer   = null;
let assessmentTimeLeft = 1500;
let currentQuestions  = [];
let currentQIndex     = 0;
let answers           = {};
let assessmentStudent = null;

/* ── POPULATE STUDENT SELECT ── */
function populateAssessmentSelect() {
  const sel = document.getElementById('assess-student-select');
  const s = getCurrentStudent();

  if (!sel) return;

  if (!s) {
    sel.innerHTML = '<option value="">Login first</option>';
    return;
  }

  sel.innerHTML = `<option value="${s.id}">${s.name} (${s.id})</option>`;
  sel.value = s.id;
}

/* ── START ASSESSMENT ── */
function startAssessment() {

  assessmentStudent = getCurrentStudent();

  if (!assessmentStudent) {
    showToast('⚠ Please login first', 'error');
    return;
  }
  const domain      = document.getElementById('assess-domain').value;
  currentQuestions  = buildQuestions(domain);
  currentQIndex     = 0;
  answers           = {};
  assessmentTimeLeft = currentQuestions.length * 150;  // 2.5 min per question

  // UI state
  document.getElementById('assessment-select').style.display  = 'none';
  document.getElementById('assessment-body').style.display    = 'block';
  document.getElementById('assessment-result').style.display  = 'none';
  document.getElementById('q-total').textContent              = currentQuestions.length;
  document.getElementById('assessment-status').textContent    = `${assessmentStudent.name} — In Progress`;

  renderQuestion();
  startTimer();
}

/* ── BUILD QUESTION SET ── */
function buildQuestions(domain) {
  if (domain === 'all') {
    let qs = [];
    Object.keys(qBank).forEach(k => qs = qs.concat(qBank[k].map(q => ({ ...q, domain: k }))));
    return shuffle(qs).slice(0, 18);
  }
  return (qBank[domain] || []).map(q => ({ ...q, domain }));
}

/* ── RENDER CURRENT QUESTION ── */
function renderQuestion() {
  const q      = currentQuestions[currentQIndex];
  const isLast = currentQIndex === currentQuestions.length - 1;

  document.getElementById('q-current').textContent  = currentQIndex + 1;
  document.getElementById('q-domain').textContent   = domainNames[q.domain] || q.domain;
  document.getElementById('q-progress').style.width =
    ((currentQIndex + 1) / currentQuestions.length * 100) + '%';

  document.getElementById('btn-prev').disabled     = currentQIndex === 0;
  document.getElementById('btn-next').style.display  = isLast ? 'none' : 'inline-flex';
  document.getElementById('btn-submit').style.display = isLast ? 'inline-flex' : 'none';

  const sel = answers[currentQIndex];
  document.getElementById('question-area').innerHTML = `
    <div class="question-card">
      <div style="font-size:11px;font-family:'JetBrains Mono',monospace;
                  color:var(--text3);margin-bottom:8px;">
        Q${currentQIndex + 1} · ${domainNames[q.domain]}
      </div>
      <div class="question-text">${q.q}</div>
      <div class="options">
        ${q.opts.map((o, i) => `
          <div class="option ${sel === i ? 'selected' : ''}"
               onclick="selectAnswer(${i})">
            ${String.fromCharCode(65 + i)}. ${o}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/* ── SELECT ANSWER ── */
function selectAnswer(i) {
  answers[currentQIndex] = i;
  renderQuestion();
}

/* ── NAVIGATION ── */
function nextQuestion() {
  if (currentQIndex < currentQuestions.length - 1) {
    currentQIndex++;
    renderQuestion();
  }
}
function prevQuestion() {
  if (currentQIndex > 0) {
    currentQIndex--;
    renderQuestion();
  }
}

/* ── TIMER ── */
function startTimer() {
  clearInterval(assessmentTimer);
  assessmentTimer = setInterval(() => {
    assessmentTimeLeft--;
    const m = Math.floor(assessmentTimeLeft / 60).toString().padStart(2, '0');
    const s = (assessmentTimeLeft % 60).toString().padStart(2, '0');
    document.getElementById('q-timer').textContent = `${m}:${s}`;
    if (assessmentTimeLeft <= 0) {
      clearInterval(assessmentTimer);
      submitAssessment();
    }
  }, 1000);
}

/* ── SUBMIT ASSESSMENT ── */
function submitAssessment() {
  clearInterval(assessmentTimer);

  // Calculate domain scores
  const domainScores = {};
  currentQuestions.forEach((q, i) => {
    if (!domainScores[q.domain]) domainScores[q.domain] = { correct: 0, total: 0 };
    domainScores[q.domain].total++;
    if (answers[i] === q.ans) domainScores[q.domain].correct++;
  });

  let totalCorrect = 0;
  const totalQ     = currentQuestions.length;
  Object.values(domainScores).forEach(d => totalCorrect += d.correct);
  const overallScore = Math.round(totalCorrect / totalQ * 100);

  // Build result object
  const result = { overall: overallScore };
  Object.keys(domainScores).forEach(k => {
    result[k] = Math.round(domainScores[k].correct / domainScores[k].total * 100);
  });

  // Fill missing domains with existing data or 0
  ['dsa', 'prog', 'dbms', 'os', 'aptitude', 'webdev'].forEach(d => {
    if (result[d] === undefined) {
      result[d] = assessmentStudent.assessment?.[d] ?? 0;
    }
  });

  // Save to student

  assessmentStudent.assessment = result;
  addStudent(assessmentStudent);
  setCurrentStudent(assessmentStudent);

  // Update UI
  document.getElementById('assessment-body').style.display   = 'none';
  document.getElementById('assessment-result').style.display = 'block';
  document.getElementById('assessment-status').textContent   = 'Completed';
  document.getElementById('res-total-score').textContent     = `${overallScore}%`;
  document.getElementById('res-correct').textContent         = totalCorrect;
  document.getElementById('res-wrong').textContent           = totalQ - totalCorrect;

  // Increment assessed count
  const countEl = document.getElementById('dash-assessed');
  if (countEl) countEl.textContent = parseInt(countEl.textContent || 0) + 1;

  // Domain results
  const domainHtml = ['dsa', 'prog', 'dbms', 'os', 'aptitude', 'webdev'].map(d => {
    const sc    = result[d] || 0;
    const color = sc >= 70 ? 'bar-green' : sc >= 50 ? 'bar-yellow' : 'bar-red';
    return `
      <div class="skill-row">
        <div class="skill-header">
          <span class="skill-name">${domainNames[d]}</span>
          <span class="skill-score">${sc}%</span>
        </div>
        <div class="skill-bar-bg">
          <div class="skill-bar-fill ${color}" style="width:${sc}%"></div>
        </div>
      </div>`;
  }).join('');
  document.getElementById('domain-results').innerHTML = domainHtml;

  showToast(`✓ Assessment submitted — Score: ${overallScore}%`);
  refreshDashboard();
  updateAllSelects();
}

/* ── RESET ASSESSMENT ── */
function resetAssessment() {
  document.getElementById('assessment-select').style.display  = 'block';
  document.getElementById('assessment-body').style.display    = 'none';
  document.getElementById('assessment-result').style.display  = 'none';
  document.getElementById('assessment-status').textContent = 'Ready to begin';
}

/* ── SHORTCUT TO SKILL GAP PAGE ── */
function viewSkillGap() {
  const btn = document.querySelectorAll('.nav-btn')[3];
  showPage('skillgap', btn);
  loadSkillGap();
}
