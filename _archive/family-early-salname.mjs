import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {addDocumentedFamily,reviseFamily,section,unique,witness} from './family-documentary-review.mjs';

const {judges,offices}=JSON.parse(readFileSync(new URL('family-early-salname-evidence.json',import.meta.url),'utf8'));
const digits=value=>String(value).replace(/[0-9]/g,digit=>'٠١٢٣٤٥٦٧٨٩'[digit]);
const isam='https://isamveri.org/pdfsal/indir.php?kodno=';
const archiveIndex='https://isamveri.org/salname/sayilar.php?sidno=D02458';
const editions={
 1302:{code:'D02458130200000014',name:'العدد الرابع عشر',date:'١٣٠٢هـ / ١٨٨٤–١٨٨٥م، سنة السالنامة'},
 1308:{code:'D02458130800000019',name:'العدد التاسع عشر',date:'١٣٠٨هـ / ١٨٩٠–١٨٩١م، سنة السالنامة'},
};
const pageOf=(year,page)=>year===1308?page+12:page>=194?page+10:page;
const sourceFor=(year,page)=>'family-salname-'+year+'-p'+page;
const authorFor=year=>'مطبعة ولاية حلب، سالنامة ولاية حلب، '+editions[year].name+'، '+digits(year)+'هـ؛ نسخة مكتبة إسام';
const consular=row=>row.year===1308?row.page>=119:row.page>=194;
const officeDescription=row=>consular(row)?'التمثيل القنصلي في حلب':row.office+' في حلب';
const judgeScope='تشير التواريخ إلى قيود القضاء في المصادر المرفقة. يستعيد جدول السالنامة تعيينات من قرون سابقة، وتُذكر الفروق مع السجل المخطوط حيث تظهر. تحتاج صلة النسب بين حاملي اللقب إلى وثيقة تصرّح بها.';
const officeScope='تؤرّخ القوائم حضور أصحاب الأسماء في الوظائف المسماة. وتُثبت القرابة عند التصريح بها في المصدر.';
const tuba='https://tuba.gov.tr/files/yayinlar/tibkm-serisi/TUBA-978-625-6110-07-6.pdf';
const extraSources={
 'family-salname-judges-bostan-manuscript':[
  'بوستان زاده وقضاء حلب في مجموع سلسلة العلماء','أكمل الدين إحسان أوغلو، الأكاديمية التركية للعلوم، ٢٠٢٤م',
  tuba+'#page=71','ص ٧٠ المطبوعة، إحالة إلى الورقتين ٢٠٥أ–ب و٢٣١ب',
  'يستند المؤلف إلى ملاحظات مصطفى بوستان زاده وتعليق ابن أخيه يحيى لتعيين صاحب الخط ومرّتي توليه قضاء حلب.',
 ],
 'family-salname-judges-ulema-102':[
  'قضاة حلب الأوائل في مخطوط سلسلة العلماء','أكمل الدين إحسان أوغلو، الأكاديمية التركية للعلوم، ٢٠٢٤م',
  tuba+'#page=103','ص ١٠٢ المطبوعة، قائمة قضاة حلب، الورقة ٢٠٥أ من مخطوط مجموعة أسعد أفندي',
  'يعرض الملحق قراءة لقائمة مخطوطة من قضاة حلب في القرن العاشر الهجري. وتسمح بمقابلة الألقاب والسنوات مع الجدول الذي نشرته السالنامة بعد قرون.',
 ],
 'family-salname-judges-ulema-103':[
  'تتمة قضاة حلب في مخطوط سلسلة العلماء','أكمل الدين إحسان أوغلو، الأكاديمية التركية للعلوم، ٢٠٢٤م',
  tuba+'#page=104','ص ١٠٣ المطبوعة، تتمة قائمة قضاة حلب، الورقتان ٢٠٥أ–ب',
  'يرتب الملحق قضاة حلب وفق المخطوط، ويذكر التعيين للمرة الثانية في بعض المواضع ويحفظ صيغة الاسم الوظيفي أو اللقب.',
 ],
 'family-salname-judges-beyazi-bio':[
  'أحمد بياضي زاده في الموسوعة الإسلامية التركية','أحمد زكي إزغور وإلياس جلبي، موسوعة وقف الديانة التركي، ١٩٩٢م',
  'https://islamansiklopedisi.org.tr/beyazizade-ahmed-efendi','سيرة أحمد بياضي زاده، فقرتا النسب والوظائف',
  'تثبت الترجمة اسم أبيه حسن بياضي البوسنوي وتعرض انتقالات أحمد في التدريس والقضاء، ومنها قضاء حلب.',
 ],
 'family-salname-judges-uryani-bio':[
  'أحمد أسعد العرياني زاده وأبوه محمد سعيد','ش. طوفان بوزبنار، موسوعة وقف الديانة التركي، ١٩٩٥م',
  'https://islamansiklopedisi.org.tr/esad-efendi-uryanizade','ترجمة أحمد أسعد العرياني زاده، فقرة الأسرة وخدمة القضاء',
  'تعرّف الترجمة بمحمد سعيد والد أحمد أسعد، وتذكر ملازمة الابن أباه ونيابته عنه في قضاء حلب ومدن أخرى.',
 ],
 'family-salname-der-markarian-school':[
  'كيفورك دير ماركاريان وجمعية روبينيان في حلب','جنيفر مانوكيان، Middle Eastern Studies، المجلد ٥٩، العدد ٣، ٢٠٢٣م',
  'https://doi.org/10.1080/00263206.2022.2109627','باب جمعية روبينيان للأطفال الناطقين بالعربية في حلب',
  'تعرض الدراسة إنشاء الجمعية في سنة ١٨٤٦م ودور الكاهن والإداري كيفورك دير ماركاريان في أبرشية حلب الأرمنية الرسولية.',
 ],
 'family-salname-der-markarian-dragoman':[
  'نيكوغوص دير ماركاريان في وثائق القنصلية البريطانية','سليم دير ماركار، دراسة عن مترجم القنصلية البريطانية في حلب',
  'https://www.academia.edu/18166465/La_spoliation_de_Nigoghos_Der_Markarian_drogman_du_consulat_dAngleterre_%C3%A0_Alep_1884_1887',
  'الدراسة المعنونة La spoliation de Nigoghos Der Markarian، الفترة ١٨٨٤–١٨٨٧م',
  'تسمّي الدراسة نيكوغوص دير ماركاريان مترجمًا لدى قنصلية بريطانيا في حلب في الفترة التي يغطيها عدد السالنامة ١٣٠٢هـ.',
 ],
 'family-salname-luschan-letters-1883':[
  'بوبولاني وهندرسون في رسائل رحلة فيليكس فون لوشان','هوبرت د. تسيمِتي، أعمال ندوة تاريخ ميلشتات، تحرير فرانتس نيكولاش، ٢٠١٦م',
  'https://www.stiftsmuseum.at/wp-content/uploads/2021/03/Tagungsbericht-2015.pdf#page=87',
  'ص ٨٧ من ملف الأعمال، رسائل الرحلة إلى حلب سنة ١٨٨٣م، والحاشية ٦٠',
  'تعرض الدراسة وصف لوشان لضيافة بونافنتورا بوبولاني في حلب وتورد اسم القنصل باتريك هندرسون وتاريخ بدء خدمته.',
 ],
 'family-salname-henderson-gazette-1888':[
  'انتقال القنصل باتريك هندرسون من حلب إلى قادس','وزارة الخارجية البريطانية، The London Gazette، ١ أيار ١٨٨٨م',
  'https://www.thegazette.co.uk/London/issue/25812/page/2466/data.pdf',
  'العدد ٢٥٨١٢، ص ٢٤٦٦، قيد وزارة الخارجية بتاريخ ١ نيسان ١٨٨٨م',
  'يسمي القرار باتريك هندرسون قنصل بريطانيا في حلب عند تعيينه في قادس. يفيد في تعيين الاسم ومقابلته برسم السالنامة.',
 ],
};

