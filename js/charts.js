/* ═══════════════════════════════════════════════
   charts.js  —  Canvas Charts & SVG Graphs
   ═══════════════════════════════════════════════ */

/* ── RADAR CHART (used on Dashboard per-student via dashboard.js) ── */
// The per-student version is in dashboard.js → drawRadarChartForStudent()
// This is a fallback/general version used elsewhere if needed.
function drawRadarChart() {
  // Dashboard now uses drawRadarChartForStudent() — this is a no-op
}

/* ── BAR CHART (used on Algorithm page for complexity illustration) ── */
function drawBarChart() {
  const canvas = document.getElementById('barChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const list = getAllStudents()
    .filter(s => s.assessment)
    .map(s => ({ name: s.name.split(' ')[0], score: decisionTree(s).score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  if (!list.length) {
    ctx.font = '13px DM Sans, sans-serif';
    ctx.fillStyle = '#7aa88a'; ctx.textAlign = 'center';
    ctx.fillText('No assessed students yet', W / 2, H / 2);
    return;
  }

  const pad = { l: 42, r: 16, t: 24, b: 50 };
  const bW  = (W - pad.l - pad.r) / list.length - 10;

  // Grid lines
  [0, 25, 50, 75, 100].forEach(v => {
    const y = pad.t + (1 - v / 100) * (H - pad.t - pad.b);
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y);
    ctx.strokeStyle = '#e2ece5'; ctx.lineWidth = 1; ctx.stroke();
    ctx.font = '9px JetBrains Mono, monospace';
    ctx.fillStyle = '#7aa88a'; ctx.textAlign = 'right';
    ctx.fillText(v + '%', pad.l - 5, y + 3);
  });

  // Bars
  list.forEach((s, i) => {
    const x     = pad.l + i * (bW + 10);
    const bH    = (H - pad.t - pad.b) * s.score / 100;
    const y     = H - pad.b - bH;
    const color = s.score >= 75 ? '#16a34a' : s.score >= 45 ? '#d97706' : '#dc2626';
    const colorLt = s.score >= 75 ? '#dcfce7' : s.score >= 45 ? '#fef3c7' : '#fee2e2';

    const grad = ctx.createLinearGradient(0, y, 0, H - pad.b);
    grad.addColorStop(0, color);
    grad.addColorStop(1, colorLt);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, bW, bH, [4, 4, 0, 0]);
    ctx.fill();

    ctx.font = 'bold 10px JetBrains Mono, monospace';
    ctx.fillStyle = color; ctx.textAlign = 'center';
    ctx.fillText(s.score + '%', x + bW / 2, y - 6);

    ctx.font = '10px DM Sans, sans-serif';
    ctx.fillStyle = '#3d6b4f';
    ctx.fillText(s.name.substring(0, 6), x + bW / 2, H - pad.b + 15);
  });
}

/* ── SKILL DEPENDENCY GRAPH (SVG — Algorithm page) ── */
function drawDepGraph() {
  const svg = document.getElementById('depGraph');
  if (!svg) return;
  svg.innerHTML = '';

  // Edges
  skillEdges.forEach(([aId, bId]) => {
    const na = skillNodes.find(n => n.id === aId);
    const nb = skillNodes.find(n => n.id === bId);
    if (!na || !nb) return;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', na.x); line.setAttribute('y1', na.y);
    line.setAttribute('x2', nb.x); line.setAttribute('y2', nb.y);
    line.setAttribute('stroke', '#d1e4d8'); line.setAttribute('stroke-width', '1.5');
    svg.appendChild(line);
  });

  // Nodes
  skillNodes.forEach(n => {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', n.x); circle.setAttribute('cy', n.y); circle.setAttribute('r', '22');
    circle.setAttribute('fill', n.color + '18');
    circle.setAttribute('stroke', n.color); circle.setAttribute('stroke-width', '2');

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', n.x); text.setAttribute('y', n.y + 4);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', n.color);
    text.setAttribute('font-size', '10');
    text.setAttribute('font-family', 'JetBrains Mono');
    text.setAttribute('font-weight', '600');
    text.textContent = n.label;

    g.appendChild(circle); g.appendChild(text);
    svg.appendChild(g);
  });
}
