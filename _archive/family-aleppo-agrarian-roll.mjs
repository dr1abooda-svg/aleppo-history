import {addDocumentedFamily,reviseFamily,section,witness} from './family-documentary-review.mjs';
import {landEntries,landGroups} from './family-aleppo-agrarian-roll-data.mjs';

const edition='familyAleppoAgrarianRoll';
const ref=key=>'family-aleppo-agrarian-roll-'+key;
const id=key=>key+'-aleppo-agrarian-roll-family';
const arabic=value=>String(value).replace(/[0-9]/g,digit=>'٠١٢٣٤٥٦٧٨٩'[digit]);
const rollURL='https://syrmh.com/2023/12/07/'+encodeURIComponent('أسماء-المالكين-الذين-شملهم-قانون-الإص-4')+'/';
const rollCredit='التاريخ السوري المعاصر، نقل عن عبد الله حنّا، ملامح من تاريخ الفلاحين، المجلد الرابع، الاتحاد العام للفلاحين';
const date='كشف الإصلاح الزراعي في نطاق قانون ١٩٥٨م وتعديله سنة ١٩٦٣م';
const limit='يحدد الكشف الاسم ورقم البند وموضع الأرض، وينبغي مراجعة أصل القضية العقارية لتأريخ الاستيلاء على كل عقار وتعيين صلة الأقارب. وتشير القرية إلى موضع الأرض في هذا القيد.';
const landSubjects=['الملكية الزراعية'];
const dome='https://arabica.dohainstitute.org/pages/fateh-almarashi.aspx';
const namedEntries=[
 ['jazzar-najib',231,'نجيب الجزّار في أم غراق والحانوتة','يسجل الكشف اسم نجيب الجزار مع أم غراق والحانوته ورسم الأحمر.'],
 ['maysar-abd-alwahhab',277,'عبد الوهاب الميسّر في وردة','يسجل الكشف اسم عبد الوهاب ميسر في وردة من منبج.'],
 ['hamid-zaki',425,'زكي حميد باشا في شوالخ والليرمون','يسجل الكشف زكي حميد باشا في شوالخ وبلليرمون في سياق الباب وسمعان.'],
 ['ghuri-raif',281,'محمد رائف الغوري في كفر جوم','يسجل الكشف محمد رائف الغوري في كفر جوم والزربة.'],
];
export const agrarianRollCount=Object.keys(landEntries).length;

function entryNotes(numbers){
 return numbers.map(number=>{
  const [name,place]=landEntries[number];
  return `البند ${arabic(number)} يسمي ${name}، ويذكر ${place} في خانة موضع الأرض.`;
 }).join(' ');
}

