'use strict';
const WA_NUMBER = '201008195442';

const I18N = {
  ar: {
    skip:'تخطي للمحتوى', navWork:'أعمالي', navResults:'النتائج', navServices:'خدماتي', navProcess:'طريقة الشغل', navAbout:'عني', navCta:'ابدأ مشروعك',
    heroEyebrow:'SIEF — Digital Creative', heroName:'سيف.', heroLine1:'بصنع تجارب رقمية', heroLine2:'تلفت الانتباه وتحقق نتائج.',
    heroSub:'بجمع بين الإبداع والتكنولوجيا والتسويق والذكاء الاصطناعي: مونتاج فيديو، نمو سوشيال ميديا، إعلانات AI ومواقع بتخلي الناس تقف وتتفرج.',
    heroCta1:'شاهد أعمالي', heroCta2:'ابدأ مشروعك',
    tag1:'مونتاج فيديو', tag2:'تسويق رقمي', tag3:'إعلانات AI', tag4:'مواقع',
    photoCap:'مونتير • مسوّق • صانع محتوى AI', chipA:'ريلز وإعلانات', chipB:'متابع في أقل من ٣ أسابيع',
    resEyebrow:'نتائج حقيقية', resTitle:'أرقام بتتكلم عن الشغل',
    resCaseTitle:'مصنع أم يوسف للملابس — من صفر إلى ٢٨ ألف متابع',
    resCaseBody:'إدارة كاملة لصفحة فيسبوك: محتوى، بوستات، ريلز، ردود وتفاعل يومي. الصفحة وصلت لـ ٢٨٬٠٠٠ متابع في أقل من ثلاثة أسابيع. دي نتيجة مشروع موثقة، مش وعد بنفس الرقم لكل عميل.',
    resPage:'شوف الصفحة', resStore:'شوف المتجر',
    workEyebrow:'أعمال مختارة', workTitle:'شغل حقيقي، مش نماذج جاهزة',
    servEyebrow:'خدماتي', servTitle:'إيه اللي أقدر أعمله لبراندك؟',
    procEyebrow:'طريقة الشغل', procTitle:'من الفكرة للنشر في ٥ خطوات',
    aboutEyebrow:'عني', aboutTitle:'إبداع × تكنولوجيا × تسويق',
    aboutBody:'أنا سيف، صانع محتوى رقمي بيشتغل في المونتاج والتسويق وإعلانات الذكاء الاصطناعي وتطوير المواقع. بؤمن إن المحتوى الحلو لوحده مش كفاية: لازم يوصل للناس الصح ويحقق نتيجة. عشان كده كل مشروع عندي بيبدأ من الهدف، مش من الأداة.',
    aboutCv:'حمّل الـ CV',
    conEyebrow:'ابدأ مشروعك', conTitle:'عندك فكرة؟ خلينا ننفذها',
    conSub:'املأ البيانات وهنفتح واتساب برسالة جاهزة تبعتها لي على طول.',
    fName:'اسمك', fPhone:'رقم واتساب', fType:'نوع المشروع', fDesc:'تفاصيل المشروع',
    fSubmit:'ابعت على واتساب', fNote:'الزر ده بيفتح واتساب برسالة جاهزة — مفيش بيانات بتتخزن هنا.',
    stickyWa:'كلمني واتساب', viewProject:'شوف المشروع ←', visitSite:'زيارة الموقع', visitPage:'زيارة الصفحة',
    caseChallenge:'التحدي', caseRole:'دوري', caseStrategy:'الفكرة والتنفيذ', caseResult:'النتيجة',
    errRequired:'من فضلك املأ كل الخانات.', errPhone:'رقم الواتساب شكله مش مظبوط، راجعه وحاول تاني.',
    types:['مونتاج فيديو','تسويق رقمي','إعلان AI','تطوير موقع','باقة إبداعية كاملة'],
    filters:{all:'الكل',video:'مونتاج فيديو',ai:'إعلانات AI',marketing:'تسويق',web:'مواقع',social:'سوشيال ميديا'},
    marquee:['Video Editing','Digital Marketing','AI Commercials','Web Development','Social Media','Brand Growth']
  },
  en: {
    skip:'Skip to content', navWork:'Work', navResults:'Results', navServices:'Services', navProcess:'Process', navAbout:'About', navCta:'Start a Project',
    heroEyebrow:'SIEF — Digital Creative', heroName:'SIEF.', heroLine1:'I Create Digital Experiences', heroLine2:'That Move People.',
    heroSub:'I combine creativity, technology, marketing and artificial intelligence: video editing, social media growth, AI commercials and websites that make people stop and watch.',
    heroCta1:'View My Work', heroCta2:'Start a Project',
    tag1:'Video Editing', tag2:'Digital Marketing', tag3:'AI Commercials', tag4:'Websites',
    photoCap:'Video Editor • Marketer • AI Creator', chipA:'Reels & Ads', chipB:'followers in under 3 weeks',
    resEyebrow:'Real Results', resTitle:'Numbers That Speak',
    resCaseTitle:'Om Yousef Clothing Factory — 0 to 28,000 followers',
    resCaseBody:'Full Facebook Page management: content, posts, reels, replies and daily engagement. The page reached 28,000 followers in less than three weeks. A documented project result — not a promise of the same number for every client.',
    resPage:'View the Page', resStore:'View the Store',
    workEyebrow:'Selected Work', workTitle:'Real Work, Not Templates',
    servEyebrow:'Services', servTitle:'What I Can Do for Your Brand',
    procEyebrow:'Process', procTitle:'From Idea to Publish in 5 Steps',
    aboutEyebrow:'About', aboutTitle:'Creativity × Technology × Marketing',
    aboutBody:'I am Sief, a digital creative working across video editing, marketing, AI commercials and website development. Great content alone is not enough — it has to reach the right people and deliver a result. That is why every project starts with the goal, not the tool.',
    aboutCv:'Download CV',
    conEyebrow:'Start a Project', conTitle:'Have an Idea? Let’s Build It',
    conSub:'Fill in the details and WhatsApp will open with a ready-to-send message.',
    fName:'Your name', fPhone:'WhatsApp number', fType:'Project type', fDesc:'Project details',
    fSubmit:'Send via WhatsApp', fNote:'This button opens WhatsApp with a ready message — no data is stored here.',
    stickyWa:'Chat on WhatsApp', viewProject:'View project →', visitSite:'Visit website', visitPage:'Visit page',
    caseChallenge:'The challenge', caseRole:'My role', caseStrategy:'Strategy & production', caseResult:'The result',
    errRequired:'Please fill in all fields.', errPhone:'That WhatsApp number looks invalid — please check it.',
    types:['Video editing','Digital marketing','AI commercial','Website development','Complete creative package'],
    filters:{all:'All Projects',video:'Video Editing',ai:'AI Commercials',marketing:'Marketing',web:'Web',social:'Social Media'},
    marquee:['Video Editing','Digital Marketing','AI Commercials','Web Development','Social Media','Brand Growth']
  }
};

