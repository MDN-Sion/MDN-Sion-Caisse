"use strict";

// Aucun stockage hors ligne des pages, sessions ou transactions.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Les requêtes restent entièrement gérées par le navigateur.
  // Aucun cache Service Worker et aucune file de ventes hors ligne.
});
