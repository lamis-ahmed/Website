// أشكال الأيقونات (SVG) عشان تشتغل من غير نت
const PATHS = {
  pin: '<path d="M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13z"/><circle cx="12" cy="9" r="2.5"/>',
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  file: '<path d="M5 3h10l4 4v14H5zM9 11h6M9 15h6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-8 12-8 12 0M16 5a3 3 0 0 1 0 6M18 14c2 1 3 3 3 6"/>',
  gear: '<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
  logout: '<path d="M10 4H4v16h6M9 12h11M16 8l4 4-4 4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',
  bell: '<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 21h4"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  edit: '<path d="M4 20h4L20 8l-4-4L4 16z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>'
};
const icon = name => `<svg class="icon" viewBox="0 0 24 24">${PATHS[name]}</svg>`;
const STATUS = { pending: 'Pending', progress: 'In Progress', resolved: 'Resolved' };

// كلاس البلاغ الواحد
class Report {
  constructor(id, title, place, status, user, image) {
    Object.assign(this, { id, title, place, status, user, image });
  }
  // بيغير الحالة للي بعدها
  nextStatus() {
    const keys = Object.keys(STATUS);
    this.status = keys[(keys.indexOf(this.status) + 1) % keys.length];
  }
  // صف البلاغ في الجدول
  toRow(number) {
    return `<tr>
      <td>${number}</td>
      <td><img src="images/${this.image}" alt=""></td>
      <td><b>${this.title}</b></td>
      <td>${this.place}</td>
      <td><span class="badge ${this.status}">${STATUS[this.status]}</span></td>
      <td>${this.user}</td>
      <td>
        <button data-act="view" data-id="${this.id}" title="View">${icon('eye')}</button>
        <button data-act="edit" data-id="${this.id}" title="Change status">${icon('edit')}</button>
        <button data-act="delete" data-id="${this.id}" title="Delete">${icon('trash')}</button>
      </td>
    </tr>`;
  }
}

// كلاس الرسم البياني
class Chart {
  constructor(svg) { this.svg = svg; }
  draw(values, labels) {
    const x = i => 35 + i * 390 / (values.length - 1);
    const y = v => 140 - v * 130 / 150;
    const grid = [0, 50, 100, 150].map(v =>
      `<line x1="30" x2="430" y1="${y(v)}" y2="${y(v)}" stroke="#e6edfa"/><text x="4" y="${y(v) + 4}">${v}</text>`).join('');
    const points = values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
    const dots = values.map((v, i) =>
      `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#2368ee"><title>${v}</title></circle>
       <text x="${x(i) - 10}" y="162">${labels[i]}</text>`).join('');
    this.svg.innerHTML = `${grid}
      <polygon points="35,140 ${points} 425,140" fill="#2368ee22"/>
      <polyline points="${points}" fill="none" stroke="#2368ee" stroke-width="3"/>${dots}`;
  }
}

// كلاس لوحة التحكم
class Dashboard {
  constructor(reports) {
    this.reports = reports;
    this.filter = 'all';
    this.query = '';
    // الأرقام الإجمالية زي التصميم
    this.totals = { all: 248, pending: 73, progress: 92, resolved: 83 };
    this.chart = new Chart(this.$('#chart'));
    document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
    this.buildNav();
    this.bindEvents();
    this.render();
    this.drawChart('30');
  }
  $(selector) { return document.querySelector(selector); }

