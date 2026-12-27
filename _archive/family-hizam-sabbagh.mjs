import {sijilSixSabbagh} from './family-aleppo-sijil-six.mjs';
import {evamirSabbaghComparison} from './family-aleppo-sultanic-orders.mjs';
import {sultanicPrintComparison} from './family-aleppo-orders-followup.mjs';
import {federationDossier} from './family-hizam-sabbagh-federation.mjs';
import {hizamPublicDossier,sabbaghCodexDossier} from './family-hizam-sabbagh-codex.mjs';
import {hizamCairoDossier,sabbaghCairoDossier} from './family-hizam-sabbagh-cairo.mjs';
import {hizamBiographyDossier,sabbaghBiographyDossier} from './family-hizam-sabbagh-biographies.mjs';
import {hizamHouseholdEvidence,sabbaghHouseholdEvidence} from './family-hizam-sabbagh-household-evidence.mjs';
import {hizamCourtAndClub,sabbaghCourtAndClub} from './family-hizam-sabbagh-court-and-club.mjs';
import {hizamRecheck,sabbaghRecheck} from './family-hizam-sabbagh-recheck.mjs';
import {sabbaghRegistryComparison} from './family-aleppo-councils.mjs';
import {hizamWritingReview,sabbaghJallumReview} from './family-hizam-sabbagh-jallum.mjs';
import {addDocumentedFamily,reviseFamily,section,witness} from './family-documentary-review.mjs';
import {
 hizamArchiveEvidence,hizamArchiveFamilies,hizamArchiveRelations,hizamArchiveTimeline,
 sabbaghArchiveEvidence,sabbaghArchiveFamilies,sabbaghArchiveTimeline,
} from './family-hizam-sabbagh-archives.mjs';
import {
 waqfHizamEvidence,waqfHizamFamilies,waqfHizamRelations,
 waqfSabbaghEvidence,waqfSabbaghFamilies,waqfSabbaghRelations,waqfSabbaghTimeline,
} from './family-aleppo-waqf-houses.mjs';
import {
 telegramHizamEvidence,telegramHizamFamilies,telegramHizamRelations,telegramHizamTimeline,
 telegramSabbaghEvidence,telegramSabbaghFamilies,telegramSabbaghTimeline,
} from './family-aleppo-telegram-records.mjs';
import {
 libraryHizamEvidence,libraryHizamFamilies,libraryMosulTimeline,libraryQudsiTimeline,
 librarySabbaghEvidence,librarySabbaghFamilies,librarySabbaghTimeline,
} from './family-aleppo-library-witnesses.mjs';
import {
 householdHizamEvidence,householdSabbaghEvidence,householdSabbaghFamilies,householdSabbaghRelations,householdSabbaghTimeline,
} from './family-aleppo-household-albums.mjs';

import {medicalSabbaghEvidence} from './family-aleppo-medical-bulletins.mjs';
import {scribalSabbaghEvidence} from './family-aleppo-scribal-networks.mjs';
import {correspondenceHizamEvidence,correspondenceSabbaghEvidence,correspondenceSabbaghFamilies} from './family-aleppo-correspondence-networks.mjs';
import {epitaphSabbaghEvidence,epitaphLevonEvidence,epitaphSabbaghFamilies,epitaphSabbaghTimeline} from './family-aleppo-epitaphs.mjs';
import {
 hizamDeepEvidence,hizamDeepFamilies,hizamJuneTimeline,hizamRoleTimeline,
 sabbaghDeepEvidence,sabbaghDeepFamilies,sabbaghDeepRelations,sabbaghSixteenthTimeline,
} from './family-hizam-sabbagh-deep.mjs';
import {
 hizamWitnessEvidence,sabbaghWitnessEvidence,hizamEarlierTimeline,hizamTourismTimeline,
 sabbaghSynodTimeline,sabbaghCodexTimeline,sabbaghWitnessRelations,hizamWitnessFamilies,sabbaghWitnessFamilies,
} from './family-hizam-sabbagh-witnesses.mjs';
import {
 hizamFollowupEvidence,sabbaghFollowupEvidence,hizamFollowupFamilies,sabbaghFollowupFamilies,
 yunusTimeline,rajabTimeline,waqfTimeline,hizamPublicTimeline,zarifTimeline,zarifRelation,hizamFollowupRelations,
} from './family-hizam-sabbagh-followup.mjs';
import {
 hizamSourcesEvidence,hizamSourcesFamilies,razzaqRelation,razzaqTimeline,tourismTimeline,
 sabbaghSourcesEvidence,sabbaghSourcesFamilies,bishopRelation,rinaRelation,
 ahmadTimeline,musaTimeline,karkurTimeline,rinaTimeline,abdallahTimeline,
} from './family-hizam-sabbagh-sources-review.mjs';
import {hizamComparison,sabbaghComparison} from './family-hizam-sabbagh-comparison.mjs';
import {hizamRecords,sabbaghRecords} from './family-hizam-sabbagh-records.mjs';
import {hizamAhmadiyya,sabbaghAhmadiyya} from './family-hizam-sabbagh-ahmadiyya.mjs';
import {hizamRegisterReview,sabbaghRegisterReview} from './family-hizam-sabbagh-register-review.mjs';
import {hizamChamberEvidence,sabbaghChamberReview} from './family-aleppo-chamber-delegates.mjs';
import {hizamLineageReview,sabbaghLineageReview} from './family-hizam-sabbagh-lineages.mjs';
import {courtHizamReview,courtSabbaghReview} from './family-aleppo-court-kinship.mjs';

const edition='familyHizamSabbagh';
const ref=key=>'family-hizam-sabbagh-'+key;
const family=key=>key+'-hizam-sabbagh-family';
const nyu='https://mc.dlib.nyu.edu/files/books/';
const khizana=nyu+'aub_aco001194/aub_aco001194_lo.pdf#page=';
const cheikho=nyu+'aub_aco002164/aub_aco002164_lo.pdf#page=';
const sbath='https://bibliography.mk.iq/files/79e756e8c46052cf.pdf#page=';
const khizanaAuthor='أبو الهدى الصيّادي، خزانة الإمداد، مطبعة الواعظ بمصر، ١٣٢٦هـ';
const manuscripts='https://w3id.org/vhmml/readingRoom/view/';
const jerusalem='https://lawys.co.il/sijillat/';
const gazette='https://syrmh.com/wp-content/uploads/2018/11/'+encodeURIComponent('مرسوم-تعيين-أبو-الهدي-الصيادي-1942-التاريخ-السوري-المعاصر')+'.png';

