// Topic filter for the projects, publications and updates pages.
// The picked topic is kept in the URL hash, so a filtered view can be linked to: /projects/#topic=learn
document.querySelectorAll("[data-filterable]").forEach(function (root) {
  var bar = root.querySelector(".topic-filter");
  var buttons = Array.from(bar.querySelectorAll("[data-filter]"));
  var items = Array.from(root.querySelectorAll("[data-topics]"));
  var count = root.querySelector(".topic-count");

  function show(topic) {
    if (!buttons.some(function (b) { return b.dataset.filter === topic; })) topic = "all";
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filter === topic)); });
    items.forEach(function (item) {
      item.hidden = topic !== "all" && !item.dataset.topics.split(" ").includes(topic);
    });
    root.querySelectorAll("[data-filter-section]").forEach(function (section) {
      section.hidden = !section.querySelector("[data-topics]:not([hidden])");
    });
    var shown = items.filter(function (item) { return !item.hidden; }).length;
    count.textContent = (topic === "all" ? items.length : shown + " of " + items.length) +
      " " + (items.length === 1 ? count.dataset.one : count.dataset.many);
  }

  function fromHash() {
    var match = location.hash.match(/^#topic=([\w-]+)$/);
    show(match ? match[1] : "all");
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var topic = button.dataset.filter;
      history.replaceState(null, "", topic === "all" ? location.pathname : "#topic=" + topic);
      show(topic);
    });
  });
  window.addEventListener("hashchange", fromHash);
  bar.hidden = false;
  fromHash();
});

document.querySelectorAll("[data-copy-bibtex]").forEach(function (button) {
  button.addEventListener("click", function () {
    var text = button.parentElement.querySelector("template").content.textContent.trim();
    navigator.clipboard.writeText(text).then(
      function () { button.textContent = "Copied BibTeX"; },
      function () { button.textContent = "Could not copy"; }
    );
  });
});
