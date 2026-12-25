/* ============================================================
   B1 — الدروس ٥–٨
   ============================================================ */
window.LESSONS_B1 = (window.LESSONS_B1 || []).concat([
  {
    id: 'B1.5',
    title: 'Where you are from? — ترتيب السؤال',
    en: 'Question word order',
    goal: 'تسأل سؤال صح، من غير ما تقلب الكلمات غلط.',
    codes: ['word_q', 'be_do'],
    scene: [
      { who: 'A', name: 'على التليفون', en: 'Good morning, Delta Trading.', ar: 'صباح الخير، دلتا تريدنج.' },
      { who: 'B', name: 'إنت', en: 'Hi. Where you are from?', ar: 'أهلاً. انت منين؟' },
      { who: 'A', name: 'على التليفون', en: 'Sorry — where am I from?', ar: 'معلش — أنا منين؟' },
      { who: 'B', name: 'إنت', en: 'Where are you from?', ar: 'انت منين؟' }
    ],
    rule: {
      kicker: '🎬 مشهد · أول ١٠ ثواني في مكالمة',
      title: 'كلمة سؤال + مساعد + فاعل + فعل',
      hook: 'في العربي السؤال بنفس ترتيب الجملة: «انت منين؟». في الإنجليزي لازم تقلب: <b>Where are you from?</b> — الفعل المساعد بيقف قبل الفاعل.',
      explain: 'في سؤال فيه <b>be</b>: Where <b>are</b> you…? / Why <b>is</b> he…? في سؤال فيه فعل عادي: Where <b>do</b> you work? / What <b>does</b> she need? / When <b>did</b> they call? الـ do/does/did هي اللي بتحمل الزمن، فالفعل بيرجع مصدر.',
      notice: {
        q: '«Do you work here?» و«Are you working here?» — إيه الفرق؟',
        a: 'الأولى عن شغلك بشكل عام (حاضر بسيط). التانية عن اللحظة دي أو فترة مؤقتة (حاضر مستمر). الاتنين سؤال صح، بس المعنى مختلف.'
      },
      trap: '⚠️ الفخ: بعد do/does/did الفعل بيرجع مصدر من غير -s ومن غير ماضي: <b>Did you sent it?</b> غلط → <b>Did you send it?</b>'
    },
    examples: [
      { en: 'Where do you work?', ar: 'بتشتغل فين؟' },
      { en: 'What does she need from us?', ar: 'محتاجة مننا إيه؟' },
      { en: 'When did they send the invoice?', ar: 'بعتوا الفاتورة إمتى؟' },
      { en: 'Why are you calling?', ar: 'بتتصل ليه؟' }
    ],
    vocab: [
      { en: 'How much', ar: 'قد إيه (غير معدود)' },
      { en: 'How many', ar: 'كام (معدود)' },
      { en: 'Which', ar: 'أنهي' },
      { en: 'Who', ar: 'مين' },
      { en: 'Whose', ar: 'بتاع مين' },
      { en: 'How long', ar: 'قد إيه (مدة)' }
    ],
    phrases: [
      { en: 'Could you tell me where the office is?', ar: 'تقدر تقولي المكتب فين؟' },
      { en: 'How long have you worked there?', ar: 'بقالك قد إيه بتشتغل هناك؟' },
      { en: 'Who approved this payment?', ar: 'مين اللي وافق على الدفع ده؟' }
    ],
    shadow: [
      { en: 'Where do you work?', ar: 'Do قبل you.' },
      { en: 'When did they send the invoice?', ar: 'did + مصدر.' },
      { en: 'Could you tell me where the office is?', ar: 'سؤال مؤدب — الترتيب بيرجع عادي بعد tell me.' }
    ],
    exercises: [
      { q: 'Which question is correct?', a: 0, codes: ['word_q'], opts: [
        { t: 'Where do you work?', why: 'صح: do قبل الفاعل.' },
        { t: 'Where you work?', why: 'غلط: ناقص do وترتيب عربي.' },
        { t: 'Where you are working?', why: 'غلط: ناقص are قبل الفاعل.' },
        { t: 'Where do you working?', why: 'غلط: بعد do الفعل مصدر.' }] },
      { q: 'When ___ the invoice?', a: 0, codes: ['word_q', 'pp_past'], opts: [
        { t: 'did they send', why: 'صح: did + فاعل + مصدر.' },
        { t: 'they sent', why: 'غلط: ناقص did والترتيب.' },
        { t: 'did they sent', why: 'غلط: بعد did الفعل مصدر.' },
        { t: 'they did send', why: 'غلط: الترتيب مقلوب.' }] },
      { q: '___ need from us?', a: 0, codes: ['word_q', 's3'], opts: [
        { t: 'What does she', why: 'صح: does + فاعل + مصدر.' },
        { t: 'What she does', why: 'غلط: الترتيب.' },
        { t: 'What do she', why: 'غلط: مع she بنقول does.' },
        { t: 'What she need', why: 'غلط: ناقص does.' }] },
      { q: 'Which is correct?', a: 0, codes: ['word_q'], opts: [
        { t: 'How long have you worked there?', why: 'صح: have قبل الفاعل.' },
        { t: 'How long you have worked there?', why: 'غلط: الترتيب.' },
        { t: 'How long you worked there?', why: 'غلط: ناقص have.' },
        { t: 'How long have you work there?', why: 'غلط: بعد have التصريف التالت.' }] },
      { q: 'Could you tell me ___?', a: 0, codes: ['word_q'], opts: [
        { t: 'where the office is', why: 'صح: بعد tell me الجملة بترجع ترتيبها العادي.' },
        { t: 'where is the office', why: 'غلط: القلب بيحصل في السؤال المباشر بس.' },
        { t: 'where does the office', why: 'غلط: مش محتاج does هنا.' },
        { t: 'where the office', why: 'غلط: ناقص الفعل.' }] }
    ]
  },
  {
    id: 'B1.6',
    title: 'three ولا tree؟ — th و p',
    en: 'th and p',
    goal: 'تنطق الصوتين اللي مش موجودين في العربي.',
    codes: ['th', 'pb'],
    scene: [
      { who: 'A', name: 'البارِستا', en: 'How many?', ar: 'كام واحد؟' },
      { who: 'B', name: 'إنت', en: 'Tree coffee, please.', ar: 'تلات قهوات لو سمحت.' },
      { who: 'A', name: 'البارِستا', en: 'Three?', ar: 'تلاتة؟' },
      { who: 'B', name: 'إنت', en: 'Yes — three. Sorry.', ar: 'أيوه — three. آسف.' }
    ],
    rule: {
      kicker: '🎬 مشهد · في الكافيه',
      title: 'اللسان بين السناني — والـ p بهوا',
      hook: 'البارِستا سمع «tree» — شجرة. الفرق بين three وtree حرف واحد، بس مكان اللسان كله.',
      explain: '<b>th</b> صوت مش موجود في العربي: طرف اللسان بيطلع بين السنان الأمامية. /θ/ زي <b>think, three, month</b> (هوا بس)، و/ð/ زي <b>this, that, other</b> (فيه صوت). و<b>p</b> كمان مش موجود في العربي، فبيتحول لـ b: <b>pen</b> بتبقى <b>Ben</b>. الحل مش «انطق أصعب» — الحل إنك تحس بمكان اللسان والشفتين.',
      notice: {
        q: 'قول «sink» وبعدين «think». إيه اللي اتغير؟',
        a: 'في sink اللسان جوّه، وفي think اللسان طلع بين السنان. نفس الهوا، مكان مختلف — وده اللي بيغير الكلمة.'
      },
      trap: '⚠️ الفخ: الكلمات اللي فيها th + s في الآخر: <b>months</b>، <b>sixths</b>. هنا th بتفضل موجودة ومش بتتحول لـ s.'
    },
    examples: [
      { en: 'Three things, please.', ar: 'تلات حاجات لو سمحت.' },
      { en: 'I think this is the third one.', ar: 'أظن ده التالت.' },
      { en: 'Please pay the bill.', ar: 'ادفع الفاتورة لو سمحت.' },
      { en: 'The project starts in April.', ar: 'المشروع بيبدأ في إبريل.' }
    ],
    vocab: [
      { en: 'think', ipa: '/θɪŋk/', ar: 'يفكر / يظن' },
      { en: 'three', ipa: '/θriː/', ar: 'تلاتة' },
      { en: 'month', ipa: '/mʌnθ/', ar: 'شهر' },
      { en: 'this', ipa: '/ðɪs/', ar: 'ده' },
      { en: 'pay', ipa: '/peɪ/', ar: 'يدفع' },
      { en: 'please', ipa: '/pliːz/', ar: 'لو سمحت' }
    ],
    phrases: [
      { en: 'I think the third one is better.', ar: 'أظن التالت أحسن.' },
      { en: 'Please put it on my desk.', ar: 'حطه على مكتبي لو سمحت.' },
      { en: 'Thank you for your help.', ar: 'شكرًا على مساعدتك.' }
    ],
    shadow: [
      { en: 'Three things, please.', ar: 'th + p في جملة قصيرة.' },
      { en: 'I think this is the third one.', ar: 'أربع th — واحدة مسموعة وواحدة فيها صوت.' },
      { en: 'Please pay the bill.', ar: 'p في البداية والنهاية.' }
    ],
    exercises: [
      { q: 'أي كلمة فيها صوت /θ/ زي think؟', a: 0, codes: ['th'], opts: [
        { t: 'three', why: 'صح: th مسموعة زي think.' },
        { t: 'tree', why: 'غلط: ده /t/ + r، مش th.' },
        { t: 'free', why: 'غلط: /f/ — شفة على سن، مش لسان بين سنان.' },
        { t: 'see', why: 'غلط: /s/ من غير th.' }] },
      { q: 'أي جملة نطقها صح؟', a: 0, codes: ['pb'], opts: [
        { t: 'Please pay the bill.', why: 'صح: p في please وpay — بهوا من الشفتين.' },
        { t: 'Blease bay the bill.', why: 'غلط: p اتحولت لـ b.' },
        { t: 'Please pay the bill (بنطق v).', why: 'غلط: p مش v.' },
        { t: 'Pleaze pay the bill.', why: 'غلط: please نهايتها /z/ مش /s/ — دي مش مشكلة p بس.' }] },
      { q: '«this» بتتنطق بـ:', a: 0, codes: ['th'], opts: [
        { t: '/ð/ — th فيها صوت', why: 'صح: this, that, those كلها /ð/.' },
        { t: '/z/ زي zis', why: 'غلط: z مش موجودة فيها.' },
        { t: '/d/ زي dis', why: 'غلط: d مش th.' },
        { t: '/s/ زي sis', why: 'غلط: /s/ للكلمات زي think.' }] },
      { q: 'الكلمة اللي فيها /p/ مش /b/:', a: 0, codes: ['pb'], opts: [
        { t: 'project', why: 'صح: /pr/ — p بهوا.' },
        { t: 'brown', why: 'غلط: دي b.' },
        { t: 'branch', why: 'غلط: b.' },
        { t: 'balance', why: 'غلط: b.' }] },
      { q: 'إزاي تنطق months؟', a: 0, codes: ['th', 'clusters'], opts: [
        { t: 'mʌnθs — th وبعدها s', why: 'صح: الصوتين موجودين، مفيش حركة بينهم.' },
        { t: 'mʌnθɪz', why: 'غلط: زوّدت حركة.' },
        { t: 'mʌns', why: 'غلط: شلت th خالص.' },
        { t: 'mʌnts', why: 'غلط: th بقت t.' }] }
    ]
  },
  {
    id: 'B1.7',
    title: 'I call yesterday — النهايات اللي بتسقط',
    en: 'Final -ed and -s',
    goal: 'تسمّع نهاية الفعل والجمع، وتعرف إنها ٣ أصوات مش صوت واحد.',
    codes: ['ed', 'final_s'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Did you call the client?', ar: 'اتصلت بالعميل؟' },
      { who: 'B', name: 'إنت', en: 'Yes, I call yesterday.', ar: 'أيوه، اتصلت امبارح.' },
      { who: 'A', name: 'مديرك', en: 'You called. Good.', ar: 'اتصلت. تمام.' },
      { who: 'B', name: 'إنت', en: 'Called. I called.', ar: 'اتصلت.' }
    ],
    rule: {
      kicker: '😅 غلطة · النهاية بتسقط',
      title: '-ed و-s ليهم ٣ أصوات، والنهاية هي المعنى',
      hook: '«I call yesterday» — مديرك فهمك، بس ودن الإنجليزي سمعت حاضر مش ماضي. النهاية مش زينة، دي الزمن نفسه.',
      explain: '<b>-ed</b>: بعد صوت مهموس (p, k, s, sh, ch, f) → /t/: <b>worked, asked, finished</b>. بعد صوت مجهور (b, g, v, z, l, m, n, r + الحركات) → /d/: <b>called, played, moved</b>. بعد t أو d → /ɪd/: <b>wanted, needed, started</b>. و<b>-s</b> نفس الحكاية: /s/ بعد المهموس (works)، /z/ بعد المجهور (goes, sends)، /ɪz/ بعد s, z, sh, ch, x (boxes).',
      notice: {
        q: '«worked» / «played» / «wanted» — ليه التلاتة مختلفين في النهاية؟',
        a: 'على حسب الصوت اللي قبل النهاية. لو قبله مهموس، النهاية مهموسة /t/. لو قبله مجهور، بتبقى /d/. لو قبله t/d، محتاجة حركة صغيرة /ɪd/ عشان تنطق أصلاً.'
      },
      trap: '⚠️ الفخ: <b>I called yesterday</b> (مش call). و<b>three clients</b> (مش client). ولما تضيف -s لجمع، الكلمة بتطول شوية — متسقطهاش عشان تخلص بسرعة.'
    },
    examples: [
      { en: 'I called the client yesterday.', ar: 'اتصلت بالعميل امبارح.' },
      { en: 'We worked on the file all night.', ar: 'اشتغلنا على الملف طول الليل.' },
      { en: 'She started the report on Monday.', ar: 'بدأت التقرير يوم الاتنين.' },
      { en: 'They sent three reports.', ar: 'بعتوا تلات تقارير.' }
    ],
    vocab: [
      { en: 'called', ipa: '/kɔːld/', ar: 'اتصل' },
      { en: 'worked', ipa: '/wɜːrkt/', ar: 'اشتغل' },
      { en: 'started', ipa: '/ˈstɑːrtɪd/', ar: 'بدأ' },
      { en: 'clients', ipa: '/ˈklaɪənts/', ar: 'عملاء' },
      { en: 'boxes', ipa: '/ˈbɑːksɪz/', ar: 'صناديق' },
      { en: 'finished', ipa: '/ˈfɪnɪʃt/', ar: 'خلّص' }
    ],
    phrases: [
      { en: 'I called them twice.', ar: 'اتصلت بيهم مرتين.' },
      { en: 'We finished the report on time.', ar: 'خلّصنا التقرير في الوقت.' },
      { en: 'She sent the files this morning.', ar: 'بعتت الملفات الصبح.' }
    ],
    shadow: [
      { en: 'I called the client yesterday.', ar: 'called = /d/.' },
      { en: 'We worked on the file all night.', ar: 'worked = /t/.' },
      { en: 'She started the report on Monday.', ar: 'started = /ɪd/.' }
    ],
    exercises: [
      { q: 'I ___ the client yesterday.', a: 0, codes: ['ed', 'past_irr'], opts: [
        { t: 'called', why: 'صح: ماضي + النهاية /d/.' },
        { t: 'call', why: 'غلط: ده حاضر. yesterday بيطلب ماضي.' },
        { t: 'calling', why: 'غلط: محتاج was قبلها.' },
        { t: 'call did', why: 'غلط: تركيب مش موجود.' }] },
      { q: '«worked» النهاية بتتنطق:', a: 0, codes: ['ed'], opts: [
        { t: '/t/ — مهموسة', why: 'صح: k مهموس، فالنهاية /t/.' },
        { t: '/d/', why: 'غلط: /d/ بعد الأصوات المجهورة.' },
        { t: '/ɪd/', why: 'غلط: /ɪd/ بعد t أو d بس.' },
        { t: '/ed/ كاملة', why: 'غلط: مفيش /e/ في النهاية دي.' }] },
      { q: '«started» النهاية بتتنطق:', a: 0, codes: ['ed'], opts: [
        { t: '/ɪd/', why: 'صح: قبلها t، فمحتاجة حركة.' },
        { t: '/t/', why: 'غلط: مينفعش /t/ بعد t.' },
        { t: '/d/', why: 'غلط: نفس السبب.' },
        { t: 'من غير نهاية', why: 'غلط: النهاية موجودة ومسموعة.' }] },
      { q: 'They sent three ___.', a: 0, codes: ['final_s'], opts: [
        { t: 'reports', why: 'صح: جمع + /s/ بعد t.' },
        { t: 'report', why: 'غلط: تلاتة بتطلب جمع.' },
        { t: 'reports (بنطق /ɪz/)', why: 'غلط: /ɪz/ بعد s/z/sh/ch/x بس.' },
        { t: 'reportes', why: 'غلط: إملاء غلط.' }] },
      { q: 'He ___ two emails every day.', a: 0, codes: ['s3', 'final_s'], opts: [
        { t: 'sends', why: 'صح: he + s، والنهاية /z/.' },
        { t: 'send', why: 'غلط: سقطت الـ -s.' },
        { t: 'sending', why: 'غلط: ناقص is.' },
        { t: 'sendes', why: 'غلط: إملاء غلط.' }] }
    ]
  },
  {
    id: 'B1.8',
    title: 'Good. — الكلمة اللي بتقفل الحوار',
    en: 'Small talk that keeps going',
    goal: 'ترد بجملة كاملة، وتكمّل بسؤال، من غير ما تسكت.',
    codes: ['small_talk', 'think_arabic'],
    scene: [
      { who: 'A', name: 'العميل', en: 'How was your weekend?', ar: 'الويك إند كان عامل إيه؟' },
      { who: 'B', name: 'إنت', en: 'Good.', ar: 'كويس.' },
      { who: 'A', name: 'العميل', en: '…Nice. Okay, so about the invoice…', ar: '…حلو. طيب، بخصوص الفاتورة…' },
      { who: 'B', name: 'إنت', en: '(لنفسك) ضيّعت فرصة.', ar: '' }
    ],
    rule: {
      kicker: '🎬 مشهد · ٧ ثواني سكوت',
      title: 'رد + معلومة + سؤال',
      hook: '«Good» مش غلط — هي بس قافلة. الكلام الإنجليزي مش بينتهي عند الإجابة، بينتهي عند السؤال اللي بعده.',
      explain: 'الصيغة اللي بتخليك متكلم مش مستجوب: <b>رد</b> (Good, not bad, pretty busy) + <b>معلومة صغيرة</b> (we went to the beach / I was working on the close) + <b>سؤال راجع</b> (How about you? / What about yours?). تلات أجزاء، عشر ثواني، وبيفتحوا الباب لعلاقة شغل حقيقية.',
      notice: {
        q: '«Not bad, busy week — how about you?» — إيه اللي بيخلي الجملة دي شغالة؟',
        a: 'إنها مش بتقفل. الرد لوحده بيقفل، والمعلومة بتدي حاجة للطرف التاني يرد عليها، والسؤال بيرجّع الكورة.'
      },
      trap: '⚠️ الفخ: الإجابة بكلمة واحدة في مكالمة شغل بتتحسب برود. ومش معناها تكتب مقال — سطرين كفاية.'
    },
    examples: [
      { en: 'Not bad, thanks — busy week. How about you?', ar: 'مش وحش، شكرًا — أسبوع مشغول. وانت؟' },
      { en: 'Pretty good. We had a long weekend here. What about you?', ar: 'كويس. كان عندنا ويك إند طويل. وانت؟' },
      { en: 'Can’t complain. The traffic was awful, though. How was yours?', ar: 'مش بشتكي. بس الزحمة كانت صعبة. وانت؟' },
      { en: 'Good to hear. How’s the family?', ar: 'حلو أسمع ده. عاملين إيه في البيت؟' }
    ],
    vocab: [
      { en: 'Not bad', ar: 'مش وحش' },
      { en: 'Pretty good', ar: 'كويس خالص' },
      { en: 'Can’t complain', ar: 'مش بشتكي' },
      { en: 'How about you?', ar: 'وانت؟' },
      { en: 'busy week', ar: 'أسبوع مشغول' },
      { en: 'Good to hear', ar: 'حلو أسمع ده' }
    ],
    phrases: [
      { en: 'Not bad — busy, but good. How about you?', ar: 'مش وحش — مشغول بس كويس. وانت؟' },
      { en: 'Same as always. What’s new with you?', ar: 'زي ما هو. فيه إيه جديد عندك؟' },
      { en: 'Good to hear. Say hi to the team.', ar: 'حلو أسمع ده. سلّم على الفريق.' }
    ],
    shadow: [
      { en: 'Not bad, thanks — busy week. How about you?', ar: 'إيقاع عادي، مش سريع.' },
      { en: 'Can’t complain. How was yours?', ar: 'Can’t = /kænt/، t خفيفة.' },
      { en: 'Good to hear. How’s the family?', ar: 'How’s = /haʊz/.' }
    ],
    exercises: [
      { q: '“How was your weekend?” — best answer:', a: 0, codes: ['small_talk'], opts: [
        { t: 'Not bad, thanks — we went to the beach. How about you?', why: 'صح: رد + معلومة + سؤال.' },
        { t: 'Good.', why: 'غلط: قافلة الحوار.' },
        { t: 'It was good, thanks.', why: 'غلط: أحسن من Good بس لسه مفيش سؤال.' },
        { t: 'Yes.', why: 'غلط: مش إجابة على السؤال أصلاً.' }] },
      { q: '“How’s work these days?” — best answer:', a: 0, codes: ['small_talk'], opts: [
        { t: 'Busy, but good — we’re closing the quarter. How about yours?', why: 'صح: رد + معلومة + سؤال.' },
        { t: 'Busy.', why: 'غلط: كلمة واحدة.' },
        { t: 'It is busy.', why: 'غلط: جملة صح بس قافلة.' },
        { t: 'Why?', why: 'غلط: مش رد.' }] },
      { q: 'جملة مؤدبة تبدأ بيها مكالمة شغل:', a: 0, codes: ['small_talk', 'formal_email'], opts: [
        { t: 'Hi Omar, it’s Galal from Delta — is this a good time?', why: 'صح: تعرّف + سؤال مؤدب.' },
        { t: 'I want to talk to you now.', why: 'غلط: مباشرة زيادة.' },
        { t: 'Hello. Talk.', why: 'غلط: مش جملة.' },
        { t: 'You there?', why: 'غلط: عامية وقافلة.' }] },
      { q: 'عايز تسأل عن شغل الطرف التاني — تقول:', a: 0, codes: ['small_talk'], opts: [
        { t: 'How’s the new role going?', why: 'صح: سؤال مفتوح بيرجّع الكورة.' },
        { t: 'You work?', why: 'غلط: مش سؤال طبيعي.' },
        { t: 'What is your job?', why: 'غلط: بتبان مقابلة عمل مش كلام.' },
        { t: 'Job?', why: 'غلط: كلمة واحدة.' }] },
      { q: '«Can’t complain» معناها:', a: 0, codes: ['small_talk'], opts: [
        { t: 'مش بشتكي — الحال كويس', why: 'صح.' },
        { t: 'مش بقدر أشتكي', why: 'غلط: دي ترجمة حرفية.' },
        { t: 'مش هشتكي', why: 'غلط: مش المعنى.' },
        { t: 'مش فاضي', why: 'غلط.' }] }
    ]
  }
]);
