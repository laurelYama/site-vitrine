document.addEventListener("DOMContentLoaded", () => {
  const yearsList = document.querySelector(".politique .timeline ul");
  const upArrow = document.querySelector(".politique .arrow.up");
  const downArrow = document.querySelector(".politique .arrow.down");
  const slides = document.querySelectorAll(".politique .slide");

  function updateActive() {
    const years = yearsList.querySelectorAll(".year");
    years.forEach(y => y.classList.remove("active"));
    years[1].classList.add("active"); // 👈 toujours l'année du milieu

    const activeIndex = years[1].dataset.index;
    slides.forEach(s => s.classList.remove("active"));
    document.querySelector(`.politique .slide[data-index="${activeIndex}"]`).classList.add("active");
  }

  // Flèche haut : le dernier remonte en haut
  upArrow.addEventListener("click", () => {
    const years = yearsList.querySelectorAll(".year");
    yearsList.prepend(years[years.length - 1]);
    updateActive();
  });

  // Flèche bas : le premier descend en bas
  downArrow.addEventListener("click", () => {
    const years = yearsList.querySelectorAll(".year");
    yearsList.append(years[0]);
    updateActive();
  });

  // Initialisation
  updateActive();
});
