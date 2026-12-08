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

const contactForm = document.getElementById("contact-form");
const whatsappContact = document.getElementById("whatsapp-contact");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = contactForm.querySelector("#name").value;
  const phone = contactForm.querySelector("#number").value;
  const email = contactForm.querySelector("#email").value;
  const message = contactForm.querySelector("#message").value;
  const draft = new URL(whatsappContact.href);

  draft.searchParams.set("text", [
    "Name: " + name,
    "Mobile: " + phone,
    "Email: " + email,
    "",
    message,
  ].join("\n"));
  window.open(draft.href, "_blank", "noopener,noreferrer");
});

document.getElementById("open-contact-draft").disabled = false;
