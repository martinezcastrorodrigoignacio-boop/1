// MODULOS PRO 7/7: CORRECTOR GRAMATICAL + DIALOGOS MULTI-VOZ

const MULTI_DIALOGUES = [
  {
    l: "A2",
    title: "Listening Section 1: Accommodation Booking (2 Speakers)",
    turns: [
      { role: "A", text: "Good morning, Perth Student Housing. How can I help you today?" },
      { role: "B", text: "Hi, I'm looking for a single room near the university starting next Monday." },
      { role: "A", text: "We have a furnished room available on Hay Street for two hundred and forty dollars per week, including electricity." },
      { role: "B", text: "That sounds great. Can I come to inspect it tomorrow at ten thirty?" }
    ],
    q: "How much is the weekly rent for the room on Hay Street?",
    opts: ["$214 per week", "$240 per week", "$245 per week"],
    ans: 1
  },
  {
    l: "B2",
    title: "Listening Section 3: Academic Research Tutorial (Tutor & Student)",
    turns: [
      { role: "A", text: "So, Mark, how is your literature review on renewable energy progressing?" },
      { role: "B", text: "I've analyzed thirty journal articles, Professor, and found that solar storage costs dropped by sixty percent over five years." },
      { role: "A", text: "Excellent. Make sure you also address grid reliability in rural areas before submitting your draft on Thursday." },
      { role: "B", text: "Understood. I will include a dedicated section on rural microgrids." }
    ],
    q: "What did the tutor advise Mark to include before Thursday?",
    opts: ["More journal articles", "Grid reliability in rural areas", "A survey of urban households"],
    ans: 1
  },
  {
    l: "C1",
    title: "Listening Section 3: Urban Planning Seminar (2 Researchers)",
    turns: [
      { role: "A", text: "While high-density housing curbs urban sprawl, critics argue it exacerbates heat retention in city centers." },
      { role: "B", text: "True, yet integrating vertical forests and reflective roofing materials can mitigate those thermal effects substantially." },
      { role: "A", text: "Do we have empirical data proving that approach is financially feasible for developing municipalities?" },
      { role: "B", text: "Recent pilot projects in Singapore demonstrate a net energy saving within seven years." }
    ],
    q: "How can vertical forests and reflective roofs help high-density cities?",
    opts: ["They eliminate construction costs", "They mitigate urban heat retention", "They prevent population growth"],
    ans: 1
  }
];

function playMultiDialogue(idx, accent) {
  const dlg = MULTI_DIALOGUES[idx % MULTI_DIALOGUES.length];
  speechSynthesis.cancel();
  const voices = speechSynthesis.getVoices().filter(v => v.lang.startsWith(accent.slice(0, 2)));
  dlg.turns.forEach((turn, i) => {
    const u = new SpeechSynthesisUtterance(turn.text);
    u.lang = accent;
    u.pitch = turn.role === "A" ? 0.92 : 1.18;
    u.rate = turn.role === "A" ? 0.93 : 0.98;
    if (voices.length > 1) u.voice = voices[i % voices.length];
    speechSynthesis.speak(u);
  });
}

function analyzeGrammarPro(text) {
  const issues = [];
  const rules = [
    { re: /\b(people|children|men|women|students)\s+(is|was|has)\b/gi, msg: "Concordancia sujeto-verbo: usa 'are / were / have' con sustantivos plurales (ej. 'people are')." },
    { re: /\b(he|she|it|government|society|technology)\s+(are|were|have)\b/gi, msg: "Concordancia singular: usa 'is / was / has' con sujetos singulares (ej. 'government has')." },
    { re: /\bdepend\s+of\b/gi, msg: "Preposición incorrecta: en inglés se dice 'depend on', nunca 'depend of'." },
    { re: /\b(agree|disagree)\s+with\s+that\b/gi, msg: "Estructura: usa 'agree that...' o 'agree with the idea that...'." },
    { re: /\bmore\s+(better|faster|easier|bigger|higher|lower)\b/gi, msg: "Doble comparativo: elimina 'more' delante de adjetivos cortos con '-er'." },
    { re: /\b(informations|advices|equipments|knowledges|researches)\b/gi, msg: "Sustantivo incontable: 'information, advice, equipment, knowledge, research' no llevan '-s' final." },
    { re: /\bin\s+the\s+other\s+hand\b/gi, msg: "Conector fijo: la expresión correcta es 'On the other hand'." },
    { re: /\bfor\s+example,\s+[a-z]+ing\b/gi, msg: "Puntuación académica: después de 'For example,' incluye una oración completa con sujeto y verbo." }
  ];

  rules.forEach(r => {
    const matches = text.match(r.re);
    if (matches) {
      issues.push(`⚠️ <b>"${matches[0]}"</b> ➔ ${r.msg}`);
    }
  });

  const words = text.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(w => w.length > 4);
  const freq = {};
  words.forEach(w => freq[w] = (freq[w] || 0) + 1);
  const repeated = Object.entries(freq).filter(([_, c]) => c >= 4).map(([w, c]) => `"${w}" (${c}x)`);
  if (repeated.length) {
    issues.push(`🔁 <b>Repetición léxica detectada:</b> ${repeated.join(', ')}. Usa sinónimos para subir Lexical Resource a Band 7.0.`);
  }

  return issues;
}
