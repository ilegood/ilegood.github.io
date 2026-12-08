// 커리큘럼 박스 토글
document.querySelectorAll(".box").forEach((box) => {
  const header = box.querySelector(".box-header");
  const detail = box.querySelector(".box-detail");
  const btn = box.querySelector(".wide");

  header.addEventListener("click", () => {
    const isOpen = box.classList.toggle("active");
    detail.style.maxHeight = isOpen ? detail.scrollHeight + 30 + "px" : null;
    btn.textContent = isOpen ? "–" : "+";
  });
});

// 섹션 스크롤 Reveal
let lastScrollY = window.scrollY;
const sections = document.querySelectorAll("section");

sections.forEach((sec) => sec.classList.add("section-hidden-down"));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const scrollingDown = window.scrollY > lastScrollY;

    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.remove("section-hidden-up", "section-hidden-down");
        target.classList.add("section-show");
      } else {
        target.classList.remove("section-show");
        target.classList.add(
          scrollingDown ? "section-hidden-up" : "section-hidden-down",
        );
        target.classList.remove(
          scrollingDown ? "section-hidden-down" : "section-hidden-up",
        );
      }
    });

    lastScrollY = window.scrollY;
  },
  { threshold: 0.1, rootMargin: "-5% 0px" },
);

sections.forEach((sec) => sectionObserver.observe(sec));

// menu 화살표
const box = document.querySelector(".menu-item");
const arrow = document.querySelector(".menu-item > a");
box.addEventListener("mouseenter", () => {
  arrow.textContent = "PROJECTS ▴";
});
box.addEventListener("mouseleave", () => {
  arrow.textContent = "PROJECTS ▾";
});
