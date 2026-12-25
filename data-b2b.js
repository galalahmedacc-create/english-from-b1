/* ============================================================
   B2 — الدروس ٥–٨
   ============================================================ */
window.LESSONS_B2 = (window.LESSONS_B2 || []).concat([
  {
    id: 'B2.5',
    title: 'depend on — حرف الجر اللي بيفضحك',
    en: 'Prepositions after verbs',
    goal: 'تحفظ الفعل مع حرفه كوحدة واحدة.',
    codes: ['prep_verb', 'gerund'],
    scene: [
      { who: 'A', name: 'زميلك', en: 'Are we ready for the audit?', ar: 'إحنا جاهزين للمراجعة؟' },
      { who: 'B', name: 'إنت', en: 'It depends of the bank.', ar: 'على حسب البنك.' },
      { who: 'A', name: 'زميلك', en: 'Depends on. And it depends on how fast they reply.', ar: 'Depends on. وعلى حسب سرعة ردهم.' },
      { who: 'B', name: 'إنت', en: 'Depends on the bank. Got it.', ar: 'على حسب البنك. تمام.' }
    ],
    rule: {
      kicker: '😅 غلطة · حرف واحد بيغير كل حاجة',
      title: 'الفعل ومعاه حرفه = كلمة واحدة',
      hook: 'في العربي «بيعتمد على» — حرف واحد لكل حاجة. في الإنجليزي كل فعل وليه حرفه الثابت.',
      explain: 'الثابتة اللي بتتكرر في الشغل: <b>depend on</b> · <b>responsible for</b> · <b>interested in</b> · <b>good at</b> · <b>listen to</b> · <b>arrive at/in</b> (مش arrive to) · <b>married to</b> · <b>different from</b>. وبعد حرف الجر الفعل بياخد <b>-ing</b>: good at <b>speaking</b>، responsible for <b>closing</b>، before <b>sending</b>.',
      notice: {
        q: '«responsible for closing» — ليه closing مش close؟',
        a: 'لأن before حرف جر. القاعدة: حرف جر + فعل = -ing. مش استثناء، ده القانون.'
      },
      trap: '⚠️ الفخ: <b>arrive to</b> غلط. الصح arrive at (مكان محدد) أو arrive in (مدينة/بلد). و<b>discuss about</b> غلط.'
    },
    examples: [
      { en: 'It depends on the bank.', ar: 'على حسب البنك.' },
      { en: 'She’s responsible for closing the books.', ar: 'هي المسؤولة عن إقفال الحسابات.' },
      { en: 'I’m good at explaining numbers.', ar: 'أنا كويس في شرح الأرقام.' },
      { en: 'We arrived at the office late.', ar: 'وصلنا المكتب متأخر.' }
    ],
    vocab: [
      { en: 'depend on', ar: 'يعتمد على' },
      { en: 'responsible for', ar: 'مسؤول عن' },
      { en: 'good at', ar: 'شاطر في' },
      { en: 'interested in', ar: 'مهتم بـ' },
      { en: 'listen to', ar: 'يسمع لـ' },
      { en: 'different from', ar: 'مختلف عن' }
    ],
    phrases: [
      { en: 'It depends on the client’s answer.', ar: 'على حسب رد العميل.' },
      { en: 'Thanks for sending the file.', ar: 'شكرًا على إرسال الملف.' },
      { en: 'I’m interested in the new role.', ar: 'مهتم بالوظيفة الجديدة.' }
    ],
    shadow: [
      { en: 'It depends on the bank.', ar: 'on مش of.' },
      { en: 'Thanks for sending the file.', ar: 'for + -ing.' }
    ],
    exercises: [
      { q: 'It depends ___ the client.', a: 0, codes: ['prep_verb'], opts: [
        { t: 'on', why: 'صح: depend on.' },
        { t: 'of', why: 'غلط: ترجمة حرفية.' },
        { t: 'from', why: 'غلط.' },
        { t: 'with', why: 'غلط.' }] },
      { q: 'She’s responsible ___ the monthly close.', a: 0, codes: ['prep_verb', 'gerund'], opts: [
        { t: 'for doing', why: 'صح: for + -ing.' },
        { t: 'to do', why: 'غلط: حرف الجر بيطلب -ing.' },
        { t: 'for do', why: 'غلط: ناقص -ing.' },
        { t: 'of doing', why: 'غلط: responsible for.' }] },
      { q: 'We arrived ___ Cairo at nine.', a: 0, codes: ['prep_verb'], opts: [
        { t: 'in', why: 'صح: arrive in لمدينة/بلد.' },
        { t: 'to', why: 'غلط: arrive to مش موجودة.' },
        { t: 'at', why: 'غلط: at لمكان محدد زي المطار.' },
        { t: 'on', why: 'غلط.' }] },
      { q: 'Thanks ___ sending the report.', a: 0, codes: ['gerund'], opts: [
        { t: 'for', why: 'صح: thanks for + -ing.' },
        { t: 'to', why: 'غلط.' },
        { t: 'of', why: 'غلط.' },
        { t: 'about', why: 'غلط.' }] }
    ]
  },
  {
    id: 'B2.6',
    title: 'informations — الأسماء اللي مبتتجمعش',
    en: 'Uncountable nouns',
    goal: 'تعدّل الأسماء غير المعدودة صح في كلام الشغل.',
    codes: ['countable', 'much_many'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Do you have the informations I asked for?', ar: 'عندك المعلومات اللي طلبتها؟' },
      { who: 'B', name: 'إنت', en: 'Yes — all the informations are in the file.', ar: 'أيوه — كل المعلومات في الملف.' },
      { who: 'A', name: 'مديرك', en: 'All the information is in the file.', ar: 'كل المعلومات في الملف.' },
      { who: 'B', name: 'إنت', en: 'Information. No s. Right.', ar: 'information من غير s. صح.' }
    ],
    rule: {
      kicker: '😅 غلطة · الجمع اللي مش موجود',
      title: 'شوية أسماء مبتاخدش -s ومبتاخدش a',
      hook: '«معلومات» جمع في العربي، فبنجمعها في الإنجليزي. بس information مفرد دائمًا في الإنجليزي.',
      explain: 'الأسماء دي غير معدودة: <b>information, advice, feedback, equipment, research, staff, money, work, news</b>. مفيش -s ومفيش a. عايز تعدها؟ <b>a piece of information</b>، <b>two pieces of advice</b>. والفعل معاها مفرد: <b>the information is</b>.',
      notice: {
        q: '«The news is good» — ليه is مش are؟',
        a: 'news شكلها جمع بس هي مفرد في المعنى. نفس الحكاية: the information is، the feedback was.'
      },
      trap: '⚠️ الفخ: <b>much</b> مع غير المعدود في النفي والسؤال بس: <b>We don’t have much time</b>. وفي الإثبات: <b>a lot of time</b> مش much time.'
    },
    examples: [
      { en: 'All the information is in the file.', ar: 'كل المعلومات في الملف.' },
      { en: 'Can I give you a piece of advice?', ar: 'ممكن أدي لك نصيحة؟' },
      { en: 'We don’t have much time.', ar: 'معانا وقت قليل.' },
      { en: 'The feedback was positive.', ar: 'التقييم كان إيجابي.' }
    ],
    vocab: [
      { en: 'information', ar: 'معلومات' },
      { en: 'advice', ar: 'نصيحة/نصايح' },
      { en: 'feedback', ar: 'تقييم/رد فعل' },
      { en: 'equipment', ar: 'أجهزة/معدات' },
      { en: 'research', ar: 'بحث' },
      { en: 'staff', ar: 'الموظفين' }
    ],
    phrases: [
      { en: 'Thanks for the feedback.', ar: 'شكرًا على التقييم.' },
      { en: 'We need more information about the account.', ar: 'محتاجين معلومات أكتر عن الحساب.' },
      { en: 'How much time do we have?', ar: 'معانا وقت قد إيه؟' }
    ],
    shadow: [
      { en: 'All the information is in the file.', ar: 'is مش are.' },
      { en: 'Can I give you a piece of advice?', ar: 'a piece of advice.' }
    ],
    exercises: [
      { q: 'I need more ___ about the invoice.', a: 0, codes: ['countable'], opts: [
        { t: 'information', why: 'صح: غير معدود.' },
        { t: 'informations', why: 'غلط: مفيش جمع.' },
        { t: 'an information', why: 'غلط: مفيش a.' },
        { t: 'information(s)', why: 'غلط.' }] },
      { q: 'All the information ___ in the file.', a: 0, codes: ['countable'], opts: [
        { t: 'is', why: 'صح: غير معدود → مفرد.' },
        { t: 'are', why: 'غلط: مش جمع.' },
        { t: 'were', why: 'غلط: الزمن والفعل.' },
        { t: 'be', why: 'غلط.' }] },
      { q: 'We don’t have ___ time.', a: 0, codes: ['much_many'], opts: [
        { t: 'much', why: 'صح: time غير معدود + نفي.' },
        { t: 'many', why: 'غلط: many للمعدود.' },
        { t: 'a lot', why: 'غلط: في النفي بنستخدم much.' },
        { t: 'few', why: 'غلط: few للمعدود.' }] },
      { q: 'Can I give you ___?', a: 0, codes: ['countable'], opts: [
        { t: 'a piece of advice', why: 'صح: الطريقة الصح لعدّ غير المعدود.' },
        { t: 'an advice', why: 'غلط.' },
        { t: 'advices', why: 'غلط.' },
        { t: 'some advices', why: 'غلط.' }] }
    ]
  },
  {
    id: 'B2.7',
    title: 'I’ve finished it — التحديث اللي بيثبت شغلك',
    en: 'Present perfect for updates',
    goal: 'تبلّغ عن حالة الشغل بالـ present perfect من غير ما تحدد وقت.',
    codes: ['pp_past', 'since_for'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Where are we with the close?', ar: 'وصلنا فين في الإقفال؟' },
      { who: 'B', name: 'إنت', en: 'I finished the bank accounts.', ar: 'خلصت حسابات البنوك.' },
      { who: 'A', name: 'مديرك', en: 'Good. So what have you finished so far?', ar: 'كويس. يبقى إيه اللي خلصته لحد دلوقتي؟' },
      { who: 'B', name: 'إنت', en: 'I’ve finished the bank accounts. I haven’t done the suppliers yet.', ar: 'خلصت البنوك. لسه مخلصتش الموردين.' }
    ],
    rule: {
      kicker: '🎬 مشهد · تحديث في اجتماع',
      title: 'have + التصريف التالت = حالة دلوقتي',
      hook: 'لما تقول <b>I’ve finished</b>، بتقول حاجة أهم من «خلصت امبارح»: بتقول <b>خلصت ودلوقتي جاهز</b>. ده اللي المدير عايزه.',
      explain: 'في تحديثات الشغل، الـ present perfect هو الافتراضي: <b>I’ve sent it</b>، <b>we’ve reviewed the file</b>، <b>she hasn’t called yet</b>. مع <b>yet</b> (لسه) و<b>already</b> (خلاص) و<b>so far</b> (لحد دلوقتي) و<b>since/for</b>. الماضي البسيط لما تحدد وقت: <b>I sent it yesterday</b>.',
      notice: {
        q: '«I’ve sent it» / «I sent it yesterday» — الاتنين صح. إمتى تختار كل واحدة؟',
        a: 'الأولى لما الوقت مش مهم أو مش محدد (تحديث). التانية لما الوقت مهم (تثبيت واقعة بتاريخ).'
      },
      trap: '⚠️ الفخ: <b>I have sent it yesterday</b> غلط — لو قلت yesterday خلاص بقى ماضي بسيط.'
    },
    examples: [
      { en: 'I’ve finished the bank accounts.', ar: 'خلصت حسابات البنوك.' },
      { en: 'We haven’t received the statement yet.', ar: 'لسه مجاناش الكشف.' },
      { en: 'She’s worked here for three years.', ar: 'بقالها تلات سنين بتشتغل هنا.' },
      { en: 'I’ve already sent it to the client.', ar: 'بعتته للعميل خلاص.' }
    ],
    vocab: [
      { en: 'so far', ar: 'لحد دلوقتي' },
      { en: 'yet', ar: 'لسه' },
      { en: 'already', ar: 'خلاص' },
      { en: 'just', ar: 'لسه دلوقتي' },
      { en: 'close (the books)', ar: 'يقفل الحسابات' },
      { en: 'update', ar: 'تحديث' }
    ],
    phrases: [
      { en: 'I’ve done the first part — the rest is in progress.', ar: 'خلصت الجزء الأول — والباقي شغال.' },
      { en: 'Nothing has changed since Monday.', ar: 'مفيش حاجة اتغيرت من الاتنين.' },
      { en: 'Have you had a chance to look at it?', ar: 'لقيت فرصة تبص عليه؟' }
    ],
    shadow: [
      { en: 'I’ve finished the bank accounts.', ar: 'I’ve = /aɪv/ سريعة.' },
      { en: 'We haven’t received the statement yet.', ar: 'haven’t = /hævnt/.' }
    ],
    exercises: [
      { q: 'I ___ the bank accounts. What’s next?', a: 0, codes: ['pp_past'], opts: [
        { t: '’ve finished', why: 'صح: تحديث من غير وقت محدد.' },
        { t: 'finished', why: 'غلط: مش غلط نحويًا، بس التحديث بيطلب perfect.' },
        { t: 'finish', why: 'غلط: حاضر.' },
        { t: 'am finishing', why: 'غلط: لسه بتخلص.' }] },
      { q: 'We ___ the statement yet.', a: 0, codes: ['pp_past'], opts: [
        { t: 'haven’t received', why: 'صح: yet + perfect.' },
        { t: 'didn’t receive', why: 'غلط: yet مع perfect.' },
        { t: 'don’t receive', why: 'غلط.' },
        { t: 'haven’t receive', why: 'غلط: ناقص التصريف التالت.' }] },
      { q: 'She ___ here for three years.', a: 0, codes: ['since_for', 'pp_past'], opts: [
        { t: 'has worked', why: 'صح: for + مدة + مستمر.' },
        { t: 'works', why: 'غلط: مش بيقول المدة.' },
        { t: 'worked', why: 'غلط: بيقول إنها خلصت.' },
        { t: 'is working', why: 'غلط.' }] },
      { q: 'I’ve ___ sent it — you should have it now.', a: 0, codes: ['pp_past'], opts: [
        { t: 'already', why: 'صح: already مع perfect.' },
        { t: 'yet', why: 'غلط: yet للنفي والسؤال.' },
        { t: 'ago', why: 'غلط: ago مع الماضي.' },
        { t: 'since', why: 'غلط.' }] }
    ]
  },
  {
    id: 'B2.8',
    title: 'الاجتماع السريع — إيقاع ووصل',
    en: 'Fast meeting rhythm',
    goal: 'تفهم الاجتماع لما الناس بتتكلم طبيعي، وتتكلم بنفس الإيقاع.',
    codes: ['rhythm', 'linking', 'fast_listen'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'So whaddaya think — can we ship it Friday?', ar: 'إيه رأيك — نقدر نسلمها الجمعة؟' },
      { who: 'B', name: 'إنت', en: 'Sorry — what did you say?', ar: 'معلش — قلت إيه؟' },
      { who: 'A', name: 'مديرك', en: 'Can we ship it Friday?', ar: 'نقدر نسلمها الجمعة؟' },
      { who: 'B', name: 'إنت', en: 'Yes. We can ship it Friday.', ar: 'أيوه. نقدر نسلمها الجمعة.' }
    ],
    rule: {
      kicker: '🎬 مشهد · مشكلة سرعة مش كلمات',
      title: 'المتصل مش سريع — هو بياكل الكلمات الصغيرة',
      hook: '«What are you» بتطلع <b>whaddaya</b>. مش لأن الإنجليزي بيستعجل، لأن الكلمات الصغيرة بتتاكل والإيقاع بيدوس على الكبيرة.',
      explain: 'القاعدة: <b>الكلمات المهمة بتتنطق كاملة، والصغيرة بتتاكل</b>. going to → gonna · want to → wanna · what are you → whaddaya · did you → didja · I would have → I’d’ve · and → ’n’. والإيقاع: <b>I WANT to GO to the MEETing</b> — دوس على الكبيرة وسيب الصغيرة تمر.',
      notice: {
        q: 'قول «I want to go to the meeting» بطيء، وبعدين عادي. إيه اللي اختفى؟',
        a: 'الـ to اختفت لصوت /tə/ خفيف، وand بقت ’n’. الكلمات الكبيرة هي اللي فضلت واضحة.'
      },
      trap: '⚠️ الفخ: مش لازم تتكلم بسرعة عشان تبان native. لازم تتكلم <b>بإيقاع</b>. السرعة من غير إيقاع = كلام مش مفهوم.'
    },
    examples: [
      { en: 'Whaddaya think about the numbers?', ar: 'إيه رأيك في الأرقام؟' },
      { en: 'I’m gonna send it today.', ar: 'هبعتها النهاردة.' },
      { en: 'Didja get my email?', ar: 'وصلّك إيميلي؟' },
      { en: 'We shoulda checked it earlier.', ar: 'كان لازم راجعناها بدري.' }
    ],
    vocab: [
      { en: 'gonna', ar: 'going to' },
      { en: 'wanna', ar: 'want to' },
      { en: 'whaddaya', ar: 'what are you / what do you' },
      { en: 'didja', ar: 'did you' },
      { en: 'shoulda', ar: 'should have' },
      { en: '’n’', ar: 'and' }
    ],
    phrases: [
      { en: 'Whaddaya think?', ar: 'إيه رأيك؟' },
      { en: 'I’m gonna follow up on that.', ar: 'هتابع الموضوع ده.' },
      { en: 'Didja see the update?', ar: 'شفت التحديث؟' }
    ],
    shadow: [
      { en: 'What are you going to do about it?', ar: 'whaddaya gonna.' },
      { en: 'I would have called you if I had known.', ar: 'I’d’ve called you if I’d known.' }
    ],
    exercises: [
      { q: '«Whaddaya» =', a: 0, codes: ['linking'], opts: [
        { t: 'What are you / What do you', why: 'صح: حسب الجملة.' },
        { t: 'Where are you', why: 'غلط.' },
        { t: 'What did he', why: 'غلط.' },
        { t: 'Why do you', why: 'غلط.' }] },
      { q: '«I’d’ve called» =', a: 0, codes: ['linking'], opts: [
        { t: 'I would have called', why: 'صح: would + have → ’d’ve.' },
        { t: 'I had called', why: 'غلط: ناقص would.' },
        { t: 'I did call', why: 'غلط.' },
        { t: 'I could call', why: 'غلط.' }] },
      { q: 'في «I WANT to GO to the MEETing» النبر على:', a: 0, codes: ['rhythm'], opts: [
        { t: 'want, go, meeting', why: 'صح: الكلمات المهمة بس.' },
        { t: 'كل الكلمات', why: 'غلط: ده الإيقاع المسطح.' },
        { t: 'to, the', why: 'غلط: دي بتتاكل.' },
        { t: 'I, to, to', why: 'غلط.' }] },
      { q: 'أحسن طريقة تبان طبيعي:', a: 0, codes: ['rhythm', 'think_arabic'], opts: [
        { t: 'إيقاع مظبوط بسرعة عادية', why: 'صح: الإيقاع أهم من السرعة.' },
        { t: 'سرعة عالية من غير إيقاع', why: 'غلط: مش مفهوم.' },
        { t: 'كلمة كلمة ببطء', why: 'غلط: ده اللي بيبان مش native.' },
        { t: 'متصلة على طول', why: 'غلط: لازم تفهم الأول.' }] }
    ]
  }
]);
