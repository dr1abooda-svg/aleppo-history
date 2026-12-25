import {followupWaqfFamilies,newWaqfFamilies} from './family-waqf-followup-data.mjs';

const author='كامل الغزي، نهر الذهب في تاريخ حلب';
const indexKey='family-waqf-index-key';
const abuDargin='family-waqf-abu-dargin';
const saffahBiography='family-bio-ibn-saffah';
const shihnaBiography=page=>'family-bio-shihna-'+page;
const number=n=>String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]);
const digits=n=>number(n)+'هـ';
const ref=page=>'family-waqf-index-'+page;
const url=page=>`https://lib.rafed.net/view.php?b_id=3013&page=${page}&type=c_fbook#pg${page}`;
const unique=items=>[...new Set(items)];
const joinNames=names=>names.join('، ');
const property={ع:'مسقّفات',ر:'أراضٍ',عر:'مسقّفات وأراضٍ'};

export function registerWaqfIndexPages(addSource,sources,entries){
 const pages=unique(entries.flatMap(entry=>entry.rows.flatMap(row=>[row.page,row.through]))).sort((a,b)=>a-b);
 for(const page of pages){
  if(sources[ref(page)])continue;
  const part=page===482?'ختام الجدول الأول وبداية قسم سجلات المحكمة غير المرتّبة زمنيًا'
   :page===486?'ختام قسم سجلات المحكمة وبداية النقول من إدارة الأوقاف'
   :page<482?'جدول سجلات المحكمة الشرعية'
   :page<486?'سجلات المحكمة التي وصف الغزي ترتيب تواريخها بالاضطراب'
   :'جدول القيود المنقولة من سجلات إدارة الأوقاف';
  addSource(ref(page),`جدول الوقفيات الحلبية، ص ${number(page)}`,author,url(page),
   `الجزء الثاني، ص ${number(page)}، ${part}`,
   'تنقل الصفحة أسماء وتواريخ هجرية مختصرة مع نوع العين الموقوفة والجهات المسمّاة في القيود.','جدول وقفيات');
 }
}

export function registerWaqfFollowupSources(addSource,sources){
 registerWaqfIndexPages(addSource,sources,[...newWaqfFamilies,...followupWaqfFamilies]);
 addSource(abuDargin,'زاوية أبي الدرجين ووقف الريحاوي',author,url(55),'الجزء الثاني، ص ٥٥، وصف أبي الدرجين',
  'يصف الغزي بناء يحيى الريحاوي للمبنى ووقفه، ثم يذكر وقف ابنه موسى على الزاوية.','وصف معلم ونقل وقف');
 addSource(saffahBiography,'أحمد ابن السفّاح وجامع السفّاحية','أبو ذر سبط ابن العجمي، كنوز الذهب في تاريخ حلب',
  'https://ablibrary.net/book_content/b/9980/253?lang=ar','ص ٢٥٣، خبر جامع السفّاحية',
  'يصف بناء أحمد ابن السفّاح للجامع والمدرسة وبعض ما تغيّر في موضعهما عند الإنشاء.','كتاب تاريخ');
 const shihna=[
  [59,'ترجمة كمال الدين ابن الشحنة','يذكر تدريسه للفقه وصلته بابنه محب الدين قاضي حلب، ويؤرّخ وفاته بسنة ٧٧٦هـ.'],
  [158,'مولد محب الدين أبي الوليد ابن الشحنة','توثّق الترجمة مولده في حلب سنة ٧٤٩هـ ورحلاته العلمية وتولّيه القضاء في المدينة.'],
  [298,'ترجمة أبي الفضل ابن الشحنة','يذكر نسبه ومولده في حلب سنة ٨٠٤هـ وعودته إليها لإكمال دراسته بعد السفر.'],
 ];
 for(const [page,title,summary] of shihna){
  addSource(shihnaBiography(page),title,'محمد راغب الطبّاخ، إعلام النبلاء بتاريخ حلب الشهباء',
   `https://lib.rafed.net/view.php?b_id=2380&page=${page}&type=c_fbook#pg${page}`,
   'الجزء الخامس، ص '+number(page),summary,'كتاب تراجم');
 }
}

function registerLabel(key){
 if(key==='office')return 'سجلات إدارة الأوقاف';
 if(key==='mixed')return 'قسم سجلات المحكمة الذي لا تترتّب تواريخه زمنيًا';
 return 'جدول سجلات المحكمة الشرعية';
}

