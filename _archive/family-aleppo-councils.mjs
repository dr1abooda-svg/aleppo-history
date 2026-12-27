import {addDocumentedFamily,reviseFamily,section,witness,unique} from './family-documentary-review.mjs';
import {councilProfiles,councilRows} from './family-aleppo-councils-data.mjs';

const edition='familyAleppoCouncils';
const source=key=>'family-aleppo-councils-'+key;
const council=year=>'family-aleppo-agrarian-followup-council-'+year;
const family=key=>key+'-aleppo-councils-family';
const num=value=>String(value).replace(/[0-9]/g,digit=>'٠١٢٣٤٥٦٧٨٩'[digit]);
const dates={
 1949:'١٩٤٩م، كشف الجمعية التأسيسية',
 1953:'١٢ تشرين الأول ١٩٥٣م، مرسوم رقم ٦٥٥',
 1954:'١٩٥٤م، كشف نتائج دورتي الانتخاب',
 1961:'٥ كانون الأول ١٩٦١م، مرسوم رقم ٥٣٩',
};

const afrin='محمد عبدو علي، جبل الكرد، دراسة تاريخية اجتماعية توثيقية';
const afrinPDF='https://yek-dem.net/ar/wp-content/uploads/2024/10/'+encodeURIComponent('جبل-الكرد-عفرين-بحث-تاريخي-اجتماعي-توثيقي-د.-محمد-عبدو-علي')+'.pdf#page=396';
const krimsti='فراس كرمستي، Die Unruhen von 1850 in Aleppo، نشر وثائق تاريخية، برلين، ٢٠١٤م';
const krimstiPDF='https://archiv.zmo.de/publikationen/Studien_online/ZMO_Studien%2033_Krimsti_2014_digital.pdf#page=';
const album='هوشاماديان، مجموعة مدرسة بوغوص قرمريان، الأرشيف الرقمي المفتوح';
const albumURL='https://www.houshamadyan.org/oda/middle-east/school-agbu-garmirian-lb.html';

const sourceRows={
 'afrin-elections':['أسماء نواب عفرين في دراسة تاريخ المنطقة',afrin,afrinPDF,'ص٣٩٥، فقرتا الوحدة والفترة ١٩٦١–١٩٦٣م',
  'يسجل محمد عبدو علي أربعة فائزين عن عفرين في ١٩٦١م. ويذكر محمد ذهني غباري وأحمد جعفر إسماعيل زاده كذلك عند وصف مجلس الأمة خلال الوحدة.','بحث تاريخي إقليمي'],
 'afrin-mistike':['عزت خليل وبيت كور أحمد المعروف بآل مستكي',afrin,'https://www.tirejafrin.com/wordpress/tirej-10062/','فقرة عائلة كور أحمد',
  'تنسب المادة عزت خليل إلى عائلة مستكي في بعدنلي، وتؤرخ انتخابه في ١٩٥٤م. ويكتب المؤلف في طبعة كتابه بعذنا ويذكر خليلًا في مجلس المحافظة سنة ١٩٧٦م.','بحث ميداني منشور'],
 'baramda':['محمد رشاد برمدا، سيرته وأسماء أسرته','التاريخ السوري المعاصر، ترجمة رشاد برمدا',
  'https://syrmh.com/2020/12/13/'+encodeURIComponent('رشاد-برمدا')+'/','مطلع الترجمة وقسم المحاماة ودورات المجلس',
  'تسمي الترجمة محمد رشاد وتؤرخ مولده في حلب سنة ١٩١٣م. وتذكر زوجته فاطمة وأسماء إخوته وأولاده، وعضويته في المجالس والعمل الوزاري.','ترجمة تاريخية'],
 'reiss':['هاني الريس في فهرس صور دار الوثائق','دار الوثائق الرقمية التاريخية بحلب، مجموعة صور نادرة',
  'https://www.dig-doc.org/index.php?current_index=Mjg4&current_row=Mg%3D%3D&id=MzE%3D&lan=YXI%3D&last_index=NQ%3D%3D&op=ZGlzcGxheV9waG90b19nYWxsZXJ5X2NhdA%3D%3D&page=cGhvdG9fZ2FsbGVyeV9jYXRlZ29yeQ%3D%3D&sort_by=',
  'معرض صور نادرة، بطاقة الأستاذ هاني الريس','تعرّف البطاقة صاحب الصورة بصفته محافظ حلب. وتاريخ ٢٤ آذار ٢٠٢٠م يخص فهرسة الصورة على الموقع.','فهرس صور تاريخية'],
 'partamian-photo':['ليفون وفارتيني بارتاميان في صورة اجتماع حلب سنة ١٩١٤م',album,albumURL,'فقرة Hrag Partamian، وتعليق صورة اجتماع AGBU',
  'تسمّي الصفحة ليفون وفارتيني، وتؤرخ زواجهما في مرعش إلى ١٩١١م وتذكر أولادهما. وتعين صورة جماعية لهما في حلب سنة ١٩١٤م.','صورة مؤرخة وسرد عائلي'],
 'demirdjian-photo':['بيت كريكور وآنيغ دميرجيان من عينتاب إلى حلب',album,albumURL,'فقرة Kegham Telvizian، وتعليق صورة الأسرة',
  'يسمي التعليق كريكور وآنيغ وماريا ولوتكيا وبياتريس وتاتول في صورة عينتاب نحو ١٩٠٧–١٩٠٨م. وتذكر الرواية انتقال البيت إلى حلب سنة ١٩٢٠م ثم إلى لبنان.','صورة وسرد عائلي'],
 'arslanian-photo':['كريكور أرمناغ أرسلانْيان وبضائع النحاس في حلب',album,albumURL,'قسم Arslanian–Baliozian، وصف صورة باب الصيدلية',
  'تعيّن المجموعة كريكور أرمناغ وحَيغانوش دير كارابيديان، وتشرح أن الصورة التقطت أمام صيدلية بحلب وهو يعرض مصنوعات نحاسية آتية من عينتاب.','صورة منشورة مع رواية عائلية'],
};