const refs={
 'hizam-election':['محمد هاني حزام في انتخابات غرفة السياحة','سيريانديز، تغطية انتخابات غرفة سياحة المنطقة الشمالية',
  'https://syriandays.com/site.php?id=63862&page=show_det&select_page=52','٢٤ تشرين الأول ٢٠٢٠م، شعبة المطاعم',
  'يسجّل الخبر انتخاب محمد هاني حزام ممثّلًا لشعبة المطاعم في مجلس إدارة الغرفة لدورة ٢٠٢٠–٢٠٢٤، ويذكر مشاركة مديري سياحة حلب وإدلب.','صحافة مؤرخة'],
 'hizam-chamber':['حزام في مجلس إدارة غرفة سياحة المنطقة الشمالية','غرفة سياحة المنطقة الشمالية، صفحة أعضاء مجلس الإدارة',
  'https://www.nct.sy/%D8%A3%D8%B9%D8%B6%D8%A7%D8%A1-%D9%85%D8%AC%D9%84%D8%B3-%D8%A7%D9%84%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9/','إدراج أمين السر، محمد هاني حزام',
  'تذكر الغرفة الاسم والرسم «حزام» بالحاء وصفة أمين السر. تخص الصفحة العمل العام وصاحبه، ولا تعيّن سلسلة نسب.','دليل مؤسسة'],
 'hizam-minutes':['محضر الترشيح السياحي وإدراج مطعم الريف','صورة نصية متداولة لمحضر لجنة انتخابات غرفة سياحة المنطقة الشمالية، قناة خدمات حلب',
  'https://t.me/s/aleppo_services?before=57733&q=%23%D9%85%D8%AD%D8%B6%D8%B1_%D8%A7%D8%AC%D8%AA%D9%85%D8%A7%D8%B9','محضر ٢١ تشرين الأول ٢٠٢٠م، كتاب الترشيح ٦٨٦، شعبة الإطعام',
  'تنسب النسخة النصية المنشورة إدراج مطعم الريف إلى ترشيح محمد هاني حزام. يوافق خبر سيريانديز المحضر في الاسم وشعبة الترشيح. وتحتاج صفة المنشأة القانونية إلى محضرها أو رخصتها الأصلية.','نقل لمحضر معاصر'],
 'khazzam-arrival':['حسين برهان الدين آل خزام في حلب سنة ١١١٤هـ',khizanaAuthor,
  khizana+138,'ص١٣٣–١٣٤ المطبوعة، ترجمة حسين برهان الدين، خبر الانتقال إلى الشام',
  'تذكر الترجمة خروجه من البصرة في ١١١٣هـ، ومروره بحلب في ١١١٤هـ وإقامته مدة وجيزة في الزاوية الوفائية ثم مواصلته السير نحو سرمين والمعرة. طُبع الخبر سنة ١٣٢٦هـ عن رواية أقدم.','خبر تاريخي في طبعة مصوّرة'],
 'khazzam-ali':['علي الخزام بن حسين برهان الدين وزاويته بحيش',khizanaAuthor,
  khizana+152,'ص١٤٨–١٤٩، ترجمة علي بن حسين برهان الدين',
  'تقرأ الصفحة المصوّرة مولد علي سنة عشرين ومائة وألف، أي ١١٢٠هـ، وتنسب الخبر إلى مجموعة محمد الوفائي وتذكر حيش وزيارته لأخته في حلب.','ترجمة في طبعة مصوّرة'],
 'khazzam-siblings':['إخوة علي الخزام وأماكن استقرارهم',khizanaAuthor,
  khizana+154,'ص١٤٩–١٥١، أسماء إخوة علي وخبر مريم وفاطمة',
  'يسمّي الكتاب طالبًا أبا بكر ويونس ومحمد العجاج وعبد الله وسعد الدين وفاطمة. ويربط طالبًا بزاوية في حلب ويونس بكفر زيتا وعبد الله بكفر سجنا.','ترجمة في طبعة مصوّرة'],
 'khazzam-fatima':['فاطمة الخزام وابنها خير الله الصيّادي بحلب',khizanaAuthor,
  khizana+151,'ص١٤٧، ترجمة خير الله، وموضع المصاهرة في ص١٤٥',
  'تسمّي الترجمة فاطمة بنت حسين برهان الدين بن خزام أمًّا لخير الله الصيادي، وتذكر أبا بكر والدَه وشيخوخة خير الله في حلب.','ترجمة في طبعة مصوّرة'],
 'khazzam-talib':['طالب أبو بكر وزاويته في حلة الأكراد',khizanaAuthor,
  khizana+155,'ص١٥٠–١٥٢، أخبار طالب أبي بكر ومقابر الصالحين',
  'يذكر المؤلف إقامة طالب في حلب ومشيخة زاوية فيها وابنته مريم، وينقل خبر ابن باسم بدر الدين ثم يتحفّظ على إثبات عقبه. ويؤرخ وفاته في ١١٧٧هـ ويعيّن مقابر الصالحين.','ترجمة في طبعة مصوّرة'],
 'suwaydi-talib':['طالب البصري الرفاعي في رحلة السويدي','عبد الله السويدي، النفحة المسكية في الرحلة المكية، تحقيق عماد عبد السلام رؤوف',
  'https://books.rafed.net/view/2252/page/209','ص٢٠٩، وداع الموكب عند حلب، الحاشية ٣',
  'يسمّي النص طالبًا البصري الرفاعي بين المودعين قرب حلب. وتعرّفه الحاشية برجل اسمه طالب بن إسحاق، مختلف في تعيين الأب وتاريخ الوفاة عن طالب في خزانة الإمداد.','رحلة تاريخية محقّقة'],
 'khazzam-uthman':['عثمان بن محمد العجاج ومروة الكيلاني وأولادهما',khizanaAuthor,
  khizana+160,'ص١٥٥–١٥٧، ترجمة عثمان وما يليها',
  'يسمي المؤلف مروة بنت شرف الدين الكيلاني زوجة لعثمان، ويورد ابنه حمودًا وبناته نسيبة وليلى وبلقيس ورقية. ويذكر زواج حمود بصالحة بنت عرفات.','ترجمة في طبعة مصوّرة'],
 'khazzam-hasan':['حسن وادي بن علي بن خزام من خان شيخون إلى حلب',khizanaAuthor,
  khizana+183,'ص١٧٨–١٨١، ترجمة حسن وادي وسلسلة أبيه وانتقال أسرته',
  'يروي أبو الهدى مولد والده حسن وادي في ١٢٤٥هـ، ويذكر عليًا وخزامًا وعليًا الخزام في النسب القريب. ويربط انتقال والده وأهله إلى حلب بتوليه نقابة المدينة.','ترجمة عائلية مؤرخة'],
 'khazzam-samarrai':['رسم خزام في قائمة أعلام الرفاعية','يونس الشيخ إبراهيم السامرائي، السيد أحمد الرفاعي، مطبعة الإرشاد، بغداد ١٩٧٠م',
  nyu+'cornell_aco000479/cornell_aco000479_lo.pdf#page=89','ص٨٣ المطبوعة، البنود ٦٧ و٧١ و٧٥ و٧٦ و٨٨',
  'تقابل قراءة الصورة بين علي الخزام وخزام بن علي آل خزام وعلي الخزام ابن خزام وحسن وادي وأبي الهدى. بعض الفهارس الآلية قرأت الخاء حاء في الموضع نفسه.','كتاب مصوّر'],
 'sayyadi-quarter':['زاوية بني الصياد وضريح حسن وادي في أوغلبك','كامل الغزّي، نهر الذهب في تاريخ حلب، وصف محلّة أوغلبك',
  'https://lib.rafed.net/view.php?b_id=3013&page=82&type=c_fbook','موضع عنوان الزاوية الصيادية قبل ص٢٩٩، وبقية الآثار في ص٢٩٩',
  'ينسب الغزّي بدء الزاوية إلى أبي الهدى سنة ١٢٩٥هـ واكتمالها إلى ١٣٢٧هـ، ويعيّن ضريح حسن وادي والباب المطلّ على الخندق ويعرّف عبد الرزاق بن حسن وادي بصفته نقيبًا.','تاريخ محلي'],
 'sayyadi-doha':['نقابة حلب وانتقال أبي الهدى إلى إستانبول','الموسوعة العربية، المركز العربي للأبحاث ودراسة السياسات، مادة أبو الهدى الصيادي',
  'https://arabica.dohainstitute.org/Pages/Abu-al-Huda-al-Sayyadi.aspx','النشأة ونقابة الأشراف، والعمل في عهد عبد الحميد الثاني',
  'تعرف الدراسة محمدًا بن حسن وادي من خان شيخون، وتحدد مراحل تولّيه النقابة في جسر الشغور وحلب ومقامه في إستانبول. وتدرس روايات النسب في سياقها السياسي ولا تعاملها معاملة وثائق الأحوال المدنية.','دراسة موسوعية محكّمة'],
 'sayyadi-medallion':['أبو الهدى وحسن وادي وعبد الرزاق في ترجمة تركية','ش. توفان بوزبينار، SAYYÂDÎ، دائرة المعارف الإسلامية التركية',
  'https://cdn2.islamansiklopedisi.org.tr/dosya/36/C36011870.pdf','ج٣٦، ص٢١٧–٢١٨',
  'تعطي الترجمة ١٨٥٠–١٩٠٩ لأبي الهدى وتؤرخ نقل رفاته إلى حلب في ١٩٣٧م. وتضع مدفنه في مجموعة الزاوية التي تضم مدفن والده حسن وادي وأخيه عبد الرزاق.','مرجع موسوعي'],
 'sayyadi-taj':['مرسوم تاج الدين أبو الهدى الصيادي نقيبًا في حلب','مرسوم الجمهورية السورية، صورة منشورة لدى التاريخ السوري المعاصر',
  gazette,'المرسوم ٧٧٨، ١٩ آب ١٩٤٢م، المادة الأولى',
  'تسمي الصورة تاج الدين أبو الهدى الصيادي، وتعينه نقيبًا للسادة الأشراف في حلب من المرتبة السادسة. لا يورد نص المرسوم المشهود اسم أبيه منفصلًا عن صيغ اسمه الرسمية.','مرسوم مصوّر'],
 'sabbagh-tekfush':['زواج تكفوش الصبّاغ وسلطان في حلب','فهرس سجلات محكمة القدس الشرعية',
  jerusalem+'27#d294','السجل ٢٧، ص٥٧، القيد ٢٩٤، ١١ تمّوز ١٥٥٣م بحسب الفهرس',
  'يسجّل الفهرس شهادةً على زواج تكفوش بن أهان وسلطان بنت بشكين. يصرح الملخص بأن العقد وقع بحلب أمام القاضي محمود أفندي بن يعقوب، ويحفظ وصف تكفوش بالأرمني الصبّاغ.','شهادة على عقد مفهرس'],
 'sabbagh-sultana-khul':['سلطانة الصبّاغ وأخوها الوكيل وأحمد الحلبي','فهرس سجلات محكمة القدس الشرعية',
  jerusalem+'55#d2599','السجل ٥٥، ص٥٠٩، القيد ٢٥٩٩، ٢٩ تمّوز ١٥٧٣م',
  'يسمّي الفهرس قاسم بن محمود بن إبراهيم الصباغ وكيلًا عن أخته سلطانة في تصادق مع أحمد بن محمود الحلبي بعد المخالعة.','حجة قضائية مفهرسة'],
 'sabbagh-sultana-terms':['تسوية سلطانة وأحمد بن محمود في القيد الثاني','فهرس سجلات محكمة القدس الشرعية',
  jerusalem+'55#d2774','السجل ٥٥، ص٥٤٤، القيد ٢٧٧٤، ١١ أيلول ١٥٧٣م',
  'ترد سلطانة في هذه الحجة برسم بنت محمد بن إبراهيم الصبّاغ، وأحمد باسم ابن محمود بن عبد الله الحلبي. تتعلق التسوية بحقوق المطلقة وبعوض من الصابون.','حجة قضائية مفهرسة'],
 'sabbagh-qasim-debt':['قاسم بن محمود الصبّاغ وأحمد الحلبي في شبكة المال','فهرس سجلات محكمة القدس الشرعية',
  jerusalem+'55#d2667','السجل ٥٥، ص٥٢٤، القيد ٢٦٦٧، ٢ آب ١٥٧٣م',
  'يذكر الفهرس قاسم وأحمد في مطالبة مالية نشأت عن كفالة دين على يوسف بن أسد الدين بن قطيبا.','حجة قضائية مفهرسة'],
 'sabbagh-khalil-waqf':['خليل بن عرب الصبّاغ ووكالة ريع الغادرية','فهرس سجلات محكمة القدس الشرعية',
  jerusalem+'66#d382','السجل ٦٦، ص٧٢، القيد ٣٨٢، ٩ آذار ١٥٨٦م',
  'يذكر الفهرس خليلًا وكيلاً في سلسلة جباية للوقف، ويذكر حلب ومرعش وأرغين ضمن نفقات الريع. لا يصف خليلًا بنسبته إلى حلب.','حجة وقف مفهرسة'],
 'sabbagh-naum-1850':['نعمة الله صبّاغ في سجل أحداث حلب سنة ١٨٥٠م','فراس كريمستي، Die Unruhen von 1850 in Aleppo، نشر لنصوص تاريخية عربية، ٢٠١٤م',
  'https://archiv.zmo.de/publikationen/Studien_online/ZMO_Studien%2033_Krimsti_2014_digital.pdf#page=398','ص٣٩٦ المطبوعة، جدول المجاريح',
  'تفرد الرواية اسم نعمة الله صبّاغ في جدول المصابين. لا يذكر الجدول اسم أبيه، ولذلك تعرض المقارنة مع التاجر نعمة الله بن فرج الله على وجه الاحتمال.','نصّ تاريخي منشور'],
 'sabbagh-antun-cheikho':['الخوري أنطون صبّاغ في فهرس لويس شيخو','لويس شيخو، المخطوطات العربية بالمكتبة النصرانية',
  cheikho+137,'ص١٣١–١٣٢، المدخل ٤٨٥',
  'ينسب شيخو إلى أنطون أعمال تعريب منها الرسومات الفلسفية المؤرخة في الطبع بسنة ١٧٦٦م، واللاهوت النظري لتورنلي سنة ١٧٦٨م بحسب صورة الصفحة. ويذكر مواضع حفظ النسخ في حلب ولندن.','فهرس مطبوع مصوّر'],
 'sabbagh-antun-orsi':['تعريب أنطون صبّاغ لتواريخ أورسي وانتقال نسخه','بول سباط، Bibliothèque de manuscrits Paul Sbath، المجلد الأول، القاهرة ١٩٢٨م',
  sbath+184,'ص١٧٧، الرقمان ٤٢١ و٤٢٢',
  'ينسب الفهرس ترجمة تاريخ الكنيسة عن الإيطالية إلى أنطون صبّاغ الحلبي سنة ١٧٧٤م. وتُذكر للمجلد التالي تقييدات مختلفة منها ١٧٧٧م و١٨٥٠م مع أسماء مساهمين في النسخ.','فهرس مطبوع مصوّر'],
 'sabbagh-tawfik':['توفيق بن فتح الله الصبّاغ ومصاهرته للشوّا','الموسوعة العربية، مادة توفيق الصبّاغ',
  'https://mail.arab-ency.com.sy/details/11903','التعريف العائلي والتعليم في حلب، والمشاركة في مؤتمر القاهرة',
  'تذكر الموسوعة ولادته بحلب سنة ١٨٩٢م، وتسمّي أنطوان الشوّا زوج أخته ومعلّمه، وسامي وفاضل من أبناء أنطوان. وتؤرخ مشاركته في مؤتمر القاهرة إلى ١٩٣٢م.','مرجع موسوعي'],
 'sabbagh-fathallah':['فتح الله الصبّاغ في تاريخ التعليم الموسيقي لابنه','سوريتنا، ترجمة توفيق فتح الله الصبّاغ',
  'https://cdn.syrianprints.org/uploads/issue/pdf/7667/souriatna-issue_258_2016-08-28.pdf#page=18','عدد ٢٥٨، ٢٨ آب ٢٠١٦م، فقرة النشأة',
  'تصف المقالة فتح الله عازف قانون في حلب وتربط بداية تعليم توفيق بوالده وببيت الشوّا. لا تسمّي الأخت التي تزوجها أنطوان.','صحافة ثقافية مؤرخة'],
 'sabbagh-saleh':['صالح صبّاغ أشرم بن أحمد من حي الجلوم','أدهم الجندي، تاريخ الثورات السورية في عهد الانتداب الفرنسي',
  nyu+'columbia_aco003968/columbia_aco003968_lo.pdf#page=151','ص١٤٥، ترجمة صالح صبّاغ أشرم',
  'يسمي المؤلف أحمد الصبّاغ والدًا لصالح، ويذكر حي الجلوم مولدًا له ومساندته حركة إبراهيم هنانو وصلته بنجيب عويد. لا يعطي تاريخ ميلاد صالح أو وفاة أبيه.','ترجمة تاريخية مطبوعة'],
};

