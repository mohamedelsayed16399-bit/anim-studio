/* استوديو الرسوم — Service Worker (جلسة ١١٠، اتجهّز للنشر في ١١٩)
   بيشتغل بس لما التطبيق مستضاف على https (GitHub Pages مثلًا):
   كاش لهيكل التطبيق عشان يفتح أوفلاين. فتح الملف من واتساب
   أو file:// مبيسجّلش حاجة أصلًا (الحارس في index.html).
   النشر: ارفع الملف ده جنب index.html في نفس المجلد على الاستضافة.
   تحديث فوري بعد كده: غيّر رقم CACHE110 وارفع الملفين معًا؛
   تحديث index.html لوحده بيوصّل في الفتحة اللي بعدها (تحديث خلفي). */
"use strict";
var CACHE110 = "animstudio-v624";
var SHELL110 = ["./", "./index.html"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE110).then(function (c) {
      /* كل مدخل لوحده: فشل "./" على استضافة ما ميضيّعش كاش index.html */
      return Promise.all(SHELL110.map(function (u) {
        return c.add(u).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
      .catch(function () { /* هيكل ناقص: متعطّلش التثبيت */ })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE110 ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return; /* صفر طلبات خارجية أصلًا */
  /* الهيكل بس (./ أو index.html) — أي صفحة/ملف تاني في نفس المجلد
     أو النطاق مبيتلمسش ولا بيتخزّن عندنا */
  if (!/(^|\/)(index\.html)?$/.test(url.pathname)) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE110).then(function (c) {
            c.put("./index.html", copy);
          });
        }
        if (!res || !res.ok) throw new Error("net");
        return res;
      }).catch(function () {
        /* أوفلاين: التنقّل يرجع لهيكل التطبيق المخزّن */
        if (req.mode === "navigate")
          return caches.match("./index.html", { ignoreSearch: true });
        return hit;
      });
      /* network-first: نسخة قديمة مكسورة في الكاش ما تحجبش الإصلاح؛
         الكاش للرجوع أوفلاين بس */
      return net.catch(function () { return hit; });
    })
  );
});
