/**
 * Personal configuration, contact links, documents, skills, education, and languages.
 * All entries strictly match Ahmed Ashraf Elmorsy's supplied details, CV, and certificate.
 */
window.PORTFOLIO_CONFIG = {
  personal: {
    name: {
      en: 'Ahmed Ashraf',
      ar: 'أحمد أشرف'
    },
    fullName: {
      en: 'Ahmed Ashraf Elmorsy',
      ar: 'أحمد أشرف المرسي'
    },
    profession: {
      en: 'UI/UX Designer',
      ar: 'مصمم واجهات وتجربة المستخدم (UI/UX)'
    },
    location: {
      en: 'Mansoura, Egypt',
      ar: 'المنصورة، مصر'
    },
    portrait: 'assets/images/ahmed-portrait.jpg',
    email: 'elmorsy401@gmail.com',
    phoneDisplay: '+20 1552920915',
    phoneHref: 'tel:+201552920915',
    whatsappUrl: 'https://wa.me/201552920915',
    summary: {
      en: 'Junior UI/UX Designer with hands-on experience designing multiple web and mobile interfaces. Skilled in user research, wireframing, prototyping, and creating high-fidelity designs using Figma. Passionate about solving user problems through the Design Thinking process and continuously improving my design skills. Currently seeking opportunities to contribute to real-world products and grow as a UI/UX Designer.',
      ar: 'مصمم واجهات وتجربة مستخدم (UI/UX) بخبرة عملية في تصميم العديد من واجهات الويب وتطبيقات الجوال. متقن لأبحاث المستخدمين، والـ Wireframing، والـ Prototyping، وتصميم الواجهات عالية الدقة باستخدام Figma. شغوف بحل مشكلات المستخدمين عبر منهجية التفكير التصميمي (Design Thinking) والتطوير المستمر لمهاراتي التصميمية.'
    }
  },

  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/ahmed-ashraf-bab88a3a1'
    },
    {
      id: 'behance',
      label: 'Behance',
      url: 'https://www.behance.net/ahmedashraf7333310/projects'
    },
    {
      id: 'dribbble',
      label: 'Dribbble',
      url: 'https://dribbble.com/elmorsy401'
    },
    {
      id: 'adobe',
      label: 'Adobe Portfolio',
      url: 'https://portfolio.adobe.com/1cd1eae3-896b-4fb2-ae00-129076fbd506/editor/work'
    }
  ],

  documents: {
    cv: {
      path: 'assets/documents/Ahmed-Ashraf-CV.pdf',
      filename: 'Ahmed-Ashraf-CV.pdf'
    },
    certificate: {
      path: 'assets/documents/Ahmed-Ashraf-Xperience-Certificate.pdf',
      filename: 'Ahmed-Ashraf-Xperience-Certificate.pdf',
      name: {
        en: 'Xperience UI UX Design With AI Tools',
        ar: 'دبلومة Xperience لتصميم واجهات وتجربة المستخدم بأدوات الذكاء الاصطناعي'
      },
      organization: {
        en: 'Xperience Academy',
        ar: 'أكاديمية Xperience'
      },
      recipient: {
        en: 'Ahmed Ashraf Elmorsy',
        ar: 'أحمد أشرف المرسي'
      },
      duration: {
        en: '80 Hours',
        ar: '80 ساعة تدريبية'
      },
      completionDate: {
        en: 'March 15, 2026',
        ar: '15 مارس 2026'
      },
      topics: {
        en: [
          'UI/UX Design Principles',
          'User Research',
          'Ideation',
          'Wireframing',
          'Prototyping',
          'Usability Testing',
          'AI-Assisted Design Workflows'
        ],
        ar: [
          'مبادئ تصميم UI/UX',
          'أبحاث المستخدمين (User Research)',
          'توليد الأفكار (Ideation)',
          'التخطيط الهيكلي (Wireframing)',
          'النماذج التفاعلية (Prototyping)',
          'اختبار قابلية الاستخدام (Usability Testing)',
          'سير عمل التصميم المدعوم بالذكاء الاصطناعي'
        ]
      }
    }
  },

  skills: [
    {
      id: 'design-tools',
      title: { en: 'Design Tools', ar: 'أدوات التصميم' },
      items: ['Figma', 'FigJam']
    },
    {
      id: 'ux',
      title: { en: 'UX', ar: 'تجربة المستخدم (UX)' },
      items: [
        'User Research',
        'Competitive Analysis',
        'User Personas',
        'Empathy Mapping',
        'User Flows',
        'Information Architecture',
        'Wireframing',
        'Prototyping',
        'Usability Testing'
      ]
    },
    {
      id: 'ui',
      title: { en: 'UI', ar: 'واجهات المستخدم (UI)' },
      items: ['Responsive Web', 'Mobile App', 'Design Systems']
    },
    {
      id: 'ai-tools',
      title: { en: 'AI Tools', ar: 'أدوات الذكاء الاصطناعي' },
      items: ['ChatGPT', 'Gemini', 'Stitch', 'Figma Make']
    }
  ],

  education: {
    degree: {
      en: "Bachelor's Degree in Commerce, Financial Accounting Department",
      ar: 'بكالوريوس التجارة، قسم المحاسبة المالية'
    },
    institution: {
      en: 'Mansoura University – Faculty of Commerce',
      ar: 'جامعة المنصورة – كلية التجارة'
    },
    period: '2018–2022',
    location: {
      en: 'Mansoura, Egypt',
      ar: 'المنصورة، مصر'
    }
  },

  languages: [
    {
      name: { en: 'Arabic', ar: 'العربية' },
      level: { en: 'Native', ar: 'اللغة الأم' }
    },
    {
      name: { en: 'English', ar: 'الإنجليزية' },
      level: { en: 'Good', ar: 'جيد' }
    }
  ]
};
