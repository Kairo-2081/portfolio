(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme");
  if (btn) {
    btn.addEventListener("click", function () {
      var light = root.getAttribute("data-theme") === "light";
      if (light) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "light");
      try { localStorage.setItem("theme", light ? "dark" : "light"); } catch (e) {}
    });
  }
  var bar = document.getElementById("bar");
  function onScroll() { bar.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
