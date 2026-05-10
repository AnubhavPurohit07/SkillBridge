/* ═══════════════════════════════════════════════
   companies.js  —  Company Eligibility Matching Engine
   ═══════════════════════════════════════════════ */

function loadCompanyMatch() {
  const s = getCurrentStudent();

  if (!s) {
    document.getElementById('company-cards').innerHTML =
      '<div class="empty-page-msg" style="grid-column:span 3;">Please login first</div>';
  
    ['comp-eligible', 'comp-partial', 'comp-ineligible', 'comp-best-ctc']
      .forEach(i => { document.getElementById(i).textContent = '—'; });
  
    return;
  }
  
  const branch     = branchShortName(s.branch);
  const skillScore = s.assessment ? s.assessment.overall   : 0;
  const aptScore   = s.assessment ? s.assessment.aptitude  : 0;

  // ── Match each company ──
  const results = companies.map(c => {
    const cgpaOk    = s.cgpa     >= c.minCGPA;
    const skillOk   = skillScore >= c.minSkill;
    const aptOk     = aptScore   >= c.minAptitude;
    const backlogOk = s.backlogs <= c.backlogs;
    const branchOk  = c.branches.includes(branch);

    const metCount  = [cgpaOk, skillOk, aptOk, backlogOk, branchOk].filter(Boolean).length;

    let status;
    if (!branchOk || !backlogOk) status = 'ineligible';
    else if (metCount >= 4)      status = 'eligible';
    else if (metCount >= 3)      status = 'partial';
    else                         status = 'ineligible';

    return { ...c, status, cgpaOk, skillOk, aptOk, backlogOk, branchOk, metCount };
  }).sort((a, b) => b.ctc - a.ctc);   // Sort by CTC descending

  const eligible   = results.filter(r => r.status === 'eligible');
  const partial    = results.filter(r => r.status === 'partial');
  const ineligible = results.filter(r => r.status === 'ineligible');

  // Update stats
  document.getElementById('comp-eligible').textContent   = eligible.length;
  document.getElementById('comp-partial').textContent    = partial.length;
  document.getElementById('comp-ineligible').textContent = ineligible.length;
  document.getElementById('comp-best-ctc').textContent   = eligible.length
    ? eligible[0].ctc + ' LPA' : 'N/A';

  // Render company cards
  document.getElementById('company-cards').innerHTML = results.map(c => `
    <div class="company-card ${c.status}">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div>
          <div class="company-name">${c.name}</div>
          <div class="company-role">${c.role} · ${c.domain}</div>
        </div>
        <span class="tag ${c.status === 'eligible' ? 'tag-green' : c.status === 'partial' ? 'tag-yellow' : 'tag-red'}">
          ${c.status === 'eligible' ? '✓ Eligible' : c.status === 'partial' ? '~ Partial' : '✗ Not Eligible'}
        </span>
      </div>

      <div class="company-ctc">₹${c.ctc} LPA</div>
      <hr class="divider" style="margin:10px 0;">

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;
                  font-size:11px;font-family:'JetBrains Mono',monospace;">
        <div style="color:${s.cgpa >= c.minCGPA ? 'var(--green)' : 'var(--red)'};">
          ${s.cgpa >= c.minCGPA ? '✓' : '✗'} CGPA ${c.minCGPA}+
        </div>
        <div style="color:${skillScore >= c.minSkill ? 'var(--green)' : 'var(--red)'};">
          ${skillScore >= c.minSkill ? '✓' : '✗'} Skill ${c.minSkill}%+
        </div>
        <div style="color:${aptScore >= c.minAptitude ? 'var(--green)' : 'var(--red)'};">
          ${aptScore >= c.minAptitude ? '✓' : '✗'} Aptitude ${c.minAptitude}%+
        </div>
        <div style="color:${s.backlogs <= c.backlogs ? 'var(--green)' : 'var(--red)'};">
          ${s.backlogs <= c.backlogs ? '✓' : '✗'} Max ${c.backlogs} backlog
        </div>
      </div>
    </div>
  `).join('');
}
