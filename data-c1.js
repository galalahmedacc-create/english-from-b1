/* ============================================================
   C1 — الدروس ١–٥
   ============================================================ */
window.LESSONS_C1 = (window.LESSONS_C1 || []).concat([
  {
    id: 'C1.1',
    title: 'الرأي اللي بيتسمع — Hedging',
    en: 'Hedging and opinion',
    goal: 'تقول رأي قوي بلغة محترمة، وتختلف من غير مواجهة.',
    codes: ['formal_email', 'small_talk'],
    scene: [
      { who: 'A', name: 'العميل', en: 'We think the fee is too high.', ar: 'إحنا شايفين إن الأجر عالي.' },
      { who: 'B', name: 'إنت', en: 'That’s wrong.', ar: 'ده غلط.' },
      { who: 'A', name: 'العميل', en: '…', ar: '' },
      { who: 'B', name: 'إنت', en: 'I’d argue the fee reflects the scope — but I see why it looks high.', ar: 'أنا شايف إن الأجر بيعكس حجم الشغل — بس فاهم ليه شكله عالي.' }
    ],
    rule: {
      kicker: '🎬 مشهد · جملة قفلت الباب',
      title: 'خفف الحكم، وقوّي الدليل',
      hook: 'في C1 المشكلة مش إنك تعرف الكلمات — إنك تعرف <b>بأي قوة</b> تقولها. الجملة القوية بلا تلطيف بتخسر النقاش.',
      explain: 'أدوات التلطيف: <b>I’d argue that…</b> · <b>It seems to me…</b> · <b>I’d say…</b> · <b>There’s a case for…</b> · <b>I take your point, though…</b>. وده مش ضعف — ده اللي بيخلي الناس تسمعك. والدليل هو اللي بيشيل الوزن: رقم، مثال، أو نتيجة.',
      notice: {
        q: '«You’re wrong» / «I’d argue the opposite» — إيه اللي بيفرق في النقاش؟',
        a: 'الأولى بتحكم على الشخص، والتانية بتقدم موقف. التانية بتخلي الطرف التاني يرد على الفكرة، مش يدافع عن نفسه.'
      },
      trap: '⚠️ الفخ: التلطيف الزيادة بيضعف موقفك: <b>I sort of maybe think it could possibly be…</b> — واحدة كفاية.'
    },
    examples: [
      { en: 'I’d argue the fee reflects the scope.', ar: 'أنا شايف إن الأجر بيعكس حجم الشغل.' },
      { en: 'It seems to me there’s a simpler option.', ar: 'بالنسبة لي فيه اختيار أبسط.' },
      { en: 'I take your point, though the numbers say otherwise.', ar: 'فاهم نقطتك، بس الأرقام بتقول غير كده.' },
      { en: 'There’s a case for waiting a month.', ar: 'فيه منطق في إننا نستنى شهر.' }
    ],
    vocab: [
      { en: 'I’d argue', ar: 'أنا شايف / أرى' },
      { en: 'It seems to me', ar: 'بالنسبة لي' },
      { en: 'I take your point', ar: 'فاهم نقطتك' },
      { en: 'There’s a case for', ar: 'فيه منطق في' }
    ],
    phrases: [
      { en: 'I’d push back on that — the margin is already thin.', ar: 'هختلف في دي — الهامش ضعيف أصلاً.' },
      { en: 'That’s a fair point, but it doesn’t change the deadline.', ar: 'نقطة معقولة، بس مش بتغير الموعد.' }
    ],
    shadow: [
      { en: 'I’d argue the fee reflects the scope.', ar: 'I’d = /aɪd/ خفيفة.' },
      { en: 'I take your point, though the numbers say otherwise.', ar: 'though = /ðoʊ/.' }
    ],
    exercises: [
      { q: 'أقوى صيغة مؤدبة للاختلاف:', a: 0, codes: ['small_talk'], opts: [
        { t: 'I’d argue the opposite, and here’s why.', why: 'صح: موقف واضح + دليل.' },
        { t: 'You are wrong.', why: 'غلط: هجوم.' },
        { t: 'Maybe not.', why: 'غلط: ضعيفة.' },
        { t: 'I sort of disagree maybe.', why: 'غلط: تلطيف زيادة.' }] },
      { q: '«I take your point» معناها:', a: 0, codes: ['small_talk'], opts: [
        { t: 'فاهم وجهة نظرك', why: 'صح.' },
        { t: 'هاخد نقطتك', why: 'غلط: ترجمة حرفية.' },
        { t: 'أنا موافق تمامًا', why: 'غلط.' },
        { t: 'مش فاهم', why: 'غلط.' }] },
      { q: 'جملة مناسبة لتقرير رسمي:', a: 0, codes: ['formal_email'], opts: [
        { t: 'The figures suggest a decline in margin.', why: 'صح: أسلوب تقرير.' },
        { t: 'The numbers are bad.', why: 'غلط: عامية.' },
        { t: 'We lost money big time.', why: 'غلط.' },
        { t: 'Margin down!!!', why: 'غلط.' }] }
    ]
  },
  {
    id: 'C1.2',
    title: 'If we do this, would you do that؟ — التفاوض',
    en: 'Negotiation conditionals',
    goal: 'تتفاوض بصيغة شرطية واضحة من غير ما توعد بحاجة مش هتعملها.',
    codes: ['future', 'small_talk'],
    scene: [
      { who: 'A', name: 'المورد', en: 'The price is fixed.', ar: 'السعر ثابت.' },
      { who: 'B', name: 'إنت', en: 'If we pay in 15 days, would you consider 5%?', ar: 'لو دفعنا في ١٥ يوم، تفكر في ٥٪؟' },
      { who: 'A', name: 'المورد', en: 'If you pay in 15 days, we could look at 3%.', ar: 'لو دفعتوا في ١٥ يوم، ممكن نبص في ٣٪.' },
      { who: 'B', name: 'إنت', en: 'Let’s put that in writing.', ar: 'خلينا نكتب ده.' }
    ],
    rule: {
      kicker: '🎬 مشهد · تفاوض في سطرين',
      title: 'If + حاضر، would/could + مصدر',
      hook: 'التفاوض الإنجليزي مبني على صيغة شرطية واحدة: أنا أقدم حاجة، وأنت تقدم حاجة. واللغة بتحافظ على المسافة.',
      explain: '<b>If we pay in 15 days, would you consider 5%?</b> — الشرط في الحاضر (pay)، والنتيجة بـ would (احتمال مؤدب). مش <b>will you give me</b> — دي أمر. وكلمات التفاوض: <b>consider</b> (يفكر) · <b>look at</b> (يبص في) · <b>meet halfway</b> (نقسموا الفرق) · <b>that works for us</b> (ده ينفعنا).',
      notice: {
        q: '«Would you consider 5%?» / «Can you do 5%?» — إيه الفرق؟',
        a: 'التانية مباشرة وسريعة، والأولى بتفتح باب للنقاش من غير ضغط. في تفاوض كبير، الأولى بتخليك تكسب أكتر.'
      },
      trap: '⚠️ الفخ: <b>If we will pay</b> غلط — الشرط في الحاضر: If we pay.'
    },
    examples: [
      { en: 'If we pay in 15 days, would you consider 5%?', ar: 'لو دفعنا في ١٥ يوم، تفكر في ٥٪؟' },
      { en: 'If you can deliver by Friday, we could sign this week.', ar: 'لو تقدر تسلم الجمعة، ممكن نمضي الأسبوع ده.' },
      { en: 'Could we meet halfway?', ar: 'ممكن نقسم الفرق؟' },
      { en: 'That works for us.', ar: 'ده ينفعنا.' }
    ],
    vocab: [
      { en: 'consider', ar: 'يفكر في' },
      { en: 'meet halfway', ar: 'نقسموا الفرق' },
      { en: 'that works for us', ar: 'ده ينفعنا' },
      { en: 'in writing', ar: 'مكتوب' }
    ],
    phrases: [
      { en: 'If we increase the volume, would the price change?', ar: 'لو زوّدنا الكمية، السعر هيتغير؟' },
      { en: 'Let’s put that in writing.', ar: 'خلينا نكتب ده.' }
    ],
    shadow: [
      { en: 'If we pay in 15 days, would you consider 5%?', ar: 'pay مش will pay.' },
      { en: 'That works for us.', ar: 'works = /wɜrks/.' }
    ],
    exercises: [
      { q: 'If we ___ in 15 days, would you consider 5%?', a: 0, codes: ['future'], opts: [
        { t: 'pay', why: 'صح: الشرط في الحاضر.' },
        { t: 'will pay', why: 'غلط: مفيش will بعد if.' },
        { t: 'paid', why: 'غلط: تغير المعنى لشرط مستحيل.' },
        { t: 'are paying', why: 'غلط: مش التركيب.' }] },
      { q: 'أدق صيغة تفاوض:', a: 0, codes: ['small_talk'], opts: [
        { t: 'Would you consider 3% if we commit for a year?', why: 'صح: شرط + احتمال.' },
        { t: 'Give me 3%.', why: 'غلط: أمر.' },
        { t: '3% or nothing.', why: 'غلط: تصادم.' },
        { t: 'Maybe 3%?', why: 'غلط: ضعيفة.' }] },
      { q: '«That works for us» معناها:', a: 0, codes: ['word_choice'], opts: [
        { t: 'ده مناسب لنا', why: 'صح.' },
        { t: 'ده بيشتغل عندنا', why: 'غلط: ترجمة حرفية.' },
        { t: 'إحنا شغالين', why: 'غلط.' },
        { t: 'مش موافقين', why: 'غلط.' }] }
    ]
  },
  {
    id: 'C1.3',
    title: 'كنت بعمل كذا لما… — حكي القصة',
    en: 'Narrative tenses',
    goal: 'تحكي موقف حصل في الشغل بترتيب واضح.',
    codes: ['past_irr', 'pp_past'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'What happened with the payment?', ar: 'حصل إيه في الدفعة؟' },
      { who: 'B', name: 'إنت', en: 'I checked the file and I see a mistake.', ar: 'راجعت الملف وشفت غلطة.' },
      { who: 'A', name: 'مديرك', en: 'I checked the file and I saw a mistake. Then what?', ar: 'راجعت الملف وشفت غلطة. وبعدين؟' },
      { who: 'B', name: 'إنت', en: 'I was checking the file when the bank called — they had already reversed it.', ar: 'كنت براجع الملف لما البنك اتصل — كانوا رجعوا المبلغ خلاص.' }
    ],
    rule: {
      kicker: '🎬 مشهد · حكي في ٢٠ ثانية',
      title: 'خلفية + حدث + حاجة حصلت قبلها',
      hook: 'الحكي مش ماضي واحد. فيه خلفية (<b>was checking</b>)، وحدث قطعها (<b>called</b>)، وحاجة حصلت قبلهم (<b>had reversed</b>).',
      explain: '<b>Past continuous</b> للخلفية: I was checking the file. <b>Past simple</b> للحدث اللي قطعه: the bank called. <b>Past perfect</b> للحاجة اللي حصلت قبلهم: they had already reversed it. الترتيب ده هو اللي بيخلي الحكي مفهوم من غير «وبعدين… وبعدين».',
      notice: {
        q: '«When I arrived, he left» / «When I arrived, he had left» — الفرق؟',
        a: 'الأولى: هو مشي بعد وصولك (أو معاه). التانية: هو كان مشي قبل ما توصل. كلمة واحدة بتغير الزمن.'
      },
      trap: '⚠️ الفخ: <b>I was knowing / I was understanding</b> غلط — أفعال الحالة مش بتاخد -ing.'
    },
    examples: [
      { en: 'I was checking the file when the bank called.', ar: 'كنت براجع الملف لما البنك اتصل.' },
      { en: 'They had already reversed the payment.', ar: 'كانوا رجعوا المبلغ خلاص.' },
      { en: 'We realized we had sent the wrong invoice.', ar: 'لاحظنا إننا كنا بعتنا الفاتورة الغلط.' }
    ],
    vocab: [
      { en: 'realize', ar: 'يلاحظ / يدرك' },
      { en: 'reverse', ar: 'يرجع المبلغ' },
      { en: 'meanwhile', ar: 'في نفس الوقت' },
      { en: 'by then', ar: 'بحلول الوقت ده' }
    ],
    phrases: [
      { en: 'Long story short, we fixed it the same day.', ar: 'باختصار، صلحناها نفس اليوم.' },
      { en: 'By the time I called, they had already paid.', ar: 'لما اتصلت، كانوا دفعوا خلاص.' }
    ],
    shadow: [
      { en: 'I was checking the file when the bank called.', ar: 'was checking = خلفية.' },
      { en: 'They had already reversed the payment.', ar: 'had already.' }
    ],
    exercises: [
      { q: 'I ___ the file when the bank called.', a: 0, codes: ['past_irr'], opts: [
        { t: 'was checking', why: 'صح: خلفية مستمرة قطعها حدث.' },
        { t: 'checked', why: 'غلط: بيغير المعنى لحدثين ورا بعض.' },
        { t: 'have checked', why: 'غلط: الزمن.' },
        { t: 'check', why: 'غلط.' }] },
      { q: 'By the time I called, they ___ already paid.', a: 0, codes: ['pp_past'], opts: [
        { t: 'had', why: 'صح: حاجة حصلت قبل حاجة في الماضي.' },
        { t: 'have', why: 'غلط: الزمن.' },
        { t: 'were', why: 'غلط.' },
        { t: 'did', why: 'غلط.' }] },
      { q: 'الغلط في الجملة دي:', a: 0, codes: ['past_irr'], opts: [
        { t: 'I was knowing the answer.', why: 'صح: know فعل حالة، مش بياخد -ing.' },
        { t: 'I knew the answer.', why: 'غلط: دي صح.' },
        { t: 'I was working when he called.', why: 'غلط: دي صح.' },
        { t: 'They had left before I arrived.', why: 'غلط: دي صح.' }] }
    ]
  },
  {
    id: 'C1.4',
    title: 'لما الكلام يبقى كتلة واحدة',
    en: 'Connected speech at speed',
    goal: 'تفهم وتنطق الكلام المتصل بسرعة طبيعية.',
    codes: ['linking', 'rhythm', 'fast_listen'],
    scene: [
      { who: 'A', name: 'في مكالمة', en: 'So what I’m gonna do is I’m gonna flag it an’ then we’ll see.', ar: 'اللي هعمله إني هعلّم عليها وبعدين نشوف.' },
      { who: 'B', name: 'إنت', en: 'Sorry, you’re gonna… what?', ar: 'معلش، هتعمل… إيه؟' },
      { who: 'A', name: 'في مكالمة', en: 'Flag it. Mark it. Then we decide.', ar: 'أعلّم عليها. بعدين نقرر.' },
      { who: 'B', name: 'إنت', en: 'Got it — flag it.', ar: 'تمام — أعلّم عليها.' }
    ],
    rule: {
      kicker: '🎬 مشهد · الكتلة اللي مش مفهومة',
      title: 'اسمع الكتل، مش الكلمات',
      hook: 'ودنك بتدور على حدود الكلمات، والمتصل مفيهوش حدود. غيّر وحدة السمع: اسمع <b>كتل</b>.',
      explain: '٣ حركات بيعملوها: <b>الوصل</b> (an apple → a-napple)، <b>الحذف</b> (next day → nex’ day)، <b>الضعف</b> (to, and, of → /tə/, /ən/, /əv/). ولما تسمع: خد الكتلة كوحدة، وبعدين فكّها. ولما تتكلم: متحاولش تنطق كل حرف — دوس على الكلمات المهمة.',
      notice: {
        q: '«I’m gonna flag it» — كام كلمة فعلية؟',
        a: 'أربع كلمات منطوقة: I’m / gonna / flag / it — بس gonna هي going to. المعنى: هعلّم عليها.'
      },
      trap: '⚠️ الفخ: متستخدمش gonna في إيميل رسمي أو مقابلة عمل. دي للكلام بس.'
    },
    examples: [
      { en: 'I’m gonna flag it and then we’ll see.', ar: 'هعلّم عليها وبعدين نشوف.' },
      { en: 'Whaddaya make of these numbers?', ar: 'إيه رأيك في الأرقام دي؟' },
      { en: 'We shoulda flagged it earlier.', ar: 'كان لازم علّمنا عليها بدري.' }
    ],
    vocab: [
      { en: 'flag (something)', ar: 'يعلّم على حاجة للنقاش' },
      { en: 'make of', ar: 'يفهم / يقيّم' },
      { en: 'shoulda', ar: 'should have' },
      { en: 'a bunch of', ar: 'مجموعة من' }
    ],
    phrases: [
      { en: 'Can you flag it for me?', ar: 'تقدر تعلّم عليها ليا؟' },
      { en: 'What do you make of it?', ar: 'إيه رأيك فيها؟' }
    ],
    shadow: [
      { en: 'So what I’m gonna do is I’m gonna flag it.', ar: 'كتلة واحدة.' },
      { en: 'We shoulda flagged it earlier.', ar: 'shoulda.' }
    ],
    exercises: [
      { q: '«gonna» تُستخدم في:', a: 0, codes: ['linking', 'formal_email'], opts: [
        { t: 'الكلام العادي بس', why: 'صح: مش في الإيميل الرسمي.' },
        { t: 'الإيميلات الرسمية', why: 'غلط.' },
        { t: 'التقارير', why: 'غلط.' },
        { t: 'كل مكان', why: 'غلط.' }] },
      { q: '«flag it» في سياق الشغل معناها:', a: 0, codes: ['phrasal', 'word_choice'], opts: [
        { t: 'يعلّم عليها للنقاش', why: 'صح.' },
        { t: 'يحط علم', why: 'غلط: ترجمة حرفية.' },
        { t: 'يلغيها', why: 'غلط.' },
        { t: 'يبعتها', why: 'غلط.' }] },
      { q: 'أحسن رد لما متلقطش الكلام:', a: 0, codes: ['small_talk'], opts: [
        { t: 'Sorry, could you say the last part again?', why: 'صح: محدد ومؤدب.' },
        { t: 'What?', why: 'غلط.' },
        { t: 'Speak slowly.', why: 'غلط: أمر.' },
        { t: 'I don’t understand English.', why: 'غلط.' }] }
    ]
  },
  {
    id: 'C1.5',
    title: 'تقرير بيتقرا — الكتابة الدقيقة',
    en: 'Report writing',
    goal: 'تكتب فقرة تقرير واضحة بأسلوب محترف.',
    codes: ['formal_email', 'art_extra', 'countable'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Can you write a summary of the quarter?', ar: 'تقدر تكتب ملخص للربع؟' },
      { who: 'B', name: 'إنت', en: 'The sales is up and the costs is down.', ar: 'المبيعات زادت والتكاليف قلت.' },
      { who: 'A', name: 'مديرك', en: 'Sales rose. Costs fell. Keep it simple.', ar: 'المبيعات زادت. التكاليف قلت. خليها بسيطة.' },
      { who: 'B', name: 'إنت', en: 'Sales rose by 8%, while costs fell slightly.', ar: 'المبيعات زادت ٨٪، والتكاليف قلت شوية.' }
    ],
    rule: {
      kicker: '🎬 مشهد · تقرير في سطرين',
      title: 'فعل قوي + رقم + ربط',
      hook: 'التقرير مش كلام طويل — هو فعل واحد ورقم واحد لكل جملة. rose, fell, remained flat.',
      explain: 'أفعال التقارير: <b>rise / rose</b> · <b>fall / fell</b> · <b>remain flat</b> · <b>increase by 8%</b> · <b>decline slightly</b>. والربط: <b>while</b> · <b>whereas</b> · <b>as a result</b> · <b>in contrast</b>. ومتنساش: sales (جمع) + rose، مفيش is. والكلام العام من غير the.',
      notice: {
        q: '«Sales rose by 8%» / «Sales rose to 8%» — الفرق؟',
        a: 'by = بنسبة الزيادة. to = القيمة اللي وصلت لها. غلطة رقم في تقرير = مشكلة حقيقية.'
      },
      trap: '⚠️ الفخ: <b>the sales</b> و<b>the costs</b> في الكلام العام غلط. Sales rose، Costs fell — من غير the.'
    },
    examples: [
      { en: 'Sales rose by 8%, while costs fell slightly.', ar: 'المبيعات زادت ٨٪، بينما التكاليف قلت شوية.' },
      { en: 'Revenue remained flat in the second half.', ar: 'الإيرادات فضلت ثابتة في النص التاني.' },
      { en: 'As a result, the margin improved.', ar: 'نتيجة لكده، الهامش اتحسن.' }
    ],
    vocab: [
      { en: 'rise / rose', ar: 'يزيد / زاد' },
      { en: 'fall / fell', ar: 'يقل / قل' },
      { en: 'remain flat', ar: 'يفضل ثابت' },
      { en: 'whereas', ar: 'بينما' }
    ],
    phrases: [
      { en: 'Compared with last quarter, costs fell by 4%.', ar: 'مقارنة بالربع اللي فات، التكاليف قلت ٤٪.' },
      { en: 'Overall, the picture is positive.', ar: 'بشكل عام، الصورة إيجابية.' }
    ],
    shadow: [
      { en: 'Sales rose by 8%, while costs fell slightly.', ar: 'by مش to.' },
      { en: 'Revenue remained flat in the second half.', ar: 'remained = /rɪˈmeɪnd/.' }
    ],
    exercises: [
      { q: 'Sales ___ by 8% this quarter.', a: 0, codes: ['past_irr'], opts: [
        { t: 'rose', why: 'صح: rise → rose.' },
        { t: 'rised', why: 'غلط: مش منتظم.' },
        { t: 'raised', why: 'غلط: raise = يرفع حاجة، مش يزيد لوحده.' },
        { t: 'rise', why: 'غلط: الجملة في الماضي.' }] },
      { q: 'Costs fell ___ 4%.', a: 0, codes: ['word_choice'], opts: [
        { t: 'by', why: 'صح: بنسبة.' },
        { t: 'to', why: 'غلط: to = وصل لـ.' },
        { t: 'in', why: 'غلط.' },
        { t: 'at', why: 'غلط.' }] },
      { q: '___ rose in the second half.', a: 0, codes: ['art_extra'], opts: [
        { t: 'Sales', why: 'صح: كلام عام من غير the.' },
        { t: 'The sales', why: 'غلط: the زيادة.' },
        { t: 'A sales', why: 'غلط.' },
        { t: 'Sale', why: 'غلط.' }] }
    ]
  }
]);