export function addEarlySalnameSources(put){
 put('family-salname-early-guide','سالنامتا حلب ١٣٠٢هـ و١٣٠٨هـ وسجل القضاة','مطبعة ولاية حلب؛ نسخ مكتبة مركز البحوث الإسلامية',
  archiveIndex,'سلسلة Haleb Vilayeti Salnâmesi، رقم D02458 في مكتبة إسام',
  'تضم سالنامة ١٣٠٢هـ جدولًا يستعيد تعيينات قضاة حلب من سنة ٩٢٢هـ، إلى جانب جداول الوظائف والمحاكم والقنصليات. وتعيد سالنامة ١٣٠٨هـ تسمية عاملين في عدة قنصليات بحلب. توثّق كل بطاقة الصفحة المطبوعة وموضعها في الملف.','سالنامة');
 const pages=new Map();
 for(const row of [...judges,...offices]){
  const id=sourceFor(row.year,row.page);
  if(!pages.has(id))pages.set(id,{year:row.year,page:row.page,topics:new Set()});
  pages.get(id).topics.add(row.office?officeDescription(row):'قضاة حلب في السجل التاريخي');
 }
 for(const [id,{year,page,topics}] of pages){
  const collection=editions[year];
  const title=[...topics].join('، ');
  put(id,title+'، ص '+digits(page)+' من سالنامة '+digits(year)+'هـ',authorFor(year),
   isam+collection.code+'#page='+pageOf(year,page),
   'ص '+digits(page)+' المطبوعة؛ صفحة '+digits(pageOf(year,page))+' في ملف مكتبة إسام',
   page>=83&&page<=96&&year===1302?'جدول من تولّى قضاء حلب في العصر العثماني. يسجل الجدول سنوات بإزاء بعض الأسماء، وقد يصرّح في صيغة الاسم بالأبوة أو المصاهرة أو الحفيد.':
    'قيود عمل في سجل مدينة حلب. تبيّن الصفحة ترتيب الأسماء داخل الجهة ووظيفة كل من سمّته.', 'سالنامة');
 }
 for(const [id,metadata] of Object.entries(extraSources))put(id,...metadata,'دراسة ووثائق');
}

