/* ═══════════════════════════════════════════════
   prediction.js  —  Decision Tree Placement Predictor
   Weighted multi-factor model: CGPA + Skill + Aptitude + Backlogs + Academics
   ═══════════════════════════════════════════════ */

/* ── DECISION TREE ALGORITHM ── */
function decisionTree(s) {
  const a        = s.assessment || {};
  const skill    = a.overall   || 0;
  const apt      = a.aptitude  || 0;
  const cgpa     = s.cgpa      || 0;
  const backlogs = s.backlogs  || 0;

  let score = 0;
  const path = [];

  // ── CGPA component (0–30 pts) ──
  if      (cgpa >= 8.5) { score += 30; path.push('CGPA ≥ 8.5 ✓ (+30)'); }
  else if (cgpa >= 7.5) { score += 22; path.push('CGPA 7.5–8.5 (+22)'); }
  else if (cgpa >= 7.0) { score += 16; path.push('CGPA 7.0–7.5 (+16)'); }
  else if (cgpa >= 6.5) { score += 10; path.push('CGPA 6.5–7.0 (+10)'); }
  else                  { score +=  4; path.push('CGPA < 6.5 (+4)'); }

  // ── Skill Score component (0–35 pts) ──
  const skillPts = Math.round(skill * 0.35);
  score += skillPts;
  path.push(`Skill Score = ${skill}% (+${skillPts})`);

  // ── Aptitude component (0–20 pts) ──
  const aptPts = Math.round(apt * 0.20);
  score += aptPts;
  path.push(`Aptitude = ${apt}% (+${aptPts})`);

  // ── Backlogs penalty / bonus (0–10 pts) ──
  if      (backlogs === 0) { score += 10; path.push('Zero backlogs (+10)'); }
  else if (backlogs === 1) { score +=  5; path.push('1 backlog (+5)'); }
  else if (backlogs === 2) { score +=  2; path.push('2 backlogs (+2)'); }
  else                     { score -=  5; path.push(`${backlogs} backlogs (−5)`); }

  // ── Academic record bonus (0–5 pts) ──
  const acad = ((s.score10 || 0) + (s.score12 || 0)) / 2;
  if      (acad >= 85) { score += 5; path.push('Strong academics ≥ 85% (+5)'); }
  else if (acad >= 70) { score += 3; path.push('Good academics ≥ 70% (+3)'); }
  else                 { path.push('Average academics (+0)'); }

  score = Math.min(100, Math.max(0, Math.round(score)));
  const level = score >= 75 ? 'HIGH' : score >= 45 ? 'MEDIUM' : 'LOW';

  return { score, level, path };
}