const nineteenth=[
 ['kubba-fathalla',410,'فتح الله كبّه في رواية سنة ١٨٥٠م','فتح الله كبّه','kubba-fathalla-yusuf-aleppo-ahkam-family',
  'يرد فتح الله برسم كوبا في تقرير محلي عن الصليبة. وتشرح حاشية كرمستي اتصال الرسم بالصيغة الأوروبية Cubbe وتحيل إلى خبر فتح الله عند شارل حوري في ١٨٤٢م. ويظهر فتح الله كبّه أيضًا في بحث الجمرك سنة ١٨٤١م. يميز التقابل بين رسم كوبا في هذه الرواية وبين كوسا في المصادر التجارية.','family-aleppo-ahkam-bowring'],
 ['babinsi-muhammad',411,'البابنسي، محمد آغا وعبد الله بك','محمد آغا البابنسي',null,
  'تصف ترجمة التقرير محمد آغا البابنسي بأنه ابن عم عبد الله بك. ويكرر التقرير الثاني رسم الاسم وصفة القرابة في وصف أحداث تشرين الثاني سنة ١٨٥٠م. ويحفظ جرد سنة ١٨٥١م تفاصيل أخرى من أملاك عبد الله وديونه.','family-saliba-claims-babinsi-inventory',456,['babi-family']],
 ['abduh-basilius',413,'عبده، القس باسيليوس في حلب','باسيليوس عبده',null,
  'يذكر التقرير الأول باسيليوس عبده في خبر يتعلق بدار مطران اللاتين ديمتريوس الأنطاكي. تعيّن الرواية وظيفته الكهنوتية، وتُقرأ صلته بالمطران في سياق خدمة الدار.','family-saliba-claims-antaki-letter'],
 ['qassab-yusuf',415,'القصّاب، يوسف في محلة الشرعسوس','يوسف القصّاب',null,
  'تذكر الوثيقة الأولى يوسف القصّاب في الشرعسوس وتربطه بخدمة جهة قنصلية. وتستعمل الوثيقة الثانية وصف النمساوي. يفيد اختلاف الوصف في طلب سجل القنصلية، ويظل بلد الميلاد والانتساب العائلي بحاجة إلى نص.','family-saliba-claims-homsi-home',442],
 ['barakat-ilyas',415,'بركات، إلياس في خبر كنيسة مار إلياس','إلياس بركات',null,
  'تنقل الحاشية عن المخطوط المحفوظ برقم تاريخ تيمور ٢٠٤١ ذكر إلياس بركات في حماية كنيسة الموارنة. وفي رواية أخرى يرد حراس من دون هذه التسمية. قُيّد الشخص بحسب الحاشية التي تسمّيه صراحةً.','family-saliba-claims-saqqal',null,['barakat-waqf-family']],
 ['soula-michel',443,'صولا، ميشيل في مراسلات القنصلية الإنكليزية','ميشيل صولا',null,
  'يسمي تقرير حلب دار ميشيل صولا. وتصحح حاشية المحقق الوصف القنصلي الوارد في الرواية، فتذكر أنه عمل في خدمة القنصلية وأن يوميات نعّوم بخّاش تذكره في سياق مراسلات سنة ١٨٥٠م.','family-saliba-claims-bakhash'],
 ['yaqin-fathallah',444,'ياقين، فتح الله من الأخوية إلى رواية الصليبة','فتح الله ياقين','yaqin-confraternity-aleppo-family',
  'يعرف دفتر أخوية القربان اسم فتح الله ياقين ضمن السريان، وفيه إلياس ويوسف من حملة اللقب أيضًا. وتسمي رواية الصليبة فتح الله في خبر عام ١٨٥٠م. اجتماع الاسم والمدينة والفترة يدعو إلى المقابلة، وتبقى مطابقة الشخص محتاجة إلى اسم أب أو قيد مستقل.','family-households-confraternity-register'],
 ['kumrukji-sarkis',456,'الجمركجي، سركيس في جمارك حلب','سركيس الجمركجي',null,
  'تصف حاشية التقرير الثاني سركيس الجمركجي وميساق أوغلو بأنهما من موظفي الجمارك. يحفظ النص اسميهما في سياق سنة ١٨٥٠م، وتفيد الصفة والمكان في مراجعة دفتر العاملين في جمرك حلب.',null,null,[family('misak-oglu')]],
 ['misak-oglu',456,'أوغلو، ميساق في جمرك حلب','ميساق أوغلو',null,
  'يورد التقرير اسم ميساق أوغلو ويذكره المحقق ضمن موظفي الجمرك إلى جانب سركيس الجمركجي. يبقى معنى الصيغة العائلية في هذا الموضع بحاجة إلى ضبطها من الأصل العثماني.',null,null,[family('kumrukji-sarkis')]],
 ['sabbagh-naum',420,'نعمة الله الصبّاغ في نص كشف سنة ١٨٥٠م وترجمته','نعمة الله صبّاغ','sabbagh-naum-farjallah-hizam-sabbagh-family',
  'يظهر الاسم في قائمة المصابين ضمن الوثيقة العربية التي نشرها كرمستي. وتقرأه الترجمة في الصفحة المقابلة من الملحق Niʿmatallāh Ṣabbāġ. ترجع الصيغتان إلى أصل واحد، ويظل اسم الأب غير مذكور في الكشف. ومن جهة أخرى يسمّي الفهرس التجاري نعمة الله ابن فرج الله الصبّاغ. يفيد هذا الفرق عند مقابلة اسم المصاب بالتاجر.','family-hizam-sabbagh-sabbagh-naum-1850',398,['sabbagh-family-aleppo']],
];

