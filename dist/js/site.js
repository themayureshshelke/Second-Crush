/**
 * Legacy Standalone Script Fallback (Deprecated for production build)
 * ------------------------------------------------------------------
 * Note: The production site generated in dist/ uses `main.js` (loaded as ES Module)
 * along with modular sub-scripts (`navigation.js`, `gallery.js`, `quote.js`, `analytics.js`).
 *
 * `site.js` is preserved as a legacy monolithic script for reference or legacy non-module builds.
 * Do not load both `site.js` and `main.js` simultaneously to avoid duplicate event listeners.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Check if main.js ES Module is already active
  if (window.__tscMainInitialized) return;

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
    document.body.style.overflow = "hidden";
    const focusables = focusableElements();
    if (focusables.length) {
      focusables[0].focus();
    }
  }

  function closeDrawer() {
    if (!drawer || !toggle) return;
    drawer.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  if (toggle) toggle.addEventListener("click", openDrawer);
  if (closeButton) closeButton.addEventListener("click", closeDrawer);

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

  if (dateInput) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${year}-${month}-${day}`;
  }
});
