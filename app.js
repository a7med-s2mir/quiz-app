const SECONDS = 20, app = document.getElementById('app');
let i, score, answers, left, timer, QS = [], streak = 0, bestStreak = 0;
const best = () => Number(localStorage.getItem('quiz-best') || 0);
const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
function shuffle(a) { a = [...a]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }

function start() {
  i = 0; score = 0; answers = []; streak = 0; bestStreak = 0;
  QS = shuffle(QUESTIONS).map((x) => { const o = shuffle(x.o.map((text, k) => ({ text, ok: k === x.a }))); return { q: x.q, o: o.map((z) => z.text), a: o.findIndex((z) => z.ok) }; });
  question();
}
function question() {
  clearInterval(timer);
  const Q = QS[i]; left = SECONDS;
  app.replaceChildren();
  const top = el('div', 'top'); top.append(el('span', '', `السؤال ${i + 1} من ${QS.length}  ·  سلسلة صحيحة: ${streak}`), el('span', '', `أفضل نتيجة: ${best()}/${QS.length}`));
  const bar = el('div', 'bar'); const fill = el('i'); fill.style.width = ((i + 1) / QS.length) * 100 + '%'; bar.append(fill);
  const t = el('div', 'time'); t.style.width = '100%';
  const h = el('h2', '', Q.q);
  app.append(top, bar, t, h);
  const btns = Q.o.map((text, idx) => { const b = el('button', 'opt'); b.append(el('span', 'ltr', 'ABCD'[idx]), el('span', '', text)); b.dir = 'auto'; b.onclick = () => choose(idx); app.append(b); return b; });
  function choose(idx) {
    clearInterval(timer);
    btns.forEach((b, k) => { b.disabled = true; if (k === Q.a) b.classList.add('ok'); });
    if (idx === Q.a) { score++; streak++; bestStreak = Math.max(bestStreak, streak); } else { streak = 0; }
    if (idx === Q.a) {} else if (idx >= 0) btns[idx].classList.add('no');
    answers.push({ q: Q.q, ok: idx === Q.a, timeout: idx < 0 });
    const next = el('button', 'btn', i + 1 < QS.length ? 'السؤال التالي' : 'شوف النتيجة');
    next.onclick = () => { i++; i < QS.length ? question() : finish(); }; app.append(next); next.focus();
  }
  timer = setInterval(() => { left--; t.style.width = (left / SECONDS) * 100 + '%'; if (left <= 0) choose(-1); }, 1000);
}
function finish() {
  clearInterval(timer);
  if (score > best()) localStorage.setItem('quiz-best', score);
  app.replaceChildren(el('p', 'center', 'نتيجتك'), el('div', 'score', `${score} / ${QS.length}`), el('p', 'center', `أطول سلسلة إجابات صحيحة: ${bestStreak}`),
    el('p', 'center', score >= 8 ? 'ممتاز! مستواك قوي 👏' : score >= 5 ? 'كويس، راجع الأسئلة الغلط' : 'محتاج مراجعة، حاول تاني'));
  const ul = el('ul'); answers.forEach((a) => ul.append(el('li', a.ok ? 'good' : 'bad', (a.ok ? '✓ ' : a.timeout ? '⏱ ' : '✗ ') + a.q)));
  const again = el('button', 'btn', 'ابدأ من جديد'); again.onclick = start;
  app.append(ul, again);
}
start();
