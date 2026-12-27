import {addDocumentedFamily,reviseFamily,section,witness} from './family-documentary-review.mjs';

const edition='familyHizamSabbaghCairo';
const ref=key=>'family-hizam-sabbagh-cairo-'+key;
const hizam='hizam-aleppo-hizam-sabbagh-family';
const mohsen='hizam-mohsen-jamil-aleppo-family';
const sabbagh='sabbagh-family-aleppo';
const joseph='sabbagh-joseph-haber-cairo-family';
const sarina='sabbagh-sarina-kassin-toueg-cairo-family';
const qassin='kassin-aleppo-family';
const fullName='family-hizam-sabbagh-deep-hizam-june-report';
const committee='family-hizam-sabbagh-deep-hizam-july-report';
const earliestHizam='family-hizam-sabbagh-witnesses-hizam-2003';
const farhi='https://www.farhi.org/Documents/Un_itin%C3%A9raire_personel%2C_du_Caire_%C3%A0_New_York_par_Alain_Farhi.pdf';
const memoir='ألان فرحي، مسار شخصي من القاهرة إلى نيويورك، مجلة Généalo-J، العدد ١٤٨، كانون الأول ٢٠٢١م';

const sources=[
 ['court','تنازل يوسف صبّاغ عن متجر الأوبرا في القاهرة سنة ١٩٣٦م',
  'Journal des Tribunaux Mixtes، مركز الدراسات السكندرية، العدد ٢١٦٣، ١٥–١٦ كانون الثاني ١٩٣٧م',
  'https://pfe.cealex.org/diffusion/PFEWeb/pfe_044/PFE_044_281_w.pdf#page=36','ص٣٦، الإعلان 420-C-194، دفتر المحكمة المختلطة بالقاهرة X Com. 1873، ص١٤٥',
  'يسمّي الإعلان التاجر يوسف صبّاغ والمتنازل له رافائيل كوهين سيتيان، ويؤرخ عقد التنازل في ١ كانون الأول ١٩٣٦م وتثبيت تاريخه في ٤ منه وقيد الجرد في ٧ منه.',
  'إعلان قضائي معاصر مصوّر'],
 ['tree','والدا يوسف صبّاغ وزوجته فريدة قسّين وابنته سارينا',memoir,farhi+'#page=12',
  'ص٣٤–٣٥، ص١٢ من الملف، يمين شجرة نسب فرحي وطوّيق',
  'تسمي صورة الشجرة موسى هابر وراحيل تشيني كوهين والدي يوسف صبّاغ، وتربط يوسف وفريدة قسّين بابنتهما سارينا وزوجها موريس طوّيق. القراءة من الرسم المطبوع.',
  'شجرة أسرية منشورة'],
 ['joseph','مولد يوسف صبّاغ في حلب وعمله في متجر الأوبرا','ألان فرحي، Les Fleurs de l’Orient، بطاقة يوسف صبّاغ وفريدة قسّين',
  'https://www.farhi.org/wc06/wc06_397.html','مدخل Joseph Sabbagh، حقلا المولد والعمل',
  'تنسب البطاقة مولد يوسف إلى حلب في ٣ نيسان ١٨٩٠م، وتصف متجره في منطقة الأوبرا بالقاهرة. وتختلف عن الشجرة المطبوعة في اسم أم فريدة وسنة وفاة فريدة.',
  'بطاقة نسب استعادية'],
 ['haber','زواج موسى هابر وراحيل تشيني كوهين في حلب بحسب الفهرس الأسري','ألان فرحي، Les Fleurs de l’Orient، بطاقة Moussa Haber & Raquel Cheney Cohen',
  'https://www.farhi.org/wc42/wc42_287.html','موضع الزواج وتاريخه التقريبي وقائمة الأبناء',
  'يضع الفهرس الزواج في حلب نحو ١٨٨٠م ويذكر يوسف في قائمة الأبناء. وفي صورة الشجرة المطبوعة يخص التاريخ خانة الزواج، وتبقى وفاة موسى غير مؤرخة.',
  'بطاقة نسب استعادية'],
 ['migration','سارينا صبّاغ وموريس طوّيق بين حلب والقاهرة في الرواية الأسرية',
  'ألان فرحي، The Farhi Family in Egypt 1899–1967، ص٤',
  'https://www.farhi.org/Documents/The%20Farhi%20Family%20in%20Egypt%201899-1967.pdf#page=4','ص٤، وصف ارتباط الأسرتين وتعليق صورة الخطبة',
  'يقول المؤلف إن سارينا وموريس ولدا في مصر، وينسب أسلاف سارينا إلى حلب. ويؤرخ تعليق صورة الخطبة إلى ١٩٤٥م.',
  'رواية وصورة أسريتان منشورتان'],
];

export function addHizamSabbaghCairoSources(put){
 for(const [key,...fields] of sources)put(ref(key),...fields);
}

