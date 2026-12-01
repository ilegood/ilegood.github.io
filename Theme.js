// 다크모드: <head> 에서 먼저 실행해서 깜빡임 방지
(function () {
  var root = document.documentElement;
  var KEY = "hjm-theme";

  function load() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  // 저장된 설정 > 기기 설정 순서
  var theme =
    load() ||
    (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");
  root.setAttribute("data-theme", theme);

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;

    function sync() {
      var dark = root.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-pressed", dark);
      btn.setAttribute(
        "aria-label",
        dark ? "라이트 모드로 전환" : "다크 모드로 전환",
      );
    }
    sync();

    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      save(next);
      sync();
    });
  });
})();
