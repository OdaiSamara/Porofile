import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
const rows = {
  about: ['About', 'نبذة عني'],
  skills: ['Skills', 'المهارات'],
  projects: ['Projects', 'المشاريع'],
  experience: ['Experience', 'الخبرة'],
  education: ['Education and training', 'التعليم والتدريب'],
  contact: ['Contact', 'تواصل معي'],
  workHistory: ['Work experience', 'الخبرة العملية'],
  name: ['Odai Samara', 'عدي سمارة'],
  role: [
    'Front-End Developer | React.js | Front-End Trainer',
    'مطوّر واجهات أمامية | React.js | مدرّب واجهات أمامية'
  ],
  headline: [
    'I turn business ideas into working digital products.',
    'أحوّل أفكارك وأعمالك إلى منتجات رقمية تعمل.'
  ],
  intro: [
    'I build responsive React interfaces and teach front-end development. Based in Sweida, Syria.',
    'أبني واجهات React متجاوبة وأدرّس تطوير الواجهات الأمامية. أقيم في السويداء، سوريا.'
  ],
  see: ['See my projects', 'شاهد مشاريعي'],
  downloadCV: ['Download CV', 'تحميل السيرة الذاتية'],
  aboutText: [
    'I am a front-end developer and technical trainer with a bachelor-level qualification in Information Technology from the University of Damascus. My core tools include React.js, Redux, JavaScript, HTML, CSS, Tailwind CSS, shadcn/ui, Material UI, and Bootstrap.',
    'مطوّر واجهات أمامية ومدرّب تقني، أحمل مؤهلاً بمستوى البكالوريوس في تقنية المعلومات من جامعة دمشق. أعمل بأدوات منها React.js وRedux وJavaScript وHTML وCSS وTailwind CSS وshadcn/ui وMaterial UI وBootstrap.'
  ],
  aboutText2: [
    'I developed the front end of an initiative documentation and approval system for Ain Al-Zaman Foundation in collaboration with a back-end engineer. The system supports initiative submissions, manager approvals or rejections, and invoice upload and review. I also use Postman for API testing and integration.',
    'طوّرت الواجهة الأمامية لنظام توثيق المبادرات واعتمادها في مؤسسة عين الزمان بالتعاون مع مهندس الواجهة الخلفية. يدعم النظام تقديم المبادرات واعتمادها أو رفضها من المدير، ورفع الفواتير ومراجعتها. كما أستخدم Postman لاختبار واجهات API والتكامل معها.'
  ],
  aboutText3: [
    'I deliver front-end development courses at Nomo Foundation for Development and Training, and teach ICDL to adults and Scratch to children at Ain Al-Zaman Foundation. Arabic is my native language, and I have good working proficiency in English.',
    'أقدّم دورات تطوير الواجهات الأمامية في مؤسسة نمو للتنمية والتدريب، وأدرّس ICDL للبالغين وScratch للأطفال في مؤسسة عين الزمان. العربية لغتي الأم، ولدي مستوى عملي جيد في الإنجليزية.'
  ],
  profileProjects: ['+15', '+15'],
  profileProjectsLabel: ['Projects', 'مشاريع'],
  profileExperience: ['5+ Years', 'خبرة +5 سنوات'],
  profileExperienceLabel: ['Experience', 'الخبرة'],
  all: ['All', 'الكل'],
  react: ['React and Next.js', 'React و Next.js'],
  web: ['Websites', 'مواقع ويب'],
  game: ['Games', 'ألعاب'],
  details: ['Details', 'التفاصيل'],
  live: ['Live demo', 'المعاينة الحية'],
  login: ['Live demo (login required)', 'المعاينة (تتطلب تسجيل دخول)'],
  back: ['All projects', 'كل المشاريع'],
  projectDetails: ['Project details', 'تفاصيل المشروع'],
  skillNeedsTitle: ['What do you need?', 'ماذا تحتاج؟'],
  skillNeedsSubtitle: [
    'Front-end development and training experience tailored to your project needs.',
    'خبرة في تطوير الواجهات الأمامية والتدريب بما يناسب احتياجات مشروعك.'
  ],
  needDashboard: ['Need a dashboard or management system?', 'تحتاج لوحة تحكم أو نظام إدارة؟'],
  needLanding: ['Need a landing page?', 'تحتاج صفحة هبوط؟'],
  needStorefront: ['Need an online storefront?', 'تحتاج واجهة متجر؟'],
  needTrainer: ['Need a trainer for your team?', 'تحتاج مدرّبًا لفريقك؟'],
  skillExamples: ['From my work:', 'من أعمالي:'],
  trainerOffer: [
    'Front-end development training at Nomo Foundation, plus ICDL courses for adults and Scratch lessons for children at Ain Al-Zaman Foundation.',
    'تدريب على تطوير الواجهات الأمامية في مؤسسة نمو، إضافة إلى دورات ICDL للبالغين ودروس Scratch للأطفال في مؤسسة عين الزمان.'
  ],
  notFound: ['This page doesn’t exist.', 'هذه الصفحة غير موجودة.'],
  yourName: ['Your name', 'اسمك'],
  email: ['Email', 'البريد الإلكتروني'],
  message: ['Message', 'الرسالة'],
  send: ['Send message', 'أرسل الرسالة'],
  sending: ['Sending…', 'جارٍ الإرسال…'],
  sent: ['Message sent.', 'أُرسلت الرسالة.'],
  failed: [
    'The message wasn’t sent. Email me directly instead.',
    'لم تُرسل الرسالة. راسلني مباشرة بالبريد.'
  ],
  mail: [
    'Your email app will open with the message. Send it from there.',
    'سيُفتح تطبيق البريد وفيه رسالتك. أرسلها من هناك.'
  ],
  eName: ['Enter your name.', 'اكتب اسمك.'],
  eEmail: ['Enter a valid email address.', 'اكتب بريداً إلكترونياً صحيحاً.'],
  eMsg: ['Write at least 10 characters.', 'اكتب 10 أحرف على الأقل.'],
  aboutTrainingLabel: ['Training years', 'سنوات تدريب'],
  aboutSessionsLabel: ['Training sessions', 'جلسة تدريبية'],
  aboutProjectsCountLabel: ['Completed projects', 'مشروع منفذ'],
  demoAccount: ['Demo account', 'حساب تجريبي'],
  password: ['Password', 'كلمة المرور'],
  showMore: ['Show more projects', 'عرض المزيد من المشاريع'],
  showLess: ['Show fewer', 'عرض أقل'],
  otherWork: ['Other experience', 'خبرات أخرى'],
  directContact: ['Direct Contact', 'تواصل مباشر'],
  additionalEmail: ['Additional email', 'بريد إلكتروني إضافي'],
  social: ['Social', 'التواصل الاجتماعي'],
  contactWhatsapp: ['WhatsApp', 'واتساب'],
  contactPhone: ['Phone', 'الهاتف'],
  theme: ['Switch theme', 'تبديل المظهر'],
  skip: ['Skip to content', 'انتقل إلى المحتوى']
}
const res = (i) => ({
  translation: Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, v[i]]))
})
i18n
  .use(initReactI18next)
  .init({ resources: { en: res(0), ar: res(1) }, lng: 'en', interpolation: { escapeValue: false } })
export default i18n