export const sabbaghRegistryComparison=section('نعمة الله الصبّاغ بين كشف سنة ١٨٥٠م وفهرس التجارة',
 nineteenth.find(([key])=>key==='sabbagh-naum')[5],
 source('sabbagh-naum'),'family-hizam-sabbagh-sabbagh-naum-1850');

const photoFamilies=[
 ['partamian-levon','بارتاميان ودير فارتانيان، ليفون وفارتيني في حلب','partamian-photo','١٩١٤م، صورة اجتماع الجمعية في حلب',
  ['ليفون بارتاميان','فارتيني دير فارتانيان','نوبار بارتاميان','فارتان بارتاميان','Levon Partamian','Varteni Der Vartanian'],
  'تحفظ صورة اجتماع الجمعية الخيرية الأرمنية بحلب اسمَي ليفون وفارتيني. وتسجل الرواية زواجهما في مرعش سنة ١٩١١م، وولادة بيرجوهي سنة ١٩١٢م وكارابيد سنة ١٩١٤م هناك. وتذكر نوبار وفارتان بعد انتقال الأسرة إلى حلب، وتؤرخ وفاة ليفون فيها إلى ١٩٣١م.'],
 ['demirdjian-krikor','دميرجيان، كريكور وآنيغ من عينتاب إلى حلب','demirdjian-photo','١٩٢٠م، الانتقال إلى حلب بحسب الرواية العائلية',
  ['كريكور دميرجيان','آنيغ دميرجيان','ماريا دميرجيان','Krikor Demirdjian','Annig Demirdjian'],
  'تسمي صورة عينتاب نحو ١٩٠٧–١٩٠٨م كريكور وآنيغ، وتعيّن ماريا ولوتكيا وبياتريس وتاتول بين أفراد الصورة. وتقول رواية أحفاد الأسرة إنها غادرت عينتاب سنة ١٩٢٠م إلى حلب ثم إلى لبنان. يثبت تاريخ الصورة وجود الأسرة في عينتاب قبل انتقالها.'],
 ['arslanian-krikor','أرسلانْيان ودير كارابيديان، كريكور وحَيغانوش','arslanian-photo','عشرينيات القرن العشرين وما بعدها، سياق الإقامة في حلب بحسب المجموعة',
  ['كريكور أرمناغ أرسلانْيان','حيغانوش دير كارابيديان','Krikor Armenag Arslanian','Haiganoush Der Garabedian'],
  'تعرف صاحبة المجموعة كريكور أرمناغ أرسلانْيان وحَيغانوش دير كارابيديان بجدّيها لأبيها. وتعرض صورة لكريكور في حلب عند باب صيدلية يعرض فيه مصنوعات نحاسية من عينتاب. وتعطي صورة أسرية منفصلة رسم ألقاب مصاهرة بينها جبجيان وترزيان وموراديان؛ يحدد التعليق وحده قرابات الأشخاص المعيّنين.'],
];