const manuscriptsByKey={
 'sabbagh-samaan':[600067,'SPFH 00227','ساعات الصلاة، الورقة ٢٦٣أ','فيفيان زكي، جمعية المرسلين البولسيين في حريصا',
  'نسخة لسمعان بن نقولا الصبّاغ الحلبي','يفهرس التقييد سمعان بن نقولا صاحب التكليف، وجبرائيل ميخائيل ناسخًا بحلب سنة ١٧٣٢م. وتذكر الورقة التالية مالكًا آخر هو نعمة الله جزيل.'],
 'sabbagh-elias':[121448,'USJ 01052','إرشاد الأحداث، الورقة ٢٨٢ب','مايا قسّوف وسيليست جياني، المكتبة الشرقية بجامعة القديس يوسف',
  'إلياس ابن يوسف أنطون خليل الصبّاغ في خاتمة حلبية','يعيّن التقييد حلب و٥ تمّوز ١٨٥٧م، ويكتب اسم الناسخ بصيغة إلياس ابن يوسف أنطون خليل الصبّاغ.'],
 'sabbagh-yusuf-khalil':[145313,'SCAA 00005 22','أخبار أهل المطهر، الورقة الختامية','جوش مَغلر، أبرشية السريان الكاثوليك بحلب',
  'يوسف إلياس خليل صبّاغ في تقييد ملكية','حمل المجلد تقييد يوسف سنة ١٨٥٨م، ثم ختمًا وقفيًا للخوري جبرائيل شكير في سنة ١٨٩٩م.'],
 'sabbagh-antun-mikhail':[145285,'SCAA 00004 22','تاريخ المجمع النيقاوي والقسطنطيني، الورقة الافتتاحية','جوش مَغلر، أبرشية السريان الكاثوليك بحلب',
  'وقف أنطون ميخائيل صبّاغ في ١٨٨٥م','يؤرخ الفهرس تقييد الوقف في ٦ أيار ١٨٨٥م. وتبيّن خاتمة المجلد أنه نُسخ في حلب سنة ١٨٤٠م.'],
 'sabbagh-paul-owner':[121439,'USJ 01044','حوادث الاعتراف، الورقة ٢١٥أ','مايا قسّوف وسيليست جياني، المكتبة الشرقية بجامعة القديس يوسف',
  'تملّك بولس بن عيسى صبّاغ في نسخة حوادث الاعتراف','يسمّي التقييد بولس وأباه من غير تاريخ مستقل. ويقع جواره قيد أثناسيوس جبرائيل حمص الحلبي في نيسان ١٨٣٤م.'],
 'sabbagh-paul-request':[504927,'USJ 00535','أعمال المجمع التريدنتيني، الورقة ١٦٠أ','سيليست جياني، المكتبة الشرقية بجامعة القديس يوسف',
  'مخطوط أُعدّ لبولس الصبّاغ سنة ١٨٤٢م','يؤرّخ الفهرس النسخة في ٩ آذار ١٨٤٢م لخوري السريان الكاثوليك بولس الصبّاغ. يضع الفهرس حلب مكانًا مرجحًا للنسخ.'],
 'sabbagh-abdallah':[507331,'OBC 00759','مواعظ، ص٥٢٤','جوش مَغلر، الرهبانية الباسيلية الشويرية في الخنشارة',
  'عبد الله ولد جرجس فرج الله الصبّاغ الحلبي','يصفه التقييد ناسخًا في دير النبي أشعيا في جورة البلّوط في ٣١ آذار ١٨٧١م، ويحتفظ باسمه المتسلسل ونسبته إلى حلب.'],
 'sabbagh-antun-draft':[121204,'USJ 00839 10','الإيضاحات الجلية، الورقة ٢٧٩أ وباطن الغلاف الخلفي','مايا قسّوف وأنطوان صليبا وسيليست جياني، المكتبة الشرقية بجامعة القديس يوسف',
  'مسوّدة أنطون صبّاغ وملكية بطرس الحمصي الحلبي','يسجّل الفهرس إمضاء صبّاغ على مسوّدة المجلد وتقييد ملكية بطرس ولد يوسف حمصي من حلب. تاريخ المسوّدة تقديري على مستوى القرن.'],
};

export function addHizamSabbaghSources(put){
 for(const [key,details] of Object.entries(refs))put(ref(key),...details);
 for(const [key,[id,number,locator,credit,title,note]] of Object.entries(manuscriptsByKey)){
  put(ref(key),title,'مكتبة هيل للمخطوطات، '+credit,manuscripts+id,
   number+'، '+locator+'، بيانات الفهرسة CC BY 4.0',note,'فهرس مخطوط');
 }
}

const doc=(key,date,note)=>witness(ref(key),date,note);
const study=(title,body,keys,extra=[])=>section(title,body,...keys.map(ref),...extra);
const sayyadi='sayyadi-family';
const sabbagh='sabbagh-family-aleppo';
const azalea='arch-ifta';
const ghazzi='ghazzi-aghulbek-waqf';
const geniza='family-early-geniza-1284';
const boyaci='family-households-court-1-5';
const marriage='family-marriage-register-s-51';
const italy='family-consular-italian-naoumthallah-sabag';
const book='family-manuscript-ownership-sabbagh-copy';
const aswad='family-manuscript-ownership-assouad';
const agop='family-oriental-directory-1907-merchants';
const hizam=family('hizam-aleppo');
const khazzam=family('khazzam-husayn-ali');
const tayyib=family('khazzam-talib');
const fatima=family('khazzam-fatima');
const othman=family('khazzam-uthman');
const taj=family('sayyadi-taj');
const simeon=family('sabbagh-simeon');
const elias=family('sabbagh-khalil');
const paul=family('sabbagh-isa-paul');
const anton=family('sabbagh-anton-translator');
const tawfiq=family('sabbagh-fathallah');
const naum=family('sabbagh-naum-farjallah');
const sultana=family('sabbagh-sultana');
const tekfush=family('sabbagh-tekfush');
const abdallah=family('sabbagh-jirjis-abdallah');
const saleh=family('sabbagh-ashram');

