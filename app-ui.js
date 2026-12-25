/* ============================================================
   English from B1 — screens: home, level, lesson, quiz
   ============================================================ */
(function () {
  'use strict';
  var A = window.__APP, P = A.P, ERRORS = window.ERRORS, COURSE = window.COURSE;
  var esc = A.esc, N = A.N, en = A.en, haptic = A.haptic;
  function V() { return A.getView(); }

  /* ---------------- home ---------------- */
  function renderHome() {
    var streak = (P.streak.days || []).length;
    var h = A.topbar({ sub: 'B1 → C2 · أمريكي' });
    h += '<h1 class="large">إنجليزي، بجد.</h1>';
    h += '<div class="page-sub">تتكلم من أول دقيقة. غلطك بيتسمى، وبيتقفل واحد واحد.</div>';

    h += '<div class="stat-grid">' +
      stat(N(streak), 'يوم متتابع') +
      stat(N(A.overallPct()) + '٪', 'الكورس') +
      stat(N(A.allTracked().length), 'غلطة متتبَّعة') + '</div>';

    if (!P.diag) {
      h += '<div class="hero" style="margin-top:12px">' +
        '<div class="hero-kicker">الخطوة الأولى</div>' +
        '<h2>اختبار المستوى</h2>' +
        '<p>٢٥–٣٥ دقيقة. سمع، قراءة، كتابة، كلام، قواعد وكلمات. النتيجة: مستواك في كل مهارة لوحده، وقايمة بأخطائك بالاسم — ودي اللي الكورس هيبني عليها.</p>' +
        '<button class="btn btn-primary btn-block" data-act="diag-intro">ابدأ التشخيص</button></div>';
    } else {
      var plan = A.planList();
      var top = plan[0];
      h += '<div class="hero" style="margin-top:12px">' +
        '<div class="hero-kicker">خطتك</div>' +
        '<h2>' + (top ? esc(top.err.ar) : 'مفيش غلطة مفتوحة') + '</h2>' +
        '<p>' + (top ? esc(top.err.fix) : 'التشخيص لسه مأكدش حاجة. كمّل درس وهتلاقي أخطاءك بتظهر هنا.') + '</p>' +
        '<button class="btn btn-primary btn-block" data-act="plan">شوف الخطة</button></div>';
    }

    var lv = A.currentLevel();
    var nx = A.nextLesson(lv);
    if (nx) {
      h += '<div class="section-title">الدرس الجاي</div>';
      h += '<div class="group"><button class="row" data-act="lesson" data-level="' + lv.id + '" data-id="' + nx.id + '">' +
        '<span class="badge is-next">' + esc(nx.id.split('.')[1]) + '</span>' +
        '<span class="row-main"><span class="row-title">' + esc(nx.title) + '</span>' +
        '<span class="row-sub">' + lv.id + ' · ' + esc(nx.en || '') + '</span></span>' +
        '<span class="row-side">›</span></button></div>';
    }

    h += '<div class="section-title">عايز تعمل إيه دلوقتي؟</div>';
    h += '<div class="quick-grid">' +
      quick('diag-intro', '🧭', 'التشخيص', P.diag ? 'آخر مرة: ' + ago(P.diag.at) : 'اعرف مستواك') +
      quick('shadow', '🎙️', 'النطق والظل', 'قول ورا المتحدث') +
      quick('listen', '🎧', 'الاستماع', 'سرعة طبيعية وأسرع') +
      quick('errors', '🔍', 'أخطائي', N(A.openErrors().length) + ' مفتوحة') +
      quick('review', '🔁', 'المراجعة', 'اللي نسيتَه') +
      quick('progress', '📈', 'تقدمي', 'بالمهارة') +
      '</div>';

    h += '<div class="section-title">كل يوم</div>';
    h += '<div class="card"><div class="row-title">تلاتة صغيرة كل يوم</div>' +
      '<div class="muted" style="margin-top:6px">سمع قطعة، اقرا سطرين، وقول حاجة عن يومك بالإنجليزي. عشر دقايق وخلاص.</div>' +
      '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">' +
      '<button class="btn btn-soft btn-sm" data-act="listen">🎧 اسمع</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="shadow">🎙️ اتكلم</button>' +
      '<button class="btn btn-ghost btn-sm" data-act="review">🔁 راجع</button></div></div>';

    h += '<div class="section-title">المستويات</div><div class="group">';
    COURSE.forEach(function (lv2) {
      var pct = A.levelPct(lv2);
      h += '<button class="row" data-act="level" data-level="' + lv2.id + '">' +
        '<span class="badge' + (pct >= 100 ? ' is-done' : pct > 0 ? ' is-next' : '') + '">' + lv2.id + '</span>' +
        '<span class="row-main"><span class="row-title">' + esc(lv2.title) + '</span>' +
        '<span class="row-sub">' + esc(lv2.blurb) + '</span></span>' +
        '<span class="row-side">' + (pct ? N(pct) + '٪' : '') + '</span></button>';
    });
    h += '</div>';
    return A.shell(h);
  }
  function stat(b, s) { return '<div class="stat"><b>' + b + '</b><span>' + esc(s) + '</span></div>'; }
  function quick(view, ic, t, s) {
    return '<button class="quick" data-act="go" data-view="' + view + '"><span class="q-ic">' + ic + '</span>' +
      '<span><span class="q-t">' + esc(t) + '</span><span class="q-s">' + esc(s) + '</span></span></button>';
  }
  function ago(ts) {
    if (!ts) return 'لسه';
    var d = Math.floor((Date.now() - ts) / A.DAY);
    if (d <= 0) return 'النهاردة';
    if (d === 1) return 'امبارح';
    return N(d) + ' يوم';
  }

  /* ---------------- level ---------------- */
  function renderLevel(id) {
    var lv = A.levelById(id);
    if (!lv) return renderHome();
    var h = A.topbar({ sub: lv.id });
    h += A.backRow('المستويات');
    h += '<h1 class="large">' + lv.id + ' · ' + esc(lv.title) + '</h1>';
    h += '<div class="page-sub">' + esc(lv.blurb) + '</div>';
    var pct = A.levelPct(lv);
    h += '<div class="card"><div style="display:flex;align-items:center;gap:14px">' +
      '<div class="ring" style="--p:' + pct + '"><span>' + N(pct) + '٪</span></div>' +
      '<div style="flex:1"><div class="row-title">' + N(A.doneCount(lv)) + ' من ' + N((lv.lessons || []).length) + ' دروس</div>' +
      '<div class="muted">' + (pct >= 100 ? 'خلصت المستوى — جرّب امتحانه' : 'كمّل بالترتيب') + '</div></div></div></div>';

    if (window.CANDO && window.CANDO[lv.id]) {
      h += '<div class="section-title">لما تخلص المستوى ده هتقدر</div><div class="card">';
      window.CANDO[lv.id].forEach(function (c) {
        h += '<div class="ex"><span class="spk" style="background:var(--green-soft);color:var(--green)">✓</span>' +
          '<div class="ex-main"><div class="ex-ar" style="font-size:15px;color:var(--label)">' + esc(c) + '</div></div></div>';
      });
      h += '</div>';
    }

    h += '<div class="section-title">الدروس</div><div class="group">';
    var next = A.nextLesson(lv);
    (lv.lessons || []).forEach(function (l) {
      var done = !!P.done[l.id];
      var isNext = next && next.id === l.id;
      h += '<button class="row" data-act="lesson" data-level="' + lv.id + '" data-id="' + l.id + '">' +
        '<span class="badge' + (done ? ' is-done' : isNext ? ' is-next' : '') + '">' + (done ? '✓' : esc(l.id.split('.')[1])) + '</span>' +
        '<span class="row-main"><span class="row-title">' + esc(l.title) + '</span>' +
        '<span class="row-sub">' + esc(l.en || '') + '</span></span>' +
        '<span class="row-side">›</span></button>';
    });
    h += '</div>';
    return A.shell(h);
  }

  /* ---------------- lesson ---------------- */
  function renderLesson() {
    var lv = A.levelById(V().level), l = A.lessonById(lv, V().id);
    if (!l) return renderLevel(V().level);
    var h = A.topbar({ sub: lv.id + ' · ' + l.id });
    h += A.backRow(lv.id);
    h += '<h1 class="large" style="font-size:28px">' + esc(l.title) + '</h1>';
    if (l.en) h += '<div class="page-sub"><span class="en" style="font-size:16px;color:var(--label-2)">' + esc(l.en) + '</span></div>';
    var enRule = (window.RULE_EN || {})[l.id];
    var arabicForced = window.__LANG_AR === l.id;
    var showEn = !!(enRule && (lv.id === 'C1' || lv.id === 'C2') && !arabicForced);
    if (showEn && enRule.goal) {
      h += '<div class="lesson-goal ltrq">🎯 ' + esc(enRule.goal) + '</div>';
    } else {
      h += '<div class="lesson-goal">🎯 ' + esc(l.goal) + '</div>';
    }
    if (lv.id === 'C1' && enRule) {
      h += '<button class="pill accent" data-act="lang-toggle" data-id="' + l.id + '" style="margin-bottom:10px">' +
        (arabicForced ? 'English' : 'بالعربي') + '</button>';
    }
    if ((l.codes || []).length) {
      h += '<div class="goal-row">';
      (l.codes || []).forEach(function (c) { if (ERRORS[c]) h += '<span class="pill">' + esc(ERRORS[c].ar) + '</span>'; });
      h += '</div>';
    }

    if (l.scene && l.scene.length) {
      h += '<div class="section-title">' + esc((l.rule && l.rule.kicker) || 'المشهد') + '</div>';
      h += '<div class="card"><div class="scene">';
      l.scene.forEach(function (b, i) {
        var right = b.who === 'B';
        h += '<div class="bubble' + (right ? ' right' : '') + '">' +
          '<div class="bubble-name">' + esc(b.name) + '</div>' +
          '<div class="bubble-en">' + esc(b.en) + '</div>' +
          (b.ar ? '<div class="bubble-ar">' + esc(b.ar) + '</div>' : '') +
          '<button class="bubble-tap" data-act="say" data-i="' + i + '" data-text="' + esc(b.en) + '">🔊</button></div>';
      });
      h += '</div>' +
        '<div style="display:flex;gap:8px;margin-top:14px;align-items:center">' +
        '<button class="btn btn-soft btn-sm" data-act="play-scene">▶︎ اسمع المشهد كله</button>' +
        '<div class="speed" data-act="none"><button data-act="rate" data-rate="0.7">بطيء</button><button class="on" data-act="rate" data-rate="1">عادي</button><button data-act="rate" data-rate="1.25">أسرع</button></div>' +
        '</div></div>';
    }

    if (l.rule) {
      var rTitle = showEn ? enRule.title : l.rule.title;
      var rExplain = showEn ? enRule.explain : l.rule.explain;
      var rTrap = showEn ? enRule.trap : l.rule.trap;
      var nQ = showEn ? enRule.notice.q : (l.rule.notice && l.rule.notice.q);
      var nA = showEn ? enRule.notice.a : (l.rule.notice && l.rule.notice.a);
      h += '<div class="section-title">' + (showEn ? 'The rule' : 'القاعدة') + '</div>';
      h += '<div class="card rule-card' + (showEn ? ' ltrq' : '') + '"><h3>' + esc(rTitle) + '</h3>' +
        (!showEn && l.rule.hook ? '<p style="margin-bottom:8px">' + l.rule.hook + '</p>' : '') +
        '<p>' + rExplain + '</p></div>';
      if (nQ) {
        h += '<div class="notice' + (showEn ? ' ltrq' : '') + '" id="notice"><div class="kicker">' + (showEn ? 'Notice' : 'لاحظ') + '</div>' +
          '<div class="notice-q">' + nQ + '</div>' +
          '<div class="notice-a">' + nA + '</div>' +
          '<button class="notice-btn" data-act="notice">' + (showEn ? 'Show the answer ↓' : 'شوف الإجابة ↓') + '</button></div>';
      }
      if (rTrap) {
        h += '<div class="trap' + (showEn ? ' ltrq' : '') + '"><div class="kicker">' + (showEn ? '⚠️ The trap' : '⚠️ الفخ') + '</div>' + rTrap + '</div>';
      }
    }

    if (l.examples && l.examples.length) {
      h += '<div class="section-title">أمثلة</div><div class="card">';
      l.examples.forEach(function (e, i) {
        h += '<div class="ex"><div class="ex-main"><div class="ex-en">' + esc(e.en) + '</div>' +
          (e.ar ? '<div class="ex-ar">' + esc(e.ar) + '</div>' : '') + '</div>' +
          '<button class="spk" data-act="say" data-text="' + esc(e.en) + '">🔊</button></div>';
      });
      h += '</div>';
    }

    if (l.phrases && l.phrases.length) {
      h += '<div class="section-title">جمل تنفعك</div><div class="card">';
      l.phrases.forEach(function (p) {
        h += '<div class="ex"><div class="ex-main"><div class="ex-en">' + esc(p.en) + '</div>' +
          (p.ar ? '<div class="ex-ar">' + esc(p.ar) + '</div>' : '') + '</div>' +
          '<button class="spk" data-act="say" data-text="' + esc(p.en) + '">🔊</button></div>';
      });
      h += '</div>';
    }

    if (l.vocab && l.vocab.length) {
      h += '<div class="section-title">كلمات الدرس</div><div class="card">';
      l.vocab.forEach(function (v) {
        h += '<div class="vocab"><span><span class="vocab-en">' + esc(v.en) + '</span>' +
          (v.ipa ? '<span class="vocab-ipa">' + esc(v.ipa) + '</span>' : '') + '</span>' +
          '<span class="vocab-ar">' + esc(v.ar) + '</span></div>';
      });
      h += '</div>';
    }

    if (l.shadow && l.shadow.length) {
      h += '<div class="section-title">ظلّلني</div>';
      h += '<div class="card"><div class="muted" style="margin-bottom:10px">اسمع، قول وراها، وسجّل نفسك. مفيش حكم على النطق قبل ما تسمع الفرق.</div>';
      l.shadow.forEach(function (s, i) {
        h += '<div class="ex"><div class="ex-main"><div class="ex-en">' + esc(s.en) + '</div>' +
          (s.ar ? '<div class="ex-ar">' + esc(s.ar) + '</div>' : '') + '</div>' +
          '<button class="spk" data-act="say" data-text="' + esc(s.en) + '">🔊</button></div>';
      });
      h += '<button class="btn btn-soft btn-block" style="margin-top:12px" data-act="shadow">افتح استوديو النطق</button></div>';
    }

    h += '<div style="margin-top:20px"><button class="btn btn-primary btn-block" data-act="start-quiz" data-level="' + lv.id + '" data-id="' + l.id + '">ابدأ التمارين (' + N((l.exercises || []).length) + ')</button></div>';
    return A.shell(h);
  }

  /* ---------------- quiz ---------------- */
  function renderQuiz() {
    var s = window.__SESS;
    if (!s) return renderHome();
    var q = s.items[s.i];
    if (!q) return finishQuiz();
    var h = A.topbar({ sub: s.title });
    h += A.backRow('الدرس');
    h += '<div class="bar" style="margin:8px 0 18px"><i style="width:' + Math.round(s.i / s.items.length * 100) + '%"></i></div>';
    h += '<div class="q-kicker">سؤال ' + N(s.i + 1) + ' من ' + N(s.items.length) + '</div>';
    h += '<div class="q-text ltrq">' + esc(q.q) + '</div>';
    h += '<div class="opts">';
    q.opts.forEach(function (o, i) {
      var cls = 'opt';
      if (s.answered) {
        if (i === q.a) cls += ' ok';
        else if (i === s.pick) cls += ' no';
        else cls += ' dim';
      }
      var txt = typeof o === 'string' ? o : o.t;
      var isEn = q.de !== false;
      h += '<button class="' + cls + '" data-act="answer" data-i="' + i + '"' + (s.answered ? ' disabled' : '') + '>' +
        '<span class="mark">' + (s.answered && i === q.a ? '✓' : s.answered && i === s.pick ? '✕' : '') + '</span>' +
        '<span class="t' + (isEn ? ' en' : '') + '">' + esc(txt) + '</span></button>';
    });
    h += '</div>';
    if (s.answered) {
      var ok = s.pick === q.a;
      var right = typeof q.opts[q.a] === 'string' ? q.opts[q.a] : q.opts[q.a].t;
      var why = typeof q.opts[q.a] === 'string' ? (q.why || '') : (q.opts[q.a].why || q.why || '');
      var wrongWhy = (!ok && q.opts[s.pick] && typeof q.opts[s.pick] === 'object') ? q.opts[s.pick].why : '';
      h += '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' +
        '<h4>' + (ok ? 'صح' : 'غلط') + '</h4>' +
        (ok ? '' : '<div>الإجابة الصح: <span class="fix">' + esc(right) + '</span></div>') +
        (wrongWhy ? '<div class="why">' + wrongWhy + '</div>' : '') +
        (why ? '<div class="why">' + why + '</div>' : '') +
        '</div>';
      h += '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="next-q">' + (s.i + 1 >= s.items.length ? 'خلص' : 'التالي') + '</button>';
    }
    return A.shell(h);
  }

  function startQuiz(levelId, lessonId) {
    var lv = A.levelById(levelId), l = A.lessonById(lv, lessonId);
    if (!l) return;
    window.__SESS = { kind: 'quiz', level: levelId, lesson: lessonId, title: l.id, items: (l.exercises || []), i: 0, c: 0, answered: false, pick: -1, codes: l.codes || [] };
    A.go({ name: 'quiz', level: levelId, id: lessonId });
  }

  function answer(i) {
    var s = window.__SESS;
    if (!s || s.answered) return;
    var q = s.items[s.i];
    s.pick = i; s.answered = true;
    var ok = i === q.a;
    if (ok) { s.c++; haptic('ok'); } else { haptic('no'); }
    (q.codes || s.codes || []).forEach(function (c) {
      if (ok) A.okError(c); else A.hitError(c, typeof q.opts[i] === 'string' ? q.opts[i] : q.opts[i].t, s.title);
    });
    A.skillAdd(s.level, q.skill || 'grammar', ok);
    A.render();
  }

  function nextQ() {
    var s = window.__SESS;
    s.i++; s.answered = false; s.pick = -1;
    if (s.i >= s.items.length) return finishQuiz();
    A.render();
  }

  function finishQuiz() {
    var s = window.__SESS;
    var pct = s.items.length ? Math.round(s.c / s.items.length * 100) : 0;
    var pass = pct >= 70;
    if (pass) { P.done[s.lesson] = true; P.scores[s.lesson] = { c: s.c, t: s.items.length }; P.stats.lessons = (P.stats.lessons || 0) + 1; A.save(); }
    A.haptic(pass ? 'done' : 'no');
    var h = A.topbar({ sub: s.title });
    h += A.backRow('الدرس');
    h += '<div class="card center" style="padding:28px 20px;margin-top:8px">' +
      '<div class="ring" style="--p:' + pct + ';margin:0 auto 14px"><span>' + N(pct) + '٪</span></div>' +
      '<h2 style="font-size:22px">' + (pass ? 'عدّيت الدرس' : 'محتاج جولة كمان') + '</h2>' +
      '<div class="muted" style="margin-top:6px">' + N(s.c) + ' من ' + N(s.items.length) + ' صح</div>' +
      '</div>';
    var codes = {};
    s.items.forEach(function (q) { (q.codes || []).forEach(function (c) { codes[c] = 1; }); });
    var opened = Object.keys(codes).filter(function (c) { return A.errStatus(c) === 'open' || A.errStatus(c) === 'closing'; });
    if (opened.length) {
      h += '<div class="section-title">أخطاء اتسجلت عليك</div><div class="group">';
      opened.forEach(function (c) {
        h += '<button class="err" data-act="error" data-code="' + c + '"><span class="err-dot"></span>' +
          '<span class="err-main"><span class="err-title">' + esc(ERRORS[c].ar) + '</span>' +
          '<span class="err-meta">' + esc(ERRORS[c].fix) + '</span></span></button>';
      });
      h += '</div>';
    }
    h += '<div style="display:flex;gap:10px;margin-top:20px">' +
      '<button class="btn btn-ghost btn-block" data-act="start-quiz" data-level="' + s.level + '" data-id="' + s.lesson + '">أعد الدرس</button>' +
      '<button class="btn btn-primary btn-block" data-act="back-level" data-level="' + s.level + '">خلصت</button></div>';
    window.__SESS = null;
    document.getElementById('app').innerHTML = A.shell(h);
  }

  window.__UI = {
    home: renderHome, level: renderLevel, lesson: renderLesson, quiz: renderQuiz,
    startQuiz: startQuiz, answer: answer, nextQ: nextQ, finishQuiz: finishQuiz, ago: ago
  };
})();