const PROJECTS = [
  { id:'midora', cats:['ai','video'], video:'assets/midora.mp4', poster:'assets/midora-poster.jpg',
    title:{ar:'MIDORA — إعلان AI',en:'MIDORA — AI Commercial'},
    desc:{ar:'إعلان منتج مولّد بالذكاء الاصطناعي بإيقاع سينمائي سريع.',en:'An AI-generated product commercial with a fast cinematic rhythm.'},
    challenge:{ar:'تقديم المنتج بشكل فخم يوقف السكرول في أول ثواني.',en:'Present the product in a premium way that stops the scroll in seconds.'},
    role:{ar:'الفكرة، توليد المشاهد بالـ AI، المونتاج والإخراج النهائي.',en:'Concept, AI scene generation, editing and final direction.'},
    strategy:{ar:'مشاهد متحركة مولّدة بالذكاء الاصطناعي مع مونتاج سريع وتركيز على المنتج.',en:'AI-generated moving scenes with fast editing focused on the product.'},
    result:{ar:'فيديو إعلاني جاهز للنشر على السوشيال ميديا.',en:'A publish-ready social media commercial.'} },
  { id:'kidana', cats:['ai','video'], video:'assets/kidana.mp4', poster:'assets/kidana-poster.jpg',
    title:{ar:'KIDANA — إعلان AI',en:'KIDANA — AI Commercial'},
    desc:{ar:'إعلان AI تاني بهوية بصرية مختلفة وإيقاع خاص بيه.',en:'A second AI commercial with its own visual identity and rhythm.'},
    challenge:{ar:'بناء إحساس براند مميز من غير تصوير تقليدي.',en:'Build a distinct brand feeling without a traditional shoot.'},
    role:{ar:'الفكرة، توليد المشاهد بالـ AI، المونتاج والإخراج النهائي.',en:'Concept, AI scene generation, editing and final direction.'},
    strategy:{ar:'هوية لونية ومشاهد متحركة مولّدة بالذكاء الاصطناعي.',en:'A distinct color identity with AI-generated moving scenes.'},
    result:{ar:'فيديو إعلاني جاهز للنشر على السوشيال ميديا.',en:'A publish-ready social media commercial.'} },
  { id:'laqta', cats:['video','social'], video:'assets/laqta.mp4', poster:'assets/laqta-poster.jpg',
    title:{ar:'لقطة — ريل براند أفراح',en:'Laqta — Wedding Brand Reel'},
    desc:{ar:'ريل أنيميشن لبراند «لقطة»: صور الفرح بتتجمع في ألبوم العروسة عن طريق QR.',en:'Animated reel for the Laqta brand: wedding photos gathered into the bride’s album via QR.'},
    challenge:{ar:'شرح خدمة جديدة في ثواني وبأسلوب بسيط يوصل للعروسة.',en:'Explain a new service in seconds, simply, to brides.'},
    role:{ar:'القصة، المونتاج، الكابشنز والإخراج البصري بهوية البراند البنفسجي والليموني.',en:'Story, editing, captions and visual direction in the brand’s purple/lime identity.'},
    strategy:{ar:'قصة قصيرة: عروسة، ستاند QR، الصور بتتجمع في ألبومها، ودعوة لكتابة «مهتمة».',en:'A short story: bride, QR stand, photos collect in her album, CTA to comment “interested”.'},
    result:{ar:'ريل جاهز للنشر بهوية بصرية واضحة ودعوة تفاعل مباشرة.',en:'A publish-ready reel with a clear identity and direct engagement CTA.'} },
  { id:'omyousef-reel', cats:['video','social','marketing'], video:'assets/om-yousef-tracksuit.mp4', poster:'assets/om-yousef-tracksuit-poster.jpg',
    title:{ar:'مصنع أم يوسف — ريل ترنجات',en:'Om Yousef — Tracksuit Reel'},
    desc:{ar:'ريل منتج لترنجات شبابي: «ستايلك في لحظة».',en:'Product reel for youth tracksuits: “Your style in a moment”.'},
    challenge:{ar:'عرض المنتج بشكل يجذب التجار والزبائن في فيديو قصير.',en:'Show the product to traders and customers in a short video.'},
    role:{ar:'المونتاج والنشر ضمن إدارة صفحة المصنع.',en:'Editing and publishing as part of managing the factory page.'},
    strategy:{ar:'لقطات منتج سريعة مع رسالة بيع مباشرة وطلب عبر واتساب.',en:'Fast product shots with a direct sales message and WhatsApp ordering.'},
    result:{ar:'محتوى بيعي ضمن خطة نمو الصفحة اللي وصلت ٢٨ ألف متابع.',en:'Sales content within the page growth plan that reached 28K followers.'} },
  { id:'omyousef-page', cats:['marketing','social'], video:null, poster:'assets/om-yousef-tracksuit-poster.jpg',
    link:'https://facebook.com/om.yousef.cloth', linkLabel:'visitPage',
    title:{ar:'مصنع أم يوسف — نمو صفحة فيسبوك',en:'Om Yousef — Facebook Page Growth'},
    desc:{ar:'من صفر إلى ٢٨٬٠٠٠ متابع في أقل من ثلاثة أسابيع.',en:'From zero to 28,000 followers in less than three weeks.'},
    challenge:{ar:'صفحة جديدة في سوق ملابس جملة مزدحم، من غير جمهور ولا تفاعل.',en:'A new page in a crowded wholesale clothing market, with no audience.'},
    role:{ar:'إدارة كاملة: محتوى، بوستات، ريلز، ردود على التعليقات ومتابعة الأداء.',en:'Full management: content, posts, reels, comment replies and performance tracking.'},
    strategy:{ar:'عروض واضحة بالأسعار، مسابقة تفاعلية، محتوى يومي ورد سريع على كل تعليق.',en:'Clear priced offers, an engagement contest, daily content and fast replies to every comment.'},
    result:{ar:'٢٨٬٠٠٠ متابع في أقل من ثلاثة أسابيع (نتيجة موثقة للمشروع).',en:'28,000 followers in less than three weeks (documented project result).'} },
  { id:'omyousef-store', cats:['web'], video:null, poster:'assets/sief.jpg',
    link:'https://om-yousef-store.vercel.app', linkLabel:'visitSite',
    title:{ar:'متجر مصنع أم يوسف الإلكتروني',en:'Om Yousef Online Store'},
    desc:{ar:'متجر إلكتروني كامل: منتجات، سلة، فاتورة وطلب عبر واتساب.',en:'A complete online store: products, cart, invoice and WhatsApp ordering.'},
    challenge:{ar:'تحويل متابعين الصفحة لعملاء بيطلبوا أونلاين بسهولة.',en:'Turn page followers into customers who order online easily.'},
    role:{ar:'تصميم وتطوير الموقع ونشره على رابط واحد للجميع.',en:'Design, development and deployment on one public link.'},
    strategy:{ar:'تجربة شراء بسيطة بالموبايل مع طلب نهائي عبر واتساب ولوحة إدارة.',en:'A simple mobile shopping experience with WhatsApp checkout and an admin panel.'},
    result:{ar:'متجر شغال على رابط عام ومفهرس على جوجل.',en:'A live store on a public link, indexed on Google.'} }
];

