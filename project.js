// =======================
// 프로젝트 데이터
// 상세 정보는 project-data.js에서 관리합니다.
// 새 프로젝트를 추가할 때는 아래 배열에 항목을 추가하세요.
// =======================
const projects = [
  { id: "utility1", title: "Utility 1", date: "2024-01-01", desc: "description", image: "./components/bg.png", category: "utility" },
  { id: "utility2", title: "Utility 2", date: "2024-02-01", desc: "description2", image: "./components/bg.png", category: "utility" },
  { id: "game1", title: "Game 1", date: "2024-03-01", desc: "description3", image: "./components/bg.png", category: "game" },
  { id: "game2", title: "Game 2", date: "2024-04-01", desc: "description4", image: "./components/bg.png", category: "game" },
  { id: "utility3", title: "Utility 3", date: "2024-05-01", desc: "description5", image: "./components/bg.png", category: "utility" },
];

const container = document.querySelector(".project-list");
if (container) {
  container.innerHTML = projects.map((project) => `
    <a href="./project-detail.html?id=${encodeURIComponent(project.id)}" class="project-link">
      <article data-filter="${project.category}">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
        <div class="card-header"><h3>${project.title}</h3><span>${project.date}</span></div>
        <p>${project.desc}</p>
      </article>
    </a>
  `).join("");
}

const filterBtns = document.querySelectorAll(".filter-btn");
const slider = document.querySelector(".slider");
const hover = document.querySelector(".hover-slider");

function moveSlider(btn) {
  if (!slider || !btn) return;
  slider.style.width = btn.offsetWidth + "px";
  slider.style.transform = `translateX(${btn.offsetLeft}px)`;
}
const initialActive = document.querySelector(".filter-btn.active");
if (initialActive) moveSlider(initialActive);

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    moveSlider(btn);
    const selected = btn.dataset.filter;
    container.querySelectorAll("article").forEach((card) => {
      card.parentElement.style.display = selected === "all" || selected === card.dataset.filter ? "block" : "none";
    });
  });
});

const filterEl = document.querySelector(".filter");
if (filterEl && hover) {
  filterEl.addEventListener("mousemove", (event) => {
    const rect = filterEl.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    let closestBtn = null, closestDist = Infinity;
    filterBtns.forEach((btn) => {
      const dist = Math.abs(mouseX - (btn.offsetLeft + btn.offsetWidth / 2));
      if (dist < closestDist) { closestDist = dist; closestBtn = btn; }
    });
    if (!closestBtn) return;
    const snap = closestDist < closestBtn.offsetWidth / 2;
    const width = snap ? closestBtn.offsetWidth : 150;
    const x = snap ? closestBtn.offsetLeft : Math.max(0, Math.min(mouseX - width / 2, rect.width - width));
    hover.style.opacity = "1";
    hover.style.width = width + "px";
    hover.style.transform = `translateX(${x}px)`;
  });
  filterEl.addEventListener("mouseleave", () => { hover.style.opacity = "0"; });
}

const menuBox = document.querySelector(".menu-item");
const menuArrow = document.querySelector(".menu-item > a");
if (menuBox && menuArrow) {
  menuBox.addEventListener("mouseenter", () => { menuArrow.textContent = "PROJECTS ▴"; });
  menuBox.addEventListener("mouseleave", () => { menuArrow.textContent = "PROJECTS ▾"; });
}