export function addAleppoAgrarianRollSources(put){
 put(ref('guide'),'كشف ملاك الأرض في حلب وريفها في الإصلاح الزراعي',rollCredit,rollURL,
  'عنوان الكشف ومراجع الموقع، عمود الرقم وعمود المالك وعمود الموضع',
  'ينقل الموقع الكشف من المجلد الرابع لعبد الله حنّا. عنوانه يجمع قانون ١٩٥٨م وتعديله سنة ١٩٦٣م. تتفاوت تواريخ قرارات الاستيلاء الفردية، وتحتاج إلى أصولها. وفي النقل قفزات في الترقيم وخانة تخلو من الاسم.',
  'كشف أسماء منقول عن مرجع موثق');
 put(ref('origin'),'مصدر قوائم الملاك عند عبد الله حنّا','عبد الله حنّا، قريتا شين وجبلايا، إعادة نشر لتمهيد من دراسة الفلاحين',
  'https://feneks.net/index.php/study/social/61731-2022-12-07-11-47-58','التمهيد الذي يذكر دوائر أملاك الدولة في مديريات الزراعة',
  'يذكر المؤلف أنه حصل بمعونة الاتحاد العام للفلاحين على القوائم من دوائر أملاك الدولة في مديريات الزراعة والإصلاح الزراعي في المحافظات. يتناول المثال المنشور بلدتَين في جبل الحلو، فيما يُقرأ كشف حلب في لقطة المصدر المخصّصة له.','وصف المؤلف لمسار الوثائق');
 put(ref('fatih-genealogy'),'أبو فاتح المرعشي وجدّه وأراضيه','الموسوعة العربية لأعلام النهضة، المركز العربي للأبحاث ودراسة السياسات، ترجمة فاتح المرعشي',
  dome,'فقرتا مولده ونسبه ونشاطه التجاري، الهوامش ١–٦',
  'تحدد الترجمة الأب فضل الله والجد محمود ابن أحمد بن محمد، وتربط بيت فاتح بحي الفرافرة وحوض قويق الأعلى. وتذكر نيابته في البلدية سنة ١٩١٤م ورئاسته غرفة التجارة بين ١٩١٥ و١٩١٨م.','ترجمة موسوعية تحيل إلى سالنامات ومراجع');
 put(ref('fatih-gundi'),'مولد فاتح المرعشي في الفرافرة في رواية أدهم الجندي','أدهم الجندي، تاريخ الثورات السورية في عهد الانتداب الفرنسي، ١٩٦٠م',
  'https://mc.dlib.nyu.edu/files/books/columbia_aco003968/columbia_aco003968_lo.pdf#page=131',
  'ص١٢٥، بدء ترجمة الحاج فاتح المرعشي',
  'يذكر النص حي الفرافرة وسنة ١٨٧١م للمولد، ويضع عنوان الترجمة سنة ١٩٥٥م للوفاة. صفحة الموسوعة العربية تذكر ١٩٥٤م، وتختلف دراسة البرقيات عن الجندي في سنة المولد.','كتاب تاريخي مصوّر');
 for(const [key,name,numbers,,note] of landGroups){
  put(ref(key),name,rollCredit,rollURL,`كشف حلب، ${numbers.length===1?'البند':'البنود'} ${numbers.map(arabic).join('، ')}`,
   `${entryNotes(numbers)} ${note}`,'بنود كشف ملكية');
 }
 for(const [key,number,title,note] of namedEntries){
  put(ref(key),title,rollCredit,rollURL,`كشف حلب، البند ${arabic(number)}`,note,'بند من كشف ملكية');
 }
}

const groupsByKey=new Map(landGroups.map(group=>[group[0],group]));
function rollHistory(key){
 const [,name,numbers,,note]=groupsByKey.get(key);
 return section('كشف الأرض — '+name,`${note} ${entryNotes(numbers)}`,ref(key));
}

