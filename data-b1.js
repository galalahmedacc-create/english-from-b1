/* ============================================================
   B1 — الدروس ١–٤
   ============================================================ */
window.LESSONS_B1 = [
  {
    id: 'B1.1',
    title: 'هو بيشتغل — الـ s اللي بتسقط',
    en: 'Third person -s',
    goal: 'تحكي عن حد تالت من غير ما تسقط نهاية الفعل.',
    codes: ['s3'],
    scene: [
      { who: 'A', name: 'منى (زميلتك)', en: 'Who handles the Cairo accounts?', ar: 'مين اللي بيتعامل مع حسابات القاهرة؟' },
      { who: 'B', name: 'إنت', en: 'Ahmed handle the Cairo accounts.', ar: 'أحمد بيتعامل مع حسابات القاهرة.' },
      { who: 'A', name: 'منى', en: 'Ahmed handle… or Ahmed handles?', ar: 'أحمد handle… ولا handles؟' },
      { who: 'B', name: 'إنت', en: 'Ahmed handles them. Sorry.', ar: 'أحمد بيتعامل معاها. آسف.' }
    ],
    rule: {
      kicker: '🎬 مشهد · في المكتب',
      title: 'الفعل بياخد -s لما الفاعل يكون هو / هي / هو (شيء)',
      hook: 'منى مش بتصحح إنجليزيك — هي بتسأل سؤال عادي. بس السؤال ده هو الدرس كله.',
      explain: 'في العربي «أحمد بيتعامل» و«أنا بتعامل» الفعل زي ما هو. في الإنجليزي الفعل بيتغير لما الفاعل يبقى <b>he / she / it</b> أو اسم مفرد: <b>Ahmed handles</b>، <b>she works</b>، <b>it costs</b>. الـ -s دي مش تفصيلة — من غيرها الجملة بتبان لغير المتحدث الأصلي غريبة على طول.',
      notice: {
        q: 'بص في التلاتة دول: «I work» / «you work» / «he works». إيه اللي بيتغير؟',
        a: 'حرف واحد بس، وبيظهر في حالة واحدة: الفاعل المفرد الغايب. مع I / you / we / they مفيش -s خالص.'
      },
      trap: '⚠️ الفخ: الفعل <b>have</b> مش بياخد -s، بيبقى <b>has</b>. و<b>do → does</b>، و<b>go → goes</b>. والـ -s دي بتتنطق /s/ أو /z/ أو /ɪz/ — في الدرس ده بنكتبها، وفي درس النهايات بننطقها.'
    },
    examples: [
      { en: 'She reviews the invoices every morning.', ar: 'بتراجع الفواتير كل صباح.' },
      { en: 'He works from home on Sundays.', ar: 'بيشتغل من البيت أيام الحد.' },
      { en: 'The system sends a reminder automatically.', ar: 'النظام بيبعت تنبيه أوتوماتيك.' },
      { en: 'My manager has the final approval.', ar: 'مديري هو اللي بيوافق في الآخر.' }
    ],
    vocab: [
      { en: 'handle', ar: 'يتعامل مع / يتولى' },
      { en: 'review', ar: 'يراجع' },
      { en: 'approve', ar: 'يوافق على' },
      { en: 'remind', ar: 'يفكّر' },
      { en: 'report', ar: 'يبلّغ / تقرير' },
      { en: 'deadline', ar: 'الموعد النهائي' }
    ],
    phrases: [
      { en: 'She handles the client accounts.', ar: 'هي المسؤولة عن حسابات العملاء.' },
      { en: 'He doesn’t work on Fridays.', ar: 'هو مش بيشتغل أيام الجمعة.' },
      { en: 'Does your manager approve the payments?', ar: 'مديرك هو اللي بيوافق على المدفوعات؟' }
    ],
    shadow: [
      { en: 'She reviews the invoices every morning.', ar: 'ركز على نهاية reviews — /z/ مش /s/.' },
      { en: 'He works from home on Sundays.', ar: 'works = /s/ خفيفة.' },
      { en: 'The system sends a reminder automatically.', ar: 'sends = /z/.' }
    ],
    exercises: [
      { q: 'She ___ the monthly report.', a: 0, codes: ['s3'], opts: [
        { t: 'sends', why: 'صح: she مفرد غايب، والفعل أخد -s.' },
        { t: 'send', why: 'غلط: سقطت الـ -s. مع she لازم sends.' },
        { t: 'is send', why: 'غلط: is + فعل مش تركيب إنجليزي. إما sends أو is sending.' },
        { t: 'sending', why: 'غلط: sending لوحدها مش فعل للجملة.' }] },
      { q: 'He ___ two branches in Cairo.', a: 0, codes: ['s3'], opts: [
        { t: 'manages', why: 'صح: manages — he + فعل + s.' },
        { t: 'manage', why: 'غلط: سقطت الـ -s.' },
        { t: 'managing', why: 'غلط: محتاج is قبلها أو فعل تاني.' },
        { t: 'is manage', why: 'غلط: is + فعل عادي مش صح.' }] },
      { q: 'My manager ___ the final approval.', a: 0, codes: ['s3'], opts: [
        { t: 'has', why: 'صح: have → has مع المفرد الغايب.' },
        { t: 'have', why: 'غلط: have مش بتاخد -s، بتتحول لـ has.' },
        { t: 'haves', why: 'غلط: مفيش كلمة haves.' },
        { t: 'is have', why: 'غلط: is + have مش تركيب.' }] },
      { q: 'Which sentence is correct?', a: 0, codes: ['s3'], opts: [
        { t: 'She doesn’t work on Fridays.', why: 'صح: بعد doesn’t الفعل بيرجع للمصدر من غير -s.' },
        { t: 'She doesn’t works on Fridays.', why: 'غلط: الـ -s موجودة في doesn’t خلاص، فالفعل بيرجع مصدر.' },
        { t: 'She don’t work on Fridays.', why: 'غلط: مع she بنقول doesn’t.' },
        { t: 'She not works on Fridays.', why: 'غلط: محتاج doesn’t.' }] },
      { q: 'The system ___ a reminder every Sunday.', a: 0, codes: ['s3'], opts: [
        { t: 'sends', why: 'صح: system = it، فالفعل بياخد -s.' },
        { t: 'send', why: 'غلط: النظام مفرد غايب.' },
        { t: 'sending', why: 'غلط: ناقص is.' },
        { t: 'send it', why: 'غلط: ترتيب وتركيب مش مظبوطين.' }] }
    ]
  },
  {
    id: 'B1.2',
    title: 'I am agree — أشهر غلطة',
    en: 'Be vs. action verbs',
    goal: 'تفرّق بين الجملة اللي فيها be والجملة اللي فيها فعل.',
    codes: ['be_do', 'iam_agree'],
    scene: [
      { who: 'A', name: 'العميل', en: 'So, can we move the deadline to Thursday?', ar: 'نقدر نأجل الموعد للخميس؟' },
      { who: 'B', name: 'إنت', en: 'I am agree with you.', ar: 'أنا موافق معاك.' },
      { who: 'A', name: 'العميل', en: 'Great. So Thursday it is.', ar: 'تمام. يبقى الخميس.' },
      { who: 'B', name: 'إنت', en: '(لنفسك) ليه قلت am؟', ar: '…' }
    ],
    rule: {
      kicker: '😅 غلطة · بتتكرر مع كل مصري',
      title: 'be للوصف، والفعل العادي بيمشي لوحده',
      hook: '«أنا موافق» في العربي جملة اسمية: أنا + موافق. في الإنجليزي <b>agree</b> فعل، مش صفة — فمش محتاج am.',
      explain: 'عندك نوعين جملة: (١) جملة وصف: <b>I am tired / she is ready</b> — be + صفة. (٢) جملة فعل: <b>I agree / she works</b> — فعل لوحده. الغلطة بتحصل لما تخلط: <b>I am agree</b>، <b>I am understand</b>، <b>I am need</b>. القاعدة: لو بعد be فيه فعل، يبقى be زيادة.',
      notice: {
        q: 'قارن: «I am tired» / «I agree». الاتنين شكلهم واحد في العربي — إيه الفرق؟',
        a: 'tired صفة (وصف حالة) → محتاجة be. agree فعل (بتعمل حاجة) → مش محتاج be. نفس الحكاية في: I am ready (صفة) ≠ I understand (فعل).'
      },
      trap: '⚠️ الفخ: في السؤال كمان. <b>Do you agree?</b> مش <b>Are you agree?</b>. و<b>Do you work here?</b> مش <b>Are you work here?</b> — الـ be مش بتدخل مع الأفعال العادية لا في الإثبات ولا في السؤال.'
    },
    examples: [
      { en: 'I agree with the new plan.', ar: 'أنا موافق على الخطة الجديدة.' },
      { en: 'I don’t agree with that number.', ar: 'مش موافق على الرقم ده.' },
      { en: 'She is responsible for the report.', ar: 'هي مسؤولة عن التقرير.' },
      { en: 'We need more time.', ar: 'محتاجين وقت أكتر.' }
    ],
    vocab: [
      { en: 'agree', ar: 'يوافق' },
      { en: 'understand', ar: 'يفهم' },
      { en: 'responsible', ar: 'مسؤول' },
      { en: 'ready', ar: 'جاهز' },
      { en: 'available', ar: 'متاح' },
      { en: 'concerned', ar: 'قلقان / معني بالأمر' }
    ],
    phrases: [
      { en: 'I agree with you on that.', ar: 'أنا معاك في دي.' },
      { en: 'I’m not sure I understand.', ar: 'مش متأكد إني فاهم.' },
      { en: 'Do you agree with the figures?', ar: 'موافق على الأرقام؟' }
    ],
    shadow: [
      { en: 'I agree with the new plan.', ar: 'من غير am خالص.' },
      { en: 'Do you agree with the figures?', ar: 'Do مش Are.' },
      { en: 'I’m not sure I understand.', ar: 'هنا be صح — لأنها صفة: not sure.' }
    ],
    exercises: [
      { q: '___ with your point about the budget.', a: 0, codes: ['iam_agree'], opts: [
        { t: 'I agree', why: 'صح: agree فعل، مش محتاج am.' },
        { t: 'I am agree', why: 'غلط: am + فعل. الاتنين مش بيلتقوا.' },
        { t: 'I am agreeing', why: 'غلط: agree مش بيستخدم في الـ -ing عادة.' },
        { t: 'I have agree', why: 'غلط: have + مصدر مش صح هنا.' }] },
      { q: '___ you work with Excel?', a: 0, codes: ['be_do'], opts: [
        { t: 'Do', why: 'صح: الفعل work، فالسؤال بـ Do.' },
        { t: 'Are', why: 'غلط: Are بتيجي مع الصفات والـ -ing، مش مع فعل عادي.' },
        { t: 'Is', why: 'غلط: نفس السبب، وكمان الفاعل you.' },
        { t: 'Does', why: 'غلط: Does مع he/she/it بس.' }] },
      { q: 'She ___ the numbers every week.', a: 0, codes: ['be_do', 's3'], opts: [
        { t: 'checks', why: 'صح: فعل عادي مع she → checks.' },
        { t: 'is check', why: 'غلط: is + فعل مش تركيب.' },
        { t: 'is checks', why: 'غلط: be + فعل.' },
        { t: 'check', why: 'غلط: سقطت الـ -s.' }] },
      { q: 'Which is correct?', a: 0, codes: ['iam_agree'], opts: [
        { t: 'I don’t understand this line.', why: 'صح: don’t + فعل مصدر.' },
        { t: 'I am not understand this line.', why: 'غلط: am + فعل.' },
        { t: 'I not understand this line.', why: 'غلط: ناقص don’t.' },
        { t: 'I am not understanding this line.', why: 'غلط: understand مش بيتستخدم في الـ -ing عادة.' }] },
      { q: 'He’s ___ for the payments.', a: 0, codes: ['be_do'], opts: [
        { t: 'responsible', why: 'صح: صفة → be + صفة.' },
        { t: 'handle', why: 'غلط: handle فعل، ومينفعش بعد be.' },
        { t: 'manages', why: 'غلط: فعل + s بعد be.' },
        { t: 'work', why: 'غلط: فعل بعد be.' }] }
    ]
  },
  {
    id: 'B1.3',
    title: 'a / the — الاسم اللي واقف لوحده',
    en: 'Articles',
    goal: 'تحط الأداة الصح قبل الاسم، أو تسيبها لو مش محتاجة.',
    codes: ['art'],
    scene: [
      { who: 'A', name: 'مديرك', en: 'Did you send the file?', ar: 'بعتّ الملف؟' },
      { who: 'B', name: 'إنت', en: 'Yes, I sent email to client.', ar: 'أيوه، بعتت إيميل للعميل.' },
      { who: 'A', name: 'مديرك', en: 'Sent an email to the client.', ar: 'بعتت إيميل للعميل.' },
      { who: 'B', name: 'إنت', en: 'An email… to the client. Got it.', ar: 'إيميل… للعميل. فهمت.' }
    ],
    rule: {
      kicker: '🎬 مشهد · تصحيح في سطر واحد',
      title: 'أول مرة نكرة، وبعدها معروفة',
      hook: 'مديرك مصححش غلطك بجملة طويلة — زوّد كلمتين صغيرين: an و the. وده الفرق بين إنجليزي مترجم وإنجليزي متكلم.',
      explain: 'الأداة بتقول للمستمع: أنا بتكلم عن <b>حاجة أول مرة</b> (a / an) ولا عن <b>حاجة هو عارفها</b> (the). <b>I sent an email to the client</b> = إيميل واحد (أول ذكر)، وعميل معروف بينا. الأسماء المفردة المعدودة لازم يبقى قبلها أداة أو ملكية — مش بتقف لوحدها أبدًا.',
      notice: {
        q: 'إمتى a وإمتى an؟ «a report» / «an invoice» — ليه؟',
        a: 'على حسب الصوت مش الحرف: an قبل صوت حركة (an invoice, an email, an hour)، وa قبل صوت ساكن (a report, a client, a university — لأنها بتتنطق /juː/).'
      },
      trap: '⚠️ الفخ: الجمع والكلام العام <b>مش بياخدوا a/the</b>: <b>I like clients who ask questions</b>، <b>Invoices must be approved</b>. وحط the لما الحاجة محددة: <b>the client I told you about</b>.'
    },
    examples: [
      { en: 'I sent an email to the client.', ar: 'بعتت إيميل للعميل.' },
      { en: 'She’s an accountant.', ar: 'هي محاسبة.' },
      { en: 'The report on your desk is urgent.', ar: 'التقرير اللي على مكتبك مستعجل.' },
      { en: 'We need a decision by Friday.', ar: 'محتاجين قرار قبل الجمعة.' }
    ],
    vocab: [
      { en: 'an invoice', ar: 'فاتورة' },
      { en: 'a receipt', ar: 'إيصال' },
      { en: 'a deadline', ar: 'موعد نهائي' },
      { en: 'the balance', ar: 'الرصيد' },
      { en: 'an account', ar: 'حساب' },
      { en: 'a branch', ar: 'فرع' }
    ],
    phrases: [
      { en: 'Could you send me a copy?', ar: 'تبعتلي نسخة؟' },
      { en: 'The invoice is attached.', ar: 'الفاتورة مرفقة.' },
      { en: 'We opened an account last month.', ar: 'فتحنا حساب الشهر اللي فات.' }
    ],
    shadow: [
      { en: 'I sent an email to the client.', ar: 'an + the في جملة واحدة.' },
      { en: 'Could you send me a copy of the invoice?', ar: 'a copy… the invoice.' },
      { en: 'We need a decision by Friday.', ar: 'a decision — أول ذكر.' }
    ],
    exercises: [
      { q: 'I sent ___ email to the client.', a: 0, codes: ['art'], opts: [
        { t: 'an', why: 'صح: email صوت حركة + أول ذكر.' },
        { t: 'a', why: 'غلط: a قبل صوت ساكن، وemail صوت حركة.' },
        { t: 'the', why: 'غلط: أول مرة تذكرها، فمش معروفة للمستمع.' },
        { t: '—', why: 'غلط: اسم مفرد معدود مش بيقف لوحده.' }] },
      { q: 'She’s ___ accountant at Delta.', a: 0, codes: ['art'], opts: [
        { t: 'an', why: 'صح: accountant صوت حركة + وظيفة نكرة.' },
        { t: 'a', why: 'غلط: accountant صوت حركة.' },
        { t: 'the', why: 'غلط: الوظيفة هنا نكرة.' },
        { t: '—', why: 'غلط: محتاج أداة.' }] },
      { q: '___ on your desk is urgent.', a: 0, codes: ['art'], opts: [
        { t: 'The report', why: 'صح: التقرير محدد (اللي على مكتبك).' },
        { t: 'A report', why: 'غلط: محدد بمكانه، فـ the.' },
        { t: 'Report', why: 'غلط: ناقص أداة.' },
        { t: 'Reports', why: 'غلط: الجمع بيغير معنى الجملة والفعل.' }] },
      { q: 'Which is correct?', a: 0, codes: ['art', 'art_extra'], opts: [
        { t: 'I need a copy of the contract.', why: 'صح: a copy (نكرة) + the contract (محدد).' },
        { t: 'I need copy of contract.', why: 'غلط: أسماء مفردة من غير أدوات.' },
        { t: 'I need the copy of a contract.', why: 'غلط: عكس الترتيب الصح.' },
        { t: 'I need a copy of a contract.', why: 'غلط: العقد اللي بتتكلم عنه محدد.' }] },
      { q: '___ must be approved before payment.', a: 0, codes: ['art_extra'], opts: [
        { t: 'Invoices', why: 'صح: جمع + كلام عام → من غير أداة.' },
        { t: 'The invoices', why: 'غلط: كلام عام مش محدد.' },
        { t: 'An invoice', why: 'غلط: المفرد بيغير المعنى.' },
        { t: 'Invoice', why: 'غلط: مفرد معدود مش بيقف لوحده.' }] }
    ]
  },
  {
    id: 'B1.4',
    title: 'عملت ولا عملت؟ — الماضي و have',
    en: 'Past simple vs. present perfect',
    goal: 'تفرّق بين وقت خلص ووقت لسه مأثر، وتستعمل الصيغة الصح.',
    codes: ['pp_past', 'past_irr', 'since_for'],
    scene: [
      { who: 'A', name: 'زميلك', en: 'Did you send the file?', ar: 'بعتت الملف؟' },
      { who: 'B', name: 'إنت', en: 'Yes, I have sent it yesterday.', ar: 'أيوه، بعتته امبارح.' },
      { who: 'A', name: 'زميلك', en: 'You sent it yesterday — that’s all I need.', ar: 'بعتته امبارح — ده كل اللي محتاجه.' },
      { who: 'B', name: 'إنت', en: 'Right. I sent it yesterday.', ar: 'صح. بعتته امبارح.' }
    ],
    rule: {
      kicker: '😅 غلطة · الكلمة الزيادة',
      title: 'وقت محدد خلص → ماضي بسيط. مش محدد أو لسه مستمر → have',
      hook: 'جملتك «I have sent it yesterday» مش مفهومة غلط — هي بس زيادة. yesterday بيقول «خلص»، وhave بتقول «لسه»، فالاتنين بيخنقوا بعض.',
      explain: 'الماضي البسيط بيحط الحدث في نقطة زمان خلصت: <b>I sent it yesterday</b>. الـ present perfect بيربط الماضي بالحاضر: <b>I have sent it</b> (مش مهم إمتى، المهم إنه حصل). علامات الماضي: yesterday, last week, in 2024, two days ago. علامات الـ perfect: since, for, already, yet, just, ever.',
      notice: {
        q: '«I have worked here since 2021» — ليه have وليه since؟',
        a: 'لأن الشغل بدأ في 2021 ولسه مستمر دلوقتي. since بتحدد نقطة البداية، وfor بتحدد المدة: for three years.'
      },
      trap: '⚠️ الفخ: الأفعال الشاذة. <b>send → sent</b> (مش sented)، <b>make → made</b>، <b>pay → paid</b>، <b>buy → bought</b>، <b>write → wrote</b>. والـ have بياخد التصريف التالت: sent, made, paid, written.'
    },
    examples: [
      { en: 'I sent the report yesterday.', ar: 'بعتت التقرير امبارح.' },
      { en: 'I’ve already sent the report.', ar: 'بعتت التقرير خلاص.' },
      { en: 'We have worked with them for two years.', ar: 'شغالين معاهم من سنتين.' },
      { en: 'She paid the invoice last Thursday.', ar: 'دفعت الفاتورة الخميس اللي فات.' }
    ],
    vocab: [
      { en: 'already', ar: 'خلاص / بالفعل' },
      { en: 'yet', ar: 'لسه (في النفي والسؤال)' },
      { en: 'last week', ar: 'الأسبوع اللي فات' },
      { en: 'since', ar: 'من (نقطة بداية)' },
      { en: 'for', ar: 'لمدة' },
      { en: 'ago', ar: 'قبل (مدة)' }
    ],
    phrases: [
      { en: 'I’ve just sent it.', ar: 'بعتته دلوقتي.' },
      { en: 'We haven’t received the payment yet.', ar: 'لسه مجالناش الدفع.' },
      { en: 'They called me two days ago.', ar: 'اتصلوا بيا من يومين.' }
    ],
    shadow: [
      { en: 'I sent the report yesterday.', ar: 'sent — مفيش have.' },
      { en: 'I’ve already sent the report.', ar: 'I’ve = I have، وبتتقال سريعة.' },
      { en: 'We’ve worked with them for two years.', ar: 'for + مدة.' }
    ],
    exercises: [
      { q: 'I ___ the report yesterday.', a: 0, codes: ['pp_past', 'past_irr'], opts: [
        { t: 'sent', why: 'صح: yesterday وقت محدد خلص → past simple.' },
        { t: 'have sent', why: 'غلط: have + yesterday بيتخانقوا. اختار واحد.' },
        { t: 'have send', why: 'غلط: بعد have لازم التصريف التالت sent.' },
        { t: 'sended', why: 'غلط: send فعل شاذ → sent.' }] },
      { q: 'I ___ here since 2021.', a: 0, codes: ['since_for', 'pp_past'], opts: [
        { t: 'have worked', why: 'صح: since + نقطة بداية، والحاجة مستمرة.' },
        { t: 'work', why: 'غلط: محتاج perfect لأنها مستمرة من الماضي.' },
        { t: 'worked', why: 'غلط: الماضي بيقول إنها خلصت.' },
        { t: 'am working', why: 'غلط: الحاضر المستمر مالوش علاقة بـ since هنا.' }] },
      { q: 'He ___ the payment last week.', a: 0, codes: ['past_irr'], opts: [
        { t: 'made', why: 'صح: make → made.' },
        { t: 'maked', why: 'غلط: مش فعل منتظم.' },
        { t: 'maded', why: 'غلط: مش موجودة.' },
        { t: 'make', why: 'غلط: الجملة في الماضي.' }] },
      { q: 'We ___ the invoice yet.', a: 0, codes: ['pp_past'], opts: [
        { t: 'haven’t received', why: 'صح: yet + present perfect في النفي.' },
        { t: 'didn’t receive', why: 'غلط: didn’t مع yet مش طبيعي؛ yet بتيجي مع perfect.' },
        { t: 'haven’t receive', why: 'غلط: بعد have لازم التصريف التالت received.' },
        { t: 'not received', why: 'غلط: ناقص have.' }] },
      { q: 'They called two days ___.', a: 0, codes: ['pp_past'], opts: [
        { t: 'ago', why: 'صح: ago بعد المدة مع الماضي.' },
        { t: 'before', why: 'غلط: before مش بتتحط بعد مدة بالشكل ده.' },
        { t: 'since', why: 'غلط: since لنقطة بداية.' },
        { t: 'for', why: 'غلط: for + مدة، مش بعدها.' }] }
    ]
  }
];
