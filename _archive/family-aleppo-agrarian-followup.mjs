import {addDocumentedFamily,reviseFamily,section,witness} from './family-documentary-review.mjs';
import {landEntries} from './family-aleppo-agrarian-roll-data.mjs';
import {remainingLandEntries,followupLandGroups,parliamentaryEntries} from './family-aleppo-agrarian-followup-data.mjs';

const edition='familyAleppoAgrarianFollowup';
const ref=key=>'family-aleppo-agrarian-followup-'+key;
const id=key=>key+'-aleppo-agrarian-followup-family';
const old=key=>key+'-aleppo-agrarian-roll-family';
const arabic=value=>String(value).replace(/[0-9]/g,digit=>'٠١٢٣٤٥٦٧٨٩'[digit]);
const syr=(path,slug)=>'https://syrmh.com/'+path+'/'+encodeURIComponent(slug)+'/';
const rollURL=syr('2023/12/07','أسماء-المالكين-الذين-شملهم-قانون-الإص-4');
const rollCredit='التاريخ السوري المعاصر، عن عبد الله حنّا، ملامح من تاريخ الفلاحين، المجلد الرابع';
const rollDate='كشف الإصلاح الزراعي المرتبط بقانون ١٩٥٨م وتعديله في ١٩٦٣م';
const afrinCredit='محمد عبدو علي، جبل الكرد، دراسة تاريخية اجتماعية توثيقية، الفصل الرابع';
const afrinPDF='https://www.tirejafrin.com/wordpress/wp-content/uploads/tirej-archive/52/5299af43f61ef9617f4b7f138bfb7b11174aa75f5d84c4db2afab22ca227b09d.pdf';
const archiveURL='https://www.tirejafrin.com/wordpress/%D8%AC%D8%A8%D9%84-%D8%A7%D9%84%D9%83%D8%B1%D8%AF-%D8%AF-%D9%85%D8%AD%D9%85%D8%AF-%D8%B9%D8%A8%D8%AF%D9%88-%D8%B9%D9%84%D9%8A/';

