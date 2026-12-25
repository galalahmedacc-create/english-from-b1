/* ============================================================
   English from B1 — diagnostic engine
   places each skill, names the errors with evidence
   ============================================================ */
(function () {
  'use strict';
  var A = window.__APP, P = A.P, esc = A.esc, N = A.N, ERRORS = window.ERRORS;
  var D = null;

  function build() {
    var steps = [];
    var src = window.DIAG || { sections: [] };
    src.sections.forEach(function (sec) {
      if (sec.passages) {
        sec.passages.forEach(function (p) {
          (p.items || []).forEach(function (q, qi) {
            steps.push({ type: 'mcq', skill: sec.skill, band: q.band || p.band || 'B2', q: q.q, opts: q.opts, a: q.a, codes: q.codes || [], passage: qi === 0 ? p : null, audio: null, why: q.why });
          });
        });
      } else if (sec.clips) {
        sec.clips.forEach(function (c) {
          (c.items || []).forEach(function (q, qi) {
            steps.push({ type: 'mcq', skill: sec.skill, band: q.band || c.band || 'B2', q: q.q, opts: q.opts, a: q.a, codes: q.codes || [], clip: c, audio: c.lines, why: q.why, first: qi === 0 });
          });
        });
      } else if (sec.tasks) {
        sec.tasks.forEach(function (t) {
          if (sec.skill === 'writing') steps.push({ type: 'write', skill: 'writing', band: t.band || 'B2', prompt: t.prompt, min: t.min || 40, checks: t.checks || [], ar: t.ar });
          else steps.push({ type: t.kind === 'read' ? 'speak-read' : 'speak-answer', skill: 'speaking', band: t.band || 'B2', target: t.target, prompt: t.prompt, ar: t.ar, codes: t.codes || [], key: t.key || [] });
        });
      } else if (sec.items) {
        (sec.items || []).forEach(function (q) {
          steps.push({ type: 'mcq', skill: sec.skill, band: q.band || 'B2', q: q.q, opts: q.opts, a: q.a, codes: q.codes || [], audio: q.audio || null, why: q.why });
        });
      }
    });
    return { steps: steps, i: 0, ans: [], startedAt: Date.now(), section: '' };
  }

  function diagIntro() {
    var h = A.topbar({ sub: 'التشخيص' });
    h += A.backRow('البيت');
    h += '<h1 class="large" style="font-size:28px">اختبار المستوى</h1>';
    h += '<div class="page-sub">٢٥–٣٥ دقيقة. خد وقتك — ده مش امتحان، ده قياس.</div>';
    h += '<div class="card"><div class="row-title">إيه اللي هيحصل</div>' +
      '<div class="muted" style="margin-top:8px;line-height:1.9">' +
      '• قواعد وكلمات: أسئلة سريعة<br>• قراءة: نصين وأسئلة<br>• سمع: مقاطع صوتية بسرعة طبيعية<br>• كتابة: ٣ مهام قصيرة<br>• كلام: تقرا وتتكلم، والتطبيق يسمعك<br><br>' +
      'النتيجة: مستواك في كل مهارة لوحده + قايمة بأخطائك بالاسم، وكل غلطة معاها الدليل من إجابتك.</div></div>';
    if (P.diag) {
      h += '<div class="card"><div class="row-title">عندك تشخيص قبل كده</div><div class="muted" style="margin-top:6px">' +
        'آخر مرة: ' + window.__UI.ago(P.diag.at) + ' · المستوى العام ' + esc(P.diag.overall || '—') + '</div>' +
        '<button class="btn btn-ghost btn-block" style="margin-top:12px" data-act="diag-result">شوف نتيجتك</button></div>';
    }
    h += '<div style="margin-top:16px"><button class="btn btn-primary btn-block" data-act="diag-start">' + (P.diag ? 'أعد التشخيص' : 'يلا نبدأ') + '</button></div>';
    h += '<div class="small center" style="margin-top:12px">ينفع تخرج في أي وقت — إجاباتك بتتحفظ.</div>';
    return A.shell(h);
  }

  function diag() {
    if (!D) D = build();
    window.__DIAG = D;
    var s = D.steps[D.i];
    if (!s) return diagResult();
    var h = A.topbar({ sub: 'التشخيص · ' + N(D.i + 1) + '/' + N(D.steps.length) });
    h += '<div class="bar" style="margin:6px 0 16px"><i style="width:' + Math.round(D.i / D.steps.length * 100) + '%"></i></div>';
    if (s.type === 'mcq') h += stepMcq(s);
    else if (s.type === 'write') h += stepWrite(s);
    else h += stepSpeak(s);
    return A.shell(h);
  }

  function stepMcq(s) {
    var h = '';
    if (s.passage) {
      h += '<div class="card"><div class="kicker">اقرا</div><div class="passage en" style="font-size:15px;line-height:1.75">' + esc(s.passage.text) + '</div></div>';
    }
    if (s.clip && s.first) {
      h += '<div class="card"><div class="kicker">اسمع — النص مخفي</div>' +
        '<div class="row-title">' + esc(s.clip.title) + '</div>' +
        '<div class="muted" style="margin-top:6px">' + esc(s.clip.note || 'اسمع مرتين قبل ما تجاوب.') + '</div>' +
        '<div class="audio-bar" style="margin-top:12px"><button class="btn btn-soft btn-sm" data-act="diag-play">▶︎ اسمع</button>' +
        '<button class="btn btn-ghost btn-sm" data-act="diag-play" data-rate="1.25">١.٢٥×</button>' +
        '<button class="btn btn-ghost btn-sm" data-act="diag-play" data-rate="1.5">١.٥×</button></div></div>';
    }
    h += '<div class="q-kicker">' + skillName(s.skill) + ' · ' + s.band + '</div>';
    h += '<div class="q-text ltrq">' + esc(s.q) + '</div>';
    h += '<div class="opts">';
    s.opts.forEach(function (o, i) {
      var txt = typeof o === 'string' ? o : o.t;
      h += '<button class="opt" data-act="diag-answer" data-i="' + i + '"><span class="mark"></span><span class="t en">' + esc(txt) + '</span></button>';
    });
    h += '</div>';
    h += '<div style="margin-top:18px"><button class="btn btn-ghost btn-block btn-sm" data-act="diag-skip">مش عارف — تخطي</button></div>';
    return h;
  }

  function stepWrite(s) {
    var h = '<div class="q-kicker">كتابة · ' + s.band + '</div>';
    h += '<div class="q-text ltrq" style="font-size:18px">' + esc(s.prompt) + '</div>';
    if (s.ar) h += '<div class="muted" style="margin-bottom:12px">' + esc(s.ar) + '</div>';
    h += '<textarea class="write-in" id="diag-write" placeholder="Write here in English…"></textarea>';
    h += '<div class="small" style="margin-top:8px">على الأقل ' + N(s.min) + ' كلمة. اكتب زي ما بتكتب في الشغل — مش لازم تكون مثالي.</div>';
    h += '<div style="margin-top:14px"><button class="btn btn-primary btn-block" data-act="diag-write-done">كمّل</button></div>';
    return h;
  }

  function stepSpeak(s) {
    var h = '<div class="q-kicker">كلام · ' + s.band + '</div>';
    if (s.type === 'speak-read') {
      h += '<div class="q-text" style="font-size:18px">اقرا الجملة دي بصوت عالي</div>';
      h += '<div class="card"><div class="ex-en" style="font-size:18px">' + esc(s.target) + '</div></div>';
      h += '<div class="audio-bar" style="margin:12px 0"><button class="btn btn-soft btn-sm" data-act="say" data-text="' + esc(s.target) + '">🔊 اسمعها الأول</button>' +
        '<button class="btn btn-ghost btn-sm" data-act="say" data-rate="0.7" data-text="' + esc(s.target) + '">🐢 بطيء</button></div>';
    } else {
      h += '<div class="q-text ltrq" style="font-size:18px">' + esc(s.prompt) + '</div>';
      if (s.ar) h += '<div class="muted" style="margin-bottom:10px">' + esc(s.ar) + '</div>';
    }
    h += '<button class="mic' + (window.__MICON ? ' rec' : '') + '" data-act="diag-mic"><span class="dot"></span>' + (window.__MICON ? 'بيسمع… اتكلم' : 'اضغط واتكلم') + '</button>';
    h += '<div class="small" style="margin-top:10px">التطبيق بيسمع الكلام ويقارنه بالجملة. لو الميك مش شغال، سجّل وسيب التسجيل في الخلفية — التقييم هيكمّل بالكتابة.</div>';
    if (window.__HEARD) {
      h += '<div class="card" style="margin-top:12px"><div class="kicker">اللي سمعته</div><div class="en" style="font-size:15px">' + esc(window.__HEARD) + '</div></div>';
      h += '<div style="margin-top:14px"><button class="btn btn-primary btn-block" data-act="diag-next">كمّل</button></div>';
    } else {
      h += '<div style="margin-top:14px"><button class="btn btn-ghost btn-block btn-sm" data-act="diag-skip">تخطي</button></div>';
    }
    return h;
  }

  function skillName(s) {
    var m = { grammar: 'قواعد', vocabulary: 'كلمات', reading: 'قراءة', listening: 'سمع', writing: 'كتابة', speaking: 'كلام' };
    return m[s] || s;
  }

  /* ---------- actions ---------- */
  function answerDiag(i) {
    var s = D.steps[D.i];
    var ok = i === s.a;
    D.ans.push({ step: s, ok: ok, pick: i, at: Date.now() });
    if (!ok) (s.codes || []).forEach(function (c) { A.hitError(c, typeof s.opts[i] === 'string' ? s.opts[i] : s.opts[i].t, 'التشخيص'); });
    else (s.codes || []).forEach(function (c) { A.okError(c); });
    A.haptic(ok ? 'ok' : 'no');
    D.i++;
    A.render();
  }
  function skipDiag() {
    var s = D.steps[D.i];
    D.ans.push({ step: s, ok: false, pick: -1, skipped: true, at: Date.now() });
    (s.codes || []).forEach(function (c) { A.hitError(c, 'تخطي', 'التشخيص'); });
    D.i++; A.render();
  }
  function writeDone() {
    var s = D.steps[D.i];
    var ta = document.getElementById('diag-write');
    var text = ta ? ta.value.trim() : '';
    var wc = A.words(text).length;
    var found = [];
    (s.checks || []).forEach(function (ch) {
      if (ch.re && new RegExp(ch.re, 'i').test(text)) found.push(ch);
    });
    found.forEach(function (ch) { A.hitError(ch.code, ch.msg, 'كتابتك'); });
    var ok = wc >= s.min * 0.6 && found.length === 0;
    D.ans.push({ step: s, ok: ok, text: text, wc: wc, found: found.map(function (f) { return f.code; }), at: Date.now() });
    D.i++; A.render();
  }
  function micDiag() {
    var s = D.steps[D.i];
    if (window.__MICON) { window.__MICON = false; A.stopRec(); A.render(); return; }
    window.__MICON = true; window.__HEARD = '';
    A.startRec(function () {});
    A.listen(function (alts) {
      window.__MICON = false;
      window.__HEARD = alts[0] || '';
      if (s.type === 'speak-read') {
        var sim = A.similar(window.__HEARD, s.target);
        var ok = sim >= 0.72;
        D.ans.push({ step: s, ok: ok, heard: window.__HEARD, sim: sim, at: Date.now() });
        if (!ok) (s.codes || []).forEach(function (c) { A.hitError(c, window.__HEARD, 'نطقك'); });
      } else {
        var w = A.words(window.__HEARD).length;
        var ok2 = w >= 8;
        D.ans.push({ step: s, ok: ok2, heard: window.__HEARD, wc: w, at: Date.now() });
        if (!ok2) (s.codes || []).forEach(function (c) { A.hitError(c, window.__HEARD || 'كلام قليل', 'كلامك'); });
      }
      A.render();
    }, function () { window.__MICON = false; A.render(); });
    A.render();
  }
  function nextDiag() {
    var s = D.steps[D.i];
    if (s.type === 'speak-answer' && window.__HEARD && !D.ans.some(function (a) { return a.step === s; })) {
      var w = A.words(window.__HEARD).length;
      D.ans.push({ step: s, ok: w >= 8, heard: window.__HEARD, wc: w, at: Date.now() });
    }
    window.__HEARD = '';
    D.i++; A.render();
  }

  /* ---------- result ---------- */
  function scoreDiag() {
    var bands = ['A2', 'B1', 'B2', 'C1', 'C2'];
    var per = {};
    D.ans.forEach(function (a) {
      var sk = a.step.skill, b = a.step.band;
      per[sk] = per[sk] || {};
      per[sk][b] = per[sk][b] || { c: 0, t: 0 };
      per[sk][b].t++; if (a.ok) per[sk][b].c++;
    });
    var levels = {};
    Object.keys(per).forEach(function (sk) {
      var lvl = 'A2';
      bands.forEach(function (b) {
        var x = per[sk][b];
        if (x && x.t >= 1 && x.c / x.t >= 0.7) lvl = b;
      });
      levels[sk] = lvl;
    });
    var order = ['B1', 'B2', 'C1', 'C2'];
    var overall = 'B1';
    order.forEach(function (b) {
      var n = 0, c = 0;
      Object.keys(levels).forEach(function (sk) { if (levels[sk] === b || order.indexOf(levels[sk]) > order.indexOf(b)) c++; n++; });
      if (n && c / n >= 0.5) overall = b;
    });
    return { levels: levels, overall: overall, per: per };
  }

  function diagResult() {
    if (!D && P.diag) return showSaved();
    if (!D) return diagIntro();
    var r = scoreDiag();
    var evidence = {};
    D.ans.forEach(function (a) {
      (a.step.codes || []).forEach(function (c) {
        if (!a.ok) { evidence[c] = evidence[c] || []; if (evidence[c].length < 3) evidence[c].push(a.heard || (a.pick >= 0 && typeof a.step.opts[a.pick] === 'string' ? a.step.opts[a.pick] : (a.step.opts[a.pick] && a.step.opts[a.pick].t) || '')); }
      });
    });
    P.diag = { at: Date.now(), levels: r.levels, overall: r.overall, per: r.per, evidence: evidence };
    A.save();
    return showSaved();
  }

  function showSaved() {
    var d = P.diag;
    var h = A.topbar({ sub: 'النتيجة' });
    h += A.backRow('البيت');
    h += '<h1 class="large" style="font-size:28px">مستواك</h1>';
    h += '<div class="page-sub">النتيجة دي مبنية على إجاباتك، مش على تخمين.</div>';
    h += '<div class="card center"><div class="kicker">المستوى العام</div>' +
      '<div style="font-family:var(--font-en);font-size:44px;font-weight:700;letter-spacing:-2px">' + esc(d.overall) + '</div>' +
      '<div class="muted">' + window.__UI.ago(d.at) + '</div></div>';
    h += '<div class="section-title">بالمهارة</div><div class="card">';
    window.SKILLS.forEach(function (sk) {
      var lv = (d.levels || {})[sk.id] || '—';
      var pct = ({ A2: 25, B1: 45, B2: 62, C1: 80, C2: 95 })[lv] || 10;
      h += '<div class="skill-row"><span class="skill-name">' + esc(sk.ar) + '</span>' +
        '<span class="skill-bar"><span class="bar"><i style="width:' + pct + '%"></i></span></span>' +
        '<span class="skill-lv">' + esc(lv) + '</span></div>';
    });
    h += '</div>';
    var codes = A.openErrors();
    h += '<div class="section-title">أخطاؤك بالاسم (' + N(codes.length) + ')</div><div class="group">';
    if (!codes.length) h += '<div class="row"><span class="row-main"><span class="row-title">مفيش أخطاء واضحة</span><span class="row-sub">جرّب تمارين وهتظهر</span></span></div>';
    codes.slice(0, 12).forEach(function (c) {
      h += '<button class="err" data-act="error" data-code="' + c + '"><span class="err-dot"></span>' +
        '<span class="err-main"><span class="err-title">' + esc(ERRORS[c].ar) + '</span>' +
        '<span class="err-meta">' + esc(ERRORS[c].fix) + '</span></span></button>';
    });
    h += '</div>';
    h += '<div style="display:flex;gap:10px;margin-top:18px">' +
      '<button class="btn btn-primary btn-block" data-act="plan">خطتي</button>' +
      '<button class="btn btn-ghost btn-block" data-act="diag-intro">أعد التشخيص</button></div>';
    h += '<div class="small center" style="margin-top:14px">التشخيص بيتكرر كل شهر، وهتشوف اللي اتحرك.</div>';
    D = null;
    return A.shell(h);
  }

  function handle(act, el) {
    if (act === 'diag-intro') { D = null; A.go({ name: 'diag-intro' }); return true; }
    if (act === 'diag-start') { D = build(); window.__HEARD = ''; A.go({ name: 'diag' }); return true; }
    if (act === 'diag-answer') { answerDiag(parseInt(el.getAttribute('data-i'), 10)); return true; }
    if (act === 'diag-skip') { skipDiag(); return true; }
    if (act === 'diag-write-done') { writeDone(); return true; }
    if (act === 'diag-mic') { micDiag(); return true; }
    if (act === 'diag-next') { nextDiag(); return true; }
    if (act === 'diag-result') { A.go({ name: 'diag-result' }); return true; }
    if (act === 'diag-play') {
      var s = D && D.steps[D.i];
      if (s && s.audio) A.speakLines(s.audio, { rate: parseFloat(el.getAttribute('data-rate') || '1') });
      return true;
    }
    return false;
  }

  window.__X = window.__X || {};
  window.__X.diagIntro = diagIntro;
  window.__X.diag = diag;
  window.__X.diagResult = diagResult;
  window.__X.handle = handle;
})();
