import {addDocumentedFamily,reviseFamily,section,witness} from './family-documentary-review.mjs';

const edition='familyHizamSabbaghCodex';
const ref=key=>'family-hizam-sabbagh-codex-'+key;
const hizam='hizam-aleppo-hizam-sabbagh-family';
const mohsen='hizam-mohsen-jamil-aleppo-family';
const sabbagh='sabbagh-family-aleppo';
const deacon='sabbagh-yusuf-jirjis-sbath-family';
const hamawi='hamawi-yusuf-hanna-sbath-family';
const tutunji='tutunji-waqf-family';
const khalil='sabbagh-khalil-hizam-sabbagh-family';
const attar='sabbagh-yusuf-simaan-attar-family';
const khalilRecord='family-hizam-sabbagh-sabbagh-yusuf-khalil';
const attarRecord='family-hizam-sabbagh-witnesses-synod-yusuf';

const sources=[
 ['sbath-725','تقييدات مخطوط سباط ٧٢٥ وفيها ملكية الشمّاس يوسف صبّاغ',
  'تيمور موريل، دراسة مؤلفات بطرس التولاوي الفلسفية، جامعة جنيف والمدرسة التطبيقية للدراسات العليا، ٢٠١٨م',
  'https://access.archive-ouverte.unige.ch/access/metadata/d3e63ac2-c752-4b1d-90db-992fd22fbdc8/download#page=39',
  'ص٣٨ المطبوعة، ص٣٩ من الملف، البند ٧ في مخطوطات العلم الإلهي، Sbath 725',
  'يعطي موريل اسم يوسف بن جرجس صبّاغ وصفته شمّاسًا من الأرمن الكاثوليك بحلب، وتاريخ تملّكه في ١ تموز ١٨٥٨م. ويسجل قيد يوسف بن حنّا الحماوي الماروني في ١١٦٠هـ، وقيد جرجس ولد حنين Ṭaḥḥāḥ بلا تاريخ في الوصف، وشراء كاهن حلب يوسف التوتنجي المجلد سنة ١٨٢٠م.',
  'وصف أكاديمي لتقييدات مخطوط'],
 ['sbath-catalog','تعريف كتاب العلم الإلهي في فهرس سباط',
  'بولس سباط، Bibliothèque de manuscrits Paul Sbath، القاهرة، ١٩٢٨م، النسخة المصورة بمكتبة بون الجامعية',
  'https://digitale-sammlungen.ulb.uni-bonn.de/download/pdf/5695053.pdf#page=52',
  'المجلد الثاني، ص٤٩ المطبوعة، الصورة ٥٢، المدخل ٧٢٥',
  'يعيّن الأصل بعنوان في العلم الإلهي أي الموجود المطلق، وينسبه إلى بطرس التولاوي. يضع تأليف النص في ١٧٠٣م ونسخة المجلد في القرن الثامن عشر. تفاصيل التملّك مؤرخة في وصف موريل.',
  'فهرس مخطوطات مصوّر'],
 ['tutunji-copy','يوسف التوتنجي ناسخًا في فهرس مخطوطات موارنة حلب',
  'فرانسيسكو دل ريو سانشيث، Arabic Manuscripts in the Maronite Library of Aleppo، جامعة برشلونة',
  'https://diposit.ub.edu/server/api/core/bitstreams/757059b4-a550-4aa3-9acc-372d46417068/content#page=102',
  'ص١٠٢، الرقم ٣٤٠، كتاب الكمال الأسمى لجرمانوس دياب، وخبر تملّكه في الورقة ٢٩٤أ',
  'يصف الفهرس يوسف التوتنجي كاهنًا روميًا وناسخًا للكتاب. كما يؤرخ تملّك القس الماروني أرسنيوس دياب النسخة في ١٨٨٦م، وتبقى سنة النسخ ضمن القرن التاسع عشر بحسب الفهرس.',
  'فهرس جامعي لمخطوطات حلب'],
 ['hizam-cairo-program','محسن حزام في إعلان ندوة التسويات بالقاهرة',
  'وكالة أنباء الشرق الأوسط، صدى البلد، ٢٢ أيار ٢٠١٦م',
  'https://www.elbalad.news/2228865','إعلان المركز الإقليمي للدراسات الاستراتيجية، فقرة البرنامج',
  'يسمّي الإعلان محسن حزام عضو هيئة التنسيق الوطنية السورية، ويضعه متحدثًا عن الحالة السورية في الندوة المزمعة في اليوم التالي بالقاهرة.',
  'إعلان مؤسسي منقول في الصحافة'],
];

export function addHizamSabbaghCodexSources(put){
 for(const [key,...fields] of sources)put(ref(key),...fields);
}

