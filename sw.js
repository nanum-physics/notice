// 앱 설치를 위한 최소 서비스워커 (내용은 항상 인터넷에서 새로 불러옴)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* 그대로 통과 */ });