const hizamResearch=[
 study('حزام بالحاء في الشاهد الحلبي المؤرّخ',
  'تسمّي نسخة منشورة من محضر الترشيح في ٢١ تشرين الأول ٢٠٢٠م محمد هاني حزام في سطر مطعم الريف. وأُعلن انتخابه في ٢٤ تشرين الأول لمجلس إدارة غرفة سياحة المنطقة الشمالية، وسمّته صفحة الغرفة أمينًا للسر. تختلف التغطيات في تسمية الشعبة، وتبقى رخصة المنشأة مطلوبة لتعيين صفته القانونية فيها.',
  ['hizam-election','hizam-chamber','hizam-minutes']),
 study('من البصرة إلى حلب في خبر آل خزام',
  'تنقل خزانة الإمداد أن حسين برهان الدين بن عبد العلّام خرج من البصرة سنة ١١١٣هـ ووصل إلى ديار الشام في ١١١٤هـ، مع أخويه محمد وعلي، بينما بقي نور الدين وعبد الكريم في العراق. وتذكر نزول حسين في الزاوية الوفائية في ظاهر حلب، ومغادرته المدينة في ثاني جمادى الأولى إلى سرمين ثم معرة النعمان. هذه رواية تاريخية منشورة سنة ١٣٢٦هـ تعيّن اسم الرجل والموضع والتاريخ المنقول. وتكتب الصفحات المفحوصة «خزام» بالخاء، ومنها ترجمة علي وقائمة السامرائي، في حين تُسقط بعض النصوص المستخرجة آليًا نقطة الخاء. تثبيت الرسم ضروري قبل وصل أي اسم معاصر بهذه الأسرة.',
  ['khazzam-arrival','khazzam-ali','khazzam-samarrai']),
 study('علي في حيش وأخته فاطمة وابنها خير الله في حلب',
  'يذكر أبو الهدى علي الخزام ابن حسين برهان الدين ويعيّن زاويته ومدفنه في حيش. والنص المصوّر في ص١٤٨ يقول إن عليًا ولد سنة ١١٢٠هـ، وينقل المعلومة عن مجموعة محمد الوفائي، وتذكر الصفحة زيارته لأخته في حلب. وفي ترجمة خير الله يذكر أن أمه فاطمة بنت حسين برهان الدين بن خزام، وأباه أبو بكر. يعترض راغب الطبّاخ على ثبوت المصاهرة، فيُسجَّل هذا الربط بصيغة رواية أبي الهدى، وتقارن تفاصيله في قسم البحث.',
  ['khazzam-ali','khazzam-fatima','khazzam-siblings']),
 study('طالب البصري بين رحلة معاصرة ورواية الأسرة',
  'يذكر عبد الله السويدي طالبًا البصري الرفاعي بين من ودعوا الموكب قرب حلب. ويعرّفه محقق الرحلة بطالب بن إسحاق ويذكر وفاته في ١١٧٥هـ. أما أبو الهدى فيفرد رواية لطالب أبي بكر بن حسين برهان الدين، شيخ زاوية بحلة الأكراد في حلب، ويؤرخ وفاته في ١١٧٧هـ ودفنه بمقابر الصالحين. ويسمي مريم ابنته، وينقل خبرًا عن ولد اسمه بدر الدين ثم يصرح بالحاجة إلى شاهد يثبت عقبه. اختلاف الأب والوفاة يبقي مطابقة الرجلين سؤالًا بحثيًا.',
  ['khazzam-talib','suwaydi-talib']),
 study('كفر سجنا وطرابلس ومصاهرة الكيلاني',
  'يفصل خبر إخوة علي بين يونس في كفر زيتا وابنه عرفات، وعبد الله في كفر سجنا، ومحمد العجاج الذي يذكر المؤلف زواجه في طرابلس ويعين عثمان وحسين من أولاده. وتحدد ترجمة عثمان زوجته مروة بنت شرف الدين الكيلاني وأسماء بناته نسيبة وليلى وبلقيس ورقية، وولده حمود. ويعدّ الكتاب حمودًا زوج صالحة بنت عرفات؛ ويذكر من هذا الفرع محمدًا والد رجب المدفون في كفر سجنا. هذه تفاصيل من رواية العائلة عن روابط الريف والمدن، وتحتاج المصاهرات إلى المقابلة بعقودها حيث تتاح.',
  ['khazzam-siblings','khazzam-uthman']),
 study('حسن وادي وأبو الهدى وعبد الرزاق في باب الأحمر',
  'يعطي أبو الهدى لأبيه سلسلة قريبة تصل حسن وادي بأبيه علي ثم خزام ثم علي الخزام ثم حسين برهان الدين. ويذكر أن الأسرة انتقلت إلى حلب بعد توليه النقابة. ويؤرخ كامل الغزي بدء عمارة الزاوية في أوغلبك إلى ١٢٩٥هـ، وتمامها إلى ١٣٢٧هـ. كما يسمي عبد الرزاق ابن حسن وادي، ويعيّن ضريح الأب غربي قبلية الزاوية. ويميّز وصف الدار وتراجم النقابة بين خبر الأسرة عن الانتقال وبين مراحل البناء والإدارة في المدينة.',
  ['khazzam-hasan','sayyadi-quarter','sayyadi-doha','sayyadi-medallion'],[azalea]),
 study('مرسوم نقابة حلب سنة ١٩٤٢م',
  'يحمل مرسوم ١٩ آب ١٩٤٢م رقم ٧٧٨ ويعين تاج الدين أبو الهدى الصيادي نقيبًا في حلب. ويعطي صورةً رسمية عن اسم المعيّن ووظيفته. وتستكمل دراسة محمد أبو رمان مسألة القرابة بذكر حسن خالد أبًا له وأبي الهدى جدًّا له. وتبقى صلة حامل الرسم المعاصر «حزام» ببيت خزام الصيادي محتاجة إلى وثيقة تسمّي أفراد الطرفين، مثل تركة أو وقف ذري أو قيد زواج.',
  ['sayyadi-taj','hizam-chamber','sayyadi-quarter']),
];

const sabbaghResearch=[
 study('حسن الصبّاغ البرداري في أقدم شاهد معروف هنا',
  'توثّق الجنيزة القاهرية في مجموعة كامبردج T-S AS 145.1 خطبة مباركة في حلب سنة ١١٩١م. ويقرأ مشروع برينستون اسم الخاطب حسن الصبّاغ البرداري ويذكر صفته الدينية كما وردت في الوثيقة. يقع الشاهد في نص يهودي عربي ويحدد علاقة زواج تتعلق بشخصين معلومين. وتبقى استمرارية اللقب إلى بيوت لاحقة مسألة وثائق، ويستعمل الدليل تاريخ ١١٩١م لأقدم ورود محدد للاسم أو الوصف في هذه المواد.',
  [],[geniza]),
 study('عقد حلبي في ١٥٥٣م وحجة شقراء في ٩٦٢هـ',
  'تفيد شهادة في سجل القدس أن عقد تكفوش بن أهان، الموصوف بالأرمني الصبّاغ، وسلطان بنت بشكين الكرجية تمّ في حلب بإشراف القاضي محمود أفندي بن يعقوب. وتحفظ دراسة سجلّ محكمة حلب الأول شقراء بنت محمد وزوجها علي بن شهاب الدين، الموصوف في النص العثماني بصانع الصباغة، في شعبان ٩٦٢هـ. كلاهما شاهد مسمّى يحفظ القرابة المباشرة أو الزوجية. وتستعمل الكلمة في هذين السياقين وصفًا مهنيًا، لذلك يحتاج انتقالها لقبًا موروثًا لأي بيت إلى شاهد بين جيلين.',
  ['sabbagh-tekfush'],[boyaci]),
 study('سلطانة وقاسم وأحمد الحلبي في ثلاث حجج سنة ١٥٧٣م',
  'تشير الحجة الأولى إلى قاسم بن محمود بن إبراهيم الصبّاغ وكيلًا لأخته سلطانة في تسوية بعد المخالعة من أحمد بن محمود الحلبي. وتذكر الثانية أسمَي قاسم وأحمد في شأن كفالة دين. وفي الحجة الثالثة ورد اسم المطلقة سلطانة بنت محمد بن إبراهيم الصبّاغ، ويظهر الزوج أحمد بن محمود بن عبد الله الحلبي. يحفظ الدليل رسمَي محمد ومحمود في موضعهما، ويحتاج توحيد القراءة إلى أصل السجل. وتفيد الحجة بالنفقة أو الحقوق المالية ومخالعة قائمة، ويظهر لقب الحلبي في تسمية أحمد.',
  ['sabbagh-sultana-khul','sabbagh-sultana-terms','sabbagh-qasim-debt']),
 study('الوقف والتكليف بالنسخ في أوائل القرن الثامن عشر',
  'يفهرس سجل الأوقاف الحلبي إسماعيل بن عبد الله الصبّاغ سنة ١١٣٢هـ وأبا بكر بن أحمد الصبّاغ سنة ١١٦٦هـ. وفي شاهد منفصل من سنة ١٧٣٢م يذكر مخطوط ساعات الصلاة أن سمعان بن نقولا الصبّاغ الحلبي طلب نسخه، وجبرائيل ميخائيل كتبه. وترد صيغة سمعان مع اسم أبيه ونسبته وطائفته في التقييد، بينما يحمل قيدا الوقف سياقهما القانوني الخاص. ويذكر قيد أسبق من القدس اسم خليل بن عرب الصبّاغ ضمن جباية وقف له ريع ونفقات في حلب ومناطق أخرى.',
  ['sabbagh-samaan','sabbagh-khalil-waqf'],['family-waqf-index-432','family-waqf-index-439']),
 study('أنطون صبّاغ، المترجم وتقييدات انتقال كتبه',
  'يُقرأ في صورة فهرس لويس شيخو أن أنطون صبّاغ عرّب عملًا في الفلسفة سنة ١٧٦٦م، ويؤرخ تعريبه للاهوت النظري لتورنلي إلى ١٧٦٨م. ويفهرس بول سباط ترجمة تاريخ الكنيسة لأورسي في ١٧٧٤م، ويورد في المجلد التالي تقييدًا من دير مار ميخائيل بالزوق سنة ١٧٧٧م وذكر أنطون يوسف باسيل في ١٨٥٠م. وتصف مكتبة هيل مسوّدة موقّعة باسم صبّاغ دخلت ملك بطرس ولد يوسف الحمصي من حلب. توثق هذه التقييدات شبكة القراءة والنسخ، وتحتاج صلة المترجم ببقية حاملي الاسم إلى قيد قرابة مستقل.',
  ['sabbagh-antun-cheikho','sabbagh-antun-orsi','sabbagh-antun-draft']),
 study('بولس بن عيسى، وإلياس ابن يوسف، وعبد الله بن جرجس',
  'تذكر خاتمة حلبية مؤرخة في ١٨٣٥م بولس ابن الشماس عيسى صبّاغ ناسخًا. وترد ملكية بالاسم والأب في كتاب آخر بلا تاريخ مستقل، ويذكر مخطوط مؤرخ في ١٨٤٢م بولس الصبّاغ صاحب التكليف. وفي خاتمة ٥ تموز ١٨٥٧م يرد إلياس بصيغة «ابن يوسف أنطون خليل الصبّاغ»، ثم يظهر اسم يوسف إلياس خليل صبّاغ في تملّك من ١٨٥٨م. وتحفظ خاتمة أخرى من ١٨٧١م اسم عبد الله ولد جرجس فرج الله الصبّاغ الحلبي في دير النبي أشعيا. تُقرأ الصيغ كما كتبها المفهرسون، وتبقى الحلقات غير المصرّح بها بين هذه البيوت مفتوحة.',
  ['sabbagh-paul-owner','sabbagh-paul-request','sabbagh-elias','sabbagh-yusuf-khalil','sabbagh-abdallah','sabbagh-antun-mikhail'],[book,aswad]),
 study('نعمة الله وفرج الله وأغوب في مراحل التجارة',
  'يذكر الفهرس الإيطالي نعمة الله بن فرج الله صبّاغ تاجرًا من مواليد حلب يعمل فيها. ويورد نص تاريخي عن أحداث ١٨٥٠م نعمة الله صبّاغ بين المصابين من دون اسم أبيه، فتظل مطابقة الرجلين محتاجة إلى قرينة. ويسجل الدليل الشرقي سنة ١٩٠٧م مؤسسة أغوب صبّاغ وأولاده وينقل أن بدايتها سنة ١٨٥٠م. يثبت الدليل الاسم التجاري وذكر الأولاد إجمالًا، ويفتح تاريخ المنشأة باب البحث عن سجلات الشراكة التي تسمّيهم.',
  ['sabbagh-naum-1850'],[italy,agop]),
 study('هارون ابن إلياهو ومرحبا بنت نسيم جاموس',
  'يسمي سجل زيجات الجالية اليهودية في حلب هارون صبّاغ ابن إلياهو زوجًا لمرحبا بنت نسيم جاموس في ٢٣ كانون الثاني ١٨٦١م. يعطي مدخل السجل رقم القيد ٤٣٧٣٨ واسمَي الأبوين. وفي بطاقة أخرى ترد صيغة هحافر صبّاغ في سجل ١٨٧٤م. يحدد كل قيد صاحبه وقراءته، ويظل وصل هارون بحسن البرداري في الجنيزة أو بمواضع الاسم في طوائف أخرى محتاجًا إلى شواهد متصلة.',
  [],[marriage]),
 study('فتح الله وتوفيق وآل الشوّا ومقارنة صالح أشرم',
  'تعرف الموسوعة العربية توفيقًا باسم توفيق فتح الله الصبّاغ وتؤرخ ولادته بحلب في ١٨٩٢م. وتذكر أن أنطوان الشوّا، زوج أخت توفيق، علّمه مبادئ الكمان، وتسمّي سامي وفاضل ابنين لأنطوان. وتصف مادة صحفية فتح الله عازف قانون وبداية التعليم في البيت والمدرسة. وتوثق ترجمة أدهم الجندي بيتًا آخر في حي الجلوم، هو صالح صبّاغ أشرم بن أحمد، مع نشاطه في زمن هنانو. لقب صبّاغ مشترك بين الشاهدين، فيما تختلف سلسلة الأب والظروف الاجتماعية التي يقدمها كل مصدر.',
  ['sabbagh-tawfik','sabbagh-fathallah','sabbagh-saleh']),
];

