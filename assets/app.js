'use strict';
const WA_NUMBER = (window.SIEF_CONFIG && window.SIEF_CONFIG.whatsapp) || '201008195442';

const I18N = {
  ar: {
    skip:'تخطي للمحتوى', navWork:'أعمالي', navResults:'النتائج', navServices:'خدماتي', navProcess:'طريقة الشغل', navAbout:'عني', navCta:'ابدأ مشروعك',
    heroEyebrow:'SIEF — Digital Creative', heroName:'سيف.', heroLine1:'بصنع تجارب رقمية', heroLine2:'تلفت الانتباه وتحقق نتائج.',
    heroSub:'مونتاج يوقف السكرول، تسويق بيكبّر براندك، إعلانات AI ومواقع بتبيع. شغل حقيقي ونتائج موثقة — شوف بنفسك.',
    heroCta1:'شاهد أعمالي', heroCta2:'ابدأ مشروعك',
    tag1:'مونتاج فيديو', tag2:'تسويق رقمي', tag3:'إعلانات AI', tag4:'مواقع',
    photoCap:'مونتير • مسوّق • صانع محتوى AI', chipA:'ريلز وإعلانات', chipB:'متابع في أقل من ٣ أسابيع',
    resEyebrow:'نتائج حقيقية', resTitle:'أرقام بتتكلم عن الشغل',
    resCaseTitle:'مصنع أم يوسف للملابس — من صفر إلى ٢٨ ألف متابع',
    resCaseBody:'إدارة كاملة لصفحة فيسبوك: محتوى، بوستات، ريلز، ردود وتفاعل يومي. الصفحة وصلت لـ ٢٨٬٠٠٠ متابع في أقل من ثلاثة أسابيع. دي نتيجة مشروع موثقة، مش وعد بنفس الرقم لكل عميل.',
    resPage:'شوف الصفحة', resStore:'شوف المتجر',
    workEyebrow:'أعمال مختارة', workTitle:'شغل حقيقي، مش نماذج جاهزة', analyticsSlotTitle:'إحصائيات فيسبوك الحقيقية', analyticsSlotBody:'مكان مخصص لصور إحصائيات الصفحة الحقيقية — هتتضاف هنا قريبًا من غير أي أرقام مخترعة.',
    servEyebrow:'خدماتي', servTitle:'إيه اللي أقدر أعمله لبراندك؟',
    procEyebrow:'طريقة الشغل', procTitle:'من الفكرة للنشر في ٥ خطوات',
    aboutEyebrow:'عني', aboutTitle:'إبداع × تكنولوجيا × تسويق',
    aboutBody:'أنا سيف، صانع محتوى رقمي بيشتغل في المونتاج والتسويق وإعلانات الذكاء الاصطناعي وتطوير المواقع. بؤمن إن المحتوى الحلو لوحده مش كفاية: لازم يوصل للناس الصح ويحقق نتيجة. عشان كده كل مشروع عندي بيبدأ من الهدف، مش من الأداة.',
    aboutCv:'حمّل الـ CV',
    conEyebrow:'ابدأ مشروعك', conTitle:'عندك فكرة؟ خلينا ننفذها',
    conSub:'دقيقة واحدة: املأ البيانات وواتساب هيفتح برسالة جاهزة. من غير تسجيل ومن غير انتظار.',
    fName:'اسمك', fPhone:'رقم واتساب', fType:'نوع المشروع', fDesc:'تفاصيل المشروع',
    fSubmit:'ابعت على واتساب', fNote:'الزر ده بيفتح واتساب برسالة جاهزة — مفيش بيانات بتتخزن هنا.',
    stickyWa:'كلمني واتساب', footerFb:'صفحة مصنع أم يوسف (دراسة حالة)', reelEyebrow:'شوريل', reelTitle:'١٨ ثانية من شغلي الحقيقي', reelPlay:'تشغيل الشوريل', reelPlayText:'شغّل الشوريل', mediaError:'الفيديو مش راضي يشتغل دلوقتي، جرب تاني أو شوف المشاريع تحت.', workEmpty:'مفيش مشاريع في التصنيف ده دلوقتي.', caseExecution:'التنفيذ', case1:'صفحة جديدة في سوق ملابس جملة مزدحم، من غير جمهور ولا تفاعل، والمطلوب نمو سريع يجيب تجار حقيقيين.', case2:'عروض واضحة بالأسعار، مسابقة دهب تفاعلية عند ٣٠ ألف متابع، ومحتوى يومي بيخاطب التاجر مباشرة.', case3:'إدارة كاملة: بوستات وريلز يومية، رد على كل تعليق، نشر على تيليجرام، ومتجر إلكتروني مربوط بالصفحة.', case4:'من صفر إلى ٢٨٬٠٠٠ متابع في أقل من ثلاثة أسابيع. دي النتيجة الموثقة الوحيدة هنا — من غير أرقام مبيعات أو أرباح مخترعة.', errName:'اكتب اسمك من فضلك.', errDesc:'اكتب تفاصيل المشروع من فضلك.', pageTitle:'سيف — مونتاج وتسويق وفيديوهات AI ومواقع | SIEF', viewProject:'شوف المشروع ←', visitSite:'زيارة الموقع', visitPage:'زيارة الصفحة',
    caseChallenge:'التحدي', caseRole:'دوري', caseStrategy:'الفكرة والتنفيذ', caseResult:'النتيجة',
    errRequired:'من فضلك املأ كل الخانات.', errPhone:'رقم الواتساب شكله مش مظبوط، راجعه وحاول تاني.',
    types:['مونتاج فيديو','تسويق رقمي','إعلان AI','تطوير موقع','باقة إبداعية كاملة'],
    filters:{all:'الكل',video:'مونتاج فيديو',ai:'إعلانات AI',marketing:'تسويق',web:'مواقع',social:'سوشيال ميديا'},
    marquee:['Video Editing','Digital Marketing','AI Commercials','Web Development','Social Media','Brand Growth']
  },
  en: {
    skip:'Skip to content', navWork:'Work', navResults:'Results', navServices:'Services', navProcess:'Process', navAbout:'About', navCta:'Start a Project',
    heroEyebrow:'SIEF — Digital Creative', heroName:'SIEF.', heroLine1:'I Create Digital Experiences', heroLine2:'That Move People.',
    heroSub:'Scroll-stopping editing, marketing that grows your brand, AI commercials and websites that sell. Real work, documented results — see for yourself.',
    heroCta1:'View My Work', heroCta2:'Start a Project',
    tag1:'Video Editing', tag2:'Digital Marketing', tag3:'AI Commercials', tag4:'Websites',
    photoCap:'Video Editor • Marketer • AI Creator', chipA:'Reels & Ads', chipB:'followers in under 3 weeks',
    resEyebrow:'Real Results', resTitle:'Numbers That Speak',
    resCaseTitle:'Om Yousef Clothing Factory — 0 to 28,000 followers',
    resCaseBody:'Full Facebook Page management: content, posts, reels, replies and daily engagement. The page reached 28,000 followers in less than three weeks. A documented project result — not a promise of the same number for every client.',
    resPage:'View the Page', resStore:'View the Store',
    workEyebrow:'Selected Work', workTitle:'Real Work, Not Templates', analyticsSlotTitle:'Real Facebook Analytics', analyticsSlotBody:'Reserved for real Page analytics screenshots — coming soon, with no invented numbers.',
    servEyebrow:'Services', servTitle:'What I Can Do for Your Brand',
    procEyebrow:'Process', procTitle:'From Idea to Publish in 5 Steps',
    aboutEyebrow:'About', aboutTitle:'Creativity × Technology × Marketing',
    aboutBody:'I am Sief, a digital creative working across video editing, marketing, AI commercials and website development. Great content alone is not enough — it has to reach the right people and deliver a result. That is why every project starts with the goal, not the tool.',
    aboutCv:'Download CV',
    conEyebrow:'Start a Project', conTitle:'Have an Idea? Let’s Build It',
    conSub:'One minute: fill in the details and WhatsApp opens with a ready message. No sign-up, no waiting.',
    fName:'Your name', fPhone:'WhatsApp number', fType:'Project type', fDesc:'Project details',
    fSubmit:'Send via WhatsApp', fNote:'This button opens WhatsApp with a ready message — no data is stored here.',
    stickyWa:'Chat on WhatsApp', footerFb:'Om Yousef Page (case study)', reelEyebrow:'Showreel', reelTitle:'18 Seconds of My Real Work', reelPlay:'Play showreel', reelPlayText:'Play the showreel', mediaError:'The video could not play right now — try again or browse the projects below.', workEmpty:'No projects in this category yet.', caseExecution:'Execution', case1:'A brand-new page in a crowded wholesale clothing market, with no audience or engagement, needing fast growth that brings real traders.', case2:'Clear priced offers, an interactive gold contest at 30,000 followers, and daily content speaking directly to traders.', case3:'Full management: daily posts and reels, a reply to every comment, Telegram publishing, and an online store linked to the page.', case4:'From zero to 28,000 followers in less than three weeks. The only documented result shown here — no invented sales or revenue figures.', errName:'Please enter your name.', errDesc:'Please describe your project.', pageTitle:'SIEF — Video Editing, Marketing, AI Commercials & Websites', viewProject:'View project →', visitSite:'Visit website', visitPage:'Visit page',
    caseChallenge:'The challenge', caseRole:'My role', caseStrategy:'Strategy & production', caseResult:'The result',
    errRequired:'Please fill in all fields.', errPhone:'That WhatsApp number looks invalid — please check it.',
    types:['Video editing','Digital marketing','AI commercial','Website development','Complete creative package'],
    filters:{all:'All Projects',video:'Video Editing',ai:'AI Commercials',marketing:'Marketing',web:'Web',social:'Social Media'},
    marquee:['Video Editing','Digital Marketing','AI Commercials','Web Development','Social Media','Brand Growth']
  }
};

