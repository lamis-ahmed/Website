'use strict';

/* =====================================================================
   Rasd | My Reports  -  written with OOP (classes)

   Icon            -> draws SVG icons (no internet needed)
   Scene           -> draws the report illustrations (replace with real photos later)
   Report          -> one report (data + small behaviors)
   ReportStore     -> holds all reports, search and statistics
   ReportCard      -> builds a normal report card
   WideReportCard  -> extends ReportCard (horizontal card)
   Counter         -> animates numbers
   ProgressRing    -> the circular % indicator in the hero
   StatsPanel      -> updates the hero numbers + ring
   ActivityPanel   -> "Recent Activity & Timeline" box
   Toast           -> small message at the bottom
   Sidebar         -> active link handling
   App             -> connects everything together
   ===================================================================== */


/* ---------------------------------------------------------------- Icon */
class Icon {
  static paths = {
    'pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3.2" fill="#fff" stroke="none"/>',
    'home': '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    'file': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
    'plus-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
    'plus': '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    'bell': '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    'settings': '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    'logout': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    'search': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    'help': '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    'eye': '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    'edit': '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    'like': '<path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    'check': '<polyline points="20 6 9 17 4 12"/>'
  };

  static render(name, extraClass = '') {
    const cls = name === 'pin' ? `ico ico-solid ${extraClass}` : `ico ${extraClass}`;
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${Icon.paths[name] || ''}</svg>`;
  }

  // Replaces every <span data-icon="name"></span> in the page with the SVG icon
  static hydrate(root = document) {
    root.querySelectorAll('[data-icon]').forEach(el => {
      el.innerHTML = Icon.render(el.dataset.icon);
    });
  }
}


/* ---------------------------------------------------------------- Scene */
// Simple illustrations so the page works without any image files.
// To use a real photo instead, give the report a `photo: 'images/xxx.jpg'` value.
class Scene {
  static draw(type) {
    const frame = (inner) =>
      `<svg viewBox="0 0 330 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
    switch (type) {

      case 'garbage':
        return frame(`
          <defs><linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d3df"/><stop offset="1" stop-color="#eef1f4"/></linearGradient></defs>
          <rect width="330" height="170" fill="url(#g-sky)"/>
          <rect x="0" y="14" width="96" height="100" fill="#b7a28b"/>
          <rect x="236" y="6" width="94" height="108" fill="#a48e78"/>
          <rect x="100" y="48" width="130" height="66" fill="#cfc6ba"/>
          <g fill="#6f7b86" opacity=".7">
            <rect x="12" y="26" width="14" height="18"/><rect x="34" y="26" width="14" height="18"/><rect x="56" y="26" width="14" height="18"/>
            <rect x="12" y="56" width="14" height="18"/><rect x="34" y="56" width="14" height="18"/><rect x="56" y="56" width="14" height="18"/>
            <rect x="252" y="20" width="14" height="18"/><rect x="276" y="20" width="14" height="18"/><rect x="300" y="20" width="14" height="18"/>
            <rect x="252" y="52" width="14" height="18"/><rect x="276" y="52" width="14" height="18"/><rect x="300" y="52" width="14" height="18"/>
          </g>
          <rect y="108" width="330" height="62" fill="#6c7178"/>
          <rect y="104" width="330" height="10" fill="#9b9b97"/>
          <rect x="20" y="112" width="80" height="26" rx="8" fill="#e6e8eb"/>
          <circle cx="38" cy="140" r="8" fill="#2b2e33"/><circle cx="82" cy="140" r="8" fill="#2b2e33"/>
          <rect x="30" y="116" width="56" height="9" rx="3" fill="#9fb4c7"/>
          <polygon points="118,84 206,84 214,66 126,60" fill="#2f3b35"/>
          <rect x="118" y="84" width="92" height="54" rx="4" fill="#3d4a43"/>
          <rect x="118" y="96" width="92" height="4" fill="#2a352f"/>
          <ellipse cx="226" cy="132" rx="16" ry="12" fill="#1f2326"/>
          <ellipse cx="248" cy="138" rx="12" ry="9" fill="#e8e8e8"/>
          <ellipse cx="100" cy="146" rx="13" ry="9" fill="#2a2d31"/>
          <g fill="#d8d8d8"><rect x="170" y="148" width="10" height="5"/><rect x="190" y="152" width="14" height="4"/><rect x="144" y="150" width="8" height="5"/><rect x="262" y="148" width="10" height="4"/></g>`);

      case 'streetlight':
        return frame(`
          <defs>
            <linearGradient id="s-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1020"/><stop offset="1" stop-color="#1c2740"/></linearGradient>
            <radialGradient id="s-glow"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="330" height="170" fill="url(#s-bg)"/>
          <rect x="0" y="16" width="104" height="100" fill="#121a2c"/>
          <rect x="240" y="4" width="90" height="112" fill="#10182a"/>
          <rect x="108" y="60" width="124" height="56" fill="#17213a"/>
          <g fill="#f6d77a" opacity=".85">
            <rect x="14" y="30" width="9" height="12"/><rect x="48" y="52" width="9" height="12"/><rect x="72" y="30" width="9" height="12"/>
            <rect x="256" y="24" width="9" height="12"/><rect x="290" y="46" width="9" height="12"/><rect x="262" y="70" width="9" height="12"/>
            <rect x="126" y="74" width="8" height="10"/><rect x="190" y="82" width="8" height="10"/>
          </g>
          <rect y="112" width="330" height="58" fill="#151a24"/>
          <rect y="110" width="330" height="6" fill="#262d3b"/>
          <g fill="#ffffff" opacity=".28"><rect x="40" y="144" width="30" height="3"/><rect x="130" y="148" width="40" height="3"/><rect x="240" y="152" width="50" height="3"/></g>
          <circle cx="204" cy="24" r="52" fill="url(#s-glow)"/>
          <rect x="202" y="24" width="4" height="92" fill="#2a303c"/>
          <rect x="192" y="22" width="22" height="5" rx="2" fill="#2a303c"/>
          <circle cx="204" cy="28" r="4" fill="#fff7cf"/>`);

      case 'road':
        return frame(`
          <defs><linearGradient id="r-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7dee6"/><stop offset="1" stop-color="#eef1f3"/></linearGradient></defs>
          <rect width="330" height="170" fill="url(#r-sky)"/>
          <rect x="0" y="22" width="330" height="26" fill="#b8bfc5"/>
          <g fill="#6a8f5d"><circle cx="30" cy="36" r="16"/><circle cx="110" cy="34" r="18"/><circle cx="210" cy="36" r="16"/><circle cx="300" cy="34" r="17"/></g>
          <rect y="48" width="330" height="122" fill="#8c8f94"/>
          <rect x="286" y="48" width="44" height="122" fill="#b9b9b4"/>
          <rect x="282" y="48" width="5" height="122" fill="#d9d9d4"/>
          <g fill="#ffffff" opacity=".75"><rect x="20" y="60" width="38" height="4"/><rect x="110" y="62" width="40" height="4"/><rect x="210" y="60" width="40" height="4"/></g>
          <ellipse cx="150" cy="112" rx="64" ry="20" fill="#2d2f33"/>
          <ellipse cx="150" cy="114" rx="48" ry="13" fill="#1f2124"/>
          <g stroke="#3a3c40" stroke-width="2.5" fill="none" stroke-linecap="round">
            <path d="M80 104 L58 92 L40 94"/><path d="M96 126 L74 140 L56 138"/><path d="M214 106 L240 98 L262 100"/><path d="M200 128 L226 142"/>
          </g>
          <ellipse cx="128" cy="140" rx="30" ry="6" fill="#9a9da2"/>`);

      case 'leak':
        return frame(`
          <defs><linearGradient id="l-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8186"/><stop offset="1" stop-color="#a5a8ab"/></linearGradient></defs>
          <rect width="330" height="170" fill="url(#l-wall)"/>
          <rect y="96" width="330" height="74" fill="#85888c"/>
          <rect y="92" width="330" height="8" fill="#a9acaf"/>
          <rect x="0" y="0" width="40" height="96" fill="#6f7377"/>
          <rect x="154" y="6" width="14" height="94" fill="#4f545b"/>
          <rect x="148" y="52" width="26" height="10" rx="2" fill="#3f444a"/>
          <g stroke="#bfe3f7" stroke-width="3" stroke-linecap="round" fill="none" opacity=".9">
            <path d="M161 62 C150 76 138 92 126 112"/><path d="M161 62 C170 78 182 94 196 112"/><path d="M161 62 C158 80 156 96 156 114"/>
          </g>
          <ellipse cx="165" cy="136" rx="120" ry="26" fill="#4f7491" opacity=".85"/>
          <ellipse cx="165" cy="134" rx="80" ry="16" fill="#6d93b0" opacity=".7"/>
          <g fill="none" stroke="#ffffff" opacity=".55"><ellipse cx="160" cy="132" rx="28" ry="6"/><ellipse cx="160" cy="132" rx="50" ry="10"/></g>`);

      default:
        return frame('<rect width="330" height="170" fill="#cfd6e0"/>');
    }
  }
}