const SERVICES = [
  { icon:'🎬', title:{ar:'مونتاج فيديو',en:'Video Editing'},
    desc:{ar:'فيديوهات توقف السكرول وتوصل رسالتك في ثواني.',en:'Videos that stop the scroll and land your message in seconds.'},
    items:{ar:['ريلز ومحتوى قصير','إعلانات سينمائية','مونتاج سوشيال ميديا'],en:['Reels & short-form','Cinematic promos','Social media editing']} },
  { icon:'📈', title:{ar:'تسويق رقمي',en:'Digital Marketing'},
    desc:{ar:'نمو حقيقي مبني على محتوى ومتابعة أرقام، مش صدفة.',en:'Real growth built on content and tracked numbers, not luck.'},
    items:{ar:['استراتيجية محتوى','نمو سوشيال ميديا','تحليل أداء'],en:['Content strategy','Social media growth','Performance analysis']} },
  { icon:'✨', title:{ar:'إعلانات AI',en:'AI Creative Production'},
    desc:{ar:'إعلانات مولّدة بالذكاء الاصطناعي بشكل براندات كبيرة.',en:'AI-generated commercials with big-brand polish.'},
    items:{ar:['إعلانات منتجات AI','أفكار إعلانية إبداعية','سرد بصري'],en:['AI product commercials','Creative ad concepts','Visual storytelling']} },
  { icon:'💻', title:{ar:'تطوير مواقع',en:'Website Development'},
    desc:{ar:'مواقع سريعة وجميلة بتحوّل الزائر لعميل.',en:'Fast, beautiful websites that turn visitors into customers.'},
    items:{ar:['بورتفوليو شخصي','مواقع بيزنس ومتاجر','صفحات هبوط'],en:['Personal portfolios','Business sites & stores','Landing pages']} }
];

