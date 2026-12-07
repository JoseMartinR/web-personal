// JavaScript does four things: stores the choice, sets the analytics switch from it,
// opens the banner when there is no choice or when the footer link asks for it, and
// measures how much of the viewport the open banner covers, so the page reserves
// exactly that space (WCAG 2.4.11 and 2.4.12). Layer switching and closing are handled
// by HTML and CSS.
(function () {
  const STORAGE_KEY = "cookie-consent";
  const banner = document.querySelector("[data-cookie-banner]");
  if (!banner) return;

  const root = document.documentElement;
  const statusRegion = document.querySelector("[data-cookie-status]");
  const pageMain = document.querySelector("main");
  const analyticsInput = banner.querySelector("[data-analytics]");
  const decisionButtons = banner.querySelectorAll("[data-decision]");
  let pendingDecision = "";

  // Maps each decision to the analytics value it stores.
  const CONSENT_BY_DECISION = {
    accept: () => true,
    reject: () => false,
    save: () => analyticsInput.checked,
  };

  function readConsent() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      // Storage blocked or value corrupt: treat as no saved choice.
      return null;
    }
  }

  function saveConsent(analytics) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ analytics }));
    } catch {
      // Storage blocked: the choice still applies to this page.
    }
    document.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: { analytics } }));
  }

  // The space to reserve is the part of the viewport the banner covers, measured from
  // its top edge to the bottom of the viewport. This includes the gap below the banner
  // on desktop, which the banner's own height would miss.
  function syncBannerHeight() {
    if (!banner.open) return;
    const viewportHeight = window.visualViewport
      ? window.visualViewport.height
      : window.innerHeight;
    const covered = Math.max(0, viewportHeight - banner.getBoundingClientRect().top);
    root.style.setProperty("--cookie-banner-height", `${covered}px`);
  }

  if ("ResizeObserver" in window) {
    new ResizeObserver(syncBannerHeight).observe(banner);
  }
  window.addEventListener("resize", syncBannerHeight);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", syncBannerHeight);
  }

  // Clearing the region first and setting the text on the next frame makes screen
  // readers announce the message again, even when it is the same text as before.
  function announceSaved() {
    if (!statusRegion) return;
    const message = statusRegion.dataset.savedMessage || "";
    statusRegion.textContent = "";
    requestAnimationFrame(() => {
      statusRegion.textContent = message;
    });
  }

  // Opens the banner on a layer and moves focus to that layer's title. Setting the
  // hash scrolls the page to the target, so the previous scroll position is restored.
  // "instant" avoids the smooth scroll that html sets when motion is allowed.
  function openLayer(id) {
    if (id === "cookie-settings") {
      const current = readConsent();
      analyticsInput.checked = Boolean(current && current.analytics);
    }
    const { scrollX, scrollY } = window;
    banner.show();
    location.hash = id;
    window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
    const target = document.getElementById(id);
    if (target) target.focus({ preventScroll: true });
    syncBannerHeight();
  }

  banner.querySelectorAll("[data-js-only]").forEach((element) => {
    element.hidden = false;
  });

  // A saved choice keeps the banner closed. Without one, the banner opens.
  const saved = readConsent();
  analyticsInput.checked = Boolean(saved && saved.analytics);
  if (saved) {
    banner.close();
  } else {
    banner.show();
  }
  syncBannerHeight();

  // Save on click, before the form submits and closes the dialog.
  // This does not depend on event.submitter, which older Safari lacks.
  decisionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      pendingDecision = button.dataset.decision;
      saveConsent(CONSENT_BY_DECISION[pendingDecision]());
    });
  });

  // Escape is not a decision, so it must not close the banner without a choice.
  banner.addEventListener("cancel", (event) => event.preventDefault());

  // After a decision, focus would fall back to <body>. Move it to <main> and announce the result.
  banner.addEventListener("close", () => {
    const decision = banner.returnValue || pendingDecision;
    pendingDecision = "";
    banner.returnValue = "";
    // Remove #cookie-settings so a reload does not reopen the settings layer.
    // replaceState avoids a history entry and does not fire hashchange.
    if (location.hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    if (!decision) return;
    announceSaved();
    if (pageMain) pageMain.focus({ preventScroll: true });
  });

  // Footer link, and the banner's own "Configurar" and "Volver" links, open layers
  // The footer link and the banner's own links open layers with JavaScript so that focus moves to the title. See docs/decisions.md.
  document.addEventListener("click", (event) => {
    const footerTrigger = event.target.closest("[data-open-cookie-settings]");
    const bannerLink = event.target.closest(
      'a[href="#cookie-settings"], a[href="#cookie-banner-notice-title"]'
    );
    const link = footerTrigger || bannerLink;
    if (!link) return;
    event.preventDefault();
    const id = footerTrigger ? "cookie-settings" : bannerLink.getAttribute("href").slice(1);
    openLayer(id);
  });
})();
