const analyticsConfig = {
  provider: null
};

function trackEvent(eventName, payload = {}) {
  if (!analyticsConfig.provider) {
    return;
  }

  analyticsConfig.provider.track(eventName, payload);
}

window.tscAnalytics = {
  configure(provider) {
    analyticsConfig.provider = provider;
  },
  trackEvent,
  pageView(payload) {
    trackEvent("page_view", payload);
  },
  formStart(payload) {
    trackEvent("form_start", payload);
  },
  formSubmit(payload) {
    trackEvent("form_submit", payload);
  },
  formSuccess(payload) {
    trackEvent("form_success", payload);
  },
  whatsappClick(payload) {
    trackEvent("whatsapp_click", payload);
  },
  phoneClick(payload) {
    trackEvent("phone_click", payload);
  },
  menuDownload(payload) {
    trackEvent("menu_download", payload);
  },
  packageView(payload) {
    trackEvent("package_view", payload);
  },
  locationPageView(payload) {
    trackEvent("location_page_view", payload);
  },
  galleryOpen(payload) {
    trackEvent("gallery_open", payload);
  }
};