const councils={
 1947:['المجلس النيابي سنة ١٩٤٧م',syr('2019/07/13','المجلس-النيابي-في-سورية-1947'),'٧ آب ١٩٤٧م، مرسوم تسمية أعضاء المجلس رقم ٨٠٨'],
 1949:['الجمعية التأسيسية سنة ١٩٤٩م',syr('2019/07/13','الجمعية-التأسيسية-في-سورية-1949'),'١٩٤٩م، كشف أعضاء الجمعية التأسيسية'],
 1953:['المجلس النيابي سنة ١٩٥٣م',syr('2019/07/13','مجلس-النواب-1953'),'١٢ تشرين الأول ١٩٥٣م، مرسوم تسمية أعضاء المجلس رقم ٦٥٥'],
 1954:['المجلس النيابي سنة ١٩٥٤م',syr('2019/07/13','المجلس-النيابي-في-سورية-1954'),'١٤ تشرين الأول ١٩٥٤م، بدء دورة المجلس النيابي'],
 1961:['المجلس التأسيسي والنيابي سنة ١٩٦١م',syr('2019/07/13','المجلس-التأسيسي-والنيابي-في-سورية-1961'),'٥ كانون الأول ١٩٦١م، مرسوم تسمية الأعضاء رقم ٥٣٩'],
};
const credits='التاريخ السوري المعاصر، قوائم الحياة النيابية في سورية';
const supplemental={
 'afrin-guide':['فهرس فصول كتاب جبل الكرد',afrinCredit,archiveURL,'الجزء الثالث، الفصل الرابع، منشور في نيسان ٢٠١٢م','الفصل يجمع أخبارًا أُخذت بالتقصّي الميداني مع إحالات إلى كتب تاريخية. وتُقرأ روايات الأنساب بحسب صيغة الإسناد في كل موضع.','فهرس نشر'],
 'afrin-sido':['سيدو وميمي وأحفادهما في جولاقان',afrinCredit,afrinPDF+'#page=47',
  'ص٢٠٣–٢٠٤، مادة آل سيدو ميمي',
  'تسمّي الدراسة ميمي أمَّ سيدو، وتعدّ خليلًا حفيد سيدو وتذكر أخاه بطالًا وابنه محمدًا. وتقابل قرى العائلة بخبر خليل في مجلس ١٩٤٧م ومحمد نوري عارف في مجلس ١٩٦١م.','بحث ميداني منشور'],
 'afrin-jalusi':['علي بك ومنان نيازي وعلي أكرم جلوسي',afrinCredit,afrinPDF+'#page=28',
  'ص١٨٤–١٨٥، ذكر آل جلوسي في مادة شكاك',
  'تقدم الدراسة تسلسلًا من علي بك إلى منان نيازي، وتوثق صلة منان بسيجراز. وتذكر ترشح علي أكرم جلوسي في ١٩٥٤ و١٩٦١م، ووجود إبراهيم خليل في گمروك.','بحث ميداني منشور'],
 'afrin-ismail':['شيخ إسماعيل وابنه أحمد وآل جلوسي وآل سيدو ميمي',afrinCredit,afrinPDF+'#page=40',
  'ص١٩٦–١٩٧، مادة آل شيخ إسماعيل، الحاشية ١',
  'يسمّي البحث أحمد ابن شيخ إسماعيل ويذكر عمله في مجلس كلس ووفاته نحو ١٩١٦م. ويذكر زواج أحمد من ابنة أخي مرعي باشا الملاّح سنة ١٩١٥م، ومن بيت مستت في حلب، ويسمي عددًا من أولاده.','بحث ينقل روايات العائلات'],
 'afrin-haj-omar':['حج أومر وولده محمد وحفيده ولي في نواحي كلس',afrinCredit,afrinPDF+'#page=15',
  'ص١٧١–١٧٢، إحالة إلى كتاب القادري في تاريخ كلس ص٧٢',
  'يرجع المؤلف ذكر حج أومر إلى نحو ١٧٤٣م عن تاريخ كلس. ويعرض تسلسل محمد ثم ولي من البيت. وتورد الروايات الميدانية كيلانلي أو قوجانلي في حديث الاستقرار.','بحث تاريخي مع إحالات'],
 'afrin-amiki':['كتابات شواهد أسرة حج عمر في سيويا',afrinCredit,afrinPDF+'#page=21',
  'ص١٧٧–١٧٨، نصوص من شواهد قبور سيويا',
  'يذكر المؤلف محمد بن قاسم آغا حج عمر زاده سنة ١٢٢٣هـ، وأحمد بن عمر آغا حج عمر زاده وأمه زيزة سنة ١٢٢٥هـ، ويضيف شاهد إبراهيم آغا سنة ١٢٣٤هـ. وردت الأسماء في نقل عن النقوش.','قراءة منشورة لنقوش المقبرة'],
 'afrin-hasan':['حسن أفندي وابناه مصطفى وعيس في غازي تبه',afrinCredit,afrinPDF+'#page=45',
  'ص٢٠١–٢٠٢، مادة آل حسن أفندي',
  'يذكر المؤلف إقامة حسن أفندي في غازي تبه، ويسمي ابنيه مصطفى وعيس. ويذكر لأحد ذرية عيس، عمر آغا، مصاهرة للغباري، فيما ينسب بيت زينل في تللف إلى علي ابن عيس.','رواية ميدانية منشورة'],
 'afrin-ghubari':['عارف الغباري وذَهني وبيت الغباري في عفرين',afrinCredit,afrinPDF+'#page=32',
  'ص١٨٨–١٨٩، فقرة الغباري',
  'يسمي البحث محمد عارف غباري في نيابة سنة ١٩٤٧م، ويذكر محمد ذهني أخًا له. ويختلف اتجاه الاسم بين سطرَي عثمان وعارف في فقرة الغباري.','بحث ميداني مع تاريخ نيابي'],
 'sido-photo':['خليل وبطّال وعارف ونوري في صورة عفرين سنة ١٩٣٩م','جاد موصللي، التاريخ السوري المعاصر، صورة من أرشيف عارف الشاب بحري بطال',
  syr('2023/10/12','خليل-آغا-سيدو-ميمي-وأولاده-في-عفرين-عام'),
  'تعليق الصورة المؤرخة في عنوان الصفحة ١٩٣٩م',
  'يحدد التعليق خليلًا وبطالًا وعارفًا ومجيدًا، ويعرّف الفتى نوري بأنه ابن عارف. تنقل الصفحة الصورة الأصلية وتعليقًا حرره ناشرها.','صورة تاريخية مع تعريف منشور'],
 'husni-asadi':['الفريق حسني باشا ومصاهرته للقدسي في حلب','خير الدين الأسدي، موسوعة حلب المقارنة',
  'https://www.dig-doc.org/files/book/mawsuaat_halab_almuqarana.pdf#page=908',
  'صورة ٩٠٨ من الملف، مادة جنينة الفريق',
  'يحدد الأسدي دار الفريق قرب بوابة النبي وسوق الجمعة، ويذكر زواجه من بيت القدسي. وينقل خبر الجنينة عن حفيد الفريق الطبيب مفيد حسني باشا.','موسوعة محلية تنقل شهادة'],
 'husni-haritani':['مفيد حسني باشا في خبر جنينة جدّه','محمد عدنان حريتاني، الأسواق الشعبية غير البنائية في مدينة حلب، ٢٠٢٠م',
  'https://www.dig-doc.org/files/book/al_aswaq_alshaebiat_ghyr_albinayiyat_fi_madinat_halab.pdf#page=421',
  'صورة ٤٢١ من الملف، مدخل جنينة الفريق',
  'يعين النص الجنينة قرب باب النبي وفسحة سوق الجمعة. ويذكر مفيدًا حفيدًا لحسني باشا، ويعزو الخبر إلى رواية الأسدي.','كتاب تاريخ محلي'],
 'hawar':['أسماء من حلب وعفرين وعين العرب في كشف قرّاء هاوار','دلاور زنكي، وثائق من أرشيف مجلة هاوار',
  'https://www.kurdipedia.org/default.aspx?lng=1&q=20230813090543513797',
  'عناوين الباب وعين العرب وكرد داغ وحلب، ضمن سجل المشتركين',
  'ينقل الكاتب سجلًا يذكر مشتركين وعناوينهم، من بينهم بوزان ومصطفى وعصمت شاهين وخليل سيدو ميمي وفائق منان. يحصر هذا الشاهد الأسماء في سياق الاشتراك.',
  'نشر لكشف اشتراكات تاريخي'],
 'council-1943':['فائق منان ومحمد الحاج محمد شيخ إسماعيل في مجلس ١٩٤٣م',credits,
  syr('2019/07/13','أعضاء-مجلس-النواب-السوري-عام-1943م'),
  'أسماء أعضاء المجلس، فقرة جبل الأكراد',
  'تظهر صيغة فائق منان آغا، ويظهر محمد الحاج محمد شيخ إسماعيل في الجدول. وتفسر سجلات لاحقة الاسم المختصر لفائق.',
  'كشف تاريخي منشور'],
};

