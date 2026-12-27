import {addDocumentedFamily,reviseFamily,section,witness} from './family-documentary-review.mjs';

const edition='familyHizamSabbaghLineages';
const ref=key=>'family-hizam-sabbagh-lineages-'+key;
const publishing='أحمد حسن جودة، Revolt in Palestine in the Eighteenth Century، غورغياس برس';
const joudah='https://www.rahs-open-lid.com/wp-content/uploads/2024/01/Joudah-Ahmad-Hasan-Revolt-in-Palestine-in-the-Eighteenth-Century_-The-Era-of-Shaykh-Zahir-Al-Umar-Gorgias-Press-2016.pdf#page=';
const register='رئاسة الأرشيف العثماني، دفتر تحرير لواء حلب رقم ٣٩٧، ج١، أنقرة، ٢٠١٠م';
const registerPDF='https://www.devletarsivleri.gov.tr/varliklar/dosyalar/eskisiteden/yayinlar/osmanli-arsivi-yayinlar/397_NUMARALI_HALEB_LIVASI_MUFASSAL_TAHRIR_DEFTERI%28943-1536%29-1.pdf#page=';
const marriageIndex='https://www.sephardicgen.com/databases/AleppoMarriageSrchEngine.php?FatherofGroomSurnameKind=starts&FatherofGroomSurnameMax=';
const sources={
 'dirri':['صالحة بنت حسين الدِّرّي، والدة أبي الهدى الصيّادي',
  'أحمد إبراهيم الحمود، أبو الهدى الصيّادي وأغراضه الشعرية، أطروحة دكتوراه، جامعة إينونو، ٢٠٢٣م',
  'https://abakus.inonu.edu.tr/bitstreams/92402aea-d290-46bf-93f9-b30888c77f3c/download#page=33',
  'ص١٤ المطبوعة، ص٣٣ من الملف، الحاشية ٤٠',
  'تذكر الأطروحة صالحة أمًّا لمحمد أبي الهدى، وتسمّي أباها حسين الدِّرّي وجدّها إبراهيم آغا، وتربط البيت بحاجي باشا قرب أنطاكية. تحيل إلى الفتحة المسكية والفرقان والقطر الفصل.','أطروحة تحيل إلى تراجم مطبوعة'],
 'birth-khan':['خان شيخون ورسم الأجيال القريبة في ترجمة أبي الهدى',
  'مايكل إيان هانسون أرنولد، أطروحة عن أبي الهدى الصيّادي، الجامعة الأميركية في بيروت، ٢٠٢٥م',
  'https://scholarworks.aub.edu.lb/server/api/core/bitstreams/f3a427ea-ad38-4af6-8ac1-60710643f875/content#page=83',
  'ص٧٥ المطبوعة، ص٨٣ من الملف، فصل النشأة والحواشي ١٠١–١٠٣',
  'يسرد المؤلف نَسَب أبي الهدى القريب بلفظ Khuzām، ويضع مولده في خان شيخون ويكتب ١٨٤٧م مع علامة استفهام. يعتمد في خبر الجد على رواية أبي الهدى نفسه.','أطروحة جامعية'],
 'tahrir-index':['الصبّاغ في فهرس دفتر ٣٩٧ ومقابلة صيغ حزام',
  register,registerPDF+144,'ص١٣٢–١٣٦ المطبوعة، فهرس الموضوعات، ومدخل sabbāğ',
  'يحيل المدخل sabbāğ إلى ص٥٥٥ من أصل الدفتر. جرى كذلك فحص طبقة النص في ملف التحرير بحثًا عن صيغ صوتية من حزام وخزام. نتيجة البحث النصي تخص النسخة المفرغة، وتضم صورة الدفتر أسماء لا تعرضها طبقة الفهرس أو التفريغ جميعًا.','فهرس طبعة وثائقية'],
 'dyer-shop':['دخل دكّان الصبّاغ في كشف إزبود، ناحية الحلقة',
  register,registerPDF+346,'ص٣٣٨ المطبوعة، العمود الثاني، تحت Keşf-İzbud، ص٥٥٥ من الأصل',
  'يسجّل الدفتر ثمانمئة آقجة في السنة لدكّان الصبّاغ، منها مئة لوقف الحرمين الشريفين وسبعمئة لوقف جامع القرية. ويفرد سطرًا آخر في الموضع نفسه لعُشر القطن الصيفي.','دفتر تحرير عثماني محقّق'],
 'dyer-image':['صورة قيد دكّان الصبّاغ في أصل دفتر ٣٩٧',
  'رئاسة الأرشيف العثماني، دفتر تحرير لواء حلب رقم ٣٩٧، ج٢، صورة الدفتر',
  'https://www.devletarsivleri.gov.tr/cdn/file/download?fileId=136',
  'الصفحة ٥٥٥ من الأصل، ص١٤٢ من ملف الصور محليًا، السطر أسفل مجموع الإيراد وقبل عنوان قرية عقربات',
  'تقع خانة دكّان الصبّاغ في أسفل الصفحة ٥٥٥، ويتفرع منها سهمان. يُقابل الرسم وأرقام الخانات بالتحقيق المنشور في ص٣٣٨.','صورة دفتر عثماني'],
 'acre-tree':['ذرية حبيب ويوحنّا وإبراهيم الصبّاغ في ملحق جودة',
  publishing,joudah+179,'الملحق الثاني، ص١٦٢ المطبوعة، ص١٧٩ من الملف',
  'يعرض الملحق شجرة بيت عكّا من يوسف معري إلى يوحنّا الصابغ، ثم فرع حبيب، ومنه إبراهيم وأولاده. ويجعل ميخائيل ابن نقولا، ويضع عبّود صاحب الروض الزاهر بين أبناء إبراهيم. ويصرح الباحث باعتماده أساسًا على مخطوط تاريخ إبراهيم ومصادر أخرى.','شجرة نسب منشورة في دراسة تاريخية'],
 'acre-abbood':['عبّود وميخائيل ومخطوطا تاريخ ظاهر العمر',
  publishing,joudah+44,'ص٢٧–٢٨ المطبوعة، حاشيتا فصل بروز ظاهر العمر',
  'يميّز جودة تاريخ ظاهر العمر من تأليف ميخائيل عن الروض الزاهر من تأليف عبّود، ويسمي عبّود عمّ ميخائيل. تربط الدراسة الروايتين بتاريخ الأسرة ودور إبراهيم لدى ظاهر العمر.','دراسة تقارن تاريخين عائليين'],
 'munich':['مخطوط تاريخ إبراهيم صبّاغ في مكتبة ولاية بافاريا',
  'مكتبة ولاية بافاريا، Cod.arab. 901، وصف النسخة وصورها في الفهرس الرقمي',
  'https://iiif.biblissima.fr/collections/manifest/7537a4c878140efc6cb4d5bbcdf3e6f01b908400',
  'Cod.arab. 901، رقم النسخة الرقمية bsb00030224، قائمة الصور',
  'يتضمن المجموع أوراقًا عربية تحت عنوان تاريخ إبراهيم صبّاغ. يربط الفهرس المخطوط بميخائيل بن نقولا بن إبراهيم الصبّاغ. تظهر في الصور أيدٍ وأوراق متجاورة وإضافات هامشية، ويُرجع في بنية الشجرة إلى ملحق جودة.','فهرس مخطوط مصوّر'],
 'mikhail-ei':['تعريف ميخائيل الصبّاغ وكتاباته في دائرة المعارف الإسلامية',
  'Encyclopaedia of Islam، الطبعة الثانية، ج٧، مادة Mīkhāʾīl al-Ṣabbāgh',
  'https://isamveri.org/pdfdkm/13/DKM131331.pdf#page=3',
  'ص٣ من الملف، ترجمة ميخائيل الصبّاغ',
  'تذكر المادة مولد ميخائيل في عكّا نحو ١٧٧٥م اعتمادًا على شيخو، ووفاته في باريس سنة ١٨١٦م، وتسمّي إبراهيم جدًّا له وتصف دوره عند ظاهر العمر.','مرجع علمي ينقل تراجم'],
 'mishan':['سارة بنت يوسف صبّاغي ويهوذا بن إلياهو مشان',
  'مشروع التراث السفاردي، فهرس زيجات حلب',
  marriageIndex+'M&pagesize=50&offset=151','المجموعة ٤٣٧٣٨، نتيجة ١٧٤، ٢٨ إيلول ٥٦١٨',
  'يسمّي الفهرس سارة بنت يوسف Sabagi ويهوذا بن إلياهو Mishan، ويورد إسحاق ديّان وإ. ربيع في الشهود. يتفق ٧ أيلول ١٨٥٨م ويوم الثلاثاء مع التاريخ العبري في القيد.','فهرس سجل زواج'],
 'sayegh':['إسحاق بن موشي هحافر صبّاغ في قيد مع بيت الصايغ',
  'مشروع التراث السفاردي، فهرس زيجات حلب',
  marriageIndex+'H&pagesize=50&offset=151','المجموعة ٤٣٧٣٧، نتيجة ١٧١، ١٤ نيسان ٥٦٣٤',
  'يكتب الفهرس Yitzhak للعريس وMoshe Hehaver Sabbagh في خانة أبيه، وAharon Sayegh في خانة والد العروس. خانتا اسم العروس والشهود فارغتان. يقابل التاريخ يوم الأربعاء ١ نيسان ١٨٧٤م.','فهرس سجل زواج'],
};

