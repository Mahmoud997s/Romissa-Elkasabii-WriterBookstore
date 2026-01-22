// FAQ Toggle
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-faq-toggle]");
  if (!btn) return;
  const content = btn.nextElementSibling;
  content.classList.toggle("hidden");
});