const groups=followupLandGroups;
const landWithPlace={...landEntries,...remainingLandEntries};
export const agrarianNamedTotal=Object.keys(landWithPlace).length;
export const agrarianSupplementCount=Object.keys(remainingLandEntries).length;
const covered=new Set(groups.flatMap(group=>group[2]));
const geographicRows=Object.keys(remainingLandEntries).map(Number).filter(number=>!covered.has(number));

function landLine(number){
 const [name,place]=landWithPlace[number];
 return 'البند '+arabic(number)+' يورد '+name+'، وموضع الأرض '+place+'.';
}
function landLines(numbers){
 return numbers.map(landLine).join(' ');
}
function term(year,number){
 const [name,district]=parliamentaryEntries[year][number];
 return 'يقيد السطر '+arabic(number)+' اسم '+name+(district?' عن '+district:' في قائمة الأعضاء')+'.';
}
const parliament=(year,number)=>witness(ref('council-'+year),councils[year][2],term(year,number));

export function addAleppoAgrarianFollowupSources(put){
 put(ref('guide'),'استكمال البنود المسمّاة في كشف حلب',rollCredit,rollURL,
  'عمود الرقم واسم المالك والموضع، استكمال البنود التي ورد لها اسم وموضع',
  'قوبلت أسماء الكشف ومواقعه بحسب ترتيب الجدول المنشور. تُستخدم أرقام البنود لإعادة المقابلة. يغيب الرقم ٢٠٦ عن التسلسل المنشور، ولم يسمّ الناقل صاحب البند ٣٩٦، وظهر الرقم ٤٣٤ أيضًا في سطر فارغ.',
  'كشف أسماء عقاري منقول');
 for(const [year,[title,url,date]] of Object.entries(councils)){
  put(ref('council-'+year),title,credits,url,'صدر الصفحة وجدول أسماء الأعضاء وأرقام الصفوف',date+'. رُبطت كل إحالة برقم العضو كما في القائمة المعروضة.','كشف أعضاء المجلس');
 }
 for(const [key,props] of Object.entries(supplemental))put(ref(key),...props);
 for(const [key,title,numbers,,text] of groups){
  put(ref(key),title,rollCredit,rollURL,'أرقام بنود الكشف '+numbers.map(arabic).join('، '),landLines(numbers)+' '+text,'بنود كشف عقاري');
 }
 for(const number of geographicRows){
  const [name]=remainingLandEntries[number];
  put(ref('lot-'+number),'قيد '+name,rollCredit,rollURL,'البند '+arabic(number)+' من كشف حلب',landLine(number),'بند من كشف عقاري');
 }
}

