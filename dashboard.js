/* Offline icon helper: uses the SVG icons defined in dashboard.html */
const icon = name => `<svg class="ico"><use href="#i-${name}"/></svg>`;

/* ====== 1) Animated counters ====== */
document.querySelectorAll('.count').forEach(el => {
  const target = +el.dataset.target;
  const duration = 900;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * p);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
});

/* ====== 2) Sidebar active link ====== */
const menuLinks = document.querySelectorAll('.menu a');
menuLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    menuLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

/* ====== 3) Line chart (drawn with SVG) ====== */
const chartData = {
  7:  [50, 95, 72, 118, 90, 122, 105],
  30: [48, 92, 70, 120, 88, 125, 104],
  90: [60, 80, 110, 70, 130, 95, 115]
};
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function smoothPath(pts) {
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
  }
  return d;
}

function drawChart(range) {
  const svg = document.getElementById('chart');
  const data = chartData[range];
  const W = 600, H = 210;
  const pad = { l: 34, r: 14, t: 12, b: 28 };
  const maxY = 150;
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;

  const pts = data.map((v, i) => ({
    x: pad.l + (innerW / (data.length - 1)) * i,
    y: pad.t + innerH - (v / maxY) * innerH
  }));

  let html = `
    <defs>
      <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#2f6fed" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#2f6fed" stop-opacity="0"/>
      </linearGradient>
    </defs>`;

  // grid lines + y labels
  [0, 50, 100, 150].forEach(v => {
    const y = pad.t + innerH - (v / maxY) * innerH;
    html += `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="#e6ecf7" stroke-width="1"/>`;
    html += `<text x="${pad.l - 8}" y="${y + 3}" font-size="10" fill="#6b7a99" text-anchor="end">${v}</text>`;
  });

  // x labels
  pts.forEach((p, i) => {
    html += `<text x="${p.x}" y="${H - 8}" font-size="10" fill="#6b7a99" text-anchor="middle">${days[i]}</text>`;
  });

  // area + line + points
  const line = smoothPath(pts);
  const area = `${line} L${pts[pts.length - 1].x},${pad.t + innerH} L${pts[0].x},${pad.t + innerH} Z`;
  html += `<path d="${area}" fill="url(#area)"/>`;
  html += `<path d="${line}" fill="none" stroke="#2f6fed" stroke-width="2.5" stroke-linecap="round"/>`;
  pts.forEach((p, i) => {
    html += `<circle cx="${p.x}" cy="${p.y}" r="4" fill="#fff" stroke="#2f6fed" stroke-width="2">
               <title>${days[i]}: ${data[i]} reports</title></circle>`;
  });

  svg.innerHTML = html;
}

const rangeSelect = document.getElementById('rangeSelect');
rangeSelect.addEventListener('change', () => drawChart(rangeSelect.value));
drawChart(rangeSelect.value);

/* ====== 4) Map pins ====== */
const pinsData = [
  { x: 14, y: 34, text: 'Broken Street Light' },
  { x: 33, y: 58, text: 'Road Hole' },
  { x: 55, y: 70, text: 'Garbage Overflowing' },
  { x: 74, y: 78, text: 'Noise Complaint' },
  { x: 86, y: 40, text: 'Park Damage' },
  { x: 94, y: 62, text: 'Broken Street Light' }
];
const map = document.getElementById('map');
const popup = document.getElementById('popup');
const popupText = document.getElementById('popupText');

function showPopup(pin, data) {
  document.querySelectorAll('.pin').forEach(p => p.classList.remove('active'));
  pin.classList.add('active');
  popup.style.left = data.x + '%';
  popup.style.top = data.y + '%';
  popupText.textContent = data.text;
  popup.style.display = 'flex';
}

pinsData.forEach(data => {
  const pin = document.createElement('button');
  pin.className = 'pin';
  pin.innerHTML = icon('pin');
  pin.style.left = data.x + '%';
  pin.style.top = data.y + '%';
  pin.setAttribute('aria-label', data.text);
  pin.addEventListener('click', () => showPopup(pin, data));
  map.appendChild(pin);
});
// open the 3rd pin by default (like the design)
showPopup(map.querySelectorAll('.pin')[2], pinsData[2]);

document.getElementById('viewMap').addEventListener('click', () => {
  alert('Here you can open the full map page.');
});

/* ====== 5) Recent reports table ====== */
const reports = [
  { icon: 'trash',          cls: 't1', title: 'Garbage Overflowing', loc: 'El Shorouk City', status: 'pending',  by: 'Ahmed Mohamed' },
  { icon: 'bulb',      cls: 't2', title: 'Broken Street Light', loc: 'Near the Park',   status: 'progress', by: 'Sara Hassan' },
  { icon: 'road',           cls: 't3', title: 'Road Hole',           loc: '3rd District',    status: 'resolved', by: 'Omar Hassan' },
  { icon: 'volume',    cls: 't2', title: 'Loud Noise at Night', loc: 'Main Street',     status: 'pending',  by: 'Mona Adel' },
  { icon: 'tree',           cls: 't1', title: 'Damaged Park Bench',  loc: 'Central Park',    status: 'progress', by: 'Youssef Ali' }
];
const statusLabel = { pending: 'Pending', progress: 'In Progress', resolved: 'Resolved' };
const statusIcon  = { pending: 'clock', progress: 'settings', resolved: 'check-circle' };

const tbody = document.getElementById('reportsBody');
let showAll = false;
let searchTerm = '';

function renderTable() {
  let list = reports.filter(r =>
    (r.title + r.loc + r.by).toLowerCase().includes(searchTerm)
  );
  if (!showAll) list = list.slice(0, 3);

  tbody.innerHTML = list.map((r, i) => `
    <tr>
      <td>${i + 1}</td>
      <td><span class="thumb ${r.cls}">${icon(r.icon)}</span></td>
      <td class="title-cell">${r.title}</td>
      <td class="loc">${icon('map-pin')}${r.loc}</td>
      <td><span class="status ${r.status}">${icon(statusIcon[r.status])}${statusLabel[r.status]}</span></td>
      <td>${r.by}</td>
      <td><div class="actions">
        <button class="act" title="View">${icon('eye')}</button>
        <button class="act" title="Edit">${icon('edit')}</button>
        <button class="act more" title="More">${icon('more')}</button>
      </div></td>
    </tr>`).join('');

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#6b7a99;padding:18px">No reports found</td></tr>';
  }
}

document.getElementById('viewAll').addEventListener('click', e => {
  showAll = !showAll;
  e.currentTarget.innerHTML = (showAll ? 'Show Less' : 'View All') + ' ' + icon('arrow');
  renderTable();
});

document.getElementById('searchInput').addEventListener('input', e => {
  searchTerm = e.target.value.trim().toLowerCase();
  renderTable();
});

renderTable();
