/* ============================================================
   English from B1 — listening lab, second set
   دوشة · متكلمين اتنين · سرعة أعلى · أكسنت
   ============================================================ */
window.LISTEN = (window.LISTEN || []).concat([
  {
    id: 'li-handover', level: 'B2', title: 'تسليم شيفت — متكلمين اتنين',
    note: 'اتنين بيتكلموا بالتبادل. ركز على مين مسئول عن إيه.',
    lines: [
      'Okay, so before I go — the Cairo client called twice. He wants the revised invoice, not the original.',
      'The revised one? That’s the one with the new VAT number, right?',
      'Exactly. I’ve left it on the shared drive under “Cairo — final”. Send it today, please, otherwise he’ll escalate.',
      'Got it. And the payment he made last week?',
      'That one’s already reconciled. Don’t touch it.'
    ],
    reductions: [{ from: 'he will', to: 'he’ll' }, { from: 'that is', to: 'that’s' }, { from: 'do not', to: 'don’t' }],
    items: [
      { q: 'What does the client want?', opts: ['The revised invoice', 'The original invoice', 'A refund', 'A meeting'], a: 0, codes: ['fast_listen'] },
      { q: 'Where is the file?', opts: ['On the shared drive', 'In an email', 'On the printer', 'With the client'], a: 0, codes: ['fast_listen'] },
      { q: 'What should NOT be touched?', opts: ['Last week’s payment', 'The invoice', 'The shared drive', 'The VAT number'], a: 0, codes: ['fast_listen'] }
    ]
  },
  {
    id: 'li-cafe', level: 'B2', title: 'في كافيه فيه دوشة',
    note: 'دوشة خلفية — زي مكالمة من مكان عام.',
    lines: [
      'Hi, can you hear me? I’m in a café, so it’s a bit noisy. Listen, about Thursday — I can’t make the morning, but any time after two works for me. Can you move it? And can you ask Nadia to send the agenda beforehand?',
    ],
    noisy: true,
    reductions: [{ from: 'cannot', to: 'can’t' }, { from: 'any time after two', to: 'any-time-after-two' }],
    items: [
      { q: 'What time works?', opts: ['After 2', 'Before 2', 'At 10', 'Any morning'], a: 0, codes: ['numbers_ear', 'fast_listen'] },
      { q: 'What should Nadia send?', opts: ['The agenda', 'The invoice', 'The file', 'The report'], a: 0, codes: ['fast_listen'] },
      { q: 'Why is the call difficult?', opts: ['Background noise', 'Bad connection only', 'He is whispering', 'He is driving'], a: 0, codes: ['fast_listen'] }
    ]
  },
  {
    id: 'li-accent', level: 'C1', title: 'مورد بأكسنت — سرعة عالية',
    note: 'مورد بيتكلم بسرعة وبأكسنت مختلف. اسمع مرتين قبل الإجابة.',
    lines: [
      'Right, so the situation is this — we’ve got the stock, but the shipment’s stuck at customs because the paperwork wasn’t stamped. I can push it through by Thursday if you send me the original certificate today. Otherwise it’s another week, minimum.',
    ],
    reductions: [{ from: 'we have got', to: 'we’ve got' }, { from: 'shipment is', to: 'shipment’s' }, { from: 'was not', to: 'wasn’t' }],
    items: [
      { q: 'Why is the shipment stuck?', opts: ['The paperwork was not stamped', 'The stock is missing', 'Customs is closed', 'The price changed'], a: 0, codes: ['fast_listen'] },
      { q: 'What does he need today?', opts: ['The original certificate', 'A payment', 'A new order', 'A phone call'], a: 0, codes: ['fast_listen'] },
      { q: 'What happens if he doesn’t get it?', opts: ['Another week at least', 'The order is cancelled', 'The price doubles', 'Nothing'], a: 0, codes: ['fast_listen'] }
    ]
  },
  {
    id: 'li-voicemail', level: 'C1', title: 'رسالة صوتية بأرقام',
    note: 'رسالة مسجلة. الأرقام هي المهمة هنا.',
    lines: [
      'Hi, it’s Rania from the audit team. Two things. First, the deadline moved from the fifteenth to the thirtieth of this month. Second, we need the supporting documents for three accounts — the numbers are 4 0 2 1, 4 0 2 8, and 4 1 3 0. Could you send them to the shared folder by Friday? Thanks.',
    ],
    reductions: [{ from: 'forty twenty-one', to: 'four-oh-two-one' }, { from: 'could you', to: 'couldja' }],
    items: [
      { q: 'The new deadline is the:', opts: ['30th', '15th', '13th', '3rd'], a: 0, codes: ['numbers_ear'] },
      { q: 'How many accounts need documents?', opts: ['Three', 'Two', 'Four', 'Thirteen'], a: 0, codes: ['numbers_ear'] },
      { q: 'Where should the documents go?', opts: ['The shared folder', 'Email', 'The printer', 'The audit team'], a: 0, codes: ['fast_listen'] }
    ]
  }
]);