const deputies=[
 [66,old('shukri-kiakhya'),435],
 [67,'humad-abd-alwahhab'],[68,'barmada-mustafa',null,'barmada-harim-telegram-family'],
 [69,'qudsi-nazim',134,'qudsi-aleppo-family'],[70,'rifai-ahmad',null,'rifai-brothers-family'],
 [71,'qanbar-press-directory-family',357],[72,'dawalibi-civic-aleppo-family'],[73,'hariri-waqf-followup-family'],
 [74,'alyan-yusuf'],[75,'antaki-rizqallah',null,'antaki-marrash-family'],[76,'fattal-abdallah',null,'fattal'],
 [77,'ghnymh-directory-1945-family'],[78,'hindiye-louis',null,'hindiye-consular-yearbook-aleppo-family'],
 [79,'ghazal-aleppo-family-index'],[80,'jrajyan-directory-1945-family'],
 [81,'hamki-hamki-muhammad'],[82,'hallaj-abd-alaziz',146,'hallaj-aleppo-family-index'],
 [83,'aswad-muhammad',null,'aswad-waqf-family'],[84,'barakat-muhammad-mahmud',null,'barakat-antioch-civic-aleppo-family'],
 [90,'ibrahim-anwar',413,'ibrahim-pasha-zade-family'],[91,'qatar-azaz',null,'qatar-aghassi-civic-aleppo-family'],
 [92,'jabri-hasan',null,'jabri-family'],[94,'ghubari-arif'],[95,'darwish-asad',null,'darwish-aleppo-family-index'],
 [96,'rahmu-abd-alqadir'],[97,'sayigh-abd-alrahman',null,'sayigh-aleppo-family-index'],[98,'ghanem-muhammad',null,old('ganem-arbaa')],
 [99,'mudarris-zaki',null,'mudarris'],[102,old('shaheen-tel-shair'),125],
];
const later={
 66:[[1949,24],[1954,31]],67:[[1949,25]],69:[[1949,23],[1954,28]],71:[[1949,26],[1954,37],[1961,104]],
 72:[[1949,27],[1961,98]],75:[[1949,32]],77:[[1949,31]],80:[[1949,34]],82:[[1949,37]],
 90:[[1949,29]],96:[[1949,51]],97:[[1949,44]],
};
const deputiesNotes={
 66:'تختلف صيغة اللقب بين الكيخيا وكيخيا. ويقع قيد رشدي كيخيا في الأنصاري في كشف الملكية، وهي قرينة إضافية من المدينة نفسها.',
 69:'يتكرر اسم ناظم القدسي في ثلاث دورات، ويظهر الاسم نفسه في كشف البوابية وتل حدبة.',
 71:'تؤرخ القوائم التمثيل النيابي لأحمد قنبر بعد ظهوره في صحافة حلب. ويعرض كشف الأرض اسمًا مطابقًا في شوارغة الأرز. تحتاج صلة ملك العقار بصاحب المقعد إلى شاهد جامع.',
 73:'تقع الشهادة النيابية بين ظهور وهبي الحريري في العمل العام وتمثيله غرفة الصناعة في مؤتمر ١٩٥٣م.',
 80:'ورد الرسم جراجيان في قائمة ١٩٤٧م وجيراجيان في كشف ١٩٤٩م. ويُقابل الرسمان بمادة الدليل العربي الأسبق.',
 83:'يذكر المرسوم محمد الأسود. ويظهر محمد بشير أسود في كشف الملكية في طورونده. تعيين اسم نائب سمعان الكامل يحتاج إلى قيد صريح.',
 91:'يحفظ الجدول عبارة قاطر أغاسي بلا اسم أول. وتُراجع الجريدة الرسمية ومواد الدائرة قبل تعيين صاحب هذا المقعد من بين الأسماء التي تحمل اللقب.',
 94:'تسمي الدراسة محمد عارف غباري في مجلس ١٩٤٧م، وتذكر محمد ذهني أخًا له. ويختلف اتجاه الاسم بين سطرَي عثمان وعارف في الفقرة نفسها.',
 97:'جاء اللقب برسم الضائغ في جدول ١٩٤٧م والصايغ في جدول ١٩٤٩م. تقارب الاسم الشخصي وسياق منبج قرينتان للبحث في المطابقة.',
 98:'يظهر محمد الغانم في كشف منبج سنة ١٩٤٧م، وظهر محمد شيخ فصيح الغانم في مجلس ١٩٥٤م. يحتاج توحيد الاسمين إلى وثيقة تكمل الاسم الأول.',
 99:'يذكر جدول ١٩٤٧م زكي المدرس عن جرابلس. ويظهر زكي مدرس في كشف الأرض في زعرايا وكرسنلي من الباب. تظل المطابقة بحاجة إلى قيد يربط المالك بصفته النيابية.',
 102:'يذكر مرسوم ١٩٤٧م بوزان شاهين عن عين العرب، ويظهر الاسم في كشف الملكية في تل شعير. ويظهر عصمت بوزان شاهين عن عين العرب في قائمة الجمعية التأسيسية، وتحتاج صيغة الأبوة إلى شاهد مستقل.',
};

function landLineWitness(key,number){
 return witness(ref(key),rollDate,landLine(number));
}
const groupKeys=new Set(groups.map(group=>group[0]));
function relatedId(key,records){
 if(records[key]||key.endsWith('-family'))return key;
 return records[id(key)]||groupKeys.has(key)||['husni-mufid','ismail-ahmad'].includes(key)?id(key):old(key);
}
function register(records,eras,key,title,names,description,witnesses,history,related=[],occupation=[]){
 addDocumentedFamily(records,eras,{
  id:id(key),name:title,aliases:names,era:3,desc:description,witnesses,history,
  relatedFamilies:related.map(key=>relatedId(key,records)),occupation,
  limits:'تثبت كل وثيقة ما عيّنته من اسم وصفة وزمن. ويحتاج وصل الأجيال ومطابقة أصحاب الأسماء المتشابهة إلى شاهد يصرح بالقرابة أو يجمع قرائن التعيين.',
 },edition);
}
const extraLand={
 'jabri-alaa-md':[parliament(1961,100)],
 'ghanam-mustafa':[parliament(1953,33)],
 'malla-fakhr':[witness('family-education-elections-oraz-palace','بعد وفاة مرعي باشا، شراء قصر الجميلية من ورثته','تسمي دراسة القصر محمد فخر الدين ومحمد صالح ابني أخ مرعي الملاّح، وتذكر شراءهما القصر من ورثته.')],
 'sido-mimi':[
  witness(ref('afrin-sido'),'١٨٧٧م، مولد خليل بحسب دراسة عفرين','تنقل الدراسة خبر خليل حفيد سيدو، وتذكر ميمي أم سيدو.'),
  witness(ref('sido-photo'),'١٩٣٩م، تاريخ الصورة المنشور','تذكر الصورة خليلًا وبطالًا وعارفًا ومجيدًا. ويسمي الناشر نوري ابن عارف.'),
  parliament(1947,93),parliament(1961,129),
 ],
 'afrin-jalusi-akram':[witness(ref('afrin-jalusi'),'١٩٥٤ و١٩٦١م، ترشح علي أكرم بحسب دراسة عفرين','تسمي الدراسة علي أكرم جلوسي، وتربط فرعًا من جلوسي بگمروك.')],
};

