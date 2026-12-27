import {addDocumentedFamily,reviseFamily,section,witness,unique} from './family-documentary-review.mjs';
import {yearbookPeople,institutionalPeople} from './family-aleppo-education-yearbook-data.mjs';

const edition='familyAleppoEducationYearbook';
const id=key=>key+'-aleppo-education-family';
const ref=key=>'family-aleppo-education-yearbook-'+key;
const num=value=>String(value).replace(/[0-9]/g,digit=>'٠١٢٣٤٥٦٧٨٩'[digit]);
const editionCodes={1316:['D02473131600000001',4],1318:['D02473131800000003',10],1321:['D02473132100000006',10]};
const publisher='سالنامة نظارة المعارف العمومية العثمانية، نسخة مصوّرة في مكتبة إيسام';
const repo='https://isamveri.org/pdfsal/indir.php?kodno=';
const profiles=[...yearbookPeople,...institutionalPeople];
const pageKey=(year,page)=>year+'-'+page;
const sourceLinks={
 '1318-1272':['مكتبة جندي زاده في طبعة ١٣١٨هـ',publisher,repo+editionCodes[1318][0]+'#page=1282','ص١٢٧٢ المطبوعة، الصورة ١٢٨٢','يحفظ الجدول اسم المكتبة ومحلّتها، وتضيف طبعة ١٣٢١هـ اسم الشيخ صالح في خانة الباني.','سالنامة عثمانية مصوّرة'],
 'higher-study':['قراءات حديثة لأسماء مدرّسي إعدادية حلب','بشرى إلچيتشيغي وعلي يلماز، دراسة إعدادية حلب في سالنامات المعارف، ٢٠٢١م',
  'https://acikerisim.aku.edu.tr/server/api/core/bitstreams/007abc4b-7a08-4936-833c-fede8714c838/content#page=6',
  'الجدول ١، ص٥٦–٥٨، ومناقشة قراءة الأسماء في الخاتمة',
  'يقابل الباحثان عدة أعداد من سالنامة المعارف، ويذكران اختلافات في نقل أسماء المديرين والمعلمين. تعيد بطاقات الدليل ضبط الأسماء من الصور العثمانية حيث أمكن.','دراسة جامعية'],
 'ghazzi-press':['يوسف مطر وسليم مطر في تاريخ المطبعة المارونية','كامل الغزي، نهر الذهب في تاريخ حلب',
  'https://lib.rafed.net/view.php?b_id=3013&page=395&type=c_fbook','ص٣٩٠، خبر الكنيسة القديمة والمطبعة',
  'ينسب الغزي تأسيس المطبعة المارونية إلى المطران يوسف مطر سنة ١٨٥٧م. ويصف سليم مطر القائم بإدارتها عند تأليف الكتاب بأنه ابن أخي يوسف.','تاريخ محلي'],
 'hebrew-print':['بيت ساسون ويشعيا ديّان وعزرا جوجاتي في مطابع حلب','إبراهام كوهين الطويل، المركز العالمي لتراث يهود حلب',
  'https://aleppojews.co.il/'+encodeURIComponent('הדפוס-העברי-בחלב')+'/','فقرتا أعمال ساسون والمطبعتين التاليتين',
  'يؤرّخ الباحث تأسيس مطبعة ساسون إلى ١٨٦٥م، ومطبعة يشعيا ديّان المعروفة بالداودية إلى ١٨٨٧م، ثم مطبعة عزرا جوجاتي إلى ١٩١٠م.','دراسة في تاريخ الطباعة'],
 'sasson-book':['إلياهو حاي ساسون في فهرس كتاب مطبوع بحلب سنة ١٨٦٧م','مركز الفن اليهودي، فهرس مجموعة غروس',
  'https://cja.huji.ac.il/browser.php?id=38886&mode=set','السجل ٣٨٨٨٦، بيانات كتاب Hamevakesh وملاحظات تاريخ الطباعة',
  'يعرف الفهرس نسخة من أحد أوائل الكتب العبرية المطبوعة بحلب، ويعين إلياهو ابن إبراهام ساسون. ويذكر معاونة أخيه موشيه في الطباعة.','فهرس مطبوعات ونسخ مصوّرة'],
 'ahdal-autobiography':['محمد أديب الأهدلي، من رشدية الجسر إلى الإفتاء والقضاء','محمد أديب الأهدلي، سيرته المنقولة في رابطة العلماء السوريين، من كتاب القول الأعدل',
  'https://islamsyria.com/biographies/'+encodeURIComponent('العلامة-القاضي-الشيخ-محمد-أديب-الأهدلي-اليماني-رحمه-الله-تعالى'),
  'فقرة النص المنقول من السيرة، وتقابلها طبعة حمص ١٣٥٩هـ',
  'يتتبع المؤلف تعلّمه وخلافته والده في إفتاء الجسر وتعييناته في جرابلس وأعزاز والباب ومنبج وحارم وحلب.','سيرة ذاتية منشورة'],
 'ahdal-lineage':['محمد أديب بن عزي بن حسن الأهدلي','خير الدين الزركلي، الأعلام، ج٦، ص٢٨',
  'https://fahares.net/sources/zirikli/6/28-4','ترجمة الأهدلي وبيان سلسلة آبائه',
  'يسمي الأعلام أباه عزيًا وجدّه حسنًا، ويتابع السلسلة إلى القادري وعمر. ويضع مولده عام ١٣١٢هـ في الشغر القديم.','معجم تراجم'],
 'ahdal-book':['طبعة القول الأعدل في تراجم بني الأهدل','محمد أديب الأهدلي اليماني، حمص، ١٣٥٩هـ',
  'https://archive.org/details/20200208_20200208_1637','نسخة مصوّرة من طبعة حمص، باب الأهدليين في الشغر والسيرة الذاتية في قسم متأخر',
  'يحفظ الكتاب ترجمة المؤلف وآباءه وأخبار المدرسة الرشدية في الجسر. وتحدد الطبعة تواريخ كل ترجمة بحسب ما أورده المؤلف.','كتاب عائلي مصوّر'],
};
const auxiliary=[
 ['dayyan-isaiah','ديّان، يشعيا ومطبعة الداودية في بحسيتا','hebrew-print','١٨٨٧م، بدء عمل المطبعة في رواية تاريخ الطباعة',
  ['يشعيا ديان','إشعيا ديان','Isaiah Dayyan','ישעיה דיין'],'تضع دراسة الطباعة العبرية تأسيس يشعيا ديّان للمطبعة المعروفة بالداودية سنة ١٨٨٧م. وتورد سالنامة ١٣٢١هـ المطبعة في بحسيتا، باسم الحاخام شعبان في خانة الامتياز. يحفظ المصدران صفتَي التأسيس والامتياز، مع اختلاف التاريخين.',
  [id('shaban-press')],ref('1321-469')],
 ['sasson-eliyahu','ساسون، إبراهام وولداه إلياهو حاي وموشيه في الطباعة','sasson-book','١٨٦٧م، طبعة حلبية في فهرس مجموعة غروس',
  ['إبراهام ساسون','إلياهو حاي ساسون','موشيه ساسون','Avraham Sasson','Eliyahu Hai Sasson'],'يؤرخ فهرس الكتاب نسخة حلبية إلى ١٨٦٧م ويسمي إلياهو حاي ابن إبراهام ساسون. ويذكر تعاون إبراهام في اختيار ما يطبع، ومعاونة موشيه أخي إلياهو في العمل. انتقل نشاط المطبعة لاحقًا إلى القدس عام ١٨٧٣م بحسب الفهرس.',
  ['sassoon-aleppo-merchant-family'],ref('hebrew-print')],
 ['jouegati-ezra','جوجاتي، عزرا ومسار مطبعة الشالم في حلب','hebrew-print','١٩١٠م، تاريخ إنشاء المطبعة في دراسة كوهين الطويل',
  ['عزرا جوجاتي','إزرا حييم جوجاتي','Ezra Hayyim Jouegati'],'ينسب تاريخ الطباعة إلى عزرا جوجاتي، القادم من دمشق، تأسيس مطبعة الشالم في حلب سنة ١٩١٠م بعد تعلمه الطباعة في القدس. ويذكر كتاب مناشه سيتحون بين أوائل أعمالها، ودراسة مئير نحمد عن مصحف حلب بين آخرها سنة ١٩٣٣م.',
  [id('sasson-eliyahu'),id('dayyan-isaiah')]],
 ['ahdal-adib','الأهدلي اليماني، محمد أديب بن عزي من الشغر إلى حلب','ahdal-lineage','١٣١٢هـ / ١٨٩٤م، مولد محمد أديب في الشغر القديم',
  ['محمد أديب الأهدلي','محمد أديب بن عزي بن حسن الأهدلي','عزي الأهدلي','القادري الأهدلي'],'يسمي المعجم محمد أديب بن عزي بن حسن بن القادري بن عمر. ويذكر الأهدلي في سيرته تعلّمه في زاوية الأسرة ثم في رشدية الجسر. ويؤرخ توليه الإفتاء خلفًا لأبيه إلى تشرين الثاني ١٩١٨م، ثم ينتقل إلى جرابلس وأعزاز والباب ومنبج وحارم، ويؤرخ انتقاله قاضيًا إلى حلب في شباط ١٩٣٥م. يختلف هذا التاريخ عن ذكر حلب سنة ١٩٣٣م في الأعلام. وتنتهي ترجمته إلى تأليف القول الأعدل.',
  [id('yemeni-jisr-library'),'ahdali-saad-yemeni-aleppo-family'],ref('ahdal-autobiography'),ref('ahdal-book')],
];