/* -------------------------------------------------------------- Report */
class Report {
  static STATUS = {
    pending:  { label: 'Pending',     stage: 0 },
    progress: { label: 'In Progress', stage: 1 },
    resolved: { label: 'Resolved',    stage: 2 }
  };

  constructor({ id, title, location, status, description, views, likes, timeAgo, scene, photo = null }) {
    this.id = id;
    this.title = title;
    this.location = location;
    this.status = status;
    this.description = description;
    this.views = views;
    this.likes = likes;
    this.timeAgo = timeAgo;
    this.scene = scene;
    this.photo = photo;   // e.g. 'images/garbage.jpg'
    this.liked = false;
  }

  get label()      { return Report.STATUS[this.status].label; }
  get stage()      { return Report.STATUS[this.status].stage; }
  get isResolved() { return this.status === 'resolved'; }
  get canEdit()    { return this.status === 'pending'; }
  get note()       { return this.status === 'pending' ? 'Expected response: 24h' : this.description; }

  toggleLike() {
    this.liked = !this.liked;
    this.likes += this.liked ? 1 : -1;
    return this.likes;
  }

  matches(query) {
    const q = query.trim().toLowerCase();
    return !q || [this.title, this.location, this.label, this.description].join(' ').toLowerCase().includes(q);
  }
}