export function addHizamSabbaghLineageSources(put){
 for(const [key,fields] of Object.entries(sources))put(ref(key),...fields);
}

const hizam='hizam-aleppo-hizam-sabbagh-family';
const mohsen='hizam-mohsen-jamil-aleppo-family';
const hani='hizam-muhammad-hani-tourism-family';
const khazzam='khazzam-husayn-ali-hizam-sabbagh-family';
const sayyadi='sayyadi-family';
const hasan='hasan-wadi-khazzam-family';
const dirri='dirri-saliha-husayn-sayyadi-family';
const sabbagh='sabbagh-family-aleppo';
const mikhail='sabbagh-michel-niqula-acre-family';
const abbood='sabbagh-abbood-ibrahim-acre-family';
const acre='sabbagh-acre-1775-ahmadiyya-witness-family';
const ballots='sabbagh-ibrahim-election-1724-family';
const sabagi='sabagi-marriage-followup-family';
const mishan='mishan-marriage-aleppo-family';
const hehaver='hehaver-sabbagh-marriage-followup-family';
const marriages='sabbagh-marriage-aleppo-family';
const agop='sabbagh-agop-oriental-directory-1907-family';
const bali='bali-jorji-kasbar-sabbagh-family';
const earlyHizam='family-hizam-sabbagh-witnesses-hizam-2003';
const fullHizam='family-hizam-sabbagh-deep-hizam-june-report';
const dyersMarket='family-hizam-sabbagh-followup-dye-markets';
const oldAcre='family-hizam-sabbagh-ahmadiyya-sabbagh-acre';
const zaidan='family-hizam-sabbagh-register-review-acre-zaidan';
const doc=(key,date,note)=>witness(ref(key),date,note);

