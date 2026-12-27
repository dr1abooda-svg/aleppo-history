import {addDocumentedFamily,reviseFamily,section,witness} from './family-documentary-review.mjs';

const edition='familyHizamSabbaghRegisterReview';
const ref=key=>'family-hizam-sabbagh-register-review-'+key;
const doc=(key,date,note)=>witness(ref(key),date,note);
const studies={
 'hizam-2004':['محسن حزام ممثّلًا للجنة حلب في مؤتمر حمص','صحيفة الشرق العربي، برق الشرق، تقرير مؤتمر تجمع لجان نصرة العراق',
  'https://www.asharqalarabi.org.uk/paper/s-akhbar-t-a-7.htm','آخر تحديث في ١٧ آذار ٢٠٠٤م، فقرة كلمات اللجان المحلية',
  'يضع الخبر كلمة محسن حزام في باب كلمة لجنة حلب، ويجعل مدينة حمص موضع انعقاد المؤتمر. تاريخ الصفحة يضبط نشر الشاهد، فيما لم يذكر التقرير يوم الانعقاد صراحة.','صحافة معاصرة مؤرخة'],
 'sabbagh-1856':['يوسف بن عزرا صبّاغ وساباتيا بنت بخور سعديا','مشروع التراث السفاردي، فهرس زيجات حلب',
  'https://www.sephardicgen.com/databases/AleppoMarriageSrchEngine.php?FatherofGroomSurnameKind=starts&FatherofGroomSurnameMax=S&pagesize=50&offset=151','المجموعة ٤٣٧٣٨، نتيجة ١٧٦، ٨ سيوان ٥٦١٦',
  'يسمي الفهرس الزوجين وأبويهما، ويورد الحاخام إسحاق ديّان في خانة الشهود. يتوافق ٨ سيوان مع ١١ حزيران ١٨٥٦م، بينما يسمي حقل يوم الأسبوع الخميس بدل الأربعاء.','فهرس سجل زواج'],
 'sabbagh-undated':['عزرا صبّاغ وراحيل بنت إلياهو مزراحي خواجا','مشروع التراث السفاردي، فهرس زيجات حلب',
  'https://www.sephardicgen.com/databases/AleppoMarriageSrchEngine.php?FatherofGroomSurnameKind=starts&FatherofGroomSurnameMax=S&pagesize=50&offset=101','المجموعة ٤٣٧٣٨، نتيجة ١٤٦، التاريخ ناقص',
  'يظهر عزرا في خانة والد العريس تحت لقب صبّاغ. خانة اسم العريس فارغة. في الطرف الثاني راحيل بنت إلياهو مزراحي خواجا، وفي الشهود الحاخام أ. ديّان. تحفظ الخانة العبرية رقم اليوم وحده.','فهرس سجل زواج'],
 'halevi-1861':['يوسف جاموس وڨراز بنت إلياهو هاليفي صبّاغ','مشروع التراث السفاردي، فهرس زيجات حلب',
  'https://www.sephardicgen.com/databases/AleppoMarriageSrchEngine.php?FatherofGroomSurnameKind=starts&FatherofGroomSurnameMax=J&pagesize=50&offset=1','المجموعة ٤٣٧٣٨، نتيجة ٤ تحت جاموس، ٩ أدار ٥٦٢١',
  'تقرأ الحقول Yosef بن Nisim Jamus وGaraz بنت Eliyahu Halevi Sabag، مع الحاخام أ. ديّان في الشهود. يوافق ٩ أدار ١٩ شباط ١٨٦١م، بينما يكتب الفهرس الخميس في خانة يوم الأسبوع.','فهرس سجل زواج'],
 'calendar-1856':['مطابقة ٨ سيوان ٥٦١٦ مع ١١ حزيران ١٨٥٦م','Hebcal، محوّل التقويم العبري والميلادي',
  'https://www.hebcal.com/converter?h2g=1&hd=8&hm=Sivan&hy=5616','٨ سيوان ٥٦١٦، الأربعاء ١١ حزيران ١٨٥٦م',
  'يسمح المحوّل بإعادة فحص مقابلة التاريخ العبري والميلادي وحقل يوم الأسبوع في القيد.','مرجع تقويمي'],
 'calendar-1861':['مطابقة ٩ أدار ٥٦٢١ مع ١٩ شباط ١٨٦١م','Hebcal، محوّل التقويم العبري والميلادي',
  'https://www.hebcal.com/converter?h2g=1&hd=9&hm=Adar&hy=5621','٩ أدار ٥٦٢١، الثلاثاء ١٩ شباط ١٨٦١م',
  'يتوافق التاريخان الرقميان في الفهرس، بينما يقابل هذا التاريخ الثلاثاء في المحوّل.','مرجع تقويمي'],
 'bali-island':['مصبغة جرجي كسبار بالي على جزيرة قويق','علاء السيد، عندما كان في حلب جزيرة وسط الماء، دار الوثائق الرقمية التاريخية',
  'https://www.dig-doc.org/print.php?id=ODI%3D&op=cHJpbnRfYXJ0aWNsZQ%3D%3D','رواية رياض بدرة عن جدّه جرجي، ووصف خريطة ١٩٢٩م وتغيير مجرى النهر في ١٩٤٦م',
  'يسمي صاحب المصبغة وزوجته أولغا كيلون. يروي انتقال الصباغة من النيّال إلى طاحونة تابعة للأوقاف في العزيزية، ويحدد موضع الجزيرة في وصف خريطة سنة ١٩٢٩م.','تاريخ محلي ينقل شهادة عائلية'],
 'acre-zirikli':['ميخائيل الصبّاغ وكتاب تاريخ بيته','خير الدين الزركلي، الأعلام، ترجمة ميخائيل بن نقولا',
  'https://khzanah.com/books/12286/text/ar/453','ترجمة الصبّاغ، اسم الأب والجد وقائمة المؤلفات',
  'يسمي الزركلي ميخائيل بن نقولا بن إبراهيم، ويذكر مولده بعكّا ووفاته بباريس ومخطوطًا في تاريخ بيت الصبّاغ وحال الطائفة الكاثوليكية.','معجم تراجم ومؤلفات'],
 'acre-zaidan':['نقولا وولداه ميخائيل وعبّود في رواية جرجي زيدان','جرجي زيدان، تاريخ آداب اللغة العربية، التاريخ والجغرافيا في النهضة الأخيرة',
  'https://www.hindawi.org/books/18683951/4.15/','فقرة مخائيل الصبّاغ، ضمن مؤرخي النهضة',
  'يذكر زيدان إبراهيم جدّ ميخائيل وعمله عند ظاهر العمر، ونقولا والد ميخائيل، وعبّود شقيق ميخائيل في خبر انتقال الأسرة إلى مصر.','ترجمة مطبوعة'],
 'acre-manuscript':['ميخائيل الصبّاغ ونسخ ألف ليلة وليلة في باريس','Daniel L. Newman، Wandering Nights، المستودع المؤسّسي لجامعة درم',
  'https://durham-repository.worktribe.com/OutputFile/1666290#page=20','ص٢٠ من الملف، الاسم الكامل ومسار العمل والنسخ في أوروبا',
  'يورد البحث العلمي الاسم الكامل ويراجع نشاط النسخ في باريس وروايات التأريخ المنسوب إلى النسخة. وهو شاهد على المسار الببليوغرافي، مع استقلال أخبار عكّا وحلب عن تاريخ النسخة.','بحث أكاديمي'],
 'shaher-sweets':['حلويات شاهر الصبّاغ ومعاملة سنة ١٩٦١م في تعريف المنشأة','حلويات شاهر الصبّاغ، التعريف التجاري المنشور',
  'https://www.behance.net/shahersabb807f?locale=en_US','فقرة تعريف المنشأة الحلبية وتاريخ التأسيس المعلن',
  'يصرّح التعريف باسم شاهر الصبّاغ ومدينة حلب ونشاط الحلويات، ويعطي ١٩٦١م سنة للتأسيس على لسان المنشأة.','تعريف منشأة بنفسها'],
};

