import {readFileSync} from 'node:fs';
import {addDocumentedFamily,reviseFamily,section,unique,witness} from './family-documentary-review.mjs';

const evidence=JSON.parse(readFileSync(new URL('family-late-ottoman-evidence.json',import.meta.url),'utf8'));
const digits=value=>String(value).replace(/[0-9]/g,digit=>'٠١٢٣٤٥٦٧٨٩'[digit]);
const directoryRef=page=>'family-annuaire-1891-p'+page;
const yearbookRef=page=>'family-salname-1315-p'+page;
const directoryDate='١٨٩١م، سنة الدليل التجاري';
const yearbookDate='١٣١٥هـ / ١٨٩٧–١٨٩٨م، سنة السالنامة';
const yearbookUrl='https://archive.org/download/salnameivilyetih00hale/salnameivilyetih00hale.pdf';
const yearbookAuthor='مطبعة ولاية حلب، سالنامة ولاية حلب، العدد الخامس والعشرون، ١٣١٥هـ؛ نسخة مكتبات جامعة ولاية أوهايو';
const consularStudy='family-late-ottoman-british-consular-study';
const chulhodBio='family-late-ottoman-chulhod';
const rahmaniBio='family-late-ottoman-rahmani';
const qandalftBio='family-late-ottoman-qandalft';
const transitStudy='family-late-ottoman-flateau-transit';
const transitContract='family-late-ottoman-1888-contract';
const tradeKinship='family-late-ottoman-flateau-alliances';
const flateau='كوزيما فلاتو، رسالة دكتوراه، جامعة باريس ١ بانتيون-سوربون، ٢٠٢٠م';
const flateauUrl='https://www.mcours.net/fra8/fra8mhamrp495.pdf';