/* --------------------------------------------------------- ReportStore */
class ReportStore {
  constructor(reports = []) {
    this.reports = reports;
  }

  add(report) { this.reports.push(report); }

  search(query) { return this.reports.filter(r => r.matches(query)); }

  count(status) { return this.reports.filter(r => r.status === status).length; }

  get totalLikes() { return this.reports.reduce((sum, r) => sum + r.likes, 0); }

  stats() {
    const total = this.reports.length;
    const resolved = this.count('resolved');
    return {
      total,
      pending: this.count('pending'),
      progress: this.count('progress'),
      resolved,
      percent: total ? Math.round((resolved / total) * 100) : 0
    };
  }
}


/* ---------------------------------------------------------- ReportCard */
class ReportCard {
  constructor(report, toast) {
    this.report = report;
    this.toast = toast;
  }

  get className() { return 'card'; }

  media() {
    const r = this.report;
    const picture = r.photo
      ? `<img src="${r.photo}" alt="${r.title}">`
      : Scene.draw(r.scene);
    return picture;
  }

  badge() {
    return `<span class="badge ${this.report.status}">${this.report.label}</span>`;
  }

  tracker() {
    const r = this.report;
    const labels = r.isResolved
      ? `<div class="labels single"><span class="on">Resolved / Closed</span></div>`
      : `<div class="labels">
           <span class="${r.stage >= 0 ? 'on' : ''}">Submitted</span>
           <span class="${r.stage >= 1 ? 'on' : ''}">In Progress</span>
           <span>Resolved</span>
         </div>`;
    return `
      <div class="tracker ${r.status}">
        <div class="track"><span class="fill"></span></div>
        <i class="dot-step d1"></i><i class="dot-step d2"></i>
        <span class="dot-step d3">${r.isResolved ? Icon.render('check') : ''}</span>
      </div>${labels}`;
  }

  noteHtml() {
    const r = this.report;
    return `<p class="note">${r.note}</p>${r.isResolved ? '<p class="note ok">Resolved</p>' : ''}`;
  }

