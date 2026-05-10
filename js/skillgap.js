/* ═══════════════════════════════════════════════
   skillgap.js  —  Skill Gap Analyzer Engine
   Uses Merge Sort semantics to rank gaps by severity
   ═══════════════════════════════════════════════ */

function loadSkillGap() {

  const el = document.getElementById('skillgap-body');
  const s = getCurrentStudent();

  if (!s) {
    el.innerHTML = '<div class="empty-page-msg">Please login first</div>';
    return;
  }

  if (!s || !s.assessment) {
    el.innerHTML = `
      <div class="empty-page-msg">
      No assessment data available.<br><br>
      <button class="btn btn-primary"
      onclick="showPage('assessment', document.querySelectorAll('.nav-btn')[2])">
      Take Assessment →
      </button>
      </div>`;
    return;
  }

  const a = s.assessment;

  // ── Compute & sort gaps (Merge Sort O(n log n)) ──
  const gaps = Object.keys(requiredSkills).map(k => ({
    domain:   k,
    actual:   a[k] || 0,
    required: requiredSkills[k],
    gap:      Math.max(0, requiredSkills[k] - (a[k] || 0))
  })).sort((a, b) => b.gap - a.gap);

  const criticalGaps = gaps.filter(g => g.gap > 20);
  const modGaps      = gaps.filter(g => g.gap > 0 && g.gap <= 20);
  const mastered     = gaps.filter(g => g.gap === 0);

  el.innerHTML = `
    <!-- SUMMARY STATS -->
    <div class="grid-3 mb16">
      <div class="stat-box">
        <div class="stat-value text-red">${criticalGaps.length}</div>
        <div class="stat-label">Critical Gaps</div>
      </div>
      <div class="stat-box">
        <div class="stat-value text-yellow">${modGaps.length}</div>
        <div class="stat-label">Moderate Gaps</div>
      </div>
      <div class="stat-box">
        <div class="stat-value text-green">${mastered.length}</div>
        <div class="stat-label">Skills Mastered</div>
      </div>
    </div>

    <!-- SKILL BARS + PRIORITY PANEL -->
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Skill Gap Analysis — Sorted by Priority</div>
        ${gaps.map(g => {
          const barColor = g.gap > 20 ? 'bar-red' : g.gap > 0 ? 'bar-yellow' : 'bar-green';
          const tagClass = g.gap > 20 ? 'tag-red' : g.gap > 0 ? 'tag-yellow' : 'tag-green';
          const tagLabel = g.gap > 20 ? 'CRITICAL' : g.gap > 0 ? 'MODERATE' : 'MASTERED';
          return `
          <div class="skill-row">
            <div class="skill-header">
              <span class="skill-name">${domainNames[g.domain]}</span>
              <div style="display:flex;gap:8px;align-items:center;">
                <span class="tag ${tagClass}">${tagLabel}</span>
                <span class="skill-score">${g.actual}% / ${g.required}% req.</span>
              </div>
            </div>
            <div style="display:flex;gap:4px;align-items:center;">
              <div class="skill-bar-bg" style="flex:1;">
                <div class="skill-bar-fill ${barColor}" style="width:${g.actual}%"></div>
              </div>
              ${g.gap > 0
                ? `<span style="font-size:11px;color:var(--red);font-family:'JetBrains Mono',monospace;width:40px;">-${g.gap}%</span>`
                : `<span style="font-size:11px;color:var(--green);width:40px;">✓</span>`
              }
            </div>
          </div>`;
        }).join('')}
      </div>

      <div class="card accent2">
        <div class="card-title">Gap Improvement Priorities</div>

        ${criticalGaps.length ? `
        <div style="margin-bottom:12px;">
          <div style="font-size:11px;color:var(--red);font-family:'JetBrains Mono',monospace;margin-bottom:8px;">● CRITICAL — Immediate Attention</div>
          ${criticalGaps.map(g => `
            <div style="padding:10px;background:rgba(255,23,68,.05);border:1px solid rgba(255,23,68,.2);border-radius:8px;margin-bottom:6px;">
              <div style="font-size:13px;font-weight:600;">${domainNames[g.domain]}</div>
              <div style="font-size:12px;color:var(--text2);">Need +${g.gap}% improvement to meet standards</div>
            </div>`).join('')}
        </div>` : ''}

        ${modGaps.length ? `
        <div style="margin-bottom:12px;">
          <div style="font-size:11px;color:var(--yellow);font-family:'JetBrains Mono',monospace;margin-bottom:8px;">◐ MODERATE — Needs Work</div>
          ${modGaps.map(g => `
            <div style="padding:10px;background:rgba(255,214,0,.05);border:1px solid rgba(255,214,0,.2);border-radius:8px;margin-bottom:6px;">
              <div style="font-size:13px;font-weight:600;">${domainNames[g.domain]}</div>
              <div style="font-size:12px;color:var(--text2);">Need +${g.gap}% to clear requirements</div>
            </div>`).join('')}
        </div>` : ''}

        ${mastered.length ? `
        <div>
          <div style="font-size:11px;color:var(--green);font-family:'JetBrains Mono',monospace;margin-bottom:8px;">✓ MASTERED — Keep Maintaining</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${mastered.map(g => `<span class="tag tag-green">${domainNames[g.domain]}</span>`).join('')}
          </div>
        </div>` : ''}
      </div>
    </div>

    <!-- COMPARISON TABLE -->
    <div class="mt24 card green">
      <div class="card-title">Skill vs Requirement Comparison Table</div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Domain</th><th>Your Score</th><th>Required Score</th>
              <th>Gap</th><th>Priority Rank</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${gaps.map((g, i) => `
              <tr>
                <td>${domainNames[g.domain]}</td>
                <td><span class="mono">${g.actual}%</span></td>
                <td><span class="mono text-accent">${g.required}%</span></td>
                <td><span class="mono ${g.gap > 20 ? 'text-red' : g.gap > 0 ? 'text-yellow' : 'text-green'}">
                  ${g.gap > 0 ? '-' + g.gap + '%' : '✓ Met'}
                </span></td>
                <td><span class="tag tag-blue">#${i + 1}</span></td>
                <td><span class="tag ${g.gap > 20 ? 'tag-red' : g.gap > 0 ? 'tag-yellow' : 'tag-green'}">
                  ${g.gap > 20 ? 'Immediate' : g.gap > 0 ? 'Improve' : 'Maintain'}
                </span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