export function addHizamSabbaghRegisterReviewSources(put){
 for(const [key,source] of Object.entries(studies))put(ref(key),...source);
}

const hizam='hizam-aleppo-hizam-sabbagh-family';
const mohsen='hizam-mohsen-jamil-aleppo-family';
const hani='hizam-muhammad-hani-tourism-family';
const sabbagh='sabbagh-family-aleppo';
const marriages='sabbagh-marriage-aleppo-family';
const jamus='jamus-marriage-aleppo-family';
const seadia='seadia-marriage-aleppo-family';
const mizrahi='mizrahi-khawaja-marriage-followup-family';
const charles='sabbagh-charles-ezra-aleppo-family';
const acre='sabbagh-acre-1775-ahmadiyya-witness-family';
const mikhailHama='sabbagh-mikhail-wahba-hama-aleppo-family';
const market='sabbagh-hasan-abaya-market-family';
const taib='sabbagh-taib-attarin-1945-family';
const bali='bali-jorji-kasbar-sabbagh-family';
const halevi='sabbagh-halevi-garaz-aleppo-family';
const ezra='sabbagh-ezra-yosef-seadia-aleppo-family';
const michel='sabbagh-michel-niqula-acre-family';
const shaher='sabbagh-shaher-sweets-aleppo-family';
const hizam2003='family-hizam-sabbagh-witnesses-hizam-2003';
const hizam2005='family-hizam-sabbagh-ahmadiyya-hizam-2005';
const mohsenFull='family-hizam-sabbagh-deep-hizam-june-report';
const haniMinutes='family-hizam-sabbagh-hizam-minutes';
const haniElection='family-hizam-sabbagh-hizam-election';
const haniChamber='family-hizam-sabbagh-hizam-chamber';
const bnf='family-hizam-sabbagh-deep-abboud-michel-bnf';
const acreHouse='family-hizam-sabbagh-ahmadiyya-sabbagh-acre';
const janMarriage='family-marriage-register-s-51';

