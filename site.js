'use strict';
/* =========================================================
   pjnjohn.github.io: ngôn ngữ VI/EN, sáng/tối, thống kê ẩn danh, mẫu gửi yêu cầu
   - Chữ tiếng Việt nằm sẵn trong index.html; bản tiếng Anh ở EN bên dưới (cùng khoá data-i18n).
     Thêm chữ mới: thêm data-i18n="khoá" trong HTML và một dòng khoá: 'tiếng Anh' ở EN.
   - Thống kê: GoatCounter trungnguyen (dùng chung với app Bé Học Vui), mọi lượt của trang này
     có đường dẫn bắt đầu bằng "site/" để không lẫn với app. Không cookie, không gửi nội dung mẫu.
   ========================================================= */
const ZALO = 'https://zalo.me/0344619933';
const GOAT = 'trungnguyen';

const EN = {
  skip: 'Skip to content', role: '· AI Engineer', roleShort: 'AI Engineer',
  navProducts: 'Products', navVideo: 'Videos', ytWatch: '🎬 Watch the intro video', hgVideoLabel: 'Watch the HomeGuard guide video',
  videosT: 'Short videos', videosLead: 'See the products working for real in under a minute.', swipe3: 'Swipe →', videosAll: '▶ See all on YouTube', navBiz: 'For business', navContact: 'Contact', themeLabel: 'Light / dark',
  hello: "👋 Hi, I'm Trung",
  h1: 'I build <em>AI software</em><br>for families and businesses',
  lead: 'From a learning app for kids to a smart camera that raises the alarm: I design, build and run every product myself. Need a custom solution for your business? Message me.',
  ctaProducts: 'See products', ctaBiz: 'Business solutions',
  qBhv: 'Free learning app for kids', qHg: 'Camera that alerts you about strangers', qBizT: 'Custom software', qBiz: 'Free consultation',
  st1: 'games in Bé Học Vui', st2: 'updates shipped', st3: 'products live today', st4: 'first consultation',
  products: 'Products',
  bhvSub: 'Vietnamese – English learning app · <b>free</b>',
  bhv1: '60+ games: math, Vietnamese, English, science, colouring, fairy tales…',
  bhv2: 'Preschool to grade 9, with a friendly bear companion and no penalties for mistakes',
  bhv3: 'Play instantly on iPad or phone: no install, no ads',
  bhv4: 'Works offline too',
  bhvBtn: '▶ Let your child try it now',
  hgSub: 'Turns the cameras you already have into smart alarm cameras',
  hg1: 'AI recognises people and sends photos and clips to your phone via Telegram or Zalo',
  hg2: 'Few false alarms: cats, leaves and car lights are ignored',
  hg3: 'Fall alerts, child-near-danger alerts, parking watch',
  hg4: 'Shops: staff-only zones and visitor counts by hour',
  hg5: 'Video is processed at home, never sent to unknown servers',
  hg6: '<b>3–6 months free trial</b>, all features included',
  hgBtn: 'Visit HomeGuard', hgPrice: 'Pricing · 3–6 months free trial',
  qLpr: 'Redact info in images, works offline',
  lprSub: 'Redact sensitive info in images · <b>free</b>',
  lpr1: 'Hide ID numbers, account numbers, faces and QR codes before you send a photo to anyone',
  lpr2: 'Blackout or blur, plus a “for verification only” watermark so the copy cannot be reused',
  lpr3: 'Runs in your browser, the image never leaves your device',
  lpr4: 'Works without a connection, nothing to install, no sign-up',
  lprBtn: 'Open the redaction tool',
  qHisT: 'Hospital software',
  qHis: 'In development',
  hisName: 'Hospital software suite',
  hisWip: 'In development',
  hisSub: 'Clinic, laboratory and imaging in one connected suite',
  his1: 'Reception, consultation, prescribing, billing, pharmacy stock, inpatient care',
  his2: 'Lab orders go straight from the clinic to the laboratory, and results come back to the doctor',
  his3: 'Type directly in tables, arrange the screen your way, light and dark themes',
  his4: 'Installed on the hospital’s own server',
  hisDemo: 'Open the demo',
  hisBtn: 'Tell me when it launches',
  hisExamAlt: 'Consultation screen',
  hisCashierAlt: 'Cashier screen, dark theme',
  hisCap: 'Screenshots of a version in development. The patients shown are made up.',
  more: 'More AI apps are on the way. Follow the channel to see them first.',
  bizT: 'Solutions for business',
  bizLead: 'What I built for my own products, I can build for your problem.',
  swipe: 'Swipe for more →', swipe2: 'Swipe →',
  s1T: 'Custom AI cameras', s1: 'Person detection, visitor counting, zone alerts, fall detection… on the cameras you already own, processed on site.',
  s2T: 'Web apps &amp; software', s2: 'Web apps that run on phones and tablets with no install and work offline. Background Windows software.',
  s3T: 'Zalo &amp; Telegram bots', s3: 'Alerts, daily reports and commands by chat: your staff use it right on their phones.',
  s4T: 'AI automation', s4: 'Cut repetitive manual work: read, sort and summarise data and documents, connected to your existing systems.',
  casesT: 'Examples of problems I can solve',
  c1Tag: '🏪 Shops, cafés', c1T: 'Know your busy hours, get alerts about strangers at the counter',
  c1: 'Your existing cameras count visitors by hour. If someone stands at the counter after hours, the owner gets a photo on Zalo.',
  c2Tag: '🏭 Warehouses, workshops', c2T: 'Alerts for restricted zones and falls',
  c2: 'Draw zones on the camera and pick the hours to watch. When someone enters or falls, the whole team gets an alert with a clip.',
  c3Tag: '🏫 Schools, learning centres', c3T: 'A revision app built around your curriculum',
  c3: 'Like Bé Học Vui: runs on phones and tablets with no install, with your logo and your content.',
  c4Tag: '🏢 Offices', c4T: 'A bot that sends the daily report every evening',
  c4: 'Reads figures from your files and software, summarises them with AI and posts to your Zalo or Telegram group on time.',
  stepsT: 'How we work',
  p1T: 'Talk', p1: 'Tell me your problem on Zalo or with the form below. Free consultation.',
  p2T: 'Quick demo', p2: 'I build a small demo so you can see it working before you decide.',
  p3T: 'Build &amp; deliver', p3: 'Built step by step; you review and comment on every version.',
  p4T: 'Support', p4: 'Training, bug fixes and upgrades when you need them.',
  formT: 'Contact Trung',
  formLead: 'Call, message on Zalo, or fill in the form: the page drafts a message for you to paste into Zalo. This page stores nothing.',
  cCall: 'Call', cZalo: 'Message on Zalo',
  fName: 'Your name', fOrg: 'Company / shop', fNeed: 'You need',
  o1: 'AI camera', o2: 'Web app / software', o3: 'Zalo / Telegram bot', o4: 'AI automation', o5: 'Other',
  fDesc: 'Describe your problem briefly', fDescPh: 'Example: a shop with 4 cameras, wants to know busy hours and get alerts about strangers after hours',
  fPhone: 'Phone / Zalo (optional)', fSend: '📨 Send via Zalo'
};
const MSG = {
  vi: { need: 'Vui lòng điền tên và mô tả bài toán.', okTitle: '✅ Đã chép sẵn nội dung yêu cầu', noTitle: 'Chép đoạn dưới đây (giữ ngón tay hoặc bôi đen → Sao chép):',
        steps: ['Bấm nút Mở Zalo bên dưới', 'Dán vào khung chat (giữ ngón tay → Dán, hoặc Ctrl + V)', 'Bấm gửi. Trung sẽ trả lời sớm nhất'],
        nocopy: 'Zalo đang mở. Máy không cho chép tự động, bạn chép đoạn dưới đây rồi dán vào Zalo:', head: 'Xin chào anh Trung, tôi muốn tư vấn:',
        open: '💬 Mở Zalo', lName: 'Tên', lOrg: 'Công ty/cửa hàng', lNeed: 'Cần', lDesc: 'Bài toán', lPhone: 'Liên hệ', toastTheme: { light: '☀️ Giao diện sáng', dark: '🌙 Giao diện tối' } },
  en: { need: 'Please fill in your name and a short description.', okTitle: '✅ Your request is copied', noTitle: 'Copy the text below (long-press or select → Copy):',
        steps: ['Press Open Zalo below', 'Paste into the chat (long-press → Paste, or Ctrl + V)', 'Send. Trung will reply as soon as possible'],
        nocopy: 'Zalo is opening. Automatic copy is blocked, please copy the text below and paste it into Zalo:', head: 'Hi Trung, I would like a consultation:',
        open: '💬 Open Zalo', lName: 'Name', lOrg: 'Company/shop', lNeed: 'Need', lDesc: 'Problem', lPhone: 'Contact', toastTheme: { light: '☀️ Light theme', dark: '🌙 Dark theme' } }
};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
let lang = document.documentElement.lang === 'en' ? 'en' : 'vi';