function witness(row){
 const places=row.places.map(([name])=>name);
 const beneficiaries=[];
 if(row.relatives)beneficiaries.push('الذرية');
 if(row.charity)beneficiaries.push('الخيرات');
 const localities=places.length?' ويَرِد في بيان الوقف ذكر '+joinNames(places)+'.':'';
 const recipients=beneficiaries.length?' وترد '+beneficiaries.join(' و')+' ضمن الجهات المذكورة.':'';
 return {ref:ref(row.page),date:digits(row.date),note:`يرد اسم ${row.name} في ${registerLabel(row.register)}، في قيد عن ${property[row.property]}.${recipients}${row.detail?' '+row.detail:localities}`};
}

const paragraph=(heading,text,...refs)=>({heading,text,refs:unique(refs)});
const periods=(rows,eras)=>unique(rows.flatMap(r=>r.date===922?[eras[1],eras[2]]:[eras[r.date<922?1:2]]));
const locations=rows=>unique(rows.flatMap(row=>row.places.map(([,point])=>point).filter(Boolean)));
const sourceRefs=rows=>unique(rows.flatMap(r=>[ref(r.page),ref(r.through)]));
const commonLimit='يعود التاريخ إلى القيد كما نقله الغزي. وتحفظ كل إحالة صلة صاحب الاسم بالعين أو الجهة الواردة في ذلك القيد.';
const historyOf=rows=>{
 const first=rows[0];
 const names=unique(rows.map(row=>row.name));
 const aliases=names.length===1?first.name:joinNames(names);
 const span=first.date===rows.at(-1).date?' سنة '+digits(first.date):' بين '+digits(first.date)+' و'+digits(rows.at(-1).date);
 const beneficiary=rows.some(r=>r.relatives)
  ?' يشمل التوثيق قيودًا تُذكر فيها الذرية بين المنتفعين، وتظل أسماء أفرادها مرتبطة بما يصرّح به كل قيد.'
  :rows.some(r=>r.charity)?' تتصل الشواهد بأوقاف وردت فيها الخيرات ضمن أوجه الصرف.':'';
 const description=rows.length===1
  ?`يذكر الغزي ${first.name} سنة ${digits(first.date)} في ${registerLabel(first.register)}. وموضوع القيد ${property[first.property]}.${beneficiary}`
  :`يظهر الاسم في ${number(rows.length)} قيود${span}. وأصحاب الأسماء كما أوردهم الغزي هم ${aliases}.${beneficiary}`;
 const entries=[paragraph('الاسم في الوثائق الوقفية',description,...sourceRefs(rows))];
 const places=unique(rows.flatMap(r=>r.places.map(([name])=>name)).filter(name=>name!=='حلب'));
 if(places.length)entries.push(paragraph('المواضع والجهات المذكورة في الأوقاف',
  `يربط بيان المصارف أو موقع العقار هذه الشواهد بمواضع منها ${joinNames(places)}. وتشير تفاصيل القيود إلى صلة كل اسم بالموضع الوارد معه.`,...sourceRefs(rows.filter(r=>r.places.length))));
 return entries;
};