const h2004=doc('hizam-2004','١٧ آذار ٢٠٠٤م، آخر تحديث للصفحة','يذكر التقرير أن محسن حزام قدّم كلمة لجنة حلب في مؤتمر اللجان المحلية المعقود بحمص.');
const civic=section('محسن حزام بين لجنة حلب ومؤتمر حمص في ٢٠٠٤م',
 'وُصف محسن حزام سنة ٢٠٠٣م بأنه أمين سر لجنة نصرة العراق بحلب. وفي صفحة ثانية لصحيفة الشرق العربي، آخر تحديثها ١٧ آذار ٢٠٠٤م، يظهر ضمن متحدثي اللجان المحلية، ويعيّن التقرير لجنة حلب التي تحدث عنها، بينما وقع الاجتماع في حمص. تكرر الاسم واللجنة والمدينة في الخبرين. وفي قائمة مؤرخة في ٢٧ حزيران ٢٠٠٥م يرد الاسم في سياق المنظمة العربية لحقوق الإنسان. وتضيف وثيقة ٢٠٢٠م الاسم الثلاثي محسن جميل حزام. بقيت ٢٠٠٣م أقدم إحالة حلبية مؤرخة عثر عليها البحث، وسنة المولد ١٩٤٨م معلومة وردت في تقرير لاحق.',
 hizam2003,h2004.ref,hizam2005,mohsenFull);
const kinship=section('حدود تعيين القرابة في شواهد حزام',
 'تذكر مادة ٢٠٢٠م «محسن جميل حزام»، في حين يكتب محضر الترشيح وأخبار الانتخابات والغرفة «محمد هاني حزام». لكل اسم سلسلة إحالات يمكن التحقق منها بتاريخ الواقعة وصفة الشخص. تتضح صلة محسن بلجنة حلب بالرجوع إلى خبري ٢٠٠٣م و٢٠٠٤م. وتتضح صلة محمد هاني بغرفة حلب وإدلب بمحضر الانتخاب ولائحة مجلس الإدارة. تعيين عمّ أو أخ أو جد مشترك يحتاج إلى وثيقة تذكر هذه القرابة صراحة، ويظل إلحاق حزام بآل خزام الصيّادي سؤالًا مستقلًا.',
 h2004.ref,mohsenFull,haniMinutes,haniElection,haniChamber,'family-hizam-sabbagh-khazzam-arrival');
