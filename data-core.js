/* ============================================================
   English from B1 — core data
   ERRORS: the error catalogue that is the spine of the course.
   Every diagnostic item, exercise and writing check points at one
   or more of these codes. The app tracks each one until it closes.
   ============================================================ */

window.ERRORS = {
  /* ---------- grammar ---------- */
  s3: {
    ar: 'بتسقط الـ -s مع he / she / it',
    cat: 'grammar', band: 'B1',
    why: 'في العربي الفعل مبيتغيرش مع الفاعل، فمخك بيعتبر الـ -s دي زيادة.',
    fix: 'He works. She goes. It costs. لو الفاعل مفرد غايب، الفعل لازم ياخد -s.',
    drill: 'قاعدة الـ ٣: كل مرة تتكلم عن حد تالت، عدّي على s في دماغك.'
  },
  be_do: {
    ar: 'بتستخدم am / is / are مع الفعل العادي',
    cat: 'grammar', band: 'B1',
    why: 'الجملة الاسمية عندنا مبتجيبش فعل مساعد، فبتضيف be في كل حاجة.',
    fix: 'I work — مش I am work. السؤال: Do you work? مش Are you work?',
    drill: 'لو بعد be فيه فعل، يبقى be زيادة.'
  },
  iam_agree: {
    ar: 'بتكتب «I am agree» بدل «I agree»',
    cat: 'grammar', band: 'B1',
    why: 'agree فعل مش صفة، بس في العربي «أنا موافق» اسمية فبتحس إنها محتاجة am.',
    fix: 'I agree. I don’t agree. Do you agree? ومفيش am خالص.',
    drill: 'نفس الغلطة بتحصل مع: I am understand، I am need، I am have.'
  },
  art: {
    ar: 'بتنسى a / an / the قبل الاسم',
    cat: 'grammar', band: 'B1',
    why: 'العربي مفيش فيه أداة تعريف منفصلة، فالاسم بيقف لوحده.',
    fix: 'أول مرة تذكر حاجة نكرة: a client, an email. وبعدها محددة: the client.',
    drill: 'قبل كل اسم مفرد، اسأل: نكرة ولا معروفة؟ ومتسيبش المكان فاضي.'
  },
  art_extra: {
    ar: 'بتحط the زيادة قبل الكلام العام',
    cat: 'grammar', band: 'B2',
    why: 'بنقول «الشغل» و«الحياة» بالتعريف، فبنتعود نحط the.',
    fix: 'I go to work. Life is short. Accounting is hard. الكلام العام من غير the.',
    drill: 'the للحيّز المحدد بس: the work I did yesterday.'
  },
  countable: {
    ar: 'بتجمع أسماء غير معدودة (informations / advices)',
    cat: 'grammar', band: 'B2',
    why: 'بنقول «معلومات» و«نصايح» جمع، فبنجمعها في الإنجليزي كمان.',
    fix: 'information, advice, equipment, staff, research, feedback — دي مش بتتجمع ومش بتاخد a.',
    drill: 'عايز تعدها؟ a piece of information, two pieces of advice.'
  },
  pp_past: {
    ar: 'بتخلط الـ present perfect بالماضي البسيط',
    cat: 'grammar', band: 'B1',
    why: 'العربي مفيش فرق بين «عملت» و«عملت»، فالوقت مش بيبان في الفعل.',
    fix: 'وقت محدد خلص → past: I sent it yesterday. وقت مش محدد / لسه مأثر → perfect: I have sent it.',
    drill: 'شفت yesterday / last week / in 2024؟ يبقى past simple ومفيش have.'
  },
  since_for: {
    ar: 'بتخلط since و for',
    cat: 'grammar', band: 'B1',
    why: 'الاتنين بيتترجموا «من»، بس واحد لنقطة والتاني لمدة.',
    fix: 'for three years (مدة) · since 2021 (نقطة بداية).',
    drill: 'لو بعدها رقم سنة أو حدث → since. لو مدة → for.'
  },
  prep_time: {
    ar: 'بتغلط في in / on / at مع الوقت',
    cat: 'grammar', band: 'B1',
    why: 'حرف الجر في العربي واحد («في»)، فبتختار عشوائي.',
    fix: 'at 7 o’clock · on Monday · in July / in 2026. من الصغير للكبير: at → on → in.',
    drill: 'الساعة at، اليوم on، الشهر والسنة in.'
  },
  prep_verb: {
    ar: 'بتغلط في حرف الجر اللي بعد الفعل',
    cat: 'grammar', band: 'B2',
    why: 'كل فعل وليه حرف جر ثابت، والترجمة الحرفية بتغش.',
    fix: 'depend on · listen to · married to · discuss (بدون about) · arrive at/in (بدون to).',
    drill: 'احفظ الفعل مع حرفه كوحدة واحدة، مش الفعل لوحده.'
  },
  gerund: {
    ar: 'بتحط to + فعل بعد حرف جر أو بعد فعل معين',
    cat: 'grammar', band: 'B2',
    why: 'العربي بيقول «بحب أروح» فبتحط to في كل مكان.',
    fix: 'after a preposition → -ing: good at speaking, before leaving. وبعد enjoy / finish / mind / suggest → -ing.',
    drill: 'لو قبلها in/on/at/for/of/about، الفعل بياخد -ing.'
  },
  word_q: {
    ar: 'ترتيب السؤال غلط (Where you are from?)',
    cat: 'grammar', band: 'B1',
    why: 'في العربي السؤال بنفس ترتيب الجملة، فمفيش قلب.',
    fix: 'كلمة سؤال + مساعد + فاعل + فعل: Where do you work? / Where are you from?',
    drill: 'لو السؤال فيه do/does/did أو be، لازم ييجي قبل الفاعل.'
  },
  much_many: {
    ar: 'بتخلط much / many / a lot of',
    cat: 'grammar', band: 'B1',
    why: 'كله «كتير» في العربي.',
    fix: 'many + معدود (many clients) · much + غير معدود (much time) · a lot of للاتنين في الكلام العادي.',
    drill: 'في الإثبات «much» بتطلع غلط؛ استخدم a lot of.'
  },
  compar: {
    ar: 'بتعمل مقارنة مزدوجة (more better)',
    cat: 'grammar', band: 'B1',
    why: 'بتحس إن more بتزود المعنى، فبتضيفها على -er.',
    fix: 'better مش more better. bigger مش more bigger. واحدة بس.',
    drill: 'كلمة قصيرة → -er. كلمة طويلة → more. مش الاتنين.'
  },
  past_irr: {
    ar: 'بتستخدم الصيغة الغلط للأفعال الشاذة',
    cat: 'grammar', band: 'B1',
    why: 'القاعدة المنتظمة -ed بتتطبق على كل حاجة، والفعل الشاذ بيفلت.',
    fix: 'go → went (مش goed) · buy → bought · take → took · send → sent · write → wrote.',
    drill: 'الأفعال اللي بتستخدمها في الشغل: send/sent, write/wrote, make/made, pay/paid.'
  },
  there_is: {
    ar: 'بتستخدم it has بدل there is',
    cat: 'grammar', band: 'B1',
    why: '«فيه» في العربي ملهاش فاعل، فبتستخدم it.',
    fix: 'There are three people in the meeting. مش It has three people.',
    drill: 'لما تقول إن فيه حاجة موجودة → there is / there are.'
  },
  phrasal: {
    ar: 'بتسيب الفعل المركب من غير الجزء التاني',
    cat: 'lexis', band: 'B2',
    why: 'بتترجم الفعل لوحده (pick = يختار) فبتضيع المعنى الحقيقي.',
    fix: 'pick up the phone · follow up on the email · fill in the form · look into the numbers.',
    drill: 'الفعل المركب بيتحفظ كوحدة واحدة ومعاه مثال.'
  },
  verb_pattern: {
    ar: 'بتستخدم تركيب الفعل غلط (explain me / suggest me)',
    cat: 'grammar', band: 'B2',
    why: 'في العربي «اشرح لي» و«اقترح لي» بنفس الشكل.',
    fix: 'explain something to me · suggest something (بدون me) · tell me · give me.',
    drill: 'explain / suggest / describe مش بياخدوا مفعولين.'
  },
  future: {
    ar: 'بتخلط will و going to',
    cat: 'grammar', band: 'B2',
    why: 'الاتنين «هعمل» في العربي.',
    fix: 'قرار في اللحظة / وعد → will. خطة متفق عليها أو دليل واضح → going to.',
    drill: '«I’ll send it now» (اللحظة) ≠ «I’m going to send it tomorrow» (خطة).'
  },

  /* ---------- pronunciation ---------- */
  th: {
    ar: 'بتنطق th كـ s / z / t / d',
    cat: 'pron', band: 'B1',
    why: 'الصوت ده مش موجود في العربي، فأقرب صوت بيتاخد مكانه.',
    fix: 'اللسان بين السناني: think /θ/ (هوا بيطلع) و this /ð/ (صوت). مش sink ومش zis.',
    drill: 'think – sink · three – tree · this – zis · month · something.'
  },
  vw: {
    ar: 'بتخلط v و w',
    cat: 'pron', band: 'B1',
    why: 'في العربي الاتنين قريبين من «و».',
    fix: 'v: السن فوق الشفة السفلى (very, five, leave). w: الشفتين مدورين من غير سن (we, work, would).',
    drill: 'very – wary · vest – west · vine – wine · invite · review.'
  },
  pb: {
    ar: 'بتنطق p كـ b',
    cat: 'pron', band: 'B1',
    why: 'الصوت /p/ مش في العربي، فبيتحول لـ b.',
    fix: 'p: الشفتين بيتقفلوا وينفتحوا بهوا (pen, pay, report). b: صوت من الزور (ben, bay).',
    drill: 'pen – Ben · pay – bay · pin – bin · copy · price · project.'
  },
  clusters: {
    ar: 'بتكسر تجمعات الحروف (months, asked, texts)',
    cat: 'pron', band: 'B2',
    why: 'العربي مبيديش ٣ سواكن ورا بعض، فبتدخل حركة بينهم.',
    fix: 'متزودش حركة: months = /mʌnθs/ · asked = /æskt/ · texts = /teksts/ · strengths.',
    drill: 'قولها بطيء الأول، وبعدين سرّع من غير ما تزود حرف.'
  },
  ed: {
    ar: 'نهاية -ed بتتغلط (worked = /t/ مش /ed/)',
    cat: 'pron', band: 'B1',
    why: 'مكتوبة ed فبتتنطق ed، وهي ٣ أصوات مختلفة.',
    fix: 'بعد صوت مهموس → /t/: worked, asked, finished. بعد صوت مجهور → /d/: played, called. بعد t/d → /ɪd/: wanted, needed.',
    drill: 'asked, watched, called, moved, started, decided.'
  },
  final_s: {
    ar: 'نهاية الجمع والـ -s بتضيع',
    cat: 'pron', band: 'B1',
    why: 'بنطق آخر الكلمة خفيف، والإنجليزي بيعتمد على النهاية دي في المعنى.',
    fix: 'cats /s/ · dogs /z/ · boxes /ɪz/. ونهاية الفعل: he works /s/, he goes /z/.',
    drill: 'months, clients, reports, changes, costs.'
  },
  stress_word: {
    ar: 'نبر الكلمة الطويلة غلط',
    cat: 'pron', band: 'B2',
    why: 'النبر في العربي ثابت تقريبًا، فبتنطق كل مقطع بنفس القوة.',
    fix: 'PHOtograph → phoTOgraphy → photoGRAPHic. الاسم الأول، والفعل التاني: REcord / reCORD.',
    drill: 'important, development, accountant, decision, analysis.'
  },
  rhythm: {
    ar: 'إيقاع مسطح — كل كلمة بنفس الوزن',
    cat: 'pron', band: 'B2',
    why: 'العربي مقاطع متساوية، والإنجليزي بيدوس على الكلمات المهمة ويسيب الباقي.',
    fix: 'الجملة مش كل كلمة فيها: I WANT to GO to the MEETing. الكلمات الصغيرة بتتاكل.',
    drill: 'قول الجملة ودوس على الكلمات الكبيرة بس.'
  },
  linking: {
    ar: 'مبتوصلش الكلام (gonna, I’d’ve, whaddaya)',
    cat: 'pron', band: 'B2',
    why: 'اتعلمت كل كلمة لوحدها، فالمتصل بيبان لغة تانية.',
    fix: 'going to → gonna · want to → wanna · did you → didja · I would have → I’d’ve · fish and chips → fish ’n’ chips.',
    drill: 'اسمع الجملة المتصلة، قولها، وبعدين قولها أسرع.'
  },
  vowels: {
    ar: 'بتنطق الحركات القصيرة والطويلة زي بعض',
    cat: 'pron', band: 'B1',
    why: 'العربي مفيش فيه فرق طول بيفرق المعنى.',
    fix: 'ship /ɪ/ ≠ sheep /iː/ · full /ʊ/ ≠ fool /uː/ · bad /æ/ ≠ bed /e/.',
    drill: 'ship – sheep · live – leave · full – fool · bad – bed · man – men.'
  },
  rhotic: {
    ar: 'الـ r الأمريكية ناقصة (car, hard, work)',
    cat: 'pron', band: 'B1',
    why: 'في الإنجليزي البريطاني الـ r في آخر الكلمة بتختفي، والأمريكي بينطقها.',
    fix: 'الأمريكي: car /kɑr/, hard /hɑrd/, work /wɜrk/. اللسان بيرجع لورا من غير ما يلمس سقف الحلق.',
    drill: 'car, park, hard, work, world, report, quarter.'
  },

  /* ---------- listening & discourse ---------- */
  fast_listen: {
    ar: 'الكلام السريع بيبقى كلمة واحدة طويلة',
    cat: 'listen', band: 'B1',
    why: 'بتدور على حدود الكلمات، والمتصل مفيهوش حدود.',
    fix: 'اسمع الكتلة: «I’m gonna send it» بتطلع «I’mgonnasendit». درب ودنك على الكتل مش الكلمات.',
    drill: 'اسمع مرة من غير ما تقرا، قول اللي سمعته، وبعدين شوف النص.'
  },
  numbers_ear: {
    ar: 'الأرقام والمبالغ بتتلخبط في السمع',
    cat: 'listen', band: 'B1',
    why: 'thirteen/thirty و fifteen/fifty بيفرقوا في النبر مش في الحروف.',
    fix: 'thirTEEN (النبر على التاني) ≠ THIRty (النبر على الأول). ونفس الحكاية في 15/50 و 14/40.',
    drill: 'اسمع الرقم واكتبه: 13/30، 15/50، 1,500، 15,000، 3.5%.'
  },
  spelling: {
    ar: 'أخطاء إملائية متكررة',
    cat: 'lexis', band: 'B1',
    why: 'الإنجليزية مش بتتكتب زي ما بتتنطق.',
    fix: 'receive, definitely, because, business, separate, tomorrow, accountant, quarter.',
    drill: 'اكتب الكلمة ٣ مرات بصوت، وربطها بشكل بتفتكره.'
  },
  word_choice: {
    ar: 'ترجمة حرفية من العربي',
    cat: 'lexis', band: 'B1',
    why: 'بتترجم الكلمة الأولى في القاموس، مش التعبير اللي الإنجليزي بيقوله.',
    fix: 'I’m 25 years old (مش I have 25 years) · turn on the light (مش open) · take a shower (مش make).',
    drill: 'كل تعبير بيتحفظ كوحدة، مش كلمة بكلمة.'
  },
  formal_email: {
    ar: 'إيميل الشغل مش مظبوط في النبرة',
    cat: 'discourse', band: 'B2',
    why: 'الترجمة الحرفية بتبان وقحة أو عامية زيادة في الإيميل.',
    fix: 'Dear Mr. / Hi + اسم · I’m writing about… · Could you please… · Best regards. ومفيش «please do the needful».',
    drill: 'افتح إيميل بطلب مؤدب واقفله صح.'
  },
  small_talk: {
    ar: 'بترد بكلمة واحدة ومبتكملش الكلام',
    cat: 'discourse', band: 'B1',
    why: 'الخوف من الغلط بيخليك تقفل الحوار بدل ما تمدّه.',
    fix: 'رد + معلومة + سؤال: «Not bad, busy week. How about you?»',
    drill: 'كل رد لازم ياخد سطر وكلمة سؤال.'
  },
  think_arabic: {
    ar: 'بتترجم في دماغك قبل ما تتكلم',
    cat: 'discourse', band: 'B2',
    why: 'الترجمة بتاخد وقت وبتطلع جملة عربية بشكل إنجليزي.',
    fix: 'اتكلم بجمل قصيرة جاهزة، ومتفكرش في القاعدة وإنت بتتكلم.',
    drill: '٣٠ ثانية كلام من غير توقف، حتى لو بجمل بسيطة.'
  }
};