const profiles={
 'ibn-saffah-waqf-followup-family':{
  aliases:['أحمد بن صالح بن أحمد السفّاح'],
  place:['saffahiyya','bazzah'],
  related:['saffahiyya-madrasa','saffahiyya-quarter'],
  occupation:['التعليم','القضاء'],
  history:[
   paragraph('بيت السفّاح في وثيقة الوقف ووصف الجامع','يذكر جدول الغزي المدرسة والجامع عند قيد سنة ٨٢٧هـ. ويسمّي أبو ذر سبط ابن العجمي أحمد بن سبط بني السفّاح، ويصف إنشاءه الجامع والمدرسة والعمل في موضع المعصرة القديمة عند بناء الجامع.',ref(492),saffahBiography),
   paragraph('المدرسة في ساحة بزّة','يُسمّي فهرس آركنت القاضي أحمد بن صالح بن أحمد السفّاح، ويؤرّخ بناء المدرسة بسنة ٨٢٨هـ عند ساحة بزّة قرب جامع العدلية. فتؤرّخ الوقفية شاهد الاسم، وتؤرّخ بطاقة العمارة بناء المدرسة في السنة التالية.',ref(492),'arch-saffahiyya'),
  ],
 },
 'tadifi-waqf-followup-family':{
  history:[paragraph('الخانقاه والجهة الغربية من القلعة','يسمّي القيد جمال الدين التادفي، ويورد مسقّفات وأراضي مع ذكر الذرية والخيرات. ويعيّن المؤرّخ موقع خانقاه أم الملك السعيد على حافة الخندق تحت القلعة من الغرب، فيتيح ربط الوقف بموضع محدّد.',ref(489))],
 },
 'qutunji-waqf-followup-family':{
  history:[paragraph('واقفة العقيلية','يسمّي القيد فاطمة بنت ياسين القطنجي ويذكر جامع العقيلية في زقاق بنقوس، ثم يشير إلى مسجد قريب من الدار الموقوفة. ويذكر الغزي وقفَين لفاطمة في السجل نفسه في سنة ١٢٠٤هـ، بالإضافة إلى هذا الوقف.',ref(484))],
 },
 'qawuqji-waqf-followup-family':{
  history:[paragraph('القيدان وأسماء الجوامع','يرد أحمد أفندي قاوقجي سنة ١١٨٣هـ في قيد يسمّي الزينبية وجامع الحيّات وجامع السيدة عند باب السراي. ويعود الاسم في قيد سنة ١٢٠١هـ يذكر الذرية. وتُعرض الصيغتان لمقابلة العين والجهة في كل سجل.',ref(496))],
 },
 'khayyat-waqf-followup-family':{
  history:[paragraph('ذكر الخيّاط في القرنين الحادي عشر والثاني عشر','يبدأ الشاهد بوقف في سنة ١٠٣٩هـ يسمّي الشيخ علي الخيّاط في نسبة ابنته إليه. وتعود الصيغة في قيود تذكر عطاء الله بن محمد الخيّاط في النصف الثاني من القرن الثاني عشر، ومنها قيود تشير إلى مساجد وفقراء في حلب.',ref(429),ref(443),ref(449),ref(475),ref(483))],
  limits:'يسمّي القيد الأقدم الأب عليًا ويذكر ابنته بصلة البنوة. وتظل صلة عطاء الله بن محمد بهذا الفرع بحاجة إلى نصّ صريح.',
 },
 'mashhadi-waqf-followup-family':{
  history:[paragraph('الوقف بين مسجد خير الله والأنجق','يسمّي قيد سنة ١١٩٣هـ علي بن إبراهيم المشهدي ويربط وقفه بمسجد خير الله في محلة الأكراد. ويظهر بالاسم ذاته في سنة ١٢٠١هـ عند ذكر زاوية الأنجق، كما ترد صيغة أخرى للاسم عند ذكر قسطل الحرمي في السنة نفسها.',ref(447),ref(486),ref(491))],
 },
 'babilli-waqf-followup-family':{
  history:[paragraph('زليخا وحسين في سجل واحد','يسجل الغزي في سنة ١١٦٧هـ اسم زليخا بنت أحمد البابللي واسم حسين بن ناصر البابللي. ويذكر وقفًا آخر لزليخا على جامع في قرية بابلي. تمثل إدارة الأوقاف الحلبية إطار توثيق القيد، ويعين اسم القرية جهة الوقف المذكورة فيه.',ref(486))],
 },
 'kaykaldi-waqf-followup-family':{
  history:[paragraph('شاهدان من العصر المملوكي','يذكر جدول إدارة الأوقاف أبا بكر الكيكلدي في سنة ٧٨٣هـ، وعماد الدين الكيكلدي في سنة ٨٦٥هـ. ويضع في كلا القيدين الذرية والخيرات بين الجهات المذكورة، فتتضح صيغة الاسم في موضعين يؤرّخهما الجدول الهجري.',ref(495))],
 },
 'hariri-waqf-followup-family':{
  relatedFamilies:['hariri-siwasi-family'],
  history:[paragraph('الاسم في قيدين','ذكر الغزي عبد الوهاب الحريري سنة ١١٣٢هـ، ثم محمد بن حسن حريري سنة ١١٧٦هـ في قيد يشير إلى الزاوية العقيلية. وتتيح المقابلة بين القيدين تتبّع اللقب وصيغته مع أداة التعريف أو من دونها.',ref(432),ref(498))],
  limits:'تثبت البطاقة ورود اللقب عند أصحاب القيود. والحريري السيواسي فرع مفهرس بشاهد مستقل، وصلته بأصحاب هذه القيود تحتاج إلى توثيق صريح.',
 },
 'rihawi-family':{
  aliases:['الأريحاوي','يحيى بن الحاج موسى الريحاوي ابن أحمد النحلاوي','موسى بن يحيى الأريحاوي'],
  earliest:{ref:abuDargin,date:'٩٥٠هـ',note:'يؤرّخ الغزي بناء يحيى بن الحاج موسى الريحاوي ابن أحمد النحلاوي لزاوية أبي الدرجين في حلب.'},
  history:[
   paragraph('فرع يحيى ووقف أبي الدرجين في القرن العاشر','أرّخ الغزي بناء يحيى بن الحاج موسى الريحاوي ابن أحمد النحلاوي للزاوية بسنة ٩٥٠هـ. ووقف يحيى سنة ٩٥٣هـ على ذريته على أن يعود الوقف إلى الزاوية بعد انقراضها، ثم وقف ابنه موسى للزاوية سنة ٩٨٩هـ.',abuDargin,ref(493)),
   paragraph('صيغتا الريحاوي والأريحاوي','وصف الغزي الموضع باسم الريحاوي، بينما يضع جدول الأوقاف الاسمين يحيى بن موسى وموسى بن يحيى تحت صيغة الأريحاوي. وتتطابق سنتا الوقفين والجهة المذكورة. ويخصّ وصف الطبّاخ في البطاقة فرع مصطفى الريحاوي وابن أخيه محمد خير في القرن الثالث عشر.',abuDargin,ref(493),'family-bio-rihawi'),
  ],
  limits:'يعيّن وصف الزاوية صلة الأب بالابن في فرع يحيى وموسى. وتحتاج صلتهم بفرع مصطفى الريحاوي، المتأخر زمنيًا، إلى شاهد إضافي.',
 },
 shihna:{
  related:['ibn-shihna-nuzhat-officials'],
  aliases:['آل الشحنة','محمد بن محب الدين الشحنة','محب الدين أبو الوليد ابن الشحنة','أبو الفضل ابن الشحنة'],
  earliest:{ref:shihnaBiography(158),date:'٧٤٩هـ',note:'يؤرّخ الطبّاخ ولادة محب الدين أبي الوليد ابن الشحنة في حلب سنة ٧٤٩هـ.'},
  witnesses:[
   {ref:shihnaBiography(59),date:'٧٧٦هـ',note:'يؤرّخ الطبّاخ وفاة كمال الدين ابن الشحنة ويعرّفه بصفته والد محب الدين قاضي حلب.'},
   {ref:shihnaBiography(298),date:'٨٠٤هـ',note:'يؤرّخ المصدر مولد القاضي أبي الفضل ابن الشحنة في حلب، ويسمّي آباءه في سلسلة نسبه.'},
  ],
  history:[
   paragraph('أسرة في القضاء والتأليف','يذكر الطبّاخ كمال الدين وولده محب الدين أبا الوليد، صاحب «روض المناظر». ولد أبو الوليد في حلب سنة ٧٤٩هـ، وأخذ عن شيوخ المدينة وارتحل إلى دمشق والقاهرة. ثم عُيّن في قضاء حلب في عهد السلطان الأشرف شعبان سنة ٧٧٨هـ.',shihnaBiography(59),shihnaBiography(158)),
   paragraph('الجيل التالي وقيود الوقف','ولد أبو الفضل ابن الشحنة في حلب سنة ٨٠٤هـ، ودرس فيها قبل سفره مع أبيه وعاد إليها فأكمل دراسته. ويرد في سجل سنة ٨٥٤هـ اسم محمد بن محب الدين الشحنة في قيد يذكر الذرية والخيرات. وتتيح مقارنة هذه المواضع تمييز من تسمّيهم المصادر بصيغ متشابهة.',shihnaBiography(298),ref(487)),
   paragraph('مدرسة بني الشحنة','يصف الغزي صحن المدرسة وحجراتها، وينقل نقشًا يؤرّخ تجديد بابها الخارجي سنة ١٢٨١هـ. وتفرد الموسوعة مادة عن المدرسة والتربة، ومادة تقرأ ما نقله الغزي عن ابن الشحنة في وصف إدارة حلب.','ghazzi-shihna-school','ghazzi-shihna-tomb','ghazzi-shihna-history'),
  ],
  limits:'يعتمد تاريخ ٧٤٩هـ على ترجمة مولد أبي الوليد. ويعود تاريخ ٨٥٤هـ إلى قيد الوقف، بينما ينسب تاريخ ١٢٨١هـ إلى إصلاح باب المدرسة.',
 },
 'zahrawi-family':{
  history:[paragraph('الزهراوي في القيود المتباعدة','يورد الغزي أحمد بن حمزة الزهراوي في قيد سنة ٧١٥هـ. وترد صيغة أحمد أفندي الزهراوي في قيد سنة ١٠٦٤هـ يشير إلى المشاهد، ثم يذكر الغزي أحمد وبهاء الدين ابني إبراهيم الزهراوي سنة ١٠٦٦هـ. ويضاف قيد مصطفى بن محمد الزهراوي في أواخر العهد العثماني إلى هذه الشواهد.',ref(492),ref(485),'b7-499-endowments')],
  limits:'يحفظ الجدول سنة ٧١٥هـ لقيد أحمد بن حمزة. ويثبت النص صلة أحمد وبهاء الدين بأبيهما إبراهيم في قيد ١٠٦٦هـ. وتحتاج الصلة بين هذه القيود المتباعدة إلى توثيق مستقل.',
 },
 'sayyadi-family':{
  history:[paragraph('الدار والزاوية في سجلّين','يذكر فهرس دار الإفتاء اسم حسن وادي بصفته أبا أبي الهدى الصيّادي، ويربطه بقسم السكن في الدار. ويضيف جدول إدارة الأوقاف قيد الشيخ حسن أفندي وادي سنة ١٢٩٨هـ الذي يذكر زاويته.',ref(498),'arch-ifta')],
 },
 'bustani-aleppo-family':{
  history:[paragraph('البستاني في سجل الوقف','يضيف جدول إدارة الأوقاف شاهد كمال الدين البستاني في سنة ١٠٣٠هـ. وهو شاهد للاسم في سجل وقفي يُعرض إلى جانب الشاهد المعماري المتأخر لاسم مالكي دار البستاني في باب قنسرين.',ref(489),'family-house-bustani')],
  limits:'يرجع شاهد ١٠٣٠هـ إلى كمال الدين في جدول الوقفيات، وتعود تسمية الدار إلى ملّاكها في القرن العشرين. وتحتاج الصلة بينهما إلى وثيقة عائلية أو عقارية صريحة.',
 },
 'bayluni-waqf-family':{
  history:[paragraph('زاوية البيلوني','يرد فتح الله بن محمود البيلوني في وقف سنة ١٠٤١هـ، وفيه ذكر زاوية البيلوني. أما قيد ٩٩٠هـ فيسمّي الشيخ محمود بن محمد البيلوني. ويمكن استخدام الصيغتين والصفحتين لمراجعة صلة الفرع بالمؤسسة.',ref(428),ref(487))],
 },
 'muwaqqi-aleppo-family':{
  earliest:{ref:ref(443),date:'١١٧٨هـ',note:'يسمّي جدول سجلات المحكمة عبد الله وحسن بن أسعد الموقّع في قيد وقف على الذرية.'},
  history:[paragraph('الموقّع بين وقف الذرية وباب النصر','يذكر سجل المحكمة عبد الله وحسن بن أسعد الموقّع في سنة ١١٧٨هـ. وفي سجل سنة ١١٨٧هـ يرد اسم عبد الله وحسب الله موقع، ويذكر القيد الذرية وفقراء محلة باب النصر. وترد فاطمة بنت أمين الموقّع في قيد لاحق، فتتيح الشواهد مقارنة صيغ الاسم وتتبّع كل صاحب وقف في وثيقته.',ref(443),ref(498),'b10-mawahibi-waqf-women')],
 },
 'ashekji-waqf-family':{
  aliases:['إشكجي'],
  earliest:{ref:ref(501),date:'١١٤٨هـ بحسب سجل إدارة الأوقاف',note:'يرد اسم مريم بنت خليل أشكجي في سجل إدارة الأوقاف سنة ١١٤٨هـ. وتذكر سجلات المحكمة الاسم نفسه سنة ١٢٤٨هـ، مع اشتراك القيدين في ذكر الشعبانية.'},
  history:[paragraph('أشكجي بين سجلّين','يضع فهرس سجلات المحكمة قيد مريم بنت خليل أشكجي سنة ١٢٤٨هـ، ويذكر جامع عثمان باشا والمدرسة الشعبانية ومسجدًا في الفرافرة. ويضع جدول إدارة الأوقاف قيدًا بالاسم نفسه سنة ١١٤٨هـ، مع ذكر العثمانية والشعبانية. يبلغ الفارق بين السنتين قرنًا في طباعة الجدول.',ref(501),ref(467))],
  limits:'تُعرض السنتان كما وردتا، إلى أن تتيح مقابلة نصّي الوقف التمييز بين قيدين مستقلّين أو اختلاف في نقل تاريخ قيد واحد.',
 },
 'tabbakh-family':{
  history:[paragraph('اللقب في سجلات أقدم','يظهر سليمان بن شمس البغدادي الطبّاخ في قسم السجلات غير المرتّبة زمنيًا عند سنة ١٠٠٧هـ. أما الترجمة المفصّلة لمحمود أفندي فيسندها راغب الطبّاخ إلى آبائه الذين سمّاهم في الكتاب.',ref(482),'family-bio-tabbakh')],
  limits:'سلسلة الآباء المصرّح بها في ترجمة محمود تخصّ فرع المؤرّخ راغب. وتوثّق الوقفيات أسماء أخرى ورد فيها لقب الطبّاخ.',
 },
};