let lang = localStorage.getItem('sief-lang') || 'ar';
let activeFilter = 'all';
const $ = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];

function t(key){ return I18N[lang][key] || key; }

function renderStatic(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  document.title = t('pageTitle');
  $('#langBtn').textContent = lang === 'ar' ? 'EN' : 'عربي';
  $('#langBtn').setAttribute('aria-label', lang === 'ar' ? 'EN — Switch language' : 'عربي — تبديل اللغة');
  const sel = $('#typeSelect');
  const selIdx = sel.selectedIndex;
  sel.innerHTML = I18N[lang].types.map(x => `<option>${x}</option>`).join('');
  if(selIdx > 0) sel.selectedIndex = selIdx;
  const items = I18N[lang].marquee.map(x => `<span>${x} ✦</span>`).join('');
  $('#marqueeTrack').innerHTML = items + items;
}

function renderFilters(){
  $('#filters').innerHTML = Object.entries(I18N[lang].filters).map(([k,v]) =>
    `<button type="button" class="filter-btn${k===activeFilter?' active':''}" data-filter="${k}" aria-pressed="${k===activeFilter}">${v}</button>`).join('');
  bindFilters();
}

function renderWork(){
  let visible = 0;
  $('#workGrid').innerHTML = PROJECTS.map(p => {
    const show = activeFilter==='all' || p.cats.includes(activeFilter);
    if(show) visible++;
    const jpg = p.poster.replace('.webp','.jpg');
    return `
    <button type="button" class="project-card${show?'':' hide'}" data-id="${p.id}" aria-haspopup="dialog">
      <span class="project-thumb"><picture><source srcset="${p.poster}" type="image/webp"><img src="${jpg}" alt="${p.title[lang]}" loading="lazy" decoding="async" width="540" height="960"></picture>
      ${p.video ? '<span class="play-badge"><span>▶</span></span>' : ''}</span>
      <span class="project-info">
        <span class="cat">${p.cats.map(c=>t('filters')[c]).join(' • ')}</span>
        <span class="ptitle">${p.title[lang]}</span><span class="pdesc">${p.desc[lang]}</span>
        <span class="view">${t('viewProject')}</span>
      </span>
    </button>`; }).join('');
  $('#workEmpty').hidden = visible > 0;
  bindCards();
}
function bindImgErrors(scope){
  $$('img', scope).forEach(img => img.addEventListener('error', () => img.classList.add('img-error'), {once:true}));
}