const nameReview=section('أين بُحث عن حزام بالحاء في المواد الأقدم؟',
 'شمل الفحص النص المنشور لدفتر تحرير لواء حلب رقم ٣٩٧، مع تجربة حزام وصيغ نقلها المحتملة مثل Hizam وHezam والصيغ ذات الحركات. ظل أقدم شاهد عُثر عليه لحزام بالحاء مقرونًا بمدينة حلب هو صفحة الصحيفة المؤرخة في ٢٣ نيسان ٢٠٠٣م. يحدّد الدفتر قرى وحقوقًا وموارد، وتضم صوره أسماء أفراد لا تظهر كلّها في التفريغ المنشور. لذلك يبقى الفحص مقصورًا على المواد القابلة للبحث، وتبقى ملفات النفوس وحجج التركات والأوقاف التي تسمّي الورثة مجالًا لإثبات صلة أجيال حزام.',
 ref('tahrir-index'),earlyHizam,fullHizam);
const witnesses=section('ماذا يثبت كل تاريخ عن محسن حزام ومحمد هاني حزام؟',
 'تثبت صفحة نيسان ٢٠٠٣م تداول الاسم الثنائي محسن حزام وصفته في لجنة حلب بحلول تاريخ تحديث الصفحة. ويكرره تقرير ٢٠٠٤م في اللجنة نفسها. ترد صيغة محسن جميل حزام وسنة مولده ١٩٤٨م في وثيقة أحدث من سنة ٢٠٢٠م. أما محمد هاني حزام فتعيّنه أخبار انتخابات الغرفة في تشرين الأول ٢٠٢٠م ومحاضرها، وترد له صفة أمين السر في خبرين مؤرخين في ٢٠٢٣م و٢٠٢٦م. لا تسمي هذه الشواهد قرابة بين الشخصين. ويحتاج تعيين «جميل» في سجل للأجيال إلى وثيقة صريحة بالأبوة، كما يحتاج تعيين موضع سكن البيت القديم إلى قيد يسمّي محلته.',
 earlyHizam,'family-hizam-sabbagh-register-review-hizam-2004',fullHizam,'family-hizam-sabbagh-hizam-minutes',
 'family-hizam-sabbagh-deep-hizam-2023-role','family-hizam-sabbagh-sources-review-tourism');
