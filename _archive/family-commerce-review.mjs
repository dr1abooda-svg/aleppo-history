import {section as h,witness as w} from './family-documentary-review.mjs';
import {archives,consulate,register,study} from './family-commerce-sources.mjs';
import {britishCommerceAdditions} from './family-commerce-merchants.mjs';
import {frenchCommerceAdditions} from './family-commerce-consular.mjs';

const merged={
 'march-merchant-aleppo-family':'march-commerce-aleppo-family',
 'hammond-aleppo-family':'hamond-commerce-aleppo-family',
 'clarke-consular-aleppo-family':'clarke-commerce-aleppo-family',
};
const merchantById=new Map(britishCommerceAdditions.map(profile=>[profile.id,profile]));

export const commerceAdditions=[
 ...britishCommerceAdditions.filter(profile=>!Object.values(merged).includes(profile.id)),
 ...frenchCommerceAdditions,
];

function merchantRevision(id){
 const {name,aliases,occupation,witnesses,history,limits,relatedFamilies}=merchantById.get(merged[id]);
 return {earliest:witnesses[0],aliases:[name,...aliases],occupation,witnesses,history,limits,relatedFamilies};
}

const local=archives.masters;
function translatorFamily(name,body){
 const earliest=w(local,'القرن الثامن عشر','يذكر بروس ماسترز '+name+' ضمن أسر حلب التي عمل بعض أفرادها في الترجمة للتجار الأوروبيين ثم نما نشاطها في التجارة.');
 return {earliest,occupation:['التجارة','الترجمة'],history:[h('من أخبار الترجمة إلى وثائق الأسرة',body,local)],
  limits:'هذا التاريخ إطار لنشاط الاسم في دراسة المدينة. وتضبط الوثائق المؤرخة أدناه أسماء أصحابها وأعمالهم، وتستلزم القرابة بين الأسماء المتشابهة قرائن إضافية.'};
}

