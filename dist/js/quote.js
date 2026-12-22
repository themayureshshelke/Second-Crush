/**
 * Quote Form Module — Production Lead Flow & Validation
 * ----------------------------------------------------
 * Handles client-side validation, Indian phone normalization, date constraints,
 * Formspree AJAX submission, accessible success/failure states, and manual WhatsApp link generation.
 *
 * CRITICAL RULE: Never automatically open WhatsApp via window.open() after form submission.
 */

export function initQuoteForm() {
  const form = document.getElementById("quote-form");
  if (!form) return;

  const dateInput = document.getElementById("event_date");
  const phoneInput = document.getElementById("phone");
  const submitBtn = form.querySelector('button[type="submit"]');

  // 1. Minimum Date Constraint (date >= today)
  if (dateInput) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${year}-${month}-${day}`;
  }

  // 2. Track form_start on first interaction
  let formStarted = false;
  form.addEventListener("focusin", () => {
    if (!formStarted) {
      formStarted = true;
      if (window.tscAnalytics && typeof window.tscAnalytics.formStart === "function") {
        window.tscAnalytics.formStart({ formId: "quote-form" });
      }
    }
  });

  // 3. Indian Phone Normalization & Helper
  function normalizePhone(val = "") {
    let clean = val.replace(/[^\d+]/g, "");
    if (clean.startsWith("+91")) {
      clean = clean.slice(3);
    } else if (clean.startsWith("91") && clean.length === 12) {
      clean = clean.slice(2);
    }
    return clean;
  }

  function isValidIndianPhone(phoneNum) {
    const clean = normalizePhone(phoneNum);
    return /^[6-9]\d{9}$/.test(clean);
  }

  // Live validation on phone blur
  if (phoneInput) {
    phoneInput.addEventListener("blur", () => {
      if (phoneInput.value.trim() && !isValidIndianPhone(phoneInput.value)) {
        phoneInput.setAttribute("aria-invalid", "true");
      } else {
        phoneInput.removeAttribute("aria-invalid");
      }
    });
  }

  // 4. Build WhatsApp URL from Form Data
  function buildWhatsAppUrl(formData) {
    const name = formData.get("name") || "";
    const city = formData.get("city") || "";
    const eventType = formData.get("event_type") || "";
    const eventDate = formData.get("event_date") || "";
    const guestCount = formData.get("guest_count") || "";
    const foodPref = formData.get("food_pref") || "";
    const selectedPkg = formData.get("package") || "";
    const specialReq = formData.get("special_req") || "";

    const lines = ["Hi The Second Crush,", "", "I am enquiring about catering."];

    if (name) lines.push(`Name: ${name}`);
    if (eventType) lines.push(`Event: ${eventType}`);
    if (city) lines.push(`City: ${city}`);
    if (eventDate) lines.push(`Date: ${eventDate}`);
    if (guestCount) lines.push(`Guests: ${guestCount}`);
    if (foodPref) lines.push(`Preference: ${foodPref}`);
    if (selectedPkg) lines.push(`Package: ${selectedPkg}`);
    if (specialReq) lines.push(`Special Requirements: ${specialReq}`);

    lines.push("", "Please share availability and a quote.");

    const messageText = lines.join("\n");
    const encodedMsg = encodeURIComponent(messageText);
    return `https://wa.me/918421430738?text=${encodedMsg}`;
  }

  // 5. Form Submit Handler
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Reset validation state
    let hasError = false;

    if (phoneInput && !isValidIndianPhone(phoneInput.value)) {
      phoneInput.setAttribute("aria-invalid", "true");
      phoneInput.focus();
      hasError = true;
    }

    if (hasError) return;

    const formData = new FormData(form);
    const waUrl = buildWhatsAppUrl(formData);

    // Track form_submit
    if (window.tscAnalytics && typeof window.tscAnalytics.formSubmit === "function") {
      window.tscAnalytics.formSubmit({ formId: "quote-form" });
    }

    // Set loading button state & prevent double submission
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("data-state", "loading");
      submitBtn.textContent = "Submitting Enquiry...";
    }

    try {
      const formAction = form.action || "https://formspree.io/f/xbjnqpkz";
      const response = await fetch(formAction, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application.json"
        }
      });

      if (response.ok) {
        if (window.tscAnalytics && typeof window.tscAnalytics.formSuccess === "function") {
          window.tscAnalytics.formSuccess({ formId: "quote-form" });
        }

        renderSuccessState(form, waUrl);
      } else {
        throw new Error(`Server returned status ${response.status}`);
      }
    } catch (err) {
      if (window.tscAnalytics && typeof window.tscAnalytics.formError === "function") {
        window.tscAnalytics.formError({ formId: "quote-form", error: err.message });
      }

      renderErrorState(form, waUrl, submitBtn);
    }
  });

  // 6. Accessible Success UI Rendering
  function renderSuccessState(formElement, waUrl) {
    const parentContainer = formElement.parentElement || formElement;
    
    const successHtml = `
      <div class="form-success-state text-center" role="status" aria-live="polite" tabindex="-1" style="padding: var(--space-32); background: var(--color-surface); border-radius: var(--radius-lg); border: 1px solid var(--color-border);">
        <span class="badge badge-gold">Enquiry Received</span>
        <h2 style="margin-block: var(--space-16);">Thank You!</h2>
        <p style="font-size: 1.05rem; margin-bottom: var(--space-12);">Your catering enquiry has been received.</p>
        <p style="color: var(--color-text-muted); margin-bottom: var(--space-24);">We'll use the information you submitted to understand your event requirements and prepare a custom proposal.</p>
        <div class="success-actions" style="display: flex; gap: var(--space-16); justify-content: center; flex-wrap: wrap;">
          <a href="${waUrl}" class="button button-whatsapp" data-track="whatsapp_click" target="_blank" rel="noopener">Continue on WhatsApp</a>
          <a href="/" class="button button-outline">Back to Home</a>
        </div>
      </div>
    `;

    formElement.outerHTML = successHtml;

    const successBox = parentContainer.querySelector(".form-success-state");
    if (successBox) {
      successBox.focus();
    }
  }

  // 7. Accessible Error UI Rendering
  function renderErrorState(formElement, waUrl, buttonElement) {
    let errorBox = formElement.querySelector(".form-error-notice");
    if (!errorBox) {
      errorBox = document.createElement("div");
      errorBox.className = "form-error-notice";
      errorBox.setAttribute("role", "alert");
      errorBox.setAttribute("aria-live", "assertive");
      errorBox.setAttribute("tabindex", "-1");
      errorBox.style.cssText = "margin-bottom: var(--space-20); padding: var(--space-16); background: rgba(217, 83, 79, 0.1); border: 1px solid #d9534f; border-radius: var(--radius-md);";
      formElement.insertBefore(errorBox, formElement.firstChild);
    }

    errorBox.innerHTML = `
      <h3 style="margin-bottom: var(--space-8); color: #d9534f; font-size: 1.1rem;">We couldn't submit your enquiry</h3>
      <p style="font-size: 0.95rem; margin-bottom: var(--space-16);">Please try again or contact us directly on WhatsApp or phone.</p>
      <div style="display: flex; gap: var(--space-12); flex-wrap: wrap;">
        <button type="button" class="button button-outline retry-btn" style="font-size: 0.85rem; padding: 6px 14px;">Try Again</button>
        <a href="${waUrl}" class="button button-whatsapp" style="font-size: 0.85rem; padding: 6px 14px;" data-track="whatsapp_click" target="_blank" rel="noopener">WhatsApp Us</a>
        <a href="tel:+918421430738" class="button button-outline" style="font-size: 0.85rem; padding: 6px 14px;" data-track="phone_click">Call Us</a>
      </div>
    `;

    if (buttonElement) {
      buttonElement.disabled = false;
      buttonElement.setAttribute("data-state", "error");
      buttonElement.textContent = "Get My Catering Quote";
    }

    const retryBtn = errorBox.querySelector(".retry-btn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        errorBox.remove();
        if (buttonElement) buttonElement.focus();
      });
    }

    errorBox.focus();
  }
}
