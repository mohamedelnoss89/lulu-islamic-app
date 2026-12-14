// Service Worker - إدارة وتوجيه المحل
// stale-while-revalidate: خدم النسخة المخزنة + حدّث في الخلفية
// التحديثات تصل تلقائياً لكل المستخدمين
const CACHE = 'store-app-v10';  // v8 = نسخة المزامنة السحابية — تفريغ cache القديم
const ASSETS = [
  '/',
  '/index.html',
  '/app.html',
  '/styles.css',
  '/app.js',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {}))
  );
  self.skipWaiting();  // تفعيل فوري بدون انتظار
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(k => k !== CACHE)  // مسح كل caches القديمة
          .map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();  // التحكم فوري في كل الصفحات
});

// استراتيجية stale-while-revalidate:
// 1. خدم النسخة المخزنة فوراً (سريع)
// 2. في نفس الوقت، جلب النسخة الجديدة من الشبكة
// 3. حدّث الـ cache بالنسخة الجديدة
// 4. في الزيارة التالية، النسخة الجديدة تُخدم
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request).then(cached => {
      // جلب النسخة الجديدة في الخلفية (revalidate)
      const fetchPromise = fetch(e.request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, clone)).catch(() => {});
        }
        return response;
      }).catch(() => cached);

      // خدم النسخة المخزنة فوراً، أو انتظر الشبكة لو غير مخزن
      return cached || fetchPromise;
    })
  );
});

// استقبال رسائل من الـ client
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
