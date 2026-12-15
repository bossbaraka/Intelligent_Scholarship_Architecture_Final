// ─────────────────────────────────────────────────────────────────────────────
// MASAR — Sample content (Arabic-first). All records are fictional sample data
// used for design purposes; they are replaced by live data at runtime.
// ─────────────────────────────────────────────────────────────────────────────

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  country: string;
  countryCode: string;
  university: string;
  levels: string[];
  funding: string;
  fundingType: 'full' | 'partial' | 'tuition';
  deadline: string; // ISO date (sample year 2027)
  daysLeft: number;
  status: 'verified' | 'pending' | 'expired';
  featured?: boolean;
  match?: number;
  field: string;
  language: string;
  coverage: string[];
  updated: string;
}

export const S = {
  student: {
    name: 'سارة خليل إبراهيم',
    firstName: 'سارة',
    initials: 'سا',
    email: 'sara.ibrahim@example.ps',
    university: 'جامعة النجاح الوطنية',
    degree: 'بكالوريوس علم الحاسوب',
    gradYear: '2026',
    gpa: '3.62',
    gpaScale: '4.00',
    hours: '132',
    city: 'نابلس',
  },
};

export const COUNTRIES: { name: string; code: string }[] = [
  { name: 'تركيا', code: 'TR' }, { name: 'ألمانيا', code: 'DE' }, { name: 'هولندا', code: 'NL' },
  { name: 'فنلندا', code: 'FI' }, { name: 'المملكة المتحدة', code: 'GB' }, { name: 'كندا', code: 'CA' },
  { name: 'الولايات المتحدة', code: 'US' }, { name: 'السعودية', code: 'SA' }, { name: 'قطر', code: 'QA' },
  { name: 'الإمارات', code: 'AE' }, { name: 'ماليزيا', code: 'MY' }, { name: 'المجر', code: 'HU' },
  { name: 'السويد', code: 'SE' }, { name: 'الأردن', code: 'JO' }, { name: 'إيطاليا', code: 'IT' },
  { name: 'إسبانيا', code: 'ES' }, { name: 'أستراليا', code: 'AU' }, { name: 'النرويج', code: 'NO' },
];

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'tr-burslari', title: 'منحة الحكومة التركية — Türkiye Bursları', provider: 'رئاسة الأتراك في الخارج والمجتمعات ذات الصلة',
    country: 'تركيا', countryCode: 'TR', university: 'جامعة إسطنبول', levels: ['ماجستير', 'دكتوراه'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-01-20', daysLeft: 36, status: 'verified', featured: true, match: 94, field: 'الذكاء الاصطناعي وعلوم البيانات', language: 'التركية أو الإنجليزية',
    coverage: ['الرسوم الدراسية كاملة', 'بدل شهري', 'تأمين صحي', 'تذكرة سفر', 'دورة لغة تركية'], updated: 'قبل 3 أيام',
  },
  {
    id: 'daad-ai', title: 'منحة DAAD للدراسات العليا في الذكاء الاصطناعي', provider: 'الهيئة الألمانية للتبادل الأكاديمي (DAAD)',
    country: 'ألمانيا', countryCode: 'DE', university: 'جامعة برلين التقنية', levels: ['ماجستير'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-02-15', daysLeft: 62, status: 'verified', featured: true, match: 89, field: 'الذكاء الاصطناعي', language: 'الإنجليزية أو الألمانية',
    coverage: ['الرسوم الدراسية', 'بدل شهري 934 يورو', 'تأمين صحي', 'بدل سفر'], updated: 'قبل يومين',
  },
  {
    id: 'nl-orange', title: 'منحة أورانج نوليدج — Orange Knowledge', provider: 'منظمة التعاون الدولي الهولندية (Nuffic)',
    country: 'هولندا', countryCode: 'NL', university: 'جامعة دلفت للتكنولوجيا', levels: ['ماجستير'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-03-01', daysLeft: 76, status: 'verified', featured: true, match: 86, field: 'علم البيانات', language: 'الإنجليزية (IELTS 6.5)',
    coverage: ['الرسوم الدراسية', 'بدل معيشة', 'تأمين', 'دعم السفر'], updated: 'قبل 5 أيام',
  },
  {
    id: 'fi-edufi', title: 'منحة جامعة هلسنكي للطلاب الدوليين', provider: 'جامعة هلسنكي',
    country: 'فنلندا', countryCode: 'FI', university: 'جامعة هلسنكي', levels: ['ماجستير'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-01-04', daysLeft: 20, status: 'verified', match: 82, field: 'علوم الحاسوب', language: 'الإنجليزية (IELTS 6.5)',
    coverage: ['الرسوم الدراسية كاملة', 'منحة معيشة 5,000 يورو'], updated: 'قبل أسبوع',
  },
  {
    id: 'uk-chevening', title: 'برنامج تشيفننغ للمنح الدراسية — Chevening', provider: 'وزارة الخارجية البريطانية',
    country: 'المملكة المتحدة', countryCode: 'GB', university: 'جامعة مانشستر', levels: ['ماجستير'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-11-05', daysLeft: 325, status: 'verified', match: 79, field: 'السياسات العامة وتقنية المعلومات', language: 'الإنجليزية (IELTS 6.5)',
    coverage: ['الرسوم الدراسية', 'بدل شهري', 'تذاكر سفر', 'تأمين'], updated: 'قبل 6 أيام',
  },
  {
    id: 'ca-vanier', title: 'منحة فانييه الكندية للدراسات العليا — Vanier', provider: 'المجلس الكندي للعلوم',
    country: 'كندا', countryCode: 'CA', university: 'جامعة تورنتو', levels: ['دكتوراه'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-02-01', daysLeft: 48, status: 'verified', match: 74, field: 'الذكاء الاصطناعي', language: 'الإنجليزية أو الفرنسية',
    coverage: ['50,000 دولار كندي سنويًا لمدة 3 سنوات'], updated: 'قبل 9 أيام',
  },
  {
    id: 'hu-stipendium', title: 'منحة الحكومة المجرية — Stipendium Hungaricum', provider: 'وزارة الخارجية والتجارة المجرية',
    country: 'المجر', countryCode: 'HU', university: 'جامعة بودابست للتكنولوجيا والاقتصاد', levels: ['بكالوريوس', 'ماجستير', 'دكتوراه'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-01-15', daysLeft: 31, status: 'verified', match: 71, field: 'هندسة البرمجيات', language: 'الإنجليزية أو المجرية',
    coverage: ['الرسوم الدراسية', 'بدل شهري', 'سكن', 'تأمين صحي'], updated: 'قبل 4 أيام',
  },
  {
    id: 'qa-hbku', title: 'منحة جامعة حمد بن خليفة للدراسات العليا', provider: 'جامعة حمد بن خليفة',
    country: 'قطر', countryCode: 'QA', university: 'جامعة حمد بن خليفة', levels: ['ماجستير', 'دكتوراه'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-02-28', daysLeft: 75, status: 'verified', match: 68, field: 'الأمن السيبراني', language: 'الإنجليزية',
    coverage: ['الرسوم الدراسية', 'سكن طلابي', 'بدل شهري', 'تأمين'], updated: 'قبل 11 يومًا',
  },
  {
    id: 'sa-kau', title: 'برنامج خادم الحرمين الشريفين للابتعاث الخارجي', provider: 'وزارة التعليم السعودية',
    country: 'السعودية', countryCode: 'SA', university: 'جامعة الملك عبد العزيز', levels: ['بكالوريوس', 'ماجستير'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-04-10', daysLeft: 116, status: 'pending', match: 64, field: 'الهندسة الكهربائية', language: 'الإنجليزية',
    coverage: ['الرسوم الدراسية', 'بدل شهري', 'تذاكر سفر'], updated: 'قبل 12 ساعة',
  },
  {
    id: 'ae-khalifa', title: 'منحة جامعة خليفة للعلوم والتكنولوجيا', provider: 'جامعة خليفة',
    country: 'الإمارات', countryCode: 'AE', university: 'جامعة خليفة', levels: ['ماجستير', 'دكتوراه'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-03-15', daysLeft: 90, status: 'verified', match: 62, field: 'هندسة الحاسوب', language: 'الإنجليزية', coverage: ['الرسوم الدراسية', 'بدل شهري', 'تأمين'], updated: 'قبل أسبوعين',
  },
  {
    id: 'my-um', title: 'منحة جامعة مالايا للطلاب الدوليين', provider: 'جامعة مالايا',
    country: 'ماليزيا', countryCode: 'MY', university: 'جامعة مالايا', levels: ['ماجستير'], funding: 'جزئية', fundingType: 'partial',
    deadline: '2027-03-30', daysLeft: 105, status: 'verified', match: 59, field: 'إدارة الأعمال', language: 'الإنجليزية', coverage: ['50% من الرسوم الدراسية'], updated: 'قبل 3 أسابيع',
  },
  {
    id: 'us-fulbright', title: 'برنامج فولبرايت للطلاب الدوليين — Fulbright', provider: 'وزارة الخارجية الأمريكية',
    country: 'الولايات المتحدة', countryCode: 'US', university: 'جامعة ميشيغان', levels: ['ماجستير'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2027-05-20', daysLeft: 156, status: 'verified', match: 57, field: 'علوم الحاسوب', language: 'الإنجليزية (TOEFL 90)', coverage: ['الرسوم الدراسية', 'بدل معيشة', 'تأمين', 'تذكرة سفر'], updated: 'قبل شهر',
  },
  {
    id: 'expired-1', title: 'منحة جامعة بيرشينغ الأوروبية للابتكار', provider: 'مؤسسة إيراسموس موندوس',
    country: 'إسبانيا', countryCode: 'ES', university: 'جامعة برشلونة', levels: ['ماجستير'], funding: 'ممولة كليًا', fundingType: 'full',
    deadline: '2026-11-30', daysLeft: -15, status: 'expired', field: 'الابتكار الرقمي', language: 'الإنجليزية', coverage: ['الرسوم الدراسية', 'بدل معيشة'], updated: 'قبل شهرين',
  },
  {
    id: 'no-nhh', title: 'منحة الحكومة النرويجية للطلاب الدوليين', provider: 'المركز النرويجي للتعاون الدولي في التعليم',
    country: 'النرويج', countryCode: 'NO', university: 'جامعة أوسلو', levels: ['ماجستير'], funding: 'جزئية', fundingType: 'partial',
    deadline: '2027-02-10', daysLeft: 57, status: 'pending', field: 'العلوم البيئية', language: 'الإنجليزية', coverage: ['الرسوم الدراسية', 'بدل سفر'], updated: 'قبل يوم',
  },
];

export const VERIFIED = SCHOLARSHIPS.filter((s) => s.status === 'verified');
export const FEATURED = SCHOLARSHIPS.filter((s) => s.featured);

export const DEGREE_LEVELS = ['بكالوريوس', 'ماجستير', 'دكتوراه', 'دبلوم'];

export const STUDY_FIELDS = [
  'علم الحاسوب', 'الذكاء الاصطناعي', 'علم البيانات', 'الهندسة الكهربائية', 'الهندسة المدنية',
  'إدارة الأعمال', 'الاقتصاد', 'الطب', 'الصيدلة', 'التمريض', 'القانون', 'العلاقات الدولية',
  'العلوم البيئية', 'التصميم', 'الصحافة والإعلام',
];

export const LANGUAGES = [
  { name: 'الإنجليزية', levels: ['A2', 'B1', 'B2', 'C1', 'C2'], test: 'IELTS 7.0' },
  { name: 'التركية', levels: ['A1', 'A2', 'B1', 'B2', 'C1'], test: '' },
  { name: 'الألمانية', levels: ['A1', 'A2', 'B1', 'B2', 'C1'], test: '' },
  { name: 'الفرنسية', levels: ['A1', 'A2', 'B1', 'B2', 'C1'], test: '' },
];

export const SKILLS = ['Python', 'تحليل البيانات', 'SQL', 'تعلّم الآلة', 'إدارة المشاريع', 'التواصل الأكاديمي', 'Figma', 'الكتابة التقنية'];

export const DOCUMENTS = [
  { name: 'شهادة البكالوريوس أو إثبات التخرج', required: true },
  { name: 'كشف علامات الجامعة (Transcript)', required: true },
  { name: 'شهادة إتقان اللغة الإنجليزية (IELTS/TOEFL)', required: true },
  { name: 'خطاب دافع (Motivation Letter)', required: true },
  { name: 'خطابا توصية أكاديمية (2)', required: true },
  { name: 'صورة جواز السفر', required: true },
  { name: 'السيرة الذاتية (CV)', required: false },
];

export const FAQS = [
  { q: 'هل جميع المنح المعروضة موثّقة؟', a: 'كل منحة تمرّ بمراجعة يدوية للتحقق من الجهة المانحة والرابط الرسمي وشروط التقديم قبل نشرها. تحمل المنحة الموثّقة شارة «موثّقة» مع تاريخ آخر تحقق ومصدر الإعلان الرسمي.' },
  { q: 'ما الفرق بين المنحة الممولة كليًا والجزئية؟', a: 'المنحة الممولة كليًا تغطي الرسوم الدراسية ومصاريف المعيشة الأساسية، بينما تغطي المنحة الجزئية جزءًا من الرسوم أو بدلًا محدودًا. يوضّح قسم «التغطية المالية» في صفحة كل منحة ما يشمله التمويل بدقة.' },
  { q: 'كيف تُحسب نسبة التوافق مع ملفي؟', a: 'تُقارن نسبة التوافق بين ملفك الأكاديمي (التخصص، المعدل، الساعات، اللغة) وتفضيلاتك (الدولة، المستوى، التمويل) مع شروط كل منحة. النسبة مؤشر إرشادي لترتيب الفرص ولا تعني قبولًا مضمونًا؛ القرار النهائي دائمًا للجهة المانحة.' },
  { q: 'هل يتطلب إنشاء الملف الأكاديمي رسومًا؟', a: 'لا. إنشاء الملف الأكاديمي واستكشاف المنح وحفظها مجاني بالكامل. التقديم على المنح يتم عبر الموقع الرسمي للجهة المانحة.' },
  { q: 'ماذا يحدث إذا تغيّرت شروط المنحة؟', a: 'نراجع كل منحة دوريًا. عند أي تعديل على المواعيد أو الشروط تُحدَّث الصفحة ويُسجَّل التغيير في سجل التحقق، ويصل إشعار للطلاب الذين حفظوا المنحة.' },
];

export const HOW_IT_WORKS = [
  { step: '01', title: 'أنشئ ملفك الأكاديمي', desc: 'أضف تخصصك ومعدلك وساعاتك المعتمدة ومستوى لغتك وتفضيلاتك الدراسية في خطوات موجّهة.' },
  { step: '02', title: 'احصل على توصيات مخصصة', desc: 'نطابق ملفك مع المنح الموثّقة ونوضح نسبة التوافق وأسباب الترشيح والمتطلبات الناقصة.' },
  { step: '03', title: 'احفظ وتابع المواعيد', desc: 'احفظ الفرص المناسبة وتابع مواعيد التقديم وحالة كل منحة من لوحة واحدة.' },
  { step: '04', title: 'قدّم عبر المصدر الرسمي', desc: 'نوجّهك إلى الموقع الرسمي للجهة المانحة مع قائمة المستندات والمتطلبات جاهزة.' },
];

export const RECOMMEND = [
  {
    id: 'tr-burslari', match: 94,
    breakdown: [
      { label: 'التوافق الأكاديمي', value: 96, note: 'تخصص ومعدل مطابقان للشروط' },
      { label: 'توافق اللغة', value: 90, note: 'IELTS 7.0 يتجاوز الحد المطلوب 6.5' },
      { label: 'تفضيل الدولة', value: 100, note: 'تركيا ضمن دولك المفضلة' },
      { label: 'توافق التمويل', value: 92, note: 'منحة ممولة كليًا' },
    ],
    missing: [],
    reasons: ['تخصصك في علم الحاسوب ضمن المجالات المقبولة', 'معدلك 3.62 أعلى من الحد الأدنى 3.00', 'المستوى المطلوب (ماجستير) ضمن تفضيلاتك', 'الموعد النهائي يمنحك 36 يومًا لإكمال الطلب'],
  },
  {
    id: 'daad-ai', match: 89,
    breakdown: [
      { label: 'التوافق الأكاديمي', value: 92, note: 'تخصص مطابق ومعدل أعلى من الحد' },
      { label: 'توافق اللغة', value: 85, note: 'IELTS 7.0 مقبول' },
      { label: 'تفضيل الدولة', value: 100, note: 'ألمانيا ضمن دولك المفضلة' },
      { label: 'توافق التمويل', value: 80, note: 'ممولة كليًا مع بدل شهري' },
    ],
    missing: ['خطابا توصية أكاديمية', 'إثبات خبرة بحثية (اختياري)'],
    reasons: ['المنحة مخصصة للذكاء الاصطناعي وتخصصك قريب منها', 'معدلك ضمن أعلى 10% من المتقدمين المعتادين', 'تشترط خبرة عملية بسيطة يمكن استكمالها بمشروعك الجامعي'],
  },
  {
    id: 'nl-orange', match: 86,
    breakdown: [
      { label: 'التوافق الأكاديمي', value: 88, note: 'تخصص ذو صلة' },
      { label: 'توافق اللغة', value: 80, note: 'IELTS 6.5 هو الحد الأدنى' },
      { label: 'تفضيل الدولة', value: 100, note: 'هولندا ضمن دولك المفضلة' },
      { label: 'توافق التمويل', value: 78, note: 'ممولة كليًا' },
    ],
    missing: ['إثبات خبرة مهنية لا تقل عن سنة (غير مطلوب للمتخرجين الجدد)'],
    reasons: ['المنحة تستهدف مجالات البيانات والذكاء الاصطناعي', 'تتطلب خطاب دافع يوضح أثر الدراسة على فلسطين'],
  },
  {
    id: 'fi-edufi', match: 82,
    breakdown: [
      { label: 'التوافق الأكاديمي', value: 84, note: 'معدل وساعات معتمدة كافية' },
      { label: 'توافق اللغة', value: 78, note: 'IELTS 6.5 مقبول في معظم التخصصات' },
      { label: 'تفضيل الدولة', value: 100, note: 'فنلندا ضمن دولك المفضلة' },
      { label: 'توافق التمويل', value: 68, note: 'التمويل يعتمد على القبول الجامعي' },
    ],
    missing: ['خطاب دافع أكاديمي', 'خطة دراسية مختصرة'],
    reasons: ['جامعة هلسنكي تقدم برنامج ماجستير في علوم الحاسوب', 'الموعد النهائي قريب (20 يومًا) — تحتاج ترتيب مستنداتك الآن'],
  },
];

export const NOTIFICATIONS = [
  { id: '1', title: 'منحة DAAD للذكاء الاصطناعي متوافقة مع ملفك بنسبة 89%', time: 'قبل 25 دقيقة', type: 'match', unread: true },
  { id: '2', title: 'بقي 20 يومًا على إغلاق باب التقديم لمنحة جامعة هلسنكي', time: 'قبل 3 ساعات', type: 'deadline', unread: true },
  { id: '3', title: 'تم التحقق من شروط منحة الحكومة التركية وتحديث تاريخ آخر تقديم', time: 'أمس', type: 'update', unread: false },
  { id: '4', title: 'أضف خطاب التوصية الثاني لإكمال ملفك بنسبة 100%', time: 'قبل يومين', type: 'profile', unread: false },
  { id: '5', title: 'منحة جامعة مالايا أضافت تخصص إدارة الأعمال إلى قائمة التخصصات', time: 'قبل 3 أيام', type: 'update', unread: false },
];

export const ADMIN_ROWS = [
  { id: 'MAS-1042', title: 'منحة الحكومة التركية — Türkiye Bursları', provider: 'رئاسة الأتراك في الخارج', country: 'تركيا', level: 'ماجستير، دكتوراه', funding: 'ممولة كليًا', deadline: '20 يناير 2027', status: 'verified', updated: 'اليوم، 10:24', editor: 'ليلى حمدان' },
  { id: 'MAS-1041', title: 'منحة DAAD للدراسات العليا في الذكاء الاصطناعي', provider: 'الهيئة الألمانية للتبادل الأكاديمي', country: 'ألمانيا', level: 'ماجستير', funding: 'ممولة كليًا', deadline: '15 فبراير 2027', status: 'verified', updated: 'أمس، 16:02', editor: 'ليلى حمدان' },
  { id: 'MAS-1040', title: 'برنامج خادم الحرمين الشريفين للابتعاث الخارجي', provider: 'وزارة التعليم السعودية', country: 'السعودية', level: 'بكالوريوس، ماجستير', funding: 'ممولة كليًا', deadline: '10 أبريل 2027', status: 'pending', updated: 'أمس، 09:41', editor: 'أحمد السالمي' },
  { id: 'MAS-1039', title: 'منحة أورانج نوليدج — Orange Knowledge', provider: 'Nuffic', country: 'هولندا', level: 'ماجستير', funding: 'ممولة كليًا', deadline: '1 مارس 2027', status: 'verified', updated: 'قبل يومين', editor: 'ليلى حمدان' },
  { id: 'MAS-1038', title: 'منحة الحكومة النرويجية للطلاب الدوليين', provider: 'SIU', country: 'النرويج', level: 'ماجستير', funding: 'جزئية', deadline: '10 فبراير 2027', status: 'pending', updated: 'قبل يومين', editor: 'منار علي' },
  { id: 'MAS-1037', title: 'منحة جامعة مالايا للطلاب الدوليين', provider: 'جامعة مالايا', country: 'ماليزيا', level: 'ماجستير', funding: 'جزئية', deadline: '30 مارس 2027', status: 'verified', updated: 'قبل 3 أيام', editor: 'أحمد السالمي' },
  { id: 'MAS-1036', title: 'منحة فانييه الكندية للدراسات العليا', provider: 'المجلس الكندي للعلوم', country: 'كندا', level: 'دكتوراه', funding: 'ممولة كليًا', deadline: '1 فبراير 2027', status: 'verified', updated: 'قبل 4 أيام', editor: 'ليلى حمدان' },
  { id: 'MAS-1035', title: 'منحة جامعة بيرشينغ الأوروبية للابتكار', provider: 'Erasmus Mundus', country: 'إسبانيا', level: 'ماجستير', funding: 'ممولة كليًا', deadline: '30 نوفمبر 2026', status: 'expired', updated: 'قبل 8 أيام', editor: 'منار علي' },
  { id: 'MAS-1034', title: 'منحة جامعة حمد بن خليفة للدراسات العليا', provider: 'جامعة حمد بن خليفة', country: 'قطر', level: 'ماجستير، دكتوراه', funding: 'ممولة كليًا', deadline: '28 فبراير 2027', status: 'verified', updated: 'قبل 9 أيام', editor: 'أحمد السالمي' },
  { id: 'MAS-1033', title: 'برنامج تشيفننغ للمنح الدراسية', provider: 'وزارة الخارجية البريطانية', country: 'المملكة المتحدة', level: 'ماجستير', funding: 'ممولة كليًا', deadline: '5 نوفمبر 2027', status: 'verified', updated: 'قبل 10 أيام', editor: 'ليلى حمدان' },
];

export const SOURCES = [
  { name: 'Türkiye Bursları — البوابة الرسمية', url: 'turkiyeburslari.gov.tr', type: 'جهة مانحة', scholarships: 1, status: 'verified', lastCheck: 'اليوم' },
  { name: 'DAAD — قاعدة بيانات المنح', url: 'daad.de', type: 'جهة مانحة', scholarships: 3, status: 'verified', lastCheck: 'أمس' },
  { name: 'Nuffic / Study in NL', url: 'studyinnl.org', type: 'جهة مانحة', scholarships: 2, status: 'verified', lastCheck: 'قبل يومين' },
  { name: 'Study in Finland', url: 'studyinfinland.fi', type: 'بوابة تعليمية', scholarships: 2, status: 'verified', lastCheck: 'قبل 3 أيام' },
  { name: 'جامعة مالايا — المنح الدولية', url: 'um.edu.my', type: 'مؤسسة أكاديمية', scholarships: 1, status: 'pending', lastCheck: 'قبل 5 أيام' },
  { name: 'وزارة التعليم السعودية', url: 'moe.gov.sa', type: 'جهة حكومية', scholarships: 1, status: 'review', lastCheck: 'قبل 6 أيام' },
];

export const ACTIVITY = [
  { actor: 'ليلى حمدان', action: 'تحققت من منحة الحكومة التركية ونشرتها', target: 'MAS-1042', time: 'اليوم، 10:24', type: 'verify' },
  { actor: 'أحمد السالمي', action: 'أرسل منحة جامعة حمد بن خليفة للمراجعة', target: 'MAS-1040', time: 'أمس، 09:41', type: 'submit' },
  { actor: 'النظام', action: 'انتهت صلاحية منحة جامعة بيرشينغ الأوروبية', target: 'MAS-1035', time: 'أمس، 00:05', type: 'expire' },
  { actor: 'منار علي', action: 'حدّثت موعد التقديم لمنحة الحكومة النرويجية', target: 'MAS-1038', time: 'قبل يومين، 14:30', type: 'edit' },
  { actor: 'ليلى حمدان', action: 'أضافت مصدرًا جديدًا: بوابة Study in Finland', target: 'SRC-018', time: 'قبل 3 أيام', type: 'source' },
  { actor: 'النظام', action: 'أرسل إشعار موعد نهائي إلى 214 طالبًا حفظوا منحة هلسنكي', target: 'NOTIF-2291', time: 'قبل 3 أيام', type: 'notify' },
];

export const STUDENTS_ADMIN = [
  { name: 'سارة خليل إبراهيم', email: 'sara.ibrahim@example.ps', country: 'فلسطين', university: 'جامعة النجاح الوطنية', completeness: 85, saved: 6, status: 'نشط', joined: 'أكتوبر 2026' },
  { name: 'محمد أمين دراغمة', email: 'm.daraghmeh@example.ps', country: 'فلسطين', university: 'جامعة بيرزيت', completeness: 100, saved: 11, status: 'نشط', joined: 'سبتمبر 2026' },
  { name: 'لينا ناصر قاسم', email: 'lina.qasem@example.ps', country: 'فلسطين', university: 'الجامعة الإسلامية بغزة', completeness: 60, saved: 2, status: 'نشط', joined: 'نوفمبر 2026' },
  { name: 'يوسف سمير عودة', email: 'yousef.awda@example.ps', country: 'فلسطين', university: 'جامعة الخليل', completeness: 45, saved: 0, status: 'غير مكتمل', joined: 'ديسمبر 2026' },
  { name: 'هبة الله زياد شقور', email: 'heba.shaqour@example.ps', country: 'فلسطين', university: 'جامعة القدس', completeness: 92, saved: 8, status: 'نشط', joined: 'أغسطس 2026' },
  { name: 'كريم وليد جرار', email: 'karim.jarrar@example.ps', country: 'فلسطين', university: 'الجامعة العربية الأمريكية', completeness: 78, saved: 4, status: 'نشط', joined: 'أكتوبر 2026' },
];
