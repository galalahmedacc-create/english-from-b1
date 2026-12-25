/* ============================================================
   English from B1 — diagnostic content
   كل سؤال مربوط بكود غلطة، فالتشخيص بيطلع أخطاء بالاسم
   ============================================================ */
window.DIAG = {
  sections: [
    /* ---------------- grammar ---------------- */
    {
      id: 'grammar', skill: 'grammar', items: [
        { q: 'She ___ in the finance team.', opts: ['works', 'work', 'is work', 'working'], a: 0, codes: ['s3'], band: 'B1',
          why: 'الفاعل she مفرد غايب، فالفعل لازم ياخد -s: she works.' },
        { q: '___ you work with Excel?', opts: ['Do', 'Are', 'Is', 'Does'], a: 0, codes: ['be_do', 'word_q'], band: 'B1',
          why: 'الفعل work مش be، فالسؤال بـ Do: Do you work…?' },
        { q: '___ with your point about the budget.', opts: ['I agree', 'I am agree', 'I am agreeing', 'I have agree'], a: 0, codes: ['iam_agree'], band: 'B1',
          why: 'agree فعل. I agree — مفيش am.' },
        { q: 'I sent ___ email to the client this morning.', opts: ['an', 'a', 'the', '—'], a: 0, codes: ['art'], band: 'B1',
          why: 'email بيبدأ بحركة، فـ an مش a. وأول مرة تذكرها → نكرة.' },
        { q: '___ is difficult in Egypt right now.', opts: ['Life', 'The life', 'A life', 'Lives'], a: 0, codes: ['art_extra'], band: 'B2',
          why: 'كلام عام عن الحياة كلها → من غير the.' },
        { q: 'I need more ___ about the invoice.', opts: ['information', 'informations', 'an information', 'information(s)'], a: 0, codes: ['countable'], band: 'B2',
          why: 'information غير معدودة. عايز تعدها؟ a piece of information.' },
        { q: 'I ___ the report yesterday.', opts: ['sent', 'have sent', 'have send', 'sended'], a: 0, codes: ['pp_past', 'past_irr'], band: 'B1',
          why: 'yesterday وقت محدد خلص → past simple: sent.' },
        { q: 'I ___ here since 2021.', opts: ['have worked', 'work', 'worked', 'am working'], a: 0, codes: ['since_for', 'pp_past'], band: 'B1',
          why: 'since + نقطة بداية، والحاجة مستمرة → present perfect.' },
        { q: 'The meeting is ___ Monday morning.', opts: ['on', 'in', 'at', 'by'], a: 0, codes: ['prep_time'], band: 'B1',
          why: 'اليوم on، الساعة at، الشهر in.' },
        { q: 'It depends ___ the client.', opts: ['on', 'of', 'from', 'with'], a: 0, codes: ['prep_verb'], band: 'B2',
          why: 'depend on — الحرف ثابت مع الفعل.' },
        { q: 'She’s responsible ___ the monthly close.', opts: ['for doing', 'to do', 'for do', 'of doing'], a: 0, codes: ['gerund', 'prep_verb'], band: 'B2',
          why: 'بعد حرف الجر الفعل بياخد -ing: responsible for doing.' },
        { q: 'Which question is correct?', opts: ['Where do you work?', 'Where you work?', 'Where you are working?', 'Where do you working?'], a: 0, codes: ['word_q'], band: 'B1',
          why: 'كلمة سؤال + do + فاعل + فعل.' },
        { q: 'We don’t have ___ time before the deadline.', opts: ['much', 'many', 'a lot', 'few'], a: 0, codes: ['much_many'], band: 'B1',
          why: 'time غير معدود، وفي النفي بنستخدم much.' },
        { q: 'This quarter is ___ than the last one.', opts: ['better', 'more better', 'more good', 'best'], a: 0, codes: ['compar'], band: 'B1',
          why: 'good → better. مفيش more معاها.' },
        { q: 'He ___ the payment last week.', opts: ['made', 'maked', 'maded', 'make'], a: 0, codes: ['past_irr'], band: 'B1',
          why: 'make → made.' },
        { q: '___ three mistakes in this sheet.', opts: ['There are', 'It has', 'There is', 'They have'], a: 0, codes: ['there_is'], band: 'B1',
          why: 'وجود حاجة → there is / there are. والجمع are.' },
        { q: 'I’ll ___ the numbers and call you back.', opts: ['look into', 'look', 'see into', 'look at into'], a: 0, codes: ['phrasal'], band: 'B2',
          why: 'look into = يفحص. الفعل لوحده معناه حاجة تانية.' },
        { q: 'Could you ___?', opts: ['explain this to me', 'explain me this', 'explain to me this', 'explain me'], a: 0, codes: ['verb_pattern'], band: 'B2',
          why: 'explain something to someone — مش explain me.' },
        { q: 'The client just called — I ___ send the file now.', opts: ['’ll', '’m going to', 'will be', 'going to'], a: 0, codes: ['future'], band: 'B2',
          why: 'قرار في اللحظة → will.' },
        { q: 'Which spelling is correct?', opts: ['receive', 'recieve', 'receve', 'recive'], a: 0, codes: ['spelling'], band: 'B1',
          why: 'i قبل e إلا بعد c: receive.' },
        { q: 'Which sentence is correct?', opts: ['I’m 25 years old.', 'I have 25 years.', 'I have 25 years old.', 'My age is 25 years.'], a: 0, codes: ['word_choice'], band: 'B1',
          why: 'العمر بـ be: I’m 25 years old.' },
        { q: '“How was your weekend?” — the best answer:', opts: ['Good, thanks — we went to the beach. How about you?', 'Good.', 'It was good, thanks.', 'Yes.'], a: 0, codes: ['small_talk'], band: 'B1',
          why: 'رد + معلومة + سؤال. ده اللي بيمدّ الكلام.' }
      ]
    },

    /* ---------------- vocabulary ---------------- */
    {
      id: 'vocab', skill: 'vocabulary', items: [
        { q: 'Money customers owe you but haven’t paid yet is ___.', opts: ['accounts receivable', 'accounts payable', 'payroll', 'cash flow'], a: 0, band: 'B2', codes: ['word_choice'],
          why: 'receivable = اللي ليك، payable = اللي عليك.' },
        { q: 'To “reconcile” an account means to ___.', opts: ['make the records match the bank', 'close the account', 'open a new account', 'pay the balance'], a: 0, band: 'B2', codes: [],
          why: 'المطابقة بين سجلاتك وكشف البنك.' },
        { q: 'We need to ___ the budget for next year.', opts: ['prepare', 'do', 'make up', 'invent'], a: 0, band: 'B2', codes: ['word_choice'],
          why: 'prepare a budget — collocation ثابتة.' },
        { q: 'He’s ___ charge of the accounting team.', opts: ['in', 'on', 'at', 'with'], a: 0, band: 'B1', codes: ['prep_verb'],
          why: 'in charge of.' },
        { q: 'The report is ___ — I’ll send it tomorrow.', opts: ['almost done', 'almost did', 'near finished', 'about finish'], a: 0, band: 'B2', codes: [],
          why: 'almost done = خلص تقريبًا.' },
        { q: '“Please find ___ the signed contract.”', opts: ['attached', 'attaching', 'attach', 'in attach'], a: 0, band: 'B2', codes: ['formal_email'],
          why: 'الصيغة الثابتة في الإيميلات: please find attached.' }
      ]
    },

    /* ---------------- reading ---------------- */
    {
      id: 'reading', skill: 'reading', passages: [
        {
          title: 'Email from your manager', band: 'B2',
          text: 'Hi Galal,\n\nThanks for sending the October figures. I have two comments. First, the receivables total looks higher than last month — could you check whether the Halan account was included twice? Second, the client asked for a breakdown by branch, not by product, so please redo that page before Thursday.\n\nI know this is short notice. If the data is not ready by Wednesday afternoon, tell me and we will move the meeting to next week.\n\nThanks,\nNadia',
          items: [
            { q: 'What does Nadia want checked?', opts: ['Whether one account was counted twice', 'Whether the figures are late', 'Whether the client paid', 'Whether the meeting moved'], a: 0, band: 'B2', codes: [] },
            { q: 'What should change in the report?', opts: ['The breakdown should be by branch', 'The totals should be in dollars', 'The meeting should be longer', 'The client should be removed'], a: 0, band: 'B2', codes: [] },
            { q: 'What does “short notice” mean here?', opts: ['Very little time to prepare', 'A short email', 'A small mistake', 'A short meeting'], a: 0, band: 'B2', codes: [] },
            { q: 'What should Galal do if the data is late?', opts: ['Tell Nadia so the meeting can move', 'Send it anyway', 'Ask the client', 'Cancel the report'], a: 0, band: 'B2', codes: [] },
            { q: 'The tone of the email is:', opts: ['Direct but friendly', 'Angry', 'Very formal and cold', 'Sarcastic'], a: 0, band: 'B2', codes: ['formal_email'] }
          ]
        },
        {
          title: 'Short article', band: 'C1',
          text: 'For years, managers assumed that people who were visible in the office were working harder. Remote work has made that assumption harder to defend. Studies of knowledge workers now suggest that output depends far less on hours at a desk than on how clearly a task is defined and how quickly feedback arrives. The teams that struggled after going remote were rarely the ones with the least discipline; they were the ones whose managers had never written down what “done” meant. What looks like a productivity problem is often a communication problem wearing a disguise.',
          items: [
            { q: 'What assumption does the writer question?', opts: ['That visible presence equals hard work', 'That remote work is impossible', 'That feedback slows teams down', 'That managers work longer hours'], a: 0, band: 'C1', codes: [] },
            { q: 'According to the text, what matters most for output?', opts: ['Clear tasks and fast feedback', 'Longer hours', 'More meetings', 'Office attendance'], a: 0, band: 'C1', codes: [] },
            { q: 'Which teams struggled after going remote?', opts: ['Those with unclear definitions of “done”', 'Those with the least discipline', 'Those with no managers', 'Those with too much feedback'], a: 0, band: 'C1', codes: [] },
            { q: '“A communication problem wearing a disguise” means:', opts: ['It looks like something else but is really about communication', 'People hide problems from managers', 'Communication is impossible remotely', 'Disguises are common in offices'], a: 0, band: 'C1', codes: [] },
            { q: 'The writer’s attitude is:', opts: ['Analytical and mildly critical of managers', 'Hostile to remote work', 'Neutral to the point of saying nothing', 'Strongly enthusiastic'], a: 0, band: 'C1', codes: [] }
          ]
        }
      ]
    },

    /* ---------------- listening ---------------- */
    {
      id: 'listening', skill: 'listening', clips: [
        {
          title: 'Airport announcement', band: 'B1', note: 'إعلان مطار. اسمع مرتين قبل ما تجاوب.',
          lines: ['Good evening, passengers. Flight MS nine eight five to Cairo is now boarding at gate twenty-two. Please have your passport and boarding pass ready. The flight is full, so we ask you to board by rows, starting from the back. Boarding closes fifteen minutes before departure.'],
          items: [
            { q: 'Which gate?', opts: ['22', '12', '20', '32'], a: 0, band: 'B1', codes: ['numbers_ear'] },
            { q: 'How should passengers board?', opts: ['By rows, from the back', 'All at once', 'By seat class', 'By ticket number'], a: 0, band: 'B1', codes: ['fast_listen'] },
            { q: 'When does boarding close?', opts: ['15 minutes before departure', '5 minutes before departure', '50 minutes before departure', 'At departure time'], a: 0, band: 'B1', codes: ['numbers_ear'] }
          ],
          reductions: [{ from: 'fifteen minutes', to: 'fif’n minutes' }, { from: 'ask you to', to: 'as-kya-ta' }]
        },
        {
          title: 'Client on the phone', band: 'B2', note: 'عميل بيعتذر عن تأخير. الكلام متصل وسريع.',
          lines: ['Hi, it’s Omar from Delta Trading. Listen, I’m calling about the invoice you sent last week — we’re gonna need another copy, I’m afraid. The one I got was addressed to our old branch. Could you send it again today if you can? I’d appreciate it. And if there’s any problem with the amount, just let me know before Thursday.'],
          items: [
            { q: 'Why is Omar calling?', opts: ['He needs another copy of the invoice', 'He wants a discount', 'He is closing the account', 'He wants a meeting'], a: 0, band: 'B2', codes: ['fast_listen'] },
            { q: 'What was wrong with the invoice?', opts: ['It was addressed to the old branch', 'The amount was wrong', 'It was in English', 'It was late'], a: 0, band: 'B2', codes: ['fast_listen'] },
            { q: 'What does “I’m afraid” mean here?', opts: ['Polite apology, not fear', 'He is scared', 'He is angry', 'He is joking'], a: 0, band: 'B2', codes: ['small_talk'] }
          ],
          reductions: [{ from: 'going to', to: 'gonna' }, { from: 'if you can', to: 'if-ya-can' }, { from: 'let me know', to: 'lemme know' }]
        },
        {
          title: 'In the meeting', band: 'C1', note: 'اجتماع سريع. اسمع عادي الأول.',
          lines: ['Okay, so where we are is — we’ve got the numbers for Q3, but the variance analysis isn’t done, which is what’s holding up the board pack. What I’d suggest is we ship the pack with a one-page summary and flag the rest as provisional. That way nobody’s sitting on their hands waiting for us. Any objections?'],
          items: [
            { q: 'What is holding up the board pack?', opts: ['The variance analysis is not finished', 'The Q3 numbers are missing', 'The board cancelled', 'The summary is too long'], a: 0, band: 'C1', codes: ['fast_listen'] },
            { q: 'What does the speaker suggest?', opts: ['Send it with a summary and mark the rest provisional', 'Wait until everything is ready', 'Cancel the pack', 'Ask the board for more time'], a: 0, band: 'C1', codes: [] },
            { q: '“Nobody’s sitting on their hands” means:', opts: ['Nobody is waiting and doing nothing', 'Nobody is working', 'Everyone is busy', 'Nobody is listening'], a: 0, band: 'C1', codes: ['phrasal'] }
          ],
          reductions: [{ from: 'where we are is', to: 'where-we-are-is' }, { from: 'what I’d suggest is', to: 'whad-I’d-suggest-is' }]
        }
      ]
    },

    /* ---------------- writing ---------------- */
    {
      id: 'writing', skill: 'writing', tasks: [
        {
          prompt: 'Write 3 sentences to a client: you received their invoice, you will pay on Thursday, and you need a receipt.',
          ar: 'اكتب زي ما بتبعت إيميل شغل حقيقي.', min: 25, band: 'B1',
          checks: [
            { code: 'iam_agree', re: '\\bi\\s+am\\s+(agree|understand|need|have|know)\\b', msg: 'I am + فعل' },
            { code: 's3', re: '\\b(he|she|it)\\s+(go|work|send|need|want|have|do|make|take|pay)\\b', msg: 'ناقص -s مع he/she/it' },
            { code: 'art', re: '\\b(sent|send|received|receive|need)\\s+(invoice|receipt|email|copy|report)\\b', msg: 'اسم مفرد من غير a/the' },
            { code: 'spelling', re: '\\b(recieve|definately|becuase|seperate|tommorow|recipt)\\b', msg: 'إملاء' },
            { code: 'word_choice', re: '\\bi\\s+have\\s+\\d+\\s+years\\b', msg: 'العمر بـ be' }
          ]
        },
        {
          prompt: 'Write a short email to a colleague asking for last month’s bank statement. Be polite, and say why you need it.',
          ar: 'إيميل شغل قصير — افتتاح، طلب مؤدب، قفلة.', min: 35, band: 'B2',
          checks: [
            { code: 'formal_email', re: '\\b(give me|send me now|do the needful|i want)\\b', msg: 'نبرة مش مؤدبة' },
            { code: 'art', re: '\\b(need|send|attach)\\s+(statement|copy|document)\\b', msg: 'ناقص a/the' },
            { code: 'pp_past', re: '\\b(yesterday|last week|last month)\\b[^.]{0,40}\\bhave\\b', msg: 'have + وقت محدد' }
          ]
        },
        {
          prompt: 'In about 60 words: should companies let people work from home? Give one reason and one example.',
          ar: 'رأي + سبب + مثال. من غير ترجمة حرفية.', min: 45, band: 'C1',
          checks: [
            { code: 'countable', re: '\\b(informations|advices|equipments|staffs|researches)\\b', msg: 'اسم غير معدود اتجمع' },
            { code: 'art_extra', re: '\\bthe\\s+(life|work|people|money)\\b', msg: 'the زيادة قبل كلام عام' },
            { code: 'gerund', re: '\\b(for|of|about|in|at)\\s+(to\\s+\\w+|\\w+\\s+to)\\b', msg: 'بعد حرف الجر لازم -ing' }
          ]
        }
      ]
    },

    /* ---------------- speaking ---------------- */
    {
      id: 'speaking', skill: 'speaking', tasks: [
        { kind: 'read', band: 'B1', target: 'I think the third quarter was stronger than we expected.', codes: ['th', 'clusters'], ar: 'ركّز على th في think و third.' },
        { kind: 'read', band: 'B2', target: 'Could you please send me a copy of the invoice?', codes: ['pb', 'vw', 'linking'], ar: 'p في please و copy، و v في invoice.' },
        { kind: 'answer', band: 'B1', prompt: 'Tell me about your job. What do you do every day?', ar: '٢٠ ثانية. متقلقش من الغلط — المهم تتكلم.', codes: ['s3', 'be_do', 'think_arabic'], key: ['I work', 'I do', 'I check'] },
        { kind: 'answer', band: 'B1', prompt: 'What did you do last weekend?', ar: 'استخدم الماضي.', codes: ['past_irr', 'pp_past'], key: ['went', 'was', 'saw'] },
        { kind: 'answer', band: 'B2', prompt: 'A client is angry because a delivery is late. What do you say to them?', ar: 'اعتذار + سبب + حل.', codes: ['formal_email', 'small_talk'], key: ['apologize', 'sorry', 'we will'] }
      ]
    }
  ]
};