export function addLateOttomanSources(put){
 const annuaire='رافائيل سرفاتي، تحرير، الدليل الشرقي Annuaire oriental، السنة العاشرة، القسطنطينية، ١٨٩١م؛ المكتبة الوطنية الفرنسية';
 put('family-annuaire-1891-guide','الدليل العثماني التجاري لسنة ١٨٩١م',annuaire,'https://catalogue.bnf.fr/ark:/12148/cb32698490c','معرّف النسخة المصورة bpt6k9341936؛ أبواب حلب في ص ٨٩٣–٨٩٤','يجمع قسم مدينة حلب بين وظائف إدارة الولاية والتمثيل القنصلي وقوائم الأعمال والحرفيين. يرد إحصاء الولاية في الصفحة السابقة ويبدأ مدخل كلس في آخر ص ٨٩٤.','دليل تجاري');
 for(const [page,topics] of [
  [893,'إدارة الولاية والبريد والأبرشيات والقنصليات، وشركات الملاحة والتأمين، والمحامون والمصارف والوسطاء التجاريون.'],
  [894,'بقية الوسطاء، والحذاء وطب الأسنان والأقمشة والعطارة والطب، والتجار والخردوات والصابون والخياطة والمنسوجات والمشروبات في قسم مدينة حلب.'],
 ]){
  put(directoryRef(page),'حلب في الدليل العثماني التجاري، ص '+digits(page),annuaire,
   'https://gallica.bnf.fr/ark:/12148/bpt6k9341936/f'+(page-1)+'.item',
   'ص '+digits(page)+' المطبوعة؛ الصورة '+digits(page-1)+' في غاليكا',topics,'دليل تجاري',{
    file:'annuaire-1891-p'+page+'.webp',
    credit:'Source gallica.bnf.fr / Bibliothèque nationale de France',
    terms:'https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica',
   });
 }
 put('family-salname-1315-guide','سالنامة ولاية حلب لسنة ١٣١٥هـ',yearbookAuthor,yearbookUrl+'#page=332',
  'صفحة عنوان العدد الخامس والعشرين، صورة ٣٣٢؛ فهرس المجلد في صورة ٣٣٤',
  'يطبع غلاف العدد سنة ١٣١٥هـ، الموافقة لأجزاء من سنتَي ١٨٩٧ و١٨٩٨م. تُقرأ النسخة المصوّرة من آخر الملف إلى أوله بعد تدوير الصورة. سنة ١٨٦٧م الواردة في الفهرسة العامة هي سنة بدء السلسلة.','سالنامة');
 const pages=new Map(evidence.flatMap(profile=>profile.yearbook.map(row=>[row.page,row.topic])));
 pages.set(127,'رتب أعضاء مجلس العدلية في حلب');
 pages.set(151,'إدارة الريجي ومأموروها في حلب');
 for(const [page,topic] of [...pages].sort(([a],[b])=>a-b)){
  const view=331-page;
  put(yearbookRef(page),topic+'، سالنامة ١٣١٥هـ',yearbookAuthor,yearbookUrl+'#page='+view,
   'ص '+digits(page)+' المطبوعة؛ صفحة '+digits(view)+' في ملف PDF',
   'جدول من قسم حلب بعنوان «'+topic+'». تستعمل الجداول تواريخ مستقلة لبعض الرتب والأوسمة. عُيّن رقم صفحة الملف وفق موضع الورقة في النسخة المقلوبة.','سالنامة');
 }
 put(consularStudy,'جاغو وبارنهام وتقارير التجارة البريطانية من حلب','إبراهيم حقي إرغين، رسالة ماجستير، جامعة هاتاي مصطفى كمال، ٢٠٢٤م',
  'https://www.academia.edu/144610778/Konsolosluk_Raporlar%C4%B1na_G%C3%B6re_II_Abdulhamid_D%C3%B6neminde_Halep_Ticaretinde_%C4%B0ngilizler',
  'باب القناصل البريطانيين في حلب وإحالات التقارير السنوية لمجلس التجارة',
  'تعرض الدراسة تقارير توماس سامبسون جاغو عن حلب من ١٨٨٧م إلى ١٨٩٣م، وخدمة هنري دودلي بارنهام في حلب بين ١٨٩٤ و١٩٠٥م.','دراسة');
 put(chulhodBio,'جرجس شلحت في تراجم بطاركة السريان الكاثوليك','بطريركية السريان الكاثوليك',
  'https://www.syr-cath.org/syrpages/detail/7','ترجمة مار إغناطيوس جرجس الخامس شلحت، فقرتا السيامة والوفاة',
  'تتبع الترجمة سيامته الكهنوتية في حلب سنة ١٨٤٣م، ومسعاه لترميم منشآت الكنيسة بعد أحداث ١٨٥٠م، ووفاته ودفنه في حلب سنة ١٨٩١م.','ترجمة');
 put(rahmaniBio,'أفرام رحماني وتاريخ تعيينه على أبرشية حلب','ديفيد تشيني، Catholic-Hierarchy',
  'https://www.catholic-hierarchy.org/bishop/brahm','جدول التعيينات الأسقفية',
  'يربط السجل أفرام رحماني بأبرشية حلب من ١ أيار ١٨٩٤م ويؤرخ تثبيته بطريركًا سنة ١٨٩٨م. وتضع السالنامة وسامه في تاريخ أسبق من تعيينه على حلب.','مرجع');
 put(qandalftBio,'تيوفيل أنطوان قندلفت في السجل الأسقفي','ديفيد تشيني، Catholic-Hierarchy',
  'https://www.catholic-hierarchy.org/bishop/bkndl.html','جدول الترجمة، مكان المولد والسيامة الأسقفية',
  'تورد البطاقة حلب مكانًا لمولده سنة ١٨٣٧م، وتضع سيامته الأسقفية في بيروت في حزيران ١٨٨٦م.','مرجع');
 put(transitStudy,'عقد بلفانتي وكاتوني وليفانتي ومكتب حلب سنة ١٨٦٧م',flateau,flateauUrl+'#page=78',
  'ص ٨٣–٨٤ المطبوعة، الحاشية ٣٧؛ قنصلية حلب، عقد ١ أيار ١٨٦٧م',
  'تذكر الدراسة عقد شركة نقل وعبور مقرها إسكندرونة ولها مكتب بحلب، وتتبّع إدارة كوزمو بلفانتي وخلافة أوغستان كاتوني وجوزيبي ليفانتي وانتقال حصة الأب إلى ولديه.','دراسة');
 put(transitContract,'عقد فرع بلفانتي وكاتوني في حلب سنة ١٨٨٨م',flateau,flateauUrl+'#page=442',
  'ملحق الوثائق، الوثيقة ٢٥، ص ٤٤٧–٤٤٨؛ عقد مؤرخ في ١ نيسان ١٨٨٨م',
  'ينظم العقد المشروعات بالعمولة والوكالة والإيداع، ويكلّف أوجين كاتوني بالإدارة والتوقيع في حلب. يعرض الملحق نص العقد من أرشيف القنصلية الفرنسية في حلب.','وثيقة');
 put(tradeKinship,'صلة كاتوني وصادر وموليناري في تجارة حلب',flateau,flateauUrl+'#page=112',
  'ص ١١٦–١١٧ المطبوعة، باب القرابة في التجارة',
  'تذكر الدراسة أوجين كاتوني وزوجته فيكتورين صادر، وتورد نسب زوجته من أبيها أوجين وجدها جوزيف وزواج جدها من كارلوتا موليناري، وعمل ألبيرتو موليناري في قنصلية إيطاليا بحلب.','دراسة');
}

