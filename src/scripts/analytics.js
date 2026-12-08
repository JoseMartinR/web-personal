/* Loads GTM (Consent Mode v2) always, and Microsoft Clarity only after analytics consent.
   Exposes window.analytics_data and dispatches "analytics-data-change" on document. */
(function () {
  "use strict";

  var STORAGE_KEY = "cookie-consent";
  var CONSENT_EVENT = "cookie-consent-change";
  var DATA_EVENT = "analytics-data-change";
  var GTM_ID = "GTM-N9VN6Q7C";
  var CLARITY_ID = "zpjolpy28p";

  var state = { gtmLoaded: false, clarityLoaded: false };

  var analyticsData = (window.analytics_data = {
    page_type: (document.body && document.body.getAttribute("data-page-type")) || "unknown",
    page_name: window.location.pathname,
    consent_status: "unset",
    consent_categories: [],
  });

  // Heuristic: skips loading when automation is detected. Not a security measure.
  function isBot() {
    var ua = navigator.userAgent || "";
    return (
      navigator.webdriver === true ||
      /\b(bot|crawler|spider|slurp)\b|googlebot|bingbot|headless|lighthouse/i.test(ua)
    );
  }

  function readStoredChoice() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      return parsed && typeof parsed.analytics === "boolean" ? parsed.analytics : null;
    } catch {
      return null;
    }
  }

  function consentFor(analytics) {
    return {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: analytics ? "granted" : "denied",
      functionality_storage: "granted",
      personalization_storage: "denied",
      security_storage: "granted",
    };
  }

  function clarityConsentFor(analytics) {
    return {
      ad_Storage: "denied",
      analytics_Storage: analytics ? "granted" : "denied",
    };
  }

  function updateData(changes) {
    Object.keys(changes).forEach(function (key) {
      analyticsData[key] = changes[key];
    });
    document.dispatchEvent(new CustomEvent(DATA_EVENT, { detail: changes }));
  }

  function setConsentData(analytics) {
    var map = consentFor(analytics);
    updateData({
      consent_status: analytics ? "granted" : "denied",
      consent_categories: Object.keys(map).map(function (name) {
        return { name: name, status: map[name] };
      }),
    });
  }

  function injectScript(src) {
    var script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  function gtag() {
    window.dataLayer.push(arguments);
  }

  // Consent defaults are always denied; the user's choice is applied afterwards with consent update.
  function loadGtm() {
    if (state.gtmLoaded) return;
    state.gtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    var defaults = consentFor(false);
    defaults.wait_for_update = 500;
    gtag("consent", "default", defaults);
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    gtag("js", new Date());
    injectScript("https://www.googletagmanager.com/gtm.js?id=" + GTM_ID);
  }

  function loadClarity() {
    if (state.clarityLoaded) return;
    state.clarityLoaded = true;
    window.clarity =
      window.clarity ||
      function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
    injectScript("https://www.clarity.ms/tag/" + CLARITY_ID);
  }

  function applyChoice(analytics) {
    loadGtm();
    gtag("consent", "update", consentFor(analytics));

    if (analytics) {
      loadClarity();
    }
    if (state.clarityLoaded) {
      window.clarity("consentv2", clarityConsentFor(analytics));
    }

    setConsentData(analytics);
  }

  function onConsentChange(event) {
    applyChoice(!!(event.detail && event.detail.analytics === true));
  }

  if (isBot()) return;

  var stored = readStoredChoice();
  if (stored === null) {
    loadGtm();
  } else {
    applyChoice(stored);
  }

  document.addEventListener(CONSENT_EVENT, onConsentChange);
})();