function addLandEvidence(records,eras){
 for(const [key,title,numbers,related,body] of groups){
  const corroboration=extraLand[key]||[];
  register(records,eras,key,title,numbers.map(number=>remainingLandEntries[number][0]),body.split('. ')[0]+'.',
   [...corroboration,...numbers.map(number=>landLineWitness(key,number))],
   [section('الأسماء في الكشف ومقابلتها بالسجلات',body,ref(key),...corroboration.map(w=>w.ref)),
    section('الأسماء والقرى بحسب أرقام البنود',landLines(numbers),ref(key),ref('guide'))],
   related,['الملكية الزراعية']);
 }
 for(const number of geographicRows){
  const [name,place]=remainingLandEntries[number];
  const key='lot-'+number;
  register(records,eras,key,name+' في كشف الملكية',[name],'يظهر '+name+' في كشف حلب مع الموضع '+place+'.',
   [landLineWitness(key,number)],[section('صيغة الاسم وموضع الأرض',landLine(number),ref(key),ref('guide'))],[],['الملكية الزراعية']);
 }
}

function applyDeputies(records,eras){
 for(const [number,key,lot,related] of deputies){
  const [name,area]=parliamentaryEntries[1947][number];
  const papers=[parliament(1947,number),...(later[number]||[]).map(([year,position])=>parliament(year,position))];
  const sources=[...papers.map(w=>w.ref),...(lot?['family-aleppo-agrarian-roll-guide']:[]),...(number===94?[ref('afrin-ghubari')]:[])];
  const description='يذكر مرسوم المجلس '+name+' عن '+area+'.';
  const text=deputiesNotes[number]||description;
  const history=[section('الاسم في كشوف المجلس',lot?text+' '+landLine(lot):text,...sources)];
  if(records[key]){
   reviseFamily(records,key,{earliest:[66,102].includes(number)?papers[0]:undefined,witnesses:papers,history},edition);
  }else{
   register(records,eras,key,name+' في مجلس ١٩٤٧م',number===74?[name,'يوسف إليان']:[name],
    description,papers,history,related?[related]:[],['النيابة']);
  }
 }
}