  buildNav() {
    const items = [['Dashboard', 'grid', 'all'], ['All Reports', 'file', 'all'], ['In Progress', 'clock', 'progress'],
      ['Resolved', 'check', 'resolved'], ['Users', 'users', ''], ['Settings', 'gear', ''], ['Log Out', 'logout', '']];
    this.$('#nav').innerHTML = items.map(([name, ic, filter], i) =>
      `<button class="nav ${i === 0 ? 'active' : ''}" data-name="${name}" data-filter="${filter}">${icon(ic)}${name}</button>`).join('');
  }
  // رسالة منبثقة
  showMessage(html) {
    this.$('#dialogBody').innerHTML = html;
    this.$('#dialog').showModal();
  }
  setFilter(filter) {
    this.filter = filter;
    this.render();
  }
  drawChart(range) {
    const values = range === '7' ? [20, 55, 40, 70, 60, 95, 80] : [42, 88, 66, 115, 96, 130, 108];
    this.chart.draw(values, ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
  }
  // ربط الأحداث
  bindEvents() {
    this.$('#nav').onclick = e => {
      const button = e.target.closest('.nav');
      if (!button) return;
      const { name, filter } = button.dataset;
      if (name === 'Users') return this.showMessage('<h2>Users</h2>' + this.reports.map(r => `<p>${r.user}</p>`).join(''));
      if (!filter) return this.showMessage(`<h2>${name}</h2><p>This page is not ready yet.</p>`);
      document.querySelectorAll('.nav').forEach(n => n.classList.toggle('active', n === button));
      this.setFilter(filter);
    };
    this.$('#stats').onclick = e => {
      const stat = e.target.closest('.stat');
      if (stat) this.setFilter(stat.dataset.filter);
    };
    this.$('#search').oninput = e => {
      this.query = e.target.value.trim().toLowerCase();
      this.render();
    };
    this.$('#rows').onclick = e => {
      const button = e.target.closest('button');
      if (!button) return;
      const report = this.reports.find(r => r.id === Number(button.dataset.id));
      if (button.dataset.act === 'view') {
        this.showMessage(`<h2>${report.title}</h2><img src="images/${report.image}" alt=""><p>${report.place} | ${report.user}</p><p>${STATUS[report.status]}</p>`);
        return;
      }
      if (button.dataset.act === 'edit') {
        this.totals[report.status]--;
        report.nextStatus();
        this.totals[report.status]++;
      } else {
        this.totals[report.status]--;
        this.totals.all--;
        this.reports = this.reports.filter(r => r !== report);
      }
      this.render();
    };
    this.$('#range').onchange = e => this.drawChart(e.target.value);
    this.$('#viewAll').onclick = () => { this.$('#search').value = this.query = ''; this.setFilter('all'); };
    this.$('#viewMap').onclick = () => this.showMessage('<h2>Reports Locations</h2><img src="images/map.jpg" alt="">');
    this.$('#bell').onclick = () => { this.$('#bell em')?.remove(); this.showMessage('<h2>Notifications</h2><p>3 new reports.</p>'); };
    this.$('#close').onclick = () => this.$('#dialog').close();
  }
  // رسم الإحصائيات والجدول
  render() {
    const stats = [['all', 'Total Reports', 'file', 12], ['pending', 'Pending', 'clock', 5],
      ['progress', 'In Progress', 'gear', 8], ['resolved', 'Resolved', 'check', 15]];
    this.$('#stats').innerHTML = stats.map(([key, label, ic, up]) =>
      `<button class="stat ${key} ${this.filter === key ? 'active' : ''}" data-filter="${key}">
        <i>${icon(ic)}</i><span><b>${this.totals[key]}</b>${label}</span><small>↑ ${up}%</small></button>`).join('');
    const list = this.reports.filter(r =>
      (this.filter === 'all' || r.status === this.filter) &&
      `${r.title} ${r.place} ${r.user}`.toLowerCase().includes(this.query));
    this.$('#rows').innerHTML = list.map((r, i) => r.toRow(i + 1)).join('') || '<tr><td colspan="7">No reports found.</td></tr>';
  }
}

// تشغيل الصفحة
new Dashboard([
  new Report(1, 'Garbage Overflowing', 'El Shorouk City', 'pending', 'Ahmed Mohamed', 'garbage.jpg'),
  new Report(2, 'Broken Street Light', 'Near the Park', 'progress', 'Sara Hassan', 'light.jpg'),
  new Report(3, 'Road Hole', '3rd District', 'resolved', 'Omar Hassan', 'road.jpg')
]);