const additional={
 'bostan-zade':{
  aliases:['Bostanzâde','Bostanzade Mustafa Efendi','مصطفى بن بستان'],
  ref:'family-salname-judges-bostan-manuscript',date:'٩٨٦هـ، أول ولاية على حلب بحسب دراسة المخطوط',earliest:true,
  heading:'أسماء بوستان زاده ومرّتا تولّي مصطفى القضاء',
  text:'يعيّن أكمل الدين إحسان أوغلو مصطفى بوستان زاده ابن بستان أفندي من حاشية كتبها يحيى بوستان زاده وسمّى فيها مصطفى عمّه. ويؤرخ قضاء مصطفى لحلب في ٩٨٦هـ ثم في ٩٩٠هـ، وبينهما قضاء دمشق. وتورد السالنامة المتأخرة قيدًا مختلف التاريخ باسم مصطفى، كما تذكر محمدًا وأحمد من حملة اللقب. اعتمدت البطاقة تاريخ الولاية المعيّن في دراسة المخطوط وشاهد القرابة الذي تنقله.',
  also:['family-salname-judges-ulema-103'],
 },
 'beyazi-zade':{
  aliases:['Beyâzîzâde','Beyazizade Ahmed Efendi'],
  ref:'family-salname-judges-beyazi-bio',date:'القرن الحادي عشر الهجري، ترجمة أحمد بياضي زاده',
  heading:'أحمد بياضي زاده وقضاء حلب',
  text:'تسمي الموسوعة التركية حسن بياضي البوسنوي والد أحمد بياضي زاده، وتذكر تدريسه قبل توليه القضاء في حلب وبورصة ومكة وإسطنبول. وتذكر مناظرات بينه وبين مفتي حلب الكواكبي. ويورد سجل السالنامة في قيد آخر أحمد أفندي المسمى بصهر بياضي زاده، وتحفظ البطاقة صيغة المصاهرة الواردة في ذلك القيد.',
 },
 'uryani-biography-aleppo-family':{
  aliases:['Uryânîzâde','Uryanizade Ahmed Esad'],
  ref:'family-salname-judges-uryani-bio',date:'قبل ١٢٦٤هـ، في ترجمة الأب والابن',
  heading:'محمد سعيد العرياني وابنه أحمد أسعد',
  text:'تذكر ترجمة أحمد أسعد العرياني زاده أنه ابن محمد سعيد. رافق أحمد أباه أثناء توليه القضاء في حلب، وناب عنه كما فعل في مراكز قضائية أخرى. ويورد سجل القضاة محمد سعيد في سنة ١٢٥١هـ ويضم قيدًا سابقًا لمحمد وحيد باللقب نفسه.',
 },
 'der-markarian-aleppo-family':{
  aliases:['Kevork Der Markarian','كيفورك دير ماركاريان','نيكوغوص دير مارقار'],
  ref:'family-salname-der-markarian-school',date:'١٨٤٦م، تأسيس جمعية روبينيان في حلب',earliest:true,
  heading:'عمل دير ماركاريان في التعليم والترجمة',
  text:'تؤرخ جنيفر مانوكيان تأسيس جمعية روبينيان في حلب سنة ١٨٤٦م، وتسمّي الكاهن كيفورك دير ماركاريان مؤسسها. وبعد ذلك تسجل سالنامة ١٣٠٢هـ نيكوغوص دير مارقار مترجمًا ثانيًا في مكتب باتريك هندرسون. ويعود نيكوغوص في السالنامات التالية وفي دراسة تتناول وثائقه القنصلية بين ١٨٨٤ و١٨٨٧م. تحفظ البطاقة سيرة كل فرد مع المصدر الذي يسميه.',
  also:['family-salname-der-markarian-dragoman'],
 },
 'popolani-late-ottoman-family':{
  label:'بوبولاني',aliases:['Bonaventura Popolani','بونافنتورا بوبولاني'],
  ref:'family-salname-luschan-letters-1883',date:'١٨٨٣م، رسائل زيارة فيليكس فون لوشان إلى حلب',earliest:true,
  heading:'بوبولاني في المراسلات قبل دليل التجارة',
  text:'أقام لوشان في بيت بونافنتورا بوبولاني أثناء رحلته إلى حلب سنة ١٨٨٣م. وتعرض دراسة الرسائل وصف إقامته، ومساعدة مضيفه في الترجمة والوساطة. وتذكر أن بوبولاني تزوج امرأة عربية وأن الفرنسية كانت لغة الحديث في البيت. ويظهر الرجل نفسه في باب الخردوات في الدليل التجاري لسنة ١٨٩١م.',
 },
 'henderson-consular':{
  aliases:['Patrick Henderson','باتريك هندرسون'],
  ref:'family-salname-luschan-letters-1883',date:'٣ أيلول ١٨٧٧م، بدء عمله في قنصلية حلب بحسب الدراسة',earliest:true,
  heading:'هندرسون في القنصلية البريطانية بحلب',
  text:'تؤرخ دراسة رسائل لوشان بدء عمل باتريك هندرسون قنصلًا في حلب في ٣ أيلول ١٨٧٧م. وتسمي سالنامة ١٣٠٢هـ ثلاثة مترجمين في مكتبه هم عبد الله ثابت ونيكوغوص دير مارقار والمنشي عبّود. وجاء في جريدة لندن الرسمية أنه كان قنصلًا في حلب عند تعيينه للعمل في قادس في نيسان ١٨٨٨م.',
  also:['family-salname-henderson-gazette-1888'],
 },
 'araktangi-consular':{aliases:['عَرَقتنجي','أرقتنجي','Aractingi','Araktingi','Gabriel Araktingi']},
 'vitto-late-ottoman-family':{aliases:['Enrico Vitto','إنريكو فيتو']},
 'setian-consular':{aliases:['Setian','Setyan']},
 'savaides-late-ottoman-family':{aliases:['Dimitraki Savaides']},
 'comlekci-zade':{aliases:['Çömlekçizâde','جوملكجي زاده','چوملكچى زاده']},
 'taskopri-zade':{aliases:['Taşköprizâde','طاشكوپري زاده']},
 'ussaki-zade':{aliases:['Uşşâkîzâde','عشاقي زاده']},
 'fenari-zade':{aliases:['Fenârîzâde']},
 'gelenbevi-zade':{aliases:['Gelenbevîzâde']},
 'janno-consular':{aliases:['جنّو','فتحلله جنو']},
};