/* ── LOAD PREDICTION PAGE ── */
function loadPrediction() {
  const el = document.getElementById('prediction-body');
  const s = getCurrentStudent();

  if (!s) {
    el.innerHTML = '<div class="empty-page-msg">Please login first</div>';
    return;
  }
  
  if (!s || !s.assessment) {
    el.innerHTML = `
      <div class="empty-page-msg">
  Complete your assessment first.<br><br>
  <button class="btn btn-primary"
          onclick="showPage('assessment', document.querySelectorAll('.nav-btn')[2])">
    Take Assessment →
  </button>
</div>`;
    return;
  }

  const pred       = decisionTree(s);
  const levelColor = pred.level === 'HIGH' ? 'var(--green)' :
                     pred.level === 'MEDIUM' ? 'var(--yellow)' : 'var(--red)';

  // Factor contributions for breakdown
  const cgpaPts  = s.cgpa >= 8.5 ? 30 : s.cgpa >= 7.5 ? 22 : s.cgpa >= 7.0 ? 16 : s.cgpa >= 6.5 ? 10 : 4;
  const skillPts = Math.round((s.assessment.overall || 0) * 0.35);
  const aptPts   = Math.round((s.assessment.aptitude || 0) * 0.20);
  const backPts  = s.backlogs === 0 ? 10 : s.backlogs === 1 ? 5 : s.backlogs === 2 ? 2 : 0;

  el.innerHTML = `
    <!-- SCORE + PATH -->
    <div class="grid-2 mb16">
      <div class="card" style="border-color:${levelColor};">
        <div class="card-title">Placement Probability Score</div>
        <div style="font-size:72px;font-family:'Syne',sans-serif;font-weight:800;
                    color:${levelColor};text-align:center;line-height:1;">
          ${pred.score}%
        </div>
        <div style="text-align:center;margin-top:8px;">
          <span class="tag" style="background:${levelColor}22;color:${levelColor};
                font-size:14px;padding:6px 20px;">${pred.level} PROBABILITY</span>
        </div>
        <div style="margin-top:20px;width:100%;">
          <div class="skill-bar-bg" style="height:12px;border-radius:6px;">
            <div class="skill-bar-fill"
                 style="width:${pred.score}%;height:100%;border-radius:6px;
                        background:${levelColor};
                        box-shadow:0 0 12px ${levelColor}55;
                        transition:width 1.5s ease;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;margin-top:4px;
                      font-size:10px;font-family:'JetBrains Mono',monospace;color:var(--text3);">
            <span>0%</span><span>LOW</span><span>MED</span><span>HIGH</span><span>100%</span>
          </div>
        </div>
      </div>

      <div class="card accent2">
        <div class="card-title">Decision Tree Path Trace</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:12px;line-height:2.2;">
          ${pred.path.map((p, i) => `
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="color:var(--text3);width:20px;">${i + 1}.</span>
              <span style="color:${p.includes('+') ? 'var(--green)' : 'var(--red)'};">${p}</span>
            </div>`).join('')}
          <div style="border-top:1px solid var(--border);margin-top:8px;padding-top:8px;">
            <span style="color:var(--text2);">Final Score: </span>
            <span style="color:${levelColor};font-weight:700;">${pred.score} / 100</span>
          </div>
        </div>
      </div>
    </div>

    <!-- QUICK STATS -->
    <div class="grid-3 mb16">
      <div class="stat-box">
        <div class="stat-value text-accent">${s.cgpa}</div>
        <div class="stat-label">CGPA</div>
      </div>
      <div class="stat-box">
        <div class="stat-value text-green">${s.assessment.overall || 0}%</div>
        <div class="stat-label">Skill Score</div>
      </div>
      <div class="stat-box">
        <div class="stat-value text-yellow">${s.assessment.aptitude || 0}%</div>
        <div class="stat-label">Aptitude Score</div>
      </div>
    </div>

    <!-- FACTOR BREAKDOWN -->
    <div class="card">
      <div class="card-title">Factor Contribution Breakdown</div>
      ${[
        { label: 'CGPA Weight',      val: cgpaPts,  max: 30, color: 'bar-blue' },
        { label: 'Technical Skills', val: skillPts, max: 35, color: 'bar-green' },
        { label: 'Aptitude',         val: aptPts,   max: 20, color: 'bar-yellow' },
        { label: 'Backlog Record',   val: backPts,  max: 10, color: 'bar-purple' },
      ].map(f => `
        <div class="skill-row">
          <div class="skill-header">
            <span class="skill-name">${f.label}</span>
            <span class="skill-score">${f.val} / ${f.max} pts</span>
          </div>
          <div class="skill-bar-bg">
            <div class="skill-bar-fill ${f.color}" style="width:${f.val / f.max * 100}%"></div>
          </div>
        </div>`).join('')}
    </div>

    <!-- ACTIONS -->
    <div class="mt16 flex gap8">
      <button class="btn btn-primary"
              onclick="showPage('roadmap', document.querySelectorAll('.nav-btn')[6])">
        Get Improvement Plan →
      </button>
      <button class="btn btn-secondary"
              onclick="showPage('companies', document.querySelectorAll('.nav-btn')[5])">
        View Company Eligibility →
      </button>
    </div>
  `;
}
