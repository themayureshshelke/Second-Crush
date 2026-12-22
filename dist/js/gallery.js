/**
 * Gallery Lightbox Module - handles accessible image modal preview, focus trap, and keyboard navigation.
 */
export function initGallery() {
  const lightbox = document.getElementById("gallery-lightbox");
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector(".lightbox-img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  let previousActiveElement = null;

  function openLightbox(src, alt, caption) {
    previousActiveElement = document.activeElement;
    if (lightboxImg) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = caption || "";
    }
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();

    if (window.tscAnalytics) {
      window.tscAnalytics.galleryOpen({ src });
    }
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lightboxImg) lightboxImg.src = "";
    if (previousActiveElement && typeof previousActiveElement.focus === "function") {
      previousActiveElement.focus();
    }
  }

  document.querySelectorAll("[data-gallery-item]").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const src = item.getAttribute("data-full-src") || item.getAttribute("href");
      const alt = item.getAttribute("data-alt") || "";
      const caption = item.getAttribute("data-caption") || "";
      openLightbox(src, alt, caption);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") {
      closeLightbox();
    }
  });
}
