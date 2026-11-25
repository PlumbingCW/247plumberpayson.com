(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("mob-toggle");
  var drawer = document.getElementById("mob-drawer");
  var overlay = document.getElementById("mob-overlay");
  var closeBtn = document.getElementById("drawer-close");
  function openDrawer() {
    drawer.hidden = false;
    overlay.classList.add("visible");
    toggle.setAttribute("aria-expanded", "true");
    root.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.hidden = true;
    overlay.classList.remove("visible");
    toggle.setAttribute("aria-expanded", "false");
    root.style.overflow = "";
  }
  if (toggle && drawer && overlay) {
    toggle.addEventListener("click", function () { drawer.hidden ? openDrawer() : closeDrawer(); });
    overlay.addEventListener("click", closeDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !drawer.hidden) closeDrawer(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 768 && !drawer.hidden) closeDrawer(); });
    drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeDrawer); });
  }
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.parentElement;
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
})();