const manuscriptNames=[
 ['taskopri-zade','طاشكبري زاده',102,925,'مصلح الدين الطاشكبري في قائمة قضاة حلب','يربط المخطوط مصلح الدين الطاشكبري بقضاء حلب سنة ٩٢٥هـ. وبعده بثمانين سنة تذكر سالنامة حلب كمال أفندي طاشكبري زاده في القائمة التاريخية للقضاة.','Taşköprî'],
 ['mimar-zade-qadi','معمار زاده في سجل القضاة',102,929,'اسم معمار زاده في قضاء حلب','يقع معمار زاده في صدر القائمة المخطوطة لقضاة حلب إلى جانب ٩٢٩هـ. وتتكرر صيغة معمار زاده بعد ذكر عبد الله چلبي، دون كتابة الاسم الشخصي بجانب اللقب.','Mi‘mârzâde'],
 ['ummu-veled-zade','أم ولد زاده',102,939,'قيود أم ولد زاده في قضاء حلب','يسمي المخطوط عبد العزيز چلبي أم ولد زاده في قضاء حلب سنة ٩٣٩هـ. ويورد بعد ذلك اسم أم ولد زاده في قيد سنة ٩٨٠هـ، دون اسم شخصي في القيد الثاني.','Ümmüveledzâde'],
 ['celal-zade-qadi','جلال زاده في سجل القضاة',102,951,'صالح چلبي جلال زاده في قائمة قضاة حلب','يضع المخطوط صالح چلبي جلال زاده بجانب سنة ٩٥١هـ ضمن قضاة حلب، في سلسلة تسجل أيضًا قضاة دمشق بأسماء ومواعيد مستقلة.','Celâlzâde Salih Çelebi'],
 ['ruseni-zade','روشني زاده',102,956,'روشني زاده في سلسلة قضاة حلب','يحفظ المخطوط لقب روشني زاده بجانب سنة ٩٥٦هـ في قائمة قضاة حلب، بين قيد سابق باسم صهر الخواجة وقيد لاحق لبرويز أفندي.','Rûşenîzâde'],
 ['abdulkerim-zade-qadi','عبد الكريم زاده في سجل القضاة',102,958,'لقب عبد الكريم زاده في قضاء حلب','يثبت المخطوط إدراج عبد الكريم زاده إلى جانب ٩٥٨هـ في قضاة حلب. وفي السنة نفسها يورد أمير حسن أفندي في قيد مستقل.','Abdülkerîmzâde'],
 ['imam-zade','إمام زاده في سجل القضاة',102,959,'إمام زاده في السجل المخطوط','يورد المخطوط لقب إمام زاده في سنة ٩٥٩هـ، وتكتب السالنامة اسم محمد إمام زاده إلى جانب ٩٦٠هـ. تُحفظ السنتان بوصفهما تاريخين في مصدرين مختلفين.','İmamzâde'],
 ['muallim-zade-qadi','معلّم زاده في سجل القضاة',102,967,'معلّم زاده في قائمة القضاة','يرسم المخطوط معلّم زاده في قضاء حلب إلى جانب سنة ٩٦٧هـ. وتورد سالنامة ١٣٠٢هـ اللقب في السجل التاريخي وتترك خانة الاسم الشخصي مفتوحة.','Muallimzâde'],
 ['samsuni-zade-qadi','سامسوني زاده في سجل القضاة',102,968,'الإشارة إلى سامسوني زاده','يسجل المخطوط سامسوني زاده ضمن قضاة حلب في سنة ٩٦٨هـ. ويذكر لاحقًا محمودًا السامسوني في قيد مستقل مؤرخ في ٩٧٧هـ.','Samsûnîzâde'],
 ['baldir-zade-qadi','بالدر زاده',102,971,'بالدر زاده في سجل قضاة حلب','تورد قائمة المخطوط بالدر زاده مع سنة ٩٧١هـ في سلسلة القضاء بحلب، عقب قيد محمد چلبي مفتي زاده.','Baldırzâde'],
 ['malul-zade-qadi','معلول زاده في سجل القضاة',102,973,'معلول زاده في قضاء حلب','يذكر مخطوط سلسلة العلماء معلول زاده في سنة ٩٧٣هـ. وفي السالنامة المتأخرة يرد اللقب في سجل قضاة حلب مع خانة اسم شخصي غير مملوءة.','Ma‘lûlzâde'],
 ['sinan-zade-qadi','سنان زاده في سجل القضاة',103,982,'علي چلبي ابن سنان في المخطوط','تورد القائمة المخطوطة علي چلبي ابن سنان چلبي بجانب ٩٨٢هـ. وتذكر السالنامة يحيى أفندي سنان زاده سنة ١٠١٢هـ. يعرض السجلان قيدين مرتبطين بالاسم، وتبقى القرابة بين الرجلين بحاجة إلى دليل مستقل.','Ali Çelebi İbn Sinan Çelebi'],
 ['sari-guruz','صاري غوروز في قضاء حلب',103,988,'صاري غوروز زاده في قضاء حلب','يضع المخطوط قيد صاري غوروز زاده بين ولايتَي مصطفى بوستان زاده في حلب، ويقرنه بسنة ٩٨٨هـ. وتذكر ملاحظات المخطوط وفاته بحلب.','Sarı Gürüzâde'],
 ['remzi-zade-qadi','رمزي زاده في سجل القضاة',103,994,'رمزي زاده في سلسلة القضاة','يظهر لقب رمزي زاده في قائمة قضاة حلب إلى جانب ٩٩٤هـ. يسبقه قيد حسن بيك زاده في ٩٩٣هـ.','Remzizâde'],
];
for(const [id,label,page,date,heading,text,alias] of manuscriptNames){
 additional[id]={label,aliases:[...(additional[id]?.aliases||[]),alias],ref:'family-salname-judges-ulema-'+page,
  date:digits(date)+'هـ، بحسب قراءة مخطوط سلسلة العلماء',earliest:true,heading,text,judicial:true};
}
additional['tulumcu-zade']={aliases:['Tulumcu Hüsam'],ref:'family-salname-judges-ulema-103',
 date:'القرن الحادي عشر الهجري، في القائمة المخطوطة',heading:'حسام المعروف بطولومجي',
 text:'يذكر المخطوط حسامًا المعروف بطولومجي في سلسلة قضاة حلب، بعد القيد باسم محمد چلبي المعروف بقره كولمز. وتؤرخ السالنامة قيد حسامي أفندي طولومجي زاده في سنة ١٠٢٤هـ.'};