export const hizamSabbaghDossiers=[
 {id:'hizam',title:'حزام في حلب وآل خزام الصيّادي في المصادر',record:hizam,
  summary:'أقدم شاهد حلبي معاصر مؤرّخ عُثر عليه لحزام بالحاء صفحة من صحافة نيسان ٢٠٠٣م تسمّي محسن حزام أمين سر لجنة نصرة العراق بحلب. وتذكر وثائق ٢٠٢٠م أن محسن جميل حزام من أبناء حلب ومن مواليد ١٩٤٨م. وتضع مادةٌ منشورة سنة ٢٠٢٠م أيمن حزام بين لاعبي نادي الاتحاد في الثمانينيات. وتسمّي صحافة تموز ٢٠١٠م أيمن حزام في انتخابات إدارة النادي، فيما يرد اسمه الثلاثي أيمن زهير حزام في كشف محامي حلب حتى نهاية ٢٠١٩م، ويظهر محمد هاني حزام في محاضر غرفة السياحة. وترد أخبار آل خزام بالخاء في متكين، وفي رواية مرور حسين برهان الدين بحلب في ١١١٤هـ. ويتابع البحث انتقال حسن وادي بين خان شيخون وحلب، ومشيخة علي خير الله في بانقوسا، وتولية أبي الهدى ونقابة حلب في عهد العثمانيين. تبقى صلات القرابة بين حاملي اسم حزام، وصلتهم بآل خزام، بحاجة إلى وثيقة تصل الأجيال.',
  guide:[
   ['أيمن حزام في نادي الاتحاد','hizam-ayman-zuhayr-aleppo-family','ترشّح لعضوية الإدارة سنة ٢٠١٠م، واسم ثلاثي في كشف المحامين، ورواية عن لعبه في الثمانينيات.'],
   ['أقدم شاهد معاصر للحاء','hizam-mohsen-jamil-aleppo-family','محسن في صحافة ٢٠٠٣م، واسمه الثلاثي في وثائق ٢٠٢٠م.'],
   ['حزام في غرفة السياحة','hizam-muhammad-hani-tourism-family','محمد هاني في محضر الترشيح والانتخابات.'],
   ['خزام بالخاء في التراجم','khazzam-husayn-ali-hizam-sabbagh-family','الطبعات التي تتبع حسين برهان الدين وابنه علي.'],
  ],
  relations:[
   hizamBiographyDossier.relation,
   hizamCourtAndClub.relation,
   hizamCairoDossier.relation,
   hizamLineageReview.relation,
   ['حسين برهان الدين ← علي الخزام ← خزام ← علي ← حسن وادي ← أبو الهدى','هذه الأجيال القريبة كما يسردها أبو الهدى في ترجمة والده. وتستقل الرواية عن سجل عائلة حزام المعاصر.',ref('khazzam-hasan'),ref('khazzam-ali')],
   razzaqRelation,
   ['فاطمة بنت حسين وأبو بكر، خبر مصاهرة مختلف عليه','يسمي أبو الهدى فاطمة أمًّا لخير الله، ويعترض الطبّاخ على ثبوت المصاهرة. وتبقى الأسماء ومناصب المشيخة في بيت خير الله من الشواهد التي يمكن مقابلتها في المصادر.',ref('khazzam-fatima'),'family-hizam-sabbagh-archives-tabbakh-comparison'],
   ['محمد العجاج ← عثمان ومروة الكيلاني ← حمود وأخواته','يسمي المصدر نسيبة وليلى وبلقيس ورقية بجانب أخيهن حمود. ويذكر صالحة بنت عرفات زوجة لحمود.',ref('khazzam-uthman')],
   ...hizamArchiveRelations,
   ...waqfHizamRelations,
   ...telegramHizamRelations,
   ...hizamFollowupRelations,
   ...hizamComparison.relations,
   ...hizamRecords.relations,
  ],
  timeline:[
   hizamComparison.medieval,
   libraryMosulTimeline,
   hizamComparison.musa,
   ['١١١٣–١١١٤هـ','خروج حسين برهان الدين آل خزام من البصرة ومقامه المؤقت في ظاهر حلب، بحسب خبر مطبوع لاحق.',ref('khazzam-arrival')],
   ['١١٢٠هـ ثم ١١٧٧هـ','مولد علي ابن حسين ووفاته بحسب طبعة خزانة الإمداد. وترد وفاة طالب أخيه في حلب في السنة نفسها.',ref('khazzam-ali'),ref('khazzam-talib')],
   hizamArchiveTimeline[0],
   yunusTimeline,
   ['١٢٤٥هـ','مولد حسن وادي بحسب ترجمة ابنه أبي الهدى، مع سرد نسبه القريب.',ref('khazzam-hasan')],
   hizamLineageReview.timeline,
   hizamArchiveTimeline[1],
   rajabTimeline,
   libraryQudsiTimeline,
   hizamRecords.offices,
   ['١٢٩٥–١٣٢٧هـ','بدء إنشاء زاوية أوغلبك واكتمالها، ومشيخة عبد الرزاق في وصف الغزّي.',ref('sayyadi-quarter'),azalea],
   razzaqTimeline,
   hizamRecheck.shughur,
   ...hizamArchiveTimeline.slice(2,-1),
   hizamComparison.nur,
   ...telegramHizamTimeline.slice(0,2),
   hizamArchiveTimeline.at(-1),
   hizamComparison.berat,
   hizamRecords.court,
   ...telegramHizamTimeline.slice(2,-1),
   ['١٩ آب ١٩٤٢م','تعيين تاج الدين أبو الهدى الصيّادي نقيبًا للأشراف في حلب.',ref('sayyadi-taj')],
   telegramHizamTimeline.at(-1),
   waqfTimeline,
   hizamBiographyDossier.playing,
   hizamEarlierTimeline,
   hizamCourtAndClub.timeline,
   hizamRegisterReview.timeline,
   ...hizamAhmadiyya.timeline.slice(0,2),
   hizamPublicDossier.timeline,
   hizamAhmadiyya.timeline[2],
   ['١٤ شباط ٢٠١٩م','محسن حزام في فهرس برنامج المشهد.',hizamComparison.modern[3]],
   hizamBiographyDossier.timeline[0],
   hizamJuneTimeline,
   hizamRecheck.timeline,
   ['٢٤ تشرين الأول ٢٠٢٠م','انتخاب محمد هاني حزام في مجلس إدارة غرفة السياحة، وتفاوت الصحف في تسمية شعبته.',ref('hizam-election'),'family-aleppo-household-albums-hizam-watan',ref('hizam-chamber')],
   hizamPublicTimeline,
   hizamWritingReview.timeline,
   hizamCourtAndClub.tourism,
   hizamRoleTimeline,
   hizamAhmadiyya.timeline[3],
   tourismTimeline,
   hizamTourismTimeline,
   hizamAhmadiyya.timeline[4],
   hizamBiographyDossier.timeline[1],
   ['٢٢ آب ٢٠٢٣م','أيمن حزام في إدارة بعثة أهلي حلب إلى مباراة الطائف.','family-aleppo-correspondence-networks-hizam-roster','family-aleppo-correspondence-networks-afc-match'],
   ['١٨ أيلول ٢٠٢٥م','مداخلة أيمن حزام في مؤتمر كرة القدم.','family-aleppo-correspondence-networks-hizam-congress'],
   hizamBiographyDossier.timeline[2],
  ],evidence:[...hizamHouseholdEvidence.evidence,correspondenceHizamEvidence,...hizamCourtAndClub.evidence,...hizamBiographyDossier.evidence,hizamCairoDossier.evidence,federationDossier.hizamReadings,...hizamPublicDossier.evidence,hizamWritingReview.evidence,...hizamRecheck.evidence,...hizamChamberEvidence,courtHizamReview,...hizamLineageReview.evidence,...hizamRegisterReview.evidence,...hizamAhmadiyya.evidence,...hizamRecords.evidence,...hizamComparison.evidence,...hizamSourcesEvidence,...hizamFollowupEvidence,...hizamWitnessEvidence,...hizamDeepEvidence,...hizamResearch,...hizamArchiveEvidence,...waqfHizamEvidence,...telegramHizamEvidence,...libraryHizamEvidence,...householdHizamEvidence],
  families:[hizam,...hizamBiographyDossier.families,...hizamRecheck.families,...hizamLineageReview.families,...hizamComparison.families,...hizamSourcesFamilies,...hizamDeepFamilies,...hizamWitnessFamilies,khazzam,...hizamFollowupFamilies,fatima,tayyib,othman,sayyadi,taj,...hizamArchiveFamilies,...waqfHizamFamilies,...telegramHizamFamilies,...libraryHizamFamilies]},
 {id:'sabbagh',title:'الصبّاغ في حلب، البيوت والمصاهرات وتقييدات الكتب',record:sabbagh,
  summary:'يظهر اسم حسن الصبّاغ البرداري في شهادة خطبة مباركة المؤرخة في فهرس الجنيزة بسنة ١١٩١م. وتسمّي الشواهد اللاحقة بيوتًا متعددة، منها يوسف بن القس سمعان العطّار وأثناسيوس موسى بن يوحنّا ورينة بنت أنطوان الواقفة على الفقراء. ويعين فهرس الزيجات آباء طرفَي مصاهرة الصبّاغ وسعديا سنة ١٨٥٦م، ثم يسجل اقتران الصبّاغ وجاموس في قيدين سنة ١٨٦١م. ويسمّي جدول توزيع مطبوعات الشوير ميخائيل الصبّاغ بين وكلاء الكتب في حلب في النصف الأول من القرن الثامن عشر. ويؤرّخ تقييد مخطوطة فاتيكانيّة ملكية الشمّاس يوسف بن جرجس صبّاغ في ١٨٥٨م. وتتبع وثائق القاهرة يوسف صبّاغ وزوجته فريدة قسّين وابنته سارينا، وتوثّق شهادةٌ حديثة عمل الصائغ هنري صبّاغ بحلب ومصاهرته لبيت بيدان وانتقاله إلى مونتريال. ويتتبّع الملف أيضًا تعريبات أنطون، ومصاهرة الصبّاغ والشوّا، وكتب توفيق، ويوميات إبراهيم، وبيوت التجارة والصناعة. وتضيف سجلات الوقف اسم تودوري وأبيه يوسف، وتوثّق الصحافة مسيرة ريم صبّاغ في كرة السلة الحلبية والمنتخب. يبيّن كل شاهد ما يسميه من قرابة، وما يبقى قيد البحث.',
  guide:[
   ['أقدم شاهد حلبي','hassan-bardari-geniza-aleppo-family','حسن الصبّاغ البرداري وخطبة مباركة في شهادة من سنة ١١٩١م.'],
   ['المحكمة والمصاهرة','sabbagh-sultana-hizam-sabbagh-family','سلطانة وقاسم وأحمد الحلبي في حجج المخالعة والوكالة.'],
   sabbaghHouseholdEvidence.guide,
   ...sabbaghCourtAndClub.guide,
   ['الكتب وذكر الآباء','sabbagh-yusuf-jirjis-sbath-family','الشمّاس يوسف بن جرجس في قيد تملّك من سنة ١٨٥٨م.'],
   ['النسيج وانتقال المهنة','sabbagh-sharabati-textile-family','محطات من معمل الأب إلى خبر مشاركة ابنين في شركة حلبية.'],
   ['حلب ومونتريال','sabbagh-hanri-jeweller-aleppo-family','شهادة عن الصائغ هنري صبّاغ وزوجته ريما بيدان.'],
   ['يوميات حلب','sabbagh-ibrahim-aleppo-chronicles-family','إبراهيم الصبّاغ وأخبار رعية اللاتين وكتابة يوميات المدينة.'],
  ],
  relations:[
   sabbaghHouseholdEvidence.relation,
   ...sabbaghCourtAndClub.relations,
   ...sabbaghBiographyDossier.relations,
   ...sabbaghCairoDossier.relations,
   ...sabbaghChamberReview.relations,
   courtSabbaghReview.relation,
   ...sabbaghLineageReview.relations,
   ...sabbaghRegisterReview.relations,
   ...sabbaghWitnessRelations,
   ['حسن الصبّاغ البرداري ومباركة','وثيقة حلبية مؤرخة في ١١٩١م، تحدد طرفَي الخطبة وتحتفظ بقراءة الاسم المركب.',geniza],
   bishopRelation,
   rinaRelation,
   ['سلطانة وأخوها قاسم وأحمد الحلبي','الوكالة لأخ صريح في حجة، والمخالعة وتسوية الحقوق في حجج متجاورة تحافظ على رسمَي اسم الأب.',ref('sabbagh-sultana-khul'),ref('sabbagh-sultana-terms')],
   ['نقولا ← سمعان، وعيسى ← بولس','يسمي تقييد التكليف لعام ١٧٣٢م والد سمعان نقولا. وتسمّي خاتمة أخرى في ١٨٣٥م والد الناسخ بولس الشماس عيسى.',ref('sabbagh-samaan'),book],
   ['عبد الله ← نعمة واقف الكتاب','يعيّن تقييد مخطوط شرح الأسرار والد نعمة، ويحفظ نسبة الحلبي في الاسم.', 'family-aleppo-library-witnesses-naama'],
   ['عيسى ← أنطون في نسخة ١٨٢٦م','تذكر خاتمة النسخ أنطون بن عيسى، وتبقى صلته ببولس بن عيسى بحاجة إلى توثيق.', 'family-aleppo-library-witnesses-jarwah',book],
   ['إلياهو ← هارون، ونسيم جاموس ← مرحبا','يذكرهما سجل الزواج في حلب ويورد اسم والد كل زوج.',marriage],
   ...sabbaghDeepRelations,
   ...sabbaghAhmadiyya.relations,
   ...waqfSabbaghRelations,
   ...householdSabbaghRelations,
   zarifRelation,
  ],
  timeline:[
   ['٧ أيار ١١٩١م','خطبة مباركة لحسن الصبّاغ البرداري في حلب.',geniza],
   ahmadTimeline,
   sabbaghLineageReview.timelines.craft,
   ['١٥٥٣–١٥٧٣م','عقد تكفوش وسلطان في حلب، ثم حجج سلطانة وقاسم في معاملاتهم مع أحمد الحلبي.',ref('sabbagh-tekfush'),ref('sabbagh-sultana-khul')],
   librarySabbaghTimeline[0],
   sabbaghSixteenthTimeline,
   ['محرّم ٩٩٣هـ','الحاج محمد ابن الحاج محلي الصبّاغ في إقرار بثمن أربع بقرات من معاملة مع رجل من كلّس.',sijilSixSabbagh.refs[0]],
   ['٢٤ محرّم ٩٩٤هـ','يوسف بن إلياس الكردي الصبّاغ يشتري دارًا في حارة الأكراد خارج باب النصر.',sijilSixSabbagh.refs[1]],
   sabbaghCourtAndClub.ghad,
   ...waqfSabbaghTimeline.slice(0,2),
   sabbaghSynodTimeline[0],
   librarySabbaghTimeline[1],
   sabbaghSynodTimeline[1],
   sabbaghRecheck.timeline,
   sabbaghAhmadiyya.timeline[0],
   ['١٧٣٢م','طلب سمعان بن نقولا نسخة ساعات الصلاة بحلب.',ref('sabbagh-samaan')],
   courtSabbaghReview.timeline,
   musaTimeline,
   ['١٣ نيسان ١٧٤٧م','الحاج ديمتري يوقّع في إزمير ويصرّح بأخوّته لخليل الصبّاغ.','family-aleppo-correspondence-networks-sabbagh-dimitri'],
   sabbaghBiographyDossier.letters,
   ['١٧٥٨م','خليل الصبّاغ المقدسي الشامي الأصل يعزّي موسى الطرابلسي في خاله إلياس فخر.','family-aleppo-correspondence-networks-sabbagh-khalil'],
   sabbaghSynodTimeline[2],
   waqfSabbaghTimeline[2],
   ['١٧٦٦–١٧٧٧م','تعريب أنطون صبّاغ كتبًا فلسفية ولاهوتية وتاريخية، وتقييدات استمرار النسخ.',ref('sabbagh-antun-cheikho'),ref('sabbagh-antun-orsi')],
   ...sabbaghAhmadiyya.timeline.slice(1),
   sabbaghArchiveTimeline[0],
   karkurTimeline,
   sabbaghComparison.books,
   epitaphSabbaghTimeline[0],
   librarySabbaghTimeline[2],
   epitaphSabbaghTimeline[1],
   sabbaghCourtAndClub.book,
   waqfSabbaghTimeline[3],
   ['١٨٣٥–١٨٧١م','خواتيم بولس بن عيسى وإلياس ابن يوسف وعبد الله بن جرجس، وقيد هارون صبّاغ ومرحبا جاموس.',book,ref('sabbagh-elias'),ref('sabbagh-abdallah'),marriage],
   ['١٨٥٠م في دليل ١٩٠٧م','تأسيس منشأة أغوب صبّاغ وأولاده كما أورده الدليل الشرقي.',agop],
   sabbaghCourtAndClub.tuduri,
   rinaTimeline,
   sabbaghRegisterReview.timelines.marriages,
   sabbaghCodexDossier.timeline,
   sabbaghLineageReview.timelines.mishan,
   abdallahTimeline,
   sabbaghLineageReview.timelines.sayegh,
   waqfSabbaghTimeline[4],
   sabbaghRecords.dyeing,
   sabbaghCairoDossier.timeline[0],
   ['١٨٩٢م وما بعده','مولد توفيق بن فتح الله في حلب، ومصاهرة آل الشوّا وتعليم الموسيقى.',ref('sabbagh-tawfik'),ref('sabbagh-fathallah')],
   telegramSabbaghTimeline[0],
   sabbaghArchiveTimeline[1],
   telegramSabbaghTimeline[1],
   sabbaghRegisterReview.timelines.bali,
   federationDossier.timeline,
   sabbaghChamberReview.timeline[0],
   ['١٩٣٢م','ماكسيم فرّاي وعنوان التلل تحت اسم Mme L. Sabbagh في الفهرس الطبي.','family-aleppo-medical-bulletins-ferraye'],
   sabbaghCairoDossier.timeline[1],
   sabbaghHouseholdEvidence.timeline[0],
   ...householdSabbaghTimeline.slice(0,2),
   librarySabbaghTimeline[3],
   waqfSabbaghTimeline[5],
   sabbaghRecords.trades,
   sabbaghCairoDossier.timeline[2],
   sabbaghChamberReview.timeline[1],
   sabbaghHouseholdEvidence.timeline[1],
   householdSabbaghTimeline[2],
   epitaphSabbaghTimeline[2],
   zarifTimeline,
   sabbaghRegisterReview.timelines.shaher,
   sabbaghComparison.publications,
   sabbaghComparison.factory,
   ...sabbaghCourtAndClub.sport,
   sabbaghJallumReview.timeline,
   ...sabbaghChamberReview.timeline.slice(2),
   sabbaghCodexTimeline,
   ...sabbaghBiographyDossier.timeline,
  ],evidence:[...sabbaghHouseholdEvidence.evidence,correspondenceSabbaghEvidence,...sabbaghCourtAndClub.evidence,...sabbaghBiographyDossier.evidence,...sabbaghCairoDossier.evidence,federationDossier.finance,evamirSabbaghComparison,sultanicPrintComparison,sijilSixSabbagh,{heading:'عبارة «محمد ابن الصبّاغ» في دفتر كمال الدين الحائك',text:'يعرض الحائك في الورقة ١٦ظ أمثلة على كتابة «ابن» وحذف ألفها. وترد في هذا الموضع عبارة «محمد ابن الصبّاغ» من دون خبر عن الشخص أو تعريف بأبيه أو مسكنه. يُستفاد منها في مراجعة نتيجة البحث عن اللقب، ويبقى أقدم ذكر للأسرة معتمدًا على الشواهد التي تسمّي أصحابها في سياق تاريخي.',refs:['family-aleppo-haik-notebook-sabbagh']},...sabbaghCodexDossier.evidence,...sabbaghJallumReview.evidence,...sabbaghRecheck.evidence,sabbaghRegistryComparison,...sabbaghChamberReview.evidence,...courtSabbaghReview.evidence,...sabbaghLineageReview.evidence,...sabbaghRegisterReview.evidence,...sabbaghAhmadiyya.evidence,...sabbaghRecords.evidence,...sabbaghComparison.evidence,...sabbaghSourcesEvidence,...sabbaghFollowupEvidence,...sabbaghWitnessEvidence,...sabbaghDeepEvidence,...sabbaghResearch,...sabbaghArchiveEvidence,...waqfSabbaghEvidence,...telegramSabbaghEvidence,...librarySabbaghEvidence,scribalSabbaghEvidence,...householdSabbaghEvidence,medicalSabbaghEvidence,epitaphSabbaghEvidence,epitaphLevonEvidence],
  families:[sabbagh,...sabbaghHouseholdEvidence.families,...correspondenceSabbaghFamilies,...sabbaghCourtAndClub.families,...sabbaghBiographyDossier.families,...sabbaghCairoDossier.families,federationDossier.mahmoud,...sijilSixSabbagh.families,...sabbaghCodexDossier.families,...sabbaghRecheck.families,...sabbaghJallumReview.families,...sabbaghChamberReview.families,...courtSabbaghReview.families,...sabbaghLineageReview.families,...sabbaghRegisterReview.families,...sabbaghAhmadiyya.families,...sabbaghRecords.families,...sabbaghComparison.families,...sabbaghSourcesFamilies,...sabbaghWitnessFamilies,'hassan-bardari-geniza-aleppo-family',tekfush,sultana,simeon,anton,paul,elias,naum,abdallah,
   'sabbagh-marriage-aleppo-family','hehaver-sabbagh-marriage-followup-family','sabbagh-agop-oriental-directory-1907-family',tawfiq,saleh,...sabbaghFollowupFamilies,...sabbaghDeepFamilies,...sabbaghArchiveFamilies,...waqfSabbaghFamilies,...telegramSabbaghFamilies,...librarySabbaghFamilies,...householdSabbaghFamilies,'sabbagh-maxime-ferraye-midwife-family',...epitaphSabbaghFamilies]},
];

