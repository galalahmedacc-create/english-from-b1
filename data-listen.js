/* ============================================================
   English from B1 — listening lab (General American, real situations)
   النص مخفي لحد ما تجاوب
   ============================================================ */
window.LISTEN = [
  {
    id: 'li-airport', level: 'B1', title: 'إعلان في المطار', note: 'إعلان واحد، سرعة عادية.',
    lines: ['Good evening, passengers. Flight MS nine eight five to Cairo is now boarding at gate twenty-two. Please have your passport and boarding pass ready. Boarding closes fifteen minutes before departure.'],
    reductions: [{ from: 'fifteen', to: 'fif’n' }, { from: 'boarding at gate', to: 'boardin-at-gate' }],
    items: [
      { q: 'Which gate?', opts: ['22', '12', '20', '32'], a: 0, codes: ['numbers_ear'] },
      { q: 'What do you need ready?', opts: ['Passport and boarding pass', 'Only a passport', 'A printed ticket', 'Cash'], a: 0, codes: [] },
      { q: 'Boarding closes:', opts: ['15 minutes before departure', '5 minutes before', 'at departure', '50 minutes before'], a: 0, codes: ['numbers_ear'] }
    ]
  },
  {
    id: 'li-call1', level: 'B1', title: 'مكالمة قصيرة', note: 'زميل بيتكلم بسرعة طبيعية.',
    lines: ['Hey, it’s Sara. Are you in the office tomorrow? I need to borrow your laptop for the training session. Mine’s at the repair shop. I’ll bring it back by five, I promise.'],
    reductions: [{ from: 'mine is', to: 'mine’s' }, { from: 'bring it back', to: 'bring-it-back' }],
    items: [
      { q: 'What does Sara need?', opts: ['A laptop', 'A phone', 'A car', 'A desk'], a: 0, codes: [] },
      { q: 'Why?', opts: ['For a training session', 'For a meeting with a client', 'To write a report', 'To fix it'], a: 0, codes: [] },
      { q: 'When will she return it?', opts: ['By 5', 'By 4', 'Tomorrow morning', 'Next week'], a: 0, codes: ['numbers_ear'] }
    ]
  },
  {
    id: 'li-client', level: 'B2', title: 'عميل بيعتذر', note: 'مكالمة شغل — الكلام متصل.',
    lines: ['Hi, it’s Omar from Delta Trading. Listen, I’m calling about the invoice you sent last week — we’re gonna need another copy, I’m afraid. The one I got was addressed to our old branch. Could you send it again today if you can? I’d appreciate it.'],
    reductions: [{ from: 'going to', to: 'gonna' }, { from: 'if you can', to: 'if-ya-can' }, { from: 'let me know', to: 'lemme know' }],
    items: [
      { q: 'Why is Omar calling?', opts: ['He needs another copy of the invoice', 'He wants a discount', 'He is closing the account', 'He wants a meeting'], a: 0, codes: ['fast_listen'] },
      { q: 'What was wrong with it?', opts: ['Addressed to the old branch', 'Wrong amount', 'Wrong language', 'It was late'], a: 0, codes: ['fast_listen'] },
      { q: '“I’m afraid” here means:', opts: ['A polite apology', 'He is scared', 'He is angry', 'He is joking'], a: 0, codes: ['small_talk'] }
    ]
  },
  {
    id: 'li-meeting', level: 'B2', title: 'اجتماع قصير', note: 'تلاتة بيتكلموا. ركز على القرار.',
    lines: ['Okay, quick update. The supplier confirmed the shipment on Tuesday, but the customs paperwork is still missing. So we have two options: we can pay the express clearance fee, or we wait another week. I’d rather pay and keep the client happy — it’s about two thousand pounds.'],
    reductions: [{ from: 'I would rather', to: 'I’d rather' }, { from: 'about two thousand', to: '’bout two thousand' }],
    items: [
      { q: 'What is missing?', opts: ['Customs paperwork', 'The shipment', 'The client’s address', 'The payment'], a: 0, codes: ['fast_listen'] },
      { q: 'What does the speaker prefer?', opts: ['Pay the express fee', 'Wait a week', 'Cancel the order', 'Call the client'], a: 0, codes: [] },
      { q: 'How much is the fee?', opts: ['About 2,000', 'About 200', 'About 20,000', 'About 12,000'], a: 0, codes: ['numbers_ear'] }
    ]
  },
  {
    id: 'li-fast', level: 'C1', title: 'كلام سريع — مدير مشغول', note: 'سرعة أعلى من العادي. اسمع مرة، وبعدين ١.٢٥×.',
    lines: ['Look, I’ve only got two minutes, so here’s the thing: the board wants the forecast by Friday, and honestly I don’t think we’re gonna make it unless somebody takes the revenue side off my plate. Can you own that part? I’ll handle the cost side and the commentary.'],
    reductions: [{ from: 'here is the thing', to: 'here’s-the-thing' }, { from: 'going to make it', to: 'gonna make it' }, { from: 'off my plate', to: 'off-my-plate' }],
    items: [
      { q: 'What does the manager want?', opts: ['The other person to own the revenue side', 'A longer deadline', 'A new forecast model', 'To cancel the board meeting'], a: 0, codes: ['fast_listen'] },
      { q: 'What will the manager handle?', opts: ['Cost side and commentary', 'Revenue only', 'Nothing', 'The board'], a: 0, codes: [] },
      { q: '“Off my plate” means:', opts: ['Removed from my responsibilities', 'Eaten quickly', 'Written down', 'Delayed'], a: 0, codes: ['phrasal'] }
    ]
  },
  {
    id: 'li-noise', level: 'C1', title: 'في مكان فيه دوشة', note: 'نفس الموقف بس فيه خلفية — زي الحياة.',
    lines: ['Sorry, it’s really loud in here — I’m at the conference. Listen, the numbers you sent, the third column doesn’t match the summary. Could you double-check it before the client sees it? I’ll be back in the office around six.'],
    noisy: true,
    reductions: [{ from: 'does not', to: 'doesn’t' }, { from: 'around six', to: '’round six' }],
    items: [
      { q: 'Where is the speaker?', opts: ['At a conference', 'In the office', 'At home', 'In a taxi'], a: 0, codes: ['fast_listen'] },
      { q: 'What is wrong?', opts: ['The third column does not match the summary', 'The client is angry', 'The file is missing', 'The numbers are old'], a: 0, codes: ['fast_listen'] },
      { q: 'When is he back?', opts: ['Around 6', 'At 5', 'At 7', 'Tomorrow'], a: 0, codes: ['numbers_ear'] }
    ]
  }
];