const judgeDate=row=>{
 if(row.key==='bostan-zade'&&row.date===970)return 'قيد مختلف التاريخ في سالنامة ١٣٠٢هـ، مطبوع بإزاء سنة ٩٧٠هـ';
 return row.date?digits(row.date)+'هـ، بحسب تاريخ القيد في سجل القضاة':'١٣٠٢هـ، سنة نشر سجل القضاة؛ القيد بلا سنة';
};
const judgeNote=row=>'يسمي السجل «'+row.name+'» ضمن من تولّوا قضاء حلب.'+
 (row.date?' تقابل الاسم في الجدول سنة '+digits(row.date)+'هـ.':' لم يحدد الجدول سنة بجانب الاسم.')+
 (row.detail?' '+row.detail:'');
const officeNote=row=>row.name+'، '+row.detail+(consular(row)&&row.year===1308?' المكتب في قسم «'+row.office+'».':'');

export function applyEarlySalnameFamilies(records,eras){
 const entries=new Map();
 for(const [origin,rows] of [['judges',judges],['offices',offices]]){
  for(const row of rows){
   if(!entries.has(row.key))entries.set(row.key,{label:row.label,judges:[],offices:[]});
   const profile=entries.get(row.key);
   assert.equal(profile.label,row.label,row.key);
   profile[origin].push(row);
  }
 }
 for(const [id,{label}] of Object.entries(additional)){
  if(!entries.has(id)&&label)entries.set(id,{label,judges:[],offices:[]});
 }
 for(const [key,profile] of entries){
  const extras=additional[key]||{};
  const sourceOf=row=>sourceFor(row.year,row.page);
  const judgeWitnesses=profile.judges.map(row=>witness(sourceOf(row),judgeDate(row),judgeNote(row)));
  const officeWitnesses=profile.offices.map(row=>witness(sourceOf(row),editions[row.year].date,officeNote(row)));
  const supplemental=extras.ref?witness(extras.ref,extras.date,extras.text):null;
  const witnesses=[...judgeWitnesses,...officeWitnesses,...(supplemental?[supplemental]:[])];
  const history=[];
  if(supplemental)history.push(section(extras.heading,extras.text,extras.ref,...(extras.also||[])));
  if(profile.judges.length)history.push(section('الاسم في سجل قضاة حلب',profile.judges.map(judgeNote).join(' '),...profile.judges.map(sourceOf)));
  for(const year of unique(profile.offices.map(row=>row.year))){
   const rows=profile.offices.filter(row=>row.year===year);
   history.push(section('الوظيفة في سالنامة '+digits(year)+'هـ',rows.map(officeNote).join(' '),...rows.map(sourceOf)));
  }
  const aliases=unique([profile.label,...profile.judges.map(row=>row.name),...profile.offices.map(row=>row.name),...(extras.aliases||[])]);
  const judicial=profile.judges.length>0||extras.judicial;
  const occupation=unique([...(judicial?['القضاء']:[]),...profile.offices.map(row=>
   consular(row)?'القنصليات':row.office.includes('محكمة')?'القضاء':row.office.includes('الحجر الصحي')?'الطب':
    row.office.includes('الأوقاف')?'الأوقاف':'الإدارة'),
   ...(key==='popolani-late-ottoman-family'?['الضيافة']:[])]);
  const existing=records[key];
  assert(existing||!key.endsWith('-family'),'Expected existing family: '+key);
  const earlyOffice=profile.offices.findIndex(row=>row.early);
  if(existing){
   const earliest=extras.earliest?supplemental:officeWitnesses[earlyOffice];
   reviseFamily(records,key,{history,aliases,occupation,witnesses,earliest,era:[eras[2]]},'familyEarlySalname');
  }else{
   const datedJudge=profile.judges
    .map((row,index)=>({row,index}))
    .filter(({row})=>row.date)
    .sort((a,b)=>a.row.date-b.row.date)[0];
   const earliest=extras.earliest?supplemental:judgeWitnesses[datedJudge?.index]||officeWitnesses[0]||judgeWitnesses[0];
   const desc=profile.judges.length?
    'من الألقاب الواردة في سجل قضاة حلب في سالنامة ١٣٠٢هـ. '+(profile.judges.length===1?judgeNote(profile.judges[0]):'تجمع البطاقة قيود الاسم في أكثر من موضع من الجدول.'):
    officeWitnesses[0]?.note||supplemental.note;
   addDocumentedFamily(records,eras,{id:key+'-early-salname-family',name:profile.label,era:2,desc,history,aliases,occupation,
    limits:judicial?judgeScope:officeScope,witnesses:[earliest,...witnesses.filter(item=>item!==earliest)]},'familyEarlySalname');
  }
 }
}