function renderServices(){
  $('#servicesGrid').innerHTML = SERVICES.map(s => `
    <article class="service-card reveal in" data-service="${s.title.en}">
      <div class="service-icon" aria-hidden="true">${s.icon}</div>
      <h3>${s.title[lang]}</h3><p>${s.desc[lang]}</p>
      <ul>${s.items[lang].map(i => `<li>${i}</li>`).join('')}</ul>
    </article>`).join('');
}

function bindServiceCards(){
  $$('.service-card').forEach((card, i) => {
    card.setAttribute('tabindex','0'); card.setAttribute('role','button');
    card.setAttribute('aria-label', SERVICES[i].title[lang]);
    const go = () => {
      track('service_select', {service:SERVICES[i].title.en});
      const sel = $('#typeSelect');
      sel.selectedIndex = Math.min(i, sel.options.length - 1);
      document.getElementById('contact').scrollIntoView({behavior:'smooth'});
    };
    card.addEventListener('click', go);
    card.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); } });
  });
}
function renderProcess(){
  $('#processList').innerHTML = PROCESS.map((s,i) => `
    <li class="reveal in"><span class="num">0${i+1}</span><h3>${s.title[lang]}</h3><p>${s.desc[lang]}</p></li>`).join('');
}

function bindFilters(){ $$('.filter-btn').forEach(b => b.addEventListener('click', () => { activeFilter = b.dataset.filter; renderFilters(); renderWork(); })); }
function bindCards(){ $$('.project-card').forEach(c => c.addEventListener('click', () => openModal(c.dataset.id))); bindImgErrors($('#workGrid')); }
function renderAll(){ renderStatic(); renderFilters(); renderWork(); renderServices(); bindServiceCards(); renderProcess(); }

