class Navbar {
  constructor() {
    this.links = document.querySelectorAll(".nav-links a");
    this.addEvents();
  }

  addEvents() {
    this.links.forEach(link => {
      link.addEventListener("click", () => this.setActive(link));
    });
  }

  setActive(selected) {
    this.links.forEach(link => link.classList.remove("active"));
    selected.classList.add("active");
  }
}

// بيخلي الأرقام تعد من صفر
class Counter {
  constructor(element) {
    this.element = element;
    this.target = parseInt(element.textContent);
    this.suffix = element.textContent.includes("+") ? "+" : "";
    this.current = 0;
    this.step = Math.ceil(this.target / 60);
  }

  start() {
    let timer = setInterval(() => {
      this.current = Math.min(this.current + this.step, this.target);
      this.element.textContent = this.current + this.suffix;

      if (this.current === this.target) {
        clearInterval(timer);
      }
    }, 30);
  }
}

new Navbar();

document.querySelectorAll(".stat-number").forEach(element => {
  new Counter(element).start();
});
