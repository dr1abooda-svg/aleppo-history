import {readFileSync} from 'node:fs';
import {addDocumentedFamily,reviseFamily,section,unique,witness} from './family-documentary-review.mjs';

const edition='familyDirectoryTopics';
const publication='١٩٤٥م، سنة طبع الدليل العربي';
const guide='family-directory-topical-guide';
const dateOfClinic='١٩٤٠م، سنة الخبر في الحوليات';
const clinic='family-koussa-moriss-mar-asiya-1940';
const ajjanCatalog='family-ajjan-al-hadid-library-catalog-1350';
const ajjanTabbakh='family-ajjan-al-hadid-tabbakh-641';
const ajjanHistory='family-ajjan-al-hadid-book-trade';
const kayyaliBooks='family-kayyali-bookshop-1961';
const asyun1949='family-asyun-aleppo-election-1949';
const evidence=JSON.parse(readFileSync(new URL('family-directory-topical-evidence.json',import.meta.url),'utf8'));
const num=value=>String(value).replace(/[0-9]/g,digit=>'٠١٢٣٤٥٦٧٨٩'[digit]);

const copies={
 aub:{file:'aub_aco001830',name:'الجامعة الأميركية في بيروت',offset:148},
 princeton:{file:'princeton_aco002405',name:'مكتبة برينستون',offset:146},
};
const directoryAuthor='سهيل السيد وعون علم الدين، الدليل العربي للتجارة والصناعة والمهن والحرف، مطابع صادر ريحاني، بيروت، ١٩٤٥م';
const existingPrimary={277:'family-directory-1945-p425',286:'family-directory-1945-p433'};
const sourceFor=(page,copy='aub')=>copy==='aub'&&existingPrimary[page]||`family-directory-topical-${copy}-p${page}`;
const guideUrl=(file,page)=>`https://mc.dlib.nyu.edu/files/books/${file}/${file}_hi.pdf#page=${page}`;

const places={
 'العزيزية':'aziziyeh',
 'شارع العزيزية':'aziziyeh',
 'باب النصر':'bab-nasr',
 'شارع باب النصر':'bab-nasr',
 'السفاحية':'saffahiyya',
 'شارع الجميلية':'jamiliyeh',
 'الكلاسة':'kallaseh',
 'خان ميسر':'muyassar',
};

const groupsByPage=new Map();
const tradePartners=new Map();
for(const entry of evidence){
 for(const row of entry.rows){
  const page=groupsByPage.get(row.page)||new Set();
  page.add(row.section);
  groupsByPage.set(row.page,page);
  if(row.note?.includes('مشترك')||row.note?.includes('الاسمين')||row.note?.includes('ثلاثة أسماء')){
   const key=`${row.page}|${row.section}|${row.person}`;
   const participants=tradePartners.get(key)||new Set();
   participants.add(entry.id);
   tradePartners.set(key,participants);
  }
 }
}