const PROCESS = [
  { title:{ar:'نكتشف',en:'Discover'}, desc:{ar:'أفهم البيزنس والجمهور والهدف.',en:'Understand the business, audience and goals.'} },
  { title:{ar:'نخطط',en:'Strategize'}, desc:{ar:'اتجاه إبداعي وخطة تنفيذ واضحة.',en:'Creative direction and a clear production plan.'} },
  { title:{ar:'ننفذ',en:'Create'}, desc:{ar:'إنتاج الفيديو أو الموقع أو الحملة.',en:'Produce the video, website or campaign.'} },
  { title:{ar:'نحسّن',en:'Refine'}, desc:{ar:'مراجعة وتعديل لحد ما نوصل للأفضل.',en:'Review and improve until it is right.'} },
  { title:{ar:'نسلّم',en:'Deliver'}, desc:{ar:'نتيجة جاهزة للنشر على طول.',en:'A polished result, ready to publish.'} }
];

let lang = localStorage.getItem('sief-lang') || 'ar';
let activeFilter = 'all';
const $ = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];

function t(key){ return I18N[lang][key] || key; }

function renderStatic(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $('#langBtn').textContent = lang === 'ar' ? 'EN' : 'عربي';
  const sel = $('#typeSelect');
  sel.innerHTML = I18N[lang].types.map(x => `<option>${x}</option>`).join('');
  const items = I18N[lang].marquee.map(x => `<span>${x} ✦</span>`).join('');
  $('#marqueeTrack').innerHTML = items + items;
}

