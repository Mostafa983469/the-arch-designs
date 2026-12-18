// Clickable prototype of the buyer and seller screens. One set of screens, three designs.
// Sample data only. Nothing is sent or saved on a server.
{
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'ar';
const D = document.body.dataset.design, app = document.getElementById('app');
const t = (ar, en) => lang === 'ar' ? ar : en;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const num = n => Number(n).toLocaleString('en-US');
const western = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const toNum = s => { const n = parseFloat(western(s || '').replace(/,/g, '')); return isNaN(n) ? null : n; };

/* ---------- lists ---------- */
const TYPES = { APARTMENT: ['شقة', 'Apartment'], VILLA: ['فيلا', 'Villa'], DUPLEX: ['دوبلكس', 'Duplex'], STUDIO: ['استوديو', 'Studio'], SHOP: ['محل', 'Shop'], OFFICE: ['مكتب', 'Office'] };
const FIN = { UNFINISHED: ['بدون تشطيب', 'Unfinished'], SEMI_FINISHED: ['نصف تشطيب', 'Semi-finished'], FULLY_FINISHED: ['تشطيب كامل', 'Fully finished'], SUPER_LUX: ['سوبر لوكس', 'Super lux'] };
const AV = { READY: ['جاهز للتسليم', 'Ready for delivery'], UNDER_CONSTRUCTION: ['تحت الإنشاء', 'Under construction'] };
const GOV = { cairo: ['القاهرة', 'Cairo'], giza: ['الجيزة', 'Giza'] };
const AREA = { // approximate centre points, for the distance part of the score
  newcairo: ['القاهرة الجديدة', 'New Cairo', 'cairo', 30.03, 31.47], nasr: ['مدينة نصر', 'Nasr City', 'cairo', 30.056, 31.33],
  helio: ['مصر الجديدة', 'Heliopolis', 'cairo', 30.09, 31.325], shorouk: ['الشروق', 'El Shorouk', 'cairo', 30.12, 31.61],
  maadi: ['المعادي', 'Maadi', 'cairo', 29.96, 31.26], dokki: ['الدقي', 'Dokki', 'giza', 30.038, 31.212],
  zayed: ['الشيخ زايد', 'Sheikh Zayed', 'giza', 30.04, 30.98] };
const REASON = { SOLD: ['تم بيع العقار', 'Property sold'], OWNER_REQUEST: ['بطلب من المالك', 'Owner requested removal'], NOT_AVAILABLE: ['لم يعد متاحًا', 'No longer available'], INCORRECT_INFO: ['بيانات غير صحيحة', 'Incorrect information'], OTHER: ['سبب آخر', 'Other'] };
const L = p => lang === 'ar' ? p[0] : p[1];
const cat = ty => ty === 'SHOP' || ty === 'OFFICE' ? 'C' : 'H';
// r required, o optional, missing = not shown
const RULES = { APARTMENT: { bed: 'r', bath: 'r', floor: 'r' }, DUPLEX: { bed: 'r', bath: 'r', floor: 'o' }, STUDIO: { bed: 'o', bath: 'r', floor: 'r' }, VILLA: { bed: 'r', bath: 'r' }, SHOP: { bath: 'o', floor: 'o' }, OFFICE: { bath: 'o', floor: 'o' } };

const row = (id, type, area, price, size, bed, bath, floor, fin, av, title, imgs, desc, mine) => ({ id, type, area, price, size, bed, bath, floor, fin, av, title, imgs, desc, mine });
let props = [
  row(1, 'APARTMENT', 'newcairo', 2900000, 130, 3, 2, 2, 'FULLY_FINISHED', 'READY', 'شقة بواجهة بحرية في القاهرة الجديدة', ['living', 'building', 'bedroom', 'kitchen', 'bathroom'], 'شقة بحرية في عمارة هادئة. ريسبشن قطعتان وبلكونة تطل على شارع عريض، ومطبخ مستقل.'),
  row(2, 'VILLA', 'zayed', 9800000, 320, 5, 4, null, 'SUPER_LUX', 'READY', 'فيلا مستقلة بحديقة في الشيخ زايد', ['villa', 'living2', 'kitchen', 'bedroom'], 'فيلا دوران وحديقة خاصة، قريبة من الخدمات والمدارس.'),
  row(3, 'APARTMENT', 'helio', 3600000, 155, 3, 2, 3, 'FULLY_FINISHED', 'READY', 'شقة في عمارة قديمة مميزة بمصر الجديدة', ['heritage', 'arch', 'bedroom', 'bathroom'], 'أسقف عالية وشبابيك واسعة، والعمارة بها مصعد.', true),
  row(4, 'DUPLEX', 'newcairo', 2900000, 130, 3, 2, 1, 'FULLY_FINISHED', 'READY', 'دوبلكس بسلم داخلي وتراس', ['duplex', 'living2', 'terrace', 'kitchen'], 'دوبلكس على مستويين مع تراس خاص.'),
  row(5, 'APARTMENT', 'shorouk', 2700000, 140, 3, 2, 1, 'FULLY_FINISHED', 'READY', 'شقة عائلية في الشروق', ['street', 'living', 'kitchen', 'bedroom'], 'شقة في شارع هادئ ومشجر، مناسبة لعائلة.'),
  row(6, 'STUDIO', 'maadi', 1450000, 52, 0, 1, 4, 'FULLY_FINISHED', 'READY', 'استوديو في المعادي', ['studio', 'bathroom', 'terrace'], 'استوديو صغير بإضاءة طبيعية جيدة.', true),
  row(7, 'SHOP', 'dokki', 4200000, 85, null, 1, 0, 'SEMI_FINISHED', 'READY', 'محل بواجهة زجاجية في الدقي', ['shop'], 'محل على شارع تجاري بواجهة زجاجية كاملة.'),
  row(8, 'OFFICE', 'nasr', 5100000, 190, null, 2, 6, 'FULLY_FINISHED', 'READY', 'مكتب إداري مفتوح في مدينة نصر', ['office', 'bathroom'], 'مساحة مفتوحة تصلح لفريق كبير.'),
  row(9, 'APARTMENT', 'newcairo', 2100000, 118, 2, 1, 5, 'UNFINISHED', 'UNDER_CONSTRUCTION', 'شقة بدون تشطيب بسعر مناسب', ['unfinished', 'building'], 'يمكنك اختيار التشطيب بنفسك.', true),
  row(10, 'APARTMENT', 'dokki', 2800000, 130, 3, 2, 4, 'FULLY_FINISHED', 'READY', 'شقة واسعة في الدقي', ['arch', 'living', 'bedroom', 'bathroom'], 'شقة في موقع حيوي قريب من المواصلات.') ];

/* ---------- state ---------- */
let role = null, filters = {}, applied = {}, // applied: the last valid search
   sort = 'NEWEST', filtersOpen = false, reqEdit = null, draft = null, formErr = {}, shot = 0, modal = null, pendingType = 'BUYER';
const favs = new Set([4, 5]);
let reqs = [{ id: 1, v: 1, open: true, gov: 'cairo', area: 'newcairo', min: 2500000, max: 3000000, type: 'APARTMENT', size: 120, bed: 3, bath: 2, fin: 'FULLY_FINISHED', av: 'READY', notes: '' }, { id: 2, v: 2, open: true, gov: 'cairo', area: 'maadi', max: 1600000, type: 'STUDIO' }];
let notes = [{ pid: 5, kind: 'match', read: false, when: ['اليوم، 10:20 ص', 'Today, 10:20'] }, { pid: 4, kind: 'interest', read: true, when: ['أمس، 8:05 م', 'Yesterday, 20:05'] }];
const me = { BUYER: { name: 'مريم سامي', email: 'buyer@example.com', mobile: '01000000555' }, SELLER: { name: 'سمير عادل', email: 'seller@example.com', mobile: '01100000555' } };

/* ---------- matching, as in docs/technical/matching-algorithm.md ---------- */
const km = (a, b) => { const r = Math.PI / 180, p = AREA[a], q = AREA[b], s = Math.sin((q[3] - p[3]) * r / 2) ** 2 + Math.cos(p[3] * r) * Math.cos(q[3] * r) * Math.sin((q[4] - p[4]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(s)); };
const cl = x => Math.max(0, Math.min(1, x));
function match(q, p) {
  const parts = [], add = (pts, share, why) => parts.push({ pts, share, why });
  if (q.gov) {
    const same = q.area ? p.area === q.area : AREA[p.area][2] === q.gov;
    const d = same ? 0 : q.area ? km(q.area, p.area) : Math.min(...Object.keys(AREA).filter(a => AREA[a][2] === q.gov).map(a => km(a, p.area)));
    add(35, same ? 1 : Math.min(.9, cl(1 - d / 50)), t(`في منطقة قريبة: ${AREA[p.area][0]}، حوالي ${Math.round(d)} كم`, `In a nearby area: ${AREA[p.area][1]}, about ${Math.round(d)} km`));
  }
  let over = 0;
  if (q.max || q.min) {
    const hi = q.max && p.price > q.max ? p.price / q.max - 1 : 0, lo = q.min && p.price < q.min ? 1 - p.price / q.min : 0; over = hi;
    const pc = Math.max(1, Math.round((hi || lo) * 100));
    add(25, cl(1 - (hi || lo) / .25), hi ? t(`أعلى من ميزانيتك بنسبة ${pc}%`, `${pc}% above your budget`) : t(`أقل من ميزانيتك بنسبة ${pc}%`, `${pc}% below your budget`));
  }
  if (q.type) add(15, p.type === q.type ? 1 : .5, t(`${TYPES[p.type][0]} بدلًا من ${TYPES[q.type][0]}`, `${TYPES[p.type][1]} instead of ${TYPES[q.type][1].toLowerCase()}`));
  if (q.size || q.maxSize) { const sh = q.size && p.size < q.size ? 1 - p.size / q.size : q.maxSize && p.size > q.maxSize ? p.size / q.maxSize - 1 : 0; add(10, cl(1 - sh / .5), t(`المساحة ${p.size} م²`, `Size is ${p.size} m²`)); }
  for (const [k, ar, en] of [['bed', 'غرف النوم', 'bedrooms'], ['bath', 'الحمامات', 'bathrooms']]) if (q[k]) { const h = p[k]; add(5, h == null ? 0 : h >= q[k] ? 1 : h === q[k] - 1 ? .5 : 0, h == null ? t(`${ar}: غير محدد`, `${en}: not specified`) : t(`عدد ${ar}: ${h} بدلًا من ${q[k]}`, `${h} ${en} instead of ${q[k]}`)); }
  if (q.fin) add(3, +(p.fin === q.fin), t(`التشطيب: ${FIN[p.fin][0]}`, `Finishing: ${FIN[p.fin][1].toLowerCase()}`));
  if (q.av) add(2, +(p.av === q.av), L(AV[p.av]));
  const total = parts.reduce((s, x) => s + x.pts, 0) || 1; let score = 100 * parts.reduce((s, x) => s + x.pts * x.share, 0) / total;
  if (over > .25) score = Math.min(50, score);
  const lost = parts.filter(x => x.share < 1).sort((a, b) => b.pts * (1 - b.share) - a.pts * (1 - a.share));
  return { p, score, exact: !lost.length, why: lost.slice(0, 3).map(x => x.why) };
}
const ranked = q => props.filter(p => !q.type || cat(p.type) === cat(q.type)).map(p => match(q, p)).sort((a, b) => b.score - a.score);

/* ---------- pieces ---------- */
// Arabic counts change the noun: 1, 2, 3 to 10, then 11 and more
const count = (n, ar, en) => t(n === 1 ? ar[0] : n === 2 ? ar[1] : n > 2 && n < 11 ? `${n} ${ar[2]}` : `${n} ${ar[3]}`, `${n} ${n === 1 ? en[0] : en[1]}`);
const nProps = n => count(n, ['عقار واحد', 'عقاران', 'عقارات', 'عقارًا'], ['property', 'properties']), nBeds = n => count(n, ['غرفة نوم', 'غرفتا نوم', 'غرف نوم', 'غرفة نوم'], ['bed', 'bed']), nBaths = n => count(n, ['حمام واحد', 'حمامان', 'حمامات', 'حمامًا'], ['bath', 'bath']), nPics = n => count(n, ['صورة واحدة', 'صورتان', 'صور', 'صورة'], ['photo', 'photos']);
const img = (n, alt = '', c = '') => `<img class="${c}" src="${n.startsWith('data:') || n.startsWith('blob:') ? n : `photos/${n}.jpg`}" alt="${esc(alt)}" loading="lazy">`;
const I = { heart: 'M12 20S3.5 14.8 3.5 8.8A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.500 2.400C20.500 14.800 12 20 12 20Z', search: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13ZM15.500 15.500 20 20', bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15ZM10 20.500h4', home: 'M4 20V11a8 8 0 0 1 16 0v9h-5v-7a3 3 0 0 0-6 0v7Z', list: 'M4 6h16M4 12h16M4 18h10', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20a7.500 7.500 0 0 1 15 0', plus: 'M12 5v14M5 12h14', target: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z' };
const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const opts = (o, v, first) => `<option value="">${first}</option>` + Object.entries(o).map(([k, x]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${L(x)}</option>`).join('');
const areasOf = g => Object.fromEntries(Object.entries(AREA).filter(([, a]) => !g || a[2] === g));
const any = () => t('الكل', 'Any');
const field = (name, label, control, err, hint) => `<label class="f ${err ? 'bad' : ''}"><span>${label}</span>${control}${err ? `<em>${err}</em>` : hint ? `<small>${hint}</small>` : ''}</label>`;
const inp = (name, v, x = '') => `<input name="${name}" value="${esc(v)}" ${x}>`;
const N = 'inputmode="numeric" autocomplete="off"';
const facts = p => [`${p.size} ${t('م²', 'm²')}`, p.bed ? nBeds(p.bed) : '', p.bath ? nBaths(p.bath) : ''].filter(Boolean).map(x => `<span>${x}</span>`).join('');
const place = p => `${L(AREA[p.area])}، ${L(GOV[AREA[p.area][2]])}`.replace('،', t('،', ','));
const price = n => `<bdi>${num(n)}</bdi> ${t('جنيه', 'EGP')}`;
const heart = p => role === 'BUYER' ? `<button class="heart ${favs.has(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="${t('المفضلة', 'Favourite')}">${ico('heart')}</button>` : '';
const card = (p, m) => `<article class="card"><div class="pic"><a href="#/property/${p.id}" tabindex="-1">${img(p.imgs[0], p.title)}</a>${m ? `<b class="score ${m.exact ? 'ex' : ''}">${m.score.toFixed(1).replace('.0', '')}%</b>` : ''}${heart(p)}</div>
  <div class="info"><p class="price">${price(p.price)}</p><h3 dir="auto"><a href="#/property/${p.id}">${esc(p.title)}</a></h3><p class="loc">${L(TYPES[p.type])} · ${place(p)}</p><p class="facts">${facts(p)}</p>
  ${m ? `<p class="why"><b>${m.exact ? t('تطابق كامل', 'Exact match') : t('بديل مقترح', 'Alternative')}</b>${m.why.map(w => `<span>${w}</span>`).join('')}</p>` : ''}</div></article>`;
const grid = (a, f = card) => `<div class="grid">${a.map(x => f(x)).join('')}</div>`;
const head = (h, sub = '', act = '') => `<div class="head"><div><h1>${h}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${act}</div>`;
const empty = (h, p, act = '') => `<div class="empty">${img('arch')}<div><h2>${h}</h2><p>${p}</p>${act}</div></div>`;
const btn = (href, txt, c = 'main') => `<a class="btn ${c}" href="${href}">${txt}</a>`;

/* ---------- frame ---------- */
const NAV = { BUYER: () => [['search', 'search', t('البحث', 'Search')], ['requests', 'target', t('اعثر على عقارك', 'Find your property')], ['favourites', 'heart', t('المفضلة', 'Favourites')], ['notifications', 'bell', t('الإشعارات', 'Notifications')], ['account', 'user', t('حسابي', 'Account')]],
  SELLER: () => [['mine', 'home', t('عقاراتي', 'My properties')], ['add', 'plus', t('إضافة عقار', 'Add property')], ['search', 'search', t('تصفح العقارات', 'Browse')], ['account', 'user', t('حسابي', 'Account')]] };
const logo = `<a class="logo" href="#/${'home'}"><svg viewBox="0 0 32 38" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M0 38V16a16 16 0 0 1 32 0v22h-6V16a10 10 0 0 0-20 0v22zM11 38V17a5 5 0 0 1 10 0v21z"/></svg><span>The Arch<br>Real Estate</span></a>`;
const langBtn = () => `<button class="plain" data-lang type="button">${t('English', 'العربية')}</button>`;
const demo = () => `<div class="demo"><span>${t('نموذج للعرض ببيانات وصور تجريبية', 'Prototype with sample data and photos')}</span><button data-as="BUYER" ${role === 'BUYER' ? 'disabled' : ''}>${t('عرض كمشترٍ', 'View as buyer')}</button><button data-as="SELLER" ${role === 'SELLER' ? 'disabled' : ''}>${t('عرض كبائع', 'View as seller')}</button></div>`;
const unread = () => notes.filter(n => !n.read).length;
const frame = (page, body) => `<header class="bar"><div class="barin">${logo}<nav aria-label="${t('القائمة', 'Menu')}">${NAV[role]().map(([k, i, x]) => `<a href="#/${k}" ${k === page ? 'aria-current="page"' : ''}>${ico(i)}<span>${x}</span>${k === 'notifications' && unread() ? `<b class="dot">${unread()}</b>` : ''}</a>`).join('')}</nav>${langBtn()}</div></header><main class="page p-${page}">${body}</main>${demo()}`;

/* ---------- screens before login ---------- */
const AUTHPIC = { a: 'terrace', b: 'arch', c: 'courtyard' };
const auth = body => `<div class="auth"><div class="side">${img(AUTHPIC[D])}</div><div class="box"><div class="authbar"><a href="option-${D}.html${lang === 'en' ? '?lang=en' : ''}" class="back">${logo.replace(/<\/?a[^>]*>/g, '')}</a>${langBtn()}</div>${body}</div></div>${demo()}`;
const S = {
  login: () => auth(`<form data-form="login"><h1>${t('تسجيل الدخول', 'Log in')}</h1>${field('email', t('البريد الإلكتروني', 'Email'), inp('email', '', 'type="email" dir="ltr" autocomplete="username"'), formErr.login)}${field('password', t('كلمة المرور', 'Password'), inp('password', '', 'type="password" dir="ltr" autocomplete="current-password"'))}<button class="btn main">${t('دخول', 'Log in')}</button><p class="alt"><a href="#/forgot">${t('نسيت كلمة المرور؟', 'Forgot your password?')}</a><a href="#/register">${t('إنشاء حساب جديد', 'Create an account')}</a></p></form>`),
  register: () => auth(`<form data-form="register"><h1>${t('إنشاء حساب', 'Create account')}</h1><fieldset class="pick"><legend>${t('نوع الحساب', 'Account type')}</legend>${[['BUYER', t('مشترٍ', 'Buyer')], ['SELLER', t('بائع', 'Seller')]].map(([v, x]) => `<label><input type="radio" name="type" value="${v}" ${pendingType === v ? 'checked' : ''}><span>${x}</span></label>`).join('')}</fieldset><p class="tip">${t('لا يمكن تغيير نوع الحساب بعد التسجيل.', 'The account type cannot be changed later.')}</p>${field('name', t('الاسم بالكامل', 'Full name'), inp('name', '', 'autocomplete="name" required'))}${field('email', t('البريد الإلكتروني', 'Email'), inp('email', '', 'type="email" dir="ltr" autocomplete="email" required'))}${field('mobile', t('رقم الموبايل', 'Mobile'), inp('mobile', '', 'dir="ltr" inputmode="tel" autocomplete="tel" required'), formErr.mobile)}${field('password', t('كلمة المرور', 'Password'), inp('password', '', 'type="password" dir="ltr" autocomplete="new-password" required'), formErr.password, t('10 أحرف على الأقل', 'At least 10 characters'))}<label class="check"><input type="checkbox" required><span>${t('أوافق على شروط الاستخدام وإشعار الخصوصية', 'I accept the terms of use and privacy notice')}</span></label><button class="btn main">${t('إنشاء الحساب', 'Create account')}</button><p class="alt"><a href="#/login">${t('لدي حساب بالفعل', 'I already have an account')}</a></p></form>`),
  forgot: () => auth(`<form data-form="forgot"><h1>${t('استعادة كلمة المرور', 'Reset your password')}</h1><p class="tip">${t('اكتب بريدك وسنرسل رابطًا صالحًا لمدة 30 دقيقة.', 'Enter your email and we will send a link that works for 30 minutes.')}</p>${field('email', t('البريد الإلكتروني', 'Email'), inp('email', '', 'type="email" dir="ltr" required'))}<button class="btn main">${t('إرسال الرابط', 'Send link')}</button><p class="alt"><a href="#/login">${t('العودة لتسجيل الدخول', 'Back to login')}</a></p></form>`),

  /* ---------- shared: search and details ---------- */
  search() {
    const a = applied, f = filters, hit = props.filter(p => [a].every(f => (!f.gov || AREA[p.area][2] === f.gov) && (!f.area || p.area === f.area) && (!f.min || p.price >= f.min) && (!f.max || p.price <= f.max) && (!f.type || p.type === f.type) && (!f.size || p.size >= f.size) && (!f.maxSize || p.size <= f.maxSize) && (!f.bed || p.bed >= f.bed) && (!f.bath || p.bath >= f.bath) && (!f.fin || p.fin === f.fin) && (!f.av || p.av === f.av)));
    hit.sort(sort === 'PRICE_ASC' ? (a, b) => a.price - b.price : sort === 'PRICE_DESC' ? (a, b) => b.price - a.price : (a, b) => b.id - a.id);
    const sel = (n, o, l) => field(n, l, `<select name="${n}">${opts(o, f[n], any())}</select>`), box = (n, l) => field(n, l, inp(n, f[n] ? num(f[n]) : '', N));
    const form = `<form class="filters ${filtersOpen ? 'open' : ''}" data-form="search"><div class="first">${sel('gov', GOV, t('المحافظة', 'Governorate'))}${sel('area', areasOf(f.gov), t('المنطقة', 'Area'))}${box('min', t('أقل سعر', 'Minimum price'))}${box('max', t('أعلى سعر', 'Maximum price'))}${sel('type', TYPES, t('نوع العقار', 'Type'))}</div><div class="more">${box('size', t('أقل مساحة (م²)', 'Minimum size (m²)'))}${box('maxSize', t('أعلى مساحة (م²)', 'Maximum size (m²)'))}${box('bed', t('غرف النوم', 'Bedrooms'))}${box('bath', t('الحمامات', 'Bathrooms'))}${sel('fin', FIN, t('التشطيب', 'Finishing'))}${sel('av', AV, t('التسليم', 'Availability'))}</div>${formErr.search ? `<p class="err" role="alert">${formErr.search}</p>` : ''}<div class="go"><button class="btn main">${t('بحث', 'Search')}</button><button class="plain moreb" type="button" data-more>${filtersOpen ? t('فلاتر أقل', 'Fewer filters') : t('كل الفلاتر', 'All filters')}</button><button class="plain" type="button" data-clear>${t('مسح الفلاتر', 'Clear filters')}</button></div></form>`;
    const sorter = `<label class="sort"><span>${t('الترتيب', 'Sort')}</span><select data-sort>${[['NEWEST', t('الأحدث', 'Newest')], ['PRICE_ASC', t('السعر: من الأقل', 'Price: low to high')], ['PRICE_DESC', t('السعر: من الأعلى', 'Price: high to low')]].map(([k, x]) => `<option value="${k}" ${k === sort ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`;
    const res = hit.length ? `<div class="resh"><h2>${nProps(hit.length)}</h2>${sorter}</div>${grid(hit)}` : `<div class="resh"><div><h2>${t('لا يوجد تطابق كامل', 'No exact match')}</h2><p>${t('هذه أقرب البدائل مرتبة حسب التطابق.', 'These are the closest alternatives, best match first.')}</p></div></div>${grid(ranked(a).slice(0, 6), m => card(m.p, m))}`;
    return frame('search', head(role === 'SELLER' ? t('تصفح العقارات', 'Browse properties') : t('ابحث عن عقار', 'Search properties')) + `<div class="searchlay">${form}<section class="results">${res}</section></div>`);
  },
  property(id) {
    const p = props.find(x => x.id === +id); if (!p) return frame('search', empty(t('هذا العقار لم يعد متاحًا', 'This property is no longer available'), t('يمكنك متابعة البحث عن عقارات أخرى.', 'You can keep looking at other properties.'), btn('#/search', t('العودة للبحث', 'Back to search'))));
    shot = Math.min(shot, p.imgs.length - 1);
    const dl = [[t('النوع', 'Type'), L(TYPES[p.type])], [t('المساحة', 'Size'), `${p.size} ${t('م²', 'm²')}`], p.bed != null && [t('غرف النوم', 'Bedrooms'), p.bed], p.bath != null && [t('الحمامات', 'Bathrooms'), p.bath], p.floor != null && [t('الدور', 'Floor'), p.floor || t('أرضي', 'Ground')], [t('التشطيب', 'Finishing'), L(FIN[p.fin])], [t('التسليم', 'Availability'), L(AV[p.av])]].filter(Boolean);
    const act = role === 'BUYER' ? `<button class="btn main" data-int="${p.id}">${t('مهتم', 'Interested')}</button><button class="btn line" data-fav="${p.id}">${favs.has(p.id) ? t('إزالة من المفضلة', 'Remove favourite') : t('إضافة للمفضلة', 'Add to favourites')}</button><p class="tip">${t('اضغط «مهتم» وستتواصل معك الشركة.', 'Press Interested and the company will contact you.')}</p>` : p.mine ? `<a class="btn main" href="#/edit/${p.id}">${t('تعديل', 'Edit')}</a><button class="btn line" data-remove="${p.id}">${t('حذف', 'Remove')}</button>` : '';
    return frame('search', `<a class="plain back" href="#/${p.mine && role === 'SELLER' ? 'mine' : 'search'}">${t('رجوع', 'Back')}</a><div class="detail"><div class="gal"><figure>${img(p.imgs[shot], p.title)}<figcaption>${t('صورة توضيحية', 'Illustrative photo')}</figcaption></figure><div class="thumbs">${p.imgs.map((n, i) => `<button data-shot="${i}" aria-label="${t('صورة', 'Photo')} ${i + 1}" ${i === shot ? 'aria-current="true"' : ''}>${img(n)}</button>`).join('')}</div></div><div class="about"><h1 dir="auto">${esc(p.title)}</h1><p class="loc">${place(p)}</p><p class="price">${price(p.price)}</p><div class="acts">${act}</div></div><div class="spec"><h2>${t('بيانات العقار', 'Property details')}</h2><dl>${dl.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><h2>${t('الوصف', 'Description')}</h2><p dir="auto">${esc(p.desc)}</p></div></div>`);
  },

  /* ---------- buyer ---------- */
  requests() {
    const li = r => { const m = ranked(r), n = m.filter(x => x.score >= 80).length; return `<article class="req ${r.open ? '' : 'closed'}"><div class="rp">${m[0] ? img(m[0].p.imgs[0]) : ''}</div><div><h2>${L(TYPES[r.type])}${t('، ', ', ')}${L(r.area ? AREA[r.area] : GOV[r.gov])}</h2><p>${r.min ? `${t('من', 'From')} ${price(r.min)} ` : ''}${t('حتى', 'up to')} ${price(r.max)}</p><p class="facts">${r.size ? `<span>${t('من', 'From')} ${r.size} ${t('م²', 'm²')}</span>` : ''}${r.bed ? `<span>${nBeds(r.bed)}</span>` : ''}<span>${r.open ? t(`نتائج قريبة: ${n}`, `Strong matches: ${n}`) : t('مغلق', 'Closed')}</span></p></div><div class="acts">${r.open ? btn(`#/matches/${r.id}`, t('عرض النتائج', 'View results')) : ''}<a class="plain" href="#/request/${r.id}">${t('تعديل', 'Edit')}</a><button class="plain" data-toggle="${r.id}">${r.open ? t('إغلاق', 'Close') : t('إعادة فتح', 'Reopen')}</button></div></article>`; };
    return frame('requests', head(t('اعثر على عقارك', 'Find your property'), t('احفظ طلبك وسنرتب لك العقارات من الأقرب.', 'Save a request and we order properties from the closest match.'), btn('#/request/new', t('طلب جديد', 'New request'))) + `<div class="reqs">${reqs.map(li).join('')}</div>`);
  },
  request(id) {
    const r = reqs.find(x => x.id === +id) || {}, e = formErr, sel = (n, o, l, req) => field(n, l, `<select name="${n}" ${req ? 'required' : ''}>${opts(o, r[n], req ? t('اختر', 'Choose') : any())}</select>`), box = (n, l, req) => field(n, l, inp(n, r[n] ? num(r[n]) : '', N + (req ? ' required' : '')), e[n]);
    return frame('requests', head(r.id ? t('تعديل الطلب', 'Edit request') : t('طلب جديد', 'New request'), t('المحافظة ونوع العقار وأعلى ميزانية مطلوبة، والباقي اختياري.', 'Governorate, type and maximum budget are required. The rest is optional.')) + `<form class="sheet" data-form="request" data-id="${r.id || ''}"><div class="two">${sel('gov', GOV, t('المحافظة', 'Governorate'), 1)}${sel('area', areasOf(r.gov), t('المنطقة', 'Area'))}${sel('type', TYPES, t('نوع العقار', 'Type'), 1)}${box('size', t('أقل مساحة (م²)', 'Minimum size (m²)'))}${box('min', t('أقل ميزانية', 'Minimum budget'))}${box('max', t('أعلى ميزانية', 'Maximum budget'), 1)}${box('bed', t('غرف النوم', 'Bedrooms'))}${box('bath', t('الحمامات', 'Bathrooms'))}${sel('fin', FIN, t('التشطيب', 'Finishing'))}${sel('av', AV, t('التسليم', 'Availability'))}</div>${field('notes', t('ملاحظات', 'Notes'), `<textarea name="notes" rows="3" dir="auto">${esc(r.notes)}</textarea>`)}<div class="acts"><button class="btn main">${t('حفظ وعرض النتائج', 'Save and view results')}</button><a class="plain" href="#/requests">${t('إلغاء', 'Cancel')}</a></div></form>`);
  },
  matches(id) {
    const r = reqs.find(x => x.id === +id); if (!r) return S.requests();
    const m = ranked(r), ex = m.filter(x => x.exact).length;
    return frame('requests', `<a class="plain back" href="#/requests">${t('رجوع', 'Back')}</a>` + head(`${t('نتائج', 'Results for')} ${L(TYPES[r.type])}${t('، ', ', ')}${L(r.area ? AREA[r.area] : GOV[r.gov])}`, ex ? t(`تطابق كامل: ${ex}. البدائل: ${m.length - ex}.`, `Exact matches: ${ex}. Alternatives: ${m.length - ex}.`) : t('لا يوجد تطابق كامل، وهذه أقرب البدائل.', 'No exact match. These are the closest alternatives.'), btn(`#/request/${r.id}`, t('تعديل الطلب', 'Edit request'), 'line')) + grid(m, x => card(x.p, x)));
  },
  favourites: () => { const a = props.filter(p => favs.has(p.id)); return frame('favourites', head(t('المفضلة', 'Favourites')) + (a.length ? grid(a) : empty(t('لا توجد عقارات محفوظة', 'Nothing saved yet'), t('اضغط على القلب في أي عقار لحفظه هنا.', 'Press the heart on any property to keep it here.'), btn('#/search', t('ابدأ البحث', 'Start searching'))))); },
  notifications: () => frame('notifications', head(t('الإشعارات', 'Notifications')) + `<div class="nots">${notes.map((n, i) => { const p = props.find(x => x.id === n.pid); return `<a href="#/property/${n.pid}" data-read="${i}" class="${n.read ? '' : 'new'}">${p ? img(p.imgs[0]) : ''}<div><b>${n.kind === 'match' ? t('عقار جديد قريب من طلبك', 'A new property is close to your request') : t('وصلنا اهتمامك، وستتواصل معك الشركة', 'We received your interest. The company will contact you')}</b><p dir="auto">${esc(p?.title)}</p><small>${L(n.when)}</small></div></a>`; }).join('')}</div>`),
  account: () => { const u = me[role]; return frame('account', head(t('حسابي', 'My account')) + `<form class="sheet" data-form="account"><div class="two">${field('name', t('الاسم بالكامل', 'Full name'), inp('name', u.name, 'required'))}${field('email', t('البريد الإلكتروني', 'Email'), inp('email', u.email, 'type="email" dir="ltr" required'))}${field('mobile', t('رقم الموبايل', 'Mobile'), inp('mobile', u.mobile, 'dir="ltr" required'))}${field('now', t('كلمة المرور الحالية', 'Current password'), inp('now', '', 'type="password" dir="ltr"'), '', t('مطلوبة لتغيير البريد أو كلمة المرور', 'Needed to change email or password'))}</div><div class="acts"><button class="btn main">${t('حفظ', 'Save')}</button><a class="plain" href="#/login">${t('تسجيل الخروج', 'Log out')}</a></div></form>`); },

  /* ---------- seller ---------- */
  mine() {
    const a = props.filter(p => p.mine);
    return frame('mine', head(t('عقاراتي', 'My properties'), t(`الظاهر للمشترين الآن: ${nProps(a.length)}`, `Visible to buyers now: ${a.length}`), btn('#/add', t('إضافة عقار', 'Add property'))) + (a.length ? `<div class="own">${a.map(p => `<article><a href="#/property/${p.id}" class="op">${img(p.imgs[0], p.title)}</a><div><h2 dir="auto">${esc(p.title)}</h2><p class="price">${price(p.price)}</p><p class="loc">${L(TYPES[p.type])} · ${place(p)}</p><p class="facts">${facts(p)}<span>${nPics(p.imgs.length)}</span></p></div><div class="acts"><a class="btn line" href="#/edit/${p.id}">${t('تعديل', 'Edit')}</a><button class="plain" data-remove="${p.id}">${t('حذف', 'Remove')}</button></div></article>`).join('')}</div>` : empty(t('لم تضف عقارات بعد', 'No properties yet'), t('أضف البيانات والصور ليظهر عقارك فورًا.', 'Add details and photos and it appears at once.'), btn('#/add', t('إضافة عقار', 'Add property')))));
  },
  add: () => editor(null), edit: id => editor(+id)
};
function editor(id) {
  if (!draft || draft.id !== id) { const p = props.find(x => x.id === id && x.mine); if (id && !p) return S.property(-1); draft = p ? { ...p, gov: AREA[p.area][2], imgs: [...p.imgs] } : { id: null, type: 'APARTMENT', imgs: [] }; }
  const d = draft, e = formErr, R = RULES[d.type], o = k => R[k] === 'o' ? ` (${t('اختياري', 'optional')})` : '', sel = (n, x, l) => field(n, l, `<select name="${n}">${opts(x, d[n], t('اختر', 'Choose'))}</select>`, e[n]), box = (n, l) => field(n, l, inp(n, d[n] != null ? num(d[n]) : '', N), e[n]);
  return frame(id ? 'mine' : 'add', head(id ? t('تعديل العقار', 'Edit property') : t('إضافة عقار', 'Add property')) + `<form class="sheet editor" data-form="property"><section><h2>${t('الصور', 'Photos')}</h2><p class="tip">${t('من 1 إلى 15 صورة، حتى 5 ميجابايت لكل صورة.', '1 to 15 photos, up to 5 MB each.')}</p><div class="ups">${d.imgs.map((n, i) => `<div>${img(n)}${i ? '' : `<span>${t('الغلاف', 'Cover')}</span>`}<button type="button" data-unpic="${i}" aria-label="${t('حذف الصورة', 'Remove photo')}">×</button></div>`).join('')}<label class="upl">${ico('plus')}<span>${t('أضف صورًا', 'Add photos')}</span><input type="file" accept="image/jpeg,image/png,image/webp" multiple data-up></label></div>${e.imgs ? `<p class="err" role="alert">${e.imgs}</p>` : ''}<button class="plain" type="button" data-sample>${t('استخدم صورًا تجريبية', 'Use sample photos')}</button></section><section><h2>${t('النوع والمكان', 'Type and place')}</h2><div class="kinds">${Object.entries(TYPES).map(([k, x]) => `<label><input type="radio" name="type" value="${k}" ${k === d.type ? 'checked' : ''}><span>${L(x)}</span></label>`).join('')}</div><div class="two">${sel('gov', GOV, t('المحافظة', 'Governorate'))}${sel('area', areasOf(d.gov), t('المنطقة', 'Area'))}</div></section><section><h2>${t('البيانات', 'Details')}</h2>${field('title', t('العنوان', 'Title'), inp('title', d.title, 'maxlength="120" dir="auto"'), e.title)}<div class="two">${box('price', t('السعر المطلوب (جنيه)', 'Asking price (EGP)'))}${box('size', t('المساحة (م²)', 'Size (m²)'))}${R.bed ? box('bed', t('غرف النوم', 'Bedrooms') + o('bed')) : ''}${R.bath ? box('bath', t('الحمامات', 'Bathrooms') + o('bath')) : ''}${R.floor ? box('floor', t('الدور', 'Floor') + o('floor')) : ''}${sel('fin', FIN, t('التشطيب', 'Finishing'))}${sel('av', AV, t('التسليم', 'Availability'))}</div>${field('desc', t('الوصف', 'Description'), `<textarea name="desc" rows="4" maxlength="3000" dir="auto">${esc(d.desc)}</textarea>`, e.desc)}</section><div class="acts"><button class="btn main">${id ? t('حفظ التعديلات', 'Save changes') : t('نشر العقار', 'Publish property')}</button><a class="plain" href="#/mine">${t('إلغاء', 'Cancel')}</a></div></form>`);
}
const removeBox = p => `<div class="veil"><form class="dialog" role="dialog" aria-modal="true" aria-labelledby="dh" data-form="remove"><h2 id="dh">${t('حذف العقار', 'Remove property')}</h2><p dir="auto">${esc(p.title)}</p>${field('reason', t('سبب الحذف', 'Reason'), `<select name="reason" required>${opts(REASON, modal.reason, t('اختر السبب', 'Choose a reason'))}</select>`)}${modal.reason === 'OTHER' ? field('note', t('اكتب السبب', 'Describe the reason'), `<textarea name="note" rows="2" required></textarea>`) : ''}<p class="tip">${t('سيختفي العقار من قائمتك، ولا يعيده إلا الشركة.', 'It leaves your list, and only the company can restore it.')}</p><div class="acts"><button class="btn main">${t('حذف', 'Remove')}</button><button class="plain" type="button" data-cancel>${t('إلغاء', 'Cancel')}</button></div></form></div>`;

/* ---------- drawing and events ---------- */
const note = document.createElement('div'); note.className = 'note'; note.setAttribute('role', 'status'); document.body.append(note); let timer;
const say = m => { note.textContent = m; note.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => note.classList.remove('on'), 3200); };
let last = '';
function draw() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  let [page, id] = location.hash.replace(/^#\//, '').split('/');
  const open = ['login', 'register', 'forgot'], own = { BUYER: ['requests', 'request', 'matches', 'favourites', 'notifications'], SELLER: ['mine', 'add', 'edit'] };
  if (page === 'register' && ['buyer', 'seller'].includes(id)) pendingType = id.toUpperCase();
  if (page === 'as') { role = id === 'seller' ? 'SELLER' : 'BUYER'; page = 'home'; }          // demo links
  if (!open.includes(page)) {
    if (!role) page = 'login';
    else if (!S[page] || page === 'home' || own[role === 'BUYER' ? 'SELLER' : 'BUYER'].includes(page)) page = role === 'BUYER' ? 'search' : 'mine';
  } else role = null;
  if (location.hash !== last) { formErr = {}; modal = null; shot = 0; if (page !== 'edit' && page !== 'add') draft = null; }
  app.innerHTML = S[page](id) + (modal ? removeBox(props.find(p => p.id === modal.id)) : '');
  if (location.hash !== last) scrollTo(0, 0); last = location.hash;
  if (modal) app.querySelector('.dialog select').focus();
}
const go = h => location.hash === h ? draw() : location.hash = h;
const NUMS = ['min', 'max', 'size', 'maxSize', 'bed', 'bath', 'floor', 'price'];
const read = f => Object.fromEntries([...new FormData(f)].filter(([, v]) => typeof v === 'string').map(([k, v]) => [k, NUMS.includes(k) ? toNum(v) : v]));
const contact = s => { const x = western(s || ''); return /(\+?20|0)?1[0125](\s|[.\-_])*(\d(\s|[.\-_])*){8}/.test(x) || /\S+@\S+\.\S+/.test(x) || /(https?:|www\.|\b[\w-]+\.(com|net|org|eg)\b)/i.test(x); };
addEventListener('hashchange', draw);
app.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
  if ('lang' in d) { if (draft) keep(); lang = lang === 'ar' ? 'en' : 'ar'; draw(); }
  else if (d.as) { role = d.as; filters = applied = {}; go('#/' + (role === 'BUYER' ? 'search' : 'mine')); }
  else if (d.fav) { const k = +d.fav; favs.has(k) ? favs.delete(k) : favs.add(k); draw(); say(favs.has(k) ? t('تمت الإضافة إلى المفضلة', 'Added to favourites') : t('تمت الإزالة من المفضلة', 'Removed from favourites')); }
  else if (d.int) { notes.unshift({ pid: +d.int, kind: 'interest', read: false, when: ['الآن', 'Now'] }); draw(); say(t('وصلنا اهتمامك، وستتواصل معك الشركة', 'We received your interest. The company will contact you')); }
  else if (d.shot) { shot = +d.shot; draw(); }
  else if ('more' in d) { filters = read(b.form); filtersOpen = !filtersOpen; draw(); }
  else if ('clear' in d) { filters = applied = {}; formErr = {}; draw(); }
  else if (d.toggle) { const r = reqs.find(x => x.id === +d.toggle); r.open = !r.open; draw(); }
  else if (d.remove) { modal = { id: +d.remove }; draw(); }
  else if ('cancel' in d) { modal = null; draw(); }
  else if (d.unpic) { keep(); draft.imgs.splice(+d.unpic, 1); draw(); }
  else if ('sample' in d) { keep(); draft.imgs = ['living', 'bedroom', 'kitchen']; formErr.imgs = ''; draw(); }
  else if (d.read) notes[+d.read].read = true;
});
const keep = () => { const f = app.querySelector('[data-form=property]'); if (f) Object.assign(draft, read(f)); };
app.addEventListener('change', e => {
  const x = e.target, f = x.form, k = f?.dataset.form;
  if ('sort' in x.dataset) { sort = x.value; draw(); }
  else if ('up' in x.dataset) { keep(); const ok = [...x.files].filter(q => /^image\/(jpeg|png|webp)$/.test(q.type) && q.size <= 5 * 1048576); formErr.imgs = ok.length < x.files.length ? t('بعض الملفات لم تُقبل: استخدم JPG أو PNG أو WebP حتى 5 ميجابايت.', 'Some files were refused: use JPG, PNG or WebP up to 5 MB.') : ''; draft.imgs = [...draft.imgs, ...ok.map(q => URL.createObjectURL(q))].slice(0, 15); draw(); }
  else if (x.name === 'gov' && f) f.area.innerHTML = opts(areasOf(x.value), '', k === 'property' ? t('اختر', 'Choose') : any());
  else if (x.name === 'type' && k === 'property') { keep(); draw(); app.querySelector('.kinds :checked').focus(); }
  else if (x.name === 'reason') { modal.reason = x.value; draw(); }
});
addEventListener('keydown', e => { if (e.key === 'Escape' && modal) { modal = null; draw(); } });
app.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, v = read(f), k = f.dataset.form; formErr = {};
  const order = v.min && v.max && v.min > v.max;
  if (k === 'login') { if (!v.email || !v.password) { formErr.login = t('البريد أو كلمة المرور غير صحيحة', 'The email or password is not correct'); return draw(); } role = /seller/i.test(v.email) ? 'SELLER' : 'BUYER'; go('#/home'); }
  if (k === 'register') {
    const err = {}; if (v.password.length < 10) err.password = t('اكتب 10 أحرف على الأقل', 'Use at least 10 characters'); if (!/^(\+?20|0)1[0125]\d{8}$/.test(western(v.mobile).replace(/[\s-]/g, ''))) err.mobile = t('اكتب رقم موبايل مصري صحيح', 'Enter a valid Egyptian mobile number');
    if (Object.keys(err).length) { pendingType = v.type; formErr = err; draw(); const g = app.querySelector('form'); g.name.value; for (const n of ['email', 'mobile']) g.elements[n].value = v[n]; g.elements.name.value = v.name; return; }
    role = v.type; Object.assign(me[role], { name: v.name, email: v.email, mobile: v.mobile }); go('#/home');
  }
  if (k === 'forgot') { go('#/login'); say(t('إذا كان البريد مسجلًا فستصلك رسالة', 'If the email is registered, a message is on its way')); }
  if (k === 'search') { filters = v; if (order || (v.size && v.maxSize && v.size > v.maxSize)) formErr.search = t('الحد الأدنى أكبر من الحد الأعلى. عدّل أحدهما.', 'The minimum is above the maximum. Change one of them.'); else applied = v; draw(); if (!formErr.search && innerWidth < 800) app.querySelector('.results').scrollIntoView(); }
  if (k === 'request') { if (order) { const i = f.querySelector('[name=min]').closest('label'); i.classList.add('bad'); i.querySelector('em')?.remove(); i.insertAdjacentHTML('beforeend', `<em>${t('أقل ميزانية أكبر من أعلى ميزانية', 'The minimum is above the maximum')}</em>`); return; } let r = reqs.find(x => x.id === +f.dataset.id); if (r) { for (const n in v) r[n] = v[n]; r.v++; } else { r = { ...v, id: Math.max(0, ...reqs.map(x => x.id)) + 1, v: 1, open: true }; reqs.unshift(r); } go('#/matches/' + r.id); }
  if (k === 'account') { Object.assign(me[role], { name: v.name, email: v.email, mobile: v.mobile }); say(t('تم حفظ بياناتك', 'Your details are saved')); }
  if (k === 'remove') { props = props.filter(p => p.id !== modal.id); favs.delete(modal.id); modal = null; go('#/mine'); say(t('تم حذف العقار', 'The property was removed')); }
  if (k === 'property') {
    if (!draft) return; // already saved by a first press
    Object.assign(draft, v); const d = draft, er = {}, need = t('هذا الحقل مطلوب', 'This field is required');
    for (const n of ['gov', 'area', 'fin', 'av', 'title', 'desc']) if (!d[n]?.trim()) er[n] = need;
    for (const n of ['price', 'size']) if (!(d[n] > 0)) er[n] = need;
    for (const n of ['bed', 'bath', 'floor']) { if (!RULES[d.type][n]) d[n] = null; else if (RULES[d.type][n] === 'r' && (d[n] == null || (n === 'bed' && d[n] < 1))) er[n] = need; }
    for (const n of ['title', 'desc']) if (contact(d[n])) er[n] = t('احذف رقم الهاتف أو البريد أو الرابط من النص. الشركة تتولى التواصل.', 'Remove the phone number, email or link. The company handles contact.');
    if (!d.imgs.length) er.imgs = t('أضف صورة واحدة على الأقل', 'Add at least one photo');
    if (Object.keys(er).length) { formErr = er; draw(); app.querySelector('.bad,.err')?.scrollIntoView({ block: 'center' }); return; }
    const done = { ...d, mine: true }; delete done.gov; if (d.id) props = props.map(p => p.id === d.id ? done : p); else props.push({ ...done, id: Math.max(...props.map(p => p.id)) + 1 });
    const isNew = !d.id; draft = null; go('#/mine'); say(isNew ? t('تم نشر العقار وهو ظاهر الآن', 'Published. The property is live now') : t('تم حفظ التعديلات', 'Changes saved'));
  }
});
draw();
}
