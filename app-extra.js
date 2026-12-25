/* ============================================================
   English from B1 — errors, plan, review, progress
   ============================================================ */
(function () {
  'use strict';
  var A = window.__APP, P = A.P, esc = A.esc, N = A.N, ERRORS = window.ERRORS;

  function statusWord(st) {
    return st === 'closed' ? 'اتقفلت' : st === 'closing' ? 'بتتقفل' : st === 'open' ? 'مفتوحة' : 'جديدة';
  }
  function statusPill(st) {
    var cls = st === 'closed' ? 'green' : st === 'closing' ? 'gold' : 'red';
    return '<span class="pill ' + cls + '">' + statusWord(st) + '</span>';
  }

  /* ---------------- errors list ---------------- */
  function errors() {
    var tracked = A.allTracked();
    var open = tracked.filter(function (c) { return A.errStatus(c) !== 'closed'; });
    var closed = tracked.filter(function (c) { return A.errStatus(c) === 'closed'; });
    var h = A.topbar({ sub: 'أخطائي' });
    h += '<h1 class="large">أخطائي</h1>';
    h += '<div class="page-sub">دي مش قايمة عيوب — دي خريطة شغلك. كل واحدة بتتقفل لما تطلع صح ٣ مرات متفرقة.</div>';
    if (!tracked.length) {
      h += '<div class="card center" style="padding:30px 20px"><div style="font-size:32px">🧭</div>' +
        '<div class="row-title" style="margin-top:8px">لسه مفيش بيانات</div>' +
        '<div class="muted" style="margin-top:6px">اعمل التشخيص الأول، وهتلاقي أخطاءك بالاسم هنا.</div>' +
        '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="diag-intro">ابدأ التشخيص</button></div>';
      return A.shell(h);
    }
    h += '<div class="section-title">مفتوحة (' + N(open.length) + ')</div><div class="group">';
    open.sort(function (a, b) { return (P.errors[b].hits - P.errors[a].hits); });
    open.forEach(function (c) {
      var e = P.errors[c], st = A.errStatus(c);
      h += '<button class="err" data-act="error" data-code="' + c + '"><span class="err-dot ' + (st === 'closing' ? 'closing' : '') + '"></span>' +
        '<span class="err-main"><span class="err-title">' + esc(ERRORS[c].ar) + '</span>' +
        '<span class="err-meta">' + N(e.hits) + ' مرة · ' + N(e.ok) + ' صح · ' + statusWord(st) + '</span></span>' +
        '<span class="row-side">›</span></button>';
    });
    h += '</div>';
    if (closed.length) {
      h += '<div class="section-title">اتقفلت (' + N(closed.length) + ')</div><div class="group">';
      closed.forEach(function (c) {
        h += '<button class="err" data-act="error" data-code="' + c + '"><span class="err-dot closed"></span>' +
          '<span class="err-main"><span class="err-title">' + esc(ERRORS[c].ar) + '</span>' +
          '<span class="err-meta">' + N(P.errors[c].ok) + ' صح ورا بعض</span></span><span class="row-side">›</span></button>';
      });
      h += '</div>';
    }
    return A.shell(h);
  }

  function errorDetail(code) {
    var e = P.errors[code] || { hits: 0, ok: 0, ev: [] };
    var st = A.errStatus(code), err = ERRORS[code];
    if (!err) return errors();
    var h = A.topbar({ sub: 'غلطة' });
    h += A.backRow('أخطائي');
    h += '<h1 class="large" style="font-size:26px">' + esc(err.ar) + '</h1>';
    h += '<div style="display:flex;gap:8px;margin-bottom:14px">' + statusPill(st) + '<span class="pill">' + N(e.hits) + ' مرة</span><span class="pill green">' + N(e.ok) + ' صح</span></div>';
    h += '<div class="card rule-card"><div class="kicker">ليه بتحصل</div><p>' + esc(err.why) + '</p></div>';
    h += '<div class="card rule-card"><div class="kicker">الصح</div><p>' + esc(err.fix) + '</p></div>';
    h += '<div class="trap"><div class="kicker">دريب</div>' + esc(err.drill) + '</div>';
    if (e.ev && e.ev.length) {
      h += '<div class="section-title">الدليل من إجاباتك</div><div class="card">';
      e.ev.slice(0, 4).forEach(function (x) {
        h += '<div class="evidence"><div class="en" style="color:var(--red);font-weight:600">' + esc(x.t) + '</div>' +
          '<div class="small" style="margin-top:4px">' + esc(x.w) + ' · ' + window.__UI.ago(x.at) + '</div></div>';
      });
      h += '</div>';
    }
    var ls = A.lessonsForCode(code);
    if (ls.length) {
      h += '<div class="section-title">دروس بتعالجها</div><div class="group">';
      ls.slice(0, 4).forEach(function (l) {
        var lvId = l.id.split('.')[0];
        h += '<button class="row" data-act="lesson" data-level="' + lvId + '" data-id="' + l.id + '">' +
          '<span class="badge">' + esc(l.id.split('.')[1]) + '</span>' +
          '<span class="row-main"><span class="row-title">' + esc(l.title) + '</span>' +
          '<span class="row-sub">' + esc(l.en || '') + '</span></span><span class="row-side">›</span></button>';
      });
      h += '</div>';
    }
    if (err.cat === 'pron') {
      h += '<div style="margin-top:18px"><button class="btn btn-primary btn-block" data-act="shadow-code" data-code="' + code + '">درّب الصوت ده</button></div>';
    }
    return A.shell(h);
  }

  /* ---------------- plan ---------------- */
  function plan() {
    var list = A.planList();
    var h = A.topbar({ sub: 'خطتي' });
    h += '<h1 class="large">خطتي</h1>';
    if (!P.diag) {
      h += '<div class="page-sub">الخطة بتتبني بعد التشخيص — الأول لازم نعرف إيه اللي محتاج شغل.</div>';
      h += '<button class="btn btn-primary btn-block" data-act="diag-intro">ابدأ التشخيص</button>';
      return A.shell(h);
    }
    h += '<div class="page-sub">مرتبة باللي بيتكرر أكتر. كل واحدة وراها درس وتمارين.</div>';
    if (!list.length) {
      h += '<div class="card center" style="padding:26px"><div class="row-title">مفيش أخطاء مفتوحة</div>' +
        '<div class="muted" style="margin-top:6px">كمّل في المستويات، وأي غلطة جديدة هتظهر هنا لوحدها.</div></div>';
    }
    list.forEach(function (item, i) {
      h += '<div class="card"><div style="display:flex;gap:10px;align-items:flex-start">' +
        '<span class="badge is-next">' + N(i + 1) + '</span>' +
        '<div style="flex:1"><div class="row-title">' + esc(item.err.ar) + '</div>' +
        '<div class="muted" style="margin-top:4px">' + esc(item.err.fix) + '</div></div>' + statusPill(item.status) + '</div>';
      if (item.lesson) {
        h += '<button class="btn btn-soft btn-block btn-sm" style="margin-top:12px" data-act="lesson" data-level="' + item.lesson.id.split('.')[0] + '" data-id="' + item.lesson.id + '">افتح الدرس: ' + esc(item.lesson.title) + '</button>';
      } else if (item.err.cat === 'pron') {
        h += '<button class="btn btn-soft btn-block btn-sm" style="margin-top:12px" data-act="shadow-code" data-code="' + item.code + '">درّب الصوت</button>';
      }
      h += '</div>';
    });
    h += '<div class="section-title">الخطة الكبيرة</div><div class="card">' +
      '<div class="muted" style="line-height:1.9">' +
      '١. اقفل الأخطاء اللي فوق — درس + تمارين + مراجعة.<br>' +
      '٢. كمّل دروس المستوى اللي انت فيه بالترتيب.<br>' +
      '٣. كل يوم: سمع + كلام + مراجعة.<br>' +
      '٤. بعد شهر: تشخيص جديد، ونقارن.</div></div>';
    return A.shell(h);
  }

  /* ---------------- review (SRS) ---------------- */
  function dueItems() {
    var now = Date.now(), out = [];
    A.allLessons().forEach(function (l) {
      (l.exercises || []).forEach(function (q, i) {
        var key = l.id + '#' + i;
        var s = P.srs[key];
        if (s && s.due <= now) out.push({ key: key, q: q, lesson: l, s: s });
      });
    });
    return out;
  }
  function scheduleReview(lessonId, qi, ok) {
    var key = lessonId + '#' + qi;
    var s = P.srs[key] || { box: 0, due: 0 };
    s.box = ok ? Math.min(5, (s.box || 0) + 1) : 1;
    var days = [0, 1, 2, 4, 8, 16][s.box] || 1;
    s.due = Date.now() + days * A.DAY;
    s.last = Date.now();
    P.srs[key] = s; A.save();
  }

  function review() {
    var due = dueItems();
    if (!window.__REV) {
      window.__REV = { items: A.shuffle(due).slice(0, 12), i: 0, c: 0 };
    }
    var R = window.__REV;
    if (!R.items.length) {
      var h = A.topbar({ sub: 'المراجعة' });
      h += '<h1 class="large">المراجعة</h1>';
      h += '<div class="card center" style="padding:30px 20px"><div style="font-size:32px">✅</div>' +
        '<div class="row-title" style="margin-top:8px">مفيش حاجة مستحقة</div>' +
        '<div class="muted" style="margin-top:6px">المراجعة بتفتح بعد ما تحل تمارين. كل غلطة بترجعلك بعد يوم، وبعدها بعد يومين، وبعدها بعد أسبوع.</div>' +
        '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="go" data-view="home">رجوع للبيت</button></div>';
      return A.shell(h);
    }
    var it = R.items[R.i];
    if (!it) return reviewDone();
    var q = it.q;
    var h = A.topbar({ sub: 'مراجعة · ' + N(R.i + 1) + '/' + N(R.items.length) });
    h += '<div class="bar" style="margin:6px 0 16px"><i style="width:' + Math.round(R.i / R.items.length * 100) + '%"></i></div>';
    h += '<div class="q-kicker">' + esc(it.lesson.id) + ' · مراجعة</div>';
    h += '<div class="q-text ltrq">' + esc(q.q) + '</div><div class="opts">';
    q.opts.forEach(function (o, i) {
      var txt = typeof o === 'string' ? o : o.t;
      var cls = 'opt';
      if (R.answered) { if (i === q.a) cls += ' ok'; else if (i === R.pick) cls += ' no'; else cls += ' dim'; }
      h += '<button class="' + cls + '" data-act="rev-answer" data-i="' + i + '"' + (R.answered ? ' disabled' : '') + '>' +
        '<span class="mark">' + (R.answered && i === q.a ? '✓' : R.answered && i === R.pick ? '✕' : '') + '</span>' +
        '<span class="t en">' + esc(txt) + '</span></button>';
    });
    h += '</div>';
    if (R.answered) {
      var ok = R.pick === q.a;
      var right = typeof q.opts[q.a] === 'string' ? q.opts[q.a] : q.opts[q.a].t;
      h += '<div class="feedback ' + (ok ? 'ok' : 'no') + '"><h4>' + (ok ? 'صح' : 'غلط') + '</h4>' +
        (ok ? '' : '<div>الصح: <span class="fix">' + esc(right) + '</span></div>') +
        '<div class="why">' + ((typeof q.opts[q.a] === 'object' && q.opts[q.a].why) || q.why || '') + '</div></div>';
      h += '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="rev-next">التالي</button>';
    }
    return A.shell(h);
  }
  function revAnswer(i) {
    var R = window.__REV, it = R.items[R.i], q = it.q;
    R.pick = i; R.answered = true;
    var ok = i === q.a;
    if (ok) R.c++;
    scheduleReview(it.lesson.id, (it.lesson.exercises || []).indexOf(q), ok);
    (q.codes || []).forEach(function (c) { if (ok) A.okError(c); else A.hitError(c, typeof q.opts[i] === 'string' ? q.opts[i] : q.opts[i].t, 'مراجعة'); });
    A.haptic(ok ? 'ok' : 'no');
    A.render();
  }
  function revNext() {
    var R = window.__REV;
    R.i++; R.answered = false; R.pick = -1;
    A.render();
  }
  function reviewDone() {
    var R = window.__REV;
    var h = A.topbar({ sub: 'المراجعة' });
    h += '<div class="card center" style="padding:30px 20px"><div class="ring" style="--p:100;margin:0 auto 14px"><span>✓</span></div>' +
      '<h2 style="font-size:22px">خلصت المراجعة</h2><div class="muted" style="margin-top:6px">' + N(R.c) + ' من ' + N(R.items.length) + ' صح</div></div>';
    h += '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="go" data-view="home">رجوع للبيت</button>';
    window.__REV = null;
    return A.shell(h);
  }

  /* ---------------- progress ---------------- */
  function progress() {
    var st = P.stats || {};
    var spokenMin = Math.round((st.spokenSec || 0) / 60);
    var h = A.topbar({ sub: 'تقدمي' });
    h += '<h1 class="large">تقدمي</h1>';
    h += '<div class="page-sub">باللي بتعمله فعلًا — مش بعدد الدروس اللي فتحتها.</div>';
    h += '<div class="stat-grid">' +
      '<div class="stat"><b>' + N(spokenMin) + '</b><span>دقيقة كلام</span></div>' +
      '<div class="stat"><b>' + N(st.sentences || 0) + '</b><span>جملة قولتها</span></div>' +
      '<div class="stat"><b>' + N(Math.round((st.listenSec || 0) / 60)) + '</b><span>دقيقة سمع</span></div></div>';
    h += '<div class="section-title">المهارات</div>';
    var lv = A.currentLevel() || { id: 'B1' };
    h += '<div class="card">';
    window.SKILLS.forEach(function (sk) {
      var pct = A.skillPct(lv.id, sk.id), t = A.skillTries(lv.id, sk.id);
      h += '<div class="skill-row"><span class="skill-name">' + esc(sk.ar) + '</span>' +
        '<span class="skill-bar"><span class="bar"><i style="width:' + pct + '%"></i></span></span>' +
        '<span class="skill-lv">' + (t ? N(pct) + '٪' : '—') + '</span></div>';
    });
    h += '</div><div class="small" style="margin-top:8px">النسب دي من إجاباتك في ' + lv.id + '.</div>';
    h += '<div class="section-title">الأخطاء</div><div class="card">';
    var open = A.openErrors(), closed = A.allTracked().length - open.length;
    h += '<div class="skill-row"><span class="skill-name">مفتوحة</span><span class="skill-bar"><span class="bar"><i style="width:' + (A.allTracked().length ? open.length / A.allTracked().length * 100 : 0) + '%"></i></span></span><span class="skill-lv">' + N(open.length) + '</span></div>';
    h += '<div class="skill-row"><span class="skill-name">اتقفلت</span><span class="skill-bar"><span class="bar green"><i style="width:' + (A.allTracked().length ? closed / A.allTracked().length * 100 : 0) + '%"></i></span></span><span class="skill-lv">' + N(closed) + '</span></div>';
    h += '</div>';
    h += '<div class="section-title">الكورس</div><div class="card">';
    window.COURSE.forEach(function (l) {
      var pct = A.levelPct(l);
      h += '<div class="skill-row"><span class="skill-name">' + l.id + '</span><span class="skill-bar"><span class="bar"><i style="width:' + pct + '%"></i></span></span><span class="skill-lv">' + N(pct) + '٪</span></div>';
    });
    h += '</div>';
    h += '<div class="card" style="margin-top:16px"><div class="row-title">الحتة اللي التطبيق مش بيعملها</div>' +
      '<div class="muted" style="margin-top:6px">التطبيق بيقيس ويصحح ويدرب. الحاجة الوحيدة اللي هتخلي الإنجليزي يبقى لسانك هي كلام حقيقي من غير سكريبت — ابعتلي فويس نوت في الشات وأنا هرد عليك وأصحح.</div></div>';
    return A.shell(h);
  }

  function handle(act, el) {
    if (act === 'errors') { A.go({ name: 'errors' }); return true; }
    if (act === 'plan') { A.go({ name: 'plan' }); return true; }
    if (act === 'review') { window.__REV = null; A.go({ name: 'review' }); return true; }
    if (act === 'progress') { A.go({ name: 'progress' }); return true; }
    if (act === 'rev-answer') { revAnswer(parseInt(el.getAttribute('data-i'), 10)); return true; }
    if (act === 'rev-next') { revNext(); return true; }
    return false;
  }

  window.__X = window.__X || {};
  window.__X.errors = errors;
  window.__X.errorDetail = errorDetail;
  window.__X.plan = plan;
  window.__X.review = review;
  window.__X.progress = progress;
  var prev = window.__X.handle;
  window.__X.handle = function (act, el, v) { return handle(act, el, v) || (prev ? prev(act, el, v) : false); };
})();