const hPublic=section('محسن حزام بين ندوة ٢٠١٦م ومقال الإيواء في حلب سنة ٢٠٢٣م',
 'تقدّم وثيقة نيسان ٢٠٠٣م محسن حزام أمينًا لسر لجنة نصرة العراق في حلب. وفي ٢٢ أيار ٢٠١٦م نشرَت وكالة أنباء الشرق الأوسط إعلان مشاركته في ندوة القاهرة التي عُقدت في اليوم التالي لبحث تسوية الصراعات، وورد اسمه وصفته في تغطية الندوة بعد انعقادها. تسمّيه التغطية عضوًا في هيئة التنسيق الوطنية، وهي صفة تذكرها الوثيقة الحقوقية الحلبية في حزيران ٢٠٢٠م. ويسمّيه فهرس قناة النيل كاتبًا ومحللًا سياسيًا في شباط ٢٠١٩م. وفي ١ نيسان ٢٠٢١م نشرت نورث برس حديثه بصفته عضو اللجنة التحضيرية للجبهة الوطنية الديمقراطية. ونُشر في ٢٦ شباط ٢٠٢٣م مقال موقّع باسمه يناقش الإخلاء والإيواء في حلب عقب الزلزال. توثّق هذه المواد مراحل من العمل العام والكتابة. ويبقى ٢٣ نيسان ٢٠٠٣م أقدم شاهد باسم محسن حزام في حلب عُثر عليه في المواد المفحوصة، وتذكر وثيقة حزيران ٢٠٢٠م الاسم الثلاثي.',
 'family-hizam-sabbagh-witnesses-hizam-2003',ref('hizam-cairo-program'),'family-hizam-sabbagh-comparison-hizam-2016',
 'family-hizam-sabbagh-comparison-hizam-2019','family-hizam-sabbagh-recheck-hizam-memory','family-hizam-sabbagh-followup-hizam-interview','family-hizam-sabbagh-jallum-mohsen-writing');

const possession=section('يوسف بن جرجس صبّاغ في قيد ١ تموز ١٨٥٨م',
 'يصف تيمور موريل مخطوط سباط ٧٢٥ المحفوظ في المكتبة الرسولية الفاتيكانية. يضم المجلد كتاب بطرس التولاوي في العلم الإلهي، ويؤرخ سباط تأليف النص إلى ١٧٠٣م ويضع نسخ المجلد في القرن الثامن عشر. وفي القيد الذي ينقله موريل يسمّي الكاتب نفسه الشمّاس يوسف ولد جرجس صبّاغ من طائفة الأرمن الكاثوليك بحلب، ويؤرخ التملّك إلى ١ تموز ١٨٥٨م. يشهد القيد على اسم الأب والصفة والانتساب إلى جماعة حلبية، ويُعرف نصه هنا من وصف موريل للمخطوط.',
 ref('sbath-725'),ref('sbath-catalog'));

const bookshelf=section('أصحاب القيود على كتاب التولاوي',
 'يجمع وصف المجلد اسم يوسف بن حنّا الحماوي الماروني في قيد تملّك سنة ١١٦٠هـ، واسم جرجس بن حنين الذي يرسمه موريل Ṭaḥḥāḥ بلا تاريخ مبيّن. ويسجّل أن يوسف التوتنجي، كاهن الروم في حلب، اشترى النسخة في ١٨٢٠م، ثم يوثّق تقييد الشمّاس يوسف صبّاغ في ١٨٥٨م. تعطي هذه التقييدات محطات من تداول المجلد بين قرّاء من جماعات كنسية مختلفة. وتظل كيفية انتقاله من كل مالك إلى من يليه مفتوحة.',
 ref('sbath-725'),ref('sbath-catalog'));

const names=section('ثلاث صيغ لاسم يوسف الصبّاغ',
 'يسمي قيد سباط ٧٢٥ الشمّاس يوسف ولد جرجس صبّاغ في ١ تموز ١٨٥٨م. وفي سنة ١٨٥٨م نفسها يورد فهرس مخطوط «أخبار أهل المطهر» في أبرشية السريان الكاثوليك بحلب اسم يوسف إلياس خليل صبّاغ في قيد ملكية على مجلد آخر. وتسمّي وثيقة المجمع سنة ١٧٢٥م الخوري يوسف ابن القس سمعان العطّار. تعيّن أسماء الآباء والكتب والسياقات كل قيد، وتحتاج القرابة بين أصحابها إلى وثيقة تُصرّح بها.',
 ref('sbath-725'),khalilRecord,attarRecord);