function renderFilters(){
  $('#filters').innerHTML = Object.entries(I18N[lang].filters).map(([k,v]) =>
    `<button type="button" class="filter-btn${k===activeFilter?' active':''}" data-filter="${k}" role="tab" aria-selected="${k===activeFilter}">${v}</button>`).join('');
  $$('.filter-btn').forEach(b => b.addEventListener('click', () => { activeFilter = b.dataset.filter; renderFilters(); renderWork(); }));
}

function renderWork(){
  $('#workGrid').innerHTML = PROJECTS.map(p => `
    <button type="button" class="project-card${activeFilter==='all'||p.cats.includes(activeFilter)?'':' hide'}" data-id="${p.id}" aria-haspopup="dialog">
      <span class="project-thumb"><img src="${p.poster}" alt="${p.title[lang]}" loading="lazy">
      ${p.video ? '<span class="play-badge"><span>▶</span></span>' : ''}</span>
      <span class="project-info">
        <span class="cat">${t('filters')[p.cats[0]]}</span>
        <h3>${p.title[lang]}</h3><p>${p.desc[lang]}</p>
        <span class="view">${t('viewProject')}</span>
      </span>
    </button>`).join('');
  $$('.project-card').forEach(c => c.addEventListener('click', () => openModal(c.dataset.id)));
}

function renderServices(){
  $('#servicesGrid').innerHTML = SERVICES.map(s => `
    <article class="service-card reveal in">
      <div class="service-icon" aria-hidden="true">${s.icon}</div>
      <h3>${s.title[lang]}</h3><p>${s.desc[lang]}</p>
      <ul>${s.items[lang].map(i => `<li>${i}</li>`).join('')}</ul>
    </article>`).join('');
}

function renderProcess(){
  $('#processList').innerHTML = PROCESS.map((s,i) => `
    <li class="reveal in"><span class="num">0${i+1}</span><h3>${s.title[lang]}</h3><p>${s.desc[lang]}</p></li>`).join('');
}

function renderAll(){ renderStatic(); renderFilters(); renderWork(); renderServices(); renderProcess(); }

$('#langBtn').addEventListener('click', () => {
  lang = lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('sief-lang', lang);
  renderAll();
});

/* Modal */
const modal = $('#modal');
let lastFocus = null;
function openModal(id){
  const p = PROJECTS.find(x => x.id === id); if(!p) return;
  lastFocus = document.activeElement;
  $('#modalMedia').innerHTML = p.video
    ? `<video src="${p.video}" poster="${p.poster}" controls playsinline preload="metadata"></video>`
    : `<img src="${p.poster}" alt="${p.title[lang]}">`;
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
    `<a class="btn btn-ghost btn-small" href="#contact" id="modalCta">${t('heroCta2')}</a>`;
  $('#modalCta').addEventListener('click', closeModal);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modalClose').focus();
}
function closeModal(){
  const v = $('#modalMedia video'); if(v){ v.pause(); v.removeAttribute('src'); v.load(); }
  modal.hidden = true;
  document.body.style.overflow = '';
  if(lastFocus) lastFocus.focus();
}
$('#modalClose').addEventListener('click', closeModal);
$('#modalBackdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !modal.hidden) closeModal(); });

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
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = { name:(fd.get('name')||'').trim(), phone:(fd.get('phone')||'').trim(),
                 type:fd.get('type'), desc:(fd.get('desc')||'').trim() };
  const err = $('#formError');
  if(!data.name || !data.phone || !data.desc){ err.textContent = t('errRequired'); err.hidden = false; return; }
  if(!/^\+?[\d\s-]{9,15}$/.test(data.phone)){ err.textContent = t('errPhone'); err.hidden = false; return; }
  err.hidden = true;
  window.open(buildWhatsAppUrl(data), '_blank', 'noopener');
});

$('#year').textContent = new Date().getFullYear();
renderAll();
