// Case study format v2: hide the TOC while the wide hero is on screen, so
// the two never overlap. Without IntersectionObserver the TOC just shows.
(function () {
  var hero = document.querySelector(".cs-hero");
  if (!hero || !("IntersectionObserver" in window)) return;
  var body = document.body;
  new IntersectionObserver(
    function (entries) {
      body.classList.toggle("is-hero-visible", entries[0].isIntersecting);
    },
    { rootMargin: "0px 0px -15% 0px" },
  ).observe(hero);
})();
