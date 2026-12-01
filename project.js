// =======================
// 1. 프로젝트 데이터
// category: "utility"(편의성 사이트) / "game"(게임)
// 종류를 늘리려면 여기 값과 project.html 의 필터 버튼 data-filter 를 똑같이 추가하세요.
// =======================

const projects = [
  {
    title: "Utility 1",
    date: "2024-01-01",
    desc: "description",
    image: "./components/bg.png",
    link: "./project1.html",
    category: "utility",
  },
  {
    title: "Utility 2",
    date: "2024-02-01",
    desc: "description2",
    image: "./components/bg.png",
    link: "./project2.html",
    category: "utility",
  },
  {
    title: "Game 1",
    date: "2024-03-01",
    desc: "description3",
    image: "./components/bg.png",
    link: "./project3.html",
    category: "game",
  },
  {
    title: "Game 2",
    date: "2024-04-01",
    desc: "description4",
    image: "./components/bg.png",
    link: "./project4.html",
    category: "game",
  },
  {
    title: "Utility 3",
    date: "2024-05-01",
    desc: "description5",
    image: "./components/bg.png",
    link: "./project5.html",
    category: "utility",
  },
];

// =======================
// 2. 카드 자동 생성
// =======================

const container = document.querySelector(".project-list");

container.innerHTML = projects
  .map(
    (project) => `
    <a href="${project.link}" class="project-link">
      <article data-filter="${project.category}">
        <img src="${project.image}" alt="${project.title}" />
        <div class="card-header">
          <h3>${project.title}</h3>
          <span>${project.date}</span>
        </div>
        <p>${project.desc}</p>
      </article>
    </a>
  `,
  )
  .join("");

// =======================
// 3. 필터 기능
// =======================

const filterBtns = document.querySelectorAll(".filter-btn");
const slider = document.querySelector(".slider");
const hover = document.querySelector(".hover-slider");

function moveSlider(btn) {
  slider.style.width = btn.offsetWidth + "px";
  slider.style.transform = `translateX(${btn.offsetLeft}px)`;
}

const initialActive = document.querySelector(".filter-btn.active");
if (initialActive) moveSlider(initialActive);

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    moveSlider(btn);

    const selected = btn.dataset.filter;

    container.querySelectorAll("article").forEach((card) => {
      const show = selected === "all" || selected === card.dataset.filter;
      card.parentElement.style.display = show ? "block" : "none";
    });
  });
});

// =======================
// 4. 필터 hover 슬라이더
// =======================

const filterEl = document.querySelector(".filter");

if (filterEl) {
  filterEl.addEventListener("mousemove", (e) => {
    const filterRect = filterEl.getBoundingClientRect();
    const mouseX = e.clientX - filterRect.left;

    let closestBtn = null;
    let closestDist = Infinity;

    filterBtns.forEach((btn) => {
      const btnCenter = btn.offsetLeft + btn.offsetWidth / 2;
      const dist = Math.abs(mouseX - btnCenter);

      if (dist < closestDist) {
        closestDist = dist;
        closestBtn = btn;
      }
    });

    if (!closestBtn) return;

    const snapThreshold = closestBtn.offsetWidth / 2;
    let x;

    if (closestDist < snapThreshold) {
      x = closestBtn.offsetLeft;
    } else {
      const sliderWidth = hover.offsetWidth || 150;
      x = mouseX - sliderWidth / 2;
      x = Math.max(0, Math.min(x, filterRect.width - sliderWidth));
    }

    hover.style.opacity = "1";
    hover.style.width =
      (closestDist < snapThreshold ? closestBtn.offsetWidth : 150) + "px";
    hover.style.transform = `translateX(${x}px)`;
  });

  filterEl.addEventListener("mouseleave", () => {
    hover.style.opacity = "0";
  });
}

// =======================
// 5. 메뉴 화살표 (hjm-portfolio.js 와 동일한 방식)
// =======================

const menuBox = document.querySelector(".menu-item");
const menuArrow = document.querySelector(".menu-item > a");

if (menuBox && menuArrow) {
  menuBox.addEventListener("mouseenter", () => {
    menuArrow.textContent = "PROJECTS ▴";
  });
  menuBox.addEventListener("mouseleave", () => {
    menuArrow.textContent = "PROJECTS ▾";
  });
}
