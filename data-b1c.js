/* ============================================================
   B1 — الدروس ٩–١٢
   ============================================================ */
window.LESSONS_B1 = (window.LESSONS_B1 || []).concat([
  {
    id: 'B1.9',
    title: 'much ولا many؟',
    en: 'much / many / a lot of',
    goal: 'تتكلم عن الكمية صح مع المعدود وغير المعدود.',
    codes: ['much_many', 'countable'],
    scene: [
      { who: 'A', name: 'زميلك', en: 'How much clients do we have in Dubai?', ar: 'عندنا كام عميل في دبي؟' },
      { who: 'B', name: 'إنت', en: 'How many clients. About forty.', ar: 'How many clients. حوالي أربعين.' },
      { who: 'A', name: 'زميلك', en: 'And how much time do we have?', ar: 'ومعانا وقت قد إيه؟' },
      { who: 'B', name: 'إنت', en: 'Two weeks. Time is uncountable.', ar: 'أسبوعين. الوقت مش بيتعد.' }
    ],
    rule: {
      kicker: '🎬 مشهد · سؤال واحد بيفرق',
      title: 'many للمعدود، much لغير المعدود',
      hook: '«كام عميل» و«قد إيه وقت» — الاتنين سؤال كمية، بس الإنجليزي بيفرق بين اللي بتعده واللي مش بتعده.',
      explain: '<b>many</b> + اسم بتعده: many clients, many emails. <b>much</b> + اسم مش بتعده: much time, much money. وفي الكلام العادي: <b>a lot of</b> للاتنين. و<b>much</b> بتبقى طبيعية في النفي والسؤال أكتر من الإثبات.',
      notice: {
        q: '«a lot of clients» / «a lot of time» — ليه الاتنين صح؟',
        a: 'a lot of بتشتغل مع النوعين، وده اللي بيخليها أسهل اختيار في الكلام اليومي. much/many أدق في الكتابة الرسمية.'
      },
      trap: '⚠️ الفخ: <b>How much clients</b> غلط — clients معدود. و<b>many money</b> غلط — money غير معدود.'
    },
    examples: [
      { en: 'How many clients do we have?', ar: 'عندنا كام عميل؟' },
      { en: 'How much time do we need?', ar: 'محتاجين وقت قد إيه؟' },
      { en: 'We don’t have much time.', ar: 'معانا وقت قليل.' },
      { en: 'There are a lot of emails today.', ar: 'فيه إيميلات كتير النهاردة.' }
    ],
    vocab: [
      { en: 'how many', ar: 'كام (معدود)' },
      { en: 'how much', ar: 'قد إيه / بكام (غير معدود)' },
      { en: 'a lot of', ar: 'كتير من' },
      { en: 'a few', ar: 'شوية (معدود)' },
      { en: 'a little', ar: 'شوية (غير معدود)' },
      { en: 'enough', ar: 'كفاية' }
    ],
    phrases: [
      { en: 'How much does it cost?', ar: 'بكام؟' },
      { en: 'A few clients called today.', ar: 'شوية عملاء اتصلوا النهاردة.' },
      { en: 'We have a little time left.', ar: 'فاضل معانا وقت قليل.' }
    ],
    shadow: [
      { en: 'How many clients do we have?', ar: 'many + جمع.' },
      { en: 'We don’t have much time.', ar: 'much + غير معدود.' }
    ],
    exercises: [
      { q: 'How ___ clients do we have?', a: 0, codes: ['much_many'], opts: [
        { t: 'many', why: 'صح: clients معدود.' },
        { t: 'much', why: 'غلط: much لغير المعدود.' },
        { t: 'a lot', why: 'غلط: a lot of في الإثبات، والسؤال بـ how many.' },
        { t: 'few', why: 'غلط: few مش في السؤال ده.' }] },
      { q: 'We don’t have ___ time.', a: 0, codes: ['much_many'], opts: [
        { t: 'much', why: 'صح: time غير معدود + نفي.' },
        { t: 'many', why: 'غلط: many للمعدود.' },
        { t: 'a few', why: 'غلط: للمعدود.' },
        { t: 'few', why: 'غلط: للمعدود.' }] },
      { q: 'There are ___ emails today.', a: 0, codes: ['much_many'], opts: [
        { t: 'a lot of', why: 'صح: في الإثبات a lot of.' },
        { t: 'much', why: 'غلط: much مش طبيعية في الإثبات.' },
        { t: 'a little', why: 'غلط: للامعدود.' },
        { t: 'any', why: 'غلط: any للنفي والسؤال.' }] },
      { q: 'I have ___ money left.', a: 0, codes: ['countable'], opts: [
        { t: 'a little', why: 'صح: money غير معدود.' },
        { t: 'a few', why: 'غلط: للمعدود.' },
        { t: 'many', why: 'غلط.' },
        { t: 'few', why: 'غلط.' }] }
    ]
  },
  {
    id: 'B1.10',
    title: 'There is / There are — «فيه»',
    en: 'There is / there are',
    goal: 'تقول إن فيه حاجة موجودة، من غير it has.',
    codes: ['there_is', 's3'],
    scene: [
      { who: 'A', name: 'العميل', en: 'What’s in the report?', ar: 'فيه إيه في التقرير؟' },
      { who: 'B', name: 'إنت', en: 'It has three mistakes.', ar: 'فيه تلات غلطات.' },
      { who: 'A', name: 'العميل', en: 'There are three mistakes.', ar: 'فيه تلات غلطات.' },
      { who: 'B', name: 'إنت', en: 'There are three mistakes. Right.', ar: 'فيه تلات غلطات. صح.' }
    ],
    rule: {
      kicker: '🎬 مشهد · «فيه» مش it',
      title: 'There is للمفرد، There are للجمع',
      hook: '«فيه تلات غلطات» في العربي ملهاش فاعل. في الإنجليزي ليها بداية ثابتة: There are.',
      explain: '<b>There is</b> + مفرد: There is a problem. <b>There are</b> + جمع: There are three problems. ولما تسأل: Is there…? / Are there…? ومش <b>It has</b> — دي معناها «بيملك».',
      notice: {
        q: '«There is a meeting» / «It has a meeting» — الفرق؟',
        a: 'الأولى بتقول فيه اجتماع (موجود). التانية بتقول حاجة بتملك اجتماع — غلط في المعنى.'
      },
      trap: '⚠️ الفخ: <b>There is three problems</b> غلط — الجمع بياخد are. والاختصار: There’s a problem / There’re three (نادرة، الأفضل There are).'
    },
    examples: [
      { en: 'There are three mistakes in the sheet.', ar: 'فيه تلات غلطات في الشيت.' },
      { en: 'There’s a problem with the invoice.', ar: 'فيه مشكلة في الفاتورة.' },
      { en: 'Is there a meeting today?', ar: 'فيه اجتماع النهاردة؟' },
      { en: 'There aren’t any payments yet.', ar: 'مفيش أي مدفوعات لسه.' }
    ],
    vocab: [
      { en: 'there is', ar: 'فيه (مفرد)' },
      { en: 'there are', ar: 'فيه (جمع)' },
      { en: 'a mistake', ar: 'غلطة' },
      { en: 'a problem', ar: 'مشكلة' },
      { en: 'any', ar: 'أي (نفي/سؤال)' },
      { en: 'several', ar: 'كذا' }
    ],
    phrases: [
      { en: 'There’s nothing to worry about.', ar: 'مفيش حاجة تقلق منها.' },
      { en: 'Are there any questions?', ar: 'فيه أي أسئلة؟' },
      { en: 'There are two options here.', ar: 'فيه اختيارين هنا.' }
    ],
    shadow: [
      { en: 'There are three mistakes in the sheet.', ar: 'are مع الجمع.' },
      { en: 'There’s a problem with the invoice.', ar: 'There’s = There is.' }
    ],
    exercises: [
      { q: '___ three mistakes in this sheet.', a: 0, codes: ['there_is'], opts: [
        { t: 'There are', why: 'صح: جمع → are.' },
        { t: 'There is', why: 'غلط: الجمع بياخد are.' },
        { t: 'It has', why: 'غلط: it has = بيملك.' },
        { t: 'They have', why: 'غلط: مش التعبير.' }] },
      { q: '___ a problem with the invoice.', a: 0, codes: ['there_is'], opts: [
        { t: 'There’s', why: 'صح: مفرد → is.' },
        { t: 'There are', why: 'غلط: مفرد.' },
        { t: 'It has', why: 'غلط.' },
        { t: 'Have', why: 'غلط.' }] },
      { q: '___ any questions?', a: 0, codes: ['there_is', 'word_q'], opts: [
        { t: 'Are there', why: 'صح: سؤال جمع.' },
        { t: 'Is there', why: 'غلط: questions جمع.' },
        { t: 'There are', why: 'غلط: ناقص سؤال.' },
        { t: 'Do there', why: 'غلط.' }] },
      { q: 'There ___ any payments yet.', a: 0, codes: ['there_is', 'pp_past'], opts: [
        { t: 'aren’t', why: 'صح: جمع + نفي.' },
        { t: 'isn’t', why: 'غلط: الجمع.' },
        { t: 'haven’t', why: 'غلط.' },
        { t: 'not', why: 'غلط.' }] }
    ]
  },
  {
    id: 'B1.11',
    title: 'in / on / at — الوقت',
    en: 'Prepositions of time',
    goal: 'تحط حرف الجر الصح قبل الوقت.',
    codes: ['prep_time'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'When is the call?', ar: 'المكالمة إمتى؟' },
      { who: 'B', name: 'إنت', en: 'In Monday, at 10.', ar: 'في الاتنين، الساعة ١٠.' },
      { who: 'A', name: 'مديرك', en: 'On Monday, at ten.', ar: 'يوم الاتنين، الساعة ١٠.' },
      { who: 'B', name: 'إنت', en: 'On Monday. At ten.', ar: 'يوم الاتنين. الساعة ١٠.' }
    ],
    rule: {
      kicker: '🎬 مشهد · حرف واحد',
      title: 'من الصغير للكبير: at → on → in',
      hook: 'الساعة أصغر حاجة → at. اليوم → on. الشهر والسنة → in. الترتيب ده بيمشي مع كل حاجة.',
      explain: '<b>at</b> + ساعة/لحظة: at 10, at noon, at night. <b>on</b> + يوم/تاريخ: on Monday, on 5 May. <b>in</b> + شهر/سنة/فترة: in July, in 2026, in the morning. واستثناءات صغيرة: at the weekend (بريطاني) / on the weekend (أمريكي — وده اللي بنستخدمه).',
      notice: {
        q: '«in the morning» بس «at night» — ليه؟',
        a: 'استثناء ثابت في الإنجليزي: الصبح/بعد الظهر/المسا بـ in، وبالليل بـ at. احفظها كوحدة.'
      },
      trap: '⚠️ الفخ: <b>in Monday</b> غلط، و<b>at July</b> غلط. و<b>in next week</b> غلط — next week من غير حرف جر.'
    },
    examples: [
      { en: 'The call is on Monday at ten.', ar: 'المكالمة يوم الاتنين الساعة ١٠.' },
      { en: 'We close the books in January.', ar: 'بنقفل الحسابات في يناير.' },
      { en: 'I’ll send it in the morning.', ar: 'هبعتها الصبح.' },
      { en: 'See you next week.', ar: 'أشوفك الأسبوع الجاي.' }
    ],
    vocab: [
      { en: 'at 10', ar: 'الساعة ١٠' },
      { en: 'on Monday', ar: 'يوم الاتنين' },
      { en: 'in July', ar: 'في يوليو' },
      { en: 'at night', ar: 'بالليل' },
      { en: 'in the morning', ar: 'الصبح' },
      { en: 'next week', ar: 'الأسبوع الجاي' }
    ],
    phrases: [
      { en: 'The meeting is on Tuesday at 9.', ar: 'الاجتماع يوم التلات الساعة ٩.' },
      { en: 'I’ll be back in an hour.', ar: 'هرجع بعد ساعة.' },
      { en: 'We’re closed at the weekend.', ar: 'إحنا مقفولين في الويك إند.' }
    ],
    shadow: [
      { en: 'The call is on Monday at ten.', ar: 'on + at.' },
      { en: 'I’ll send it in the morning.', ar: 'in the morning.' }
    ],
    exercises: [
      { q: 'The meeting is ___ Monday.', a: 0, codes: ['prep_time'], opts: [
        { t: 'on', why: 'صح: اليوم on.' },
        { t: 'in', why: 'غلط: in للشهر والسنة.' },
        { t: 'at', why: 'غلط: at للساعة.' },
        { t: 'by', why: 'غلط: by = قبل/بحلول.' }] },
      { q: 'The call is ___ 10 o’clock.', a: 0, codes: ['prep_time'], opts: [
        { t: 'at', why: 'صح: الساعة at.' },
        { t: 'on', why: 'غلط.' },
        { t: 'in', why: 'غلط.' },
        { t: 'to', why: 'غلط.' }] },
      { q: 'We close the books ___ January.', a: 0, codes: ['prep_time'], opts: [
        { t: 'in', why: 'صح: الشهر in.' },
        { t: 'on', why: 'غلط.' },
        { t: 'at', why: 'غلط.' },
        { t: 'for', why: 'غلط.' }] },
      { q: 'Which is correct?', a: 0, codes: ['prep_time'], opts: [
        { t: 'See you next week.', why: 'صح: next week من غير حرف جر.' },
        { t: 'See you in next week.', why: 'غلط: in زيادة.' },
        { t: 'See you on next week.', why: 'غلط.' },
        { t: 'See you at next week.', why: 'غلط.' }] }
    ]
  },
  {
    id: 'B1.12',
    title: 'أحسن ولا أحسن من؟ — المقارنة',
    en: 'Comparatives',
    goal: 'تقارن بين حاجتين بشكل صح.',
    codes: ['compar'],
    scene: [
      { who: 'A', name: 'زميلك', en: 'Which report is better?', ar: 'أنهي تقرير أحسن؟' },
      { who: 'B', name: 'إنت', en: 'This one is more better.', ar: 'ده أحسن أكتر.' },
      { who: 'A', name: 'زميلك', en: 'Better. Just better.', ar: 'أحسن. أحسن وخلاص.' },
      { who: 'B', name: 'إنت', en: 'This one is better — clearer numbers.', ar: 'ده أحسن — أرقامه أوضح.' }
    ],
    rule: {
      kicker: '😅 غلطة · مفيش «أكتر» مرتين',
      title: 'كلمة قصيرة → -er، كلمة طويلة → more',
      hook: 'better معناها «أحسن» خلاص، فمش محتاجة more. الـ more والتاني مش بيجتمعوا.',
      explain: 'كلمة من مقطع واحد → <b>-er</b>: cheaper, faster, bigger (بنجمع الحرف: big → bigger). كلمة طويلة → <b>more</b>: more expensive, more efficient. والشواذ: good → <b>better</b> · bad → <b>worse</b> · far → <b>further</b>. وبعدها دايمًا <b>than</b>.',
      notice: {
        q: '«cheaper than» / «more expensive than» — ليه اختلفوا؟',
        a: 'cheap كلمة قصيرة فبتاخد -er. expensive طويلة فبتاخد more. الاتنين بياخدوا than بعدهم.'
      },
      trap: '⚠️ الفخ: <b>more better</b> و<b>more cheaper</b> غلط. و<b>than</b> مش <b>that</b>: cheaper than that.'
    },
    examples: [
      { en: 'This report is better than the last one.', ar: 'التقرير ده أحسن من اللي قبله.' },
      { en: 'The new system is faster.', ar: 'النظام الجديد أسرع.' },
      { en: 'This option is more expensive than that one.', ar: 'الاختيار ده أغلى من ده.' },
      { en: 'Her numbers are clearer than mine.', ar: 'أرقامها أوضح من أرقامي.' }
    ],
    vocab: [
      { en: 'better', ar: 'أحسن' },
      { en: 'worse', ar: 'أوحش' },
      { en: 'cheaper', ar: 'أرخص' },
      { en: 'more expensive', ar: 'أغلى' },
      { en: 'faster', ar: 'أسرع' },
      { en: 'than', ar: 'من (في المقارنة)' }
    ],
    phrases: [
      { en: 'This one is cheaper than the other.', ar: 'ده أرخص من التاني.' },
      { en: 'The process is simpler now.', ar: 'العملية أبسط دلوقتي.' },
      { en: 'It’s better than I expected.', ar: 'أحسن مما توقعت.' }
    ],
    shadow: [
      { en: 'This report is better than the last one.', ar: 'better than.' },
      { en: 'This option is more expensive than that one.', ar: 'more + صفة طويلة.' }
    ],
    exercises: [
      { q: 'This report is ___ than the last one.', a: 0, codes: ['compar'], opts: [
        { t: 'better', why: 'صح: good → better.' },
        { t: 'more better', why: 'غلط: مفيش more مع better.' },
        { t: 'more good', why: 'غلط: good شاذة.' },
        { t: 'best', why: 'غلط: best للمقارنة بين أكتر من اتنين.' }] },
      { q: 'The new system is ___.', a: 0, codes: ['compar'], opts: [
        { t: 'faster', why: 'صح: fast → faster.' },
        { t: 'more fast', why: 'غلط: كلمة قصيرة.' },
        { t: 'fastest', why: 'غلط: دي تفضيل.' },
        { t: 'more faster', why: 'غلط: مزدوجة.' }] },
      { q: 'This option is ___ than that one.', a: 0, codes: ['compar'], opts: [
        { t: 'more expensive', why: 'صح: صفة طويلة.' },
        { t: 'expensiver', why: 'غلط: مش موجودة.' },
        { t: 'most expensive', why: 'غلط: دي تفضيل.' },
        { t: 'more expensiver', why: 'غلط.' }] },
      { q: 'Her numbers are clearer ___ mine.', a: 0, codes: ['compar'], opts: [
        { t: 'than', why: 'صح: than في المقارنة.' },
        { t: 'that', why: 'غلط: that مش حرف مقارنة.' },
        { t: 'then', why: 'غلط: then = بعدين.' },
        { t: 'from', why: 'غلط: different from بس.' }] }
    ]
  }
]);