export function applyAleppoAgrarianRollFamilies(records,eras){
 for(const [key,name,numbers,related,note] of landGroups){
  const names=[...new Set(numbers.map(number=>landEntries[number][0]))];
  const citations=numbers.map(number=>witness(ref(key),date,entryNotes([number])));
  const additionalRefs=key==='marashi-fatih'?[ref('fatih-genealogy'),'family-aleppo-telegram-records-opposition']:[];
  const history=[section('الأسماء والمواضع في الكشف',note,ref(key),...additionalRefs),
   section('موضع كل اسم في جدول الملاك',entryNotes(numbers),ref(key),ref('guide'))];
  addDocumentedFamily(records,eras,{
   id:id(key),name,aliases:names,era:3,desc:note.split('. ')[0]+'.',witnesses:citations,history,
   limits:limit,relatedFamilies:related,occupation:landSubjects,
  },edition);
 }
 const grouped=(main,keys,heading,detail,...sources)=>{
  reviseFamily(records,main,{
   history:[section(heading,detail,...sources,...keys.map(ref)),...keys.map(rollHistory)],
   relatedFamilies:keys.map(id),
  },edition);
 };
 grouped('mudarris',['mudarris-rasm-aboud','mudarris-kuliyya','mudarris-ayn-al-arab','mudarris-kafr-kalbin','mudarris-al-lala'],
  'المُدرّس بين أملاك الباب وجرابلس ومنبج وأعزاز',
  'تعيّن كشوف الإصلاح الزراعي أسماء عديدة لحملة اللقب في مناطق متفرقة. ويقدّم سجل المدينة العثماني والأدلة التجارية الأقدم أسماءً يمكن مقارنتها بقيد حديث عندما تتطابق صيغة الشخص أو يثبت تسلسل الأسرة. ومن أمثلة الكشف تكرر صيغة يحيى مع أنجي وودود ومحمد حسيب، ووجود فوزية وويلدار في رسم عبود.');
 grouped('jabri-family',['jabri-baydura','jabri-makin','jabri-nafi','jabri-tridim','jabri-east','jabri-family-women'],
  'أسماء الجابري في كشوف الأرض الحلبية',
  'تجاور البنود المرتبطة بعوينة وتل الجماجمة مجموعة أخرى في شيخ أحمد وأبو شيلم. ويتكرر محمد مكين في ثلاثة أسماء، وتظهر عائشة بهيجة وفاطمة حنيفة ومحمد نافع في مجموعة مستقلة. يتيح حفظ رقم البند تمييز هذه الشواهد من تواريخ أصحاب الاسم في مجلس المبعوثان والوثائق العثمانية.');
 grouped('marashi-family',['marashi-fatih','marashi-sandara','marashi-jarabulus','marashi-shahin'],
  'المرعشي من الفرافرة إلى مواضع ريف حلب',
  'تذكر ترجمة فاتح سلسلة أبيه فضل الله وجدّه محمود، وتصف حيازاته في أعلى وادي قويق. ويضع الكشف قيود أسماء مقرونة بفاتح في أم طماخ وسنبل ومواضع أخرى، وتُقرأ قيود تل شعير وجرابلس في بطاقات مستقلة.',
  ref('fatih-genealogy'));
 grouped('qudsi-aleppo-family',['qudsi-bawabiya','qudsi-hazwan','qudsi-west','wahbi-qudsi'],
  'القدسي بين البوّابية وحزوان والباب',
  'توضح القائمة حضور مطيع وثريا وناظم في نطاق البوّابية، وتذكر القاضي كمال الدين في بند آخر. ويُستفاد من أسماء القرى وربطها بمواضع القيد لتقصّي صلة أصحاب الأسماء المعاصرين بصيغ اللقب في الوقف والسالنامات.');
 grouped('ibrahim-pasha-zade-family',['ibrahim-abtin','ibrahim-asamwas','ibrahim-murada'],
  'إبراهيم باشا في كشوف عبطين وكفر حلب ومراده',
  'تتشابه صيغ الأسماء في طائفة من البنود، وتظهر أملاك متقاربة قرب عبطين والجينة. وتعرض المجموعة الحديثة ثلاثة سياقات للمواضع، ويمكن وصل أحدها بالسجلات السابقة إذا اجتمع فيها اسم الأب أو ثبتت سلسلة التصرّف.');
 grouped('rifai-brothers-family',['rifai-qubba','rifai-dair-qaq','rifai-shaykh-wafa'],
  'الرفاعي في كشوف قبة وشيخ كيف ورسم العبد',
  'تظهر ثمانية أسماء تحت المواضع الأربعة نفسها في البنود ١٨٩–١٩٦، وتورد القائمة قيد زليخة شيخ وفا في مواضع أخرى. تدل المجموعة على تعدّد الأسماء والقيود، وتُراجع حجة الميراث لتسمية القرابات.');
 grouped('yakan',['yakan-bab'],'اليكن في كشوف الباب وقباسين',
  'يمتدّ البحث من الوقفيات العثمانية إلى أسماء علي وشكرية وصفوة وسعاد وهاشم كمال الدين في كشوف الأرض الحديثة، مع تعيين الموضع لكل واحد.');
 grouped('jazzar-aleppo-family',['jazzar-land'],'الجزّار في أرض البرقوم وتل الضمان ورسم الأحمر',
  'يفرّق كشف الإصلاح الزراعي بين نبيلة شريف وعلي عبد الملك ونجيب الجزّار. وتثبت عريضة ١٩١٣م نجيبًا بين مقدّمي طلب عن قرى ومزارع منبج، فيما تضعه القائمة اللاحقة في ثلاثة مواضع مسماة.',
  ref('jazzar-najib'),'family-hizam-sabbagh-archives-menbij-petition');
 const reviseLocated=(record,key,number,heading,context,related=[],otherRefs=[])=>{
  const evidence=ref(key);
  reviseFamily(records,record,{
   history:[section(heading,`${context} ${entryNotes([number])}`,evidence,...otherRefs)],
   witnesses:[witness(evidence,date,entryNotes([number]))],
   relatedFamilies:related,
  },edition);
 };
 reviseLocated('jazzarzade-najib-family','jazzar-najib',231,'نجيب الجزّار بين عريضة ١٩١٣م والكشف اللاحق',
  'تحفظ عريضة سنة ١٩١٣م صيغة نجيب الجزّار زاده في شؤون قرى منبج. يتفق اسم الكشف الحديث مع الاسم الأول واللقب، ويتقارب سياق الأرض، وهي قرائن ترجّح المطابقة. وتحتاج حصة نجيب في القرى القديمة والجديدة إلى سند يعيّنها.',
  [id('jazzar-land'),id('bayk-aleppo')],['family-hizam-sabbagh-archives-menbij-petition']);
 reviseLocated('maysar-family','maysar-abd-alwahhab',277,'عبد الوهاب الميسّر في وردة من منبج',
  'تذكر مواد الأسرة الأسبق أعمال الميسّر قرب سوق القطن وفي حي الجميلية. ويضيف كشف الأرض اسم عبد الوهاب في وردة من منبج، ويمكن تتبع قرابته ممن يردون في أخبار الخان بمقابلة قيود الملك والإرث.');
 reviseLocated('ghuri-raif-aleppo-chamber-delegates-family','ghuri-raif',281,'رائف الغوري في محاضر الغرفة وكشف كفر جوم',
  'تذكر محاضر ١٩٥٣م رائف الغوري باسم مختصر، بينما يرد محمد رائف الغوري في القائمة الحديثة. يتوافق الاسمان في رائف الغوري وفي السياق الزراعي، ويحتاج التعيين التام إلى قيد يربط الاسم الكامل بتمثيل الغرفة.',
  [id('ghuri-adil')],['family-aleppo-chamber-delegates-agriculture']);
 reviseLocated('hamid-zaki-aleppo-chamber-delegates-family','hamid-zaki',425,'ذكي حميد باشا في الزراعة وشوالخ والليرمون',
  'يذكر محضر ١٩٥٣م الاسم برسم ذكي حميد باشا مع وفد غرفة زراعة حلب، ويظهر في كشف الأراضي برسم زكي حميد باشا. والملاءمة الاسمية والمهنية ترجح المطابقة.',
  [id('hamid-women')],['family-aleppo-chamber-delegates-agriculture']);
 reviseFamily(records,'marashi-fatih-telegram-family',{
  earliest:witness(ref('fatih-genealogy'),'١٨٧١م، المولد في الفرافرة بحسب الموسوعة العربية وأدهم الجندي',
   'تذكر الترجمتان الفرافرة بحلب ومولد فاتح سنة ١٨٧١م. وتذكر دراسة البرقيات سنة ١٨٨٥م، فيما تؤرخ البرقية نفسها في ٧ شباط ١٩١١م.'),
  history:[
   section('بيت فضل الله المرعشي وحوض قويق', 'تسمي الموسوعة فضل الله والدًا لفاتح ومحمود ابن أحمد بن محمد جدًّا له. وتعطي السالنامة شاهدًا على ظهور فضل الله في سجلات أعيان حلب. وتربط الترجمة الانتقال بين مدينة حلب والقرى بأعمال الأسرة في الزراعة والتجارة. ويدل ذكر فاتح في مجموعة من أسماء الكشف على طريق للبحث عن اتصال الأجيال.',
    ref('fatih-genealogy'),ref('marashi-fatih')),
   section('مقابلة تواريخ الميلاد والوفاة', 'يرد ١٨٧١م للمولد عند أدهم الجندي وفي الموسوعة العربية، و١٨٨٥م في دراسة البرقيات. وتضع الموسوعة الوفاة سنة ١٩٥٤م، في حين يضعها عنوان ترجمة الجندي سنة ١٩٥٥م. أما البرقية المتصلة بعمل فاتح فتؤرخ في ٧ شباط ١٩١١م.',
    ref('fatih-gundi'),ref('fatih-genealogy'),'family-aleppo-telegram-records-opposition'),
  ],
  aliases:['فاتح بن فضل الله المرعشي'],relatedFamilies:[id('marashi-fatih')],
 },edition);
}