const maternal=section('صالحة الدِّرّي وخؤولة أبي الهدى في نواحي أنطاكية',
 'تنقل أطروحة أحمد الحمود اسم صالحة بنت حسين الدِّرّي بن إبراهيم آغا، والدة محمد أبي الهدى من حسن وادي. وتعيّن حاجي باشا قرب أنطاكية في خلفية بيتها. تجمع الحاشية ثلاثة مراجع قديمة، منها الفرقان لأبي الهدى نفسه. تُقرأ هذه الأسرة في سياق آل خزام بالخاء، وهي جهة الأم في ترجمة أبي الهدى. وتعطي أطروحة أرنولد رسم الجهة الأبوية وتضع مولده في خان شيخون مع ترجيح ١٨٤٧م، بينما يورد الحمود ١٢٦٦هـ / ١٨٤٩م. يفيد اختلاف التاريخ في طلب شاهد للمولد، مع إبقاء اسم الأم كما نقله الحمود.',
 ref('dirri'),ref('birth-khan'),'family-hizam-sabbagh-khazzam-hasan');

const craft=section('دكّان صبّاغ في ناحية الحلقة سنة ١٥٣٦م',
 'تعيّن الطبعة العثمانية موضع دكّان الصبّاغ في قرية قرأها المحققون Keşf-İzbud، في ناحية الحلقة من لواء حلب. يذكر الدفتر مورد الدكّان السنوي البالغ ٨٠٠ آقجة ويقسمه بين وقفي الحرمين وجامع القرية. ويرد في القيد التالي عُشر القطن الصيفي. يجمع هذا الموضع بين مورد الصباغة ومورد القطن في قرية واحدة. خانة الدكّان تسمي الحرفة وتضبط وجه الإيراد، ويبقى اسم الصبّاغ الذي كان يعمل فيه غير معيّن. تتيح صورة ص٥٥٥ وفهرس التحرير والتحقيق مقارنة الدكّان الريفي بشواهد المصابغ والأسواق داخل مدينة حلب.',
 ref('dyer-shop'),ref('dyer-image'),ref('tahrir-index'),dyersMarket);