const supplemental={
 jago:[
  [consularStudy,'١٨٨٧م، أول عام تغطيه التقارير التي أحصتها الدراسة','تقارير جاغو عن تجارة حلب','يربط بحث إبراهيم حقي إرغين اختصار T. Jago بتوماس سامبسون جاغو. ويحصي تقارير سنوية له عن تجارة حلب بين ١٨٨٧ و١٨٩٣م. يضع الدليل التجاري اسمه في خانة التمثيل البريطاني في أثناء هذه الفترة.','Thomas Sampson Jago'],
 ],
 barnham:[
  [consularStudy,'١٨٩٤م، بداية خدمته في حلب بحسب الدراسة','خدمة بارنهام في حلب','يعيّن بحث إرغين الاسم الكامل هنري دودلي بارنهام ويؤرخ عمله القنصلي في حلب بين ١٨٩٤ و١٩٠٥م. وتحفظ السالنامة في أثناء تلك المدة أسماء مترجمَي المكتب في حلب.','Henry Dudley Barnham'],
 ],
 'shalhat-waqf-family':[
  [chulhodBio,'٢ شباط ١٨٤٣م، تاريخ السيامة الكهنوتية في حلب','جرجس شلحت في السجل الكنسي','تذكر البطريركية سيامة جرجس شلحت كاهنًا في كنيسة سيدة النياح بحلب سنة ١٨٤٣م، وتذكر سفره لجمع الأموال لإعمار ما أتلفته أحداث ١٨٥٠م. توفي في ٨ كانون الأول ١٨٩١م ودُفن في اليوم التالي ملاصقًا للكاتدرائية في حلب. يتطابق هذا الاسم مع رسم Chulhod في باب البطريركية السريانية بالدليل التجاري.','Ignace George Chelhot'],
 ],
 rahmani:[
  [rahmaniBio,'١ أيار ١٨٩٤م، تعيينه مطرانًا على حلب','انتقال أفرام رحماني إلى أبرشية حلب','تؤرخ ترجمة أفرام رحماني تعيينه مطرانًا على حلب في ١ أيار ١٨٩٤م وتثبيته بطريركًا في ٢٨ تشرين الثاني ١٨٩٨م. وتضع السالنامة اسم المطران في قائمة المدينة وتورد وسامًا أقدم من تعيينه على أبرشيتها.','Efrem Rahmani'],
 ],
 qandalft:[
  [qandalftBio,'١٥ شباط ١٨٣٧م، مولد تيوفيل أنطوان في حلب بحسب السجل','تيوفيل أنطوان قندلفت في السجل الأسقفي','يذكر السجل الأسقفي أن تيوفيل أنطوان قندلفت وُلد في حلب ورُسم أسقفًا في بيروت سنة ١٨٨٦م. يقيد سجل الأعيان شخصًا آخر باسم ميخائيل قندلفت. تحفظ البطاقة الشاهدين على اللقب، وصلة القرابة بين الرجلين تحتاج إلى وثيقة مستقلة.','Théophile Antoine Kandelaft'],
 ],
 belfante:[
  [transitStudy,'١ أيار ١٨٦٧م، تاريخ عقد الشركة الذي تحلله الدراسة','كوزمو بلفانتي ومكتب حلب','كان كوزمو بلفانتي مديرًا لشركة العبور المؤسسة في إسكندرونة ولها مكتب في حلب. تذكر الدراسة ابنيه تيودورو وكارلو وتسجل انتقال حصته إليهما بعد وفاته سنة ١٨٧١م، في أثناء وصاية فينتشنزو ماركوبولي.','Cosmo Belfante'],
  [transitContract,'١ نيسان ١٨٨٨م، عقد فرع حلب','بلفانتي وكاتوني في عقد ١٨٨٨م','يضع عقد الفرع الحلبي بلفانتي وكاتوني في طرف الشركة الأم وأوجين كاتوني في موقع مدير الفرع. ويظهر اسم الشركة بين تجار حلب في الدليل المنشور بعد العقد بثلاث سنوات.','Teodoro Belfante'],
 ],
 catoni:[
  [transitStudy,'١ أيار ١٨٦٧م، تاريخ عقد الشركة التي فتحت مكتبًا بحلب','أوغستان كاتوني وشركة العبور','يؤرخ عقد ١٨٦٧م شراكة أوغستان كاتوني مع بلفانتي وليفانتي في شركة مقرها إسكندرونة ولها مكتب بحلب. وتذكر الدراسة أن أوغستان خلف كوزمو بلفانتي في إدارة الأعمال مع جوزيبي ليفانتي بعد وفاة كوزمو.','Augustin Catoni'],
  [transitContract,'١ نيسان ١٨٨٨م، عقد فرع حلب','إدارة أوجين كاتوني للفرع الحلبي','يعهد عقد فرع حلب إلى أوجين كاتوني بالتوقيع والإدارة. وتحدد الوثيقة أعمال العمولة والإيداع والتمثيل التجاري. وتذكر الدراسة أن أوجين الأخ الأصغر لأوغستان، وزوج فيكتورين صادر.','Eugène Catoni',tradeKinship],
 ],
 levante:[
  [transitStudy,'١ أيار ١٨٦٧م، تاريخ عقد الشركة التي فتحت مكتبًا بحلب','شراكة جوزيبي ليفانتي','تذكر الدراسة جوزيبي ليفانتي في عقد الشركة التي اتخذت إسكندرونة مقرًا ولها مكتب بحلب. وبعد وفاة المدير كوزمو بلفانتي سنة ١٨٧١م شارك ليفانتي أوغستان كاتوني في إدارة أعمالها.','Giuseppe Levante'],
 ],
 'sader-trade':[
  [tradeKinship,'بحلول ١٨٨٨م، بحسب سياق عقد فرع حلب في الدراسة','فيكتورين صادر وصلاتها العائلية','تذكر دراسة فلاتو في سياق تأسيس الفرع الحلبي سنة ١٨٨٨م أن مديره أوجين كاتوني كان مقيمًا بحلب ومتزوجًا بفيكتورين صادر. وتوثق أن والدها أوجين صادر، وأن جدها جوزيف صادر تزوج كارلوتا موليناري.','Victorine Sader',transitContract],
 ],
 'molinari-consular-family':[
  [tradeKinship,'القرن التاسع عشر، في دراسة صلات التجارة والقنصليات','موليناري وصادر والقنصلية الإيطالية','تورد دراسة فلاتو زواج كارلوتا موليناري بجوزيف صادر وعمل ألبيرتو موليناري مترجمًا في قنصلية إيطاليا في حلب. وتصل سلسلة القرابة المصرح بها في الدراسة إلى فيكتورين صادر زوجة أوجين كاتوني.','Carlotta Molinari'],
 ],
 'marcopoli-aleppo-family':[
  [transitStudy,'١٨٧١م، عند انتقال حصة بلفانتي إلى ولديه','فينتشنزو ماركوبولي ووصاية ولدي بلفانتي','تذكر دراسة فلاتو أن فينتشنزو ماركوبولي، وهو تاجر في حلب، تولى وصاية تيودورو وكارلو بلفانتي القاصرين بعد وفاة والدهما كوزمو. يوضح ذلك وجهًا من الصلة بين تجار حلب ودار العبور في إسكندرونة.','Vincenzo Marcopoli',tradeKinship],
 ],
};

