'use strict';
/* ============================================================
   SIEF Portfolio — ملف البيانات
   عدّل هنا بس لإضافة مشروع أو تعديل خدمة. الشرح الكامل في GUIDE-AR.md
   كل مشروع: id, cats (video/ai/marketing/web/social), video, poster,
   title/desc/challenge/role/strategy/result بالعربي والإنجليزي،
   link + linkLabel اختياري.
   ============================================================ */
window.SIEF_CONFIG = {
  whatsapp: '201008195442',
  // Google Analytics 4: حط Measurement ID هنا (G-XXXXXXXXXX) لتفعيل التتبع.
  // فاضي = مفيش أي تتبع خالص. راجع قسم الخصوصية في GUIDE-AR.md قبل التفعيل.
  ga4MeasurementId: ''
};
const PROJECTS = [
  { id:'midora', cats:['ai','video'], video:'assets/midora.mp4', poster:'assets/midora-poster.webp',
    title:{ar:'MIDORA — إعلان AI',en:'MIDORA — AI Commercial'},
    desc:{ar:'إعلان منتج مولّد بالذكاء الاصطناعي بإيقاع سينمائي سريع.',en:'An AI-generated product commercial with a fast cinematic rhythm.'},
    challenge:{ar:'تقديم المنتج بشكل فخم يوقف السكرول في أول ثواني.',en:'Present the product in a premium way that stops the scroll in seconds.'},
    role:{ar:'الفكرة، توليد المشاهد بالـ AI، المونتاج والإخراج النهائي.',en:'Concept, AI scene generation, editing and final direction.'},
    strategy:{ar:'مشاهد متحركة مولّدة بالذكاء الاصطناعي مع مونتاج سريع وتركيز على المنتج.',en:'AI-generated moving scenes with fast editing focused on the product.'},
    result:{ar:'فيديو إعلاني جاهز للنشر على السوشيال ميديا.',en:'A publish-ready social media commercial.'} },
  { id:'kidana', cats:['ai','video'], video:'assets/kidana.mp4', poster:'assets/kidana-poster.webp',
    title:{ar:'KIDANA — إعلان AI',en:'KIDANA — AI Commercial'},
    desc:{ar:'إعلان AI تاني بهوية بصرية مختلفة وإيقاع خاص بيه.',en:'A second AI commercial with its own visual identity and rhythm.'},
    challenge:{ar:'بناء إحساس براند مميز من غير تصوير تقليدي.',en:'Build a distinct brand feeling without a traditional shoot.'},
    role:{ar:'الفكرة، توليد المشاهد بالـ AI، المونتاج والإخراج النهائي.',en:'Concept, AI scene generation, editing and final direction.'},
    strategy:{ar:'هوية لونية ومشاهد متحركة مولّدة بالذكاء الاصطناعي.',en:'A distinct color identity with AI-generated moving scenes.'},
    result:{ar:'فيديو إعلاني جاهز للنشر على السوشيال ميديا.',en:'A publish-ready social media commercial.'} },
  { id:'laqta', cats:['video','social'], video:'assets/laqta.mp4', poster:'assets/laqta-poster.webp',
    title:{ar:'لقطة — ريل براند أفراح',en:'Laqta — Wedding Brand Reel'},
    desc:{ar:'ريل أنيميشن لبراند «لقطة»: صور الفرح بتتجمع في ألبوم العروسة عن طريق QR.',en:'Animated reel for the Laqta brand: wedding photos gathered into the bride’s album via QR.'},
    challenge:{ar:'شرح خدمة جديدة في ثواني وبأسلوب بسيط يوصل للعروسة.',en:'Explain a new service in seconds, simply, to brides.'},
    role:{ar:'القصة، المونتاج، الكابشنز والإخراج البصري بهوية البراند البنفسجي والليموني.',en:'Story, editing, captions and visual direction in the brand’s purple/lime identity.'},
    strategy:{ar:'قصة قصيرة: عروسة، ستاند QR، الصور بتتجمع في ألبومها، ودعوة لكتابة «مهتمة».',en:'A short story: bride, QR stand, photos collect in her album, CTA to comment “interested”.'},
    result:{ar:'ريل جاهز للنشر بهوية بصرية واضحة ودعوة تفاعل مباشرة.',en:'A publish-ready reel with a clear identity and direct engagement CTA.'} },
  { id:'omyousef-reel', cats:['video','social','marketing'], video:'assets/om-yousef-tracksuit.mp4', poster:'assets/om-yousef-tracksuit-poster.webp',
    title:{ar:'مصنع أم يوسف — ريل ترنجات',en:'Om Yousef — Tracksuit Reel'},
    desc:{ar:'ريل منتج لترنجات شبابي: «ستايلك في لحظة».',en:'Product reel for youth tracksuits: “Your style in a moment”.'},
    challenge:{ar:'عرض المنتج بشكل يجذب التجار والزبائن في فيديو قصير.',en:'Show the product to traders and customers in a short video.'},
    role:{ar:'المونتاج والنشر ضمن إدارة صفحة المصنع.',en:'Editing and publishing as part of managing the factory page.'},
    strategy:{ar:'لقطات منتج سريعة مع رسالة بيع مباشرة وطلب عبر واتساب.',en:'Fast product shots with a direct sales message and WhatsApp ordering.'},
    result:{ar:'محتوى بيعي ضمن خطة نمو الصفحة اللي وصلت ٢٨ ألف متابع.',en:'Sales content within the page growth plan that reached 28K followers.'} },
  { id:'omyousef-page', cats:['marketing','social'], video:null, poster:'assets/om-yousef-tracksuit-poster.webp',
    link:'https://facebook.com/om.yousef.cloth', linkLabel:'visitPage',
    link2:'https://om-yousef-store.vercel.app', link2Label:'resStore',
    title:{ar:'مصنع أم يوسف — نمو صفحة فيسبوك',en:'Om Yousef — Facebook Page Growth'},
    desc:{ar:'من صفر إلى ٢٨٬٠٠٠ متابع في أقل من ثلاثة أسابيع.',en:'From zero to 28,000 followers in less than three weeks.'},
    challenge:{ar:'صفحة جديدة في سوق ملابس جملة مزدحم، من غير جمهور ولا تفاعل.',en:'A new page in a crowded wholesale clothing market, with no audience.'},
    role:{ar:'إدارة كاملة: محتوى، بوستات، ريلز، ردود على التعليقات ومتابعة الأداء.',en:'Full management: content, posts, reels, comment replies and performance tracking.'},
    strategy:{ar:'عروض واضحة بالأسعار، مسابقة تفاعلية، محتوى يومي ورد سريع على كل تعليق.',en:'Clear priced offers, an engagement contest, daily content and fast replies to every comment.'},
    result:{ar:'٢٨٬٠٠٠ متابع في أقل من ثلاثة أسابيع (نتيجة موثقة للمشروع).',en:'28,000 followers in less than three weeks (documented project result).'} },
  { id:'omyousef-store', cats:['web'], video:null, poster:'assets/sief.webp',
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