$('#langBtn').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('sief-lang', lang);
  renderAll();
  if(openProjectId && !modal.hidden){
    const p = PROJECTS.find(x => x.id === openProjectId);
    if(p) fillModal(p, false);
  }
});

/* Modal */
const modal = $('#modal');
let lastFocus = null;
let openProjectId = null;
function fillModal(p, resetMedia){
  if(resetMedia){
    $('#modalMedia').innerHTML = p.video
      ? `<video src="${p.video}" poster="${p.poster}" controls playsinline preload="metadata"></video>`
      : `<img src="${p.poster}" alt="${p.title[lang]}">`;
    const mv = $('#modalMedia video');
    if(mv) mv.addEventListener('error', () => { $('#modalMedia').innerHTML = `<p class="media-error" role="alert">${t('mediaError')}</p>`; }, {once:true});
    bindImgErrors($('#modalMedia'));
  }
  $('#modalCat').textContent = p.cats.map(c => t('filters')[c]).join(' • ');
  $('#modalTitle').textContent = p.title[lang];
  $('#modalDesc').textContent = p.desc[lang];
  $('#modalCase').innerHTML = [
    [t('caseChallenge'), p.challenge[lang]],
    [t('caseRole'), p.role[lang]],
    [t('caseStrategy'), p.strategy[lang]],
    [t('caseResult'), p.result[lang]]
  ].map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  $('#modalActions').innerHTML =
    (p.link ? `<a class="btn btn-primary btn-small" href="${p.link}" target="_blank" rel="noopener">${t(p.linkLabel)}</a>` : '') +
    (p.link2 ? `<a class="btn btn-ghost btn-small" href="${p.link2}" target="_blank" rel="noopener">${t(p.link2Label)}</a>` : '') +
    `<a class="btn btn-ghost btn-small" href="#contact" id="modalCta">${t('heroCta2')}</a>`;
  $('#modalCta').addEventListener('click', () => closeModal());
}
function openModal(id){
  const p = PROJECTS.find(x => x.id === id); if(!p) return;
  track('project_view', {project_id:id});
  lastFocus = document.activeElement;
  openProjectId = id;
  fillModal(p, true);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  history.pushState({project:id}, '', '#project=' + id);
  $('#modalClose').focus();
}
function closeModal(fromPop){
  if(modal.hidden) return;
  const v = $('#modalMedia video'); if(v){ v.pause(); v.removeAttribute('src'); v.load(); }
  modal.hidden = true;
  openProjectId = null;
  document.body.style.overflow = '';
  if(lastFocus) lastFocus.focus();
  if(!fromPop && location.hash.startsWith('#project=')) history.back();
}
window.addEventListener('popstate', () => { if(!modal.hidden) closeModal(true); });
$('#modalClose').addEventListener('click', closeModal);
$('#modalBackdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if(modal.hidden) return;
  if(e.key === 'Escape'){ closeModal(); return; }
  if(e.key !== 'Tab') return;
  const f = $$('button,a[href],video[controls]', modal).filter(el => el.offsetParent !== null);
  if(!f.length) return;
  const first = f[0], last = f[f.length-1];
  if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
});

/* Mobile menu */
const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
$$('#navLinks a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* Reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));

/* Animated counter */
const counter = $('#counter');
const cio = new IntersectionObserver(es => es.forEach(e => {
  if(!e.isIntersecting) return; cio.disconnect();
  const target = +counter.dataset.target, t0 = performance.now(), dur = 1600;
  counter.textContent = '0';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){ counter.textContent = target.toLocaleString('en-US'); return; }
  (function tick(now){
    const p = Math.min((now - t0) / dur, 1);
    counter.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US');
    if(p < 1) requestAnimationFrame(tick);
  })(t0);
}), { threshold: .4 });
cio.observe(counter);

