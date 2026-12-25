/* ============================================================
   B2 — الدروس ٩–١١
   ============================================================ */
window.LESSONS_B2 = (window.LESSONS_B2 || []).concat([
  {
    id: 'B2.9',
    title: 'هبعتلك — will ولا going to؟',
    en: 'will vs. going to',
    goal: 'تتكلم عن المستقبل صح: قرار لحظي ولا خطة.',
    codes: ['future'],
    scene: [
      { who: 'A', name: 'العميل', en: 'The file didn’t arrive.', ar: 'الملف مجاش.' },
      { who: 'B', name: 'إنت', en: 'I’m going to send it now.', ar: 'هبعته دلوقتي.' },
      { who: 'A', name: 'العميل', en: 'You’re going to… or you’ll send it now?', ar: 'هتبعتة… ولا هتبعته دلوقتي؟' },
      { who: 'B', name: 'إنت', en: 'I’ll send it now. Sorry.', ar: 'هبعته دلوقتي. آسف.' }
    ],
    rule: {
      kicker: '🎬 مشهد · قرار في اللحظة',
      title: 'will للقرار اللحظي، going to للخطة',
      hook: 'القرار اللي بتاخده وإنت بتتكلم = will. الخطة اللي قررتها قبلها = going to.',
      explain: '<b>will</b>: قرار لحظي، وعد، عرض: I’ll send it now / I’ll call you back. <b>going to</b>: خطة أو نية أو دليل واضح: I’m going to visit the client tomorrow / Look at those numbers — it’s going to be tight. وفي الشغل الرسمي: <b>We will review it</b> (أكثر رسمية).',
      notice: {
        q: '«I’ll send it» / «I’m going to send it tomorrow» — إيه الفرق؟',
        a: 'الأولى قرار في اللحظة (الملف مجاش → هبعته دلوقتي). التانية خطة موجودة من قبل (بكرة، في جدولي).'
      },
      trap: '⚠️ الفخ: <b>I will sending</b> غلط — بعد will الفعل مصدر. و<b>I’m going to send it now</b> مش غلط نحويًا، بس بتوحي إنها خطة، مش رد لحظي.'
    },
    examples: [
      { en: 'I’ll send it right away.', ar: 'هبعته حالاً.' },
      { en: 'We’re going to review the budget on Monday.', ar: 'هنراجع الميزانية يوم الاتنين.' },
      { en: 'I’ll let you know.', ar: 'هبلغك.' },
      { en: 'It’s going to be a long week.', ar: 'هيبقى أسبوع طويل.' }
    ],
    vocab: [
      { en: 'right away', ar: 'حالاً' },
      { en: 'let you know', ar: 'أبلغك' },
      { en: 'on Monday', ar: 'يوم الاتنين' },
      { en: 'plan to', ar: 'ينوي' }
    ],
    phrases: [
      { en: 'I’ll get back to you by Thursday.', ar: 'هرجعلك قبل الخميس.' },
      { en: 'We’re going to need more time.', ar: 'هنحتاج وقت أكتر.' }
    ],
    shadow: [
      { en: 'I’ll send it right away.', ar: 'I’ll = /aɪl/.' },
      { en: 'We’re going to review the budget on Monday.', ar: 'going to = gonna سريعة.' }
    ],
    exercises: [
      { q: 'The file didn’t arrive. — ___ send it now.', a: 0, codes: ['future'], opts: [
        { t: 'I’ll', why: 'صح: قرار لحظي.' },
        { t: 'I’m going to', why: 'غلط: بتوحي خطة، والقرار لحظي.' },
        { t: 'I will be', why: 'غلط: تركيب.' },
        { t: 'I’m will', why: 'غلط.' }] },
      { q: 'We ___ review the budget on Monday — it’s in the plan.', a: 0, codes: ['future'], opts: [
        { t: 'are going to', why: 'صح: خطة موجودة.' },
        { t: 'will', why: 'غلط: will للقرار اللحظي.' },
        { t: 'going', why: 'غلط: ناقص are.' },
        { t: 'will going to', why: 'غلط.' }] },
      { q: 'I ___ you know tomorrow.', a: 0, codes: ['future'], opts: [
        { t: '’ll let', why: 'صح: وعد.' },
        { t: '’m let', why: 'غلط.' },
        { t: 'will letting', why: 'غلط: بعد will مصدر.' },
        { t: 'let', why: 'غلط: حاضر.' }] }
    ]
  },
  {
    id: 'B2.10',
    title: 'explain me — التركيب الغلط',
    en: 'Verb patterns',
    goal: 'تستخدم الأفعال اللي مش بتاخد مفعولين صح.',
    codes: ['verb_pattern', 'prep_verb'],
    scene: [
      { who: 'A', name: 'زميلك', en: 'Can you explain me the numbers?', ar: 'تقدر تشرحلي الأرقام؟' },
      { who: 'B', name: 'إنت', en: 'Explain me… hmm.', ar: 'اشرحلي… همم.' },
      { who: 'A', name: 'زميلك', en: 'Explain the numbers to me.', ar: 'اشرح الأرقام ليا.' },
      { who: 'B', name: 'إنت', en: 'Explain the numbers to me. Got it.', ar: 'اشرح الأرقام ليا. تمام.' }
    ],
    rule: {
      kicker: '😅 غلطة · «اشرح لي» مش explain me',
      title: 'بعض الأفعال بتحتاج to قبل الشخص',
      hook: 'في العربي «اشرح لي» بتحط الشخص بعد الفعل على طول. في الإنجليزي explain محتاجة to.',
      explain: 'أفعال بتاخد <b>to</b>: explain, describe, suggest (بدون to للشخص — suggest something to someone), say, speak. وأفعال بتاخد مفعولين على طول: give me, send me, tell me, show me, pay me. وبعد <b>suggest</b> مفيش me خالص: <b>I suggest a meeting</b> / <b>I suggest that we meet</b>.',
      notice: {
        q: '«send me the file» صح و«explain me the file» غلط — ليه؟',
        a: 'send من الأفعال اللي بتاخد مفعولين (send somebody something). explain لأ — لازم explain something to somebody.'
      },
      trap: '⚠️ الفخ: <b>suggest me</b> و<b>discuss about</b> غلط. و<b>I said him</b> غلط — I told him / I said to him.'
    },
    examples: [
      { en: 'Could you explain the numbers to me?', ar: 'تقدر تشرحلي الأرقام؟' },
      { en: 'I suggest a short call.', ar: 'أقترح مكالمة قصيرة.' },
      { en: 'She described the process to the team.', ar: 'شرحت العملية للفريق.' },
      { en: 'Tell me what happened.', ar: 'قولي حصل إيه.' }
    ],
    vocab: [
      { en: 'explain to', ar: 'يشرح لـ' },
      { en: 'describe to', ar: 'يوصف لـ' },
      { en: 'suggest', ar: 'يقترح' },
      { en: 'tell', ar: 'يقول لـ' }
    ],
    phrases: [
      { en: 'Let me explain it to you.', ar: 'خليني أشرحهولك.' },
      { en: 'I’d suggest we wait a week.', ar: 'أقترح نستنى أسبوع.' }
    ],
    shadow: [
      { en: 'Could you explain the numbers to me?', ar: 'to me في الآخر.' },
      { en: 'I suggest a short call.', ar: 'suggest من غير me.' }
    ],
    exercises: [
      { q: 'Could you ___?', a: 0, codes: ['verb_pattern'], opts: [
        { t: 'explain the numbers to me', why: 'صح: explain something to somebody.' },
        { t: 'explain me the numbers', why: 'غلط: explain مش بتاخد مفعولين.' },
        { t: 'explain to me the numbers', why: 'غلط: الترتيب مش طبيعي.' },
        { t: 'explain me', why: 'غلط: ناقص المفعول.' }] },
      { q: 'I ___ a short call.', a: 0, codes: ['verb_pattern'], opts: [
        { t: 'suggest', why: 'صح: suggest + اسم.' },
        { t: 'suggest me', why: 'غلط.' },
        { t: 'suggest to', why: 'غلط.' },
        { t: 'propose me', why: 'غلط.' }] },
      { q: 'She ___ the process to the team.', a: 0, codes: ['verb_pattern'], opts: [
        { t: 'described', why: 'صح: describe something to somebody.' },
        { t: 'described me', why: 'غلط.' },
        { t: 'explained me', why: 'غلط.' },
        { t: 'said', why: 'غلط: say مش كده.' }] }
    ]
  },
  {
    id: 'B2.11',
    title: 'الكلمات اللي بتتكسر — إملاء وتعبير',
    en: 'Spelling and word choice',
    goal: 'تكتب الكلمات اللي بتتكرر في شغلك صح، وتستخدم التعبير الصح.',
    codes: ['spelling', 'word_choice'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Did you recieve the statement?', ar: 'استلمت الكشف؟' },
      { who: 'B', name: 'إنت', en: 'You mean receive? Yes, I received it.', ar: 'تقصد receive؟ أيوه استلمته.' },
      { who: 'A', name: 'مديرك', en: 'And the balance — how much do you have?', ar: 'والرصيد — عندك كام؟' },
      { who: 'B', name: 'إنت', en: 'I have 25 years… no — I’m 25 years old.', ar: 'عندي ٢٥ سنة… لأ — عمري ٢٥ سنة.' }
    ],
    rule: {
      kicker: '😅 غلطة · حرف واحد بيبان',
      title: 'i قبل e إلا بعد c',
      hook: 'receive فيها ei لأن قبلها c. believe فيها ie لأن قبلها l. القاعدة صغيرة وبتمنع نص أخطاء الإملاء.',
      explain: 'قاعدة: <b>i before e except after c</b>: receive, receipt, ceiling. وغير كده: believe, field, achieve. وتعبيرات بتتترجم غلط: العمر بـ be (I’m 25 years old)، تشغّل النور turn on (مش open)، تاخد دُش take a shower (مش make)، تدفع فاتورة pay a bill.',
      notice: {
        q: '«I have 25 years» / «I’m 25 years old» — ليه الأولى غلط؟',
        a: 'لأن العمر مش حاجة بتملكها في الإنجليزي، هو وصف: I am 25. نفس الحكاية في الطول والوزن.'
      },
      trap: '⚠️ الفخ: <b>definately</b> و<b>becuase</b> و<b>seperate</b> — التلاتة غلط. الصح: definitely, because, separate.'
    },
    examples: [
      { en: 'I received the statement this morning.', ar: 'استلمت الكشف الصبح.' },
      { en: 'I’m 25 years old.', ar: 'عمري ٢٥ سنة.' },
      { en: 'Please turn on the light.', ar: 'شغّل النور لو سمحت.' },
      { en: 'I’ll take a shower and call you back.', ar: 'هاخد دُش وأرجعلك.' }
    ],
    vocab: [
      { en: 'receive', ar: 'يستلم' },
      { en: 'receipt', ar: 'إيصال' },
      { en: 'because', ar: 'لأن' },
      { en: 'definitely', ar: 'بالتأكيد' },
      { en: 'separate', ar: 'منفصل' },
      { en: 'turn on', ar: 'يشغّل' }
    ],
    phrases: [
      { en: 'I’ll definitely send it today.', ar: 'هبعته النهاردة بالتأكيد.' },
      { en: 'Could you send me the receipt?', ar: 'تبعتلي الإيصال؟' }
    ],
    shadow: [
      { en: 'I received the statement this morning.', ar: 'received = /rɪˈsiːvd/.' },
      { en: 'I’m 25 years old.', ar: 'I’m مش I have.' }
    ],
    exercises: [
      { q: 'Which spelling is correct?', a: 0, codes: ['spelling'], opts: [
        { t: 'receive', why: 'صح: i قبل e إلا بعد c.' },
        { t: 'recieve', why: 'غلط.' },
        { t: 'receve', why: 'غلط.' },
        { t: 'recive', why: 'غلط.' }] },
      { q: 'Which sentence is correct?', a: 0, codes: ['word_choice'], opts: [
        { t: 'I’m 25 years old.', why: 'صح: العمر بـ be.' },
        { t: 'I have 25 years.', why: 'غلط: ترجمة حرفية.' },
        { t: 'I have 25 years old.', why: 'غلط.' },
        { t: 'My age is 25 years.', why: 'غلط: مش طبيعي.' }] },
      { q: 'Please ___ the light.', a: 0, codes: ['word_choice'], opts: [
        { t: 'turn on', why: 'صح: turn on = يشغّل.' },
        { t: 'open', why: 'غلط: open للباب.' },
        { t: 'make', why: 'غلط.' },
        { t: 'do', why: 'غلط.' }] },
      { q: 'Which spelling is correct?', a: 0, codes: ['spelling'], opts: [
        { t: 'definitely', why: 'صح.' },
        { t: 'definately', why: 'غلط.' },
        { t: 'defenitely', why: 'غلط.' },
        { t: 'definitly', why: 'غلط.' }] }
    ]
  }
]);
