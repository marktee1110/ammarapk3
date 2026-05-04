const CACHE_NAME = 'ammar-survey-v2';
// قائمة الملفات - تأكد من مطابقة الأسماء تماماً لما هو موجود في المجلد
const assets = [
  './',
  './index.html',
  './p1_survey.html',
  './p2_stakeout.html',
  './p3_db_manager.html',
  './p4_smart_search.html',
  './p4_session_manager.html',
  './manifest.json',
  './xlsx.full.min.js'
];

// مرحلة التثبيت: تخزين الملفات فوراً
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Caching assets...');
      return cache.addAll(assets);
    })
  );
});

// مرحلة التفعيل: مسح الكاش القديم
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

// استراتيجية الاستجابة: البحث في الكاش أولاً (بدون نت)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      return cachedResponse || fetch(event.request);
    })
  );
});