const card=(id,name,era,aliases,desc,witnesses,history,links,limits,occupation=[])=>({
 id,name,era,aliases,desc,witnesses,history,relatedFamilies:links,limits,occupation,
});
const historical='تؤخذ بيانات القرابة من المواضع المبينة في الكتب المصورة. تظل الأنساب الممتدة إلى أجيال سابقة بحاجة إلى وثائق متصلة.';
const shared='يُثبت الشاهد صلة الأشخاص المسمّين فيه. تحتاج رابطة كل بيت بالبيوت الأخرى التي تحمل صبّاغ إلى وثيقة تسمي القرابة.';

const profiles=[
 card(hizam,'حزام، الشاهد الحلبي في غرفة السياحة',3,['آل حزام','محمد هاني حزام','حزام الحلبي','Hizam','Hezam'],
  'يظهر اسم حزام بالحاء في محضر ترشيح محمد هاني حزام سنة ٢٠٢٠م، وفي أخبار انتخابه ودليل غرفة سياحة المنطقة الشمالية.',
  [doc('hizam-minutes','٢١ تشرين الأول ٢٠٢٠م، بحسب محضر الترشيح المنقول','تذكر نسخة المحضر اسم محمد هاني حزام في شعبة منشآت الإطعام.'),
   doc('hizam-election','٢٤ تشرين الأول ٢٠٢٠م','تسمي تغطية الانتخابات محمد هاني حزام ممثلًا لشعبة المطاعم.'),
   doc('hizam-chamber','صفحة مجلس إدارة الغرفة','تورد الصفحة اسمه بصفة أمين السر.')],
  [hizamResearch[0],hizamResearch[1]],[khazzam,sayyadi],
  'تخص الوثائق المتاحة الحضور المهني. الصلة بآل خزام الصيّادي تبقى بحاجة إلى قيد يسمّي الأجيال.', ['السياحة','المطاعم']),
 card(khazzam,'آل خزام الصيّادي، حسين برهان الدين وعلي',2,['حسين برهان الدين آل خزام','علي الخزام','علي بن حسين برهان الدين','خزام الصيادي','Khazzam'],
  'يؤرخ مصدر عائلي مطبوع مرور حسين برهان الدين بحلب إلى ١١١٤هـ، ويذكر إقامة ابنه علي في حيش وقرابة فاطمة وخير الله.',
  [doc('khazzam-arrival','١١١٤هـ، مرور بحلب بحسب خزانة الإمداد','تروي ص١٣٤ نزول حسين في الزاوية الوفائية وظاهر حلب ثم طريقه إلى سرمين والمعرة.'),
   doc('khazzam-ali','١١٢٠هـ، مولد علي بحسب الصفحة المصوّرة','ينقل المؤلف تاريخ مولد علي عن مجموعة محمد الوفائي ويورد خبر حيش وزيارته لأخته في حلب.')],
  [hizamResearch[1],hizamResearch[2],hizamResearch[5]],[hizam,sayyadi,tayyib,fatima,othman],historical),
 card(fatima,'آل خزام، فاطمة وأبو بكر وخير الله الصيّادي',2,['فاطمة بنت حسين برهان الدين الخزام','خير الله الكبير الصيادي','أبو بكر الصيادي زوج فاطمة','علي ابن خير الله'],
  'يسمّي مصدر العائلة فاطمة بنت حسين برهان الدين أمًّا لخير الله، ويذكر إقامة ابنها وشيخوخته في حلب.',
  [doc('khazzam-fatima','القرن الثاني عشر الهجري، خبر عائلي دون سنة محددة','تذكر ترجمة خير الله أمه فاطمة بنت حسين برهان الدين وأباه أبا بكر، وتربطه بحلب.')],
  [hizamResearch[2],study('خير الله وابنه علي في سياق التعليم الرفاعي',
   'يعرض كتاب السامرائي خير الله، ثم يصف علي بن خير الله بشيخ المشايخ في حلب في بند آخر. ويروي مصدر أبي الهدى أن علاقة أسرته بخير الله تمر من فاطمة، وأن شقيقها عليًا زارها في المدينة.',
   ['khazzam-fatima','khazzam-samarrai','khazzam-ali'])],[khazzam,sayyadi],historical),
 card(tayyib,'آل خزام، طالب أبو بكر ومريم في حلب',2,['طالب أبو بكر البصري الصيادي','طالب بن حسين برهان الدين','مريم بنت طالب','بدر الدين بن طالب'],
  'يروي أبو الهدى إقامة طالب أبي بكر في حلة الأكراد بحلب ويذكر ابنته مريم ودفنه بمقابر الصالحين.',
  [doc('khazzam-talib','١١٧٧هـ، وفاة طالب بحسب خزانة الإمداد','يعيّن المؤلف وفاة طالب وموضع قبره في مقابر الصالحين قرب مشهد أبي الحسين النوري.')],
  [hizamResearch[3]],[khazzam,fatima],historical),
 card(othman,'آل خزام، عثمان بن العجاج ومروة الكيلاني',2,['عثمان بن محمد العجاج','محمد العجاج آل خزام','مروة بنت شرف الدين الكيلاني','حمود بن عثمان','صالحة بنت عرفات'],
  'ترسم ترجمة عثمان في مصدر العائلة مصاهرته لمروة الكيلاني، وتسمّي حمودًا وأربع بنات.',
  [doc('khazzam-uthman','١١٨٩هـ، وفاة عثمان بحسب الترجمة','يسمي أبو الهدى عثمان ابن محمد العجاج ويذكر وفاته في كفر سجنا ومروة زوجته وأسماء أولاده.')],
  [hizamResearch[4]],[khazzam],historical),
 card(taj,'الصيّادي، تاج الدين أبو الهدى في نقابة حلب',3,['تاج الدين أبو الهدى الصيادي','تاج الدين أبو الهدي الصيادي'],
  'يعين مرسوم سنة ١٩٤٢م تاج الدين أبو الهدى الصيّادي نقيبًا للأشراف في حلب.',
  [doc('sayyadi-taj','١٩ آب ١٩٤٢م، المرسوم رقم ٧٧٨','تعيّن المادة الأولى تاج الدين في نقابة حلب من المرتبة السادسة.')],
  [hizamResearch[6]],[sayyadi,khazzam],'يحدد المرسوم الاسم والوظيفة. يبقى تعيين درجته من قرابة بيت حسن وادي رهن شاهد مستقل.', ['النقابة']),
 card(tekfush,'الصبّاغ، تكفوش بن أهان وسلطان بنت بشكين',2,['تكفوش بن أهان الصباغ','تكفوش بن اهان','سلطان ابنة بشكين','سلطان بنت بشكين الكرجية'],
  'شهادة في سجل القدس لسنة ١٥٥٣م تعيّن حلب مكانًا لزواج تكفوش الصبّاغ وسلطان بنت بشكين.',
  [doc('sabbagh-tekfush','١١ تمّوز ١٥٥٣م، فهرسة شهادة على عقد بحلب','تذكر الشهادة القاضي محمود أفندي بن يعقوب وتسمّي الزوجين.')],
  [sabbaghResearch[1]],[sabbagh,sultana],shared,['الصباغة']),
 card(sultana,'الصبّاغ، سلطانة وقاسم ومصاهرة أحمد الحلبي',2,['سلطانة الصباغ','قاسم بن محمود بن إبراهيم الصباغ','سلطانة بنت محمد بن إبراهيم الصباغ','أحمد بن محمود بن عبد الله الحلبي'],
  'تسمّي ثلاث حجج في ١٥٧٣م سلطانة وأخاها قاسم وأحمد الحلبي، وتوضح المخالعة وحقوقها المالية.',
  [doc('sabbagh-sultana-khul','٢٩ تمّوز ١٥٧٣م، حجّة تصادق بعد المخالعة','تسمي الحجة قاسمًا أخًا ووكيلًا لسلطانة وتذكر الزوج أحمد الحلبي.'),
   doc('sabbagh-sultana-terms','١١ أيلول ١٥٧٣م، تسوية تالية','يقرأ الملخص نسب سلطانة بنت محمد بن إبراهيم الصبّاغ.')],
  [sabbaghResearch[2]],[sabbagh,tekfush],shared),
 card(simeon,'الصبّاغ، سمعان بن نقولا وكتاب ساعات الصلاة',2,['سمعان بن نقولا الصباغ الحلبي','سمعان ابن نقولا صباغ','نقولا الصباغ'],
  'يصرّح تقييد من ١٧٣٢م بأن سمعان بن نقولا الصبّاغ الحلبي طلب نسخة كتبها جبرائيل ميخائيل.',
  [doc('sabbagh-samaan','١٧٣٢م، تكليف بالنسخ في حلب','تسمي الورقة ٢٦٣أ سمعان وأباه نقولا وتحدد حلب لنسخ الكتاب.')],
  [sabbaghResearch[3]],[sabbagh,anton],shared),
 card(anton,'الصبّاغ، الخوري أنطون المعرّب',2,['أنطون الصباغ الحلبي','أنطون صباغ المخلصي','Antoine Sabbagh d’Alep'],
  'يفهرس لويس شيخو تعريبًا لأنطون صبّاغ سنة ١٧٦٦م، وتسجل فهارس أخرى أعماله وتقييدات نسخها.',
  [doc('sabbagh-antun-cheikho','١٧٦٦م، تعريب الرسومات الفلسفية بحسب الفهرس','ينسب شيخو التعريب لأنطون صبّاغ، ويعين مواضع نسخ حلبية ولندنية.'),
   doc('sabbagh-antun-orsi','١٧٧٤م، ترجمة أورسي بحسب سباط','يسمي بول سباط أنطون صبّاغ الحلبي مترجمًا عن الإيطالية.')],
  [sabbaghResearch[4]],[sabbagh,simeon,paul],shared,['الترجمة','العمل الكنسي']),
 card(paul,'الصبّاغ، الشماس عيسى وابنه الخوري بولس',2,['بولس بن عيسى صباغ','بولص صباغ ابن الشماس عيسى','عيسى صباغ','بولس الصبّاغ السرياني الكاثوليكي'],
  'يعيّن تقييد حلب سنة ١٨٣٥م بولس ناسخًا وابنًا للشماس عيسى صبّاغ.',
  [witness(book,'١٨٣٥م، خاتمة نسخة حلبية','يفهرس نص الخاتمة بولس صبّاغ الكاثوليكي ابن الشماس عيسى صبّاغ ناسخًا في حلب.'),
   doc('sabbagh-paul-owner','قيد تملّك غير مؤرّخ','يذكر الفهرس ملكية بولس ابن عيسى صبّاغ وتقييدًا لمالك آخر مؤرخًا في ١٨٣٤م.'),
   doc('sabbagh-paul-request','٩ آذار ١٨٤٢م، مخطوط أعدّ لبولس الصبّاغ','يفهرس المخطوط باسم الخوري بولس الصبّاغ صاحب التكليف.')],
  [sabbaghResearch[5]],[sabbagh,anton,elias],shared,['النسخ','العمل الكنسي']),
 card(elias,'الصبّاغ، إلياس ابن يوسف أنطون خليل',2,['إلياس بن يوسف أنطون خليل الصباغ','الياس ابن يوسف انطون خليل الصباغ','يوسف إلياس خليل صباغ'],
  'تكتب خاتمة ١٨٥٧م اسم إلياس الصباغ في صيغة طويلة، ويسجل مخطوط آخر يوسف إلياس خليل صبّاغ في ١٨٥٨م.',
  [doc('sabbagh-elias','٥ تمّوز ١٨٥٧م، خاتمة نسخة في حلب','تحتفظ خاتمة إرشاد الأحداث بصيغة إلياس ابن يوسف أنطون خليل الصبّاغ.'),
   doc('sabbagh-yusuf-khalil','١٨٥٨م، ملكية يوسف إلياس خليل صبّاغ','يذكر الفهرس قيد ملكية يوسف في آخر المجلد.')],
  [study('اختلاف ترتيب الأسماء في خاتمة وتملّك',
   'يذكر تقييد النسخ إلياس ابن يوسف ويحفظ الاسمين أنطون وخليل في الصيغة ذاتها. وفي ١٨٥٨م جاء يوسف أولًا ثم إلياس وخليل في اسم مالك لمخطوط. تقارب الرسوم يصلح للمقابلة، ويحتاج إثبات الترتيب النسبي لكل اسم إلى خاتمة توضّح ألفاظ الأبوة أو إلى سجل أسري مستقل.',
   ['sabbagh-elias','sabbagh-yusuf-khalil','sabbagh-antun-mikhail'])],
  [sabbagh,paul,abdallah],shared,['النسخ']),
 card(naum,'الصبّاغ، بيت نعمة الله بن فرج الله',2,['نعمة الله صباغ','نعمة الله بن فرج الله الصباغ','Naoumthallah Sabag','Fargialla Sabag'],
  'يذكر سجل أحداث ١٨٥٠م نعمة الله صبّاغ، ويعيّن فهرس القنصليات تاجرًا حلبيًا بالاسم نفسه ابنًا لفرج الله.',
  [doc('sabbagh-naum-1850','١٨٥٠م، ورود الاسم في كشف المصابين','يحفظ الكشف اسم نعمة الله صبّاغ من دون اسم الأب.'),
   witness(italy,'القرن التاسع عشر، فهرس تجاري قنصلي','يعرّف الفهرس نعمة الله ابن فرج الله الصبّاغ تاجرًا من حلب يعمل فيها.')],
  [sabbaghResearch[6]],[sabbagh,abdallah,'sabbagh-agop-oriental-directory-1907-family'],
  'لا يذكر كشف ١٨٥٠م اسم الأب. لذلك تبقى مطابقة المذكور فيه بنعمة الله بن فرج الله غير محسومة.', ['التجارة']),
 card(abdallah,'الصبّاغ، عبد الله ولد جرجس فرج الله',2,['عبد الله ولد جرجس فرج الله الصباغ الحلبي','جرجس فرج الله الصباغ','عبد الله الصباغ الشويري'],
  'خاتمة سنة ١٨٧١م تذكر الخوري عبد الله ورسم أسماء أسرته ونسبته إلى حلب.',
  [doc('sabbagh-abdallah','٣١ آذار ١٨٧١م، مخطوط في دير النبي أشعيا','يذكر الناسخ عبد الله ولد جرجس فرج الله الصبّاغ الحلبي في خاتمة المواعظ.')],
  [study('موضع النسخ يختلف عن موضع النسبة',
   'عمل عبد الله على النسخة في دير النبي أشعيا للرهبنة الشويرية في جورة البلّوط، وعرّف نفسه بالحلبي. ويحفظ الفهرس رسم جرجس فرج الله في سلسلة اسم الأب. ويظهر فرج الله في بطاقة التاجر نعمة الله أيضًا، لكن الربط بين الرجلين يحتاج إلى قيد يذكر أخوّة أو أبوةً صريحة.',
   ['sabbagh-abdallah'],[italy])],
  [sabbagh,naum,elias],shared,['النسخ','العمل الكنسي']),
 card(tawfiq,'الصبّاغ والشوّا، بيت فتح الله وتوفيق',2,['فتح الله الصباغ','توفيق فتح الله الصباغ','أنطوان الشوا','سامي الشوا','فاضل الشوا','Tawfik al-Sabagh'],
  'ولد توفيق بن فتح الله في حلب سنة ١٨٩٢م، وتعلم على صهره أنطوان الشوّا بعد بداياته في بيت أسرته.',
  [doc('sabbagh-tawfik','١٨٩٢م، مولد توفيق بحلب بحسب الموسوعة العربية','تربط الترجمة توفيق بأبيه فتح الله وبأنطوان الشوّا زوج أخته.'),
   doc('sabbagh-fathallah','أواخر القرن التاسع عشر، خبر بيت فتح الله','تصف الترجمة الصحفية فتح الله عازف قانون وتذكر اشتراك الأسرة والصهر في تعليم توفيق.')],
  [sabbaghResearch[8]],[sabbagh],
  'تثبت التراجم المصاهرة والجيلين المسمّيين. تحتاج تسمية أخت توفيق وتعيين ذريتها كاملة إلى شاهد عائلي.', ['الموسيقى','التعليم']),
 card(saleh,'الصبّاغ أشرم، أحمد وصالح في حي الجلوم',3,['صالح صباغ أشرم','أحمد الصباغ والد صالح','صالح بن أحمد الصباغ الأشرم'],
  'ينسب أدهم الجندي صالحًا إلى أبيه أحمد الصبّاغ وإلى حي الجلوم في حلب، ويذكر نشاطه في عهد ثورة هنانو.',
  [doc('sabbagh-saleh','أوائل عشرينيات القرن العشرين، زمن النشاط المذكور في الترجمة','يؤرخ سياق الترجمة نشاط صالح، ويظل تاريخ مولده غير معيّن فيها.')],
  [study('الأب والحي في ترجمة صالح',
   'يذكر أدهم الجندي الاسم المركب صبّاغ أشرم ويحدد الجلوم مكان الولادة. ويروي صلته بحركة هنانو وبنجيب عويد ومسار عمله بين حلب وبيروت. ويظل أحمد هو الأب المسمّى في هذا المصدر من غير إسناد إلى أحد بيوت الصباغ الأخرى.',
   ['sabbagh-saleh'])],[sabbagh],shared),
];