const acreBranch=section('من يوسف معري إلى بيت إبراهيم الصبّاغ في عكّا',
 'يرسم أحمد حسن جودة في الملحق الثاني تسلسل يوسف معري ثم يوحنّا الصابغ، ثم حبيب بن يوحنّا. وفي هذا الفرع يذكر أبناء حبيب إلياس وإبراهيم وخليلًا. ويذكر لإبراهيم عبّود ويوسف ونقولا وحبيبًا وإلياس. ويعيّن ميخائيل المؤلف ابنًا لنقولا، ويسمي لفرع عبّود جرجس وسلّوم وأيّوب وموسى. وترد صيغة الصابغ عند يوحنّا والصبّاغ عند ابنه حبيب بحسب ملاحظة الباحث. يُنسب ترتيب البيوت إلى الملحق الذي استند أساسًا إلى مخطوط تاريخ إبراهيم. يدعم فهرس ميونيخ تحديد المخطوط ويحفظ رقم نسخته، وتتفق تسمية الأب والجد لميخائيل مع مدخل المكتبة الوطنية الفرنسية.',
 ref('acre-tree'),ref('munich'),'family-hizam-sabbagh-deep-abboud-michel-bnf',ref('mikhail-ei'));
const abboodIdentity=section('هل عبّود صاحب الروض الزاهر عمّ ميخائيل أم أخوه؟',
 'يميّز جودة بين ميخائيل بن نقولا، مؤلف تاريخ الشيخ ظاهر العمر، وعبّود صاحب الروض الزاهر، ويجعل الثاني ابنًا لإبراهيم وعمًّا لميخائيل. أما جرجي زيدان فيصف عبّودًا في خبر الهجرة إلى مصر بالأخ. يحتمل الرسم اشتراك أكثر من قريب في اسم عبّود، كما يعرض ملحق جودة نفسه عبّودًا آخر في جيل أسبق. بطاقة صاحب الروض تتبع تعيين الملحق وتضع الاختلاف إلى جانبه. وتبقى رواية بيت الصبّاغ الذي خرج من عكّا مع جرمانوس آدم في ١٧٧٥م مستقلة في الحوليات، إذ لا تورد أسماء من خرجوا معه.',
 ref('acre-abbood'),ref('acre-tree'),zaidan,oldAcre);
const likeNames=section('إبراهيم في قائمة انتخاب ١٧٢٤م وإبراهيم بن حبيب في عكّا',
 'ينقل تحقيق المجامع اسم إبراهيم صبّاغ في سياق تأييد انتخاب كيرلس طاناس سنة ١٧٢٤م. ويعطي ملحق جودة سلسلة أب لإبراهيم بن حبيب، جدّ ميخائيل ووالد عبّود، وترتبط شهرته بخدمة ظاهر العمر في عكّا. صيغة الاسم في خبر الانتخاب أقصر، وفيه لا يظهر اسم أبيه أو عمره أو مسكنه. تُحفظ الإحالتان في موضعيهما إلى أن تتوفر وثيقة تعيّن هوية إبراهيم في قائمة الانتخاب.',
 'family-hizam-sabbagh-witnesses-ibrahim-election',ref('acre-tree'),ref('mikhail-ei'));
