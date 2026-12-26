class Report {
  constructor(element) {
    this.el = element;   // عنصر الكارت نفسه
 
    // قراءة البيانات من الكارت
    this.title       = element.querySelector(".card_title").textContent.trim();
    this.location    = element.querySelector(".card_location").textContent.trim();
    this.description = element.querySelector(".card_desc").textContent.trim();
    this.status      = Report.readStatus(element);   // pending | progress | resolved
    this.createdAt   = Report.readTime(element.querySelector(".card_time").textContent);
 
    // اللايك: أول span جوه card_meta
    this.likeEl = element.querySelector(".card_meta span");
    this.likes  = parseInt(this.likeEl.textContent, 10) || 0;
    this.liked  = false;
 
    // نخليه قابل للضغط (الستايل بتاعه في الـ CSS: .is-like و .is-liked)
    this.likeEl.classList.add("is-like");
    this.likeEl.setAttribute("role", "button");
    this.likeEl.setAttribute("tabindex", "0");
  }
 
  /* الحالة من كلاس الـ span: status_pending / status_progress / status_resolved */
  static readStatus(element) {
    const badge = element.querySelector("[class^='status_']");
    if (!badge) return "pending";
    if (badge.classList.contains("status_resolved")) return "resolved";
    if (badge.classList.contains("status_progress")) return "progress";
    return "pending";
  }
 
  /* يحوّل "2 hours ago" لوقت بالـ milliseconds (عشان الترتيب) */
  static readTime(text) {
    const match = text.match(/(\d+)\s*(minute|hour|day)/i);
    if (!match) return Date.now();
    const unit = { minute: 60e3, hour: 3600e3, day: 86400e3 }[match[2].toLowerCase()];
    return Date.now() - Number(match[1]) * unit;
  }
 
  /* هل البلاغ بيطابق التاب المختار وكلمة البحث؟ */
  matches(filter, query) {
    const okStatus = filter === "all" || this.status === filter;
    const okQuery  = `${this.title} ${this.location} ${this.description}`
                       .toLowerCase().includes(query);
    return okStatus && okQuery;
  }
 
  /* لايك / إلغاء لايك، ويحدّث الكارت في الصفحة */
  toggleLike() {
    this.liked = !this.liked;
    this.likes += this.liked ? 1 : -1;
 
    const icon = this.likeEl.querySelector("i");
    icon.classList.toggle("fa-regular", !this.liked);   // الأيقونة الفاضية
    icon.classList.toggle("fa-solid", this.liked);      // الأيقونة المليانة
    this.likeEl.lastChild.textContent = ` ${this.likes}`;
    this.likeEl.classList.toggle("is-liked", this.liked);
  }
 
  show() { this.el.style.display = ""; }
  hide() { this.el.style.display = "none"; }
}
 
 
/* =====================================================
   2. ReportList: مجموعة البلاغات
   ===================================================== */
class ReportList {
  /* خيارات الترتيب: الاسم + دالة المقارنة */
  static SORTS = [
    { label: "Latest",     compare: (a, b) => b.createdAt - a.createdAt },
    { label: "Oldest",     compare: (a, b) => a.createdAt - b.createdAt },
    { label: "Most Liked", compare: (a, b) => b.likes - a.likes },
  ];
 
  constructor(cardElements) {
    this.reports   = [...cardElements].map(el => new Report(el));
    this.container = cardElements[0].parentElement;   // الـ section اللي فيه الكروت
 
    // رسالة "مفيش نتايج" (مخفية في الأول). ستايلها .empty في الـ CSS
    this.emptyEl = document.createElement("p");
    this.emptyEl.className = "empty";
    this.emptyEl.textContent = "No reports found.";
    this.emptyEl.style.display = "none";
    this.container.appendChild(this.emptyEl);
  }
 
  findByElement(el) {
    return this.reports.find(r => r.el === el);
  }
 
  /* يطبّق الفلتر والبحث والترتيب على الصفحة */
  update({ filter, query, sortIndex }) {
    const sorted = [...this.reports].sort(ReportList.SORTS[sortIndex].compare);
    let visible = 0;
 
    sorted.forEach(report => {
      this.container.insertBefore(report.el, this.emptyEl);   // ترتيب الكروت
      if (report.matches(filter, query)) { report.show(); visible++; }
      else { report.hide(); }
    });
 
    this.emptyEl.style.display = visible ? "none" : "";
  }
}
 
 
/* =====================================================
   3. Dashboard: بيربط عناصر الصفحة بالقايمة
   ===================================================== */
class Dashboard {
  /* نص كل تاب -> قيمة الفلتر */
  static FILTERS = {
    "all reports": "all",
    "pending":     "pending",
    "in progress": "progress",
    "resolved":    "resolved",
  };
 
  constructor() {
    this.list     = new ReportList(document.querySelectorAll(".card"));
    this.tabEls   = document.querySelectorAll(".tabs button");
    this.searchEl = document.querySelector(".search input");
    this.sortEl   = document.querySelector(".sort");
 
    // حالة الصفحة الحالية
    this.filter    = "all";
    this.query     = "";
    this.sortIndex = 0;
  }
 
  init() {
    // التاب النشط في الـ HTML عليه tab_active بس. بنضيفله "tab" كمان
    // عشان ياخد الستايل الأساسي (الارتفاع والمسافات) زي باقي التابات.
    this.tabEls.forEach(tab => tab.classList.add("tab"));
 
    this.bindEvents();
    this.render();
  }
 
  bindEvents() {
    // التابات: التاب المختار عليه tab_active
    this.tabEls.forEach(tab => {
      tab.addEventListener("click", () => {
        this.filter = Dashboard.FILTERS[tab.textContent.trim().toLowerCase()] || "all";
        this.tabEls.forEach(t => t.classList.toggle("tab_active", t === tab));
        this.render();
      });
    });
 
    // البحث (كل ما تكتبي حرف)
    this.searchEl.addEventListener("input", () => {
      this.query = this.searchEl.value.trim().toLowerCase();
      this.render();
    });
 
    // الترتيب: كل ضغطة تروح للخيار اللي بعده
    this.sortEl.addEventListener("click", () => {
      this.sortIndex = (this.sortIndex + 1) % ReportList.SORTS.length;
      this.sortEl.innerHTML =
        `Sort by: ${ReportList.SORTS[this.sortIndex].label} <i class="fa-solid fa-chevron-down"></i>`;
      this.render();
    });
 
    // اللايك: مستمع واحد على القايمة كلها (بالماوس وبالكيبورد)
    const onLike = (e) => {
      const likeEl = e.target.closest(".is-like");
      if (!likeEl) return;
      if (e.type === "keydown") {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
      }
      this.list.findByElement(likeEl.closest(".card"))?.toggleLike();
    };
    this.list.container.addEventListener("click", onLike);
    this.list.container.addEventListener("keydown", onLike);
  }
 
  render() {
    this.list.update({ filter: this.filter, query: this.query, sortIndex: this.sortIndex });
  }
}
 

document.addEventListener("DOMContentLoaded", () => new Dashboard().init());