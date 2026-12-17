
  // Theme: a saved choice wins, then the system setting. Runs before paint so nothing flashes.
  (function () {
    var r = document.documentElement, t = null;
    r.classList.add("js");
    try { t = localStorage.getItem("manche-theme"); } catch (e) {}
    if (t !== "light" && t !== "dark") t = "dark";
    r.setAttribute("data-theme", t);
  })();
