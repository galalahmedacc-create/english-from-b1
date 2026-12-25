/* ============================================================
   English from B1 — app core
   vanilla JS · no build · localStorage progress · en-US audio
   ============================================================ */
(function () {
  'use strict';

  var LS = 'english.progress.v1';
  var ERRORS = window.ERRORS || {};
  var COURSE = window.COURSE || [];
  var SKILLS = window.SKILLS || [];
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var DAY = 86400000;

  function N(v) { return String(v).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function haptic(kind) {
    if (!navigator.vibrate) return;
    try {
      if (kind === 'ok') navigator.vibrate(12);
      else if (kind === 'no') navigator.vibrate([14, 40, 14]);
      else if (kind === 'done') navigator.vibrate([12, 50, 12, 50, 24]);
      else navigator.vibrate(8);
    } catch (e) {}
  }

  /* ---------------- storage ---------------- */
  function blank() {
    return {
      v: 1, done: {}, scores: {}, skills: {}, srs: {}, errors: {}, diag: null,
      streak: { days: [], last: '' }, stats: { spokenSec: 0, sentences: 0, listenSec: 0, lessons: 0 },
      voice: 'en-US', rate: 1, seen: {}
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(LS);
      if (!raw) return blank();
      var p = JSON.parse(raw), b = blank();
      for (var k in b) if (p[k] !== undefined) b[k] = p[k];
      return b;
    } catch (e) { return blank(); }
  }
  var P = load();
  function save() { try { localStorage.setItem(LS, JSON.stringify(P)); } catch (e) {} }

  function touchStreak() {
    var t = today();
    if (P.streak.last === t) return;
    var d = new Date(); d.setDate(d.getDate() - 1);
    var y = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    if (P.streak.last !== y) P.streak.days = [];
    P.streak.days.push(t); P.streak.last = t;
    if (P.streak.days.length > 60) P.streak.days = P.streak.days.slice(-60);
    save();
  }

  /* ---------------- error engine ---------------- */
  function errState(code) {
    if (!P.errors[code]) P.errors[code] = { hits: 0, ok: 0, first: Date.now(), last: 0, ev: [], streak: 0, closedAt: 0 };
    return P.errors[code];
  }
  function hitError(code, evidence, where) {
    if (!code || !ERRORS[code]) return;
    var e = errState(code);
    e.hits++; e.last = Date.now(); e.streak = 0; e.closedAt = 0;
    if (evidence) {
      e.ev.unshift({ t: String(evidence).slice(0, 160), w: where || '', at: Date.now() });
      if (e.ev.length > 6) e.ev.pop();
    }
    save();
  }
  function okError(code) {
    if (!code || !ERRORS[code]) return;
    var e = errState(code);
    e.ok++; e.streak++;
    var lastOk = e.lastOkAt || 0;
    var spaced = Date.now() - lastOk > DAY * 0.8;
    e.lastOkAt = Date.now();
    if (e.streak >= 3 && spaced && e.hits > 0) { e.closedAt = Date.now(); }
    save();
  }
  function errStatus(code) {
    var e = P.errors[code];
    if (!e || (!e.hits && !e.ok)) return 'new';
    if (e.closedAt) return 'closed';
    if (e.ok >= 2 && e.ok >= e.hits * 0.6) return 'closing';
    return 'open';
  }
  function openErrors() {
    return (window.ERROR_ORDER || []).filter(function (c) { return errStatus(c) !== 'closed' && (P.errors[c] && P.errors[c].hits > 0); });
  }
  function allTracked() {
    return (window.ERROR_ORDER || []).filter(function (c) { return P.errors[c] && (P.errors[c].hits || P.errors[c].ok); });
  }

  /* ---------------- skills ---------------- */
  function skillAdd(level, skill, ok) {
    P.skills[level] = P.skills[level] || {};
    var s = P.skills[level][skill] = P.skills[level][skill] || { c: 0, t: 0 };
    s.t++; if (ok) s.c++;
    save();
  }
  function skillPct(level, skill) {
    var s = (P.skills[level] || {})[skill];
    return s && s.t ? Math.round(s.c / s.t * 100) : 0;
  }
  function skillTries(level, skill) {
    var s = (P.skills[level] || {})[skill];
    return s ? s.t : 0;
  }

  /* ---------------- speech ---------------- */
  var tts = { rate: 1, voice: null, ready: false };
  function voices() { try { return window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { return []; } }
  function pickVoice(lang) {
    var vs = voices(); if (!vs.length) return null;
    var want = lang || P.voice || 'en-US';
    var exact = vs.filter(function (v) { return v.lang && v.lang.replace('_', '-') === want; });
    if (exact.length) {
      var pref = exact.filter(function (v) { return /google|samantha|aria|jenny|natural|enhanced/i.test(v.name); });
      return (pref[0] || exact[0]);
    }
    var en = vs.filter(function (v) { return /^en/i.test(v.lang || ''); });
    return en[0] || null;
  }
  function speak(text, opts) {
    opts = opts || {};
    if (!window.speechSynthesis) { toast('المتصفح ده مش بيدعم الصوت'); return; }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(String(text));
    u.lang = opts.lang || P.voice || 'en-US';
    var v = pickVoice(u.lang); if (v) u.voice = v;
    u.rate = opts.rate || tts.rate || 1;
    u.pitch = 1;
    if (opts.onend) u.onend = opts.onend;
    window.speechSynthesis.speak(u);
    if (opts.onend) setTimeout(opts.onend, Math.max(900, String(text).length * 78 / u.rate));
  }
  function speakLines(lines, opts) {
    opts = opts || {};
    var i = 0;
    function next() {
      if (i >= lines.length) { if (opts.onend) opts.onend(); return; }
      var l = lines[i++];
      speak(l, { rate: opts.rate, onend: function () { setTimeout(next, 260); } });
    }
    next();
  }
  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = function () { tts.voice = pickVoice(); tts.ready = true; };
    setTimeout(function () { tts.voice = pickVoice(); tts.ready = true; }, 400);
  }

  /* ---------------- speech recognition ---------------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = { active: false, engine: null };
  function listen(onResult, onEnd) {
    if (!SR) { toast('التعرف على الكلام مش مدعوم هنا — سجّل وسيبني أسمع'); if (onEnd) onEnd(); return; }
    if (rec.active) { try { rec.engine.stop(); } catch (e) {} }
    var r = new SR();
    r.lang = P.voice || 'en-US';
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.continuous = false;
    rec.engine = r; rec.active = true;
    var done = false;
    r.onresult = function (ev) {
      done = true;
      var alts = [];
      for (var i = 0; i < ev.results[0].length; i++) alts.push(ev.results[0][i].transcript);
      rec.active = false;
      onResult(alts);
    };
    r.onerror = function () { rec.active = false; if (!done && onEnd) onEnd(); };
    r.onend = function () { rec.active = false; if (!done && onEnd) onEnd(); };
    try { r.start(); } catch (e) { rec.active = false; if (onEnd) onEnd(); }
  }

  /* recorder */
  var media = { rec: null, chunks: [], url: null, stream: null };
  function startRec(onDone) {
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('التسجيل مش مدعوم هنا'); return false; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      media.stream = stream; media.chunks = [];
      var mr = new MediaRecorder(stream);
      media.rec = mr;
      mr.ondataavailable = function (e) { if (e.data && e.data.size) media.chunks.push(e.data); };
      mr.onstop = function () {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        var blob = new Blob(media.chunks, { type: 'audio/webm' });
        if (media.url) { try { URL.revokeObjectURL(media.url); } catch (e) {} }
        media.url = URL.createObjectURL(blob);
        if (onDone) onDone(media.url);
      };
      mr.start();
    }).catch(function () { toast('محتاج إذن الميكروفون'); });
    return true;
  }
  function stopRec() { if (media.rec && media.rec.state === 'recording') { try { media.rec.stop(); } catch (e) {} } }

  /* ---------------- text compare ---------------- */
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    a = a || ''; b = b || '';
    var m = a.length, n = b.length, i, j, prev = [], cur;
    if (!m) return n; if (!n) return m;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function similar(a, b) {
    a = norm(a); b = norm(b);
    if (!a || !b) return 0;
    var d = lev(a, b);
    return Math.max(0, 1 - d / Math.max(a.length, b.length));
  }
  function words(s) { var n = norm(s); return n ? n.split(' ') : []; }

  /* ---------------- navigation ---------------- */
  var stack = [];
  var view = { name: 'home' };
  function go(v, replace) {
    if (!replace && view && view.name) stack.push(view);
    view = v;
    render();
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function back() {
    if (stack.length) { view = stack.pop(); render(); try { window.scrollTo(0, 0); } catch (e) {} }
    else go({ name: 'home' }, true);
  }
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('on'); }, 2400);
  }

  /* ---------------- course helpers ---------------- */
  function levelById(id) { for (var i = 0; i < COURSE.length; i++) if (COURSE[i].id === id) return COURSE[i]; return null; }
  function lessonById(lv, id) { var ls = (lv && lv.lessons) || []; for (var i = 0; i < ls.length; i++) if (ls[i].id === id) return ls[i]; return null; }
  function doneCount(lv) { var n = 0; ((lv && lv.lessons) || []).forEach(function (l) { if (P.done[l.id]) n++; }); return n; }
  function levelPct(lv) { var t = ((lv && lv.lessons) || []).length; return t ? Math.round(doneCount(lv) / t * 100) : 0; }
  function nextLesson(lv) {
    var ls = (lv && lv.lessons) || [];
    for (var i = 0; i < ls.length; i++) if (!P.done[ls[i].id]) return ls[i];
    return ls[0] || null;
  }
  function currentLevel() {
    for (var i = 0; i < COURSE.length; i++) if (levelPct(COURSE[i]) < 100) return COURSE[i];
    return COURSE[COURSE.length - 1];
  }
  function overallPct() {
    var t = 0, d = 0;
    COURSE.forEach(function (lv) { t += (lv.lessons || []).length; d += doneCount(lv); });
    return t ? Math.round(d / t * 100) : 0;
  }
  function allLessons() { var a = []; COURSE.forEach(function (lv) { (lv.lessons || []).forEach(function (l) { a.push(l); }); }); return a; }
  function lessonsForCode(code) {
    return allLessons().filter(function (l) { return (l.codes || []).indexOf(code) >= 0; });
  }
  function planList() {
    var codes = openErrors().slice(0, 6);
    return codes.map(function (c) {
      var ls = lessonsForCode(c);
      return { code: c, err: ERRORS[c], lesson: ls[0] || null, status: errStatus(c) };
    });
  }

  /* ---------------- shared render bits ---------------- */
  function shell(inner, opts) {
    opts = opts || {};
    var tabs = opts.tabs === false ? '' :
      '<nav class="tabs">' +
      tab('home', '🏠', 'البيت') + tab('plan', '🎯', 'خطتي') + tab('errors', '🔍', 'أخطائي') +
      tab('shadow', '🎙️', 'النطق') + tab('progress', '📈', 'تقدمي') + '</nav>';
    return '<div class="app"><div class="screen view-in">' + inner + '</div></div>' + tabs;
  }
  function tab(name, ic, label) {
    var on = (view.name === name) || (name === 'home' && view.name === 'home');
    return '<button class="tab' + (on ? ' on' : '') + '" data-act="go" data-view="' + name + '"><span class="ic">' + ic + '</span>' + label + '</button>';
  }
  function topbar(opts) {
    opts = opts || {};
    return '<div class="topbar">' +
      '<div class="brand"><div class="brand-mark">EN</div><div class="brand-text">' +
      '<div class="brand-title">الإنجليزي</div><div class="brand-sub">' + esc(opts.sub || 'B1 → C2') + '</div></div></div>' +
      '<button class="icon-btn" data-act="settings">⚙️</button></div>';
  }
  function backRow(title) {
    return '<button class="back" data-act="back">‹ ' + esc(title || 'رجوع') + '</button>';
  }
  function en(t) { return '<span class="en">' + esc(t) + '</span>'; }

  window.__APP = {
    P: P, save: save, N: N, esc: esc, en: en, haptic: haptic, speak: speak, speakLines: speakLines,
    listen: listen, startRec: startRec, stopRec: stopRec, similar: similar, words: words, norm: norm,
    go: go, back: back, toast: toast, shell: shell, topbar: topbar, backRow: backRow,
    hitError: hitError, okError: okError, errStatus: errStatus, openErrors: openErrors, allTracked: allTracked,
    errState: errState, skillAdd: skillAdd, skillPct: skillPct, skillTries: skillTries, touchStreak: touchStreak,
    levelById: levelById, lessonById: lessonById, doneCount: doneCount, levelPct: levelPct, nextLesson: nextLesson,
    currentLevel: currentLevel, overallPct: overallPct, allLessons: allLessons, lessonsForCode: lessonsForCode,
    planList: planList, shuffle: shuffle, DAY: DAY, getView: function () { return view; },
    setView: function (v) { view = v; }, render: function () { render(); },
    stack: stack, blank: blank, pickVoice: pickVoice, today: today
  };
  window.__render = render;

  /* render is defined in app-ui.js; declared here so go() can call it */
  function render() { if (window.__renderView) window.__renderView(); }
})();
