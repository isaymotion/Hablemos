/* Offline support. Bump VERSION whenever any file changes so phones pick up the update.
   All isaymotion apps share one origin (isaymotion.github.io), so this worker only ever deletes caches that
   start with its own PREFIX. 'hablemos-audio' holds the recorded clips and is kept across versions. */
const PREFIX = 'hablemos-';
const VERSION = PREFIX + '0.20.0';
const KEEP = ['hablemos-audio'];
const FILES = ['./js/offline.js', './offline-files.json', 
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'data/app-meta.js', 'data/changelog.js', 'data/hospital.js', 'data/strings.js',
  'js/lang.js', 'js/core.js', 'js/views.js', 'js/psych-views.js', 'js/app.js', 'js/skins.js',
  'js/data/psych-phrases.js', 'js/data/psych-shea.js', 'js/data/psych-cases.js', 'js/data/psych-flow.js', 'js/data/psych-deesc.js', 'js/deesc.js',
  'js/data/psych-discharge.js', 'js/data/psych-discharge-cases.js', 'js/discharge.js', 'js/discharge-practice.js', 'js/data/psych-admit-mse.js', 'js/data/psych-mse-cases.js', 'js/mse-practice.js',
  'js/data/psych-mse-sheet.js', 'js/mse-sheet.js', 'js/data/psych-sud.js', 'js/sud.js', 'js/data/psych-mood.js', 'js/mood.js', 'js/data/psych-withdrawal.js', 'js/withdrawal.js',
  'js/data/psych-answers.js', 'js/point-listen.js', 'js/nurse-script.js', 'js/eot-practice.js',
  'js/data/psych-phrases-nurse.js', 'js/data/psych-eot.js', 'js/data/psych-answers-nurse.js', 'js/data/psych-answers-eot.js', 'js/data/psych-cases-karla.js', 'js/data/psych-cases-dona-carmen.js', 'js/data/psych-cases-nurse.js', 'js/data/psych-cases-ocd.js', 'js/data/psych-cases-ptsd.js', 'js/data/psych-cases-panic.js', 'js/data/psych-cases-camila.js', 'js/data/psych-interp-2.js', 'js/data/psych-phrases-more-1.js', 'js/data/psych-phrases-more-2.js', 'js/data/psych-answers-more-1.js', 'js/data/psych-answers-more-2.js', 'js/data/psych-cases-perinatal.js', 'js/data/psych-cases-eating.js', 'js/data/psych-cases-catatonia.js', 'js/data/psych-cases-grief.js', 'js/data/psych-cases-somatic.js', 'js/data/psych-cases-family-meeting.js', 'js/data/psych-interp-3.js', 'js/data/psych-discharge-cases-karla.js', 'js/data/psych-discharge-cases-dona-carmen.js', 'js/data/psych-discharge-cases-don-chuy.js', 'js/data/psych-discharge-cases-panic.js', 'js/data/psych-discharge-cases-catatonia.js', 'js/data/psych-discharge-cases-family-meeting.js', 'js/data/psych-mse-cases-lupe.js', 'js/data/psych-mse-cases-ramiro.js', 'js/data/psych-mse-cases-yesenia.js', 'js/data/psych-mse-cases-ocd.js', 'js/data/psych-mse-cases-ptsd.js', 'js/data/psych-mse-cases-panic.js', 'js/data/psych-mse-cases-camila.js', 'js/data/psych-mse-cases-karla.js', 'js/data/psych-mse-cases-dona-carmen.js', 'js/data/psych-mse-cases-don-chuy.js', 'js/data/psych-eot-cases-ocd.js', 'js/data/psych-eot-cases-ptsd.js', 'js/data/psych-eot-cases-panic.js', 'js/data/psych-eot-cases-camila.js', 'js/data/psych-eot-cases-perinatal.js', 'js/data/psych-eot-cases-eating.js', 'js/data/psych-eot-cases-grief.js', 'js/data/psych-eot-cases-somatic.js', 'js/data/psych-nurse-tools.js', 'js/data/psych-nurse-tools-2.js',
  'js/data/dict-core.js', 'js/data/dict-everyday.js', 'js/data/dict-clinical.js', 'js/data/dict-more.js', 'js/data/dict-more-2.js', 'js/data/dict-ids.js', 'js/data/faith.js', 'immersion/sources.js', 'js/immersion.js', 'js/bible-index.js', 'js/bible-vosotros.js', 'js/bible.js', 'js/data/lessons.js', 'js/data/lessons-2.js', 'js/data/lessons-3.js', 'js/data/lessons-4.js', 'js/data/lessons-5.js', 'js/data/lessons-zz-order.js', 'js/data/reading.js', 'js/data/dialogues.js', 'js/data/meta.js', 'js/data/grammar-cloze-a1.js', 'js/data/grammar-cloze-a2.js', 'js/data/grammar-cloze-b1.js', 'js/data/grammar-cloze-b2.js', 'js/data/grammar-transform-1.js', 'js/data/verbs.js', 'js/conjugate.js', 'js/cloze.js', 'js/transform.js', 'js/build.js', 'js/verbs.js', 'js/handout.js', 'js/audio-key.js',
  'js/data/lessons-6.js', 'js/data/lesson-extra-1.js', 'js/data/lesson-extra-2.js', 'js/drillrun.js', 'js/errors.js', 'js/reply.js',
  'js/data/reading-3.js', 'js/data/dialogues-3.js', 'js/data/grammar-cloze-pic.js', 'js/data/grammar-errors-a1.js', 'js/data/grammar-errors-a2.js', 'js/data/grammar-errors-b1.js', 'js/data/grammar-errors-b2.js', 'js/data/listen-reply-1.js', 'js/data/listen-reply-2.js', 'js/data/lesson-extra-3.js', 'js/data/lesson-extra-4.js', 'js/data/lesson-extra-5.js', 'js/data/lesson-extra-6.js', 'js/data/lesson-extra-7.js', 'js/data/examples-5.js', 'js/data/listen-questions-4.js', 'js/data/listen-questions-5.js', 'js/data/listen-questions-6.js', 'js/data/listen-questions-7.js', 'js/data/listen-questions-8.js', 'js/data/listen-questions-9.js', 'js/data/listen-questions-10.js', 'js/data/listen-questions-11.js', 'js/data/listen-questions-12.js', 'js/data/listen-questions-13.js',
  'js/data/lessons-7.js', 'js/data/lessons-8.js', 'js/data/lessons-9.js', 'js/data/lessons-10.js', 'js/data/lessons-11.js', 'js/data/lessons-12.js', 'js/data/lessons-13.js', 'js/data/lessons-14.js', 'js/data/lesson-extra-8.js', 'js/data/lesson-extra-9.js', 'js/data/lesson-extra-10.js', 'js/data/lesson-extra-11.js', 'js/data/lesson-extra-12.js', 'js/data/lesson-extra-13.js', 'js/data/lesson-extra-14.js', 'js/data/lesson-extra-15.js', 'js/data/grammar-cloze-xa1a.js', 'js/data/grammar-cloze-xa1b.js', 'js/data/grammar-cloze-xa2a.js', 'js/data/grammar-cloze-xa2b.js', 'js/data/grammar-cloze-xb1a.js', 'js/data/grammar-cloze-xb1b.js', 'js/data/grammar-cloze-xb2a.js', 'js/data/grammar-cloze-xb2b.js', 'js/data/grammar-transform-2.js', 'js/data/grammar-transform-3.js', 'js/data/grammar-transform-4.js', 'js/data/grammar-transform-5.js', 'js/data/grammar-transform-6.js', 'js/data/grammar-transform-7.js', 'js/data/grammar-transform-8.js', 'js/data/grammar-transform-9.js',
  'js/data/topic-sets.js', 'js/data/word-pairs-1.js', 'js/data/word-pairs-2.js', 'js/data/numbers.js', 'js/data/reading-2.js', 'js/data/dialogues-2.js', 'js/data/examples-1.js', 'js/data/examples-2.js', 'js/data/examples-3.js', 'js/data/examples-4.js', 'js/data/sound-pairs.js', 'js/data/listen-questions.js', 'js/data/listen-questions-2.js', 'js/data/listen-questions-3.js', 'js/listen.js', 'js/leveltest.js', 'js/data/picture-sets-body.js', 'js/data/picture-sets-home.js', 'js/data/picture-sets-town.js', 'js/data/picture-sets-animals.js', 'js/data/picture-sets-machines.js', 'js/data/picture-sets-food.js', 'js/data/picture-sets-clothes.js', 'js/data/picture-sets-nature.js', 'js/data/picture-sets-daily.js', 'js/data/picture-bodymap.js', 'pictures/art-body.js', 'pictures/art-home.js', 'pictures/art-town.js', 'pictures/art-animals.js', 'pictures/art-machines.js', 'pictures/art-food.js', 'pictures/art-clothes.js', 'pictures/art-nature.js', 'pictures/art-daily.js', 'js/vocab.js', 'js/pairs.js', 'js/numbers.js', 'js/pictures.js', 'js/picture-print.js',
  'js/vendor/pdfmake.min.js', 'js/vendor/vfs_fonts.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/logo-96.png', 'icons/favicon-32.png', 'icons/favicon-64.png', 'icons/apple-touch-icon.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((k) => k.startsWith(PREFIX) && k !== VERSION && !KEEP.includes(k)).map((k) => caches.delete(k))
  )).then(() => self.clients.claim()));
});
// Network first for app files (so updates arrive), falling back to cache when offline.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin && /\/audio\/[0-9a-f]{16}\.mp3$/.test(url.pathname)) {
    // Recorded clips never change for a given name: serve from cache, store on first play.
    e.respondWith(caches.open(KEEP[0]).then((c) => c.match(req).then((r) => r || fetch(req).then((res) => { if (res.ok) c.put(req, res.clone()); return res; }))));
  } else if (url.origin === location.origin) {
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })));
  }
});
