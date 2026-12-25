/* ============================================================
   C2 — الدروس ١–٥
   ============================================================ */
window.LESSONS_C2 = (window.LESSONS_C2 || []).concat([
  {
    id: 'C2.1',
    title: 'اللي بيتقال بين السطور',
    en: 'Understatement and tone',
    goal: 'تفهم التلميح والنبرة، وتستخدم التهويل والتخفيف صح.',
    codes: ['small_talk', 'rhythm'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'So, the report — that was interesting.', ar: 'طيب، التقرير… كان مثير للاهتمام.' },
      { who: 'B', name: 'إنت', en: 'Thanks!', ar: 'شكرًا!' },
      { who: 'A', name: 'مديرك', en: 'Interesting as in… I have questions.', ar: 'مثير للاهتمام بمعنى… عندي أسئلة.' },
      { who: 'B', name: 'إنت', en: 'Understood — it needs work.', ar: 'فهمت — محتاج شغل.' }
    ],
    rule: {
      kicker: '🎬 مشهد · «interesting» مش مدح',
      title: 'الإنجليزي بيقول الحاجة الصعبة بلطف — واللطف مش موافقة',
      hook: '«That’s interesting» في اجتماع شغل غالبًا معناها «مش مقتنع». C2 مش كلمات أصعب — C2 إنك تسمع اللي مش متقال.',
      explain: 'علامات التخفيف: <b>a bit</b> · <b>slightly</b> · <b>not entirely</b> · <b>I have one or two questions</b> (يعني مشاكل). وعلامات التهويل: <b>absolutely</b> · <b>by far</b>. والتلميح: <b>It might be worth revisiting</b> = غيّرها. اللي بيميز C2 هو إنك ترد على <b>المعنى</b> مش على الكلمة.',
      notice: {
        q: '«That’s one way to do it» — مدح ولا نقد؟',
        a: 'غالبًا نقد مهذب: يعني «فيه طرق أحسن». الرد الصح: تسأل «Would you do it differently?» بدل ما تشكر.'
      },
      trap: '⚠️ الفخ: «Quite good» في البريطاني معناها «مقبول» مش «ممتاز». في الأمريكي «quite good» أقوى شوية. عشان كده الأكسنت اللي بتختاره بيفرق في الفهم.'
    },
    examples: [
      { en: 'It might be worth revisiting the assumptions.', ar: 'ممكن يستاهل نرجع للافتراضات.' },
      { en: 'I have one or two questions about the numbers.', ar: 'عندي سؤال أو اتنين عن الأرقام.' },
      { en: 'That’s one way to do it.', ar: 'دي طريقة من الطرق.' }
    ],
    vocab: [
      { en: 'worth revisiting', ar: 'يستاهل مراجعة' },
      { en: 'a bit', ar: 'شوية' },
      { en: 'not entirely', ar: 'مش بالكامل' },
      { en: 'by far', ar: 'بفارق كبير' }
    ],
    phrases: [
      { en: 'Would you do it differently?', ar: 'كنت هتعملها بشكل تاني؟' },
      { en: 'I’m not entirely convinced.', ar: 'مش مقتنع بالكامل.' }
    ],
    shadow: [
      { en: 'It might be worth revisiting the assumptions.', ar: 'might be = /maɪt bi/.' },
      { en: 'I’m not entirely convinced.', ar: 'النبر على entirely.' }
    ],
    exercises: [
      { q: '«I have one or two questions» في اجتماع معناها غالبًا:', a: 0, codes: ['small_talk'], opts: [
        { t: 'فيه مشاكل محتاجة مراجعة', why: 'صح: تخفيف مهذب.' },
        { t: 'سؤال واحد بس', why: 'غلط: ترجمة حرفية.' },
        { t: 'موافق تمامًا', why: 'غلط.' },
        { t: 'مش فاهم', why: 'غلط.' }] },
      { q: 'أفضل رد على نقد غير مباشر:', a: 0, codes: ['small_talk'], opts: [
        { t: 'Would you do it differently? I’d like your view.', why: 'صح: بيفتح النقاش.' },
        { t: 'Thanks!', why: 'غلط: مدح مش مكانه.' },
        { t: 'No it’s fine.', why: 'غلط: دفاعي.' },
        { t: 'Okay.', why: 'غلط: قافل.' }] },
      { q: '«not entirely» معناها:', a: 0, codes: ['word_choice'], opts: [
        { t: 'مش بالكامل', why: 'صح.' },
        { t: 'مش خالص', why: 'غلط: دي not at all.' },
        { t: 'تمامًا', why: 'غلط.' },
        { t: 'تقريبًا', why: 'غلط.' }] }
    ]
  },
  {
    id: 'C2.2',
    title: 'ballpark figure — تعبيرات الشغل',
    en: 'Workplace idioms',
    goal: 'تفهم وتستخدم التعبيرات اللي بتسمعها في كل مكالمة.',
    codes: ['phrasal', 'word_choice'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Give me a ballpark figure.', ar: 'اديني رقم تقريبي.' },
      { who: 'B', name: 'إنت', en: 'A ballpark…?', ar: 'ملعب كرة…؟' },
      { who: 'A', name: 'مديرك', en: 'A rough number. Order of magnitude.', ar: 'رقم تقريبي. مش دقيق.' },
      { who: 'B', name: 'إنت', en: 'Around 40k, ballpark.', ar: 'حوالي ٤٠ ألف تقريبًا.' }
    ],
    rule: {
      kicker: '🎬 مشهد · تعبير بيوقف الفهم',
      title: 'تعبيرات الشغل بتتفهم كوحدة',
      hook: 'لو ترجمت كلمة كلمة، «ballpark figure» تبقى «شكل ملعب». المعنى الحقيقي: رقم تقريبي.',
      explain: 'الأساسية: <b>ballpark figure</b> (رقم تقريبي) · <b>on the same page</b> (متفقين) · <b>circle back</b> (نرجع للموضوع) · <b>touch base</b> (نتواصل بسرعة) · <b>bandwidth</b> (وقت/طاقة) · <b>low-hanging fruit</b> (أسهل مكاسب) · <b>move the needle</b> (يعمل فرق حقيقي).',
      notice: {
        q: '«Let’s circle back» — يعني نرجع للموضوع، ولا نلف ونرجع لنفس المكان؟',
        a: 'المعنى: نأجّل الموضوع ونرجعه بعدين. مش حركة، ده اتفاق على التأجيل.'
      },
      trap: '⚠️ الفخ: متستخدمش التعبيرات دي أكتر من اللازم. تعبير في مكانه = محترف. عشرة في فقرة = متكلف.'
    },
    examples: [
      { en: 'Can you give me a ballpark figure?', ar: 'تقدر تديني رقم تقريبي؟' },
      { en: 'Let’s make sure we’re on the same page.', ar: 'خلينا نتأكد إننا متفقين.' },
      { en: 'I’ll circle back on that tomorrow.', ar: 'هرجع للموضوع ده بكرة.' }
    ],
    vocab: [
      { en: 'ballpark figure', ar: 'رقم تقريبي' },
      { en: 'on the same page', ar: 'متفقين' },
      { en: 'circle back', ar: 'نرجع للموضوع' },
      { en: 'bandwidth', ar: 'وقت وطاقة' }
    ],
    phrases: [
      { en: 'I don’t have the bandwidth this week.', ar: 'معنديش وقت الأسبوع ده.' },
      { en: 'That’s low-hanging fruit.', ar: 'دي أسهل حاجة نكسبها.' }
    ],
    shadow: [
      { en: 'Can you give me a ballpark figure?', ar: 'ballpark = /ˈbɔːlˌpɑːrk/.' },
      { en: 'Let’s make sure we’re on the same page.', ar: 'on the same page.' }
    ],
    exercises: [
      { q: '«ballpark figure» =', a: 0, codes: ['word_choice'], opts: [
        { t: 'رقم تقريبي', why: 'صح.' },
        { t: 'رقم نهائي', why: 'غلط.' },
        { t: 'شكل ملعب', why: 'غلط: ترجمة حرفية.' },
        { t: 'رقم سري', why: 'غلط.' }] },
      { q: '«I don’t have the bandwidth» معناها:', a: 0, codes: ['word_choice'], opts: [
        { t: 'معنديش وقت/طاقة', why: 'صح.' },
        { t: 'النت ضعيف', why: 'غلط.' },
        { t: 'مش فاهم', why: 'غلط.' },
        { t: 'مش موافق', why: 'غلط.' }] },
      { q: '«Let’s circle back» =', a: 0, codes: ['phrasal'], opts: [
        { t: 'نرجع للموضوع بعدين', why: 'صح.' },
        { t: 'نلف ونرجع', why: 'غلط.' },
        { t: 'نلغي الموضوع', why: 'غلط.' },
        { t: 'نبدأ من الأول', why: 'غلط.' }] }
    ]
  },
  {
    id: 'C2.3',
    title: 'سرعة المتحدث الأصلي',
    en: 'Native-speed listening',
    goal: 'تفهم إنجليزي سريع بأكسنتات مختلفة.',
    codes: ['fast_listen', 'linking', 'rhythm'],
    scene: [
      { who: 'A', name: 'في بودكاست', en: 'I mean, the thing about forecasts is they’re always wrong, right? So you build in a buffer.', ar: 'أعني، حكاية التوقعات إنها دايمًا غلط، صح؟ فبتحط هامش.' },
      { who: 'B', name: 'إنت', en: '…', ar: '' },
      { who: 'A', name: 'في بودكاست', en: 'You add a cushion. A margin.', ar: 'بتضيف هامش أمان.' },
      { who: 'B', name: 'إنت', en: 'Got it — you build in a buffer.', ar: 'فهمت — بتحط هامش.' }
    ],
    rule: {
      kicker: '🎬 مشهد · مش الكلمات — الكتل',
      title: 'خد الكتلة، فكّها، وبعدين اسمع تاني',
      hook: 'لما تفوتك كتلة، متوقفش. كمّل، وخد المعنى من اللي بعدها. الرجوع بيحصل بعد ما تخلص.',
      explain: 'استراتيجية الاستماع للمتقدم: (١) اسمع مرة كاملة من غير توقف وخد الفكرة العامة. (٢) اسمع تاني وانت بتدور على الأسماء والأرقام. (٣) اسمع تالت مرة مع النص. الكتل اللي بتسمعها: <b>I mean</b> · <b>the thing about… is</b> · <b>build in a buffer</b>.',
      notice: {
        q: 'ليه «the thing about forecasts is» بتطلع كلمة واحدة؟',
        a: 'لأن الكلمات الصغيرة (about, is) بتتاكل، والنبر بيدوس على thing وforecasts. الكتلة بتتبني حوالين الكلمات القوية.'
      },
      trap: '⚠️ الفخ: متدربش على سرعة عالية قبل ما تفهم العادية. الفهم الأول، السرعة بعدين.'
    },
    examples: [
      { en: 'The thing about forecasts is they’re always wrong.', ar: 'حكاية التوقعات إنها دايمًا غلط.' },
      { en: 'You build in a buffer.', ar: 'بتحط هامش أمان.' },
      { en: 'I mean, it is what it is.', ar: 'يعني، هو كده خلاص.' }
    ],
    vocab: [
      { en: 'build in a buffer', ar: 'يحط هامش أمان' },
      { en: 'I mean', ar: 'يعني' },
      { en: 'it is what it is', ar: 'هو كده خلاص' },
      { en: 'at the end of the day', ar: 'في الآخر' }
    ],
    phrases: [
      { en: 'Sorry, I missed that — could you repeat the last part?', ar: 'معلش فاتتني — تعيد الجزء الأخير؟' },
      { en: 'So, in short, you’re saying…', ar: 'يعني باختصار بتقول…' }
    ],
    shadow: [
      { en: 'The thing about forecasts is they’re always wrong.', ar: 'كتلة واحدة.' },
      { en: 'You build in a buffer.', ar: 'build-in-a.' }
    ],
    exercises: [
      { q: 'أحسن استراتيجية لما تفوتك كتلة:', a: 0, codes: ['fast_listen'], opts: [
        { t: 'كمّل وخد المعنى من السياق', why: 'صح: التوقف بيخرب الباقي.' },
        { t: 'توقف وارجع كل مرة', why: 'غلط.' },
        { t: 'تسأل عن كل كلمة', why: 'غلط.' },
        { t: 'تبطل تسمع', why: 'غلط.' }] },
      { q: '«build in a buffer» =', a: 0, codes: ['word_choice'], opts: [
        { t: 'يحط هامش أمان', why: 'صح.' },
        { t: 'يبني مخزن', why: 'غلط: حرفي.' },
        { t: 'يلغي الخطة', why: 'غلط.' },
        { t: 'يزود السعر', why: 'غلط.' }] },
      { q: '«it is what it is» معناها:', a: 0, codes: ['word_choice'], opts: [
        { t: 'هو كده خلاص — مفيش تغيير', why: 'صح.' },
        { t: 'هو اللي هو', why: 'غلط.' },
        { t: 'مش عارف', why: 'غلط.' },
        { t: 'أنا موافق', why: 'غلط.' }] }
    ]
  },
  {
    id: 'C2.4',
    title: 'الدقة — the والجمع والعدد',
    en: 'Precision with articles',
    goal: 'تتحكم في the والجمع والكلام العام بدقة C2.',
    codes: ['art', 'art_extra', 'countable'],
    scene: [
      { who: 'A', name: 'محرر التقرير', en: 'The revenue grew. Revenue grew.', ar: 'الإيرادات زادت. إيرادات زادت.' },
      { who: 'B', name: 'إنت', en: 'What’s the difference?', ar: 'إيه الفرق؟' },
      { who: 'A', name: 'محرر التقرير', en: '“The revenue” is the money we already named. “Revenue” is the concept.', ar: '«الإيرادات» الفلوس اللي اتكلمنا عنها. «إيرادات» المفهوم نفسه.' },
      { who: 'B', name: 'إنت', en: 'So one is specific, one is general.', ar: 'يعني واحدة محددة وواحدة عامة.' }
    ],
    rule: {
      kicker: '🎬 مشهد · محرر بيصحح سطر',
      title: 'the للحيّز المحدد، والفراغ للكلام العام',
      hook: 'في C2 الغلطة مش في القاعدة — في <b>الحيّز</b>. نفس الاسم بيتغير معناه بأداة واحدة.',
      explain: 'عام: <b>Revenue grew</b> · <b>Inflation is falling</b> · <b>Managers need data</b>. محدد: <b>The revenue from Egypt grew</b> · <b>The managers in this team</b>. ولما تتكلم عن نوع كامل: <b>The accountant is now a strategist</b> (المفرد بيمثل النوع). والعدد: <b>a number of clients are</b> (جمع) ≠ <b>the number of clients is</b> (مفرد).',
      notice: {
        q: '«A number of clients are waiting» / «The number of clients is growing» — ليه الفعل اتغير؟',
        a: 'a number of = كتير (جمع). the number of = العدد نفسه (مفرد). كلمة واحدة بتقلب الفعل.'
      },
      trap: '⚠️ الفخ: <b>the</b> قبل الجمع في الكلام العام غلط شائع: The clients want better service → Clients want better service (لو بتتكلم عن العملاء عمومًا).'
    },
    examples: [
      { en: 'Revenue grew by 8% this quarter.', ar: 'الإيرادات زادت ٨٪ الربع ده.' },
      { en: 'The revenue from Egypt grew.', ar: 'الإيرادات اللي من مصر زادت.' },
      { en: 'A number of clients are waiting.', ar: 'عدد من العملاء مستنيين.' }
    ],
    vocab: [
      { en: 'revenue', ar: 'الإيرادات' },
      { en: 'a number of', ar: 'عدد من (جمع)' },
      { en: 'the number of', ar: 'عدد الـ (مفرد)' },
      { en: 'in general', ar: 'بشكل عام' }
    ],
    phrases: [
      { en: 'In general, clients prefer email.', ar: 'بشكل عام، العملاء بيفضلوا الإيميل.' },
      { en: 'The data we received is incomplete.', ar: 'البيانات اللي وصلتنا ناقصة.' }
    ],
    shadow: [
      { en: 'Revenue grew by 8% this quarter.', ar: 'من غير the.' },
      { en: 'A number of clients are waiting.', ar: 'are مش is.' }
    ],
    exercises: [
      { q: '___ grew by 8% this quarter.', a: 0, codes: ['art_extra'], opts: [
        { t: 'Revenue', why: 'صح: كلام عام.' },
        { t: 'The revenue', why: 'غلط: مش محدد.' },
        { t: 'A revenue', why: 'غلط: غير معدود.' },
        { t: 'The revenues', why: 'غلط: تغير المعنى.' }] },
      { q: 'A number of clients ___ waiting.', a: 0, codes: ['countable'], opts: [
        { t: 'are', why: 'صح: a number of = جمع.' },
        { t: 'is', why: 'غلط: دي the number of.' },
        { t: 'was', why: 'غلط.' },
        { t: 'has', why: 'غلط.' }] },
      { q: 'The data we received ___ incomplete.', a: 0, codes: ['countable'], opts: [
        { t: 'is', why: 'صح: data في الشغل الحديث غير معدود.' },
        { t: 'are', why: 'غلط: مقبول عند بعض الناس بس الأفضل is.' },
        { t: 'were', why: 'غلط: الزمن.' },
        { t: 'have', why: 'غلط.' }] }
    ]
  },
  {
    id: 'C2.5',
    title: 'الإقناع — إنك تغيّر رأي حد',
    en: 'Persuasion',
    goal: 'تبني حجة تقنع، مش حجة تكسب.',
    codes: ['think_arabic', 'formal_email', 'small_talk'],
    scene: [
      { who: 'A', name: 'المدير المالي', en: 'We’re not approving the hire.', ar: 'مش هنوافق على التعيين.' },
      { who: 'B', name: 'إنت', en: 'You are wrong — we need it.', ar: 'انت غلط — إحنا محتاجينه.' },
      { who: 'A', name: 'المدير المالي', en: 'That’s not an argument.', ar: 'دي مش حجة.' },
      { who: 'B', name: 'إنت', en: 'Fair. If we don’t hire, the close takes nine days instead of five — that’s two days of delay every month.', ar: 'معقول. لو مش عيّنا، الإقفال هياخد ٩ أيام بدل ٥ — يعني يومين تأخير كل شهر.' }
    ],
    rule: {
      kicker: '🎬 مشهد · حجة بدل صراخ',
      title: 'بنية الإقناع: موقف + دليل + تكلفة التقاعس',
      hook: 'الإقناع مش صوت أعلى. هو إنك تحط الرقم اللي يخلي الطرف التاني يشوف الخسارة بنفسه.',
      explain: 'البنية: (١) <b>الموقف</b> في جملة. (٢) <b>الدليل</b> برقم. (٣) <b>تكلفة عدم العمل</b> (cost of inaction). (٤) <b>طلب محدد</b>: <b>What would it take for you to approve it?</b> — وده بيحوّل الخلاف لسؤال عملي.',
      notice: {
        q: '«What would it take?» — ليه دي أقوى من «Please approve it»؟',
        a: 'لأنها بتنقل الطرف التاني من موقع الرفض لموقع الشرط: هو هيقول إيه اللي ناقص. وده أول خطوة للاتفاق.'
      },
      trap: '⚠️ الفخ: الدليل الضعيف بيضعف موقفك. رقم واحد دقيق أقوى من خمس جمل عامة.'
    },
    examples: [
      { en: 'The close takes nine days instead of five.', ar: 'الإقفال بياخد ٩ أيام بدل ٥.' },
      { en: 'What would it take for you to approve it?', ar: 'إيه اللي محتاجه عشان توافق؟' },
      { en: 'If we wait a quarter, the cost doubles.', ar: 'لو استنينا ربع، التكلفة هتتضاعف.' }
    ],
    vocab: [
      { en: 'cost of inaction', ar: 'تكلفة عدم التحرك' },
      { en: 'what would it take', ar: 'إيه اللي محتاج' },
      { en: 'the case for', ar: 'الحجة لصالح' },
      { en: 'bottom line', ar: 'المحصلة النهائية' }
    ],
    phrases: [
      { en: 'The bottom line is we lose two days a month.', ar: 'المحصلة إننا بنخسر يومين في الشهر.' },
      { en: 'Let me put the numbers in front of you.', ar: 'خليني أحط الأرقام قدامك.' }
    ],
    shadow: [
      { en: 'What would it take for you to approve it?', ar: 'what-would-it-take.' },
      { en: 'The bottom line is we lose two days a month.', ar: 'bottom line.' }
    ],
    exercises: [
      { q: 'أقوى حجة في اجتماع:', a: 0, codes: ['small_talk'], opts: [
        { t: 'If we don’t hire, the close takes 9 days instead of 5.', why: 'صح: رقم + تكلفة.' },
        { t: 'We really need it.', why: 'غلط: بدون دليل.' },
        { t: 'Everyone agrees with me.', why: 'غلط.' },
        { t: 'You’re wrong.', why: 'غلط: هجوم.' }] },
      { q: '«What would it take?» الغرض منها:', a: 0, codes: ['small_talk'], opts: [
        { t: 'تحويل الرفض لشرط واضح', why: 'صح.' },
        { t: 'الاستسلام', why: 'غلط.' },
        { t: 'الضغط', why: 'غلط.' },
        { t: 'المجاملة', why: 'غلط.' }] },
      { q: '«the bottom line» =', a: 0, codes: ['word_choice'], opts: [
        { t: 'المحصلة النهائية', why: 'صح.' },
        { t: 'آخر سطر', why: 'غلط: حرفي.' },
        { t: 'الربح', why: 'غلط.' },
        { t: 'الخسارة', why: 'غلط.' }] }
    ]
  }
]);