export function addDirectoryTopicalSources(put){
 put(guide,'المهن والحرف في نسختَي الدليل العربي','سهيل السيد وعون علم الدين، الدليل العربي',
  guideUrl('aub_aco001830',143),'صفحة العنوان وافتتاح فهرس حلب، الصورتان ١٤٣ و١١٩ في نسخة الجامعة الأميركية',
  'تُقرأ لائحة الأسماء بوصفها مدخلًا إلى صفحات المهن. وتثبت عناوين الأبواب وخانات المدن موضع الإدراج. تحمل صفحتا العنوان في النسختين سنة ١٩٤٥م، مع إدراج نسخة برينستون سنة ١٩٤٦م في بيانات مجموعة الكتب العربية.','دليل تجاري');
 for(const [page,sections] of groupsByPage){
  for(const [id,copy] of Object.entries(copies)){
   if(id==='aub'&&existingPrimary[page])continue;
   const scan=page+copy.offset;
   const topics=[...sections].join('، ');
   put(sourceFor(page,id),`${topics} · ص${num(page)} · ${copy.name}`,directoryAuthor,
    guideUrl(copy.file,scan),`قسم حلب، الصفحة المطبوعة ${num(page)}، الصورة ${num(scan)} في نسخة ${copy.name}`,
    `تمت مقابلة الأسطر الواردة تحت ${topics} في قسم حلب بين النسختين. تشمل البيانات اسم الشخص أو المحل والموضع أو الجهة حين يذكرها الدليل.`,'دليل تجاري');
  }
 }
 put(ajjanCatalog,'فهرس مكتبة حامد عجان الحديد المؤرّخ بسنة ١٣٥٠هـ','دار الكتب والوثائق العراقية، الفهرس الببليوغرافي',
  'https://www.iraqnla.gov.iq/opac/index.php?hl=ara&max=20&q=%22%D9%81%D9%87%D8%A7%D8%B1%D8%B3+-%D9%85%D8%AC%D8%A7%D9%85%D9%8A%D8%B9%22&start=360&sto=',
  'مدخل «فهرس مكتبة حامد عجان الحديد»، سنة ١٣٥٠هـ',
  'يظهر عنوان فهرس مكتبة حامد عجان الحديد مع تاريخها الهجري في الفهرس الوطني العراقي.','فهرس مطبوعات');
 put(ajjanTabbakh,'عجان الحديد الكتبي في خاتمة «إعلام النبلاء»','محمد راغب الطبّاخ، إعلام النبلاء بتاريخ حلب الشهباء، ج٧',
  'https://lib.rafed.net/view.php?b_id=2397&page=641&type=c_fbook#pg641','ج٧، ص٦٤١، الخاتمة، الحديث عن فهرسة المخطوطات',
  'يربط الطبّاخ حامد عجان الحديد الكتبي بنسخة من فهرست محمد الشنقيطي لمخطوطات المكاتب الإسبانية.','تاريخ حلب');
 put(ajjanHistory,'مكتبة عجان الحديد في تاريخ المكتبات الحلبية','الجزيرة نت، تقرير عن المكتبات الحلبية',
  'https://www.aljazeera.net/amp/culture/2022/11/2/%D9%85%D9%83%D8%AA%D8%A8%D8%A7%D8%AA-%D8%B3%D9%88%D8%B1%D9%8A%D8%A7-%D8%A7%D9%84%D8%B9%D8%B1%D9%8A%D9%82%D8%A9-%D8%B0%D8%A7%D9%83%D8%B1%D8%A9-%D8%AA%D8%AA%D9%84%D8%A7%D8%B4%D9%89',
  'فقرة «مكتبات ذائعة الصيت»، ٢ تشرين الثاني ٢٠٢٢م',
  'يعيد التقرير تاريخ تأسيس المكتبة قرب الجامع الكبير إلى ١٧٨٧م، ويذكر حامد عجان الحديد وريثًا للمكتبة ورحلاته للحصول على الكتب.','صحافة');
 put(kayyaliBooks,'أبناء عبد الودود كيالي والمكتبة العصرية','التاريخ السوري المعاصر، صورة لتجار حلب خلال معرض دمشق',
  'https://syrmh.com/2020/01/14/%D8%A8%D8%B9%D8%B6-%D8%AA%D8%AC%D8%A7%D8%B1-%D8%AD%D9%84%D8%A8-%D9%81%D9%8A-%D8%A8%D9%84%D9%88%D8%AF%D8%A7%D9%86-%D8%AE%D9%84%D8%A7%D9%84-%D9%85%D8%B9%D8%B1%D8%B6-%D8%AF%D9%85%D8%B4%D9%82-1961/',
  'شرح صورة بلودان، ٢٥ آب ١٩٦١م',
  'يسمي تعليق الصورة بسام كيالي والمكتبة العصرية لأبناء عبد الودود كيالي في السويقة.','فهرس صور');
 put(asyun1949,'فتح الله أسيون في ترشيحات حلب سنة ١٩٤٩م','المركز العربي للأبحاث ودراسة السياسات، الموسوعة السورية',
  'https://arabica.dohainstitute.org/Pages/1949-elections-in-Syria.aspx','باب الترشيحات في حلب للجمعية التأسيسية عام ١٩٤٩م',
  'يذكر المصدر فتح الله أسيون ضمن القانونيين الذين ترشحوا عن حلب في قائمة حزب الشعب.','دراسة');
}