const parallels={
 corrado:'يضع دليل ١٨٩١م كورادو في إدارة الصحة ويعيد ذكر ميشيل كورادو في باب الأطباء. وبعد ذلك تقيد السالنامة الطبيب باسم كورادو في الحجر الصحي البلدي، وهو شاهد إضافي على عمله في الصحة العامة.',
 'khayyat-waqf-followup-family':'يسمي دليل ١٨٩١م فتح الله أفندي خياط مترجمًا للولاية ويذكر جرجي خياط بين المحامين. وتكتب السالنامة اللقب بصيغة خياط زاده وتسمّي فتح الله في مجلس المعارف وجرجي في قائمة الأعيان. تسجّل المصادر أدوارًا مدنية مستقلة لكل واحد منهما.',
 'aswad-waqf-family':'يظهر أنطون أسود في الأقمشة والتجارة سنة ١٨٩١م، ثم في ترجمة القنصلية الإسبانية في السالنامة. ويسمي السجلان ستانيسلاوس أسود أيضًا، في التجارة أولًا ثم في ترجمة القنصلية الفرنسية.',
 'zollinger-aleppo-family':'يقرن دليل ١٨٩١م اسم جاك زولينغر بتمثيل ألمانيا والملاحة والتأمين والمصارف. وتؤكد السالنامة عمله في قنصلية ألمانيا في حلب، وتورد مترجمي المكتب في سطرين مستقلين.',
 poche:'يظهر فردريك بوشه في المصدرين ممثلًا للولايات المتحدة وبلجيكا. وتذكر سالنامة ١٣١٥هـ ألبير بوشه في تمثيل هولندا. ويضم الدليل التجاري قيودًا لشركات تحمل اللقب في أبواب الملاحة والمصارف والصابون.',
 'der-markarian-aleppo-family':'تسجل سالنامة ١٣١٥هـ اسم نيكوغوص دير ماركار مترجمًا في القنصلية البريطانية. ويرد اللقب بصيغة دير ماركاريان في السالنامة اللاحقة التي وثقت الاسم نفسه في التمثيل البريطاني.',
 'hindiye-consular-yearbook-aleppo-family':'يضع الدليل التجاري نقولا هندية في بيع المشروبات سنة ١٨٩١م، وتدرج السالنامة إلياس هندية في ترجمة قنصلية النمسا والمجر. القراءة تجمع موضعي ورود اللقب وتبقي درجة القرابة مفتوحة.',
 'coussa-consular-yearbook-aleppo-family':'يعرض دليل ١٨٩١م صيغة Cousso مع أدولف في طب الأسنان، وتورد السالنامة الرسم العربي كوسا مع يوسف في قلم تحريرات المصرف العثماني. يستند التأريخ الأقدم هنا إلى إدراج اللقب المهني بالفرنسية.',
 'tajir-consular-yearbook-aleppo-family':'تظهر صيغة «تاجر إخوان» في باب التجارة سنة ١٨٩١م. وتسمي السالنامة فيليب تاجر مترجمًا لدى القنصلية البريطانية إلى جانب نيكوغوص دير ماركار. يبقى ربط فيليب بملكية الشركة محتاجًا إلى وثيقة تسمي أصحابها.',
 'elian-agricultural-bank':'تظهر تسمية إليان إخوان في باب التجارة سنة ١٨٩١م. وتسمي السالنامة يورغاكي إليان زاده عضوًا بمجلس فرع المصرف الزراعي في حلب. تحفظ البطاقة الرابط الاسمي والسياقين المهنيين، وتترك صلة يورغاكي ببيت التجارة مفتوحة.',
 'sola-aleppo-family':'يفرد الدليل أدولف سولا للترجمة وأمانة قنصلية إيطاليا. ويسجل نعوم في الوساطة والتجارة برسمَي Naoum وNahoum، ويورد ميشال سولا وأولاده في إدراج تجاري مستقل.',
 'picciotto-aleppo-merchant-family':'يفرد الدليل أسماء من بيت بيتشوتو في أبواب التمثيل القنصلي، ويورد عزرا بيتشوتو وإخوانه في المصارف. وتسمي السالنامة إسكندر بيتشوتو كاتبًا في قلم تحريرات المصرف العثماني، في شاهد مختلف عن إدراج المصرف الخاص.',
 'homsi-literary-aleppo-family':'يظهر اسم الحمصي في دليل ١٨٩١م تحت شركتين تجاريتين، ويحفظ السجل العثماني أسماء مترجمين يحملونه في قنصليات إيطاليا والنمسا والمجر وإسبانيا والولايات المتحدة وبلجيكا. وتتيح الأسماء الشخصية وأسماء الآباء في الجدول تمييز القيود.',
 'bayazid-family':'يجمع التسلسل بين ذكر بيازيد في الوثائق السابقة، ودار بيازيد إخوان في الدليل التجاري، ونوري بيازيد زاده في سجل الأعيان. سنة ١٣٠٠هـ في سطر نوري تخص الرتبة الثانية.',
 'rabbat-aleppo-family-index':'تدل سطور الخردوات على إدراجين باسم ربّاط في سنة واحدة. طبع الدليل اسم حنّا كاملًا واختصر الاسم الشخصي الآخر إلى E. A.، ويُحفظ الاختصار عند الفهرسة.',
 'girardi-consular-family':'يذكر الدليل جيراردي إخوان في الوساطة التجارية وفليكس جيراردي في بيع الكتب. وتساعد صيغة Félix على مقابلة اسم فيليتشه في القيود الإيطالية الواردة في تاريخ البطاقة.',
 'kayyali-family':'يضيف الدليل إدراج الشيخ عبد القادر كيالي زاده في صناعة الصابون، بينما تسمي السالنامة محمد كيالي زاده في أمانة صندوق إدارة الأوقاف. يتكامل القيدان في تاريخ الأعمال والإدارة لحملة الاسم.',
 'hallaj-aleppo-family-index':'يحفظ دليل ١٨٩١م حلّاج زاده في صناعة الصابون، وتورد السالنامة اسم عبد الفتاح حلاج زاده في مجلس فرع المصرف الزراعي.',
};

