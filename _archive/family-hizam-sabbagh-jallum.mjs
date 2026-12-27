import {addDocumentedFamily,reviseFamily,section,witness} from './family-documentary-review.mjs';

const edition='familyAleppoAgrarianFollowup';
const ref=key=>'family-hizam-sabbagh-jallum-'+key;
const sabbagh='sabbagh-family-aleppo';
const saleh='sabbagh-ashram-hizam-sabbagh-family';
const hizam='hizam-aleppo-hizam-sabbagh-family';
const mohsen='hizam-mohsen-jamil-aleppo-family';
const salehSource='family-hizam-sabbagh-sabbagh-saleh';
const bayt='sabbagh-bayt-jallum-family';
const builder='sabbagh-restoration-jallum-family';
const thesis='https://thesis.eur.nl/pub/12012/%281%2928528.pdf';
const publication='٢٦ شباط ٢٠٢٣م، تاريخ نشر المقال الموقّع';

export function addHizamSabbaghJallumSources(put){
 put(ref('cadastre'),'بيت صبّاغ في عقار الجلّوم ٦٨١','جامعة براندنبورغ التقنية في كوتبوس–زنفتنبرغ، مشروع أرشيف حلب في المنفى',
  'https://www-docs.b-tu.de/middle-east-cooperation/public/20201109_Aleppo%20Plans/20200331_Plan%20of%20the%20Old%20City%20of%20Aleppo_References-Copyrights_BTU.pdf#page=8',
  'ص٦ من الملحق أ، وحدة VIII-5-2، العقار ٦٨١',
  'يسمي السجل العقار «بيت صباغ» في الجلّوم. ويسند رسمه إلى إعداد سنة ٢٠١٦م مبني على مادة لمديرية المدينة القديمة من مشروع إعادة التأهيل سنة ١٩٩٦م.','فهرس خرائط ومخططات معمارية');
 put(ref('project'),'منهج مخطط حلب القديمة ومصادر طبقاته','جامعة براندنبورغ التقنية في كوتبوس–زنفتنبرغ، أرشيف حلب في المنفى',
  'https://www.b-tu.de/middle-east-cooperation/research/research-projects/aleppo-archive-in-exile','متن التعريف بالخرائط العقارية ومساقط الأبنية',
  'يوضح المشروع اعتماد الخريطة الأساسية على الخرائط العقارية بين ١٩٢٨ و١٩٣١م وإضافة دراسات منشورة ومساقط من مشروع إعادة التأهيل. تُقرأ تسمية الدار مع تاريخ مرجعها المحدد في ملحق المخطط.','تعريف جامعي بالمصادر والمنهج');
 put(ref('restoration'),'شهادة صاحب دار من الصبّاغ على ترميم بيته العائلي','زوكا كرزون، دراسة عوامل إعادة تأهيل حلب القديمة، معهد دراسات الإسكان والتنمية الحضرية، روتردام، ٢٠٠٦م',
  thesis+'#page=59','ص٥٣، دراسة الحالة ٤٫٧، في دراسة حي باب قنسرين',
  'يعرّف النص صاحب المقابلة بكنية الصبّاغ العائلية وبعمله في مقاولات البناء، ويتتبع عودته من الحمدانية إلى دار أهله بعد وفاة أبيه وإصلاح الزخارف الحجرية في القاعة.','مقابلة منشورة في دراسة ميدانية');
 put(ref('jallum-neighborhood'),'الصبّاغ في ذاكرة سوق الجلّوم وبيوته','وفاء شربتجي، صحيفة الجماهير، ١٣ أيار ٢٠٢٣م',
  'https://jamahir.alwehda.gov.sy/?p=91062','فقرة عائلات الجلّوم، ووصف خان الدير',
  'يعد التقرير آل صبّاغ بين بيوت الجلّوم القديمة، ويذكر استعمال خان الدير لصباغة الأقمشة وطباعتها وغسيل الصوف في مرحلة من استعمالاته.','بحث صحفي في ذاكرة الحي');
 put(ref('mohsen-writing'),'محسن حزام يكتب عن حلب بعد زلزال شباط ٢٠٢٣م','محسن حزام، موقع حزب الاتحاد الاشتراكي العربي الديمقراطي في سورية',
  'https://ettihad-sy.com/'+encodeURIComponent('نداء-استغاثة-وكشف-حساب')+'/','سطر التوقيع وتاريخ النشر ومتن المقال',
  'يظهر اسم محسن حزام في سطر المؤلف. ويسجل المقال ملاحظاته على تقييم المباني المتضررة وإيواء السكان في حلب بعد الزلزال.','مقال موقّع وشهادة معاصرة');
}