function rowText(row){
 return row.person+(row.place?` في ${row.place}`:'')+(row.note?`. ${row.note.replace(/\.$/,'')}`:'');
}

const personList=rows=>rows.map(rowText).join('. ويذكر أيضًا ');
function progression(records,id,details){
 reviseFamily(records,id,details,edition);
}

export function applyDirectoryTopicalFamilies(records,eras){
 for(const entry of evidence){
  const rows=entry.rows;
  const occupation=unique(rows.map(row=>row.occupation));
  const aliases=unique(rows.flatMap(row=>[row.label,row.person]));
  const place=unique(rows.map(row=>places[row.place]).filter(Boolean));
  const relatedFamilies=unique(rows.flatMap(row=>[
   ...(tradePartners.get(`${row.page}|${row.section}|${row.person}`)||[]),
  ])).filter(id=>id!==entry.id);
  const groups=Map.groupBy(rows,row=>row.section);
  const history=[...groups].map(([topic,mentions])=>{
   const pages=unique(mentions.map(row=>row.page));
   const refs=pages.flatMap(page=>[sourceFor(page),sourceFor(page,'princeton')]);
   const indexedPeople=personList(mentions);
   return section(`${topic} في الدليل العربي`,`يُدرج الدليل تحت باب ${topic} في قائمة حلب ${indexedPeople}.`,...refs);
  });
  if(entry.note?.length){
   const refs=unique(rows.flatMap(row=>[sourceFor(row.page),sourceFor(row.page,'princeton')]));
   history.push(section('مقابلة الرسم أو الإدراج',entry.note.join(' '),...refs));
  }
  const witnesses=[...Map.groupBy(rows,row=>row.page)].map(([page,mentions])=>
   witness(sourceFor(page),publication,`${personList(mentions)}. ص${num(page)} من صفحات المهن.`));
  if(entry.new){
   const first=rows[0];
   addDocumentedFamily(records,eras,{
    id:entry.id,name:entry.label,era:3,aliases,place,occupation,relatedFamilies,witnesses,history,
    desc:`يُدرج دليل المهن لسنة ١٩٤٥م ${first.person} تحت «${first.section}»${first.place?` في ${first.place}`:''}.`,
    limits:'يؤرّخ الشاهد حضور الاسم في الدليل ويحدد المهنة أو جهة العمل بحسب السطر. تُثبت صلة الإخوة أو الأولاد أو الشركاء حين يذكرها الدليل صراحة، ويحتاج تحديد أجيال أخرى إلى وثائق تسميها.',
   },edition);
  }else{
   progression(records,entry.id,{aliases,place,occupation,relatedFamilies,witnesses,history,era:[eras[3]]});
  }
 }
 addAdditionalHistories(records);
}