/* Hero mouse depth (desktop, motion-safe) */
const visual = $('#heroVisual');
if(matchMedia('(hover:hover) and (prefers-reduced-motion: no-preference)').matches){
  visual.addEventListener('mousemove', e => {
    const r = visual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    visual.querySelector('.photo-card').style.transform = `rotateY(${x*7}deg) rotateX(${-y*7}deg)`;
  });
  visual.addEventListener('mouseleave', () => { visual.querySelector('.photo-card').style.transform = ''; });
}

/* Contact form -> WhatsApp */
function buildWhatsAppUrl({name, phone, type, desc}){
  const msg = lang === 'ar'
    ? `مرحبًا سيف، أنا مهتم بالتعاون معك في مشروع جديد.\n\nالاسم: ${name}\nرقم واتساب: ${phone}\nنوع المشروع: ${type}\nتفاصيل المشروع: ${desc}`
    : `Hi Sief, I am interested in working with you on a new project.\n\nName: ${name}\nWhatsApp: ${phone}\nProject type: ${type}\nDetails: ${desc}`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}
const form = $('#contactForm');
function setFieldError(name, msg){
  const input = form.elements[name], errEl = $('#err' + name[0].toUpperCase() + name.slice(1));
  if(errEl){ errEl.textContent = msg || ''; errEl.hidden = !msg; }
  if(input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  return !msg;
}
['name','phone','desc'].forEach(n => form.elements[n].addEventListener('input', () => setFieldError(n, '')));
form.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(form);
  const data = { name:(fd.get('name')||'').trim(), phone:(fd.get('phone')||'').trim(),
                 type:fd.get('type'), desc:(fd.get('desc')||'').trim() };
  let ok = true, firstBad = null;
  const check = (name, valid, msg) => { if(!setFieldError(name, valid ? '' : msg)){ ok = false; firstBad = firstBad || form.elements[name]; } };
  check('name', !!data.name, t('errName'));
  check('phone', !!data.phone && /^\+?[\d\s-]{9,15}$/.test(data.phone), t('errPhone'));
  check('desc', !!data.desc, t('errDesc'));
  const err = $('#formError');
  if(!ok){ err.textContent = t('errRequired'); err.hidden = false; if(firstBad) firstBad.focus(); return; }
  err.hidden = true;
  track('whatsapp_click', {project_type:data.type});
  window.open(buildWhatsAppUrl(data), '_blank', 'noopener');
});


/* Analytics-ready: no tracking at all unless a GA4 ID is set in data.js */
function track(eventName, params){
  const id = window.SIEF_CONFIG && window.SIEF_CONFIG.ga4MeasurementId;
  if(!id) return;
  if(!window.__ga4Loaded){
    window.__ga4Loaded = true;
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', id);
  }
  if(window.gtag) window.gtag('event', eventName, params || {});
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-track]');
  if(el) track(el.dataset.track);
  const wa = e.target.closest('a[href*="wa.me"]');
  if(wa && !el) track('whatsapp_click');
});
/* Only one video playing at a time */
document.addEventListener('play', e => {
  if(e.target.tagName !== 'VIDEO') return;
  document.querySelectorAll('video').forEach(v => { if(v !== e.target && !v.paused) v.pause(); });
}, true);

$('#year').textContent = new Date().getFullYear();
const reelVideo = $('#showreelVideo'), reelPlay = $('#showreelPlay');
new IntersectionObserver((es,obs)=>{ if(es[0].isIntersecting){ reelVideo.poster = reelVideo.dataset.poster; obs.disconnect(); } },{rootMargin:'400px'}).observe(reelVideo);
reelPlay.addEventListener('click', () => { track('showreel_play'); if(!reelVideo.src){ reelVideo.src = matchMedia('(max-width:760px)').matches ? reelVideo.dataset.srcMobile : reelVideo.dataset.srcDesktop; } reelPlay.hidden = true; reelVideo.play().catch(() => { reelPlay.hidden = false; }); });
reelVideo.addEventListener('pause', () => { if(!reelVideo.ended) reelPlay.hidden = false; });
reelVideo.addEventListener('ended', () => { reelPlay.hidden = false; });
reelVideo.addEventListener('error', () => { $('#showreelError').hidden = false; reelPlay.hidden = true; }, true);
bindImgErrors(document);
if(lang === 'ar'){ bindFilters(); bindCards(); bindServiceCards(); }
else renderAll();
if(location.hash){
  const target = document.querySelector(location.hash);
  if(target) requestAnimationFrame(() => target.scrollIntoView());
}

addEventListener('load',()=>setTimeout(()=>document.body.classList.add('ready'),900));