  footer() {
    const r = this.report;
    const actions = r.canEdit
      ? `<div class="actions">
           <button class="act" data-action="edit" title="Edit">${Icon.render('edit')}</button>
           <button class="act" data-action="view" title="View">${Icon.render('eye')}</button>
         </div>`
      : '';
    return `
      <div class="card-foot">
        <span class="stat">${Icon.render('eye')} ${r.views}</span>
        <button class="like-btn" data-action="like" title="Support this report">${Icon.render('like')} <span class="likes">${r.likes}</span></button>
        <span class="stat">${Icon.render('calendar')} ${r.timeAgo}</span>
        ${actions}
      </div>`;
  }

  template() {
    const r = this.report;
    return `
      <div class="card-media">${this.media()}${this.badge()}</div>
      <div class="card-body">
        <h3>${r.title}</h3>
        <p class="loc">${r.location}</p>
        ${this.tracker()}
        ${this.noteHtml()}
        <div class="spacer"></div>
        ${this.footer()}
      </div>`;
  }

  render() {
    const el = document.createElement('article');
    el.className = this.className;
    el.innerHTML = this.template();
    this.bind(el);
    return el;
  }

  bind(el) {
    el.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === 'like') this.onLike(btn);
      if (action === 'edit') this.toast.show(`Editing: ${this.report.title}`);
      if (action === 'view') this.toast.show(`Opening: ${this.report.title}`);
    });
  }

  onLike(btn) {
    const count = this.report.toggleLike();
    btn.classList.toggle('liked', this.report.liked);
    btn.querySelector('.likes').textContent = count;
  }
}


/* ------------------------------------------------------ WideReportCard */
// Inherits everything from ReportCard and only changes the layout.
class WideReportCard extends ReportCard {
  get className() { return 'card wide'; }

  template() {
    const r = this.report;
    return `
      <div class="card-media">${this.media()}</div>
      <div class="card-body">
        <div class="card-head">
          <div>
            <h3>${r.title}</h3>
            <p class="loc">${r.location}</p>
          </div>
          ${this.badge()}
        </div>
        ${this.tracker()}
        ${this.noteHtml()}
        <div class="spacer"></div>
        ${this.footer()}
      </div>`;
  }
}


/* ------------------------------------------------------------- Counter */
class Counter {
  static animate(el, target, duration = 800) {
    const start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * p);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}


/* -------------------------------------------------------- ProgressRing */
class ProgressRing {
  constructor(rootEl) {
    this.circle = rootEl.querySelector('.ring-fg');
    this.radius = +this.circle.getAttribute('r');
    this.length = 2 * Math.PI * this.radius;
    this.circle.style.strokeDasharray = this.length;
    this.circle.style.strokeDashoffset = this.length;
  }

  update(percent) {
    // small delay so the animation is visible on load
    setTimeout(() => {
      this.circle.style.strokeDashoffset = this.length * (1 - percent / 100);
    }, 100);
  }
}


/* ---------------------------------------------------------- StatsPanel */
class StatsPanel {
  constructor(store) {
    this.store = store;
    this.ring = new ProgressRing(document.getElementById('ring'));
    this.percentEl = document.getElementById('ringPercent');
    this.noteEl = document.getElementById('ringNote');
  }

  render() {
    const s = this.store.stats();
    ['total', 'pending', 'progress', 'resolved'].forEach(key => {
      Counter.animate(document.querySelector(`[data-stat="${key}"]`), s[key]);
    });
    this.percentEl.textContent = `${s.percent}%`;
    this.noteEl.textContent = `${s.resolved} of ${s.total} completed`;
    this.ring.update(s.percent);
  }
}


/* ------------------------------------------------------- ActivityPanel */
class ActivityPanel {
  constructor(store, container) {
    this.store = store;
    this.container = container;
    this.events = [
      { type: 'resolved', text: 'Road Hole & Asphalt Damage was marked as resolved', time: '1 day ago' },
      { type: 'progress', text: 'Broken Street Light is now being handled', time: '5 hours ago' }
    ];
  }

  sparkline(values) {
    const w = 60, h = 24, max = Math.max(...values);
    const pts = values.map((v, i) => `${(i / (values.length - 1)) * w},${h - (v / max) * (h - 4) - 2}`).join(' ');
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true">
              <polyline points="${pts}" fill="none" stroke="#2f5de0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>`;
  }