function addAdditionalHistories(records){
 const catalogueEntry=witness(ajjanCatalog,'١٣٥٠هـ، سنة فهرس المكتبة',
  'يدرج فهرس دار الكتب والوثائق العراقية مطبوعًا بعنوان «فهرس مكتبة حامد عجان الحديد» مؤرّخًا بسنة ١٣٥٠هـ.');
 progression(records,'ajjan-al-hadid-directory-1945-family',{
  earliest:catalogueEntry,
  history:[
   section('فهرس المكتبة ومخطوطات الشنقيطي',
    'أقدم مطبوع مؤرّخ أمكن تعيينه باسم حامد عجان الحديد في هذه المراجعة هو فهرس مكتبته لسنة ١٣٥٠هـ. ويذكر الطبّاخ أن عند حامد الكتبي نسخة من فهرست محمد الشنقيطي لمخطوطات المكاتب الإسبانية. ثم يظهر حامد في باب تجارة الكتب من الدليل العربي سنة ١٩٤٥م.',
    ajjanCatalog,ajjanTabbakh,sourceFor(272)),
   section('المكتبة قرب الجامع الكبير',
    'يرجع تقرير تاريخي منشور سنة ٢٠٢٢م افتتاح المكتبة قرب الجامع الكبير إلى سنة ١٧٨٧م، ويذكر أن حامدًا ورثها وعمل على جلب الكتب من عدة بلدان. تاريخ التأسيس هنا من رواية متأخرة عن عمر المكتبة، وإلى جانبه يبقى فهرس سنة ١٣٥٠هـ شاهدًا ببليوغرافيًا مباشرًا باسم حامد.',
    ajjanHistory,ajjanCatalog),
  ],
  limits:'يحدد فهرس سنة ١٣٥٠هـ أقدم مطبوع مؤرّخ عُثر عليه باسم حامد في هذه المراجعة. ويرد تأسيس المكتبة سنة ١٧٨٧م في رواية لاحقة، ويحتاج تعيين المؤسس الأول إلى سجل معاصر.',
 });
 records['ajjan-al-hadid-directory-1945-family'].desc='تجارة الكتب في حلب باسم حامد عجان الحديد، من فهرس مكتبته المؤرّخ بسنة ١٣٥٠هـ إلى قيد الدليل العربي لسنة ١٩٤٥م.';

 for(const [id,person] of [['ayla-directory-1945-family','إسكندر إيلا'],['makrini-directory-1945-family','نعيم مكرينه']]){
  const health=witness(clinic,dateOfClinic,`يسمّي فردينان توتل ${person} بين المشرفين على مستوصف مار آسيا في حلب مع طبيبين آخرين.`);
  progression(records,id,{
   earliest:health,
   history:[section('الإشراف على مستوصف مار آسيا سنة ١٩٤٠م',
    `تسجل حوليات فردينان توتل تنظيم مستوصف مار آسيا بإشراف موريس كوسا ونعيم مكرينه وإسكندر إيلا. ويوضح هذا الخبر موقع ${person} في العمل الطبي قبل قيده في باب أطباء الصحة من الدليل العربي بعد خمس سنوات.`,clinic,sourceFor(id==='ayla-directory-1945-family'?216:217))],
   relatedFamilies:['ayla-directory-1945-family','makrini-directory-1945-family','coussa-consular-yearbook-aleppo-family'].filter(other=>other!==id),
  });
 }
 progression(records,'coussa-consular-yearbook-aleppo-family',{
  history:[section('زملاء موريس في مستوصف مار آسيا',
   'يرد موريس كوسا مع إسكندر إيلا ونعيم مكرينه بين الأطباء المشرفين على مستوصف مار آسيا سنة ١٩٤٠م. ويعين دليل سنة ١٩٤٥م عناوين الثلاثة في حلب ضمن باب أطباء الصحة، في بستان كل آب وشارع بارون والعزيزية على الترتيب.',
   clinic,sourceFor(217),sourceFor(216))],
  relatedFamilies:['ayla-directory-1945-family','makrini-directory-1945-family'],
 });
 progression(records,'kayyali-family',{
  history:[section('عبد الودود الكيالي والمكتبة العصرية',
   'يسجل الدليل العربي عبد الودود كيالي في تجارة الكتب سنة ١٩٤٥م. وفي شرح صورة مؤرخة في ٢٥ آب ١٩٦١م يُسمّى بسام كيالي مع المكتبة العصرية لأبناء عبد الودود كيالي في السويقة بحلب. يضم الشاهدان اسم صاحب القيد التجاري وتسمية المكتبة في خبر لاحق.',
   sourceFor(272),kayyaliBooks)],
 });
 progression(records,'asyun-yearbook-aleppo-family',{
  history:[section('فتح الله أسيون بين المحاماة والنيابة',
   'يضع باب المحامين فتح الله أسيون في بستان كل آب سنة ١٩٤٥م. وتذكره الموسوعة السورية بين مرشحي حلب للجمعية التأسيسية في قائمة حزب الشعب سنة ١٩٤٩م. وتقدم قيود الأسرة السابقة شواهد على أسماء أخرى من أسيون في القضاء وغرفة التجارة.',
   sourceFor(279),asyun1949,'family-salname-1302-p139')],
 });
}