const evidenceRef=key=>key?.startsWith('family-')?key:key?.startsWith('council-')?council(key.split('-')[1]):source(key);
const afrinRows=new Set([127,128,129,130]);
const districtNote='يضع الجدول المنقول هذه الأسطر بعد عنوان منبج. وفي كتاب جبل الكرد ترد مجموعة الأسماء نفسها عن عفرين. ويحتاج ضبط عنوان المجموعة في أصل المرسوم إلى صورة صفحته.';
const variantAliases={
 'ableghatian-krikor':['كريكور أبلغاتيان','كريكور أبليغاتيان'],
 'mistike-izzat':['عزت خليل مستكي','عزت خليل كور أحمد','آل مستكي','Mistikê','بعدنلي','بعذنا'],
 'bakkar-nafi':['نافع محمد هادي بكار'],
 'jasuqa-abdullah':['عبد الله جسوقة'],
 'ghubari-dhihni':['محمد ذهني غباري','محمد ذهني عثمان الغباري'],
};
export const councilWitnessCount=Object.values(councilRows).reduce((total,rows)=>total+Object.keys(rows).length,0);

export function addAleppoCouncilSources(put){
 for(const [key,row] of Object.entries(sourceRows))put(source(key),...row);
 for(const [key,page,title,name,,description,,parallel] of nineteenth){
  put(source(key),title,krimsti,krimstiPDF+page,
   'ص'+num(page-2)+'، الصورة '+num(page)+' في الملف'+(parallel?'، وتقابل الصورة '+num(parallel):''),
   'يرد '+name+' في هذا الموضع من ملحق الدراسة. '+description,'نشر لوثائق حلب');
 }
}