const joseph=doc('sabbagh-1856','١١ حزيران ١٨٥٦م، التاريخ الرقمي الموافق لـ٨ سيوان ٥٦١٦','يذكر القيد يوسف بن عزرا صبّاغ وساباتيا بنت بخور سعديا. يوم الأسبوع في النسخ الرقمي مختلف.');
const garaz=doc('halevi-1861','١٩ شباط ١٨٦١م، التاريخ الرقمي الموافق لـ٩ أدار ٥٦٢١','يذكر القيد يوسف بن نسيم جاموس وGaraz بنت إلياهو Halevi Sabag. يوم الأسبوع في النسخ الرقمي مختلف.');
const ezraMarriage=section('بيت عزرا صبّاغ ومصاهرته لبيت سعديا سنة ١٨٥٦م',
 'تسجل نتيجة ١٧٦ من المجموعة ٤٣٧٣٨ زواج يوسف بن عزرا صبّاغ وساباتيا بنت بخور سعديا، وتضع إسحاق ديّان في خانة الشهود. وفي نتيجة ١٤٦ من المجموعة نفسها يأتي عزرا صبّاغ في خانة والد عريس لم يُكتب اسمه، إزاء راحيل بنت إلياهو مزراحي خواجا، والتاريخ ناقص. تتوافق كتابة اسم الأب في القيدين وتبقى مطابقة العريسين بحاجة إلى صورة العقد الثاني. وفي دراسة سجلات المحكمة يرد اسم شارل بن عزرا بن شارل الصبّاغ. يستحق اتفاق اسم عزرا المقابلة، ويلزم قيد إضافي لتعيين صلته بيوسف.',
 joseph.ref,ref('sabbagh-undated'),'family-hizam-sabbagh-witnesses-charles-court');
const comparedMarriages=section('مصاهرتا جاموس في كانون الثاني وشباط ١٨٦١م',
 'في نتيجة ٩٤ تزوج هارون بن إلياهو صبّاغ مرحبا بنت نسيم جاموس. وفي نتيجة ٤ تزوج يوسف بن نسيم جاموس ڨراز بنت إلياهو هاليفي صبّاغ. يرد إلياهو ونسيم في جانبي المصاهرة في ترتيب متبادل، ويتقارب زمن القيدين بأقل من شهر. يرجح ذلك أن هارون وڨراز من بيت واحد، وكذلك مرحبا ويوسف، مع بقاء صيغة هاليفي في السجل الثاني واختلاف الاسم في خانة الشهود. فحص نصّي العقدين يمكن أن يبيّن هل الأبوان في القيدين هما الشخصان نفسيهما وهل القرابة أخوّة.',
 janMarriage,garaz.ref);
const calendar=section('اختلاف يوم الأسبوع في بعض قيود زيجات الصبّاغ',
 'يتفق ٨ سيوان ٥٦١٦ و١١ حزيران ١٨٥٦م على الأربعاء، ويكتب الجدول الخميس. ويتفق ٩ أدار ٥٦٢١ و١٩ شباط ١٨٦١م على الثلاثاء، ويكتب الجدول الخميس أيضًا. حُفظ التاريخان الرقميان في البطاقات مع بيان تعارض خانة اليوم، ريثما تقابل الأوراق الأصلية. وفي قيد ٢٣ كانون الثاني ١٨٦١م يوافق ١٢ شباط العبري ٥٦٢١ يوم الأربعاء كما يسميه الفهرس.',
 joseph.ref,ref('calendar-1856'),garaz.ref,ref('calendar-1861'),janMarriage);
