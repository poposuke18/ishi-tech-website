// Language switch for the game pages. Both languages are in the page; one is shown.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "en").toLowerCase().indexOf("ja") === 0 ? "ja" : "en");

  function apply(next) {
    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next);
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-set") === next ? "true" : "false");
    }
    var title = document.querySelector('meta[name="title-' + next + '"]');
    if (title) document.title = title.getAttribute("content");
  }

  apply(lang);
  document.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest(".lang button") : null;
    if (!button) return;
    var next = button.getAttribute("data-set");
    try { localStorage.setItem("lang", next); } catch (e) {}
    apply(next);
  });
})();
