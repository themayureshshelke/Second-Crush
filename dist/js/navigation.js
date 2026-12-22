/**
 * Navigation module - handles mobile drawer open/close, focus trapping, keyboard navigation, and aria state management.
 */
export function initNavigation() {
  const drawer = document.getElementById("mobile-drawer");
  const toggle = document.querySelector(".nav-toggle");
  const closeButton = document.querySelector(".drawer-close");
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
}