function applyCouncilProfiles(records,eras){
 for(const [key,entries,existing,related,description,support] of councilProfiles){
  const rows=entries.map(([year,number])=>{
   const [name,district]=councilRows[year][number];
   const disputed=year===1961&&afrinRows.has(number);
   const note='البند '+num(number)+'، '+name+(disputed?' ضمن المجموعة المختلف في عنوانها.':' عن '+district+'.');
   return {name,paper:witness(council(year),dates[year],note),disputed};
  });
  const years=unique(entries.map(([year])=>num(year))).join(' و');
  const aliases=unique([...rows.map(row=>row.name),...(variantAliases[key]||[])]);
  const refs=unique([...rows.map(row=>row.paper.ref),...(support?[evidenceRef(support)]:[])]);
  const witnesses=rows.map(row=>row.paper);
  if(key==='baramda-rashad')witnesses.unshift(witness(source('baramda'),'١٩١٣م، تاريخ المولد بحسب الترجمة','تؤرخ الترجمة مولد محمد رشاد برمدا بحلب وتذكر أفراد أسرته.'));
  if(key==='ghubari-dhihni')witnesses.unshift(witness(source('afrin-elections'),'١٩٦٠م، مجلس الأمة خلال الوحدة','يذكر محمد عبدو علي محمد ذهني غباري بين ممثلي عفرين في مجلس الأمة.'));
  const profile={aliases,witnesses,relatedFamilies:related,
   history:[section('صيغ الاسم في كشوف '+years+'م',description+' '+rows.map(row=>row.paper.note).join(' '),...refs)]};
  if(rows.some(row=>row.disputed))profile.history.push(section('عفرين وعنوان المجموعة في كشف ١٩٦١م',districtNote,council(1961),source('afrin-elections')));
  if(existing)reviseFamily(records,existing,{...profile,earliest:key==='ibrahim-alaa'?witnesses[0]:undefined},edition);
  else addDocumentedFamily(records,eras,{...profile,id:family(key),name:aliases[0]+' في السجل النيابي',era:3,occupation:['النيابة'],desc:description,
   limits:'تُقرأ الدائرة بوصفها موضع التمثيل النيابي. وتتحدد روابط القرابة بقدر ما تصرّح به الأسماء والوثائق المشار إليها.',
  },edition);
 }
}

export function applyAleppoCouncilFamilies(records,eras){
 applyCouncilProfiles(records,eras);
 for(const [key,,name,alias,existing,description,comparison,,related=[]] of nineteenth){
  const witnesses=[witness(source(key),'١٨٥٠م، سنة الأحداث الموصوفة',description)];
  const history=[section('رسم الاسم والسياق في الوثيقة',description,source(key),...(comparison?[comparison]:[]))];
  const profile={aliases:[alias],witnesses,history,relatedFamilies:related};
  if(existing)reviseFamily(records,existing,profile,edition);
  else addDocumentedFamily(records,eras,{...profile,id:family(key),name,era:2,desc:description,
   limits:'تخص الرواية الاسم والصفة المذكورين فيها. تبقى امتدادات البيت بحاجة إلى سجلات تسمي الآباء والأبناء.',
  },edition);
 }
 for(const [key,name,ref,date,aliases,description] of photoFamilies){
  addDocumentedFamily(records,eras,{id:family(key),name,aliases,era:3,desc:description,
   witnesses:[witness(source(ref),date,description)],
   history:[section('أسماء الأسرة وموضع الصور',description,source(ref))],
   limits:'تستند الأسماء إلى شروح أصحاب المجموعة. يميز تاريخ كل صورة من تاريخ الإقامة الذي ترويه الأسرة.',
  },edition);
 }
 reviseFamily(records,'sabbagh-family-aleppo',{history:[section('نعمة الله الصبّاغ في قائمة القرن التاسع عشر',
  'تحفظ مطابقة النص العربي بترجمة المحقق اسم نعمة الله في كشف ١٨٥٠م. ويمتاز الشاهد التجاري بتسمية فرج الله أبًا للتاجر، وهي زيادة لازمة لدراسة المطابقة بين القيدين.',
  source('sabbagh-naum'),'family-hizam-sabbagh-sabbagh-naum-1850')]},edition);
}
