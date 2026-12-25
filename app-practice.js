/* ============================================================
   English from B1 — shadowing studio + listening lab
   ============================================================ */
(function () {
  'use strict';
  var A = window.__APP, P = A.P, esc = A.esc, N = A.N, ERRORS = window.ERRORS;

  /* ---------------- shadowing ---------------- */
  function lines(code) {
    var all = window.SHADOW || [];
    if (!code) return all;
    return all.filter(function (l) { return (l.codes || []).indexOf(code) >= 0; });
  }

  function shadow(v) {
    v = v || {};
    if (v.id) return shadowOne(v);
    var code = v.code;
    var ls = lines(code);
    var h = A.topbar({ sub: 'النطق' });
    if (code && ERRORS[code]) {
      h += A.backRow('النطق');
      h += '<h1 class="large" style="font-size:26px">' + esc(ERRORS[code].ar) + '</h1>';
      h += '<div class="page-sub">' + esc(ERRORS[code].fix) + '</div>';
    } else {
      h += '<h1 class="large">النطق والظل</h1>';
      h += '<div class="page-sub">تسمع، تقول ورا المتحدث، وتسجل نفسك. الفرق اللي بتسمعه هو الدرس.</div>';
      h += '<div class="card"><div class="row-title">إزاي تستخدمها</div>' +
        '<div class="muted" style="margin-top:8px;line-height:1.9">١. اسمع الجملة عادي.<br>٢. اسمعها بطيء وراها بصوت عالي.<br>٣. سجّل نفسك واسمع الاتنين ورا بعض.<br>٤. اسمعها أسرع — دي السرعة الحقيقية.</div></div>';
    }
    h += '<div class="section-title">جمل التدريب (' + N(ls.length) + ')</div><div class="group">';
    ls.forEach(function (l) {
      h += '<button class="row" data-act="shadow-open" data-id="' + l.id + '">' +
        '<span class="badge">🎙️</span><span class="row-main">' +
        '<span class="row-title en" style="font-size:15px">' + esc(l.en) + '</span>' +
        '<span class="row-sub">' + esc(l.focus || '') + '</span></span><span class="row-side">›</span></button>';
    });
    h += '</div>';
    h += '<div class="card" style="margin-top:16px"><div class="row-title">الحقيقة</div>' +
      '<div class="muted" style="margin-top:6px">التطبيق بيقيس قربك من الجملة، بس مش هيسمع الفرق الدقيق زي ودنة متعودة. سجّل نفسك وابعتلي الفويس في الشات — هناك الشغل الحقيقي على الأكسنت.</div></div>';
    return A.shell(h);
  }

  function shadowOne(v) {
    var l = (window.SHADOW || []).filter(function (x) { return x.id === v.id; })[0];
    if (!l) return shadow({});
    var h = A.topbar({ sub: 'ظلّلني' });
    h += A.backRow('النطق');
    h += '<div class="card" style="margin-top:6px"><div class="kicker">' + esc(l.focus || 'جملة') + '</div>' +
      '<div class="ex-en" style="font-size:21px;line-height:1.5">' + esc(l.en) + '</div>' +
      (l.ar ? '<div class="ex-ar" style="margin-top:6px">' + esc(l.ar) + '</div>' : '') + '</div>';
    h += '<div class="card"><div class="kicker">اسمع</div><div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="btn btn-soft btn-sm" data-act="say" data-rate="0.7" data-text="' + esc(l.en) + '">🐢 بطيء</button>' +
      '<button class="btn btn-soft btn-sm" data-act="say" data-rate="1" data-text="' + esc(l.en) + '">▶︎ عادي</button>' +
      '<button class="btn btn-soft btn-sm" data-act="say" data-rate="1.3" data-text="' + esc(l.en) + '">⚡ أسرع</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="shadow-gb" data-text="' + esc(l.en) + '">🇬🇧 بريطاني</button>' +
      '</div>' +
      (l.linked ? '<div class="muted" style="margin-top:12px">في الكلام السريع بتطلع: <span class="en" style="font-weight:600">' + esc(l.linked) + '</span></div>' : '') +
      '</div>';
    h += '<div class="card"><div class="kicker">سجّل نفسك</div>' +
      '<button class="mic' + (window.__REC ? ' rec' : '') + '" data-act="shadow-rec">' +
      '<span class="dot"></span>' + (window.__REC ? 'بيتسجل… اضغط توقف' : 'اضغط وسجّل') + '</button>';
    if (window.__MYURL) {
      h += '<div style="margin-top:12px"><div class="small">تسجيلك:</div><audio controls src="' + window.__MYURL + '" style="width:100%;margin-top:6px"></audio></div>';
      h += '<div style="display:flex;gap:8px;margin-top:10px">' +
        '<button class="btn btn-ghost btn-sm" data-act="say" data-text="' + esc(l.en) + '">🔊 اسمع الأصل بعدها</button></div>';
    }
    h += '</div>';
    h += '<div class="card"><div class="kicker">خلّيني أسمعك</div>' +
      '<button class="btn btn-soft btn-block" data-act="shadow-check">🎤 قولها والتطبيق يسمع</button>';
    if (window.__SHADOWRES) {
      var r = window.__SHADOWRES;
      h += '<div class="feedback ' + (r.ok ? 'ok' : 'no') + '" style="margin-top:12px"><h4>' + (r.ok ? 'قريب جدًا' : 'محتاج جولة كمان') + '</h4>' +
        '<div>اللي سمعته: <span class="en" style="font-weight:600">' + esc(r.heard) + '</span></div>' +
        '<div class="why">' + (r.ok ? 'النطق قريب من الأصل. جرّب أسرع شوية.' : 'ركز على الكلمات اللي اختلفت: ' + esc(r.miss.join('، '))) + '</div></div>';
    }
    h += '</div>';
    if (l.pairs && l.pairs.length) {
      h += '<div class="card"><div class="kicker">أزواج بتتلخبط</div>';
      l.pairs.forEach(function (p) {
        h += '<div class="ex"><div class="ex-main"><div class="ex-en">' + esc(p.a) + ' &nbsp;·&nbsp; ' + esc(p.b) + '</div>' +
          '<div class="ex-ar">' + esc(p.ar || '') + '</div></div>' +
          '<button class="spk" data-act="say" data-text="' + esc(p.a) + '. ' + esc(p.b) + '">🔊</button></div>';
      });
      h += '</div>';
    }
    if (l.tip) h += '<div class="trap"><div class="kicker">نصيحة</div>' + esc(l.tip) + '</div>';
    return A.shell(h);
  }

  function shadowRec() {
    if (window.__REC) {
      window.__REC = false; A.stopRec(function (url) { window.__MYURL = url; A.render(); });
      return;
    }
    window.__REC = true;
    A.startRec(function (url) { window.__REC = false; window.__MYURL = url; A.render(); });
    A.render();
  }

  function shadowCheck() {
    var v = A.getView();
    var l = (window.SHADOW || []).filter(function (x) { return x.id === v.id; })[0];
    if (!l) return;
    A.listen(function (alts) {
      var heard = alts[0] || '';
      var sim = A.similar(heard, l.en);
      var tw = A.words(l.en), hw = A.words(heard);
      var miss = tw.filter(function (w) { return hw.indexOf(w) < 0; }).slice(0, 4);
      var ok = sim >= 0.75;
      window.__SHADOWRES = { ok: ok, heard: heard, miss: miss, sim: sim };
      P.stats.spokenSec = (P.stats.spokenSec || 0) + 6;
      P.stats.sentences = (P.stats.sentences || 0) + 1;
      (l.codes || []).forEach(function (c) { if (ok) A.okError(c); });
      A.save(); A.haptic(ok ? 'ok' : 'no'); A.render();
    }, function () { A.toast('مش سامع — جرّب تاني'); });
    A.toast('اتكلم دلوقتي…');
  }

  /* ---------------- listening lab ---------------- */
  function clips() { return window.LISTEN || []; }

  function listen(v) {
    v = v || {};
    if (v.id) return listenOne(v);
    var h = A.topbar({ sub: 'الاستماع' });
    h += '<h1 class="large">الاستماع</h1>';
    h += '<div class="page-sub">النص مخفي لحد ما تجاوب. اسمع بالسرعة الطبيعية الأول، وبعدين اطلَع.</div>';
    h += '<div class="section-title">مقاطع</div><div class="group">';
    clips().forEach(function (c) {
      h += '<button class="row" data-act="listen-open" data-id="' + c.id + '">' +
        '<span class="badge">🎧</span><span class="row-main"><span class="row-title">' + esc(c.title) + '</span>' +
        '<span class="row-sub">' + esc(c.note || '') + '</span></span><span class="row-side">' + esc(c.level || '') + '</span></button>';
    });
    h += '</div>';
    return A.shell(h);
  }

  function listenOne(v) {
    var c = clips().filter(function (x) { return x.id === v.id; })[0];
    if (!c) return listen({});
    var st = window.__LISTEN = window.__LISTEN || { id: c.id, i: 0, answered: false, pick: -1, c: 0, revealed: false, rate: 1 };
    if (st.id !== c.id) st = window.__LISTEN = { id: c.id, i: 0, answered: false, pick: -1, c: 0, revealed: false, rate: 1 };
    var q = (c.items || [])[st.i];
    var h = A.topbar({ sub: 'استماع' });
    h += A.backRow('الاستماع');
    h += '<div class="card"><div class="kicker">' + esc(c.title) + '</div>' +
      '<div class="muted">' + esc(c.note || '') + '</div>' +
      '<div class="audio-bar" style="margin-top:12px;flex-wrap:wrap">' +
      '<button class="btn btn-soft btn-sm" data-act="listen-play" data-rate="1">▶︎ عادي</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="listen-play" data-rate="1.25">١.٢٥×</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="listen-play" data-rate="1.5">١.٥×</button>' +
      (c.noisy ? '<button class="btn btn-ghost btn-sm" data-act="listen-play" data-rate="0.9">🐢 بطيء</button>' : '') +
      '</div></div>';
    if (!q) {
      h += '<div class="card center" style="padding:24px"><div class="row-title">خلصت المقطع</div>' +
        '<div class="muted" style="margin-top:6px">' + N(st.c) + ' من ' + N((c.items || []).length) + ' صح</div></div>';
      h += '<button class="btn btn-primary btn-block" style="margin-top:14px" data-act="listen">مقاطع تانية</button>';
      return A.shell(h);
    }
    h += '<div class="q-kicker">سؤال ' + N(st.i + 1) + ' من ' + N((c.items || []).length) + '</div>';
    h += '<div class="q-text ltrq" style="font-size:18px">' + esc(q.q) + '</div><div class="opts">';
    q.opts.forEach(function (o, i) {
      var cls = 'opt';
      if (st.answered) { if (i === q.a) cls += ' ok'; else if (i === st.pick) cls += ' no'; else cls += ' dim'; }
      h += '<button class="' + cls + '" data-act="listen-answer" data-i="' + i + '"' + (st.answered ? ' disabled' : '') + '>' +
        '<span class="mark">' + (st.answered && i === q.a ? '✓' : st.answered && i === st.pick ? '✕' : '') + '</span>' +
        '<span class="t en">' + esc(o) + '</span></button>';
    });
    h += '</div>';
    if (st.answered) {
      h += '<button class="btn btn-primary btn-block" style="margin-top:14px" data-act="listen-next">' +
        (st.i + 1 >= (c.items || []).length ? 'خلص المقطع' : 'السؤال اللي بعده') + '</button>';
      if (!st.revealed) h += '<button class="btn btn-ghost btn-block btn-sm" style="margin-top:8px" data-act="listen-reveal">شوف النص</button>';
    }
    if (st.revealed) {
      h += '<div class="section-title">النص</div><div class="card">';
      (c.lines || []).forEach(function (l) {
        h += '<div class="ex"><div class="ex-main"><div class="ex-en">' + esc(l) + '</div></div>' +
          '<button class="spk" data-act="say" data-text="' + esc(l) + '">🔊</button></div>';
      });
      if (c.reductions && c.reductions.length) {
        h += '<div class="divider"></div><div class="kicker">إزاي بتتقال بسرعة</div>';
        c.reductions.forEach(function (r) {
          h += '<div class="vocab"><span class="en" style="font-weight:600">' + esc(r.from) + '</span><span class="vocab-ar">بتطلع: <span class="en">' + esc(r.to) + '</span></span></div>';
        });
      }
      h += '</div>';
    }
    return A.shell(h);
  }

  function listenPlay(el) {
    var v = A.getView();
    var c = clips().filter(function (x) { return x.id === v.id; })[0];
    if (!c) return;
    var rate = parseFloat(el.getAttribute('data-rate') || '1');
    P.stats.listenSec = (P.stats.listenSec || 0) + Math.round(((c.lines || []).join(' ').split(' ').length) / 2.6);
    A.save();
    A.speakLines(c.lines || [], { rate: rate });
  }
  function listenAnswer(i) {
    var v = A.getView();
    var c = clips().filter(function (x) { return x.id === v.id; })[0];
    var st = window.__LISTEN;
    var q = c.items[st.i];
    st.pick = i; st.answered = true;
    var ok = i === q.a;
    if (ok) st.c++;
    (q.codes || []).forEach(function (code) { if (ok) A.okError(code); else A.hitError(code, q.opts[i], 'استماع'); });
    A.skillAdd(c.level || 'B1', 'listening', ok);
    A.haptic(ok ? 'ok' : 'no');
    A.render();
  }
  function listenNext() {
    var st = window.__LISTEN;
    st.i++; st.answered = false; st.pick = -1; st.revealed = false;
    A.render();
  }

  function handle(act, el) {
    if (act === 'shadow') { window.__SHADOWRES = null; A.go({ name: 'shadow' }); return true; }
    if (act === 'shadow-code') { window.__SHADOWRES = null; A.go({ name: 'shadow', code: el.getAttribute('data-code') }); return true; }
    if (act === 'shadow-open') { window.__SHADOWRES = null; window.__MYURL = null; A.go({ name: 'shadow', id: el.getAttribute('data-id') }); return true; }
    if (act === 'shadow-rec') { shadowRec(); return true; }
    if (act === 'shadow-check') { shadowCheck(); return true; }
    if (act === 'shadow-gb') {
      var t = el.getAttribute('data-text');
      var old = P.voice; P.voice = 'en-GB';
      A.speak(t, { lang: 'en-GB' });
      P.voice = old;
      return true;
    }
    if (act === 'listen') { A.go({ name: 'listen' }); return true; }
    if (act === 'listen-open') { window.__LISTEN = null; A.go({ name: 'listen', id: el.getAttribute('data-id') }); return true; }
    if (act === 'listen-play') { listenPlay(el); return true; }
    if (act === 'listen-answer') { listenAnswer(parseInt(el.getAttribute('data-i'), 10)); return true; }
    if (act === 'listen-next') { listenNext(); return true; }
    if (act === 'listen-reveal') { window.__LISTEN.revealed = true; A.render(); return true; }
    return false;
  }

  window.__X = window.__X || {};
  window.__X.shadow = shadow;
  window.__X.listen = listen;
  var prev = window.__X.handle;
  window.__X.handle = function (act, el, v) { return handle(act, el, v) || (prev ? prev(act, el, v) : false); };
})();