export const commerceCorrections={
 'march-merchant-aleppo-family':merchantRevision('march-merchant-aleppo-family'),
 'hammond-aleppo-family':merchantRevision('hammond-aleppo-family'),
 'clarke-consular-aleppo-family':{
  ...merchantRevision('clarke-consular-aleppo-family'),
  history:[h('جون تاجر وويليام قنصل','أقدم قيد حلبي للقب Clarke هنا إذن باسم جون في A152 سنة ١٧٣٣م. ويفرد ملحق التجار ذكرًا لويليام كلارك قنصلًا سنة ١٧٦٨م، ويؤرخ وفاته في حلب في تموز ١٧٦٩م. دفتر الإذن وقيد الوظيفة يعرّفان شخصين باسمين أولين مختلفين.',register(35),'family-aleppo-trade-register-271')],
  limits:'تجمع البطاقة الشاهدين تحت رسم اللقب في فهرس المدينة. يبقى تحديد القرابة بين جون وويليام بحاجة إلى سجل يربطهما.'},
 'dallal-literary-family':translatorFamily('الدلّال','يضع ماسترز اسم الدلّال بين بيوت الترجمة والتجارة التي ظهرت في اقتصاد القرن الثامن عشر. ويعيّن ملف الدلّال الأدبي أفرادًا موثقين في القرن التالي، منهم جبرائيل وعبد الله. يخص كل شاهد زمنه والأشخاص الذين يسمّيهم.'),
 'hawwa-waqf-family':translatorFamily('حوّا','يظهر اسم حوّا في وصف بيوت الترجمة والتجارة في القرن الثامن عشر. ويقدم الوقف شاهدًا آخر يذكر نصر الله ولد أنطون حوّا بالاسم. ويجعل اختلاف نوعَي المصدر من الممكن تتبع الاسم في نطاقَي العمل والوقف.'),
 'ghadban-waqf-family':translatorFamily('غضبان','يسمّي ماسترز آل غضبان ضمن البيوت التي استفاد بعض أفرادها من الترجمة للتجار الأوروبيين لتطوير تجارتها. ويعود في الوقف المذكور أدناه اسم نعوم بن أنطون غضبان. يضيف الشاهد الاقتصادي سياقًا أقدم للاسم في المدينة.'),
 'qassab-waqf-family':{
  relatedFamilies:['qassab-translators-aleppo-family'],
  history:[h('بيت آخر باسم القصّاب في تأريخ التجارة','يذكر بروس ماسترز بيتًا باسم القصّاب من بيوت الترجمة والتجارة في القرن الثامن عشر. وقيد الوقف هو الشاهد المؤرخ على الأشخاص المسمّين في هذه البطاقة. وتتيح الإحالة مقارنة الاسمين، وتظل صلة الفرعين بحاجة إلى مصدر يبيّنها.',local)]},
 'radcliffe-merchant-aleppo-family':{
  earliest:w(study(227),'١٧٠٦م','يدرج جدول الدراسة رالف رادكليف في أعمال حلب في ١٧٠٦م. ويؤرّخ قيد شركة المشرق انتسابه في ٢٤ تشرين الأول من العام نفسه، من دون اسم المدينة في ذلك السطر.'),
  witnesses:[w(study(227),'١٧٢٠م','يضع جدول الأسرة آرثر في عضوية حلب، وفي وكالة البيت التجارية التي استمر عمله فيها حتى نحو ١٧٦٠م.')],
  aliases:['رالف رادكليف','إدوارد رادكليف','جورج رادكليف','جون رادكليف'],
  relatedFamilies:['fawkener-commerce-aleppo-family','stratton-merchant-aleppo-family','beverley-commerce-aleppo-family','lupart-commerce-aleppo-family','pullinger-aleppo-family','bridger-aleppo-family'],
  history:[h('رالف وأجيال الوكالة الحلبية','تقرأ الدراسة قيد رالف سنة ١٧٠٦م في سياق نمو أعمال أسرته في حلب. ثم تميّز تواريخ الأذون التي تصرّح بحلب لإدوارد وجورج وجون عن تاريخ عضوية آرثر. وتكشف ملفات الوكالة أسماء وكلاء من خارج الأسرة، منهم تشارلز بيفرلي وبيتر لوبارت.',study(227),register(33),study(316))],
  limits:'سنة ١٧٠٦م شاهد من قراءة الدراسة لقيد رالف. وأقدم إذن مستقل يسمّي حلب صراحة في الشواهد المعروضة هو إذن إدوارد في ١٧١١م.'},
 'stratton-merchant-aleppo-family':{
  earliest:w(study(226),'١٧٢٦م، بحسب جدول الدراسة','يسجّل الجدول إذن ريتشارد ستراتون إلى حلب، ويذكر وكالته التجارية لبيت رادكليف.'),
  witnesses:[w(study(311),'١٨–٢٩ آذار ١٧٣٤م','مراسلة في أوراق رادكليف بهرتفوردشاير، DE/R/B226/2B، بشأن الفوائد وأحوال التجارة.')],
  relatedFamilies:['radcliffe-merchant-aleppo-family','hammond-aleppo-family'],
  history:[h('تجارة الحرير والمراسلات إلى رادكليف','ترصد الدراسة عمل ريتشارد وكيلا لرادكليف، وتوثّق مراسلاته إليه عن أسعار الفائدة وحال السوق. وتأتي الشراكة مع هاموند في مرحلة تالية من نشاطه الحلبي.',study(226),study(311),'family-aleppo-trade-register-274')]},
 'frye-merchant-aleppo-family':{
  earliest:w(study(444),'١٦٩٩م','يظهر تشارلز فراي برخصة لإزمير، وترد حلب في خانة مركز التجارة.'),
  aliases:['تشارلز فراي'],relatedFamilies:['mitford-merchant-aleppo-family','free-merchant-aleppo-family'],
  history:[h('تشارلز فراي وقيد أسبق من الشراكة','يفهرس الملحق تشارلز فراي في أواخر القرن السابع عشر، مع إذن لإزمير وصلة تجارية بحلب. وتأتي بعد ذلك شهادة منفصلة عن الشراكة الحلبية التي حفظت اسم فراي مع ميتْفورد.',study(444),'family-aleppo-trade-register-272')],
  limits:'ترجع سنة ١٦٩٩م إلى صلة تشارلز بالسوق في تصنيف الدراسة. وتظل القرابة بينه وبين أصحاب الشركة الحلبية اللاحقة بحاجة إلى وثائق تُعيّنها.'},
 'chitty-aleppo-family':{
  aliases:['جاكوب تشِتّي'],relatedFamilies:['free-merchant-aleppo-family','fitzhugh-aleppo-family'],
  witnesses:[w(study(317),'١٧٤٨م','يورد الجدول جاكوب تشِتّي ضمن أعضاء الشركة المسجلين بحلب، في سياق التجارة والشحن مع إسكندرونة.')],
  history:[h('جوزايا في حسابات الشراكة وجاكوب في سجل النقل','يضع ملحق ستاركي جوزايا في التجارة مع جون فري، ويذكر جاكوب في تدريب وليام فتزهيو. وتضيف دراسة برمنغهام قيد عضوية جاكوب في ١٧٤٨م، وتذكر التجارة وملكية السفن ضمن عمله.',study(317),'family-aleppo-trade-register-271')]},
 'free-merchant-aleppo-family':{
  earliest:w(register(35),'٧ حزيران ١٧٤٣م','رخصة جون فري بالتجارة في حلب، A177.'),
  witnesses:[w(register(37),'٢١ نيسان ١٧٥٨م','ترخيص باسم ناثانيال فري إلى حلب، B25.')],
  aliases:['شيرمان فري','ناثانيال فري'],relatedFamilies:['chitty-aleppo-family','hyde-commerce-aleppo-family','bridger-aleppo-family'],
  history:[h('من إذن جون إلى شراكتَي تشِتّي وهايد','يقدم قيد ١٧٤٣م تاريخًا مضبوطًا لإذن جون قبل شراكته مع جوزايا تشِتّي. وتعرض دراسة برمنغهام شركة أخرى شهدت مشاركة هربرت هايد وشيرمان فري. ويضيف ترخيص ناثانيال شاهدًا ثالثًا باللقب نفسه لاختبار شبكة الأسماء.',register(35),register(37),study(312),'family-aleppo-trade-register-272')],
  limits:'تتعلق قيود التجارة بالأفراد المسمّين، وتختلف وظيفتها عن وثيقة عائلية تضبط القرابة بينهم.'},
 'preston-consular-aleppo-family':{
  earliest:w(register(37),'١٢ آذار ١٧٦٥م','إذن هنري بريستون بالتجارة في حلب في B25.'),
  occupation:['التجارة'],history:[h('التجارة قبل الوكالة القنصلية','يثبت سجل الشركة رخصة هنري قبل أن يرد نائبًا للقنصل في ١٧٦٦م. ويسمح الفصل بين التاريخين بتمييز مرحلة الإذن التجاري من الخدمة في مكتب القنصلية.',register(37),'family-aleppo-trade-register-273')]},
 'lansdown-aleppo-family':{
  aliases:['Landsdown'],witnesses:[w(register(37),'٣١ آذار ١٧٥٧م','إذن توماس بالتجارة في حلب، بالرسم Landsdown، في B25.')],
  occupation:['الملاحة'],history:[h('اختلاف هجاء الاسم والعمل بين المرافئ','ترده دراسة الشركة وكيلاً في حلب ومالكًا لسفن في جدول ١٧٥٧م، وتضع إسكندرونة واللاذقية وإزمير ضمن دوائر نشاطه. ويضيف إذنه الحلبي في العام نفسه هجاء Landsdown إلى بطاقة توماس.',study(344),register(37))]},
 'pullinger-aleppo-family':{
  witnesses:[w(register(34),'١٩ تموز ١٧٢٦م','إذن آرثر بولينغر بالتجارة في حلب، A127.')],
  relatedFamilies:['radcliffe-merchant-aleppo-family','march-merchant-aleppo-family'],
  history:[h('الإقامة الأولى والإذن اللاحق','يؤرخ ملحق ستاركي الإقامة بدءًا من ١٧٢٥م. وفي سجل شركة المشرق وثيقة أخرى من تموز ١٧٢٦م تعطيه إذنًا تجاريًا لحلب. ويقرن جدول برمنغهام دوره التجاري بوكالة رادكليف ويذكر إسكندرونة واللاذقية في دائرة أعماله.',register(34),study(316),'family-aleppo-trade-register-273')]},
 'bridger-aleppo-family':{
  relatedFamilies:['free-merchant-aleppo-family','radcliffe-merchant-aleppo-family'],
  history:[h('وكالة رادكليف الأخيرة في حلب','يضعه جدول شركة المشرق بحلب منذ سنة ١٧٥٤م، ويصفه بآخر وكلاء رادكليف في المدينة. ويقرن ملحق ستاركي عمله أيضًا بانتقال أعمال جون فري إليه بعد وفاة فري في ١٧٥٥م.',study(343),'family-aleppo-trade-register-272')]},
 'de-lane-aleppo-family':{
  aliases:['فرانسوا دو لان','François de Lane'],
  witnesses:[w(archives.deputies,'٢٩ كانون الثاني ١٧٤٢م','وفاة ليون دو لان كما يسجلها فهرس المراسلات.'),w(archives.deputies,'١ تشرين الأول ١٧٤٥م','تعيين فرانسوا دو لان في قنصلية حلب.')],
  relatedFamilies:['taupin-consular-aleppo-family','routier-consular-aleppo-family','arazy-consular-aleppo-family'],
  history:[h('الاسمان في فهرس نانت','يسمي الأرشيف الفرنسي ليون ويؤرخ وفاته في ١٧٤٢م. ويسمي القنصل المعيّن في ١٧٤٥م فرانسوا، ويعطي اليوم والشهر. وتبقى قراءة «فرنسواز» في ملحق ستاركي شاهدًا على اختلاف النقل، مع ضبط الصيغة على ما في الفهرس الدبلوماسي.',archives.deputies,'family-aleppo-trade-register-274')]},
 'de-perdriau-aleppo-family':{
  aliases:['بيترو دو بيردريو','Petro de Perdriau'],
  witnesses:[w(consulate(2),'١٣ حزيران ١٧٦٩م','التعيين الصريح لبيترو دو بيردريو قنصلًا في حلب، في الملف ١١.')],
  relatedFamilies:['thomas-consular-aleppo-family','belleville-consular-aleppo-family','ame-consular-aleppo-family'],
  history:[h('تاريخ التعيين في الفهرس الفرنسي','يذكر فهرس نانت وفاة القنصل بيير توما في كانون الثاني ١٧٦٩م، ثم إدارة بيلفيل المؤقتة، ثم تعيين بيترو في حزيران. ويخص تاريخ ١٧٦٨م الوارد في ملحق ستاركي بداية المدة التي يعطيها ذلك المرجع.',consulate(2),'family-aleppo-trade-register-275')],
  limits:'يرد عام ١٧٦٨م في ملحق ستاركي. ويضبط فهرس المراسلات تاريخ قرار التعيين في ١٧٦٩م.'},
 'picciotto-aleppo-merchant-family':{
  witnesses:[w(consulate(3),'شباط ١٨٢٨م','ذكر بيتشوتو بصفته قنصل هولندا والقائم بمصالح فرنسا بعد انقطاع العلاقات.'),w(consulate(6),'١٨٦٧–١٨٧٤م','يشير الملف ١٠٢ إلى قضية بيتشوتو، قنصل النمسا.')],
  history:[h('مهام باسم بيتشوتو في سجلات نانت','يسجل الأرشيف انتقال رعاية المصالح الفرنسية إلى بيتشوتو بصفته قنصل هولندا في مرحلة ١٨٢٨م. ويذكر ملف مختلف بيتشوتو قنصل النمسا في مراسلات ١٨٦٧–١٨٧٤م. وتعين كل إحالة زمن الوظيفة والجهة التي كانت تُمثلها.',consulate(3),consulate(6))]},
 'altaras-aleppo-merchant-family':{
  witnesses:[w(consulate(5),'١٨٩٣–١٩٠٧م','الملف ٩٤ في فهرس قنصلية حلب مخصص لقضية ألطراس في المدينة.')],
  history:[h('ملف بتسمية صريحة في أرشيف حلب','يضاف إلى شاهد ألطراس التجاري في القرن التاسع عشر ملف قنصلي يتابع قضية بالاسم نفسه بين ١٨٩٣ و١٩٠٧م. ويبيّن الفهرس نطاق الملف ورقمه، وقراءة وثائقه هي الخطوة التالية لضبط الأشخاص وموضوع المراسلات.',consulate(5))]},
 'suyufi-waqf-family':{
  relatedFamilies:['siouffi-consular-aleppo-family'],
  history:[h('اسم قريب الرسم في مراسلات القنصلية','يرد Siouffi في فهرس القنصلية في ١٨٧٨م بصفة ترجمان وكاتب قائم بالأعمال. ويحفظ هذا المدخل الإحالة للمقارنة مع اسم السيوفي الوارد في الوقف. تتطلب مطابقة الشخص أو الفرع دليلًا يجمع الرسمين.',consulate(4))]},
};