const s1858=doc('mishan','٧ أيلول ١٨٥٨م / ٢٨ إيلول ٥٦١٨','يذكر القيد سارة بنت يوسف Sabagi ويهوذا بن إلياهو Mishan، ويعيّن شاهدين.');
const s1874=doc('sayegh','١ نيسان ١٨٧٤م / ١٤ نيسان ٥٦٣٤','يسمّي القيد إسحاق وأباه موشي هحافر صبّاغ، وأهارون الصايغ والد العروس.');
const marriageForms=section('صبّاغي ومشان في ١٨٥٨م، وهحافر صبّاغ والصايغ في ١٨٧٤م',
 'يكتب فهرس المجموعة ٤٣٧٣٨ صيغة Sabagi في خانة والد سارة، ويسميه يوسف. وفي قيد آخر من المجموعة ٤٣٧٣٧ ترد صيغة Hehaver Sabbagh في خانة والد إسحاق، ويظهر أهارون الصايغ في جانب العروس بلا اسم لها. نُقلت تهجئة اللقبين كما تظهر في الحقول. ويقابل هذان القيدان قيد ١٨٥٦م الذي يسمّي يوسف بن عزرا صبّاغ. لا يظهر اسم أبي يوسف صبّاغي في قيد ١٨٥٨م، وتبقى مطابقته بيوسف بن عزرا سؤالًا مفتوحًا. كما يرد الصايغ هنا في جانب والد العروس بوصفه اسمًا مستقلاً.',
 s1858.ref,s1874.ref,'family-hizam-sabbagh-register-review-sabbagh-1856');

export const hizamLineageReview={
 evidence:[nameReview,maternal,witnesses],
 families:[dirri],
 relation:['إبراهيم آغا ← حسين الدِّرّي ← صالحة ← أبو الهدى','القرابة من جهة الأم كما تنقلها أطروحة الحمود التي تحيل إلى كتاب أبي الهدى ومراجع من عصره.',ref('dirri')],
 timeline:['منتصف القرن التاسع عشر','تسمي ترجمة أبي الهدى والدته صالحة من آل الدِّرّي. تختلف دراستا الحمود وأرنولد في تقدير سنة مولده.',ref('dirri'),ref('birth-khan')],
};
export const sabbaghLineageReview={
 evidence:[acreBranch,abboodIdentity,marriageForms,craft,likeNames],
 families:[abbood,sabagi,hehaver],
 relations:[
  ['حبيب ← إبراهيم ← نقولا ← ميخائيل','سلسلة فرع عكّا في ملحق جودة، ويتفق معها فهرس ميونيخ في اسمَي والد ميخائيل وجدّه.',ref('acre-tree'),ref('munich')],
  ['إبراهيم ← عبّود ← جرجس وسلّوم وأيّوب وموسى','يخص هذا التعيين صاحب الروض الزاهر بحسب ملحق جودة. تختلف معه رواية زيدان في صلة عبّود بميخائيل.',ref('acre-tree'),zaidan],
  ['يوسف صبّاغي ← سارة، وإلياهو مشان ← يهوذا','عقد ١٨٥٨م كما يسميهما فهرس الزيجات.',s1858.ref],
  ['موشي هحافر صبّاغ ← إسحاق، وأهارون الصايغ والد العروس','قيد ١٨٧٤م. اسم العروس غير مدوّن في الفهرس.',s1874.ref],
 ],
 timelines:{
  craft:['٩٤٣هـ / ١٥٣٦م','دخل دكّان الصبّاغ في قرية كشف إزبود، وتوزيعه بين وقف الحرمين ووقف جامع القرية.',ref('dyer-shop'),ref('dyer-image')],
  mishan:['٧ أيلول ١٨٥٨م','زواج سارة بنت يوسف صبّاغي ويهوذا بن إلياهو مشان، بحسب فهرس الزيجات.',s1858.ref],
  sayegh:['١ نيسان ١٨٧٤م','قيد إسحاق بن موشي هحافر صبّاغ مع ابنة أهارون الصايغ، واسمها غير مدوّن في الفهرس.',s1874.ref],
 },
};

