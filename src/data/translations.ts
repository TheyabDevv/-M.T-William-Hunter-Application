export type Language = 'en' | 'ar';

export type StrengthIconKey =
  | 'shield'
  | 'siren'
  | 'message'
  | 'award'
  | 'users'
  | 'scale'
  | 'eye'
  | 'check';

export interface StrengthItem {
  num: string;
  title: string;
  description: string;
  icon: StrengthIconKey;
}

export interface TranslationContent {
  nav: {
    brand: string;
    brandSub: string;
    fileLabel: string;
    classifiedLabel: string;
    myStrengths: string;
    personnel: string;
    english: string;
    arabic: string;
  };
  hero: {
    kicker: string;
    firstName: string;
    lastName: string;
    orgTitle: string;
    roleSubtitle: string;
    ageLabel: string;
    ageValue: string;
    nationLabel: string;
    nationValue: string;
    tribeLabel: string;
    tribeValue: string;
    description: string;
    openCvButton: string;
    characterPrompt: string;
    characterHoverTitle: string;
    characterHoverSubtitle: string;
    compactName: string;
    compactRole: string;
  };
  cv: {
    headerTitle: string;
    headerSubtitle: string;
    headerDepartment: string;
    close: string;
    sections: {
      personalDetails: string;
      professionalProfile: string;
      professionalExperience: string;
      coreStrengths: string;
      applicationStatement: string;
      applicantDeclaration: string;
    };
    personal: {
      fullNameLabel: string;
      fullNameValue: string;
      ageLabel: string;
      ageValue: string;
      nationLabel: string;
      nationValue: string;
      tribeLabel: string;
      tribeValue: string;
      orgLabel: string;
      orgValue: string;
      positionLabel: string;
      positionValue: string;
    };
    profileParagraphs: string[];
    experience: {
      statusLabel: string;
      statusValue: string;
      description: string;
    };
    strengths: StrengthItem[];
    statement: {
      paragraphs: string[];
      applicantLabel: string;
      applicantValue: string;
      applyingForLabel: string;
      applyingForValue: string;
    };
    declaration: {
      text: string;
      signatureName: string;
      signatureLabel: string;
      sealLabel: string;
    };
  };
  strengthsModal: {
    title: string;
    subtitle: string;
    close: string;
  };
  personnelModal: {
    title: string;
    subtitle: string;
    close: string;
    fields: {
      label: string;
      value: string;
      key: 'name' | 'organization' | 'department' | 'application' | 'status';
    }[];
    notice: string;
  };
  footer: {
    organization: string;
    department: string;
    portal: string;
  };
  entryGate: {
    organization: string;
    department: string;
    applicantName: string;
    classification: string;
    clickToView: string;
    english: string;
    arabic: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      brand: 'STATE OF TALON',
      brandSub: 'POLICE DEPARTMENT',
      fileLabel: 'PERSONNEL RECRUITMENT FILE',
      classifiedLabel: 'CLASSIFIED APPLICATION',
      myStrengths: 'MY STRENGTHS',
      personnel: 'PERSONNEL',
      english: 'ENGLISH',
      arabic: 'العربية',
    },
    hero: {
      kicker: 'POLICE APPLICANT',
      firstName: 'WILLIAM',
      lastName: 'HUNTER',
      orgTitle: 'STATE OF TALON',
      roleSubtitle: 'POLICE OFFICER APPLICATION',
      ageLabel: 'AGE',
      ageValue: '24 YEARS',
      nationLabel: 'NATION',
      nationValue: 'UNITED EMIRATES',
      tribeLabel: 'TRIBE',
      tribeValue: 'ALMUHAIRI (ALM)',
      description:
        'Applying for a position within the State of Talon Police Department, committed to public service, professionalism, discipline and the responsibility of protecting the community.',
      openCvButton: 'OPEN CURRICULUM VITAE',
      characterPrompt: 'CLICK TO VIEW OFFICER APPLICATION',
      characterHoverTitle: 'CURRICULUM VITAE',
      characterHoverSubtitle: 'STATE OF TALON',
      compactName: 'WILLIAM HUNTER',
      compactRole: 'STATE OF TALON · POLICE OFFICER APPLICANT',
    },
    cv: {
      headerTitle: 'CURRICULUM VITAE',
      headerSubtitle: 'POLICE OFFICER RECRUITMENT APPLICATION',
      headerDepartment: 'STATE OF TALON POLICE DEPARTMENT',
      close: 'CLOSE',
      sections: {
        personalDetails: '01 — PERSONAL DETAILS',
        professionalProfile: '02 — PROFESSIONAL PROFILE',
        professionalExperience: '03 — PROFESSIONAL EXPERIENCE',
        coreStrengths: '04 — CORE STRENGTHS',
        applicationStatement: '05 — APPLICATION STATEMENT',
        applicantDeclaration: '06 — APPLICANT DECLARATION',
      },
      personal: {
        fullNameLabel: 'FULL NAME',
        fullNameValue: 'William Hunter',
        ageLabel: 'AGE',
        ageValue: '24 Years',
        nationLabel: 'NATION',
        nationValue: 'United Emirates',
        tribeLabel: 'TRIBE (AL SABILAH)',
        tribeValue: 'Almuhairi (ALM)',
        orgLabel: 'ORGANIZATION',
        orgValue: 'State of Talon Police Department',
        positionLabel: 'POSITION APPLIED FOR',
        positionValue: 'Police Officer',
      },
      profileParagraphs: [
        'A disciplined and dedicated applicant seeking an opportunity to serve within the State of Talon Police Department.',
        'Committed to maintaining public safety, respecting the law, protecting the community and upholding professional standards.',
        'Dedicated to teamwork, responsibility, integrity, communication and maintaining a professional attitude in challenging situations.',
      ],
      experience: {
        statusLabel: 'APPLICANT STATUS',
        statusValue: 'Police Department Applicant',
        description:
          'Currently applying for a position within the State of Talon Police Department. Previous law-enforcement service has not been provided.',
      },
      strengths: [
        {
          num: '01',
          title: 'LAW ENFORCEMENT',
          description:
            'Understanding the responsibilities and professional standards associated with police service.',
          icon: 'shield',
        },
        {
          num: '02',
          title: 'PUBLIC SAFETY',
          description:
            'Commitment to protecting the public and maintaining a safe community.',
          icon: 'siren',
        },
        {
          num: '03',
          title: 'COMMUNICATION',
          description:
            'Maintaining clear and professional communication with colleagues and civilians.',
          icon: 'message',
        },
        {
          num: '04',
          title: 'DISCIPLINE',
          description:
            'Following department procedures, maintaining professionalism and respecting authority.',
          icon: 'award',
        },
        {
          num: '05',
          title: 'TEAMWORK',
          description:
            'Working effectively with fellow officers to achieve shared objectives.',
          icon: 'users',
        },
        {
          num: '06',
          title: 'DECISION-MAKING',
          description:
            'Using sound judgment and maintaining composure in challenging situations.',
          icon: 'scale',
        },
        {
          num: '07',
          title: 'OBSERVATION',
          description:
            'Paying attention to details and maintaining awareness of surroundings.',
          icon: 'eye',
        },
        {
          num: '08',
          title: 'INTEGRITY',
          description:
            'Demonstrating honesty, accountability and respect for professional responsibilities.',
          icon: 'check',
        },
      ],
      statement: {
        paragraphs: [
          'I am seeking the opportunity to join the State of Talon Police Department as a Police Officer.',
          'I am committed to demonstrating discipline, integrity, professionalism and dedication to public service.',
          'I understand the importance of teamwork, responsibility, communication and respecting the law.',
          'I aim to contribute positively to the department and the community it serves.',
        ],
        applicantLabel: 'APPLICANT',
        applicantValue: 'WILLIAM HUNTER',
        applyingForLabel: 'APPLYING FOR',
        applyingForValue: 'STATE OF TALON POLICE OFFICER',
      },
      declaration: {
        text: 'I confirm that the information presented in this recruitment application reflects the personal details and information provided by the applicant.',
        signatureName: 'William Hunter',
        signatureLabel: 'APPLICANT SIGNATURE',
        sealLabel: 'STATE OF TALON SEAL',
      },
    },
    strengthsModal: {
      title: 'MY STRENGTHS',
      subtitle: 'CORE COMPETENCIES & POLICE STANDARDS',
      close: 'CLOSE',
    },
    personnelModal: {
      title: 'PERSONNEL',
      subtitle: 'APPLICANT RECORD SUMMARY',
      close: 'CLOSE',
      fields: [
        { key: 'name', label: 'NAME', value: 'William Hunter' },
        {
          key: 'organization',
          label: 'ORGANIZATION',
          value: 'State of Talon Police Department',
        },
        { key: 'department', label: 'DEPARTMENT', value: 'Police Department' },
        { key: 'application', label: 'APPLICATION', value: 'Police Officer' },
        { key: 'status', label: 'STATUS', value: 'Recruitment Applicant' },
      ],
      notice:
        'This file represents an active recruitment application under review. It does not constitute official appointment or employment.',
    },
    footer: {
      organization: 'STATE OF TALON',
      department: 'POLICE DEPARTMENT',
      portal: 'PERSONNEL RECRUITMENT PORTAL',
    },
    entryGate: {
      organization: 'STATE OF TALON',
      department: 'POLICE DEPARTMENT',
      applicantName: 'WILLIAM HUNTER',
      classification: 'PERSONNEL RECRUITMENT FILE — CLASSIFIED APPLICATION',
      clickToView: 'CLICK TO VIEW',
      english: 'ENGLISH',
      arabic: 'العربية',
    },
  },
  ar: {
    nav: {
      brand: 'ولاية تالون',
      brandSub: 'شرطة ولاية تالون',
      fileLabel: 'ملف التوظيف',
      classifiedLabel: 'طلب التحاق رسمي — سري',
      myStrengths: 'نقاط قوتي',
      personnel: 'الأفراد',
      english: 'ENGLISH',
      arabic: 'العربية',
    },
    hero: {
      kicker: 'مقدم طلب الالتحاق بالشرطة',
      firstName: 'ويليام',
      lastName: 'هنتر',
      orgTitle: 'ولاية تالون',
      roleSubtitle: 'طلب الالتحاق بالشرطة',
      ageLabel: 'العمر',
      ageValue: '24 عاماً',
      nationLabel: 'الدولة',
      nationValue: 'الإمارات العربية المتحدة',
      tribeLabel: 'القبيلة',
      tribeValue: 'المهيري (ALM)',
      description:
        'أتقدم بطلب للالتحاق بصفوف شرطة ولاية تالون بصفة ضابط شرطة، ملتزماً بخدمة المجتمع، والاحترافية، والانضباط، وتحمّل مسؤولية حفظ الأمن وسلامة المواطنين.',
      openCvButton: 'عرض السيرة الذاتية',
      characterPrompt: 'اضغط لعرض طلب الالتحاق بالشرطة',
      characterHoverTitle: 'السيرة الذاتية',
      characterHoverSubtitle: 'شرطة ولاية تالون',
      compactName: 'ويليام هنتر',
      compactRole: 'ولاية تالون · مقدم طلب ضابط شرطة',
    },
    cv: {
      headerTitle: 'السيرة الذاتية',
      headerSubtitle: 'طلب الالتحاق بالشرطة',
      headerDepartment: 'شرطة ولاية تالون',
      close: 'إغلاق',
      sections: {
        personalDetails: '01 — البيانات الشخصية',
        professionalProfile: '02 — الملف المهني',
        professionalExperience: '03 — الخبرات المهنية',
        coreStrengths: '04 — نقاط القوة الأساسية',
        applicationStatement: '05 — بيان التقديم',
        applicantDeclaration: '06 — إقرار مقدم الطلب',
      },
      personal: {
        fullNameLabel: 'الاسم الكامل',
        fullNameValue: 'ويليام هنتر',
        ageLabel: 'العمر',
        ageValue: '24 عاماً',
        nationLabel: 'الدولة',
        nationValue: 'الإمارات العربية المتحدة',
        tribeLabel: 'القبيلة',
        tribeValue: 'المهيري (ALM)',
        orgLabel: 'الجهة',
        orgValue: 'شرطة ولاية تالون',
        positionLabel: 'الوظيفة المطلوبة',
        positionValue: 'ضابط شرطة',
      },
      profileParagraphs: [
        'متقدم منضبط ومخلص يسعى للحصول على فرصة للخدمة ضمن صفوف شرطة ولاية تالون.',
        'ملتزم بالحفاظ على السلامة العامة، واحترام القانون، وحماية المجتمع، والالتزام بأعلى المعايير المهنية.',
        'مكرّس للعمل الجماعي، وتحمّل المسؤولية، والنزاهة، والتواصل الفعّال، والحفاظ على السلوك المهني في المواقف الصعبة.',
      ],
      experience: {
        statusLabel: 'حالة المتقدم',
        statusValue: 'متقدم لشرطة ولاية تالون',
        description:
          'يتقدم حالياً لشغل منصب ضابط شرطة ضمن شرطة ولاية تالون. لم يتم تقديم سجل خدمة أمنية سابقة.',
      },
      strengths: [
        {
          num: '01',
          title: 'إنفاذ القانون',
          description:
            'فهم المسؤوليات والمعايير المهنية المرتبطة بالخدمة الشرطية وتطبيق القانون.',
          icon: 'shield',
        },
        {
          num: '02',
          title: 'السلامة العامة',
          description:
            'الالتزام بحماية الجمهور والحفاظ على أمن وسلامة المجتمع.',
          icon: 'siren',
        },
        {
          num: '03',
          title: 'التواصل الفعّال',
          description:
            'الحفاظ على تواصل واضح ومهني مع الزملاء والمدنيين على حد سواء.',
          icon: 'message',
        },
        {
          num: '04',
          title: 'الانضباط',
          description:
            'اتباع إجراءات الإدارة، والحفاظ على الاحترافية، واحترام التسلسل القيادي.',
          icon: 'award',
        },
        {
          num: '05',
          title: 'العمل الجماعي',
          description:
            'العمل بفاعلية وتعاون مع الضباط الزملاء لتحقيق الأهداف المشتركة.',
          icon: 'users',
        },
        {
          num: '06',
          title: 'اتخاذ القرار',
          description:
            'استخدام التقدير السليم والحفاظ على رباطة الجأش في المواقف الصعبة.',
          icon: 'scale',
        },
        {
          num: '07',
          title: 'قوة الملاحظة',
          description:
            'الاهتمام بالتفاصيل الدقيقة والحفاظ على الوعي الكامل بالمحيط.',
          icon: 'eye',
        },
        {
          num: '08',
          title: 'النزاهة',
          description:
            'إظهار الصدق والمساءلة واحترام المسؤوليات المهنية والأخلاقية.',
          icon: 'check',
        },
      ],
      statement: {
        paragraphs: [
          'أسعى للحصول على فرصة الانضمام إلى شرطة ولاية تالون بصفة ضابط شرطة.',
          'ألتزم بإظهار الانضباط والنزاهة والاحترافية والتفاني في خدمة المجتمع.',
          'أدرك تماماً أهمية العمل الجماعي والمسؤولية والتواصل البنّاء واحترام سيادة القانون.',
          'أهدف إلى الإسهام بشكل إيجابي في تعزيز أداء الإدارة وخدمة المجتمع الذي ترعاه.',
        ],
        applicantLabel: 'مقدم الطلب',
        applicantValue: 'ويليام هنتر',
        applyingForLabel: 'الوظيفة المطلوبة',
        applyingForValue: 'ضابط شرطة — شرطة ولاية تالون',
      },
      declaration: {
        text: 'أقرّ بأن المعلومات الواردة في طلب الالتحاق هذا تعكس البيانات والتفاصيل الشخصية المقدمة من مقدم الطلب.',
        signatureName: 'ويليام هنتر',
        signatureLabel: 'توقيع مقدم الطلب',
        sealLabel: 'ختم شرطة ولاية تالون',
      },
    },
    strengthsModal: {
      title: 'نقاط قوتي',
      subtitle: 'الكفاءات الأساسية ومعايير العمل الشرطي',
      close: 'إغلاق',
    },
    personnelModal: {
      title: 'الأفراد',
      subtitle: 'ملخص سجل مقدم الطلب',
      close: 'إغلاق',
      fields: [
        { key: 'name', label: 'الاسم', value: 'ويليام هنتر' },
        {
          key: 'organization',
          label: 'الجهة',
          value: 'شرطة ولاية تالون',
        },
        { key: 'department', label: 'الإدارة', value: 'إدارة الشرطة' },
        { key: 'application', label: 'طلب التقديم', value: 'ضابط شرطة' },
        { key: 'status', label: 'الحالة', value: 'متقدم للتجنيد' },
      ],
      notice:
        'يمثل هذا الملف طلب توظيف نشط قيد المراجعة، ولا يُعد تعييناً رسمياً أو توظيفاً معتمداً.',
    },
    footer: {
      organization: 'ولاية تالون',
      department: 'شرطة ولاية تالون',
      portal: 'بوابة توظيف الأفراد',
    },
    entryGate: {
      organization: 'ولاية تالون',
      department: 'شرطة ولاية تالون',
      applicantName: 'ويليام هنتر',
      classification: 'ملف التوظيف — طلب التحاق رسمي سري',
      clickToView: 'اضغط للعرض',
      english: 'ENGLISH',
      arabic: 'العربية',
    },
  },
};