export function applyHizamSabbaghFamilies(records,eras){
 for(const profile of profiles)addDocumentedFamily(records,eras,profile,edition);
 reviseFamily(records,sayyadi,{
  aliases:['حسن وادي بن علي بن خزام','أبو الهدى بن حسن وادي الخزام','عبد الرزاق بن حسن وادي الصيادي'],
  witnesses:[doc('sayyadi-quarter','١٢٩٥–١٣٢٧هـ، عمارة زاوية أوغلبك','يؤرخ الغزّي العمارة ويذكر ضريح حسن وادي وابنه عبد الرزاق.')],
  history:hizamResearch.slice(4),relatedFamilies:[khazzam,fatima,tayyib,othman,taj],
 },edition);
 reviseFamily(records,sabbagh,{
  aliases:['آل الصباغ','صباغ حلب','Sabbagh','Sabag'],
  history:sabbaghResearch,relatedFamilies:[simeon,elias,anton,paul,naum,tekfush,sultana,abdallah,tawfiq,saleh,'sabbagh-marriage-aleppo-family'],
  limits:'تجمع البطاقة مواضع اللقب في حلب من بيوت متعدّدة. أقدم شاهد هنا يخص سلسلة الوقف التي بدأت سنة ١١٣٢هـ. يسبقها ورود الوصف عند حسن البرداري في ١١٩١م وفي سجلات القرن السادس عشر، بحسب ملف المقارنة.',
 },edition);
 reviseFamily(records,'sabbagh-marriage-aleppo-family',{
  aliases:['هارون صباغ ابن إلياهو','مرحبا بنت نسيم جاموس','Aaron Sabbagh'],
  history:[sabbaghResearch[7]],relatedFamilies:[sabbagh,'hassan-bardari-geniza-aleppo-family','hehaver-sabbagh-marriage-followup-family'],
 },edition);
 reviseFamily(records,'hassan-bardari-geniza-aleppo-family',{
  history:[sabbaghResearch[0]],relatedFamilies:[sabbagh,'sabbagh-marriage-aleppo-family',tekfush],
 },edition);
 reviseFamily(records,'shaqra-boyaci-court-households-family',{
  history:[sabbaghResearch[1]],relatedFamilies:[sabbagh,tekfush,sultana],
 },edition);
 reviseFamily(records,'sabbagh-agop-oriental-directory-1907-family',{
  history:[sabbaghResearch[6]],relatedFamilies:[sabbagh,naum],
 },edition);
}