const court=section('يوسف صبّاغ في محكمة القاهرة المختلطة',
 'نشرت جريدة المحاكم المختلطة إعلانًا في ١٥–١٦ كانون الثاني ١٩٣٧م عن نقل ملكية متجر مستحضرات الأوبرا من التاجر يوسف صبّاغ إلى رافائيل كوهين سيتيان. عيّن الإعلان مكان المحل في شارع المغربي بالقاهرة وأورد رقم تثبيت العقد ٥٩٤٣. العقد مؤرخ في ١ كانون الأول ١٩٣٦م، وثُبّت تاريخه في ٤ منه، وسُجّل جرد التنازل في ٧ منه في الدفتر التجاري. تقرن بطاقة النسب يوسف الحلبي بمتجر في منطقة الأوبرا، فيقوى تعيين التاجر بالاسم والمكان والنشاط. وتبقى حلب واسم الأب من معلومات الرواية الأسرية.',
 ref('court'),ref('joseph'));

const pedigree=section('موسى هابر وراحيل كوهين ثم يوسف الذي يحمل لقب صبّاغ',
 'يضع رسم الشجرة المنشورة موسى هابر وراحيل تشيني كوهين في خانتي والدَي يوسف صبّاغ، ويذكر يوسُف هابر وبهية في الجيل السابق من جهة موسى. وفي خانة موسى يُقرأ الزواج نحو ١٨٨٠م، وتضعه البطاقة الإلكترونية في حلب. وتؤرخ خانة يوسف المولد في ٣ نيسان ١٨٩٠م والوفاة في ١٢ حزيران ١٩٦٩م، وتعيّن بطاقة فرحي حلب للمولد وبروكلين للوفاة. يُحفظ اختلاف اللقب بين الأب والابن كما يظهر في الشجرة. لم تذكر الوثائق المفحوصة متى بدأ يوسف باستعمال صبّاغ أو سبب ذلك.',
 ref('tree'),ref('haber'),ref('joseph'));

const marriage=section('فريدة قسّين وابنتها سارينا ومصاهرة طوّيق',
 'تضع صورة الشجرة فريدة قسّين إلى جانب زوجها يوسف صبّاغ، ومنهما تتفرع سارينا صبّاغ. يحدد الرسم مولد الابنة في ٣ آب ١٩٢٦م، ويضع زواجها من موريس طوّيق في ٣٠ كانون الأول ١٩٤٥م. ويسمي الأبَ سالم طوّيق والأمَّ هينينا نحمياس في فرع موريس. وتصف رواية فرحي مصر بلد مولد الزوجين، وحلب موطنًا لأسلاف سارينا. الرقم اليومي للزواج من خانة موريس في الشجرة، وصورة الخطبة مؤرخة بالسنة وحدها.',
 ref('tree'),ref('migration'),ref('joseph'));

const kassinComparison=section('فريدة بنت حاييم قسّين في شجرة فرحي',
 'تتفق صورة الشجرة وبطاقة فرحي الإلكترونية على حاييم قسّين أبًا لفريدة ويوسف صبّاغ زوجًا لها. وتسمّي الشجرة أمها سارينا دبّاح، بينما تسميها البطاقة سارينا منَشِه (Menashe). وفي الرسم وفاة فريدة في آب ١٩٤٩م، وفي البطاقة ٢٩ آب ١٩٤٨م. تعيين لقب الأم وسنة الوفاة يحتاج إلى سجل معاصر. وكذلك تحتاج صلة حاييم ببيت يهوذا وإلياهو ورفائيل قسّين إلى قيد نسبي.',
 ref('tree'),ref('joseph'));

const hizamEvidence=section('اسم جميل حزام في تقريرين وحدود التعرف على الجيل السابق',
 'تسمّي صفحة نيسان ٢٠٠٣م محسن حزام وتعين عمله العام في حلب. ويظهر الاسم الثلاثي محسن جميل حزام مع النسبة إلى مدينة حلب وسنة المولد ١٩٤٨م في تقريرين عن حزيران ٢٠٢٠م. يؤيد التقرير الثاني قراءة الاسم الثلاثي. وسنة ١٩٤٨م كما نُشرت خبرٌ عن مولده في مصدر لاحق، بينما ٢٣ نيسان ٢٠٠٣م تاريخ الصفحة الحلبية المعاصرة لذكره. ويأتي محمد هاني حزام في محاضر غرفة السياحة بسياق مهني منفصل. تحديد صلة بين الاسمين أو تتبع اسم جميل في جيل أسبق يتوقف على سجل يسميهما في سياق قرابة.',
 earliestHizam,fullName,committee,'family-hizam-sabbagh-hizam-minutes');

