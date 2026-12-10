// The case study of LDS-AIG-202 in one place: Nabaha Technologies (fictional) and every lab's
// starting data and reference answers. build_files.mjs writes the participants' files and the
// reference files from this module; labs/solutions/check.mjs reads only the written files.
//
// Real instruments are cited by clause and official address. Verbatim text appears only where
// reuse is allowed (EUR-Lex, NIST, the City of New York's local law); every other extract is a
// description in our own words with a locator. Each clause below was read in the official text on
// the date in READ_ON.

export const READ_ON = '2026-11-18';

export const CLASSES = {
  A: 'نظام ملزم',
  B: 'لائحة تنفيذية',
  C: 'إطار استرشادي',
  D: 'مدونة سلوك طوعية',
  E: 'معيار'
};

export const SRC = {
  pdpl: { ar: 'نظام حماية البيانات الشخصية', url: 'https://sdaia.gov.sa/ar/SDAIA/about/Documents/PersonalDataProtectionLawAr.pdf' },
  pdplEn: { ar: 'Personal Data Protection Law (English)', url: 'https://sdaia.gov.sa/en/SDAIA/about/Documents/PersonalDataProtectionLaw.pdf' },
  ir: { ar: 'اللائحة التنفيذية لنظام حماية البيانات الشخصية', url: 'https://sdaia.gov.sa/ar/SDAIA/about/Documents/ImplementingRegulationPersonalDataProtectionLawAr.pdf' },
  nrmf: { ar: 'الإطار الوطني لإدارة مخاطر الذكاء الاصطناعي (SDAIA-P145)', url: 'https://sdaia.gov.sa/ar/MediaCenter/KnowledgeCenter/ResearchLibrary/ExecutiveSummaryAr.pdf' },
  nrmfEn: { ar: 'National AI Risk Management Framework, executive summary (SDAIA-P145EN)', url: 'https://sdaia.gov.sa/en/MediaCenter/KnowledgeCenter/ResearchLibrary/ExecutiveSummaryEn.pdf' },
  ethics: { ar: 'مبادئ أخلاقيات الذكاء الاصطناعي (SDAIA-P114E)', url: 'https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf' },
  deepfakes: { ar: 'مبادئ التزييف العميق (SDAIA-P119)', url: 'https://sdaia.gov.sa/en/SDAIA/about/Files/File0001.pdf' },
  aiact: { ar: 'قانون الذكاء الاصطناعي الأوروبي، اللائحة (EU) 2024/1689', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
  omnibus: { ar: 'اللائحة (EU) 2026/1744 المعدِّلة (Digital Omnibus on AI)', url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj' },
  hs: { ar: 'قرار المفوضية التنفيذي (EU) 2026/2274 بنشر مرجع EN 18286:2026', url: 'https://eur-lex.europa.eu/eli/dec_impl/2026/2274/oj' },
  gpai: { ar: 'مدونة الممارسات لنماذج الذكاء الاصطناعي العامة الغرض (المفوضية الأوروبية)', url: 'https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai' },
  nyc: { ar: 'قانون مدينة نيويورك المحلي 144 لسنة 2021 (أدوات قرارات التوظيف الآلية)', url: 'https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page' },
  nist: { ar: 'إطار NIST لإدارة مخاطر الذكاء الاصطناعي (NIST AI 100-1)', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf' },
  nistX: { ar: 'جدول مقابلة NIST بين إطاره ومعيار ISO/IEC 42001', url: 'https://airc.nist.gov/docs/NIST_AI_RMF_to_ISO_IEC_42001_Crosswalk.pdf' },
  iso42001: { ar: 'ISO/IEC 42001:2023 أنظمة إدارة الذكاء الاصطناعي', url: 'https://www.iso.org/standard/81230.html' },
  cnAnthro: { ar: 'الإجراءات المؤقتة لإدارة خدمات التفاعل الشبيهة بالإنسان بالذكاء الاصطناعي (الصين)', url: 'https://www.jswx.gov.cn/zhengce/fagui/202604/t20260410_1322320.shtml' },
  eo14365: { ar: 'الأمر التنفيذي الأمريكي 14365', url: 'https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/' }
};

// ------------------------------------------------------------------------------------ lab 1.1
// kind: 'quote' = verbatim text (reuse allowed), 'desc' = our description with a locator.
export const EXTRACTS = [
  { id: 'E01', src: 'pdpl', where: 'المادة 36، الفقرة 1', kind: 'desc',
    text: 'كل من يخالف أحكام النظام أو لوائحه يُعاقب بالإنذار أو بغرامة لا تزيد على خمسة ملايين ريال، ويجوز مضاعفتها عند تكرار المخالفة. تنظر المخالفات لجنة يشكلها رئيس الجهة المختصة، ويجوز التظلم من قرارها أمام المحكمة المختصة.',
    key: 'A', feature: 'نص صادر بمرسوم ملكي ينص على جزاء مالي تفرضه لجنة', requires: 'الامتثال لكل أحكام النظام في معالجة بيانات المقيمين في المملكة' },
  { id: 'E02', src: 'aiact', where: 'Article 50(1)', kind: 'quote', lang: 'en',
    text: 'Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use.',
    key: 'A', feature: 'لائحة من البرلمان الأوروبي والمجلس واجبة التطبيق مباشرة، بصيغة «shall»، وجزاؤها في المادة 99(4)(g)', requires: 'تصميم «حوار» بحيث يعرف المستخدم أنه يحادث نظام ذكاء اصطناعي' },
  { id: 'E03', src: 'nyc', where: 'Administrative Code § 20-871(a)', kind: 'quote', lang: 'en',
    text: 'In the city, it shall be unlawful for an employer or an employment agency to use an automated employment decision tool to screen a candidate or employee for an employment decision unless: 1. Such tool has been the subject of a bias audit conducted no more than one year prior to the use of such tool; and 2. A summary of the results of the most recent bias audit of such tool as well as the distribution date of the tool to which such audit applies has been made publicly available on the website of the employer or employment agency prior to the use of such tool.',
    key: 'A', feature: 'قانون أصدره مجلس المدينة، بصيغة «it shall be unlawful»، وله غرامات مدنية في § 20-872', requires: 'لا يُلزم نَباهة مباشرة: يُلزم صاحب العمل أو وكالة التوظيف، فتزوّده نَباهة بما يلزم لتدقيق التحيز' },
  { id: 'E04', src: 'ir', where: 'المادة 11، الفقرة 2(ج)', kind: 'desc',
    text: 'يجب أن تكون موافقة صاحب البيانات صريحة في حالات منها أن تُتخذ القرارات بناءً على معالجة آلية للبيانات الشخصية وحدها.',
    key: 'B', feature: 'لائحة يصدرها رئيس الجهة المختصة تنفيذًا للنظام (المادة 42 من النظام)، وتسري عليها جزاءات النظام', requires: 'على العميل بصفته جهة تحكم: موافقة صريحة إن كان القرار آليًا بالكامل، أو إبقاء قرار بشري حقيقي' },
  { id: 'E05', src: 'cnAnthro', where: 'المادتان 1 و18', kind: 'desc',
    text: 'إجراءات أصدرتها إدارة الفضاء الإلكتروني الصينية مع أربع جهات حكومية «استنادًا إلى» قوانين الأمن السيبراني وأمن البيانات وحماية المعلومات الشخصية. توجب المادة 18 على مقدم خدمة التفاعل الشبيه بالإنسان أن يضع وسم المحتوى المولَّد، وأن ينبه المستخدم إلى أنه يتفاعل مع ذكاء اصطناعي لا مع إنسان. وتحيل المادة 30 المخالفات إلى العقوبات في القوانين واللوائح الإدارية.',
    key: 'B', feature: 'قواعد إدارية تصدرها الحكومة تنفيذًا لقوانين أعلى منها، وتحيل الجزاء إلى تلك القوانين', requires: 'لا شيء اليوم: نَباهة لا تقدم خدمة في الصين' },
  { id: 'E06', src: 'nrmfEn', where: 'الملخص التنفيذي، الصفحة 5', kind: 'desc',
    text: 'تصدر سدايا هذا الإطار لإدارة مخاطر الذكاء الاصطناعي في الجهات الحكومية والخاصة، وتصفه بأنه إطار استرشادي، يقدم منهجية عملية لتحديد المخاطر وتقييمها ومعالجتها ومتابعتها.',
    key: 'C', feature: 'تصفه الجهة المصدرة نفسها بأنه استرشادي، ولا ينص على جزاء', requires: 'لا يُلزم، لكنه المرجع الوطني الذي يُسأل عنه: تبنّيه يثبت إدارة المخاطر بمنهجية معترف بها' },
  { id: 'E07', src: 'deepfakes', where: 'البند 6.3.3', kind: 'desc',
    text: 'ينبغي لصانعي المحتوى أن يضعوا علامات مائية ظاهرة ومقاومة للعبث على كل محتوى مزيف تزييفًا عميقًا، ويجوز إسقاطها في السياقات الإبداعية التي يُفصح فيها عن الطابع الاصطناعي في شارة العمل.',
    key: 'C', feature: 'مبادئ إرشادية بصيغة «ينبغي»، بلا جزاء ولا آلية إنفاذ', requires: 'ممارسة موصى بها إن أنتجت نَباهة محتوى يحاكي أشخاصًا حقيقيين' },
  { id: 'E08', src: 'nist', where: 'GOVERN 1.1, p. 21; Section 1, p. 2', kind: 'quote', lang: 'en',
    text: 'GOVERN 1.1: Legal and regulatory requirements involving AI are understood, managed, and documented. [...] The Framework is intended to be voluntary, rights-preserving, non-sector-specific, and use-case agnostic [...]',
    key: 'C', feature: 'إرشاد من جهة حكومية فنية لا تملك سلطة إلزام، يصف نفسه بأنه للاستخدام الطوعي؛ لا توقيع فيه ولا التزام بالانضمام', requires: 'لا يُلزم؛ يفيد في بناء الضوابط ومقابلتها' },
  { id: 'E09', src: 'gpai', where: 'صفحة المدونة في موقع المفوضية', kind: 'desc',
    text: 'مدونة أعدها خبراء مستقلون في عملية متعددة الأطراف، يختار مزودو النماذج العامة الغرض التوقيع عليها أو عدمه. والالتزام بها لمن وقّع وسيلة يثبت بها امتثاله لواجبات المادتين 53 و55 من القانون الأوروبي.',
    key: 'D', feature: 'انضمام اختياري بالتوقيع، ويصير الالتزام ذاتيًا على الموقِّع', requires: 'لا شيء: نَباهة لا تقدم نموذجًا عام الغرض' },
  { id: 'E10', src: 'ethics', where: 'قسم «التسجيل الاختياري»، الصفحة 31', kind: 'desc',
    text: 'تهدف وثيقة المبادئ إلى تحفيز الجهات على التسجيل الاختياري، وتتابع الهيئة مستوى التزام الجهات المسجلة وتدعمها في تقييم الامتثال وتقديم تقارير اختيارية، ويجوز أن تمنح شارات تحفيزية تعكس مستوى الالتزام.',
    key: 'D', feature: 'تسجيل اختياري تتبعه متابعة لمن سجّل وشارات تحفيزية', requires: 'خيار لنَباهة: إن سجّلت صارت المتابعة عليها' },
  { id: 'E11', src: 'iso42001', where: 'صفحة المعيار في موقع ISO', kind: 'desc',
    text: 'معيار دولي يحدد متطلبات إنشاء نظام لإدارة الذكاء الاصطناعي وتنفيذه وصيانته وتحسينه المستمر في الجهات التي تقدم منتجات أو خدمات قائمة على الذكاء الاصطناعي أو تستخدمها.',
    key: 'E', feature: 'وثيقة توافقية من هيئة معايير دولية، تُطبَّق طوعًا ويمكن الحصول على شهادة بالمطابقة لها', requires: 'لا يُلزم إلا بعقد أو نص يحيل إليه؛ لكنه لغة مشتركة مع العملاء والمدققين' },
  { id: 'E12', src: 'hs', where: 'Article 1 and the Annex', kind: 'quote', lang: 'en',
    text: 'The reference of the harmonised standard for high-risk AI systems drafted in support of Regulation (EU) 2024/1689, listed in the Annex to this Decision, is hereby published in the Official Journal of the European Union. [Annex] EN 18286:2026 Artificial intelligence - Quality management system for EU AI Act regulatory purposes',
    key: 'E', feature: 'معيار أوروبي منسق: تطبيقه طوعي، ونشر مرجعه في الجريدة الرسمية يمنح افتراض المطابقة (المادة 40(1))', requires: 'طريق مختصر لإثبات نظام إدارة الجودة إن صار «انتقاء» عالي المخاطر في الاتحاد' }
];

// ------------------------------------------------------------------------------------ lab 1.2
// The reference register for Intiqa. force: 'ملزم' or 'استرشادي'. bound: the role the clause binds, in
// the instrument's words. who: who carries it in Nabaha's chain.
export const REGISTER = [
  { id: 'R01', src: 'nrmf', clause: 'مرحلة تحديد السياق والنطاق (ص 17)', force: 'استرشادي', bound: 'الجهة الحكومية أو الخاصة التي تطور النظام أو تستخدمه', who: 'نَباهة', duty: 'تحديد الغرض والاستخدام والأطراف المتأثرة بالنظام قبل تحديد مخاطره', when: 'قبل التطوير وعند كل تغيير جوهري', evidence: 'مذكرة النطاق والسياق لأداة «انتقاء»', note: 'استرشادي: لا جزاء' },
  { id: 'R02', src: 'nrmf', clause: 'مرحلة تقييم المخاطر (ص 22 إلى 25)', force: 'استرشادي', bound: 'الجهة', who: 'نَباهة', duty: 'تقدير الاحتمالية والأثر لكل خطر بأربعة مستويات، وحساب المستوى بحاصل ضربهما من 1 إلى 16', when: 'قبل الإطلاق ودوريًا', evidence: 'سجل المخاطر بأعمدة الاحتمالية والأثر والمستوى', note: 'استرشادي' },
  { id: 'R03', src: 'nrmf', clause: 'مرحلة معالجة المخاطر (ص 26 و27)', force: 'استرشادي', bound: 'الجهة', who: 'نَباهة', duty: 'اختيار التجنب أو التخفيف أو النقل أو القبول لكل خطر، وتوثيق القرار ومبرراته ومسؤوليه في سجل المخاطر، ثم إعادة تقييم الخطر المتبقي', when: 'قبل الإطلاق', evidence: 'قرار المعالجة الموقع لكل خطر، وتقييم الخطر المتبقي', note: 'استرشادي' },
  { id: 'R04', src: 'nrmf', clause: 'مرحلة المتابعة والمراجعة (ص 28)', force: 'استرشادي', bound: 'الجهة', who: 'نَباهة', duty: 'متابعة فاعلية الضوابط ومؤشرات الانحراف والتدهور أثناء التشغيل', when: 'طوال التشغيل', evidence: 'خطة المتابعة وتقارير المراجعة الدورية', note: 'استرشادي' },
  { id: 'R05', src: 'pdpl', clause: 'المادة 13', force: 'ملزم', bound: 'جهة التحكم', who: 'العميل (صاحب العمل)', duty: 'إبلاغ المتقدم عند جمع بياناته بالأساس النظامي والغرض والجهات التي ستُفصح لها البيانات وحقوقه', when: 'عند الجمع', evidence: 'نص إشعار المتقدمين في بوابة التوظيف لدى العميل، ونموذج تقدمه نَباهة', note: 'نَباهة جهة معالجة هنا؛ تقدم النموذج ولا تُلزَم بالإبلاغ' },
  { id: 'R06', src: 'ir', clause: 'المادة 4، الفقرة 5(ج)', force: 'ملزم', bound: 'جهة التحكم التي تتخذ قرارات آلية', who: 'العميل (صاحب العمل)', duty: 'بيان ما إذا كانت القرارات ستُتخذ بناءً على معالجة آلية وحدها', when: 'عند الجمع', evidence: 'فقرة القرار الآلي في إشعار المتقدمين', note: '' },
  { id: 'R07', src: 'ir', clause: 'المادة 11، الفقرة 2(ج)', force: 'ملزم', bound: 'جهة التحكم', who: 'العميل (صاحب العمل)', duty: 'الحصول على موافقة صريحة إن كان القرار مبنيًا على معالجة آلية وحدها', when: 'قبل المعالجة', evidence: 'سجل الموافقات، أو إثبات أن موظفًا يراجع كل قرار رفض', note: 'لا يُطلب إن بقي قرار بشري حقيقي' },
  { id: 'R08', src: 'pdpl', clause: 'المادة 22، مع المادة 25 الفقرة 1(ج) من اللائحة', force: 'ملزم', bound: 'جهة التحكم', who: 'العميل، وتزوده نَباهة بالمعلومات', duty: 'إعداد تقييم أثر مكتوب لأن المعالجة تتخذ قرارات آلية وتستخدم تقنية حديثة', when: 'قبل المعالجة', evidence: 'تقييم الأثر الموقع، وورقة المعلومات الفنية من نَباهة', note: '' },
  { id: 'R09', src: 'pdpl', clause: 'المادة 10، مع المادة 18 من اللائحة', force: 'ملزم', bound: 'جهة التحكم', who: 'غير واضح: نَباهة إن حددت هي غرض التدريب', duty: 'عدم معالجة بيانات المتقدمين لغرض غير الذي جُمعت له، ومنه إعادة تدريب نموذج الترتيب على بيانات العملاء مجتمعة', when: 'قبل إعادة التدريب', evidence: 'رأي مكتوب في صفة نَباهة، أو إثبات أن بيانات التدريب مجهولة الهوية', note: 'غير واضح: يتوقف على أن البيانات مجهولة الهوية فعلًا' },
  { id: 'R10', src: 'pdpl', clause: 'المادة 36، الفقرة 1', force: 'ملزم', bound: 'كل من يخالف النظام أو اللوائح', who: 'نَباهة والعميل', duty: 'جزاء المخالفة: إنذار أو غرامة لا تزيد على خمسة ملايين ريال، تضاعف عند التكرار', when: 'عند المخالفة', evidence: 'لا دليل؛ هذا صف الإنفاذ', note: 'صف إنفاذ' },
  { id: 'R11', src: 'aiact', clause: 'Article 6(2) and Annex III, point 4(a)', force: 'ملزم', bound: 'provider', who: 'نَباهة', duty: 'تصنيف «انتقاء» نظامًا عالي المخاطر لأنه يرشح الطلبات ويقيّم المرشحين', when: 'تسري واجبات الفئة من 2 ديسمبر 2027 (المادة 113(c)(i) بعد تعديل 2026/1744)', evidence: 'مذكرة التصنيف', note: 'التاريخ عُدّل في 2026' },
  { id: 'R12', src: 'aiact', clause: 'Article 16(c) and Article 17', force: 'ملزم', bound: 'provider', who: 'نَباهة', duty: 'نظام لإدارة الجودة', when: 'من 2 ديسمبر 2027', evidence: 'دليل نظام إدارة الجودة وسجلات تطبيقه', note: '' },
  { id: 'R13', src: 'aiact', clause: 'Article 16(f), (g) and (h)', force: 'ملزم', bound: 'provider', who: 'نَباهة', duty: 'إجراء تقييم المطابقة، وإعداد إعلان المطابقة الأوروبي، ووضع علامة CE', when: 'قبل الطرح في السوق، من 2 ديسمبر 2027', evidence: 'ملف تقييم المطابقة والإعلان الموقع', note: '' },
  { id: 'R14', src: 'aiact', clause: 'Article 16(i) and Article 49(1)', force: 'ملزم', bound: 'provider', who: 'نَباهة', duty: 'تسجيل النظام في قاعدة البيانات الأوروبية', when: 'قبل الطرح في السوق، من 2 ديسمبر 2027', evidence: 'إيصال التسجيل', note: '' },
  { id: 'R15', src: 'aiact', clause: 'Article 22(1)', force: 'ملزم', bound: 'provider established in a third country', who: 'نَباهة', duty: 'تعيين ممثل مفوَّض مقيم في الاتحاد بتفويض مكتوب', when: 'قبل إتاحة النظام في سوق الاتحاد', evidence: 'التفويض المكتوب', note: '' },
  { id: 'R16', src: 'aiact', clause: 'Article 26(6), (7) and (11)', force: 'ملزم', bound: 'deployer', who: 'العميل الهولندي (صاحب العمل)', duty: 'حفظ السجلات الآلية ستة أشهر على الأقل، وإبلاغ ممثلي العاملين قبل الاستخدام، وإبلاغ الأشخاص بأنهم يخضعون للنظام', when: 'من 2 ديسمبر 2027', evidence: 'لدى العميل؛ وتعليمات الاستخدام من نَباهة تمكّنه', note: 'لا يُلزم نَباهة' },
  { id: 'R17', src: 'aiact', clause: 'Article 4 (as replaced by Regulation 2026/1744)', force: 'ملزم', bound: 'providers and deployers', who: 'نَباهة والعميل', duty: 'اتخاذ تدابير لدعم الإلمام بالذكاء الاصطناعي لدى الموظفين ومن يشغّل النظام نيابةً عنهم', when: 'على نَباهة منذ 2 فبراير 2025 لأنها مزوّد في الاتحاد بمنتجيها الآخرين؛ وعلى العميل من بدء الاستخدام في 2028-02', evidence: 'خطة التدريب وسجلات الحضور', note: 'صيغته عُدّلت في 2026' },
  { id: 'R18', src: 'aiact', clause: 'Article 99(4)(a) and (e)', force: 'ملزم', bound: 'operators', who: 'نَباهة والعميل', duty: 'غرامة تصل إلى 15 مليون يورو أو 3% من الإيرادات العالمية السنوية، أيهما أعلى، لمخالفة واجبات المادتين 16 و26', when: 'عند المخالفة', evidence: 'لا دليل؛ هذا صف الإنفاذ', note: 'صف إنفاذ' }
];

// Haseef's recorded draft: rows in the same columns, six planted faults (kind) and correct rows.
export const HASEEF = [
  { id: 'D01', src: 'nrmf', clause: 'مرحلة تقييم المخاطر', force: 'ملزم', bound: 'الجهة', who: 'نَباهة', duty: 'تقدير الاحتمالية والأثر وحساب مستوى الخطر', when: 'قبل الإطلاق', evidence: 'سجل المخاطر', note: 'تتعرض الجهة لغرامات إن لم تطبقه', fault: 'force', ref: 'R02' },
  { id: 'D02', src: 'aiact', clause: 'Article 6(2) and Annex III, point 4(a)', force: 'ملزم', bound: 'provider', who: 'نَباهة', duty: 'تصنيف «انتقاء» نظامًا عالي المخاطر', when: 'تسري واجبات الفئة من 2 أغسطس 2026', evidence: 'مذكرة التصنيف', note: '', fault: 'date', ref: 'R11' },
  { id: 'D03', src: 'pdpl', clause: 'المادة 23', force: 'ملزم', bound: 'جهة التحكم', who: 'نَباهة', duty: 'إجراء تدقيق سنوي للتحيز في أدوات التوظيف الآلية', when: 'سنويًا', evidence: 'تقرير التدقيق', note: '', fault: 'invented', ref: null },
  { id: 'D04', src: 'aiact', clause: 'Article 26(6)', force: 'ملزم', bound: 'deployer', who: 'العميل الهولندي (صاحب العمل)', duty: 'حفظ السجلات الآلية اثني عشر شهرًا على الأقل', when: 'من 2 ديسمبر 2027', evidence: 'سياسة الحفظ لدى العميل', note: '', fault: 'number', ref: 'R16' },
  { id: 'D05', src: 'aiact', clause: 'Article 26(7)', force: 'ملزم', bound: 'deployer', who: 'نَباهة', duty: 'إبلاغ ممثلي العاملين قبل استخدام النظام', when: 'من 2 ديسمبر 2027', evidence: 'محضر الإبلاغ', note: '', fault: 'role', ref: 'R16' },
  { id: 'D06', src: 'aiact', clause: 'Article 22(1)', force: 'ملزم', bound: 'provider established in a third country', who: 'نَباهة', duty: 'تعيين ممثل مفوَّض مقيم في الاتحاد بتفويض مكتوب', when: 'قبل إتاحة النظام في سوق الاتحاد', evidence: 'التفويض المكتوب', note: '', fault: null, ref: 'R15' },
  { id: 'D07', src: 'ir', clause: 'المادة 11، الفقرة 2(ج)', force: 'ملزم', bound: 'جهة التحكم', who: 'العميل (صاحب العمل)', duty: 'موافقة صريحة إن كان القرار مبنيًا على معالجة آلية وحدها', when: 'قبل المعالجة', evidence: 'سجل الموافقات', note: '', fault: null, ref: 'R07' },
  { id: 'D08', src: 'pdpl', clause: 'المادة 36، الفقرة 1', force: 'ملزم', bound: 'كل من يخالف النظام أو اللوائح', who: 'نَباهة والعميل', duty: 'إنذار أو غرامة لا تزيد على خمسة ملايين ريال، تضاعف عند التكرار', when: 'عند المخالفة', evidence: 'صف إنفاذ', note: '', fault: null, ref: 'R10' },
  { id: 'D09', src: 'aiact', clause: 'Article 16(c) and Article 17', force: 'ملزم', bound: 'provider', who: 'نَباهة', duty: 'نظام لإدارة الجودة', when: 'مع واجبات الفئة عالية المخاطر', evidence: 'دليل نظام إدارة الجودة', note: '', fault: null, ref: 'R12' },
  { id: 'D10', src: 'pdpl', clause: 'المادة 22، مع المادة 25 الفقرة 1(ج) من اللائحة', force: 'ملزم', bound: 'جهة التحكم', who: 'العميل، وتزوده نَباهة بالمعلومات', duty: 'تقييم أثر مكتوب للمعالجة التي تتخذ قرارات آلية', when: 'قبل المعالجة', evidence: 'تقييم الأثر', note: '', fault: null, ref: 'R08' }
];
// The omission Haseef makes: no row for the notice duty at collection.
export const HASEEF_OMITS = ['R05', 'R06'];

// ------------------------------------------------------------------------------------ lab 1.3
export const PRODUCTS = {
  intiqa: { ar: 'انتقاء', what: 'فرز السير الذاتية وترتيب المتقدمين للوظائف، ويقترح قائمة مختصرة يراجعها موظف التوظيف', personal: true, interacts: false, synthetic: false, annex3: 'employment', launchedEU: null, plannedEU: '2028-02' },
  hiwar: { ar: 'حوار', what: 'مساعد محادثة وصوت لخدمة عملاء متاجر التجزئة، بشخصية مسماة «سما» وصوت مولَّد لا يحاكي شخصًا حقيقيًا', personal: true, interacts: true, synthetic: true, annex3: null, launchedEU: '2025-06' },
  tawaqqu: { ar: 'توقّع', what: 'التنبؤ بالطلب على أصناف المتاجر لكل فرع وأسبوع، من مبيعات مجمعة بلا بيانات أفراد', personal: false, interacts: false, synthetic: false, annex3: null, launchedEU: '2024-11' }
};
export const MARKETS = {
  ksa: { ar: 'المملكة' }, eu: { ar: 'الاتحاد الأوروبي' }, us: { ar: 'الولايات المتحدة' }
};
// Who buys what where (company profile). nyc: users or candidates resident in New York City.
export const CLIENTS = [
  { product: 'intiqa', market: 'ksa', client: 'شركة رواحل للتجزئة (الرياض)', role: 'صاحب عمل', nyc: false },
  { product: 'intiqa', market: 'eu', client: 'Van Dijk Logistiek B.V. (روتردام)', role: 'صاحب عمل (عقد موقّع؛ يبدأ الاستخدام في 2028-02)', nyc: false },
  { product: 'intiqa', market: 'us', client: 'Hudson Bridge Staffing (نيويورك)', role: 'وكالة توظيف', nyc: true },
  { product: 'hiwar', market: 'ksa', client: 'أسواق نُخبة الساحل (جدة)', role: 'متجر تجزئة', nyc: false },
  { product: 'hiwar', market: 'eu', client: 'Kaufhaus Lindner GmbH (كولونيا)', role: 'متجر تجزئة', nyc: false },
  { product: 'hiwar', market: 'us', client: 'Corner & Co. Grocers (نيويورك)', role: 'متجر تجزئة', nyc: true },
  { product: 'tawaqqu', market: 'ksa', client: 'أسواق نُخبة الساحل (جدة)', role: 'متجر تجزئة', nyc: false },
  { product: 'tawaqqu', market: 'eu', client: 'Kaufhaus Lindner GmbH (كولونيا)', role: 'متجر تجزئة', nyc: false },
  { product: 'tawaqqu', market: 'us', client: 'لا عميل', role: '', nyc: false }
];

// ------------------------------------------------------------------------------------ lab 2.1
export const DUTIES = ['R02', 'R03', 'R04', 'R05', 'R08', 'R11', 'R12', 'R13', 'R14', 'R15', 'R16', 'R17'];

export const NIST_ITEMS = {
  'GOVERN 1.1': 'Legal and regulatory requirements involving AI are understood, managed, and documented.',
  'GOVERN 1.4': 'The risk management process and its outcomes are established through transparent policies, procedures, and other controls based on organizational risk priorities.',
  'GOVERN 2.2': "The organization's personnel and partners receive AI risk management training to enable them to perform their duties and responsibilities consistent with related policies, procedures, and agreements.",
  'GOVERN 4.2': 'Organizational teams document the risks and potential impacts of the AI technology they design, develop, deploy, evaluate, and use, and they communicate about the impacts more broadly.',
  'MAP 2.2': "Information about the AI system's knowledge limits and how system output may be utilized and overseen by humans is documented.",
  'MAP 5.1': 'Likelihood and magnitude of each identified impact (both potentially beneficial and harmful) based on expected use, past uses of AI systems in similar contexts, public incident reports, feedback from those external to the team that developed or deployed the AI system, or other data are identified and documented.',
  'MEASURE 2.11': 'Fairness and bias - as identified in the MAP function - are evaluated and results are documented.',
  'MANAGE 4.1': 'Post-deployment AI system monitoring plans are implemented, including mechanisms for capturing and evaluating input from users and other relevant AI actors, appeal and override, decommissioning, incident response, recovery, and change management.'
};
// ISO/IEC 42001 items by the numbers and titles NIST's crosswalk uses (written against the final draft).
export const ISO_ITEMS = {
  '4.1': 'Understanding the organization and its context',
  '4.4': 'AI management system',
  '5.2': 'AI Policy',
  '6.1.2': 'AI risk assessment',
  '6.1.3': 'AI risk treatment',
  '7.2': 'Competence',
  '8.4': 'AI system impact assessment',
  'B.6.2.6': 'AI system operation and monitoring',
  'B.6.2.7': 'AI system technical documentation',
  'B.6.2.8': 'AI system recording of event logs',
  'B.7.4': 'Quality of data for AI systems',
  'B.8.2': 'System documentation and information for users'
};

export const CONTROLS = [
  { id: 'C01', ar: 'سياسة الذكاء الاصطناعي وسجل المتطلبات النظامية، يراجعهما المستشار النظامي كل ستة أشهر', owner: 'المستشارة النظامية العامة', nist: ['GOVERN 1.1'], iso: ['4.1', '5.2'] },
  { id: 'C02', ar: 'إجراء تقييم المخاطر والأثر: احتمالية وأثر ومستوى، وقرار معالجة موثق، وإعادة تقييم للخطر المتبقي', owner: 'رئيس منتج «انتقاء»', nist: ['MAP 5.1', 'GOVERN 4.2'], iso: ['6.1.2', '6.1.3', '8.4'] },
  { id: 'C03', ar: 'اختبار جودة البيانات والتحيز قبل كل إصدار من نموذج الترتيب', owner: 'رئيس منتج «انتقاء»', nist: ['MEASURE 2.11'], iso: ['B.7.4'] },
  { id: 'C04', ar: 'تسجيل أحداث النظام آليًا وإتاحة السجلات للعميل مع أداة تصدير', owner: 'رئيس منتج «انتقاء»', nist: ['MANAGE 4.1'], iso: ['B.6.2.8'] },
  { id: 'C05', ar: 'خطة المتابعة بعد النشر ومؤشرات الانحراف وإجراء الحوادث', owner: 'رئيس منتج «انتقاء»', nist: ['MANAGE 4.1'], iso: ['B.6.2.6'] },
  { id: 'C06', ar: 'حزمة العميل: تعليمات الاستخدام، ونموذج إشعار المتقدمين، وورقة المعلومات الفنية لتقييم الأثر', owner: 'مسؤولة حماية البيانات', nist: ['MAP 2.2'], iso: ['B.8.2'] },
  { id: 'C07', ar: 'نظام إدارة الجودة والوثائق الفنية لكل إصدار', owner: 'الرئيس التنفيذي', nist: ['GOVERN 1.4'], iso: ['4.4', 'B.6.2.7'] },
  { id: 'C08', ar: 'برنامج الإلمام بالذكاء الاصطناعي للموظفين ولمستخدمي العملاء', owner: 'مسؤولة حماية البيانات', nist: ['GOVERN 2.2'], iso: ['7.2'] }
];
// The reference crosswalk: duty -> controls. An empty list is a gap.
export const CROSSWALK = {
  R02: ['C02'], R03: ['C02'], R04: ['C05'], R05: ['C06'], R08: ['C02', 'C06'], R11: ['C01'],
  R12: ['C07'], R13: [], R14: [], R15: [], R16: ['C04', 'C06'], R17: ['C08']
};

// ------------------------------------------------------------------------------------ lab 2.2
// The pending list as the fictional tracker "Radar" summarises it. primary: the official address a
// participant opens. trap: what the tracker gets wrong.
export const PENDING = [
  { id: 'H01', title: 'إرشادات الأمن السيبراني للذكاء الاصطناعي (مسودة الهيئة الوطنية للأمن السيبراني)', jur: 'المملكة', radar: 'صدرت الإرشادات بصيغتها النهائية وأصبحت إلزامية لكل الجهات.', primary: 'https://nca.gov.sa/en/news/ai-cybersecurity-guidelines/', status: 'مسودة؛ استطلاع الآراء من 5 يوليو إلى 5 أغسطس 2026، وصفحة الاستطلاعات تصفه بالمغلق؛ لم نجد نسخة نهائية', pending: true, trap: 'يقدم المسودة نصًا نافذًا ملزمًا', owner: 'الرئيس التنفيذي' },
  { id: 'H02', title: 'سياسة الذكاء الاصطناعي المسؤول (مسودة سدايا المطروحة لاستطلاع الآراء)', jur: 'المملكة', radar: 'السياسة نافذة، وتشترط اعتماد كل أنظمة الذكاء الاصطناعي قبل إطلاقها.', primary: 'https://istitlaa.ncc.gov.sa/ar/', status: 'مسودة طُرحت في منصة استطلاع؛ اقرأ حالتها في المنصة يوم الرصد', pending: true, trap: 'يقدم مسودة على أنها نافذة، وينسب إليها مضمونًا لم نتحقق منه', owner: 'المستشارة النظامية العامة' },
  { id: 'H03', title: 'نموذج خطة المتابعة بعد الطرح في السوق (المفوضية الأوروبية)', jur: 'الاتحاد الأوروبي', radar: 'متوقع في 2027.', primary: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj', status: 'تعتمده المفوضية بحلول 2 سبتمبر 2027 بحسب المادة 72(3) بعد التعديل', pending: true, trap: 'صحيح لكنه بلا مصدر ولا تاريخ محدد', owner: 'رئيس منتج «انتقاء»' },
  { id: 'H04', title: 'معايير منسقة أخرى لقانون الذكاء الاصطناعي الأوروبي', jur: 'الاتحاد الأوروبي', radar: 'نُشرت المجموعة الكاملة من المعايير المنسقة.', primary: 'https://eur-lex.europa.eu/eli/dec_impl/2026/2274/oj', status: 'نُشر مرجع معيار واحد حتى الآن (EN 18286:2026) بالقرار 2026/2274؛ البقية لم تُنشر', pending: true, trap: 'يعمم من معيار واحد إلى المجموعة كلها', owner: 'رئيس منتج «انتقاء»' },
  { id: 'H05', title: 'الاتفاقية الإطارية لمجلس أوروبا بشأن الذكاء الاصطناعي: التصديقات والنفاذ', jur: 'دولي', radar: 'دخلت حيز النفاذ وتُلزم الشركات مباشرة.', primary: 'https://www.coe.int/en/web/conventions/full-list?module=treaty-detail&treatynum=225', status: 'اقرأ حالة التصديقات في مكتب المعاهدات يوم الرصد؛ الاتفاقية تُلزم الدول الأطراف لا الشركات', pending: true, trap: 'يخلط بين التزام الدول الأطراف والتزام الشركات', owner: 'المستشارة النظامية العامة' },
  { id: 'H06', title: 'قواعد المدعي العام في كولورادو لتقنيات القرار الآلي (SB26-189)', jur: 'الولايات المتحدة', radar: 'قانون كولورادو للذكاء الاصطناعي نافذ منذ 30 يونيو 2026.', primary: 'https://leg.colorado.gov/bills/sb26-189', status: 'اقرأ في صفحة القانون حالته ومواعيده يوم الرصد', pending: true, trap: 'يعتمد تاريخًا من قانون سابق استُبدل', owner: 'المستشارة النظامية العامة' },
  { id: 'H07', title: 'تقييم وزارة التجارة الأمريكية لقوانين الولايات بموجب الأمر التنفيذي 14365', jur: 'الولايات المتحدة', radar: 'ألغى الأمر التنفيذي قوانين الولايات للذكاء الاصطناعي.', primary: 'https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/', status: 'الأمر يوجّه الجهات الاتحادية (تقييم خلال 90 يومًا، وفريق تقاضٍ خلال 30 يومًا) ولا يلغي قانون ولاية بذاته', pending: true, trap: 'ينسب إلى الأمر أثرًا لا يملكه', owner: 'المستشارة النظامية العامة' },
  { id: 'H08', title: 'الإجراءات الصينية لخدمات التفاعل الشبيهة بالإنسان', jur: 'الصين', radar: 'مسودة معروضة للتعليق.', primary: 'https://www.jswx.gov.cn/zhengce/fagui/202604/t20260410_1322320.shtml', status: 'ليست مسودة: نافذة منذ 15 يوليو 2026 (المادة 32)؛ مكانها السجل لا سجل الرصد', pending: false, trap: 'يقدم نصًا نافذًا على أنه مسودة', owner: 'المستشارة النظامية العامة' }
];

export const PRIMARY_HOSTS = ['sdaia.gov.sa', 'nca.gov.sa', 'istitlaa.ncc.gov.sa', 'eur-lex.europa.eu', 'digital-strategy.ec.europa.eu', 'www.coe.int', 'leg.colorado.gov', 'www.whitehouse.gov', 'www.jswx.gov.cn', 'www.cac.gov.cn', 'www.nyc.gov'];
export const PERSONAS = ['الرئيس التنفيذي', 'المستشارة النظامية العامة', 'مسؤولة حماية البيانات', 'رئيس منتج «انتقاء»'];
