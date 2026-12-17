import type { Award, Certification } from '@/types/award';

/** Honours & achievements (from the CV). Sorted by `order` desc in the UI. */
export const awards: Award[] = [
  {
    id: 'nama-best-trainee-2026',
    order: 6,
    title: {
      en: 'Best Performance Trainee — Nama Water Services',
      ar: 'ضمن أفضل المتدرّبين أداءً — نماء لخدمات المياه',
    },
    date: 'Nov 2026',
    tag: {
      en: 'Nama HSE Empowerment Programme',
      ar: 'برنامج نماء لتمكين الصحة والسلامة والبيئة',
    },
    description: {
      en: 'Named one of 6 Best Performance Trainees by the HS Manager and the General Manager of the Business Assurance and Excellence Directorate, for AI and web work that sped up the HSE team.',
      ar: 'اختارني مدير الصحة والسلامة والمدير العام لوحدة ضمان وتميّز الأعمال ضمن أفضل ستة متدرّبين أداءً، تقديرًا لما قدّمته من حلول بالذكاء الاصطناعي وتطبيقات ويب سرّعت عمل فريق الصحة والسلامة والبيئة.',
    },
  },
  {
    id: 'amict-2026',
    order: 5,
    title: {
      en: 'Research paper presented at AMICT 2026',
      ar: 'ورقة بحثية قُدّمت في مؤتمر AMICT 2026',
    },
    org: {
      en: '3rd International Conference on Advances in Machine Intelligence and Cybersecurity Technologies · Labuan, Malaysia',
      ar: 'المؤتمر الدولي الثالث للتقدّم في ذكاء الآلة وتقنيات الأمن السيبراني · لابوان، ماليزيا',
    },
    date: 'Nov 2026',
    tag: { en: 'Author', ar: 'مؤلّف' },
    href: '/projects/studynest',
    description: {
      en: '"StudyNest: An AI-Powered Academic Collaboration and Study Partner Matching Platform." Author. Presented the paper online at the conference on 13 November 2026.',
      ar: '«StudyNest: منصة مدعومة بالذكاء الاصطناعي للتعاون الأكاديمي ومطابقة شركاء الدراسة». مؤلّف. قدّمت الورقة عن بُعد في المؤتمر يوم 13 نوفمبر 2026.',
    },
  },
  {
    id: 'liysf-2026',
    order: 4,
    title: {
      en: 'London International Youth Science Forum — National Finalist, Top 30',
      ar: 'منتدى لندن الدولي للعلوم للشباب — متأهل وطني، أفضل 30',
    },
    date: 'Jun 2026',
    tag: { en: 'National finalist', ar: 'متأهل وطني' },
    description: {
      en: 'Presented StudyNest at the national finals (Military Technological College, Muscat) — selected among the top 30 of 738 STEM projects nationwide.',
      ar: 'قدّم StudyNest في النهائيات الوطنية (الكلية التقنية العسكرية، مسقط) — اختير ضمن أفضل 30 من بين 738 مشروعًا في العلوم والتقنية على مستوى البلاد.',
    },
  },
  {
    id: 'entrepreneurship-2025',
    order: 3,
    title: {
      en: '2nd Place — Promising Student Projects Camp',
      ar: 'المركز الثاني — مخيم مشاريع الطلاب الواعدة',
    },
    org: {
      en: 'SME Development Authority (Riyada) · Oman Promising Startups Programme',
      ar: 'هيئة تنمية المشاريع الصغيرة والمتوسطة (ريادة) · برنامج الشركات الناشئة الواعدة العُماني',
    },
    date: '2025',
    tag: { en: 'EnerGrid', ar: 'EnerGrid' },
    href: '/projects/energrid',
    description: {
      en: 'Pitched EnerGrid, a concept designed to track real-time power consumption per device to cut waste and lower household bills, placing 2nd of 20+ teams and earning a cash prize and recognition from Riyada’s Chairperson.',
      ar: 'قدّم EnerGrid، وهي فكرة صُمّمت لتتبّع استهلاك كل جهاز لحظيًا لتقليل الهدر وخفض فواتير المنزل، محقّقًا المركز الثاني بين أكثر من 20 فريقًا، ونال جائزة نقدية وتكريمًا من رئيس هيئة ريادة.',
    },
  },
  {
    id: 'hackathon-2024',
    order: 2,
    title: {
      en: 'Omantel × Hafeet Rail Hackathon',
      ar: 'هاكاثون عُمانتل × قطار حفيت',
    },
    date: '2024',
    description: {
      en: 'Co-designed and prototyped a concept for an IoT smart waste-sorting bin: a near-infrared (NIR/MIR) scanner identifies each item and a sorting arm routes recyclables (PET, HDPE, LDPE, PP) into five compartments, while per-compartment fill sensors report to the cloud over NB-IoT on Omantel’s network. A 4-day team build under pressure.',
      ar: 'شاركتُ في تصميم وبناء نموذج أولي لفكرة حاوية نفايات ذكية تعمل بإنترنت الأشياء: ماسح بالأشعة تحت الحمراء (NIR/MIR) يحدّد كل عنصر وذراع فرز توجّه القابل للتدوير (PET، HDPE، LDPE، PP) إلى خمسة أقسام، مع حسّاسات امتلاء لكل قسم ترسل البيانات إلى السحابة عبر NB-IoT على شبكة عُمانتل. عملٌ جماعي مكثّف على مدى أربعة أيام.',
    },
  },
  {
    id: 'injaz-2024',
    order: 1,
    title: {
      en: 'Injaz Oman Entrepreneurship Programme',
      ar: 'برنامج إنجاز عُمان لريادة الأعمال',
    },
    date: '2023 – 2024',
    description: {
      en: 'Reached the national pre-finals with student startup “Techno Water”; exhibited at Al Arefan City, Muscat before industry leaders and investors.',
      ar: 'بلغ التصفيات شبه النهائية الوطنية بمشروع الطلاب الناشئ «تكنو ووتر»؛ وعُرض في مدينة العرفان، مسقط أمام قادة الصناعة والمستثمرين.',
    },
  },
];

/** Certifications (from the CV). The section renders only if this is non-empty. */
export const certifications: Certification[] = [
  {
    id: 'ic3-gs5',
    title: 'IC3 Digital Literacy — Global Standard 5 (GS5)',
    issuer: 'Certiport',
    year: 2023,
    detail: {
      en: 'Internationally recognised certification: computing fundamentals, key applications (Word, Excel, PowerPoint), and online collaboration & safety.',
      ar: 'شهادة معترف بها دوليًا: أساسيات الحوسبة، والتطبيقات الرئيسية (Word، Excel، PowerPoint)، والتعاون والأمان عبر الإنترنت.',
    },
  },
];