const bali1920=doc('bali-island','نحو ١٩٢٠م، انتقال المصبغة بحسب رواية حفيده','يحدد علاء السيد حي النيّال موضع العمل السابق، ويروي استئجار الطاحونة الوقفية في جزيرة قويق.');
const dyeing=section('جرجي كسبار بالي وأولغا كيلون بين النيّال والعزيزية',
 'ينقل علاء السيد عن رياض بدرة أن جدّه جرجي كسبار بالي، المعروف في الرواية بصبّاغ، اشتغل بصباغة الخيوط في النيّال. ويربط خروج العمل من الحي بنقل المصابغ نحو ١٩٢٠م، ثم باستئجار جرجي طاحونة وقفية قديمة على جزيرة صغيرة بين فرعي قويق في العزيزية. خصص جرجي الطابق الأرضي للعمل وسكن في الأعلى مع زوجته أولغا كيلون وأولادهما. وكانت الخيوط تُنشر حول المصبغة لتجف. أغلق أفراد البيت المصبغة بعد وفاة جرجي في الثلاثينيات بحسب الرواية، ووصف الكاتب إزالة بناء الطاحونة عند أعمال البلدية سنة ١٩٤٦م. يوضح تعاقب استعمال الطاحونة كمصبغة كيفية ورود اسم العمل في الرواية المحلية، ويساعد اسم بالي على تعيين البيت.',
 bali1920.ref,'family-early-directory-p651','family-hizam-sabbagh-followup-dye-markets');
const acreStudy=section('ميخائيل بن نقولا وإبراهيم جدّه، وبيت الصبّاغ في عكّا',
 'يتفق فهرس المكتبة الوطنية الفرنسية وترجمتا الزركلي وزيدان على اسم الأب نقولا والجد إبراهيم. ويضيف زيدان أن ميخائيل وعبّود شقيقان انتقلا مع أهلهما إلى مصر. يذكر الزركلي مخطوطًا لميخائيل في تاريخ بيته وحال الطائفة الكاثوليكية، ويؤرخ وفاته بباريس في ١٨١٦م. ويختلف رأس مدخل الفهرس الفرنسي عن حقل الميلاد، إذ يذكر الأول ١٧٨٤م والثاني ١٧٧٥م. وفي الحوليات التي نقلها إدلبي خبر بيت خرج من عكّا بصحبة جرمانوس آدم في ١٧٧٥م، ثم ارتبط المطران بحلب. لم يسمِّ خبر الرحلة أفراد البيت. تبقى صلة الفرعين وأصل الصلة بأي من بيوت حلب بحاجة إلى نص يسمّي أفراد الرحلة أو إلى قيد عائلي متصل.',
 bnf,ref('acre-zirikli'),ref('acre-zaidan'),ref('acre-manuscript'),acreHouse);
const trade=section('شاهر الصبّاغ في صناعة الحلويات وقرينة اسم المنشأة',
 'يذكر تعريف المنشأة الحلبية أنها بدأت في ١٩٦١م، ويورد اسم شاهر في العلامة التجارية. ويؤرخ الدليل العربي لعام ١٩٤٥م قيد منشأة «صبّاغ وتائب» في سوق العطّارين. يعطي الأول تاريخًا يذكره صاحب المنشأة ويعطي الثاني تاريخ ورود اسم شراكة في دليل مطبوع. يحتاج ترتيب انتقال النشاط أو إثبات قرابة الشركاء إلى قيد تأسيس أو شهادة تعيّن أسماءهم.',
 ref('shaher-sweets'),'family-hizam-sabbagh-records-sweets');

