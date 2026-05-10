/* ═══════════════════════════════════════════════
   rankings.js  —  Student Rankings (Max-Heap / Priority Queue)
   ═══════════════════════════════════════════════ */

function renderRankings() {

  const current = getCurrentStudent();

  if (!current) {
    const tbody = document.getElementById('rankBody');
    tbody.innerHTML = `
      <tr>
        <td colspan="9" class="empty-msg">
          Please login first
        </td>
      </tr>
    `;
    return;
  }
  const sortBy = document.getElementById('rank-sort').value;
  const tbody  = document.getElementById('rankBody');

  // Build enriched student list
  const list = getAllStudents().map(s => {
    const pred        = s.assessment ? decisionTree(s) : { score: 0, level: 'LOW' };
    const branchShort = branchShortName(s.branch);
    const skillScore  = s.assessment ? s.assessment.overall : 0;

    // Count eligible companies
    const eligibleCount = companies.filter(c => {
      const apt = s.assessment ? s.assessment.aptitude : 0;
      return (
        s.cgpa     >= c.minCGPA     &&
        skillScore >= c.minSkill    &&
        apt        >= c.minAptitude &&
        s.backlogs <= c.backlogs    &&
        c.branches.includes(branchShort)
      );
    }).length;

    return {
      ...s,
      placementScore: pred.score,
      placementLevel: pred.level,
      skillScore,
      eligibleCount,
      branchShort
    };
  });

  // ── Sort (Max-Heap semantics: highest value first) ──
  list.sort((a, b) => {
    if (sortBy === 'placement') return b.placementScore - a.placementScore;
    if (sortBy === 'skill')     return b.skillScore     - a.skillScore;
    if (sortBy === 'cgpa')      return b.cgpa           - a.cgpa;
    return 0;
  });

  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="9" class="empty-msg">No students registered yet</td></tr>';
    return;
  }

  tbody.innerHTML = list.map((s, i) => {
    const medal   = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : '';
    const lvlClass = s.placementLevel === 'HIGH'
      ? 'tag-green' : s.placementLevel === 'MEDIUM'
      ? 'tag-yellow' : 'tag-red';
    const lvlColor = s.placementLevel === 'HIGH'
      ? 'var(--green)' : s.placementLevel === 'MEDIUM'
      ? 'var(--yellow)' : 'var(--red)';
    const avatarColor = avatarColors[i % avatarColors.length];

    return `
      <tr>
        <td>
          <span class="mono text-accent">#${i + 1}</span> ${medal}
        </td>
        <td>
          <div class="flex gap8">
            <div class="avatar"
                 style="background:${avatarColor}22;color:${avatarColor};
                        font-size:12px;width:32px;height:32px;">
              ${s.name[0]}
            </div>
            <span>${s.name}</span>
          </div>
        </td>
        <td class="mono text-accent2">${s.id}</td>
        <td><span class="tag tag-blue">${s.branchShort}</span></td>
        <td class="mono">${s.cgpa}</td>
        <td>
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="skill-bar-bg" style="width:70px;">
              <div class="skill-bar-fill bar-blue" style="width:${s.skillScore}%"></div>
            </div>
            <span class="mono" style="font-size:11px;">${s.skillScore}%</span>
          </div>
        </td>
        <td>
          <span style="font-family:'Syne',sans-serif;font-weight:700;
                       font-size:16px;color:${lvlColor};">
            ${s.placementScore}%
          </span>
        </td>
        <td><span class="tag tag-blue">${s.eligibleCount} cos.</span></td>
        <td><span class="tag ${lvlClass}">${s.placementLevel}</span></td>
      </tr>`;
  }).join('');
}
