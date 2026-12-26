export const email = 'odesamara99@gmail.com'
export const secondaryEmail = 'odaisamara2022@gmail.com'
export const skills = [
  [
    { en: 'Front-end', ar: 'الواجهات الأمامية' },
    ['React.js', 'Redux', 'JavaScript', 'HTML5', 'CSS3', 'jQuery', 'Next.js', 'TypeScript']
  ],
  [
    { en: 'UI and styling', ar: 'التصميم والتنسيق' },
    ['Tailwind CSS', 'shadcn/ui', 'Material UI', 'Bootstrap', 'Responsive Web Design']
  ],
  [
    { en: 'Tools and testing', ar: 'الأدوات والاختبار' },
    [
      'Vite',
      'Postman',
      'API Testing and Integration',
      'GitHub',
      'Visual Studio Code',
      'Vitest',
      'React Testing Library'
    ]
  ],
  [
    {
      en: 'AI-assisted development',
      ar: 'التطوير بمساعدة الذكاء الاصطناعي'
    },
    ['Vibe Coding', 'Kiro', 'OpenCode']
  ],
  [
    { en: 'Design and productivity', ar: 'التصميم والإنتاجية' },
    ['Adobe Photoshop', 'Adobe Illustrator', 'Microsoft Word', 'Excel', 'PowerPoint']
  ]
]
const zaman = {
  en: 'Ain Al-Zaman Foundation for Social Development',
  ar: 'مؤسسة عين الزمان للتنمية الاجتماعية'
}
const date = (en, ar) => ({ en, ar })
const x = (when, en, ar, org, tech = false) => ({ when, role: { en, ar }, org, tech })
export const jobs = [
  x(
    date('2025 – Present', '2025 – حتى الآن'),
    'Front-End Development Trainer',
    'مدرّب تطوير واجهات أمامية',
    {
      en: 'Nomo Foundation for Development and Training',
      ar: 'مؤسسة نمو للتنمية والتدريب'
    },
    true
  ),
  x(
    date('2026 – Present', '2026 – حتى الآن'),
    'ICDL and Scratch Trainer',
    'مدرّب ICDL وScratch',
    zaman,
    true
  ),
  x(
    date('2021 – Present', '2021 – حتى الآن'),
    'Freelance Web Developer and Technical Trainer',
    'مطوّر ويب ومدرّب تقني مستقل',
    { en: 'Self-Employed', ar: 'عمل حر' },
    true
  ),
  x(
    date('Oct 2026 – Present', 'أكتوبر 2026 – حتى الآن'),
    'Monitoring and Evaluation; Protection Activity Facilitator',
    'المتابعة والتقييم؛ ميسّر أنشطة الحماية',
    { en: 'ZOA', ar: 'ZOA' }
  ),
  x(
    date('Dec 2025 – Sep 2026', 'ديسمبر 2025 – سبتمبر 2026'),
    'Monitoring and Evaluation (UNICEF-supported work)',
    'المتابعة والتقييم ضمن عمل مدعوم من اليونيسف',
    { en: 'Nine-month assignment', ar: 'مهمة لمدة تسعة أشهر' }
  ),
  x(
    date('2025 – Present', '2025 – حتى الآن'),
    'Social Worker and Information Management Officer',
    'عامل اجتماعي ومسؤول إدارة معلومات',
    zaman
  ),
  x(
    date('2023 – 2026', '2023 – 2026'),
    'Social Media, Sales and Technical Support',
    'إدارة وسائل التواصل والمبيعات والدعم الفني',
    { en: 'Direct Company', ar: 'شركة Direct' }
  ),
  x(date('2023 – 2024', '2023 – 2024'), 'Remote Graphic Designer', 'مصمم جرافيك عن بُعد', {
    en: 'Gooobet Company',
    ar: 'شركة Gooobet'
  }),
  x(
    date('2022 – 2023', '2022 – 2023'),
    'Data Collector, Vulnerability Needs Review Project',
    'جامع بيانات، مشروع مراجعة احتياجات الهشاشة',
    { en: 'Syrian Arab Red Crescent with WFP', ar: 'الهلال الأحمر العربي السوري بالتعاون مع WFP' }
  ),
  x(date('2021 – 2023', '2021 – 2023'), 'Network Teacher', 'مدرّس شبكات', {
    en: 'Nawras Abdel Baqi High School',
    ar: 'ثانوية نورس عبد الباقي'
  })
]
export const education = [
  {
    en: 'Bachelor-level qualification in Information Technology, College of Applied Engineering, University of Damascus, 2021',
    ar: 'مؤهل بمستوى البكالوريوس في تقنية المعلومات، كلية الهندسة التطبيقية، جامعة دمشق، 2021'
  },
  {
    en: 'Advanced Web Development Workshop (25 sessions): CTRL A',
    ar: 'ورشة متقدمة في تطوير الويب (25 جلسة): CTRL A'
  },
  {
    en: 'React, JavaScript, jQuery, Bootstrap 4, CSS and HTML: My Dream Center',
    ar: 'React و JavaScript و jQuery و Bootstrap 4 و CSS و HTML: مركز My Dream'
  },
  { en: 'CCNA 200-125: Balqa Center', ar: 'CCNA 200-125: مركز البلقاء' },
  { en: 'ICDL: Edraak Platform', ar: 'ICDL: منصة إدراك' },
  { en: 'Digital Marketing Basics: Edraak Platform', ar: 'أساسيات التسويق الرقمي: منصة إدراك' },
  { en: 'English Language: Ousos', ar: 'اللغة الإنجليزية: Ousos' }
]