const cadastreStory=section('بيت صبّاغ في الجلّوم بين الرسم العقاري وسيرة صالح أشرم',
 'يضع الملحق العقاري بيت صبّاغ في الوحدة VIII-5-2 من الجلّوم، برقم ٦٨١. ويرد في المجموعة نفسها مسقط تربة أحمد باشا على العقار ٦٦٣ ضمن نسيج باب قنسرين. يستند رسم الدار إلى عمل لمديرية المدينة القديمة في ١٩٩٦م وأعيد إعداده في ٢٠١٦م؛ أما الخرائط العقارية الأقدم فقاعدة رسم للمشروع، وتحتاج تسمية البيت في تلك الخرائط إلى شاهد من صفحاتها الأصلية. وتثبت ترجمة أدهم الجندي ولادة صالح صبّاغ أشرم في الجلّوم وتسمّي أحمد أبًا له. يوفر الرقم العقاري مفتاحًا لمقابلة حجج الدار مع الاسم واسم الأب. ويحتاج تعيين مقر الأسرة في الدار بعينها إلى حجة ملك أو إرث تسمّيها.',
 ref('cadastre'),ref('project'),salehSource,ref('jallum-neighborhood'));
const restorationStory=section('دار موروثة في دراسة باب قنسرين وشواهد حرفة الصباغة في الجلّوم',
 'تنقل زوكا كرزون مقابلة مع مقاول بناء من الصبّاغ عاد من الحمدانية إلى دار أهله بعد وفاة أبيه، وورث الدار مع إخوته وأخواته ثم شرع في شراء الحصص. ويذكر المصدر اتفاق الورثة على الإصلاح وشروط تقويم حصصهم، وتوثيق مديرية المدينة القديمة للدار، وعمل صاحبها في زخرفة القاعة الحجرية. يقع المثال ضمن دراسة باب قنسرين. وتحتفظ بطاقة العقار ٦٨١ برقم دار تحمل اسم صبّاغ في الجلّوم، بينما تذكر المقابلة اسم العائلة دون رقم العقار. ويصف تقرير وفاء شربتجي خان الدير في سياق حرفة الصباغة، وهو شاهد على تاريخ المهنة في الحي. لكل شاهد موضعه، وتظل مطابقة الدارين والصلات بين أصحابهما بحاجة إلى أصل المسح أو قيد بالأسماء.',
 ref('restoration'),ref('cadastre'),ref('jallum-neighborhood'));
const writingStory=section('محسن حزام في نص موقّع عن أحياء حلب بعد الزلزال',
 'في ٢٦ شباط ٢٠٢٣م نشر موقع حزب الاتحاد الاشتراكي العربي الديمقراطي مقالًا يحمل توقيع محسن حزام. يتناول النص معاينة المباني في حلب، وقرارات إخلائها، ومسألة تأمين السكن بعد الزلزال، ويذكر أمثلة عامة من الجميلية والحمدانية ومساكن هنانو. تتصل جهة النشر بهوية صاحب النشاط العام المعروفة من وثائق ٢٠٢٠م. وتفيد المقالة في تتبع موضوعات كتابته ومتابعته لشؤون حلب. يبقى ذكر محسن في نيسان ٢٠٠٣م أقدم شاهد حلبي مؤرخ بالاسم في الملف، وتحتاج صلته بمحمد هاني إلى وثيقة تسمّي الطرفين.',
 ref('mohsen-writing'),'family-hizam-sabbagh-deep-hizam-june-report');

