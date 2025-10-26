// ======== Fade-in suave ========
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// ======== Efeito de digitação no nome ========
const nameEl = document.getElementById("typing-name");
const nameText = "Valdione Silva";
let index = 0;

function typeEffect() {
  if (index < nameText.length) {
    nameEl.textContent += nameText.charAt(index);
    index++;
    setTimeout(typeEffect, 150);
  }
}
window.addEventListener("load", typeEffect);

// ======== Animação ao rolar ========
const faders = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});
faders.forEach(f => observer.observe(f));

// ======== Contador de projetos ========
let counter = document.getElementById("project-counter");
let count = 0;
let target = 3;
let interval = setInterval(() => {
  if (count < target) {
    count++;
    counter.textContent = count;
  } else {
    clearInterval(interval);
  }
}, 600);

// ======== Envio de formulário ========
const form = document.getElementById("contact-form");
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Mensagem enviada com sucesso! 🚀");
  form.reset();
});