export const hizamRegisterReview={
 evidence:[civic,kinship],
 timeline:['١٧ آذار ٢٠٠٤م','تقرير يُسمّي محسن حزام ممثّلًا للجنة حلب في مؤتمر حمص، بتاريخ آخر تحديث الصفحة.',h2004.ref],
};
export const sabbaghRegisterReview={
 evidence:[ezraMarriage,comparedMarriages,calendar,dyeing,acreStudy,trade],
 families:[ezra,halevi,bali,michel,shaher],
 relations:[
  ['عزرا صبّاغ ← يوسف، وبخور سعديا ← ساباتيا','القيد الحَلَبي يسمّي والدَي الزوجين في زواج سنة ١٨٥٦م.',joseph.ref],
  ['نسيم جاموس ← يوسف، وإلياهو هاليفي صبّاغ ← ڨراز','أُثبتت الأبوة في قيد شباط ١٨٦١م. وتبقى هوية الأبَين في قيدي المصاهرتين المتبادلتين راجحة وتحتاج إلى مقابلتهما.',garaz.ref,janMarriage],
  ['جرجي كسبار بالي وأولغا كيلون','تسميهما رواية رياض بدرة زوجين، وتذكر جرجي بوصفه جدّ الراوي.',bali1920.ref],
  ['إبراهيم ← نقولا ← ميخائيل','يسمي الفهرس والد ميخائيل وجدّه. ويختلف زيدان وجودة في تعيين صلة عبّود بميخائيل.',bnf,ref('acre-zaidan'),'family-hizam-sabbagh-lineages-acre-tree'],
 ],
 timelines:{
  marriages:['١٨٥٦م ثم ١٨٦١م','زواج يوسف بن عزرا صبّاغ وساباتيا بنت بخور سعديا، ثم قيدا الصبّاغ وجاموس.',joseph.ref,janMarriage,garaz.ref],
  bali:['نحو ١٩٢٠م','انتقال جرجي كسبار بالي بمصبغة الخيوط من النيّال إلى جزيرة قويق وفق رواية حفيده.',bali1920.ref],
  shaher:['١٩٦١م','سنة بدء حلويات شاهر الصبّاغ وفق تاريخ التأسيس الذي تعلنه المنشأة.',ref('shaher-sweets')],
 },
};

