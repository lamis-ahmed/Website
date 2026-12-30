// أشكال الأيقونات (SVG) عشان تشتغل من غير نت
const PATHS = {
  pin: '<path d="M12 23s9-8 9-14a9 9 0 0 0-18 0c0 6 9 14 9 14z"/><circle cx="12" cy="9" r="3.5"/>',
  home: '<path d="M3 11l9-8 9 8v10h-6v-7H9v7H3z"/>',
  file: '<path d="M5 3h10l4 4v14H5zM9 10h6M9 14h6M9 18h4"/>',
  plus: '<circle cx="12" cy="12" r="10"/><path d="M12 7v10M7 12h10"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>',
  bell: '<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 21h4"/>',
  pulse: '<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  place: '<path d="M12 22s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="10" r="2"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  like: '<path d="M7 11v10H3V11zM7 11l5-8c3 0 3 3 2 6h6l-2 12H7"/>'
};
// دالة بترجع الأيقونة باسمها
const icon = name => `<svg viewBox="0 0 24 24">${PATHS[name]}</svg>`;
// بنحمي الصفحة لو المستخدم كتب كود HTML
const safe = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const STATUS = { pending: 'Pending', progress: 'In Progress', resolved: 'Resolved' };

// كلاس البلاغ الواحد: بياناته وشكل الكارت بتاعه
class Report {
  constructor({ title, place, text, image, status = 'pending', views = 0, likes = 0, time = 'just now' }) {
    Object.assign(this, { title, place, text, image, status, views, likes, time, liked: false });
  }
  // لايك أو شيل اللايك
  toggleLike() {
    this.liked = !this.liked;
    this.likes += this.liked ? 1 : -1;
  }
  // هل البلاغ مطابق للبحث والفلتر؟
  matches(query, filter) {
    return (filter === 'all' || this.status === filter) &&
      `${this.title} ${this.place} ${this.text}`.toLowerCase().includes(query);
  }
  // بيعمل كود HTML بتاع الكارت
  toHTML(index) {
    return `<article class="card">
      <div class="photo"><img src="${this.image}" alt=""><span class="badge ${this.status}">${STATUS[this.status]}</span></div>
      <div class="info">
        <h3>${safe(this.title)}</h3>
        <p>${icon('place')} ${safe(this.place)}</p>
        <p>${safe(this.text)}</p>
        <div class="meta">
          <span>${icon('eye')} ${this.views}</span>
          <button data-like="${index}" class="${this.liked ? 'liked' : ''}">${icon('like')} ${this.likes}</button>
          <span>${this.time}</span>
        </div>
      </div>
    </article>`;
  }
}

// كلاس الصفحة كلها: بيتحكم في البلاغات والعرض
class Dashboard {
  constructor(reports, activities) {
    this.reports = reports;
    this.activities = activities;
    this.query = '';
    this.filter = 'all';
    this.dialog = document.querySelector('#dialog');
    this.form = document.querySelector('#form');
    document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
    this.bindEvents();
    this.render();
  }
  // ربط الزراير والبحث بالأحداث
  bindEvents() {
    const $ = s => document.querySelector(s);
    document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => this.dialog.showModal());
    document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => {
      document.querySelectorAll('.nav').forEach(n => n.classList.toggle('active', n === b));
      this.filter = 'all';
      this.query = $('#search').value = '';
      this.render();
      if (b.dataset.view === 'mine') $('#reports').scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    $('#search').oninput = e => { this.query = e.target.value.trim().toLowerCase(); this.render(); };
    $('#stats').onclick = e => {
      const stat = e.target.closest('[data-filter]');
      if (stat) { this.filter = stat.dataset.filter; this.render(); }
    };
    $('#reports').onclick = e => {
      const button = e.target.closest('[data-like]');
      if (button) { this.reports[button.dataset.like].toggleLike(); this.render(); }
    };
    $('#bell').onclick = () => {
      $('#bell em')?.remove();
      $('#activityBox').scrollIntoView({ behavior: 'smooth' });
    };
    $('#learn').onclick = e => { e.preventDefault(); alert('Use "New Report" to send a problem, then follow its status here.'); };
    $('#cancel').onclick = () => this.dialog.close();
    this.form.onsubmit = e => { e.preventDefault(); this.addReport(); };
  }
  // إضافة بلاغ جديد من الفورم
  addReport() {
    const data = new FormData(this.form);
    const [title, place, text] = ['title', 'place', 'text'].map(k => data.get(k).trim());
    if (!title || !place || !text) return alert('Please fill in all fields.');
    const file = data.get('photo');
    const image = file.size ? URL.createObjectURL(file) : 'images/banner.jpg';
    this.reports.unshift(new Report({ title, place, text, image }));
    this.activities.unshift({ type: 'pending', message: `${title} reported`, time: 'just now' });
    this.form.reset();
    this.dialog.close();
    this.render();
  }
  // عدد البلاغات حسب الحالة
  count(status) {
    return this.reports.filter(r => r.status === status).length;
  }
  // رسم الإحصائيات والكروت والنشاط على الشاشة
  render() {
    const stats = [
      ['all', 'Total Reports', this.reports.length, 'file'],
      ['pending', 'Pending', this.count('pending'), 'clock'],
      ['resolved', 'Resolved', this.count('resolved'), 'check']
    ];
    document.querySelector('#stats').innerHTML = stats.map(([key, label, n, ic]) =>
      `<button class="stat ${key} ${this.filter === key ? 'active' : ''}" data-filter="${key}">
        <i>${icon(ic)}</i><span><b>${n}</b>${label}</span></button>`).join('');
    const cards = this.reports
      .map((r, i) => r.matches(this.query, this.filter) ? r.toHTML(i) : '').join('');
    document.querySelector('#reports').innerHTML = cards || '<p>No reports found.</p>';
    const icons = { pending: 'plus', progress: 'clock', resolved: 'check' };
    document.querySelector('#activity').innerHTML = this.activities.map(a =>
      `<li><i class="${a.type}">${icon(icons[a.type])}</i><div>${safe(a.message)}<small>${a.time}</small></div></li>`).join('');
  }
}

// تشغيل الصفحة بالبيانات الأولية
new Dashboard([
  new Report({ title: 'Garbage Overflowing', place: 'Al Rehab City, District 3', text: 'Garbage bins are overflowing on the street.', image: 'images/garbage.jpg', views: 26, likes: 3, time: '2 hours ago' }),
  new Report({ title: 'Broken Street Light', place: 'El Shorouk City, Near the Park', text: 'The street light is not working.', image: 'images/light.jpg', status: 'progress', views: 40, likes: 4, time: '5 hours ago' }),
  new Report({ title: 'Road Hole & Asphalt Damage', place: 'Rehab City, 3rd District', text: 'A big hole in the road, please fix it.', image: 'images/road.jpg', status: 'resolved', views: 6, likes: 6, time: '1 day ago' }),
  new Report({ title: 'Water Main Leak', place: 'El Shorouk City, 2nd District', text: 'A pipe is leaking near the entrance.', image: 'images/water.jpg', views: 12, likes: 0, time: '3 days ago' })
], [
  { type: 'resolved', message: 'Road Hole & Asphalt Damage was resolved', time: '1 day ago' },
  { type: 'progress', message: 'Broken Street Light is being handled', time: '5 hours ago' },
  { type: 'pending', message: 'Water Main Leak reported', time: '3 days ago' }
]);