function pageSections(){
 const pages=new Map();
 for(const [,name,witnesses] of profiles){
  for(const [year,page,place,role] of witnesses){
   const key=pageKey(year,page);
   if(!pages.has(key))pages.set(key,{year,page,entries:[]});
   pages.get(key).entries.push({name,place,role});
  }
 }
 return pages;
}
const pages=pageSections();
export const educationWitnessCount=profiles.reduce((count,[,,witnesses])=>count+witnesses.length,0);

export function addAleppoEducationYearbookSources(put){
 for(const [key,{year,page,entries}] of pages){
  const [code,offset]=editionCodes[year];
  const places=unique(entries.map(item=>item.place));
  put(ref(key),'قيود '+places[0]+' في سالنامة '+num(year)+'هـ',publisher,
   repo+code+'#page='+(page+offset),
   'ص'+num(page)+' المطبوعة، الصورة '+num(page+offset)+' في الملف، طبعة '+num(year)+'هـ',
   'المواضع المقروءة في هذه الصفحة: '+places.join('، ')+'. ومن الأسماء '+unique(entries.map(item=>item.name)).slice(0,6).join('، ')+'.',
   'سالنامة عثمانية مصوّرة');
 }
 for(const [key,props] of Object.entries(sourceLinks))put(ref(key),...props);
}

