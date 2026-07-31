// ==========================================================================
// CodeChef 2K28 — Shared script
// Handles: keyboard activation of team cards, and re-triggering the
// fade-in animation on the roster table whenever a team page loads.
// Pure vanilla JS — no frameworks, no dependencies.
// ==========================================================================

document.addEventListener("DOMContentLoaded", function () {
  // Make team cards behave like buttons for keyboard users (Enter / Space)
  // even though they are plain <a> links styled as cards.
  var cards = document.querySelectorAll(".team-card");
  cards.forEach(function (card) {
    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }
    });
  });

  // Re-run the fade-in animation for the roster table on this page,
  // in case the browser cached a previous animation state.
  var tableSection = document.querySelector(".table-section");
  if (tableSection) {
    tableSection.style.animation = "none";
    // Force reflow so the animation restarts cleanly.
    void tableSection.offsetWidth;
    tableSection.style.animation = "";
  }
});
