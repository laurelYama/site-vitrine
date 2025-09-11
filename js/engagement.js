document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".engagement .slide");
  const prevBtn = document.querySelector(".engagement .nav-box.left");
  const nextBtn = document.querySelector(".engagement .nav-box.right");

  let index = 0;

  function showSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    slides[i].classList.add("active");
  }

  // Flèche gauche
  prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  });

  // Flèche droite
  nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
  });

  // Initialisation
  showSlide(index);
});
