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
  const activeDescription = document.getElementById("activeDescription");

  function showError() {
    titleEl.textContent = "프로젝트를 찾을 수 없습니다.";
    document.getElementById("detailCategory").textContent = "NOT FOUND";
    document.getElementById("detailMeta").textContent = "프로젝트 목록으로 돌아가 다시 선택해 주세요.";
    gallery.innerHTML = '<div class="archive-empty">요청한 프로젝트 데이터가 없습니다. <a href="./project.html">프로젝트 목록으로 돌아가기</a></div>';
    activeDescription.hidden = true;
    document.getElementById("projectArchive").hidden = true;
  }
  if (!detail) { showError(); return; }

  document.title = "HJM Portfolio — " + detail.title;
  titleEl.textContent = detail.title;
  document.getElementById("detailCategory").textContent = detail.category === "UTILITY" ? "유틸" : detail.category === "GAME" ? "게임" : (detail.category || "PROJECT");
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
  const startDate = detail.dateStart || "";
  const endDate = detail.dateEnd || "";
  const dateRange = startDate && endDate ? startDate + " ~ " + endDate : (startDate || endDate);
  document.getElementById("detailMeta").textContent = dateRange || detail.dateLabel || detail.periodLabel || "기간 미정";
  const tagsEl = document.getElementById("detailTags");
  if (tagsEl) tagsEl.innerHTML = (detail.tags || []).map(tag => `<span class="detail-tag">${escapeHtml(tag)}</span>`).join("");
  counterEl.textContent = String(detail.images.length).padStart(2, "0") + " SECTIONS";

  gallery.innerHTML = detail.images.map((item, index) => `
    <figure class="gallery-item" data-index="${index}">
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.heading || detail.title)}" loading="${index === 0 ? "eager" : "lazy"}" />
      ${item.caption ? `<figcaption>${escapeHtml(item.caption)}</figcaption>` : ""}
    </figure>
  `).join("");

  const items = [...gallery.querySelectorAll(".gallery-item")];
  let activeIndex = -1;
  let scrollFrame = 0;
  function setActive(index) {
    if (index < 0 || index >= detail.images.length || index === activeIndex) return;
    activeIndex = index;
    const item = detail.images[index];
    indexEl.textContent = String(index + 1).padStart(2, "0");
    headingEl.textContent = item.heading || "프로젝트";
    textEl.textContent = item.description || "";
    progressEl.style.width = ((index + 1) / detail.images.length * 100) + "%";
    counterEl.textContent = String(index + 1).padStart(2, "0") + " / " + String(detail.images.length).padStart(2, "0");
  }
  function updateActiveFromScroll() {
    scrollFrame = 0;
    if (!items.length) return;
    const referenceY = window.innerHeight * 0.42;
    let closestIndex = 0, closestDistance = Infinity;
    items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const distance = Math.abs(centerY - referenceY);
      if (distance < closestDistance) { closestDistance = distance; closestIndex = index; }
    });
    setActive(closestIndex);
  }
  function requestActiveUpdate() {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(updateActiveFromScroll);
  }
  window.addEventListener("scroll", requestActiveUpdate, { passive: true });
  window.addEventListener("resize", requestActiveUpdate, { passive: true });
  items.forEach((item) => {
    const img = item.querySelector("img");
    if (img && !img.complete) {
      img.addEventListener("load", requestActiveUpdate, { once: true });
      img.addEventListener("error", requestActiveUpdate, { once: true });
    }
  });
  requestActiveUpdate();
  window.requestAnimationFrame(requestActiveUpdate);

  const projectArchive = document.getElementById("projectArchive");
  const archiveLinks = document.getElementById("archiveLinks");
  const links = [];
  const linkCard = (url, title, description, icon) =>
    `<a class="archive-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span class="archive-link-icon">${icon}</span><span class="archive-link-copy"><strong>${title}</strong><small>${description}</small></span><span class="archive-link-arrow">↗</span></a>`;
  if (detail.live) links.push(linkCard(detail.live, detail.liveTitle || "Live Service", detail.liveDescription || "실제 서비스 열기", "LIVE"));
  if (detail.github) links.push(linkCard(detail.github, "GitHub Repository", "프로젝트 소스 코드 확인", "GH"));
  if (detail.githubServer) links.push(linkCard(detail.githubServer, "Backend Repository", "서버 소스 코드 확인", "API"));
  if (links.length) archiveLinks.innerHTML = links.join("");
  else projectArchive.hidden = true;
})();