const tutunjiBooks=section('شراء كتاب التولاوي سنة ١٨٢٠م ونسخ كتاب لجرمانوس دياب',
 'يسجّل فهرس سباط ٧٢٥ في وصف موريل شراء كاهن الروم الحلبي يوسف التوتنجي مخطوط التولاوي في ١٨٢٠م. وتعيّن فهارس أخرى يوسف التوتنجي كاهنًا مالكًا لكتب في ١٨٣١م و١٨٣٢م، ويضعه فهرس موارنة حلب في عمل النسخ أيضًا. ويذكر تقييد شراء منفصل في ١٨٢٤م يوسف بن فتح الله التوتنجي. يرجّح تكرار الاسم والوظيفة والمدينة تقارب القيود المنسوبة للكاهن، وتبقى مطابقة اسم الأب في قيد ١٨٢٤م بحاجة إلى تقييد يضم النسب والصفة معًا.',
 ref('sbath-725'),ref('tutunji-copy'),'family-manuscript-ownership-tutunji-rabbat',
 'family-manuscript-ownership-tutunji-1831','family-manuscript-ownership-tutunji-1832');

export const hizamPublicDossier={
 evidence:[hPublic],
 timeline:['٢٢–٢٣ أيار ٢٠١٦م','إعلان مشاركة محسن حزام بصفته عضو هيئة التنسيق الوطنية في ندوة القاهرة، ثم تغطية مداخلته.',ref('hizam-cairo-program'),'family-hizam-sabbagh-comparison-hizam-2016'],
};

export const sabbaghCodexDossier={
 evidence:[possession,bookshelf,names],
 families:[deacon,hamawi,tutunji],
 timeline:['١ تموز ١٨٥٨م','قيد تملّك الشمّاس يوسف ولد جرجس صبّاغ، من الأرمن الكاثوليك بحلب، على مخطوط العلم الإلهي.',ref('sbath-725'),ref('sbath-catalog')],
};

export function applyHizamSabbaghCodexFamilies(records,eras){
 addDocumentedFamily(records,eras,{
  id:deacon,name:'الصبّاغ، الشمّاس يوسف بن جرجس في مخطوط سباط ٧٢٥',era:2,
  aliases:['يوسف بن جرجس الصباغ','يوسف ولد جرجس صباغ','يوسف بن جرجس صباغ','الشمّاس يوسف صباغ','Yūsuf walad Ġirġis Sabbāġ','Youssef Sabbagh','Sbath 725'],
  desc:'يؤرّخ وصف مخطوط فاتيكاني تملّك يوسف بن جرجس صبّاغ في ١ تموز ١٨٥٨م، ويصفه شمّاسًا من الأرمن الكاثوليك بحلب.',
  witnesses:[witness(ref('sbath-725'),'١ تموز ١٨٥٨م، تاريخ قيد الملكية','يعيّن القيد الشمّاس يوسف ولد جرجس صبّاغ وطائفته بحلب.')],
  history:[possession,names,bookshelf],relatedFamilies:[sabbagh,khalil,attar,tutunji,hamawi],
  occupation:['العمل الكنسي','اقتناء المخطوطات'],
  limits:'يسمّي قيد التملّك الأب جرجس. وتبقى أسماء الجدّ والأبناء وصلات المصاهرة مفتوحة في المواد المتاحة.',
 },edition);
 addDocumentedFamily(records,eras,{
  id:hamawi,name:'الحماوي، يوسف بن حنّا في مخطوط سباط ٧٢٥',era:2,
  aliases:['يوسف ولد حنا حماوي','يوسف بن حنّا الحماوي','يوسف حماوي الماروني','Yūsuf walad Ḥannā Ḥamāwī'],
  desc:'يسمّي وصف المجلد يوسف بن حنّا الحماوي الماروني في قيد تملّك سنة ١١٦٠هـ. وتعيّن القيود التالية تداول المجلد في حلب.',
  witnesses:[witness(ref('sbath-725'),'١١٦٠هـ / ١٧٤٦–١٧٤٧م، تاريخ القيد بحسب وصفه','يوسف ولد حنّا الحماوي، مع صفة الماروني.')],
  history:[bookshelf],relatedFamilies:[deacon,tutunji],occupation:['اقتناء المخطوطات'],
  limits:'القيد يعيّن الأب حنّا. وموضع إقامة يوسف أو قرابته من أصحاب القيود الآخرين يحتاج إلى شاهد مستقل.',
 },edition);
 for(const id of [hizam,mohsen])reviseFamily(records,id,{
  history:[hPublic],
  witnesses:[witness(ref('hizam-cairo-program'),'٢٢ أيار ٢٠١٦م، نشر إعلان ندوة القاهرة','يعلن المركز مشاركة محسن حزام بصفته عضو هيئة التنسيق الوطنية السورية.')],
 },edition);
 reviseFamily(records,sabbagh,{history:[possession,bookshelf,names],relatedFamilies:[deacon]},edition);
 reviseFamily(records,khalil,{history:[names],relatedFamilies:[deacon]},edition);
 reviseFamily(records,tutunji,{history:[tutunjiBooks],relatedFamilies:[deacon,hamawi]},edition);
}