export const sabbaghJallumReview={
 evidence:[cadastreStory,restorationStory],
 families:[bayt,builder],
 timeline:['١٩٩٦ و٢٠٠٦م','يرجع ملحق المخطط إلى رسم لبيت صبّاغ من مشروع التأهيل، وتحفظ دراسة ميدانية قصة دار عائلية لبيت يحمل الاسم نفسه.',ref('cadastre'),ref('restoration')],
};
export const hizamWritingReview={
 evidence:writingStory,
 timeline:['٢٦ شباط ٢٠٢٣م','محسن حزام يوقّع مقالًا عن المباني والإيواء في حلب بعد الزلزال.',ref('mohsen-writing')],
};

export function applyHizamSabbaghJallumFamilies(records,eras){
 addDocumentedFamily(records,eras,{
  id:bayt,name:'الصبّاغ، دار مسجلة في الجلّوم برقم ٦٨١',era:3,
  aliases:['بيت صباغ','دار الصبّاغ في الجلّوم','بيت الصباغ حلب','Bayt Sabbagh','681'],
  desc:'يفهرس مخطط حلب القديمة «بيت صباغ» في الجلّوم ويربط مسقطه بمشروع إعادة التأهيل سنة ١٩٩٦م.',
  witnesses:[witness(ref('cadastre'),'١٩٩٦م، تاريخ المرجع المعماري في ملحق المخطط','العقار ٦٨١ في الجلّوم، ضمن الوحدة VIII-5-2.')],
  history:[cadastreStory,restorationStory],relatedFamilies:[sabbagh,saleh,builder],related:['gates','hospital'],place:['south'],
  limits:'تثبت الإحالة اسم الدار وموضعها. وتظل الأسماء الفردية للمالكين والأجيال المقيمة فيها بحاجة إلى وثيقة عقارية تاريخية.',
 },edition);
 addDocumentedFamily(records,eras,{
  id:builder,name:'الصبّاغ، دار موروثة وترميم القاعة في حي باب قنسرين',era:3,
  aliases:['الصباغ مقاول بناء','دار مقاول من الصباغ','ترميم دار الصباغ','Sabbagh House','Zouka Karazoun'],
  desc:'تروي دراسة ميدانية قصة صاحب دار من الصبّاغ عاد إليها بعد وفاة والده وأعاد ترميم قاعتها.',
  witnesses:[witness(ref('restoration'),'٢٠٠٦م، نشر دراسة الحالة','يرجع الخبر إلى مقابلة مع مقاول من الصبّاغ، ويتناول الإرث وشراء الحصص وإصلاح الدار.')],
  history:[restorationStory],relatedFamilies:[sabbagh,bayt],place:['south'],occupation:['البناء','الترميم'],
  limits:'يقتصر اسم صاحب المقابلة في النص على لقب العائلة. ويتطلب وصل الدار بالعقار ٦٨١ شاهدًا يذكر رقمها أو يطابق مسقطها.',
 },edition);
 reviseFamily(records,sabbagh,{history:[cadastreStory,restorationStory],relatedFamilies:[bayt,builder]},edition);
 reviseFamily(records,saleh,{history:[cadastreStory],relatedFamilies:[bayt]},edition);
 const paper=witness(ref('mohsen-writing'),publication,'يحمل المقال اسم محسن حزام في سطر المؤلف ويتناول قضايا السكن بعد الزلزال في حلب.');
 for(const id of [hizam,mohsen])reviseFamily(records,id,{history:[writingStory],witnesses:[paper]},edition);
}
