const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && window.AOS) {
  document.getElementById("aos-styles").media = "all";
  window.AOS.init();
}

if (!reducedMotion && window.Typed) {
  const role = document.getElementById("typed2");
  role.textContent = "";
  new window.Typed(role, {
    strings: [
      "Java Developer",
      "Frontend Developer",
      "Full Stack Web Developer",
      "Web Developer",
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true,
  });
}