  render() {
    const s = this.store.stats();
    const goal = 20;
    const support = Math.min(100, Math.round((this.store.totalLikes / goal) * 100));

    this.container.innerHTML = `
      <div class="col">
        <h4>Quick Statistics</h4>
        <div class="qs-big"><span>Total Reports</span>${this.sparkline([1, 1, 2, 2, 3, 3, s.total])}</div>
        <div class="qs-row">Pending <strong>${s.pending}</strong></div>
        <div class="qs-row">Avg. response time <strong>18h</strong></div>
      </div>
      <div class="col">
        <h4>Community Impacts</h4>
        <div class="qs-row">Neighbors' upvotes <strong>${this.store.totalLikes}</strong></div>
        <div class="bar"><span data-width="${support}"></span></div>
        <small>${support}% of the ${goal}-upvote goal</small>
      </div>
      <ul class="timeline">
        ${this.events.map(e => `
          <li><i class="t-${e.type}"></i><div>${e.text}<small>${e.time}</small></div></li>`).join('')}
      </ul>`;

    // animate the bar
    requestAnimationFrame(() => {
      const bar = this.container.querySelector('.bar span');
      if (bar) bar.style.width = bar.dataset.width + '%';
    });
  }
}


/* --------------------------------------------------------------- Toast */
class Toast {
  constructor(el) {
    this.el = el;
    this.timer = null;
  }

  show(message) {
    this.el.textContent = message;
    this.el.classList.add('show');
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.el.classList.remove('show'), 2000);
  }
}


/* ------------------------------------------------------------- Sidebar */
class Sidebar {
  constructor(toast) {
    this.links = document.querySelectorAll('.menu a');
    this.toast = toast;
  }

  init() {
    this.links.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        this.links.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }
}


/* ----------------------------------------------------------------- App */
class App {
  constructor() {
    this.toast = new Toast(document.getElementById('toast'));
    this.store = new ReportStore(App.sampleData().map(d => new Report(d)));
    this.grid = document.getElementById('reportsGrid');
    this.activityEl = document.getElementById('activity');

    this.stats = new StatsPanel(this.store);
    this.activity = new ActivityPanel(this.store, document.getElementById('activityBody'));
    this.sidebar = new Sidebar(this.toast);
  }

  static sampleData() {
    return [
      { id: 1, title: 'Garbage Overflowing', location: 'Al Rehab City, District 3', status: 'pending',
        description: 'Garbage bins are overflowing on the street.', views: 26, likes: 3, timeAgo: '2 hours ago', scene: 'garbage' },
      { id: 2, title: 'Broken Street Light', location: 'El Shorouk City, Near the Park', status: 'progress',
        description: 'The street light is not working, making the area dark at night.', views: 40, likes: 4, timeAgo: '5 hours ago', scene: 'streetlight' },
      { id: 3, title: 'Road Hole & Asphalt Damage', location: 'Rehab City, 3rd District', status: 'resolved',
        description: 'A big hole in the road, please fix it soon.', views: 6, likes: 6, timeAgo: '1 day ago', scene: 'road' },
      { id: 4, title: 'Water Main Leak', location: 'El Shorouk City, 2nd District', status: 'pending',
        description: 'A pipe is leaking near the entrance of the building.', views: 12, likes: 0, timeAgo: '3 days ago', scene: 'leak' }
    ];
  }

  // first 3 cards are normal, the rest are wide (uses inheritance)
  createCard(report, index) {
    const CardClass = index < 3 ? ReportCard : WideReportCard;
    return new CardClass(report, this.toast).render();
  }

  renderCards(reports) {
    this.grid.querySelectorAll('.card, .empty').forEach(el => el.remove());
    const fragment = document.createDocumentFragment();

    if (reports.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty';
      empty.textContent = 'No reports match your search.';
      fragment.appendChild(empty);
    } else {
      reports.forEach((r, i) => fragment.appendChild(this.createCard(r, i)));
    }
    this.grid.insertBefore(fragment, this.activityEl);
  }

  bindEvents() {
    document.getElementById('searchInput').addEventListener('input', e => {
      this.renderCards(this.store.search(e.target.value));
    });
    document.getElementById('newReportBtn').addEventListener('click', () => {
      this.toast.show('Opening the new report form...');
    });
  }

  init() {
    Icon.hydrate();
    this.sidebar.init();
    this.stats.render();
    this.renderCards(this.store.reports);
    this.activity.render();
    this.bindEvents();
  }
}

document.addEventListener('DOMContentLoaded', () => new App().init());
