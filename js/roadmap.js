/* ═══════════════════════════════════════════════
   roadmap.js  —  Personalized Learning Roadmap
   ═══════════════════════════════════════════════ */

function loadRoadmap() {
  const el = document.getElementById('roadmap-body');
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

  const pred = decisionTree(s);

  // Compute and sort gaps (highest gap first)
  const gaps = Object.keys(requiredSkills)
    .map(k => ({
      domain:   k,
      actual:   s.assessment[k] || 0,
      required: requiredSkills[k],
      gap:      Math.max(0, requiredSkills[k] - (s.assessment[k] || 0))
    }))
    .sort((a, b) => b.gap - a.gap)
    .filter(g => g.gap > 0);

  const totalWeeks = gaps.reduce((t, g) => t + roadmapTemplates[g.domain].weeks, 0);
  const improvement = Math.min(25, gaps.length * 5);
  const levelColor  = pred.level === 'HIGH'
    ? 'var(--green)' : pred.level === 'MEDIUM' ? 'var(--yellow)' : 'var(--red)';

  el.innerHTML = `
    <!-- OVERVIEW STATS -->
    <div class="grid-2 mb16">
      <div class="card">
        <div class="card-title">Current Placement Score</div>
        <div style="font-size:48px;font-family:'Syne',sans-serif;font-weight:800;
                    color:${levelColor};">${pred.score}%</div>
        <div style="font-size:13px;color:var(--text2);margin-top:8px;">
          Following this roadmap can increase your score by approximately
          <span style="color:var(--green);">+${improvement}%</span>
        </div>
      </div>
      <div class="card accent2">
        <div class="card-title">Roadmap Overview</div>
        <div style="font-size:36px;font-family:'Syne',sans-serif;font-weight:800;
                    color:var(--accent2);">
          ${totalWeeks > 0 ? totalWeeks + ' weeks' : '🎉 All Clear'}
        </div>
        <div style="font-size:13px;color:var(--text2);margin-top:8px;">
          ${totalWeeks > 0
            ? 'Estimated time for full skill gap closure'
            : 'All skills meet requirements — focus on interviews!'}
        </div>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
          ${gaps.map(g => `<span class="tag tag-blue">${domainNames[g.domain]}</span>`).join('')}
        </div>
      </div>
    </div>

    <!-- ROADMAP STEPS -->
    <div class="card">
      <div class="card-title">Personalized Learning Roadmap</div>
      <div style="margin-top:8px;">
        ${gaps.length === 0
          ? `<div style="color:var(--green);text-align:center;padding:40px;font-size:18px;">
               🎉 All skills meet requirements! Focus on mock interviews &amp; placement prep.
             </div>`
          : gaps.map((g, i) => {
              const t = roadmapTemplates[g.domain];
              return `
              <div class="roadmap-item">
                <div class="roadmap-dot"
                     style="background:${t.color}22;border:2px solid ${t.color};color:${t.color};">
                  ${i + 1}
                </div>
                <div class="roadmap-content">
                  <div class="roadmap-title">${t.title}</div>
                  <div class="roadmap-desc">${t.desc}</div>
                  <div style="font-size:12px;color:var(--text3);margin-top:4px;
                              font-family:'JetBrains Mono',monospace;">
                    📚 ${t.resources}
                  </div>
                  <div style="display:flex;gap:8px;margin-top:8px;align-items:center;flex-wrap:wrap;">
                    <span class="roadmap-weeks">⏱ ${t.weeks} weeks</span>
                    <span class="tag tag-red">Gap: −${g.gap}%</span>
                    <span class="tag tag-blue">Target: ${g.required}%</span>
                    <span class="tag tag-green">Current: ${g.actual}%</span>
                  </div>
                </div>
              </div>`;
            }).join('')}

        <!-- Final step always shown -->
        <div class="roadmap-item">
          <div class="roadmap-dot"
               style="background:var(--accent)22;border:2px solid var(--accent);color:var(--accent);">
            🏆
          </div>
          <div class="roadmap-content">
            <div class="roadmap-title">Mock Interviews &amp; Placement Prep</div>
            <div class="roadmap-desc">
              Practice mock interviews, HR rounds, group discussions, and company-specific preparation.
            </div>
            <div style="font-size:12px;color:var(--text3);margin-top:4px;
                        font-family:'JetBrains Mono',monospace;">
              📚 Pramp, InterviewBit, Company-specific prep materials
            </div>
            <div class="roadmap-weeks">⏱ 2 weeks · Final Stage</div>
          </div>
        </div>
      </div>
    </div>
  `;
}