const cairoDate='١ كانون الأول ١٩٣٦م، تاريخ عقد تنازل يوسف صبّاغ';
const retrospectiveBirth='٣ نيسان ١٨٩٠م، مولد يوسف في حلب بحسب بطاقة النسب';
const sarinaBirth='٣ آب ١٩٢٦م، مولد سارينا في مصر بحسب الرسم والرواية الأسرية';
export const hizamCairoDossier={
 evidence:hizamEvidence,
 relation:['محسن جميل حزام في تقريرَي حزيران ٢٠٢٠م','يظهر الاسم الثلاثي مع النسبة إلى حلب في التقريرين، ويبقى تعيين جميل في جيل سابق متعلقًا بسجل يذكره على حدة.',fullName,committee],
};
export const sabbaghCairoDossier={
 evidence:[court,pedigree,marriage],
 relations:[
  ['موسى هابر وراحيل تشيني كوهين وابنهما يوسف صبّاغ','تضع الشجرة المنشورة يوسف تحت والديه بهذين اللقبين. ويسمي إعلان المحكمة يوسف صبّاغ في معاملته بالقاهرة.',ref('tree'),ref('court')],
  ['يوسف صبّاغ وفريدة قسّين وابنتهما سارينا','تعيّن الشجرة والدَي فريدة وزوج ابنتها سارينا، موريس طوّيق.',ref('tree'),ref('migration')],
 ],
 timeline:[
  ['نحو ١٨٨٠م ثم ١٨٩٠م','زواج موسى هابر وراحيل كوهين في حلب ومولد يوسف صبّاغ فيها بحسب فهرس فرحي الأسري.',ref('haber'),ref('joseph')],
  ['كانون الأول ١٩٣٦م','تنازل يوسف صبّاغ عن متجر الأوبرا في القاهرة، وحدد إعلان المحكمة اسم الطرفين ومرجع العقد والجرد.',ref('court')],
  ['٣٠ كانون الأول ١٩٤٥م','زواج سارينا بنت يوسف صبّاغ وفريدة قسّين من موريس طوّيق بحسب الشجرة المطبوعة.',ref('tree'),ref('migration')],
 ],
 families:[joseph,sarina],
};

export function applyHizamSabbaghCairoFamilies(records,eras){
 addDocumentedFamily(records,eras,{
  id:joseph,name:'الصبّاغ، يوسف بن موسى هابر بين حلب والقاهرة',era:3,
  aliases:['يوسف صباغ','جوزيف صباغ','Joseph Sabbagh','Moussa Haber','Raquel Cheney Cohen','Droguerie de l’Opéra'],
  desc:'تعيّن شجرة الأسرة والدَي يوسف صبّاغ وتذكر حلب لمولده في بطاقة النسب. ويسمّيه إعلان معاصر في تنازل عن متجر الأوبرا بالقاهرة سنة ١٩٣٦م.',
  witnesses:[witness(ref('court'),cairoDate,'أقدم وثيقة معاصرة عُثر عليها باسم يوسف صبّاغ لهذا الفرع. ونُشر الإعلان القضائي في كانون الثاني ١٩٣٧م.'),
   witness(ref('joseph'),retrospectiveBirth,'تذكر بطاقة النسب المولد في حلب وتحدد محل عمله في القاهرة، وهي رواية استعادية.')],
  history:[court,pedigree,marriage,kassinComparison],relatedFamilies:[sabbagh,sarina,qassin],occupation:['تجارة المستحضرات'],
  limits:'المطابقة بين صاحب المتجر وصاحب شجرة النسب مرجّحة باتفاق الاسم والنشاط والموضع. اسم الوالدين وموضع المولد من مواد الأسرة. صلته ببيوت صبّاغ الأخرى في حلب غير معيّنة.',
 },edition);
 addDocumentedFamily(records,eras,{
  id:sarina,name:'الصبّاغ وقسّين وطوّيق، سارينا بنت يوسف في القاهرة',era:3,
  aliases:['سارينا صباغ','سارينا الصباغ','موريس طويق','فريدة قسين','Sarina Sabbagh','Maurice Toueg','Farida Kassin'],
  desc:'تسمّي الشجرة المنشورة سارينا ابنة يوسف صبّاغ وفريدة قسّين، وتؤرخ مصاهرتها لموريس طوّيق سنة ١٩٤٥م. وترد حلب في رواية منشأ أسلافها.',
  witnesses:[witness(ref('migration'),'١٩٤٥م، تاريخ صورة الخطبة المنشورة','يعرّف المؤلف صاحبي الصورة باسم سارينا صبّاغ وموريس طوّيق.'),
   witness(ref('tree'),sarinaBirth,'المولد مقروء في صورة الشجرة، وتعيّن الرواية مصر مكانًا له.')],
  history:[marriage,pedigree,kassinComparison],relatedFamilies:[sabbagh,joseph,qassin],
  limits:'مصدر النسب شجرة أسريّة منشورة. وتؤرخ صورة الخطبة إلى ١٩٤٥م، بينما اليوم والشهر في تاريخ الزواج من خانة موريس في الشجرة.',
 },edition);
 reviseFamily(records,sabbagh,{history:[court,pedigree,marriage],relatedFamilies:[joseph,sarina]},edition);
 reviseFamily(records,qassin,{history:[kassinComparison],relatedFamilies:[joseph,sarina]},edition);
 for(const id of [hizam,mohsen])reviseFamily(records,id,{history:[hizamEvidence]},edition);
}