export function addIndexedWaqfFamilies(records,eras,entries,details={}){
 for(const entry of entries){
  const {id,name,variants,rows}=entry;
  const p=details[id]||{};
  if(records[id])throw Error('Duplicate family '+id);
  const witnesses=rows.map(witness);
  const history=[...historyOf(rows),...(p.history||[])];
  const refs=unique([...sourceRefs(rows),indexKey,...history.flatMap(section=>section.refs)]);
  records[id]={id,name,title:'أسرة '+name,kind:'أسرة',
   desc:`تسجّل الوقفيات الحلبية اسم ${rows[0].name} في ${digits(rows[0].date)}.`,
   aliases:unique(['آل '+name,...variants,...rows.map(row=>row.name),...(p.aliases||[])]),
   era:periods(rows,eras),place:unique([...locations(rows),...(p.place||[])]),occupation:unique(['الوقف',...(p.occupation||[])]),
   witnesses,earliest:witnesses[0],history,refs,limits:p.limits||commonLimit,related:p.related||[],relatedFamilies:p.relatedFamilies||[]};
 }
}

export function registerWaqfFollowupRecords(records,eras){
 addIndexedWaqfFamilies(records,eras,newWaqfFamilies,profiles);
 for(const {id} of newWaqfFamilies){
  records[id].familyExpansion='waqf-followup';
  records[id].familyUpdate='waqf-new';
 }
 for(const {id,order,rows} of followupWaqfFamilies){
  const record=records[id];
  if(record?.kind!=='أسرة')throw Error('Unknown family '+id);
  const p=profiles[id]||{};
  const witnesses=rows.map(witness);
  const earlier=p.earliest||(order==='replace'?witnesses[0]:null);
  record.earliest=earlier||record.earliest||record.witnesses[0];
  const additional=witnesses.filter(w=>w.ref!==p.earliest?.ref||!p.earliest.date.startsWith(w.date));
  const newlyDated=[...(p.earliest?[p.earliest]:[]),...(p.witnesses||[]),...additional];
  const prior=record.witnesses.filter(w=>w.ref!==p.earliest?.ref||w.date!==p.earliest.date);
  record.witnesses=earlier?[...newlyDated,...prior]:[...prior,...newlyDated];
  record.history=[...(p.history||historyOf(rows)),...(record.history||[])];
  record.refs=unique([...record.refs,...sourceRefs(rows),indexKey,...record.history.flatMap(section=>section.refs),...newlyDated.map(w=>w.ref)]);
  record.aliases=unique([...record.aliases,...rows.map(row=>row.name),...(p.aliases||[])]);
  record.place=unique([...record.place,...locations(rows)]);
  record.era=unique([...record.era,...periods(rows,eras)]);
  record.occupation=unique([...record.occupation,'الوقف']);
  record.related=unique([...record.related,...(p.related||[])]);
  if(p.limits)record.limits=p.limits;
  record.familyUpdate='waqf-updated';
 }
}
