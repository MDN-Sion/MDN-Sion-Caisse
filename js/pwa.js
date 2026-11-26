"use strict";

(function () {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) {
    return;
  }

  navigator.serviceWorker.register("/sw.js", {
    scope: "/",
    updateViaCache: "none"
  }).catch((error) => {
    console.error("[MDN Sion] Initialisation PWA :", error);
  });
})();