const earlyDirectory=new Set(['coussa-consular-yearbook-aleppo-family','hindiye-consular-yearbook-aleppo-family','tajir-consular-yearbook-aleppo-family']);
const earlyYearbook=new Set(['alwan-consular-yearbook-aleppo-family','der-markarian-aleppo-family','jd-directory-1945-family']);
const earlyRank=new Set(['absy-directory-1945-family','hlym-directory-1945-family','sbaay-directory-1945-family','sikyas-aleppo-family-index','khayrallah-yearbook-aleppo-family','dalal-bashi-family']);
const earlySupplement=new Set(['shalhat-waqf-family']);
const businessConnections={
 belfante:['catoni','levante','marcopoli-aleppo-family'],
 catoni:['belfante','levante','sader-trade','molinari-consular-family'],
 levante:['catoni','belfante'],
 'marcopoli-aleppo-family':['belfante','catoni'],
 'sader-trade':['catoni','molinari-consular-family'],
 'molinari-consular-family':['sader-trade','catoni'],
};
const occupationByTopic={'إدارة الولاية':'الإدارة','الأبرشيات':'الدين','البريد والتلغراف':'الإدارة','القناصل':'القنصليات','الملاحة والتأمين':'التجارة','المحامون':'القضاء','المصارف':'المصارف','الوسطاء التجاريون':'التجارة','صناعة الأحذية':'الحرف','طب الأسنان':'الطب','تجارة الأقمشة':'التجارة','العطارة':'التجارة','بيع الكتب':'الكتب','الطب':'الطب','التجارة':'التجارة','الخردوات':'التجارة','صناعة الصابون':'الصناعة','الخياطة':'الحرف','المنسوجات الحلبية':'الصناعة','تجارة المشروبات':'التجارة'};
const occupationByPage={118:'الإدارة',119:'الأوقاف',121:'المصارف',123:'التعليم',126:'القضاء',129:'القضاء',132:'الطب',152:'المصارف',153:'الدين',154:'القنصليات',155:'القنصليات',156:'الإدارة',157:'الإدارة',158:'الإدارة'};

