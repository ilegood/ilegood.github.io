// 프로젝트 목록과 필터
const projects = [
  { id: "arcadia", title: "아카디아(Arcadia) - 졸업작품", date: "2026.08.24 – 2026.10.19", desc: "졸업작품 게임 프로젝트 · 모델링 및 게임 구현", image: "./components/project-covers/arcadia.svg", category: "game", tags: ["개인", "게임", "모델링", "게임 구현"] },
  { id: "arcanaBrew", title: "아르카나 브루 (Arcana Brew)", date: "2026.03.10 – 2026.06.10", desc: "게임 엔진 구현과 환경 구성, 보스 몬스터 모델링", image: "./components/project-covers/arcana-brew.svg", category: "game", tags: ["팀", "게임", "게임 엔진", "환경 구성"] },
  { id: "growFarm", title: "그로우 팜 (Grow Farm)", date: "2025.03.11 – 2025.06.09", desc: "농장 테마 게임 프로젝트 · 캐릭터 디자인 및 개발", image: "./components/project-covers/grow-farm.svg", category: "game", tags: ["팀", "게임", "캐릭터 디자인"] },
  { id: "blankspace", title: "BlankSpace", date: "기간 미정", desc: "게임 창작자를 위한 문서·관계도·플로우차트 통합 워크스페이스", image: "./components/project-covers/blankspace.svg", category: "utility", tags: ["개인", "웹", "생산성"] },
  { id: "peepedia", title: "Peepedia · 짹과사전", date: "기간 미정", desc: "새의 사진과 울음소리, 생태 정보를 탐색하는 온라인 도감", image: "./components/project-covers/peepedia.svg", category: "utility", tags: ["개인", "웹", "도감"] },
  { id: "geulssedam", title: "Geulssedam · 글씨담", date: "기간 미정", desc: "손글씨 이미지를 검증하고 TTF·WOFF2 폰트로 만드는 서비스", image: "./components/project-covers/geulssedam.svg", category: "utility", tags: ["개인", "웹", "폰트 제작"] },
  { id: "hallae", title: "할래말래", date: "2026.03.16 – 2026.04.20", desc: "관심사 기반 모임 탐색과 게시글, 실시간 채팅 커뮤니티", image: "https://raw.githubusercontent.com/ilegood/hlml-server/main/images/main.png", category: "utility", tags: ["팀", "웹", "커뮤니티", "실시간 채팅"] },
  { id: "doNotPlay", title: "Do Not Play This Game", date: "기간 미정", desc: "게임 시스템이 UI와 조작을 방해하는 브라우저 탄막 생존 게임", image: "./components/project-covers/donot.svg", category: "game", tags: ["개인", "게임", "JavaScript", "Canvas"] }
];

const container = document.querySelector(".project-list");
if (container) {
  container.innerHTML = projects.map((project) => `
    <a href="./project-detail.html?id=${encodeURIComponent(project.id)}" class="project-link">
      <article data-filter="${project.category}">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
        <div class="card-heading">
          <h3>${project.title}</h3>
          <span class="project-date">${project.date}</span>
        </div>
        <p>${project.desc}</p>
        <div class="project-tags">${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("")}</div>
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
    if (!container) return;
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
