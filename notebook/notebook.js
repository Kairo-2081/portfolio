(function () {
  document.querySelectorAll(".in .copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var code = btn.closest(".in").querySelector("code").innerText;
      var done = function () { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy"; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(done, function () {});
    });
  });
})();
