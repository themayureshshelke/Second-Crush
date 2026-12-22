document.addEventListener("DOMContentLoaded", () => {
  const drawer = document.getElementById("mobile-drawer");
  const toggle = document.querySelector(".nav-toggle");
  const closeButton = document.querySelector(".drawer-close");
  const dateInput = document.getElementById("event_date");
  let lastFocusedElement = null;

  function focusableElements() {
    if (!drawer) return [];
    return Array.from(
      drawer.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openDrawer() {
    if (!drawer || !toggle) return;
    lastFocusedElement = document.activeElement;
    drawer.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    const focusables = focusableElements();
    if (focusables.length) {
      focusables[0].focus();
    }
  }

  function closeDrawer() {
    if (!drawer || !toggle) return;
    drawer.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  if (toggle) {
    toggle.addEventListener("click", openDrawer);
  }

  if (closeButton) {
    closeButton.addEventListener("click", closeDrawer);
  }

  document.addEventListener("keydown", (event) => {
    if (!drawer || drawer.hidden) return;

    if (event.key === "Escape") {
      closeDrawer();
      return;
    }

    if (event.key !== "Tab") return;

    const focusables = focusableElements();
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.querySelectorAll("[data-track]").forEach((element) => {
    element.addEventListener("click", () => {
      const eventName = element.getAttribute("data-track");
      if (window.tscAnalytics && eventName) {
        window.tscAnalytics.trackEvent(eventName, {
          href: element.getAttribute("href") || "",
          path: window.location.pathname
        });
      }
    });
  });

  if (window.tscAnalytics) {
    window.tscAnalytics.pageView({ path: window.location.pathname });
  }

  if (dateInput) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${year}-${month}-${day}`;
  }
});
