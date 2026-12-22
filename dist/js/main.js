import { initNavigation } from "./navigation.js";
import { initGallery } from "./gallery.js";
import { initQuoteForm } from "./quote.js";

document.addEventListener("DOMContentLoaded", () => {
  window.__tscMainInitialized = true;
  initNavigation();
  initGallery();
  initQuoteForm();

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
});