/* ---------- ngôn ngữ ---------- */
const VI = {}, VIATTR = {};
$$('[data-i18n]').forEach(el => { VI[el.dataset.i18n] = el.innerHTML; });
$$('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(p => { const [a, k] = p.split(':'); VIATTR[k] = el.getAttribute(a); }));
const META = { vi: { title: document.title, desc: $('meta[name=description]').content },
  en: { title: 'Trung · AI Engineer – AI software for families and businesses',
        desc: 'Trung – AI software engineer. Products: Bé Học Vui (free learning app for kids), HomeGuard (AI camera alerts). Custom AI cameras, web apps, Zalo/Telegram bots and automation for businesses.' } };
function applyLang(l, save) {
  lang = l; document.documentElement.lang = l;
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n, v = l === 'en' ? EN[k] : VI[k]; if (v != null) el.innerHTML = v; });
  $$('[data-i18n-attr]').forEach(el => el.dataset.i18nAttr.split(';').forEach(p => { const [a, k] = p.split(':'); const v = l === 'en' ? EN[k] : VIATTR[k]; if (v != null) el.setAttribute(a, v); }));
  document.title = META[l].title; $('meta[name=description]').content = META[l].desc;
  $('#langBtn').textContent = l === 'en' ? 'VI' : 'EN';
  if (save) { store.set('lang', l); const u = new URL(location); l === 'en' ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang'); history.replaceState(null, '', u); }
}
$('#langBtn').addEventListener('click', () => { $('#formNote').innerHTML = ''; applyLang(lang === 'en' ? 'vi' : 'en', true); hit('site/lang/' + lang, true); });
if (lang === 'en') applyLang('en', false);

