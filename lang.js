// Opens in the visitor's language (English, Turkish or Spanish; otherwise
// English). ?lang=tr, ?lang=es or the buttons override it.
(function () {
  var param = new URLSearchParams(location.search).get("lang");
  var known = ["en", "tr", "es"];
  var own = (navigator.language || "en").slice(0, 2).toLowerCase();
  var lang = known.indexOf(param) >= 0 ? param : known.indexOf(own) >= 0 ? own : "en";
  function apply(l) {
    document.documentElement.lang = l;
    document.querySelectorAll("section[lang]").forEach(function (s) {
      s.classList.toggle("active", s.getAttribute("lang") === l);
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === l ? "true" : "false");
    });
  }
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { apply(b.dataset.lang); });
    });
    apply(lang);
  });
})();