export function applyHizamSabbaghRegisterReviewFamilies(records,eras){
 const add=profile=>addDocumentedFamily(records,eras,profile,edition);
 const revise=(id,profile)=>reviseFamily(records,id,profile,edition);
 const marriageLimits='تخص الأسماء والأبوة قيد الزواج المفهرس. يحفظ الدليل التاريخين الرقميين ويوضح اختلاف حقل يوم الأسبوع. يلزم نص القيد لتأكيد الصلات بين البيوت المتشابهة في الاسم.';
 add({id:ezra,name:'الصبّاغ وسعديا، يوسف بن عزرا وساباتيا بنت بخور',era:2,
  aliases:['يوسف بن عزرا صباغ','يوسف صباغ','بخور سعديا','ساباتيا سعديا','Yosef Sabbagh','Ezra Sabbagh','Sabatia Seadia'],
  desc:'يسجل فهرس زواج حلب مصاهرة بين بيت عزرا الصبّاغ وبخور سعديا سنة ١٨٥٦م، ويسمي الحاخام إسحاق ديّان في القيد.',
  witnesses:[joseph],history:[ezraMarriage,calendar],relatedFamilies:[sabbagh,marriages,seadia,charles,mizrahi],
  limits:marriageLimits});
 add({id:halevi,name:'هاليفي صبّاغ وجاموس، ڨراز بنت إلياهو ويوسف بن نسيم',era:2,
  aliases:['غراز صباغ','غاراز صباغ','ڨراز صباغ','إلياهو هاليفي صباغ','Halevi Sabag','Garaz Sabag','Yosef Jamus'],
  desc:'يقع زواج يوسف بن نسيم جاموس وڨراز بنت إلياهو هاليفي صبّاغ بعد أقل من شهر على مصاهرة هارون الصبّاغ ومرحبا جاموس.',
  witnesses:[garaz],history:[comparedMarriages,calendar],relatedFamilies:[sabbagh,marriages,jamus,ezra],
  limits:marriageLimits});
 add({id:bali,name:'بالي الصبّاغ، جرجي كسبار وأولغا كيلون في العزيزية',era:3,
  aliases:['جرجي كسبار بالي صباغ','بالي صباغ','أولغا كيلون','مصبغة الزيرة','جزيرة قويق','مصبغة النيّال'],
  desc:'تسمّي رواية محلية جرجي كسبار بالي مصبّغًا للخيوط في النيّال ثم في طاحونة وقفية على جزيرة قويق، وتذكر زواجه من أولغا كيلون.',
  witnesses:[bali1920,doc('bali-island','١٩٤٦م، أعمال تحويل المجرى بحسب المقالة','يربط الكاتب هدم بناء الطاحونة وإلغاء الجزيرة بتعديل مجرى قويق.')],
  history:[dyeing],relatedFamilies:[sabbagh,market,'baly-directory-1945-family'],
  occupation:['صباغة الخيوط'],limits:'توثيق الأسرة والمصبغة هنا مستند إلى شهادة حفيد منشورة. يحتاج تاريخ الإيجار وقرار النقل إلى وثائق البلدية أو الأوقاف. ولا تحدد الرواية صلة بالي ببيوت الصبّاغ الأخرى.'});
 add({id:michel,name:'الصبّاغ في عكّا، ميخائيل بن نقولا بن إبراهيم',era:2,
  aliases:['ميخائيل الصباغ','مخائيل الصباغ','نقولا الصباغ','إبراهيم الصباغ','عبود الصباغ','Michel Sabbagh','Mikha’il Sabbagh'],
  desc:'يعرف فهرس المكتبة الوطنية الفرنسية ناسخ المخطوطات ميخائيل بن نقولا بن إبراهيم. وتختلف ترجمة زيدان وملحق جودة في تعيين صلة عبّود صاحب الروض الزاهر به.',
  witnesses:[witness(bnf,'١٧٧٥م أو ١٧٨٤م، اختلاف حقول المولد في الفهرس','يذكر حقل مكان المولد عكّا. ويورد الفهرس اسمَي أبيه وجدّه، ويحدد وفاته في باريس سنة ١٨١٦م.')],
  history:[acreStudy],relatedFamilies:[acre,sabbagh,mikhailHama],occupation:['التأليف','نسخ المخطوطات'],
  limits:'بطاقة مقارنة لبيت عكّا. القرابة المذكورة تخص نقولا وميخائيل وعبّود وإبراهيم. وتحتاج هوية أفراد البيت الذين سافروا مع جرمانوس وصلتهم بحلب إلى وثيقة تسميهم.'});
 add({id:shaher,name:'الصبّاغ، شاهر وصناعة الحلويات في حلب',era:3,
  aliases:['شاهر الصباغ','حلويات شاهر الصباغ','Confections Al Sabbagh 1961'],
  desc:'يؤرّخ التعريف المنشور لحلويات شاهر الصبّاغ بداية المنشأة الحلبية بسنة ١٩٦١م.',
  witnesses:[doc('shaher-sweets','١٩٦١م، سنة التأسيس في تعريف المنشأة','يرد اسم شاهر الصبّاغ مقرونًا بصناعة الحلويات الحلبية في التعريف الذاتي.')],
  history:[trade],relatedFamilies:[sabbagh,taib],occupation:['صناعة الحلويات'],
  limits:'التأريخ من تعريف المنشأة. يحتاج قيد التسجيل وتعيين القرابة مع أصحاب منشآت الحلويات الأخرى إلى وثائق بأسماء أصحابها.'});

 revise(hizam,{witnesses:[h2004],history:[civic,kinship],relatedFamilies:[mohsen,hani]});
 revise(mohsen,{witnesses:[h2004],history:[civic]});
 revise(hani,{history:[kinship]});
 revise(sabbagh,{witnesses:[joseph,garaz,bali1920],history:[ezraMarriage,comparedMarriages,calendar,dyeing,acreStudy,trade],
  relatedFamilies:sabbaghRegisterReview.families});
 revise(marriages,{earliest:joseph,witnesses:[garaz],history:[ezraMarriage,comparedMarriages,calendar],relatedFamilies:[ezra,halevi]});
 revise(jamus,{witnesses:[garaz],history:[comparedMarriages,calendar],relatedFamilies:[halevi]});
 revise(seadia,{witnesses:[joseph],history:[ezraMarriage,calendar],relatedFamilies:[ezra]});
 revise(mizrahi,{history:[ezraMarriage],relatedFamilies:[ezra]});
 revise(charles,{history:[ezraMarriage],relatedFamilies:[ezra]});
 revise(market,{history:[dyeing],relatedFamilies:[bali]});
 revise(acre,{history:[acreStudy],relatedFamilies:[michel]});
 revise(mikhailHama,{history:[acreStudy],relatedFamilies:[michel]});
 revise(taib,{history:[trade],relatedFamilies:[shaher]});
}
