reg('sec',{id:'l08',t:'المحاضرة 8: أمن الشبكات والأمن المادي',en:'Lecture 8: Network & Physical Security',
src:'المصدر: Lecture 08 (34 سلايد). السلايد 20 (رسم VPN) و32 (جدول أنواع النسخ الاحتياطي) صور، شرحتهم من الصور.',
body:`
<div class="box key"><b>خريطة المحاضرة</b>الجزء الأول: أمن الشبكات (التصميم، الجدران النارية، DMZ، IDS، الوايرلس، VPN). الجزء الثاني: الأمن المادي (BCP و DRP، الضوابط المادية، الإخلاء، حماية البيانات والنسخ الاحتياطي، حماية المعدات).</div>

<h2>الجزء الأول: أمن الشبكات</h2>
<h2>1. حماية الشبكات <span class="sl">سلايد 4 و5</span></h2>
<p>الشبكات تواجه تهديدات مستمرة: مهاجمين، أخطاء إعدادات، وانقطاعات مفاجئة، وهذا يسبب توقف وخسائر مالية. الهدف: نبني <b>المرونة resilience</b> داخل تصميم الشبكة نفسه. ونحمي الشبكة بـ:</p>
<ul><li><b>تصميم الشبكة</b> network design،</li><li><b>الجدران النارية</b> firewalls،</li><li><b>أنظمة كشف الاختراق</b> IDS،</li><li>وتصميم <b>يقلل نقاط الفشل الوحيدة</b> single points of failure.</li></ul>

<h2>2. تصميم الشبكة <span class="sl">سلايد 6 إلى 8</span></h2>
<h3>أ) التقسيم Segmentation / Subnetting <span class="sl">سلايد 6</span></h3>
<p>نقسم الشبكة الكبيرة لشبكات فرعية منطقية <b>معزولة</b> (subnets). الفوايد:</p><ul><li><b>تقليل الأثر</b>: يمنع الحركة الجانبية lateral movement، فالاختراق في subnet يبقى محصور فيها.</li><li><b>إدارة المرور</b>: نقيّد أو نمنع تمامًا تدفق البيانات غير المصرح بين المناطق.</li></ul>
<div class="box ex"><b>مثال من عندي</b>شبكة الجامعة: جزء للطلاب، جزء للموظفين، جزء لسيرفرات الدرجات. طالب مخترق في شبكة الطلاب ما يقدر يوصل لسيرفر الدرجات مباشرة.</div>
<h3>ب) نقاط الاختناق Choke points <span class="sl">سلايد 7</span></h3>
<p>نمرر كل حركة الشبكة من <b>مسارات تفتيش ضيقة ومحددة</b>، مثل بوابة التفتيش. تتنفذ عبر الراوترات والجدران النارية والبروكسي اللي تنقل المرور بين المناطق. الفايدة: فريق الأمن يقدر يفلتر ويراجع ويمنع أي شي غريب بكفاءة.</p>
<h3>ج) التكرار Redundancy <span class="sl">سلايد 8</span></h3>
<p>إضافة بنية شبكة <b>مكررة أو احتياطية</b> (أجهزة، خطوط اتصال، مسارات بيانات) عشان نضمن <b>التوفر المستمر</b>، يعني ما يكون عندنا نقطة فشل وحيدة.</p><ul><li>أجهزة احتياطية: جدران نارية أو راوترات أو سويتشات إضافية.</li><li>مزود إنترنت بديل (ISP) لو صار هجوم DDoS على الخط الأساسي.</li><li>إعادة توجيه المرور rerouting لو جزء تعطل.</li></ul>

<h2>3. الجدران النارية Firewalls <span class="sl">سلايد 9 إلى 13</span></h2>
<p>الجدار الناري ينظم البيانات الداخلة والطالعة من الشبكة الداخلية، ويكون عند <b>الحدود اللي يتغير فيها مستوى الثقة</b> (مثل بين الإنترنت والـ LAN)، ويطبق سياسات التحكم بالوصول. <span class="sl">سلايد 9</span></p>
<h3>أنواعها <span class="sl">سلايد 10 إلى 13</span></h3>
<table class="stack"><thead><tr><th>النوع</th><th>شنو يسوي</th></tr></thead><tbody>
<tr><td><b>Personal firewall</b></td><td>برنامج خفيف على جهاز واحد (host-based)، مثل Windows Firewall و BitDefender</td></tr>
<tr><td><b>Packet filtering</b></td><td>يفحص <b>هيدر</b> كل حزمة لحالها في <b>Layer 3</b> (IPs، البورتات، البروتوكولات). عيبه: يمنع الحزم غير المسموحة بس <b>بدون سياق</b> context</td></tr>
<tr><td><b>Stateful</b></td><td>يراقب حالة الاتصالات النشطة (مثل مصافحة TCP) بـ <b>جدول حالة</b> state table. لو الحزمة الداخلة جزء من محادثة موثوقة <b>بدأت من داخل الشبكة</b>، تنسمح تلقائيًا</td></tr>
<tr><td><b>Stateless</b></td><td>🔸 السلايد يذكر الاسم بس: يحكم على كل حزمة لحالها بدون ما يتذكر الاتصالات</td></tr>
<tr><td><b>Deep packet inspection (DPI)</b></td><td>يعيد تجميع ويفحص <b>المحتوى</b> payload (جسم الحزمة) قبل ما يوصل للتطبيق، ويدور على توقيعات، Malware، Spam، أو مخالفات لسياسة الشركة</td></tr>
<tr><td><b>Proxy server / Application gateway</b></td><td>يشتغل في <b>Layer 7</b> (طبقة التطبيقات). يتحقق من شرعية طلب العميل قبل ما ينفذه نيابة عنه، ونقطة اختناق آمنة تفلتر Malware وتمنع المواقع غير المرغوبة</td></tr></tbody></table>
<div class="box ex"><b>تشبيه من عندي</b>Packet filtering = حارس يشوف العنوان على الظرف بس. Stateful = حارس يتذكر مين طلب الطرد أصلًا. DPI = حارس يفتح الظرف ويشوف شنو داخله. Proxy = موظف استقبال يستلم عنك ويسلمك.</div>

<h2>4. المنطقة منزوعة السلاح DMZ <span class="sl">سلايد 14</span></h2>
<p>مزيج من تصميم الشبكة وجهاز حماية مثل الجدار الناري. طبقة <b>بين</b> الإنترنت والشبكة الداخلية، نحط فيها السيرفرات اللي لازم تكون مكشوفة للعالم: سيرفر الإيميل، البروكسي، تطبيقات SaaS، وسيرفر الويب. نحط طبقة حماية بين الجهاز والإنترنت، وطبقة بينه وبين باقي الشبكة. لو انخترق واحد منها، المهاجم بعده ما وصل للشبكة الداخلية.</p>
<div class="box ex"><b>تشبيه من عندي</b>مثل مجلس الضيوف في البيت: الضيف يدخله، بس ما يدخل غرف البيت.</div>

<h2>5. أنظمة كشف الاختراق IDS <span class="sl">سلايد 15 و16</span></h2>
<table class="stack"><thead><tr><th></th><th>HIDS</th><th>NIDS</th></tr></thead><tbody>
<tr><td>وين</td><td>يراقب المعايير الداخلية لـ <b>نظام تشغيل واحد</b></td><td>يحلل المرور <b>لحظيًا</b> عبر subnets كاملة</td></tr></tbody></table>
<p><b>طرق الكشف:</b></p>
<ul><li><b>Signature-based</b>: يقارن المرور بقاعدة بيانات مؤشرات تهديد معروفة (مثل الأنتي فايروس). 🔸 ما يكشف الهجوم الجديد.</li><li><b>Anomaly-based</b>: يبني خط أساس baseline للسلوك "الطبيعي" وينبّه على أي انحراف أو نمط غير معروف. 🔸 ممكن ينذر بالغلط.</li></ul>
<div class="box ex"><b>ربط</b>IDS و IPS شرحناهم في المحاضرة 4 (المساءلة).</div>

<h2>6. أمن الشبكات اللاسلكية <span class="sl">سلايد 17 و18</span></h2>
<p>إشارات Wi-Fi تنتقل في الهوا، فأي أحد في المدى يقدر يلتقطها إلا لو كانت مشفرة بقوة.</p><ul><li><b>Public hotspot</b>: شبكة Wi-Fi <b>شرعية</b> يسويها مكان (كوفي، مطار) للزوار.</li><li><b>Rogue access point</b>: جهاز Wi-Fi <b>غير مصرح أو خبيث</b>، غالبًا متنكر كشبكة حقيقية عشان تتصلون فيه.</li><li><b>الخطر</b>: لو اتصلتوا بشبكة rogue، المهاجم يعترض بياناتك ويسرق بيانات دخولك ويراقب تصفحك.</li></ul>
<table class="stack"><thead><tr><th>البروتوكول</th><th>الوصف <span class="sl">سلايد 18</span></th></tr></thead><tbody><tr><td><b>WPA3</b></td><td>الأحدث والأأمن. يمنع تخمين باسوورد الواي فاي <b>offline</b></td></tr><tr><td><b>WPA2-AES</b></td><td>الأقدم والقياسي. تشفير قوي، بس ينكسر لو باسوورد الواي فاي ضعيف أو سهل التخمين</td></tr></tbody></table>

<h2>7. VPN (الشبكة الافتراضية الخاصة) <span class="sl">سلايد 19 و20</span></h2>
<p>أداة أمنية تسوي <b>نفق خاص مشفر</b> لحركة الإنترنت.</p><ul><li><b>يشفّر البيانات</b>: الهاكر ومالك الشبكة ومزود الإنترنت ما يقدرون يقرون بياناتك أو باسووردك.</li><li><b>يخفي موقعك</b>: يبدل IP الحقيقي بواحد مؤقت من سيرفر VPN، فتبانون كأنك في مدينة أو دولة ثانية.</li><li>🔸 يفيد على Wi-Fi العام ضد MitM و Rogue APs.</li></ul>
<div class="box img"><b>صورة السلايد 20</b>رسم فيه موظف يشتغل من البيت (telecommuter) وعميل بعيد (remote client) ومكتب فرعي (regional office)، كلهم متصلين عبر الإنترنت بـ <b>نفق</b> VPN مشفر يوصل لسيرفر VPN في الشركة الرئيسية.</div>

<h2>الجزء الثاني: الأمن المادي Physical Security</h2>
<h2>8. شنو يحمي؟ <span class="sl">سلايد 22</span></h2>
<p>الأمن المادي يحمي ثلاثة: <b>الناس</b>، <b>المعدات</b>، <b>البيانات</b>. والأولوية دايمًا <b>للناس أول</b>.</p>

<h2>9. BCP و DRP <span class="sl">سلايد 23 إلى 26</span></h2>
<table class="stack"><thead><tr><th></th><th>BCP</th><th>DRP</th></tr></thead><tbody>
<tr><td>الاسم</td><td>Business Continuity Planning</td><td>Disaster Recovery Planning</td></tr>
<tr><td>الفكرة</td><td>الخطط اللي تضمن إن وظائف العمل <b>الحرجة تستمر</b> خلال حالة الطوارئ</td><td>التحضير لكارثة محتملة، وشنو نسوي <b>أثناء وبعد</b> الكارثة <b>لاستبدال البنية التحتية</b></td></tr></tbody></table>
<h3>خطوات BCP <span class="sl">سلايد 24</span></h3>
<ol><li>فهم العمل Understand the business.</li><li>صياغة استراتيجيات الاستمرارية Formulate continuity strategies.</li><li>تطوير الاستجابة Develop response.</li><li>اختبار الخطة Test the plan.</li></ol>
<h3>الكوارث في DRP <span class="sl">سلايد 25</span></h3>
<ul><li><b>من صنع الإنسان</b> man-made: حرب، إرهاب، Malware.</li><li><b>طبيعية</b> natural: حريق، فيضان، زلزال، إعصار، صواعق، أعاصير قمعية tornado.</li></ul>
<h3>هيكل خطة DRP <span class="sl">سلايد 26</span></h3>
<ol><li>Unit 1: الهدف والنطاق Purpose & Scope.</li><li>Unit 2: فريق التعافي Recovery Team.</li><li>Unit 3: التحضير Preparing.</li><li>Unit 4: إجراءات الطوارئ Emergency Procedures.</li><li>Unit 5: إجراءات التعافي Recovery Procedures.</li></ol>

<h2>10. الضوابط المادية <span class="sl">سلايد 27</span></h2>
<table class="stack"><thead><tr><th>النوع</th><th>الهدف</th><th>🔸 مثال من عندي</th></tr></thead><tbody>
<tr><td><b>Deterrent</b> رادع</td><td>يخوّف المهاجم قبل ما يحاول</td><td>لافتة "المكان مراقب"، سور عالي</td></tr>
<tr><td><b>Detective</b> كاشف</td><td>يكشف إذا صار شي</td><td>كاميرات، إنذار</td></tr>
<tr><td><b>Preventive</b> مانع</td><td>يمنع الدخول فعليًا</td><td>أقفال، بوابات، حراس</td></tr></tbody></table>

<h2>11. الإخلاء Evacuation <span class="sl">سلايد 28</span></h2>
<ul><li><b>وين؟</b> نقطة التجمع rally point.</li><li><b>كيف؟</b> طرق إخلاء واضحة تتجنب المخاطر مثل <b>المصاعد</b> والمخارج المسدودة. ونقطة التجمع لازم تكون آمنة وعليها علامة واضحة.</li><li><b>مين؟</b> المسؤول عن عدّ الناس والتأكد إن الكل طلع.</li></ul>

<h2>12. حماية البيانات <span class="sl">سلايد 29 إلى 32</span></h2>
<p>البيانات لازم تكون <b>متاحة لما نحتاجها</b> و<b>ما ينوصل لها لما ما نحتاجها</b>. وانتبهوا للـ <b>Residual data</b>: البيانات اللي تبقى على الأجهزة القديمة بعد الحذف.</p>
<h3>النسخ الاحتياطي Backups <span class="sl">سلايد 30</span></h3>
<p>نحتاج نسخ احتياطي للبيانات، وكمان للمعدات والبنية اللي توصلنا للبيانات. الطرق: <b>RAID</b> (مصفوفة أقراص عشان ما نخسر البيانات لو قرص واحد خرب)، <b>Replication</b> (نسخ مستمر لمكان ثاني)، ووسائط مثل DVD والأشرطة tapes.</p>
<h3>أسئلة تخطيط النسخ <span class="sl">سلايد 31</span></h3>
<p>كم مرة نسوي نسخة؟ كم مدة نحتفظ فيها؟ شنو ننسخ؟ أي نوع وسائط؟ وين نحفظها (في الموقع onsite أو خارجه offsite)؟</p>
<div class="box img"><b>صورة السلايد 32: أنواع النسخ</b>
<table class="stack"><thead><tr><th>النوع</th><th>شنو ينسخ</th></tr></thead><tbody>
<tr><td><b>Full</b></td><td>كل الملفات</td></tr>
<tr><td><b>Differential</b></td><td>اللي تغيّر من آخر نسخة <b>Full</b></td></tr>
<tr><td><b>Incremental</b></td><td>اللي تغيّر من آخر نسخة <b>Full أو Incremental</b></td></tr>
<tr><td><b>Copy</b></td><td>ملفات مختارة لمكان جديد</td></tr></tbody></table></div>
<div class="box ex"><b>مثال من عندي</b>الأحد Full. الاثنين تغير ملف A. الثلاثاء تغير ملف B.<br>Differential يوم الثلاثاء ينسخ A و B (كل شي من الأحد).<br>Incremental يوم الثلاثاء ينسخ B بس (من نسخة الاثنين).</div>

<h2>13. حماية المعدات <span class="sl">سلايد 33</span></h2>
<p>مهمة، بس أقل أهمية من سلامة الناس والبيانات. حتى لو الكارثة دمرت المبنى، العمل يرجع إذا الموظفين الأساسيين والمعلومات سالمين. استبدال الأجهزة والانتقال لمكان ثاني عادة سهل ويسمح بتعافي سريع.</p>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: Segmentation و Choke points و Redundancy، أنواع الجدران النارية والطبقات (3 و7)، DMZ، HIDS/NIDS و Signature/Anomaly، Rogue AP، VPN، الناس أول، BCP ضد DRP وخطواتهم، Deterrent/Detective/Preventive، أنواع النسخ الأربعة.</div>
`,
defs:[
['Single point of failure (SPOF)','نقطة لو تعطلت يتعطل كل شي','8'],
['Segmentation / Subnetting','تقسيم الشبكة لأجزاء أصغر للتحكم','6'],
['Choke point','نقطة وحدة تمر منها الحركة للمراقبة والفلترة','7'],
['Redundancy','أجهزة ومسارات احتياطية لإزالة SPOF','8'],
['Firewall','ينظم تدفق المرور عند حدود الثقة','9'],
['Packet filtering','يفحص هيدر الحزمة في Layer 3','11'],
['Stateful firewall','يتذكر حالة الاتصالات بجدول حالة','12'],
['Deep packet inspection','يفحص محتوى الحزمة نفسه','12'],
['Proxy server','وسيط يشتغل في Layer 7','13'],
['DMZ','طبقة بين الإنترنت والشبكة الداخلية فيها السيرفرات المكشوفة','14'],
['HIDS / NIDS','كشف اختراق على جهاز / على الشبكة','15'],
['Rogue access point','نقطة وصول وايرلس مزيفة','17'],
['WPA3','أحدث معيار تشفير للوايرلس','18'],
['VPN','نفق مشفر يخفي IP ويحمي على الشبكات العامة','19'],
['BCP','خطة استمرارية العمل','23'],
['DRP','خطة التعافي من الكوارث','23'],
['Deterrent / Detective / Preventive','رادع / كاشف / مانع','27'],
['Rally point','نقطة التجمع عند الإخلاء','28'],
['Residual data','بيانات تبقى بعد الحذف','29'],
['RAID','تخزين على أكثر من قرص للحماية','30'],
['Full / Differential / Incremental backup','كل شي / من آخر Full / من آخر أي نسخة','32']],
quiz:[
['جدار ناري يفحص محتوى الحزمة ويكشف Malware:',['Packet filtering','Stateless','Deep packet inspection','Personal'],2,'سلايد 12.'],
['Proxy server يشتغل في أي طبقة؟',['Layer 2','Layer 3','Layer 7','Layer 1'],2,'سلايد 13.'],
['وين نحط سيرفر الويب المكشوف للإنترنت؟',['الشبكة الداخلية','DMZ','جهاز المدير','ما نحطه'],1,'سلايد 14.'],
['IDS ما يكشف هجوم جديد ما له توقيع:',['Anomaly','Signature','HIDS','DMZ'],1,'Signature يحتاج توقيع معروف.'],
['شخص سوى شبكة Wi-Fi باسم الكوفي عشان يلقط البيانات:',['VPN','Rogue access point','DMZ','Choke point'],1,'سلايد 17.'],
['أول أولوية للأمن المادي:',['المعدات','البيانات','الناس','السيرفرات'],2,'سلايد 22.'],
['خطة هدفها إن العمل يستمر أثناء الأزمة:',['DRP','BCP','RAID','VPN'],1,'سلايد 23.'],
['كاميرات المراقبة نوع ضابط:',['Deterrent','Detective','Preventive','Corrective'],1,'تكشف ما صار.'],
['نسخة تنسخ اللي تغير من آخر Full أو Incremental:',['Full','Differential','Incremental','Copy'],2,'سلايد 32.'],
['عند الإخلاء ما نستخدم:',['السلالم','المصاعد','نقطة التجمع','طرق الخروج'],1,'سلايد 28.'],
['مزود إنترنت بديل وقت DDoS مثال على:',['Redundancy','Segmentation','DMZ','Tailgating'],0,'سلايد 8.']],
sum:`<h3>Lecture 8: Network & Physical Security</h3><ul>
<li>Network protection: design, firewalls, IDS, minimizing single points of failure. Design: segmentation/subnetting, choke points, redundancy (backup devices, alternate ISP during DDoS, rerouting).</li>
<li>Firewalls regulate traffic at trust boundaries. Types: personal, packet filtering (Layer 3 headers), stateful (state table), stateless, deep packet inspection (payload, signatures, malware, spam), proxy/application gateway (Layer 7).</li>
<li>DMZ: layer between Internet and internal network holding exposed servers (mail, proxy, web). IDS: HIDS/NIDS; signature vs anomaly detection.</li>
<li>Wireless: public hotspots and rogue APs; use WPA3 (or WPA2-AES). VPN encrypts traffic, hides IP/location, protects on public Wi-Fi against MitM and rogue APs.</li>
<li>Physical security protects people (first), equipment, data. BCP (understand business, strategies, response, test) vs DRP (5 units: purpose & scope, team, preparing, emergency, recovery). Disasters: man-made or natural.</li>
<li>Physical controls: deterrent, detective, preventive. Evacuation: rally point, routes (no elevators), responsible person.</li>
<li>Data: available when needed, inaccessible otherwise; residual data. Backups: RAID, replication, media; full, differential, incremental, copy. Equipment is least critical.</li></ul>`});