/* ---------- sáng / tối ---------- */
function themeIcon() { $('#themeBtn').textContent = document.documentElement.dataset.theme === 'dark' ? '☀️' : '🌙'; }
$('#themeBtn').addEventListener('click', () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t; store.set('theme', t); themeIcon(); toast(MSG[lang].toastTheme[t]);
});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', e => {
  if (!store.get('theme')) { document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'; themeIcon(); }
});
themeIcon();

/* ---------- thông báo nhỏ ---------- */
let toastT;
function toast(msg, ms = 2600) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); }

/* ---------- thống kê ẩn danh (GoatCounter) ---------- */
const local = /^(localhost|127\.|10\.|192\.168\.)/.test(location.hostname) || location.protocol === 'file:';
function hit(path, event, title) {
  if (local || !GOAT) return;
  const ref = event ? '' : (document.referrer || '');
  const src = new URLSearchParams(location.search).get('ref') || new URLSearchParams(location.search).get('utm_source') || '';
  const u = `https://${GOAT}.goatcounter.com/count?p=${encodeURIComponent(path)}&t=${encodeURIComponent(title || path)}&e=${event ? 'true' : 'false'}`
    + `&r=${encodeURIComponent(ref)}&q=${encodeURIComponent(src ? 'ref=' + src : '')}&s=${encodeURIComponent(`${screen.width},${screen.height},${devicePixelRatio || 1}`)}&rnd=${Math.random().toString(36).slice(2)}`;
  try { navigator.sendBeacon ? navigator.sendBeacon(u) : fetch(u, { mode: 'no-cors', keepalive: true }); } catch (e) {}
}
hit('site/' + (lang === 'en' ? 'en' : 'vi'), false, 'Trang giới thiệu');
$$('[data-track]').forEach(a => a.addEventListener('click', () => hit('site/click/' + a.dataset.track, true)));

/* ---------- mẫu gửi yêu cầu: chép nội dung + mở Zalo ---------- */
$('#reqForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, M = MSG[lang], v = n => (f.elements[n].value || '').trim(), note = $('#formNote');
  if (!v('name') || !v('desc')) { note.textContent = M.need; (v('name') ? f.elements.desc : f.elements.name).focus(); return; }
  const text = [M.head, `• ${M.lName}: ${v('name')}`, v('org') && `• ${M.lOrg}: ${v('org')}`, `• ${M.lNeed}: ${v('need')}`,
    `• ${M.lDesc}: ${v('desc')}`, v('phone') && `• ${M.lPhone}: ${v('phone')}`].filter(Boolean).join('\n');
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (err) {
    try { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); ok = document.execCommand('copy'); ta.remove(); } catch (e2) {}
  }
  // khung kết quả: 3 bước rõ ràng + nút Mở Zalo to (không tự mở cửa sổ: trình duyệt hay chặn, người dùng dễ rối)
  note.innerHTML = '';
  const box = document.createElement('div'); box.className = 'done';
  const h = document.createElement('b'); h.textContent = ok ? M.okTitle : M.noTitle; box.append(h);
  if (!ok) { const pre = document.createElement('pre'); pre.textContent = text; box.append(pre); }
  const ol = document.createElement('ol'); M.steps.forEach(s => { const li = document.createElement('li'); li.textContent = s; ol.append(li); }); box.append(ol);
  const a = document.createElement('a'); a.className = 'btn zalo big'; a.href = ZALO; a.target = '_blank'; a.rel = 'noopener'; a.textContent = M.open;
  a.addEventListener('click', () => hit('site/click/form-open-zalo', true));
  box.append(a); note.append(box);
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  hit('site/click/form-send', true);
});

/* ---------- video YouTube: chỉ tải khung phát khi bấm (trang nhẹ, không cookie trước khi xem) ---------- */
$$('.yt-lite').forEach(b => b.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`;
  f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen'; f.allowFullscreen = true;
  f.title = b.getAttribute('aria-label') || 'YouTube'; f.className = 'wide yt-frame'; b.replaceWith(f);
}, { once: true }));

$('#yr').textContent = new Date().getFullYear();