export function applyHizamSabbaghLineageFamilies(records,eras){
 addDocumentedFamily(records,eras,{
  id:dirri,name:'الدِّرّي، صالحة بنت حسين ووالدة أبي الهدى',era:2,
  aliases:['صالحة بنت حسين الدري','حسين الدِّرِّي','بيت الدري','إبراهيم آغا في حاجي باشا','أم أبي الهدى الصيّادي'],
  desc:'تسمّي ترجمة أبي الهدى صالحة بنت حسين الدِّرّي بن إبراهيم آغا والدته، وتربط بيتها بحاجي باشا قرب أنطاكية.',
  witnesses:[doc('dirri','منتصف القرن التاسع عشر، من خبر مولد أبي الهدى','تسمي الأطروحة والدة أبي الهدى وأباها وجدّها بالإحالة إلى مراجع أقدم منها.')],
  history:[maternal],relatedFamilies:[sayyadi,hasan,khazzam],
  limits:'تخص البطاقة بيت أم أبي الهدى في الرواية التي نقلها الحمود. أقدم نسخ شهادات الميلاد أو الزواج ليست ضمن الإحالات المفحوصة هنا.',
 },edition);
 addDocumentedFamily(records,eras,{
  id:abbood,name:'الصبّاغ في عكّا، عبّود صاحب الروض الزاهر',era:2,
  aliases:['عبود بن إبراهيم الصباغ','عبّود الصبّاغ العكّاوي','الروض الزاهر في تاريخ ظاهر','Abbud al-Sabbagh'],
  desc:'يعيّن ملحق جودة عبّود صاحب الروض الزاهر ابنًا لإبراهيم بن حبيب الصبّاغ، وعمًّا لميخائيل بن نقولا، ويسمي أبناءه الأربعة.',
  witnesses:[doc('acre-abbood','النصف الثاني من القرن الثامن عشر، زمن الوقائع المروية','يسمي الباحث عبّود مؤلف الروض الزاهر ويميّز كتابه من تاريخ ميخائيل. تاريخ الوقائع أسبق من تأريخ النسخة.')],
  history:[abboodIdentity,acreBranch],relatedFamilies:[mikhail,acre,sabbagh],
  occupation:['التأليف','الكتب'],
  limits:'تخص هذه البطاقة مؤلف الروض كما عيّنه جودة. خبر البيت الخارج من عكّا مع جرمانوس آدم يحتاج إلى نص يسمّي أفراده قبل إثبات المطابقة.',
 },edition);
 const revisions=[
  [hizam,{history:[nameReview,witnesses]}],
  [mohsen,{history:[nameReview,witnesses]}],
  [hani,{history:[witnesses]}],
  [khazzam,{history:[maternal],relatedFamilies:[dirri]}],
  [hasan,{history:[maternal],relatedFamilies:[dirri]}],
  [sayyadi,{history:[maternal],relatedFamilies:[dirri]}],
  [sabbagh,{history:[acreBranch,abboodIdentity,marriageForms,craft,likeNames],relatedFamilies:[abbood,sabagi,hehaver]}],
  [mikhail,{history:[acreBranch,abboodIdentity],relatedFamilies:[abbood],
   witnesses:[doc('mikhail-ei','نحو ١٧٧٥م، سنة المولد في دائرة المعارف','تعتمد المادة على لويس شيخو في تقدير سنة المولد بعكّا وتعيّن وفاة ميخائيل سنة ١٨١٦م.')]}],
  [acre,{history:[acreBranch,abboodIdentity],relatedFamilies:[abbood]}],
  [ballots,{history:[likeNames],relatedFamilies:[mikhail]}],
  [sabagi,{history:[marriageForms],relatedFamilies:[sabbagh,mishan],witnesses:[s1858]}],
  [mishan,{history:[marriageForms],relatedFamilies:[sabagi],witnesses:[s1858]}],
  [hehaver,{history:[marriageForms],relatedFamilies:[sabbagh],witnesses:[s1874]}],
  [marriages,{history:[marriageForms],relatedFamilies:[sabagi,hehaver]}],
  [agop,{history:[craft]}],
  [bali,{history:[craft]}],
 ];
 for(const [id,profile] of revisions)reviseFamily(records,id,profile,edition);
}
