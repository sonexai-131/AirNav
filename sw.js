// Service Worker ສຳລັບການຕິດຕັ້ງເທົ່ານັ້ນ: ບໍ່ເກັບ Cache ແລະ ບໍ່ເຮັດວຽກ Offline ເພື່ອໃຫ້ຂໍ້ມູນເປັນປັດຈຸບັນສະເໝີ
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
