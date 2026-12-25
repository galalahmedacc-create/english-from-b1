/* ============================================================
   B2 — الدروس ١–٤ (إنجليزي الشغل)
   ============================================================ */
window.LESSONS_B2 = (window.LESSONS_B2 || []).concat([
  {
    id: 'B2.1',
    title: 'الإيميل اللي بيوصل — النبرة',
    en: 'Email register',
    goal: 'تكتب إيميل شغل مؤدب وواضح، من غير ما تبان وقح أو مترجم.',
    codes: ['formal_email', 'art'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Did you send the email to the client?', ar: 'بعتت الإيميل للعميل؟' },
      { who: 'B', name: 'إنت', en: 'Yes. I wrote: “Send me the report now.”', ar: 'أيوه. كتبت: ابعتلي التقرير دلوقتي.' },
      { who: 'A', name: 'مديرك', en: 'That reads like an order. Try: “Could you send me the report by Thursday?”', ar: 'دي بتبان أمر. جرّب: تقدر تبعتلي التقرير قبل الخميس؟' },
      { who: 'B', name: 'إنت', en: 'So the same request, softer words.', ar: 'يعني نفس الطلب بكلام أهدى.' }
    ],
    rule: {
      kicker: '🎬 مشهد · إيميل رجعلك تعدله',
      title: 'نفس الطلب — بأدوات مختلفة',
      hook: 'الإنجليزي مش بيبقى مؤدب بكلمة «please» بس. بيبقى مؤدب بشكل الطلب نفسه.',
      explain: 'الأمر المباشر (<b>Send me…</b>) بيبقى أمر عسكري في الشغل. المؤدب: <b>Could you…?</b> / <b>Would you mind…?</b> / <b>I’d appreciate it if…</b>. والافتتاح والختام جزء من النبرة: <b>Dear Mr. Hassan</b> (رسمي) / <b>Hi Omar</b> (زميل). والختام: <b>Best regards</b> / <b>Thanks</b>.',
      notice: {
        q: '«Send me the file.» / «Could you send me the file?» / «I’d appreciate it if you could send me the file.» — إيه اللي بيتغير؟',
        a: 'نفس الطلب بالظبط. الأول أمر، والتاني سؤال، والتالت طلب ملفوف بلطف. كل ما تلف أكتر، كل ما تناسب مكان أكتر رسمية.'
      },
      trap: '⚠️ الفخ: تعبيرات مترجمة بتبان غريبة: <b>please do the needful</b>، <b>kindly revert</b>، <b>I am agree with you</b>. الإنجليزي الحقيقي: <b>Could you please…</b> / <b>Please let me know</b>.'
    },
    examples: [
      { en: 'Could you send me the report by Thursday?', ar: 'تقدر تبعتلي التقرير قبل الخميس؟' },
      { en: 'I’d appreciate it if you could confirm the amount.', ar: 'أكون شاكر لو أكدت المبلغ.' },
      { en: 'Please find the invoice attached.', ar: 'الفاتورة مرفقة.' },
      { en: 'Let me know if you need anything else.', ar: 'قولي لو محتاج أي حاجة تانية.' }
    ],
    vocab: [
      { en: 'attached', ar: 'مرفق' },
      { en: 'confirm', ar: 'يأكد' },
      { en: 'follow up', ar: 'يتابع' },
      { en: 'at your earliest convenience', ar: 'في أقرب وقت يناسبك' },
      { en: 'Best regards', ar: 'مع تحياتي' },
      { en: 'Looking forward to hearing from you', ar: 'في انتظار ردك' }
    ],
    phrases: [
      { en: 'I’m writing about the invoice for March.', ar: 'بكتب بخصوص فاتورة مارس.' },
      { en: 'Could you please confirm receipt?', ar: 'تقدر تأكد الاستلام؟' },
      { en: 'Thanks for your quick response.', ar: 'شكرًا على ردك السريع.' }
    ],
    shadow: [
      { en: 'Could you send me the report by Thursday?', ar: 'Could you = /kʊdʒə/ سريعة.' },
      { en: 'Please find the invoice attached.', ar: 'الصيغة الثابتة في الإيميلات.' }
    ],
    exercises: [
      { q: 'أفضل صيغة لطلب من عميل:', a: 0, codes: ['formal_email'], opts: [
        { t: 'Could you please send the signed copy?', why: 'صح: طلب مؤدب وواضح.' },
        { t: 'Send the signed copy.', why: 'غلط: أمر مباشر.' },
        { t: 'I want the signed copy now.', why: 'غلط: نبرة عدائية.' },
        { t: 'Please do the needful.', why: 'غلط: تعبير مترجم مش طبيعي.' }] },
      { q: 'إزاي تبدأ إيميل لمدير مش تعرفه؟', a: 0, codes: ['formal_email'], opts: [
        { t: 'Dear Mr. Hassan,', why: 'صح: رسمي ومناسب.' },
        { t: 'Hey,', why: 'غلط: عامية زيادة.' },
        { t: 'Hi Hassan!', why: 'غلط: علامة تعجب + اسم أول.' },
        { t: 'To the manager,', why: 'غلط: مش طبيعي.' }] },
      { q: 'Please find ___ invoice attached.', a: 0, codes: ['art'], opts: [
        { t: 'the', why: 'صح: الفاتورة محددة (اللي بتتكلم عنها).' },
        { t: 'a', why: 'غلط: محددة في السياق.' },
        { t: 'an', why: 'غلط: invoice صوت ساكن مش حركة.' },
        { t: '—', why: 'غلط: ناقص أداة.' }] },
      { q: 'قفلة إيميل شغل محترمة:', a: 0, codes: ['formal_email'], opts: [
        { t: 'Best regards, Galal', why: 'صح: قفلة قياسية.' },
        { t: 'Bye.', why: 'غلط: مش مناسب.' },
        { t: 'Thanks you', why: 'غلط: إملاء غلط.' },
        { t: 'Waiting.', why: 'غلط: مش قفلة.' }] }
    ]
  },
  {
    id: 'B2.2',
    title: 'مش موافق — من غير ما تخسر العميل',
    en: 'Disagreeing politely',
    goal: 'تقول رأيك المخالف بأدب في اجتماع أو مكالمة.',
    codes: ['small_talk', 'formal_email'],
    scene: [
      { who: 'A', name: 'زميلك', en: 'So we agree — we cut the price by 10%.', ar: 'يبقى متفقين — نقلل السعر ١٠٪.' },
      { who: 'B', name: 'إنت', en: 'No, this is wrong.', ar: 'لأ، ده غلط.' },
      { who: 'A', name: 'زميلك', en: '(بهدوء) Okay… why?', ar: '(بهدوء) تمام… ليه؟' },
      { who: 'B', name: 'إنت', en: 'I see it differently — the margin is already thin.', ar: 'أنا شايفها غير كده — الهامش أصلاً ضعيف.' }
    ],
    rule: {
      kicker: '🎬 مشهد · اجتماع بيتحول',
      title: 'اعترف بالنقطة، وبعدين اختلف',
      hook: '«No, this is wrong» مش كذب — بس بتقفل الاجتماع. الصيغة اللي بتخليك مسموع: <b>I see your point, but…</b>',
      explain: 'الاختلاف المؤدب ليه ٣ أجزاء: (١) تعترف بجزء من كلامه: <b>I see your point / That’s fair</b>. (٢) تقول اختلافك بهدوء: <b>but I’d look at it differently</b>. (٣) تدعم برقم أو سبب: <b>the margin is already at 8%</b>. الرقم بيحوّل الخلاف من رأي لحقيقة.',
      notice: {
        q: '«You’re wrong» / «I see it differently» — إيه الفرق في التأثير؟',
        a: 'الأولى بتهاجم الشخص، والتانية بتقول إن عندك قراءة تانية للموقف. نفس الاختلاف، بس التانية بتسيب له وش يسيبك تكمل.'
      },
      trap: '⚠️ الفخ: <b>I am agree</b> غلط هنا زي أي مكان. و<b>I don’t agree</b> مباشرة شوية في الشغل — الأفضل <b>I’m not sure I agree</b>.'
    },
    examples: [
      { en: 'I see your point, but the margin is already thin.', ar: 'فاهم وجهة نظرك، بس الهامش ضعيف خلاص.' },
      { en: 'That’s fair — though I’d look at the cash flow first.', ar: 'كلام معقول — بس أنا هبص على التدفق النقدي الأول.' },
      { en: 'I’m not sure I agree with that number.', ar: 'مش متأكد إني موافق على الرقم ده.' },
      { en: 'Can I offer another option?', ar: 'ممكن أقترح اختيار تاني؟' }
    ],
    vocab: [
      { en: 'I see your point', ar: 'فاهم وجهة نظرك' },
      { en: 'That’s fair', ar: 'كلام معقول' },
      { en: 'margin', ar: 'هامش الربح' },
      { en: 'cash flow', ar: 'التدفق النقدي' },
      { en: 'on the other hand', ar: 'من ناحية تانية' },
      { en: 'to be honest', ar: 'بصراحة' }
    ],
    phrases: [
      { en: 'I’d push back on that slightly.', ar: 'هختلف معاك شوية في دي.' },
      { en: 'Let’s look at the numbers before we decide.', ar: 'خلينا نشوف الأرقام قبل ما نقرر.' },
      { en: 'I think there’s a simpler way.', ar: 'أظن فيه طريقة أبسط.' }
    ],
    shadow: [
      { en: 'I see your point, but the margin is already thin.', ar: 'النبر على point و thin.' },
      { en: 'I’m not sure I agree with that number.', ar: 'I’m not sure = /aɪm nɒt ʃʊr/ متصلة.' }
    ],
    exercises: [
      { q: 'أدق طريقة تقول بيها إنك مش موافق في اجتماع:', a: 0, codes: ['small_talk'], opts: [
        { t: 'I see your point, but I’d look at the cash flow first.', why: 'صح: اعتراف + اختلاف + سبب.' },
        { t: 'No, wrong.', why: 'غلط: قافلة ومهاجمة.' },
        { t: 'I am not agree.', why: 'غلط: غلطة لغوية + نبرة.' },
        { t: 'Okay.', why: 'غلط: مش بتقول رأيك.' }] },
      { q: '___ your point, but the numbers don’t support it.', a: 0, codes: ['small_talk'], opts: [
        { t: 'I see', why: 'صح: I see your point.' },
        { t: 'I am see', why: 'غلط: be + فعل.' },
        { t: 'I’m seeing', why: 'غلط: مش التركيب.' },
        { t: 'I look', why: 'غلط: مش التعبير.' }] },
      { q: 'إزاي تطلب رأي حد في اجتماع؟', a: 0, codes: ['small_talk'], opts: [
        { t: 'What’s your take on this?', why: 'صح: تعبير شغل طبيعي.' },
        { t: 'What you think?', why: 'غلط: ناقص do.' },
        { t: 'Your opinion?', why: 'غلط: مختصرة زيادة.' },
        { t: 'Say your opinion.', why: 'غلط: أمر.' }] },
      { q: '«I’d push back on that» معناها:', a: 0, codes: ['phrasal'], opts: [
        { t: 'هختلف معاك في النقطة دي', why: 'صح.' },
        { t: 'هدفع تاني', why: 'غلط: ترجمة حرفية.' },
        { t: 'هرجع لورا', why: 'غلط.' },
        { t: 'هسكت', why: 'غلط.' }] }
    ]
  },
  {
    id: 'B2.3',
    title: 'الأرقام على التليفون',
    en: 'Numbers by ear',
    goal: 'تسمع الأرقام والمبالغ صح، وتقولها بشكل واضح.',
    codes: ['numbers_ear', 'fast_listen'],
    scene: [
      { who: 'A', name: 'العميل', en: 'So the total is fifteen thousand, three hundred.', ar: 'يبقى الإجمالي خمساشر ألف وتلتماية.' },
      { who: 'B', name: 'إنت', en: 'Fifty thousand?', ar: 'خمسين ألف؟' },
      { who: 'A', name: 'العميل', en: 'FIFteen. One-five thousand.', ar: 'خمسة عشر. واحد خمسة.' },
      { who: 'B', name: 'إنت', en: 'Got it — fifteen thousand, three hundred.', ar: 'تمام — خمساشر ألف وتلتماية.' }
    ],
    rule: {
      kicker: '🎬 مشهد · غلطة بفلوس',
      title: 'النبر هو اللي بيفرق بين ١٥ و٥٠',
      hook: 'thirteen وthirty نفس الحروف تقريبًا. الفرق كله في النبر: thirTEEN (النبر في الآخر) وTHIRty (النبر في الأول).',
      explain: 'الأرقام اللي بتتلخبط: 13/30، 14/40، 15/50، 16/60، 17/70، 18/80، 19/90. القاعدة: <b>الأرقام اللي في الآخر -teen النبر عليها</b>، و<b>الأرقام اللي في الآخر -ty النبر على الأول</b>. وفي المبالغ: 1,500 = fifteen hundred / one thousand five hundred، و15,000 = fifteen thousand.',
      notice: {
        q: 'قول thirTEEN و THIRty. إيه اللي حسّيت بيه في فمك؟',
        a: 'الأولى بتحس فيها بدفعة في الآخر، والتانية بتبدأ قوية وتنزل. لو سمعت الدفعة في الآخر، يبقى رقم من ١٣ لـ ١٩.'
      },
      trap: '⚠️ الفخ: في المكالمة بتتأكد. قول الرقم ورا العميل: <b>So that’s fifteen thousand — one five — correct?</b> ده مش ضعف، ده احتراف.'
    },
    examples: [
      { en: 'The total is fifteen thousand, three hundred.', ar: 'الإجمالي ١٥٣٠٠.' },
      { en: 'We received thirty invoices this month.', ar: 'استلمنا ٣٠ فاتورة الشهر ده.' },
      { en: 'The balance is about 3.5%.', ar: 'النسبة حوالي ٣.٥٪.' },
      { en: 'That’s one thousand five hundred, not fifteen hundred?', ar: 'ده ١٥٠٠ مش ١٥٠٠٠؟' }
    ],
    vocab: [
      { en: 'thirteen / thirty', ar: '١٣ / ٣٠' },
      { en: 'fifteen / fifty', ar: '١٥ / ٥٠' },
      { en: 'a quarter', ar: 'ربع' },
      { en: 'percent', ar: 'في المية' },
      { en: 'total', ar: 'الإجمالي' },
      { en: 'approximately', ar: 'حوالي' }
    ],
    phrases: [
      { en: 'Let me read that back to you.', ar: 'خليني أقرا الرقم عليك تاني.' },
      { en: 'Sorry, was that fifteen or fifty?', ar: 'معلش، ده ١٥ ولا ٥٠؟' },
      { en: 'So the total comes to 15,300.', ar: 'يبقى الإجمالي ١٥٣٠٠.' }
    ],
    shadow: [
      { en: 'Fifteen thousand, three hundred.', ar: 'fifteen — النبر على الآخر.' },
      { en: 'Sorry, was that fifteen or fifty?', ar: 'fifTEEN / FIFty.' }
    ],
    exercises: [
      { q: 'الرقم اللي النبر فيه على المقطع الأخير:', a: 0, codes: ['numbers_ear'], opts: [
        { t: 'thirteen', why: 'صح: -teen النبر عليها.' },
        { t: 'thirty', why: 'غلط: النبر على الأول.' },
        { t: 'thousand', why: 'غلط: مش من المجموعة دي.' },
        { t: 'third', why: 'غلط.' }] },
      { q: '1,500 بالإنجليزي:', a: 0, codes: ['numbers_ear'], opts: [
        { t: 'one thousand five hundred', why: 'صح.' },
        { t: 'fifteen hundred thousand', why: 'غلط: تركيب مش موجود.' },
        { t: 'one five hundred', why: 'غلط.' },
        { t: 'fifty hundred', why: 'غلط: مش طبيعي.' }] },
      { q: 'عايز تتأكد من رقم في مكالمة — تقول:', a: 0, codes: ['fast_listen'], opts: [
        { t: 'Let me read that back to you.', why: 'صح: احترافي.' },
        { t: 'What?', why: 'غلط: قليل الأدب.' },
        { t: 'Repeat.', why: 'غلط: أمر.' },
        { t: 'I don’t hear.', why: 'غلط.' }] },
      { q: '3.5% بتتقال:', a: 0, codes: ['numbers_ear'], opts: [
        { t: 'three point five percent', why: 'صح.' },
        { t: 'three comma five', why: 'غلط: comma للآلاف مش للكسور.' },
        { t: 'three and half', why: 'غلط: ناقص.' },
        { t: 'three five percent', why: 'غلط.' }] }
    ]
  },
  {
    id: 'B2.4',
    title: 'look into it — الأفعال المركبة',
    en: 'Phrasal verbs at work',
    goal: 'تستخدم الأفعال المركبة اللي بتسمعها في كل اجتماع.',
    codes: ['phrasal'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Can you look into the missing payment?', ar: 'تقدر تفحص الدفعة الناقصة؟' },
      { who: 'B', name: 'إنت', en: 'Sure. I’ll look it.', ar: 'أكيد. هبص.' },
      { who: 'A', name: 'مديرك', en: 'Look into it. And follow up with the bank.', ar: 'افحصها. وتابع مع البنك.' },
      { who: 'B', name: 'إنت', en: 'Look into it, follow up. Got it.', ar: 'أفحصها، وأتابع. تمام.' }
    ],
    rule: {
      kicker: '🎬 مشهد · كلمتين بدل خمسة',
      title: 'الفعل + الجزء التاني = معنى جديد',
      hook: 'look لوحدها «يبص»، وlook into «يفحص». الجزء التاني مش زينة — هو اللي بيعمل المعنى.',
      explain: 'أفعال الشغل اللي بتتكرر: <b>look into</b> (يفحص) · <b>follow up</b> (يتابع) · <b>sort out</b> (يحل) · <b>take over</b> (يتولى) · <b>put off</b> (يأجل) · <b>fill in</b> (يملا) · <b>go over</b> (يراجع) · <b>come up with</b> (يقترح). الفعل بيتحفظ كوحدة، ولما المفعول يبقى ضمير (it/them) بيتحط في النص: <b>look it up</b>، <b>sort it out</b>.',
      notice: {
        q: '«I’ll sort out the problem» / «I’ll sort it out» — ليه اتغير الترتيب؟',
        a: 'لما المفعول ضمير (it/them)، بيقف بين الفعل والجزء التاني. مع الاسم العادي ينفع الاتنين: sort out the problem / sort the problem out.'
      },
      trap: '⚠️ الفخ: <b>discuss about</b> غلط — discuss لوحدها. و<b>explain me</b> غلط — explain to me.'
    },
    examples: [
      { en: 'I’ll look into it and get back to you.', ar: 'هفحصها وأرجعلك.' },
      { en: 'Can you follow up with the supplier?', ar: 'تقدر تتابع مع المورد؟' },
      { en: 'We need to sort this out before Friday.', ar: 'لازم نحل ده قبل الجمعة.' },
      { en: 'She took over the account last month.', ar: 'هي تولت الحساب الشهر اللي فات.' }
    ],
    vocab: [
      { en: 'look into', ar: 'يفحص' },
      { en: 'follow up', ar: 'يتابع' },
      { en: 'sort out', ar: 'يحل / يرتب' },
      { en: 'take over', ar: 'يتولى' },
      { en: 'put off', ar: 'يأجل' },
      { en: 'go over', ar: 'يراجع بالتفصيل' }
    ],
    phrases: [
      { en: 'I’ll look into it today.', ar: 'هفحصها النهاردة.' },
      { en: 'Let’s go over the figures together.', ar: 'خلينا نراجع الأرقام مع بعض.' },
      { en: 'We had to put off the meeting.', ar: 'اضطرينا نأجل الاجتماع.' }
    ],
    shadow: [
      { en: 'I’ll look into it and get back to you.', ar: 'look into it — الضمير في النص.' },
      { en: 'We need to sort this out before Friday.', ar: 'sort this out.' }
    ],
    exercises: [
      { q: 'I’ll ___ the missing payment.', a: 0, codes: ['phrasal'], opts: [
        { t: 'look into', why: 'صح: look into = يفحص.' },
        { t: 'look', why: 'غلط: look لوحدها = يبص.' },
        { t: 'see into', why: 'غلط: مش التعبير.' },
        { t: 'look at into', why: 'غلط: حرفين ورا بعض.' }] },
      { q: 'The problem is complex — we need to ___.', a: 0, codes: ['phrasal'], opts: [
        { t: 'sort it out', why: 'صح: الضمير في النص.' },
        { t: 'sort out it', why: 'غلط: الضمير لازم في النص.' },
        { t: 'sort', why: 'غلط: ناقص الجزء التاني.' },
        { t: 'out it sort', why: 'غلط: ترتيب.' }] },
      { q: 'Which is correct?', a: 0, codes: ['verb_pattern', 'phrasal'], opts: [
        { t: 'Let’s discuss the budget.', why: 'صح: discuss من غير about.' },
        { t: 'Let’s discuss about the budget.', why: 'غلط: about زيادة.' },
        { t: 'Let’s discuss on the budget.', why: 'غلط.' },
        { t: 'Let’s discuss with about the budget.', why: 'غلط.' }] },
      { q: 'Could you ___ me the file?', a: 0, codes: ['verb_pattern'], opts: [
        { t: 'send', why: 'صح: send somebody something.' },
        { t: 'explain', why: 'غلط: explain to me.' },
        { t: 'suggest', why: 'غلط: suggest something.' },
        { t: 'describe', why: 'غلط: describe something to me.' }] }
    ]
  }
]);