const yearbookNote=row=>{
 const rankNote=row.rank?' تاريخ الرتبة أو الوسام في الجدول '+digits(row.rank)+'هـ.':'';
 return row.note+rankNote;
};
const directoryNote=row=>'أدرج الدليل «'+row.name+'» تحت «'+row.topic+'» في حلب. '+row.note+'.';

export function applyLateOttomanFamilies(records,eras){
 const profiles=[...evidence,
  {key:'levante',name:'ليفانتي',directory:[],yearbook:[]},
  {key:'sader-trade',name:'صادر في شبكة التجارة',directory:[],yearbook:[]},
  {key:'molinari-consular-family',name:'موليناري',directory:[],yearbook:[]},
 ];
 const recordId=key=>records[key]?key:key+'-late-ottoman-family';
 for(const {key,name,directory,yearbook} of profiles){
  const supplements=supplemental[key]||[];
  const directoryWitnesses=directory.map(row=>witness(directoryRef(row.page),directoryDate,directoryNote(row)));
  const yearbookWitnesses=yearbook.map(row=>witness(yearbookRef(row.page),yearbookDate,yearbookNote(row)));
  const furtherWitnesses=supplements.map(([ref,date,,note])=>witness(ref,date,note));
  const witnesses=[...directoryWitnesses,...yearbookWitnesses,...furtherWitnesses];
  const history=supplements.map(([ref,,heading,note,,extra])=>section(heading,note,ref,...(extra?[extra]:[])));
  if(parallels[key])history.push(section('قراءة الشواهد في سياقها',parallels[key],...witnesses.map(w=>w.ref)));
  if(directory.length)history.push(section('دليل المدينة التجاري سنة ١٨٩١م',directory.map(directoryNote).join(' '),...directoryWitnesses.map(w=>w.ref)));
  if(yearbook.length){
   const refs=yearbookWitnesses.map(w=>w.ref);
   if(key==='latif-ottoman-bank')refs.push(yearbookRef(151));
   if(key==='solh')refs.push(yearbookRef(127));
   if(key==='corrado'||key==='poche'||key==='zollinger-aleppo-family'||key==='aswad-waqf-family')refs.push(...directoryWitnesses.map(w=>w.ref));
   history.push(section('الاسم في سالنامة ١٣١٥هـ',yearbook.map(yearbookNote).join(' '),...refs));
  }
  const rankedRow=yearbook.filter(row=>row.rank).sort((a,b)=>a.rank-b.rank)[0];
  const rankedWitness=rankedRow&&witness(yearbookRef(rankedRow.page),digits(rankedRow.rank)+'هـ، تاريخ الرتبة أو الوسام في السالنامة',yearbookNote(rankedRow)+' يرد الاسم في سجل حلب المطبوع سنة ١٣١٥هـ.');
  const aliases=unique([name,...directory.map(row=>row.name),...yearbook.map(row=>row.name),...supplements.map(row=>row[4])]);
  const occupation=unique([...directory.map(row=>occupationByTopic[row.topic]),...yearbook.map(row=>occupationByPage[row.page]),...(!directory.length&&!yearbook.length?['التجارة']:[])]);
  const relatedFamilies=(businessConnections[key]||[]).map(recordId);
  const shared={aliases,history,occupation,witnesses,relatedFamilies};
  if(records[key]){
   const earliest=earlySupplement.has(key)?furtherWitnesses[0]:
    earlyDirectory.has(key)?directoryWitnesses[0]:
    earlyYearbook.has(key)?yearbookWitnesses[0]:
    earlyRank.has(key)?rankedWitness:undefined;
   reviseFamily(records,key,{...shared,earliest,era:[eras[2]]},'familyLateOttoman');
  }else{
   const earliest=furtherWitnesses[0]||directoryWitnesses[0]||rankedWitness||yearbookWitnesses[0];
   const desc=directory[0]?directoryNote(directory[0]):yearbook[0]?.note||supplements[0][3];
   const limits='تثبت البطاقة حضور من سمّاهم المصدر أو حضور الاسم التجاري في حلب. تحتاج صلة القرابة إلى وثيقة تصرّح بها.'+
    (rankedRow?' تاريخ الرتبة أو الوسام مستقل عن تاريخ مباشرة العمل ومكان منحه.':'');
   addDocumentedFamily(records,eras,{...shared,id:key+'-late-ottoman-family',name,era:2,desc,limits,
    witnesses:[earliest,...witnesses.filter(item=>item!==earliest)]},'familyLateOttoman');
  }
 }
}
