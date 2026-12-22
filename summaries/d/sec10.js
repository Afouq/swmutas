reg('sec',{id:'l10',t:'المحاضرة 10: أمن الجوال والأجهزة المدمجة وإنترنت الأشياء',en:'Lecture 10: Mobile, Embedded & IoT Security',
src:'المصدر: Lecture 10 (19 سلايد). السلايد 14 صورة لاستخدامات IoT، شرحتها من الصورة.',
body:`
<div class="box key"><b>خريطة المحاضرة</b> <span class="sl">سلايد 3</span>
ثلاث أنواع أجهزة، ولكل نوع مشاكله: الجوال (Mobile)، الأجهزة المدمجة (Embedded)، إنترنت الأشياء (IoT).</div>

<h2>1. المقدمة <span class="sl">سلايد 4</span></h2>
<p>برنامج الأمن لازم يشمل الجوالات وأجهزة IoT والأجهزة المدمجة.</p>
<table class="stack"><thead><tr><th>النوع</th><th>التعريف</th><th>مثال السلايد</th></tr></thead><tbody>
<tr><td><b>IoT</b></td><td>أي جهاز متصل بالإنترنت <b>ما يشغل نظام تشغيل كمبيوتر كامل</b></td><td>كاميرات، أجهزة طبية</td></tr>
<tr><td><b>Embedded</b></td><td>كمبيوتر <b>يشتغل داخل جهاز ثاني</b></td><td>وحدة التحكم في السيارة</td></tr></tbody></table>
<p>الناس كثير ينسون أمن هالأجهزة. ولو المهاجم اخترقها ممكن: <b>يسرق مكتبة الصور</b>، يسبب <b>انقطاعات كهرباء متتالية</b>، أو <b>يزيد جرعة مضخة الإنسولين</b>.</p>

<h2>الجزء الأول: الجوال Mobile</h2>
<h2>2. أمن الجوال <span class="sl">سلايد 5</span></h2>
<ul><li>كل ما انتشرت الجوالات، صارت أكثر عرضة للمشاكل الأمنية.</li><li>عندها <b>موارد هاردوير قوية</b> و<b>متصلة بشبكة طول الوقت</b> تقريبًا.</li><li>تشمل: الهواتف الذكية والتابلت (iOS أو Android)، الأجهزة اللي تنلبس على الراس، والساعات الذكية.</li><li>نستخدمها لـ: الإيميل، تصفح الويب، تعديل المستندات، الفيديو والألعاب، الموسيقى. يعني تقريبًا نفس وظايف الكمبيوتر.</li></ul>

<h2>3. حماية الجوال: MDM <span class="sl">سلايد 6</span></h2>
<p><b>Mobile Device Management</b>: إدارة مركزية للأجهزة في المؤسسة. الجهاز يكون تحت تحكم نظام رئيسي واحد. تخليك:</p>
<ul><li>تسوون <b>ترقيع وتحديث تلقائي</b> للثغرات والبرامج.</li><li>تجبرون المستخدمين <b>يغيرون الباسوورد</b> كل فترة.</li><li><b>تنظمون وتتابعون</b> البرامج المثبتة.</li><li><b>تمسحون الجهاز عن بعد remote wipe</b> (كله أو بيانات الشركة بس)، أو <b>تعطلونه</b> بالكامل.</li></ul>
<div class="box ex"><b>مثال من عندي</b>موظفة ضاع جوال الشغل حقها في المطار. قسم IT يمسح بيانات الشركة منه عن بعد قبل ما أحد يستغله.</div>

<h2>4. مشاكل أمن الجوال <span class="sl">سلايد 7 إلى 9</span></h2>
<h3>أ) Jailbreaking <span class="sl">سلايد 7</span></h3>
<ul><li>تعديل الجهاز عشان <b>نشيل القيود اللي حطتها الشركة المصنعة</b>.</li><li>الهدف: فتح مميزات مقفلة (مثل صلاحيات admin) وتثبيت تطبيقات ما وافقت عليها الشركة.</li><li>الجوال فيه طبقات أمان كثيرة، والـ jailbreak الدائم يحتاج <b>ثقب دائم لين الـ kernel</b> (قلب نظام التشغيل).</li><li>والنتيجة: الجهاز يصير مفتوح للتطبيقات الخبيثة والهجمات.</li></ul>
<h3>ب) التطبيقات الخبيثة Malicious apps <span class="sl">سلايد 8</span></h3>
<ul><li>التطبيقات تطلب <b>صلاحيات كثيرة</b> وقت التثبيت: توصل لمعلومات حساسة، تدخل تطبيقات ثانية، تقرا الإيميل، تستخدم الشبكة.</li><li>حتى لو نزلتوها من <b>المتجر الرسمي</b>، <b>ليس مضمون</b> إنك بأمان.</li></ul>
<h3>ج) التحديثات (أو غيابها) <span class="sl">سلايد 9</span></h3>
<ul><li>المشكلة لما التحديثات <b>ما تصير</b>.</li><li>نعتمد على الشركة المصنعة تحدث نظام التشغيل الأساسي و<b>baseband</b>، بس ما يصير دايمًا بوقته أو أبدًا.</li><li>عادة الشركة تحدث الجهاز <b>2 إلى 3 سنوات</b> وبعدين تقلل أو توقف، لأن بيع جهاز جديد أربح لها.</li><li>تحديث التطبيقات كمان مشكلة: <b>ما في ضمان</b> إن صاحب التطبيق بيحدثه أو يصلح الثغرات.</li></ul>

<h2>الجزء الثاني: الأجهزة المدمجة Embedded</h2>
<h2>5. أمن الأجهزة المدمجة <span class="sl">سلايد 10</span></h2>
<p>الجهاز المدمج: كمبيوتر داخل جهاز ثاني، وعادة يسوي <b>وظيفة وحدة</b>. وين نستخدمه:</p>
<ul><li><b>أنظمة التحكم الصناعي</b>: ICS (Industrial Control Systems) و <b>SCADA</b> (supervisory control and data acquisition).</li><li><b>الأجهزة الطبية</b>: من أجهزة مراقبة العلامات الحيوية في المستشفى، لين <b>منظم ضربات القلب pacemaker</b> و<b>مضخات الإنسولين</b> المركبة على الناس.</li><li><b>السيارات</b>: نظام الوسادة الهوائية airbag: حساسات الاصطدام في كل السيارة تراقب الضربات وترسلها عبر الشبكة لنظام التحكم بالـ airbag.</li></ul>

<h2>6. مشاكل أمن الأجهزة المدمجة <span class="sl">سلايد 11 و12</span></h2>
<h3>أ) تحديثها صعب <span class="sl">سلايد 11</span></h3>
<ul><li>عادة <b>ليس متصلة بشبكة</b>، فما نقدر نحدثها تلقائيًا.</li><li>والمهندسين يتوقعون الهاردوير يعيش <b>طول عمر الجهاز</b> اللي هو جزء منه.</li></ul>
<h3>ب) تأثيرات مادية Physical impacts <span class="sl">سلايد 12</span></h3>
<ul><li>غالبًا ما فيها حماية كافية، واختراقها تأثيره <b>ضخم</b>.</li><li>ممكن يأثر على <b>سلامة الناس</b>. بعض الصناعات (السيارات، الطبية، التحكم الصناعي) بدت تقوي أنظمتها.</li><li>لأنها تتحكم في <b>الكهرباء، التدفئة، الماي، الصرف الصحي، إنتاج الأكل</b>… فهي هدف محتمل للهاكرز.</li></ul>

<h2>الجزء الثالث: إنترنت الأشياء IoT</h2>
<h2>7. أمن IoT <span class="sl">سلايد 13 و14</span></h2>
<p>أجهزة IoT تنتشر وتدخل في المحمصة والثلاجة والأجهزة المنزلية عشان نوصل لها من الإنترنت، ومعها مشاكل أمنية كثيرة. أمثلة السلايد:</p>
<ul><li><b>كاميرات المراقبة</b>: نوع شائع، و<b>مليانة ثغرات</b> غالبًا.</li><li><b>أجهزة الأمن المادي</b>: مثل <b>الأقفال الذكية smart locks</b> اللي تفتحونها وتسكرينها من تطبيق.</li></ul>
<div class="box img"><b>صورة السلايد 14: استخدامات IoT الشائعة</b>أتمتة البيت Home automation، الرعاية الصحية Healthcare، المدينة الذكية Smart city، الأجهزة القابلة للبس Wearables، السيارات المتصلة Connected cars، والمستودعات الذكية Smart warehouses.</div>

<h2>8. مشاكل أمن IoT <span class="sl">سلايد 15 إلى 17</span></h2>
<h3>أ) قلة الشفافية Lack of transparency <span class="sl">سلايد 15</span></h3>
<p>غالبًا ما تعرفون شنو يسوي الجهاز بالضبط. ممكن يتواصل مع أي أحد، وما تقدرون تعرفون لو يسوي شي غريب. عشان نكتشف:</p>
<ol><li>نوصله بـ <b>VPN</b> عشان <b>نعزله</b>.</li><li>نجبره يتواصل عبر <b>نقطة اختناق choke point</b> نقدر نراقبها.</li><li>نستخدم <b>أداة تنصت</b> نشوف مع مين يتكلم وشنو البيانات اللي يرسلها ويستقبلها.</li></ol>
<h3>ب) ثغرات البرامج والـ firmware <span class="sl">سلايد 16</span></h3>
<ul><li><b>ضعف التحكم بالوصول</b> poor access control.</li><li><b>قلة الترقيعات والتحديثات</b> بسبب قيود تقنية في الأجهزة.</li><li>المستخدمين <b>ما يحدثون</b> أجهزتهم.</li><li>مع الوقت التحديثات ممكن <b>ما تتوفر</b> للأجهزة القديمة.</li><li>حماية ضعيفة من <b>الهجمات المادية</b>: المهاجم يقرب ويضيف <b>شريحة chip</b> أو يخترق <b>بموجات الراديو</b>.</li></ul>
<h3>ج) الهجمات السيبرانية <span class="sl">سلايد 17</span></h3>
<table class="stack"><thead><tr><th>الهجوم</th><th>الشرح</th></tr></thead><tbody>
<tr><td><b>DoS</b> Denial-of-service</td><td>أجهزة IoT قدرة معالجتها محدودة، فسيل من الطلبات المزيفة يخليها ما ترد على الطلبات الشرعية</td></tr>
<tr><td><b>DoSL</b> Denial-of-sleep</td><td>الحساسات تشتغل ببطارية وتوفرها بأنها <b>نايمة sleep</b> أغلب الوقت. الهجوم يمنعها تنام فـ<b>يستنزف البطارية</b> ويعطل الحساس</td></tr>
<tr><td><b>Physical intrusion</b></td><td>لو انسرق الجهاز، المهاجم يعبث بقطعه عشان يشتغل بطريقة غير مقصودة</td></tr></tbody></table>
<div class="box ex"><b>مثال من عندي على DoSL</b>حساس حريق في غابة بطاريته تعيش سنتين لأنه أغلب الوقت نايم. المهاجم يزعجه بطلبات طول الوقت، فتخلص البطارية في أيام والحساس يطفي.</div>

<h2>9. الفرق بين Embedded و IoT <span class="sl">سلايد 18</span></h2>
<table class="stack"><thead><tr><th></th><th>Embedded</th><th>IoT</th></tr></thead><tbody>
<tr><td>التفاعل مع الإنسان</td><td><b>ليس مصمم</b> لتفاعل منتظم، يشتغل ورا الكواليس</td><td>🔸 الناس يتعاملون معه عادة (تطبيق، واجهة)</td></tr>
<tr><td>الواجهة</td><td>بسيطة: تشغيل/إطفاء أو تعديل إعدادات</td><td>🔸 أغنى</td></tr>
<tr><td>الإنترنت</td><td>عادة <b>ليس متصل</b> (بعضها على شبكات داخلية مثل السيارة)</td><td>متصل بالإنترنت</td></tr></tbody></table>
<div class="box key">بعض الناس يقولون: لو أعطينا جهاز مدمج <b>اتصال إنترنت</b>، صار من فئة <b>IoT</b>.</div>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: تعريف IoT و Embedded، وظايف MDM الأربع، Jailbreaking والـ kernel، الصلاحيات والمتجر الرسمي، 2 إلى 3 سنوات تحديث، استخدامات Embedded (ICS/SCADA، طبية، airbag)، مشكلتي Embedded، خطوات كشف سلوك IoT (VPN، choke point، تنصت)، DoS و DoSL و Physical intrusion، والفرق بين Embedded و IoT.</div>
`,
defs:[
['IoT (Internet of Things)','جهاز متصل بالإنترنت ما يشغل نظام تشغيل كمبيوتر كامل','4'],
['Embedded device','كمبيوتر داخل جهاز ثاني يسوي غالبًا وظيفة وحدة','4،10'],
['MDM','إدارة مركزية للجوالات: تحديث، تغيير باسوورد، متابعة البرامج، مسح عن بعد','6'],
['Remote wipe','مسح الجهاز أو بيانات الشركة منه عن بعد','6'],
['Jailbreaking','إزالة قيود الشركة المصنعة، يفتح ثقب لين الـ kernel','7'],
['Kernel','قلب نظام التشغيل','7'],
['Malicious app','تطبيق خبيث، حتى من المتجر الرسمي ليس مضمون','8'],
['Baseband OS','نظام تشغيل ثانوي في الجوال تحدثه الشركة','9'],
['ICS / SCADA','أنظمة التحكم الصناعي والتحكم الإشرافي وجمع البيانات','10'],
['Physical impacts','تأثير اختراق الأجهزة المدمجة على سلامة الناس والبنية (كهرباء، ماي، أكل)','12'],
['Smart lock','قفل ذكي يتحكم فيه من تطبيق','13'],
['Lack of transparency','ما تعرفون شنو يسوي جهاز IoT ومع مين يتواصل','15'],
['Firmware','البرنامج الداخلي للجهاز','16'],
['DoS','إغراق الجهاز بطلبات مزيفة فما يرد على الشرعية','17'],
['DoSL (Denial-of-sleep)','منع الحساس من النوم لاستنزاف البطارية','17'],
['Physical intrusion','سرقة الجهاز والعبث بقطعه','17']],
quiz:[
['جهاز متصل بالإنترنت وما يشغل نظام تشغيل كامل، مثل كاميرا:',['Embedded','IoT','Mainframe','Server'],1,'سلايد 4.'],
['أي وحدة ليس من وظايف MDM في السلايد؟',['تحديث تلقائي','إجبار تغيير الباسوورد','مسح الجهاز عن بعد','تصميم التطبيقات'],3,'سلايد 6.'],
['Jailbreaking الدائم يحتاج ثقب لين:',['البطارية','الـ kernel','الشاشة','المتجر'],1,'سلايد 7.'],
['التطبيقات من المتجر الرسمي:',['آمنة 100%','ليس مضمونة الأمان','ما تطلب صلاحيات','ما تحتاج تحديث'],1,'سلايد 8.'],
['الشركة عادة تحدث الجوال لمدة:',['6 شهور','2 إلى 3 سنوات','10 سنوات','للأبد'],1,'سلايد 9.'],
['ليش الأجهزة المدمجة صعب تتحدث تلقائيًا؟',['لأنها غالية','لأنها عادة ليس متصلة بشبكة','لأنها مشفرة','لأنها IoT'],1,'سلايد 11.'],
['نظام الـ airbag في السيارة مثال على:',['IoT','Embedded','MDM','VPN'],1,'سلايد 10.'],
['هجوم يستنزف بطارية الحساس بمنعه من النوم:',['DoS','DoSL','Jailbreak','Phishing'],1,'سلايد 17.'],
['أول خطوة لاكتشاف شنو يسوي جهاز IoT:',['نحذفه','نوصله بـ VPN عشان نعزله','نشحنه','نحدثه'],1,'سلايد 15.'],
['حسب السلايد، جهاز مدمج صار متصل بالإنترنت ممكن ينحسب:',['Mainframe','IoT','Mobile','Firewall'],1,'سلايد 18.']],
sum:`<h3>Lecture 10: Mobile, Embedded & IoT Security</h3><ul>
<li>IoT devices: internet-connected devices without a full desktop OS (cameras, medical devices). Embedded devices: computers inside other devices (car controller). Compromise could steal photos, cause power outages, or change insulin doses.</li>
<li>Mobile: powerful, always connected. MDM centrally patches/upgrades, forces password changes, regulates/tracks software, remotely wipes or disables devices. Issues: jailbreaking (removes manufacturer restrictions, permanent hole to the kernel), malicious apps (many privileges; official stores aren't guaranteed safe), lack of updates (2–3 years of support; app updates not guaranteed).</li>
<li>Embedded: usually single-function; used in ICS/SCADA, medical devices (monitors, pacemakers, insulin pumps), cars (airbags). Issues: hard to upgrade (not networked, hardware meant to last device lifetime); physical impacts on safety and on power, heat, water, food.</li>
<li>IoT: cameras, smart locks; uses include home automation, healthcare, smart city, wearables, connected cars, smart warehouses. Issues: lack of transparency (isolate with VPN, force through choke point, eavesdrop), software/firmware vulnerabilities (poor access control, few patches, users don't update, old devices unsupported, physical attacks via chips/radio), cyberattacks (DoS, denial-of-sleep, physical intrusion).</li>
<li>Embedded vs IoT: embedded hides behind the scenes with simple interfaces and usually no internet; adding internet may make it IoT.</li></ul>`});
