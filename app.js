const SECONDS = 20, app = document.getElementById('app');
let i, score, answers, left, timer;
const best = () => Number(localStorage.getItem('quiz-best') || 0);
const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
function shuffle(a) { a = [...a]; for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }

function start() {
  i = 0; score = 0; answers = [];
  const n = new URLSearchParams(location.search).get('static'); // used for screenshots
  question();
}
function question() {
  clearInterval(timer);
  const Q = QUESTIONS[i]; left = SECONDS;
  app.replaceChildren();
  const top = el('div', 'top'); top.append(el('span', '', `السؤال ${i + 1} من ${QUESTIONS.length}`), el('span', '', `أفضل نتيجة: ${best()}/${QUESTIONS.length}`));
  const bar = el('div', 'bar'); const fill = el('i'); fill.style.width = (i / QUESTIONS.length) * 100 + '%'; bar.append(fill);
  const t = el('div', 'time'); t.style.width = '100%';
  const h = el('h2', '', Q.q);
  app.append(top, bar, t, h);
  const btns = Q.o.map((text, idx) => { const b = el('button', 'opt', text); b.dir = 'auto'; b.onclick = () => choose(idx); app.append(b); return b; });
  function choose(idx) {
    clearInterval(timer);
    btns.forEach((b, k) => { b.disabled = true; if (k === Q.a) b.classList.add('ok'); });
    if (idx === Q.a) score++; else if (idx >= 0) btns[idx].classList.add('no');
    answers.push({ q: Q.q, ok: idx === Q.a, timeout: idx < 0 });
    const next = el('button', 'btn', i + 1 < QUESTIONS.length ? 'السؤال التالي' : 'شوف النتيجة');
    next.onclick = () => { i++; i < QUESTIONS.length ? question() : finish(); }; app.append(next); next.focus();
  }
  timer = setInterval(() => { left--; t.style.width = (left / SECONDS) * 100 + '%'; if (left <= 0) choose(-1); }, 1000);
}
function finish() {
  clearInterval(timer);
  if (score > best()) localStorage.setItem('quiz-best', score);
  app.replaceChildren(el('p', 'center', 'نتيجتك'), el('div', 'score', `${score} / ${QUESTIONS.length}`),
    el('p', 'center', score >= 8 ? 'ممتاز! مستواك قوي 👏' : score >= 5 ? 'كويس، راجع الأسئلة الغلط' : 'محتاج مراجعة، حاول تاني'));
  const ul = el('ul'); answers.forEach((a) => ul.append(el('li', a.ok ? 'good' : 'bad', (a.ok ? '✓ ' : a.timeout ? '⏱ ' : '✗ ') + a.q)));
  const again = el('button', 'btn', 'ابدأ من جديد'); again.onclick = start;
  app.append(ul, again);
}
start();