export function applyAleppoEducationYearbookFamilies(records,eras){
 for(const [key,name,entries,description,aliases=[],existing,related=[],support,earlier] of profiles){
  const witnesses=entries.map(([year,page,place,role])=>witness(ref(pageKey(year,page)),num(year)+'هـ، طبعة سالنامة المعارف',name+'، '+role+' في '+place+'.'));
  const refs=unique(witnesses.map(item=>item.ref).concat(support?[/^(family-|b[0-9]+-)/.test(support)?support:ref(support)]:[]));
  const profile={aliases:[name,...aliases],witnesses,relatedFamilies:related,
   history:[section('الاسم في صور السالنامة',description,...refs)],
   occupation:[entries[0][2].includes('مطبعة')?'الطباعة':entries[0][2].includes('مكتبة')?'المكتبات':'التعليم والعمل الإداري'],
  };
  if(existing)reviseFamily(records,existing,{...profile,earliest:earlier?witnesses[0]:undefined},edition);
  else addDocumentedFamily(records,eras,{...profile,id:id(key),name:name+' في '+entries[0][2],era:2,desc:description,
   limits:'يؤرخ الشاهد للظهور في المدرسة أو الإدارة بحسب طبعة السالنامة. وتثبت القرابة عندما يعطي النص اسم الوالد أو يصرّح بالصلة.',
  },edition);
 }
 for(const [key,name,source,date,aliases,description,related,...more] of auxiliary){
  addDocumentedFamily(records,eras,{id:id(key),name,aliases,era:2,desc:description,
   witnesses:[witness(ref(source),date,description)],history:[section('الشاهد وتاريخ عمل الأسرة',description,ref(source),...more)],relatedFamilies:related,
   limits:'تفصل الشواهد بين الأدوار التي تعطيها الوثائق، وتحفظ اختلاف التواريخ والصفات عند المقابلة.',
  },edition);
 }
 reviseFamily(records,'matar-print-family',{
  history:[section('يوسف مطر وسليم بين خبر التأسيس وسجل الامتياز',
   'ينسب الغزي تأسيس المطبعة المارونية سنة ١٨٥٧م إلى المطران يوسف مطر ويعيّن مديرها سليم مطر ابن أخيه. وتسمي سالنامة المعارف في ص٤٦٩ نعّوم إلياس حكيم صاحب الامتياز وتضع ١٢٤٦هـ في خانة الافتتاح. يختلف التاريخ الوارد في السالنامة عن خبر المؤرخين المحليين. ويُسجّل تاريخ كل شاهد والصفة التي يثبتها.',
   ref('ghazzi-press'),ref('1321-469'),'b8-tabbakh-aleppo-printing')],
  relatedFamilies:[id('hakim-naum-press')],
 },edition);
}
