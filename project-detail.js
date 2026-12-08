(() => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const detail = window.projectDetails && window.projectDetails[id];

  const titleEl = document.getElementById("detailTitle");
  const gallery = document.getElementById("detailGallery");
  const headingEl = document.getElementById("activeHeading");
  const textEl = document.getElementById("activeText");
  const indexEl = document.getElementById("descriptionIndex");
  const progressEl = document.getElementById("sectionProgress");
  const counterEl = document.getElementById("detailCounter");

  function showError() {
    titleEl.textContent = "프로젝트를 찾을 수 없습니다.";
    document.getElementById("detailCategory").textContent = "NOT FOUND";
    document.getElementById("detailMeta").textContent = "프로젝트 목록으로 돌아가 다시 선택해 주세요.";
    gallery.innerHTML = '<div class="archive-empty">요청한 프로젝트 데이터가 없습니다. <a href="./project.html">프로젝트 목록으로 돌아가기</a></div>';
    document.getElementById("activeDescription").hidden = true;
    document.getElementById("projectArchive").hidden = true;
  }
  if (!detail) { showError(); return; }

  document.title = "HJM Portfolio — " + detail.title;
  titleEl.textContent = detail.title;
  document.getElementById("detailCategory").textContent = detail.category || "PROJECT";
  const startDate = detail.dateStart || "";
  const endDate = detail.dateEnd || "";
  const dateRange = startDate && endDate ? startDate + " ~ " + endDate : (startDate || endDate);
  document.getElementById("detailMeta").textContent = dateRange;
  counterEl.textContent = String(detail.images.length).padStart(2, "0") + " SECTIONS";

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);

  gallery.innerHTML = detail.images.map((item, index) => `
    <figure class="gallery-item" data-index="${index}">
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.heading || detail.title)}" loading="${index === 0 ? "eager" : "lazy"}" />
      ${item.caption ? `<figcaption>${escapeHtml(item.caption)}</figcaption>` : ""}
    </figure>
  `).join("");

  const items = [...gallery.querySelectorAll(".gallery-item")];
  let activeIndex = -1;
  let fadeTimer;
  function setActive(index) {
    if (index < 0 || index >= detail.images.length || index === activeIndex) return;
    activeIndex = index;
    const item = detail.images[index];
    document.getElementById("activeDescription").classList.add("is-changing");
    window.clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(() => {
      indexEl.textContent = String(index + 1).padStart(2, "0");
      headingEl.textContent = item.heading || "프로젝트";
      textEl.textContent = item.description || "";
      progressEl.style.width = ((index + 1) / detail.images.length * 100) + "%";
      counterEl.textContent = String(index + 1).padStart(2, "0") + " / " + String(detail.images.length).padStart(2, "0");
      document.getElementById("activeDescription").classList.remove("is-changing");
    }, 130);
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number(visible.target.dataset.index));
    }, { root: null, rootMargin: "-35% 0px -35% 0px", threshold: [0, .15, .35, .6, .85] });
    items.forEach((item) => observer.observe(item));
  } else {
    window.addEventListener("scroll", () => {
      let closest = 0, distance = Infinity;
      items.forEach((item, index) => {
        const d = Math.abs(item.getBoundingClientRect().top - window.innerHeight * .4);
        if (d < distance) { distance = d; closest = index; }
      });
      setActive(closest);
    }, { passive: true });
  }
  setActive(0);

  const projectArchive = document.getElementById("projectArchive");
  const archiveLinks = document.getElementById("archiveLinks");
  const links = [];
  if (detail.github && detail.github.trim()) {
    links.push(`<a class="archive-link" href="${escapeHtml(detail.github)}" target="_blank" rel="noopener noreferrer"><span class="archive-link-icon">GH</span><span class="archive-link-copy"><strong>GitHub Repository</strong><small>프로젝트 소스 코드 확인</small></span><span class="archive-link-arrow">↗</span></a>`);
  }
  if (detail.youtube && detail.youtube.trim()) {
    const videoId = getYouTubeId(detail.youtube);
    if (videoId) {
      const thumb = "https://img.youtube.com/vi/" + encodeURIComponent(videoId) + "/hqdefault.jpg";
      links.push(`<a class="archive-link youtube-card" href="${escapeHtml(detail.youtube)}" target="_blank" rel="noopener noreferrer"><div class="youtube-thumb"><img src="${thumb}" alt="YouTube 영상 썸네일" loading="lazy" /><span class="youtube-play" aria-hidden="true">▶</span></div><div class="youtube-caption"><span><strong>${escapeHtml(detail.youtubeTitle || "Project Video")}</strong><small>${escapeHtml(detail.youtubeDescription || "YouTube에서 영상 보기")}</small></span><span class="archive-link-arrow">WATCH ON YOUTUBE ↗</span></div></a>`);
    }
  }

  if (links.length > 0) {
    archiveLinks.innerHTML = links.join("");
  } else {
    projectArchive.hidden = true;
  }

  function getYouTubeId(url) {
    try {
      const parsed = new URL(url);
      const host = parsed.hostname.replace(/^www\./, "");
      if (host === "youtu.be") return parsed.pathname.split("/").filter(Boolean)[0] || "";
      if (host.endsWith("youtube.com")) {
        if (parsed.pathname === "/watch") return parsed.searchParams.get("v") || "";
        const parts = parsed.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) return parts[1] || "";
      }
    } catch (_) {}
    return "";
  }
})();
