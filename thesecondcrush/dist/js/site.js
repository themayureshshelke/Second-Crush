document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const dateInput = document.getElementById("event_date");

  if (nav && toggle && window.matchMedia("(max-width: 759px)").matches) {
    nav.hidden = true;
  }

  if (nav && toggle) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.hidden = isOpen;
    });
  }

  if (dateInput) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${year}-${month}-${day}`;
  }
});