window.ERROR_ORDER = ['s3','be_do','iam_agree','art','art_extra','countable','pp_past','since_for','prep_time','prep_verb','gerund','word_q','much_many','compar','past_irr','there_is','phrasal','verb_pattern','future','th','vw','pb','clusters','ed','final_s','stress_word','rhythm','linking','vowels','rhotic','fast_listen','numbers_ear','spelling','word_choice','formal_email','small_talk','think_arabic'];

window.CANDO = {
  B1: [
    'تعرّف نفسك وشغلك في ٣ جمل',
    'تفهم إيميل شغل قصير وترد عليه',
    'تتكلم في مكالمة بسيطة مع عميل',
    'تحكي عن حاجة حصلت الأسبوع اللي فات',
    'تسأل وتفهم أرقام ومواعيد بالسمع'
  ],
  B2: [
    'تشرح أرقام وتقارير في اجتماع',
    'تدير مكالمة عمل وتفهم اللي بيتقال بسرعة عادية',
    'تعبّر عن رأي وتختلف بأدب',
    'تكتب إيميل رسمي واضح',
    'تفهم فيديو/بودكاست بسرعة طبيعية'
  ],
  C1: [
    'تتناقش وتقنع من غير ما تفقد الخيط',
    'تفهم محاضرة أو اجتماع طويل',
    'تكتب تقرير وتحليل بأسلوب مظبوط',
    'تتكلم بطلاقة مع أخطاء قليلة',
    'تفهم إنجليزي بأكسنت مختلفة وسرعة عالية'
  ],
  C2: [
    'تتكلم في أي موضوع بسهولة ودقة',
    'تفهم التلميحات والنكت والفروق الدقيقة',
    'تكتب بأسلوب احترافي مرن',
    'تتنقل بين الرسمي والعامي حسب الموقف',
    'تتكلم بسرعة المتحدث الأصلي من غير توقف'
  ]
};

window.SKILLS = [
  { id: 'listening', ar: 'السمع' },
  { id: 'speaking', ar: 'الكلام' },
  { id: 'reading', ar: 'القراءة' },
  { id: 'writing', ar: 'الكتابة' },
  { id: 'grammar', ar: 'القواعد' },
  { id: 'vocabulary', ar: 'الكلمات' }
];
