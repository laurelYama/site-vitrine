document.addEventListener("DOMContentLoaded", () => {
  const formations = document.querySelectorAll(".formation");
  const block1 = document.querySelector(".formation.one");

  // Par défaut → 1 est actif
  block1.classList.add("active");

  formations.forEach(f => {
    f.addEventListener("mouseenter", () => {
      formations.forEach(ff => ff.classList.remove("active"));
      f.classList.add("active");
    });

    f.addEventListener("mouseleave", () => {
      formations.forEach(ff => ff.classList.remove("active"));
      block1.classList.add("active"); // retour à 1
    });
  });
});