function addNorthernHistories(records,eras){
 register(records,eras,'husni-mufid','حسني باشا، الفريق وحفيده مفيد في حلب',['مفيد حسني باشا','الفريق حسني باشا','جنينة الفريق'],
  'يذكر خير الدين الأسدي دار الفريق حسني باشا قرب بوابة النبي في حلب، ويعرّف الطبيب مفيدًا بأنه حفيد الفريق.',
  [witness(ref('husni-asadi'),'أواخر العهد العثماني، زمن الفريق حسني باشا كما يصفه الأسدي','يذكر الأسدي دار حسني باشا ومصاهرته لبيت القدسي.'),
   landLineWitness('mudarris-husni-land',309)],
  [section('جنينة الفريق وصلة الطبيب مفيد بجدّه','يحدد الأسدي موضع الدار عند بوابة النبي وسوق الجمعة، ويذكر زواج الفريق من بيت القدسي. وينقل حريتاني الخبر عن الأسدي. ويضيف كشف الملكية قيد مفيد حسني باشا في المواضع نفسها التي يوردها قيد فاطمة نورية مدرس. يثبت هذا التقاطع مواضع الملك. أما صلة الشخصين فتبقى بحاجة إلى حجة أخرى.',
   ref('husni-asadi'),ref('husni-haritani'),ref('mudarris-husni-land'))],
  ['qudsi-aleppo-family','mudarris-husni-land']);
 register(records,eras,'haj-omar-kilis','حج أومر، محمد وولي في نواحي كلس',['حج أومر','حج عمر','محمد آغا حج أومر','ولي آغا حج أومر','Omer Ĥec'],
  'تنقل دراسة جبل الكرد عن تاريخ كلس ظهور حج أومر في أربعينيات القرن الثامن عشر، وتعين ابنه محمدًا وحفيده وليًا.',
  [witness(ref('afrin-haj-omar'),'نحو ١٧٤٣م، ظهور حج أومر في رواية تاريخ كلس','يعزو محمد عبدو علي الخبر إلى القادري ص٧٢، ويتحدث عن نواحي كلس وجومه.')],
  [section('الأجيال وموضع الاستقرار','يورد البحث حج أومر ثم ابنه محمدًا ثم وليًا ابن محمد. ويعرض روايتين لموضع استقرار الأسرة، إحداهما في كيلانلي والأخرى في قوجانلي. تُراجع قراءة الاسم والموضع في نص تاريخ كلس.',ref('afrin-haj-omar'))],
  [id('amiki-tombs')]);
 register(records,eras,'amiki-tombs','حج عمر زاده، محمد وأحمد وزيزة في شواهد سيويا',['محمد بن قاسم آغا حج عمر زاده','أحمد بن عمر آغا حج عمر زاده','زيزة والدة أحمد','إبراهيم آغا في سيويا','سيويا','Sêwiya'],
  'تسمي قراءة منشورة لشواهد سيويا محمدًا بن قاسم وأحمد بن عمر وزيزة والدة أحمد.',
  [witness(ref('afrin-amiki'),'١٢٢٣هـ، وفاة محمد بن قاسم بحسب نقل الشاهد','يورد المؤلف الاسم الشخصي والأب واللقب في نصه عن نقوش سيويا.'),
   witness(ref('afrin-amiki'),'١٢٢٥هـ، تأريخ شاهدي أحمد ووالدته زيزة في النقل','ترد زيزة باسمها وقرابتها من أحمد.')],
  [section('الآباء والأم في نقوش المقبرة','ينسب الباحث الشواهد إلى مقبرة سيويا ويقرأ محمد بن قاسم ثم أحمد بن عمر. ويسمي زيزة والدة أحمد، ويورد شاهدًا آخر باسم إبراهيم آغا مؤرخًا في ١٢٣٤هـ. ويمكن مقابلة قراءة المؤلف بصور الشواهد إذا توفرت.',ref('afrin-amiki'))],
  [id('haj-omar-kilis')]);
 register(records,eras,'hasan-afandi-gaze','حسن أفندي، مصطفى وعيس في غازي تبه',['حسن أفندي','مصطفى آغا بن حسن أفندي','عيس آغا بن حسن أفندي','غازي تبه','Gazê'],
  'تذكر دراسة عفرين حسن أفندي في غازي تبه، وتورد اسمَي ابنيه مصطفى وعيس ومواضع سكن ذريتهما.',
  [witness(ref('afrin-hasan'),'١٧٩٣م، زمن نشاط حسن أفندي بحسب الرواية المنشورة','يؤرخ محمد عبدو علي حدثًا يخص حسن أفندي إلى ١٧٩٣م. ويقدّم بداية ظهور الاسم على سبيل التقدير.')],
  [section('من غازي تبه إلى تل حمو وتللف','ينسب الباحث إلى مصطفى ابن حسن أملاكًا في تل حمو وشيخ عبد الرحمن. ويذكر عمر وعلي ابنين لعيس، ويقول إن عمر صاهر الغباري وإن عليًا والد زينل الذي يُنسب إليه بيت زينل في تللف.',ref('afrin-hasan'))],
  [id('haj-omar-kilis'),id('sido-mimi'),id('ghubari-arif')]);
 register(records,eras,'jalusi-ali-and-mennan','جلوسي، علي بك ومنان نيازي في شران وسيجراز',['علي بك جلوسي','علي بك كور أوسمان','منان نيازي جلوسي','عبد المنان علي جلوسي نيازي','حنان آغا جلوسي','سيجراز','Sêcerazê'],
  'تتابع الدراسة علي بك ومنان نيازي في بيت جلوسي، ويظهر اسم عبد المنان علي جلوسي نيازي في كشف أراضي أعزاز.',
  [witness(ref('afrin-jalusi'),'أوائل القرن التاسع عشر، زمن علي بك بحسب دراسة عفرين','يذكر البحث علي بك في شران ويعرض روايتين لاشتهار اسم جلوسي.'),
   witness(ref('afrin-jalusi'),'١٩٣٢م، انتخاب منان نيازي بحسب الدراسة','ينسب إليه المؤلف التمثيل النيابي عن أعزاز ويعين سيجراز في خبر إقامته.')],
  [section('منان نيازي في الدراسة وفي كشف أرض أعزاز','تسمي الدراسة منان نيازي من ذرية علي بك. ويورد الكشف عبد المنان علي جلوسي نيازي مع سيجراز في البند ٢٩٤. ويدعم توافق الاسم والموضع احتمال المطابقة.',ref('afrin-jalusi'),'family-aleppo-agrarian-roll-alloushi-korank')],
  [old('alloushi-korank'),id('afrin-jalusi-akram'),id('ismail-ahmad')]);
 register(records,eras,'ismail-ahmad','شيخ إسماعيل زاده، أحمد آغا ومصاهرة الملاّح',['أحمد آغا بن شيخ إسماعيل','أحمد شيخ إسماعيل زاده','حج حنان بن أحمد آغا','حج رشيد كوررشيد','محمد الحاج محمد شيخ إسماعيل','شيخو آغا','جعفر آغا'],
  'تعيّن دراسة عفرين أحمد آغا ابن شيخ إسماعيل وتذكر أبناءه ومصاهرات البيت في حلب وعفرين.',
  [witness(ref('afrin-ismail'),'١٩١٥م، مصاهرة الملاّح كما توردها الدراسة','تذكر الدراسة زواج أحمد من ابنة أخي مرعي باشا الملاّح، وتذكر وفاته سنة ١٩١٦م.'),
   witness(ref('council-1943'),'١٩٤٣م، كشف أعضاء المجلس النيابي','يورد الكشف محمد الحاج محمد شيخ إسماعيل. وتسمي الدراسة شيخو آغا بين أولاد أحمد في رواية الأسرة.')],
  [section('مصاهرات بين عفرين وحلب','يورد محمد عبدو علي زواج أحمد من ابنة أخي مرعي باشا ومن امرأة من بيت مستت في حلب. ويسمي حج حنان وحج رشيد المعروف بكوررشيد وشيخو وجعفر من أولاد أحمد، كما يعرض صلات مصاهرة بين شيخ إسماعيل وجلوسي وسيدو ميمي.',ref('afrin-ismail'),ref('council-1943'))],
  ['mallah-family',id('sido-mimi'),id('jalusi-ali-and-mennan'),old('shaykh-ismail-afrin')]);
 register(records,eras,'ismail-faiq','شيخ إسماعيل زاده، فائق منان بين النيابة وكشف الأرض',['فائق منان شيخ إسماعيل','فائق منان شيخ إسماعيل زاده','فائق منان آغا'],
  'يظهر فائق منان عضوًا في المجالس النيابية، ويذكره كشف الملكية في عدة مواضع من عفرين.',
  [witness(ref('council-1943'),'١٩٤٣م، كشف النواب','يذكر الكشف فائق منان آغا، وتتضح صيغة لقبه في القوائم اللاحقة.'),
   parliament(1949,53),parliament(1953,37),parliament(1954,59)],
  [section('صيغ الاسم والمواضع','تورد الجمعية التأسيسية فائق منان إسماعيل زاده، ويعيد كشف ١٩٥٣م كلمة شيخ. وتثبت صيغة ١٩٥٤م اللقب بتمامه. ويظهر في كشف الملكية بدير ضوان وسعرنجك وبلورسنك في البند ١٠٩.',
   ref('council-1943'),ref('council-1949'),ref('council-1953'),ref('council-1954'),'family-aleppo-agrarian-roll-shaykh-ismail-afrin')],
  [old('shaykh-ismail-afrin'),id('ismail-ahmad'),id('ismail-ahmad-jafar')],['النيابة']);
 register(records,eras,'ismail-ahmad-jafar','شيخ إسماعيل زاده، أحمد جعفر في مجالس ١٩٥٣–١٩٦١م',['أحمد جعفر شيخ إسماعيل','أحمد جعفر شيخ إسماعيل زاده'],
  'تسجل عدة دورات نيابية أحمد جعفر شيخ إسماعيل، وتعين عفرين في كشفَي ١٩٥٣ و١٩٥٤م.',
  [parliament(1953,36),parliament(1954,60),parliament(1961,128)],
  [section('الاسم في ثلاث قوائم','يثبت اسمه في مرسوم ١٩٥٣م عن عفرين، ثم في كشف ١٩٥٤م. ويورد كشف ١٩٦١م الاسم ضمن مجموعة عنونها الناقل بمنبج، فيما يضعه تاريخ عفرين في سياق النيابة عن المنطقة. يتطلب ضبط عنوان مجموعة ١٩٦١م مقابلة النص المنشور بأصل المرسوم.',ref('council-1953'),ref('council-1954'),ref('council-1961'),ref('afrin-ismail'))],
  [id('ismail-ahmad'),id('ismail-faiq')],['النيابة']);
 register(records,eras,'shaheen-ismat','شاهين، عصمت بوزان في كشفَي ١٩٤٩ و١٩٦١م',['عصمت بوزان شاهين','عصمت بوظان شاهين','عصمت شاهين'],
  'تثبت قائمتا ١٩٤٩ و١٩٦١م اسم عصمت شاهين عن عين العرب مع اختلاف رسم بوزان.',
  [parliament(1949,52),parliament(1961,123)],
  [section('صيغة بوزان بين الكشفين','يأتي الاسم بوزان في كشف الجمعية التأسيسية وبوظان في كشف ١٩٦١م. وتورد وثائق مشتركي هاوار صيغة عصمت شاهين في عين العرب. وفي دورة ١٩٤٧م يذكر المرسوم بوزان شاهين بالاسم الثنائي ضمن الدائرة نفسها.',ref('council-1949'),ref('council-1961'),ref('hawar'),ref('council-1947'))],
  [old('shaheen-tel-shair')],['النيابة']);
 register(records,eras,'ibrahim-izzat','إبراهيم باشا، محمد عزت بن عارف في سمعان',['محمد عزت إبراهيم باشا','محمد عزت بن عارف آل إبراهيم باشا'],
  'يقيد كشف الجمعية التأسيسية محمد عزت في جبل سمعان. وترد صيغة ابن عارف في كشف لاحق.',
  [parliament(1949,35),parliament(1961,116)],
  [section('من الاسم المختصر إلى صيغة ابن عارف','يضع كشف ١٩٤٩م محمد عزت إبراهيم باشا في جبل سمعان، ويسمي كشف ١٩٦١م محمد عزت بن عارف آل إبراهيم باشا في الدائرة نفسها. وترد الصيغة المختصرة في قيد عبطين ومليحية والجينة. اجتماع الاسم والدائرة قرائن للمطابقة تقبل المراجعة مع أصل المرسوم وقيد الأرض.',ref('council-1949'),ref('council-1961'),'family-aleppo-agrarian-roll-ibrahim-abtin')],
  ['ibrahim-pasha-zade-family',old('ibrahim-abtin')],['النيابة']);
}

