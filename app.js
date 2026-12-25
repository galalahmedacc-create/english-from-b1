/* ============================================================
   English from B1 — router + interactions
   ============================================================ */
(function () {
  'use strict';
  var A = window.__APP, P = A.P, esc = A.esc, N = A.N;
  var UI = window.__UI, X = window.__X || {};

  function renderView() {
    var v = A.getView();
    var out;
    switch (v.name) {
      case 'home': out = UI.home(); break;
      case 'level': out = UI.level(v.level); break;
      case 'lesson': out = UI.lesson(); break;
      case 'quiz': out = UI.quiz(); break;
      case 'diag-intro': out = X.diagIntro ? X.diagIntro() : UI.home(); break;
      case 'diag': out = X.diag ? X.diag() : UI.home(); break;
      case 'diag-result': out = X.diagResult ? X.diagResult() : UI.home(); break;
      case 'errors': out = X.errors ? X.errors() : UI.home(); break;
      case 'error': out = X.errorDetail ? X.errorDetail(v.code) : UI.home(); break;
      case 'plan': out = X.plan ? X.plan() : UI.home(); break;
      case 'shadow': out = X.shadow ? X.shadow(v) : UI.home(); break;
      case 'listen': out = X.listen ? X.listen(v) : UI.home(); break;
      case 'review': out = X.review ? X.review() : UI.home(); break;
      case 'progress': out = X.progress ? X.progress() : UI.home(); break;
      default: out = UI.home();
    }
    document.getElementById('app').innerHTML = out;
    if (window.__afterRender) window.__afterRender(v);
  }
  window.__renderView = renderView;

  /* ---------------- sheet ---------------- */
  function sheet(title, bodyHTML, btnLabel) {
    var s = document.getElementById('sheet');
    s.querySelector('.sheet-title').textContent = title;
    s.querySelector('.sheet-body').innerHTML = bodyHTML;
    s.querySelector('.sheet-close').textContent = btnLabel || 'تمام';
    s.hidden = false;
  }
  function closeSheet() { document.getElementById('sheet').hidden = true; }

  function settingsSheet() {
    var vs = (window.speechSynthesis ? window.speechSynthesis.getVoices() : []).filter(function (v) { return /^en/i.test(v.lang || ''); });
    var opts = ['en-US', 'en-GB'];
    var body = '<div style="margin-bottom:14px">صوت القراءة. الافتراضي أمريكي — غيّره لو عايز تسمع الفرق.</div>';
    body += '<div class="group" style="margin-bottom:14px">';
    opts.forEach(function (o) {
      body += '<button class="row" data-act="set-voice" data-voice="' + o + '"><span class="row-main"><span class="row-title">' +
        (o === 'en-US' ? 'أمريكي (en-US)' : 'بريطاني (en-GB)') + '</span>' +
        '<span class="row-sub">' + (P.voice === o ? 'مختار' : 'اضغط للاختيار') + '</span></span>' +
        (P.voice === o ? '<span class="row-side" style="color:var(--accent)">✓</span>' : '') + '</button>';
    });
    body += '</div>';
    body += '<div style="margin-bottom:6px;font-weight:600">اختبار الصوت</div>' +
      '<button class="btn btn-soft btn-block" data-act="say" data-text="I work in accounting. Could you send me the report by Friday?">🔊 اسمع عيّنة</button>';
    body += '<div class="divider"></div>';
    body += '<button class="btn btn-ghost btn-block" data-act="install">ثبّت التطبيق على الشاشة</button>';
    body += '<div class="divider"></div>';
    body += '<button class="btn btn-ghost btn-block" data-act="reset" style="color:var(--red)">امسح تقدمي</button>';
    sheet('الإعدادات', body);
  }

  /* ---------------- clicks ---------------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'none') return;
    var v = A.getView();

    if (act === 'go') { A.go({ name: el.getAttribute('data-view') }); return; }
    if (act === 'back') { A.back(); return; }
    if (act === 'settings') { settingsSheet(); return; }
    if (act === 'close-sheet' || act === 'sheet-close') { closeSheet(); return; }
    if (act === 'install') { install(); return; }
    if (act === 'reset') {
      if (confirm('هتمسح كل تقدمك وأخطاءك والتشخيص. متأكد؟')) {
        localStorage.removeItem('english.progress.v1');
        location.reload();
      }
      return;
    }
    if (act === 'set-voice') { P.voice = el.getAttribute('data-voice'); A.save(); A.toast('الصوت اتغير'); settingsSheet(); return; }

    if (act === 'say') { A.speak(el.getAttribute('data-text')); A.haptic('tap'); return; }
    if (act === 'rate') {
      var r = parseFloat(el.getAttribute('data-rate'));
      window.__RATE = r;
      var wrap = el.parentNode;
      Array.prototype.forEach.call(wrap.children, function (b) { b.classList.remove('on'); });
      el.classList.add('on');
      return;
    }
    if (act === 'play-scene') {
      var lv = A.levelById(v.level), l = A.lessonById(lv, v.id);
      if (l && l.scene) A.speakLines(l.scene.map(function (b) { return b.en; }), { rate: window.__RATE || 1 });
      return;
    }
    if (act === 'lang-toggle') {
      var lid = el.getAttribute('data-id');
      window.__LANG_AR = (window.__LANG_AR === lid) ? null : lid;
      A.render();
      return;
    }
    if (act === 'notice') {
      var n = document.getElementById('notice');
      if (n) { n.classList.toggle('open'); el.textContent = n.classList.contains('open') ? 'اخفي' : 'شوف الإجابة ↓'; }
      return;
    }

    if (act === 'level') { A.go({ name: 'level', level: el.getAttribute('data-level') }); return; }
    if (act === 'lesson') { A.go({ name: 'lesson', level: el.getAttribute('data-level'), id: el.getAttribute('data-id') }); return; }
    if (act === 'start-quiz') { UI.startQuiz(el.getAttribute('data-level'), el.getAttribute('data-id')); return; }
    if (act === 'answer') { UI.answer(parseInt(el.getAttribute('data-i'), 10)); return; }
    if (act === 'next-q') { UI.nextQ(); return; }
    if (act === 'back-level') { A.setView({ name: 'home' }); A.go({ name: 'level', level: el.getAttribute('data-level') }, true); return; }

    if (act === 'error') { A.go({ name: 'error', code: el.getAttribute('data-code') }); return; }

    /* extra screens */
    if (X.handle && X.handle(act, el, v)) return;
  });

  /* ---------------- install ---------------- */
  var promptEvent = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); promptEvent = e; });
  function install() {
    if (promptEvent) { promptEvent.prompt(); promptEvent = null; return; }
    sheet('ثبّت التطبيق', '<div>لو الزرار مظهرش: افتح قائمة كروم ⋮ واختار <b>«إضافة إلى الشاشة الرئيسية»</b> أو <b>«تثبيت التطبيق»</b>. بعدها هيفتح من الأيقونة على طول، ومن غير نت.</div>');
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  /* ---------------- boot ---------------- */
  renderView();
})();
