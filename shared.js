// Shared by the three landing options: language switch, video control, demo links.
{
const $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const words = $$('[data-en]');
words.forEach(e => e.dataset.ar = e.textContent);
const labels = $$('[data-en-label]');
labels.forEach(e => e.dataset.arLabel = e.getAttribute('aria-label'));
const pick = (ar, en) => root.lang === 'en' ? en : ar;
const videoLabel = () => $$('.vp').forEach(b => {
  const on = !document.querySelector('video').paused;
  b.textContent = on ? pick('إيقاف الفيديو', 'Pause video') : pick('تشغيل الفيديو', 'Play video');
});
function setLang(l) {
  root.lang = l; root.dir = l === 'en' ? 'ltr' : 'rtl';
  words.forEach(e => e.textContent = e.dataset[l]);
  labels.forEach(e => e.setAttribute('aria-label', l === 'en' ? e.dataset.enLabel : e.dataset.arLabel));
  $$('.lang').forEach(b => { b.textContent = l === 'en' ? 'العربية' : 'English'; b.lang = l === 'en' ? 'ar' : 'en'; });
  videoLabel();
}
$$('.lang').forEach(b => b.onclick = () => setLang(root.lang === 'en' ? 'ar' : 'en'));

const v = document.querySelector('video');
if (v) {
  v.onplay = v.onpause = videoLabel;
  if (v.autoplay && matchMedia('(prefers-reduced-motion:reduce)').matches) { v.autoplay = false; v.pause(); }
  $$('.vp').forEach(b => b.onclick = () => v.paused ? v.play() : v.pause());
}

// Legal pages have no text yet, so these links only say so.
const note = document.createElement('div');
note.setAttribute('role', 'status'); note.className = 'note'; document.body.append(note);
let timer;
$$('[data-go]').forEach(a => a.onclick = e => {
  e.preventDefault(); note.textContent = pick('النص القانوني يصل من محامي الشركة', 'The legal text comes from the company lawyer');
  note.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => note.classList.remove('on'), 3200);
});
// Keep the chosen language when moving into the prototype.
$$('[data-app]').forEach(a => a.addEventListener('click', () => { const [p, h] = a.getAttribute('href').split('#'); a.href = p.split('?')[0] + (root.lang === 'en' ? '?lang=en' : '') + '#' + h; }));
setLang(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar');
}