export function applyAleppoAgrarianFollowupFamilies(records,eras){
 addLandEvidence(records,eras);
 applyDeputies(records,eras);
 addNorthernHistories(records,eras);
 const relatedUpdates=[
  ['mallah-family',['malla-fakhr','ismail-ahmad'],'محمد فخر الدين في الأملاك ومصاهرة أحمد شيخ إسماعيل','يثبت كشف الملكية اسم محمد فخر الدين الملاّح في الزرية وزيتان، وتعينه دراسة قصر الجميلية ابن أخ مرعي باشا. وتنقل دراسة عفرين أن أحمد آغا بن شيخ إسماعيل تزوج ابنة أحد إخوة مرعي سنة ١٩١٥م.',['family-education-elections-oraz-palace',ref('malla-fakhr'),ref('afrin-ismail')]],
  ['jabri-family',['jabri-azaz-land','jabri-alaa-md','jabri-hasan'],'محمد علاء الدين وحسن الجابري والتمثيل النيابي','يظهر حسن الجابري عن أعزاز في مجلس ١٩٤٧م، ويسجل محمد علاء الدين عن حلب في ١٩٦١م، بالصيغة التي يظهر بها في أبي فسنة في كشف الأرض.',[ref('council-1947'),ref('council-1961'),ref('jabri-alaa-md')]],
  ['qudsi-aleppo-family',['qudsi-nazim','husni-mufid','qudsi-ala-raghib'],'ناظم القدسي ومصاهرة الفريق حسني باشا','تتكرر نيابة ناظم القدسي عن حلب من ١٩٤٧ إلى ١٩٥٤م في القوائم المفحوصة. ويذكر الأسدي زواج الفريق حسني باشا من بيت القدسي، ويحدد موضع داره قرب بوابة النبي. يبقى اسم زوجته مفتوحًا لقيد يذكرها.',[ref('council-1947'),ref('council-1954'),ref('husni-asadi')]],
  ['mudarris',['mudarris-bab-fields','mudarris-jarabulus-east','mudarris-umm-al-mara','mudarris-kazbada','mudarris-zaki'],'المدرّس في كشوف الملكية ومجلس ١٩٤٧م','تستكمل الأسماء مواضع من الباب وجرابلس وريف حلب، وتحفظ صيغة الوراثة في قيد فوزي. ويظهر زكي المدرس في كشف نيابة جرابلس وآخر باسم مطابق في كشف عقار من الباب.',[ref('mudarris-kazbada'),ref('mudarris-bab-fields'),ref('council-1947')]],
  [old('shaykh-ismail-afrin'),['ismail-ahmad','ismail-faiq','ismail-ahmad-jafar','sido-mimi'],'شيخ إسماعيل زاده بين مصاهرة حلب وتمثيل عفرين','توضع أسماء المواضع في الكشف إلى جانب خبر زواج أحمد آغا من بيت الملاّح، وصفة فائق منان وأحمد جعفر في المجالس. وتُقرأ اختلافات الرسم واللقب من صور المصادر.',[ref('afrin-ismail'),ref('council-1943'),ref('council-1953')]],
  [old('alloushi-korank'),['jalusi-ali-and-mennan','afrin-jalusi-akram'],'تعيين جلوسي بين سيجراز وكمروك','يذكر الكشف عبد المنان علي جلوسي نيازي في سيجراز. وتوضح دراسة عفرين موضع علي بك في سلسلة منان نيازي، وتذكر علي أكرم جلوسي. وفي كشف كمروك يسمّى علي أكرم «جفوسي»، وهي قراءة تُقابل مع نسخة أصلية.',[ref('afrin-jalusi'),ref('afrin-jalusi-akram')]],
 ];
 for(const [id,keys,heading,content,refs] of relatedUpdates){
  reviseFamily(records,id,{history:[section(heading,content,...refs)],relatedFamilies:keys.map(id83=>relatedId(id83,records))},edition);
 }
}
