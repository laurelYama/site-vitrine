  document.addEventListener("DOMContentLoaded", () => {
    const accordeons = document.querySelectorAll(".accordeon");
    const dayDisplay = document.querySelector(".date-display .day");
    const monthDisplay = document.querySelector(".date-display .month");

    accordeons.forEach(acc => {
      const header = acc.querySelector(".accordeon-header");

      header.addEventListener("click", () => {
        // Fermer les autres
        accordeons.forEach(a => a.classList.remove("active"));

        // Activer celui-ci
        acc.classList.add("active");

        // Mettre à jour la date
        dayDisplay.textContent = acc.dataset.day;
        monthDisplay.textContent = acc.dataset.month;
      });
    });
  });
