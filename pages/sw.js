self.addEventListener("install", (event) => {
  console.log("✅ Service Worker установлен");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("✅ Service Worker активирован");
});

self.addEventListener("fetch", (event) => {
  // даже если не кэшируем — нужен listener, иначе браузер считает sw "пустым"
  event.respondWith(fetch(event.request));
});
