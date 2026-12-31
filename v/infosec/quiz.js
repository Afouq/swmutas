// أسئلة وبطاقات تسميع أمن المعلومات (من موقع المذاكرة، بدون تعديل). كل ملف يضيف محاضرة لـ LEC.
window.SECQ = (function () { const LEC = [];
LEC.push({id:'l3',no:3,t:'Access Controls',ar:'بعد ما النظام عرفش، وش يسمح لش تسوين؟',
ch:[
{h:'Authorization و Access Control و ACL',s:'Slide 3',
b:`<p>أي نظام آمن لازم يقرر: هذا الـ entity (مستخدم، برنامج، جهاز) وش مسموح له يسوي؟</p>
<ul><li><b>Authorization:</b> القرار. نحدد بالضبط وش يقدر يسوي المستخدم بعد ما سوى authentication. السلايد يسميه <span class="en">master blueprint of permissions</span>.</li>
<li><b>Access Control:</b> الأداة اللي تنفذ القرار، تسمح أو ترفض الوصول.</li>
<li><b>ACL:</b> الطريقة اللي نسجل فيها الصلاحيات ونطبقها.</li>
<li>الـ Access control ممكن يكون <b>Physical</b> (باب) أو <b>Logical</b> (ملف، نظام).</li></ul>`,
ex:`دخلتي فندق. الريسبشن يقرر إن غرفتش 205 وتقدرين تدخلين المسبح: هذا <b>Authorization</b>. الكرت اللي يفتح باب 205 بس: هذا <b>Access Control</b>. والجدول عند الريسبشن مكتوب فيه منو يدخل وين: هذا <b>ACL</b>.`,
q:'المدير قال: «سارة تقدر تشوف ملفات المبيعات بس». هذا وش؟',o:['Authorization','Access Control','ACL'],a:0,
w:'هذا قرار وش مسموح لسارة، يعني Authorization. الأداة اللي بتمنعها فعليًا من الملفات الثانية هي الـ Access Control.'},

{h:'القاعدة الذهبية: Principle of Least Privilege',s:'Slide 4',
b:`<p>نعطي أي طرف (شخص، حساب، أو process) <b>أقل وصول ممكن</b> (bare minimum) يحتاجه عشان يسوي شغله، ولا أكثر.</p>
<ul><li><b>Correct Implementation:</b> الموظف يوصل لملفات شغله بس، والملفات الشخصية للموظفين مسكرة عليه.</li>
<li><b>Violation:</b> يوصل للاثنين.</li></ul>
<div class="note"><b>Key Insight:</b> مخالفة الـ Least Privilege هي قلب كثير من المشاكل الأمنية اليوم.</div>`,
ex:`ولد أختش يبي تلفونش عشان يلعب. تفتحين له اللعبة بس، ليس الصور والواتساب. أعطيتيه اللي يحتاجه وبس.`,
q:'موظف الاستقبال يقدر يشوف رواتب كل الموظفين، مع إن شغله ما يحتاجها. هذا؟',o:['Correct Implementation','Violation للـ Least Privilege','عادي، ما فيه مشكلة'],a:1,
w:'عطيناه أكثر من حاجته، فهذي مخالفة لمبدأ Least Privilege.'},

{h:'مكونات الـ Access Control',s:'Slide 5',
b:`<table class="t"><tr><th>المكوّن</th><th>معناه</th></tr>
<tr><td><b>Subject</b></td><td>اللي يطلب الوصول: مستخدم، جهاز، process</td></tr>
<tr><td><b>Object</b></td><td>المورد المطلوب: ملف، database، server</td></tr>
<tr><td><b>Identification</b></td><td>«Who are you?» يشيك على الـ credentials مثل كلمة المرور أو البصمة</td></tr>
<tr><td><b>Authentication</b></td><td>نتحقق من الـ identification قبل ما نعطي الوصول</td></tr>
<tr><td><b>Authorization</b></td><td>«What are you allowed to do?» حسب الـ access control model</td></tr>
<tr><td><b>Audit</b></td><td>النظام يسجل كل المحاولات للـ compliance والتتبع</td></tr></table>`,
ex:`في مكتبة الكلية: أنتِ <b>Subject</b> والكتاب <b>Object</b>. تقولين اسمش وتعطين بطاقتش (<b>Identification</b>)، الموظف يتأكد إن البطاقة حقش (<b>Authentication</b>)، يقرر تستعيرينه ولا تقرينه داخل بس (<b>Authorization</b>)، ويسجل في الدفتر (<b>Audit</b>).`,
q:'أي مكوّن يجاوب على سؤال «What are you allowed to do?»',o:['Identification','Authentication','Authorization','Audit'],a:2,
w:'Identification = من أنت؟ و Authorization = وش مسموح لك؟ لا تخلطين بينهم.'},

{h:'وظائف الـ Access Control الأربع',s:'Slide 6',
b:`<table class="t"><tr><th>Function</th><th>معناه</th><th>مثال السلايد</th></tr>
<tr><td><b>Allow</b></td><td>نعطي وصول</td><td>مستخدم يفتح ملف معين</td></tr>
<tr><td><b>Limit</b></td><td>وصول جزئي لين حد معين</td><td>web application وصولها محدود للنظام اللي تحتها</td></tr>
<tr><td><b>Deny</b></td><td>نمنع بشكل صريح</td><td>نرفض دخول برا ساعات الدوام</td></tr>
<tr><td><b>Revoke</b></td><td>نسحب وصول كان معطى</td><td>نوقف حساب موظف خلص شغله</td></tr></table>`,
ex:`Wi-Fi البيت: تعطين صديقتش الباسورد (<b>Allow</b>)، أو شبكة الضيوف بس (<b>Limit</b>)، جهاز غريب ما تخلينه يدخل أصلًا (<b>Deny</b>)، وبعد ما سافرت تغيرين الباسورد عشان ما تقدر تدخل مرة ثانية (<b>Revoke</b>).`,
q:'موظف خلص عقده، فوقفنا حسابه. أي function؟',o:['Deny','Revoke','Limit','Allow'],a:1,
w:'Revoke = نسحب شي كان معطى من قبل. Deny = نمنع من البداية.'},

{h:'File system ACLs: الحروف rwx',s:'Slide 7 – 8',
b:`<ul><li><b>r (Read):</b> نقرا الملف.</li><li><b>w (Write):</b> نكتب فيه.</li><li><b>x (Execute):</b> نشغّله.</li></ul>
<p>في UNIX كل ملف له ثلاث مجموعات: <span class="en">user · group · other</span> وتنكتب كذا:</p>
<p class="en" style="font-size:22px;text-align:center">rwx rwx rwx</p>
<p>الأولى للـ user، الثانية للـ group، الثالثة لـ other. والشرطة (-) يعني ما في صلاحية.</p>`,
ex:`دفتر مذكراتش: أنتِ تقرين وتكتبين فيه (rw-). أختش تقدر تقراه بس (r--). والباقين ما يلمسونه (---).`,
q:'طارق يبي ملف المشروع خاص: هو بس يقرا ويعدل ويشغل، و Amal وكل الموظفين ما عندهم أي وصول. أي صلاحية؟',
o:['<span class="en">rwx rwx rwx</span>','<span class="en">rwx --- ---</span>','<span class="en">r-x r-x r-x</span>','<span class="en">rwx r-x ---</span>'],a:1,
w:'rwx للـ user (طارق)، و --- للـ group، و --- لـ other. يعني ما أحد غيره.'},

{h:'Network ACLs',s:'Slide 9',
b:`<ul><li>تنظم النشاط على الشبكة، والصلاحيات غالبًا <b>binary</b>: allow أو deny.</li>
<li>نتحكم عن طريق: <b>IP addresses</b>، <b>MAC addresses</b>، <b>Ports</b>.</li>
<li><b>MAC address filtering:</b> الـ MAC معرّف فريد مربوط بكل network interface.</li></ul>
<table class="t"><tr><th>Service</th><th>Port</th><th>تستخدم لـ</th></tr>
<tr><td>FTP</td><td class="en">20, 21</td><td>نقل الملفات</td></tr>
<tr><td>IMAP</td><td class="en">143</td><td>إدارة الإيميل</td></tr>
<tr><td>SSH</td><td class="en">22</td><td>الاتصال عن بعد بالأنظمة</td></tr></table>`,
ex:`حارس بوابة الحي: عنده قائمة أرقام السيارات المسموحة (مثل الـ MAC). يا تدخل يا ما تدخل، ما في نص نص (allow أو deny).`,
q:'SSH يستخدم أي port؟',o:['21','143','22','20'],a:2,
w:'SSH = 22. و FTP = 20 و 21. و IMAP = 143.'},

{h:'Confused Deputy و CSRF',s:'Slide 10 – 11',
b:`<ul><li><b>Confused deputy problem:</b> هجوم منتشر في الأنظمة اللي تستخدم ACLs.</li>
<li>يصير لما البرنامج اللي يوصل للمورد عنده <b>صلاحية أعلى</b> من المستخدم اللي يتحكم فيه.</li>
<li>أشهر شكلين: <b>CSRF</b> و <b>Clickjacking</b> (هجمات من جهة الـ client).</li>
<li><b>CSRF:</b> المتصفح (هو الـ deputy) مسجل دخول في موقع موثوق مثل البنك، والهجوم يخدعه يرسل أمر ما يبيه المستخدم.</li></ul>`,
ex:`أختش الصغيرة معاها مفتاح البيت (صلاحية أكبر). واحد غريب يقنعها تفتح له الباب. هي ما تقصد شي، بس انخدعت واستخدمت صلاحيتها. هذي هي الـ deputy المخدوعة.`,
q:'طارق فاتح حسابه البنكي في tab، وفي tab ثاني موقع ألعاب خبيث أرسل طلب مخفي للبنك يحول فلوس. البنك نفذه لأن الـ session شغالة. وش الهجوم؟',
o:['Clickjacking','CSRF','SQL Injection','Man-in-the-Middle'],a:1,
w:'CSRF: المتصفح هو الـ deputy، أرسل الطلب مع session طارق، والبنك وثق فيه.'},

{h:'Clickjacking',s:'Slide 12',
b:`<ul><li>اسمه الثاني <b>user interface redressing</b>.</li>
<li>هجوم من جهة الـ client يستغل خصائص عرض الصفحات (page rendering features) في المتصفحات.</li>
<li>تشوفين زر، بس فوقه طبقة مخفية فيها زر ثاني.</li></ul>`,
ex:`مثل ورقة شفافة لاصقينها فوق زر المصعد. تحسبين إنش تضغطين «الطابق 3»، وأنتِ فعليًا ضغطتي زر ثاني تحت الورقة.`,
q:'أمل ضغطت زر Claim Prize، بس كان فوقه طبقة مخفية مربوطة بـ Delete Account في البنك. الاسم الثاني لهذا الهجوم؟',
o:['Pretexting','user interface redressing','Phishing','Denial of Service'],a:1,
w:'Clickjacking اسمه الثاني user interface redressing.'},

{h:'Access Control Models: منو يقرر؟',s:'Slide 13 – 14',
b:`<table class="t"><tr><th>Model</th><th>منو يقرر؟</th></tr>
<tr><td><b>DAC</b> Discretionary</td><td>صاحب المورد يقرر منو يوصل</td></tr>
<tr><td><b>MAC</b> Mandatory</td><td>جهة مركزية حسب security labels، والصاحب ما يغيرها (مثل التصنيفات العسكرية)</td></tr>
<tr><td><b>RBAC</b> Role-Based</td><td>حسب الوظيفة (Manager، Accountant)</td></tr>
<tr><td><b>ABAC</b> Attribute-Based</td><td>حسب attributes للمستخدم والمورد والبيئة (مدير + شبكة الشركة + ساعات الدوام)</td></tr></table>
<div class="note">MAC هنا Mandatory Access Control، ليس الـ MAC address.</div>`,
ex:`ستوري انستجرام: أنتِ تختارين منو يشوفها (Close friends)، هذا مثل <b>DAC</b>. في الكلية الدكتور يحط الدرجات لأنه دكتور، والطالب لا: هذا مثل <b>RBAC</b>.`,
q:'طارق Engineer، حاول يدخل النظام الساعة 11 بالليل من تلفونه في كوفي شوب، فانرفض لأن الوقت والجهاز ما يطابقون القواعد. أي model؟',
o:['DAC','RBAC','MAC','ABAC'],a:3,
w:'ABAC يشيك على صفات مثل الوقت والجهاز والمكان، ليس بس الوظيفة.'},

{h:'Bell-LaPadula و Biba',s:'Slide 15 – 16',
b:`<p>Multilevel models للحكومة والجيش، لأن المعلومات مصنفة لمستويات.</p>
<table class="t"><tr><th></th><th>Bell-LaPadula</th><th>Biba</th></tr>
<tr><td>تحمي</td><td><b>Confidentiality</b> (الأسرار)</td><td><b>Integrity</b> (الثقة)</td></tr>
<tr><td>القراءة</td><td><b>No Read Up</b></td><td><b>No Read Down</b></td></tr>
<tr><td>الكتابة</td><td><b>No Write Down</b></td><td><b>No Write Up</b></td></tr>
<tr><td>المستويات</td><td>Top Secret / Secret / Unclassified</td><td>High / Medium / Low</td></tr></table>
<p>نفس المستوى: القراءة والكتابة مسموحة في الاثنين. وقواعد Biba عكس Bell-LaPadula بالضبط.</p>`,
ex:`<b>Bell-LaPadula:</b> السر ما ينزل لتحت. موظف عادي ما يقرا ملفات المدير (No Read Up)، والمدير ما يكتب السر في ورقة للكل (No Write Down).<br><b>Biba:</b> النظيف ما يتلوث. الدكتور ما ياخذ معلومة من منتدى مجهول (No Read Down)، والمنتدى ما يعدل ملف المريض (No Write Up).`,
q:'في Bell-LaPadula، شخص مستواه Secret يبي يكتب في ملف Unclassified. وش الحكم؟',
o:['مسموح','ممنوع: No Write Down','ممنوع: No Read Up','ممنوع: No Write Up'],a:1,
w:'الكتابة لمستوى أقل ممنوعة في Bell-LaPadula عشان السر ما يتسرب: No Write Down.'},

{h:'Brewer and Nash (Chinese Wall)',s:'Slide 17 – 18',
b:`<ul><li>يمنع <b>Conflict of Interest</b>.</li>
<li>الصلاحيات تتغير بشكل ديناميكي حسب اللي سويته قبل.</li>
<li>أول ما تفتح ملف داخل conflict class، يطلع «جدار» يمنعك من بيانات المنافسين.</li></ul>
<div class="note">الملخص: Confidentiality = Bell-LaPadula · Integrity = Biba · Conflict of interest = Brewer and Nash</div>`,
ex:`مصممة شعارات اشتغلت لمحل حلويات، وجاها محل حلويات منافس في نفس الشارع. بعد ما شافت أسرار الأول، ما يصير تشوف أسرار المنافس.`,
q:'أحمد مستشار فتح معلومات سرية لـ Bank A، فالنظام منعه من Bank B المنافس. أي model؟',
o:['Bell-LaPadula','Biba','Brewer and Nash','RBAC'],a:2,
w:'Brewer and Nash (Chinese Wall): الجدار يطلع بعد ما تفتح ملف واحد من المتنافسين.'}
],
rc:[
['وش الفرق بين Authorization و Access Control؟','Authorization هو القرار (وش مسموح لك، master blueprint). Access Control هو الأداة اللي تنفذ القرار وتسمح أو ترفض.'],
['عرّفي Principle of Least Privilege.','نعطي كل طرف أقل وصول يحتاجه عشان يسوي شغله الضروري، ولا أكثر.'],
['رتبي: Audit, Authorization, Identification, Authentication','Identification ← Authentication ← Authorization ← Audit'],
['الفرق بين Deny و Revoke؟','Deny نمنع من البداية. Revoke نسحب وصول كان معطى (مثل حساب موظف خلص شغله).'],
['وش معنى rwx r-x ---؟','الـ user يقرا ويكتب ويشغل، الـ group يقرا ويشغل، و other ما له شي.'],
['أرقام الـ ports: FTP و IMAP و SSH؟','FTP = 20, 21 · IMAP = 143 · SSH = 22'],
['متى يصير Confused deputy؟ ومنو الـ deputy في CSRF؟','لما البرنامج عنده صلاحية أعلى من المستخدم اللي يتحكم فيه. في CSRF الـ deputy هو المتصفح.'],
['الاسم الثاني لـ Clickjacking؟','user interface redressing'],
['منو يقرر في DAC و MAC و RBAC و ABAC؟','DAC: صاحب المورد · MAC: جهة مركزية بالـ labels · RBAC: الوظيفة · ABAC: الصفات (المستخدم، المورد، البيئة)'],
['قواعد Bell-LaPadula و Biba؟','Bell-LaPadula: No Read Up, No Write Down (Confidentiality). Biba: No Read Down, No Write Up (Integrity).'],
['وش يمنع Brewer and Nash؟','Conflict of Interest، بجدار يطلع بعد ما تفتح بيانات طرف، فتنمنع من منافسه.']
]});

LEC.push({id:'l4',no:4,t:'Auditing and Accountability',ar:'نتتبع وش سوى كل واحد، عشان ما أحد ينكر',
ch:[
{h:'وين احنا؟ بعد الدخول يجي التتبع',s:'Slide 4',
b:`<p>بعد ما الشخص يعدي ثلاث مراحل: <b>Identification ← Authentication ← Authorization</b>، نحتاج:</p>
<ul><li>نتتبع النشاطات اللي صارت (keep track of the activities).</li>
<li>نتأكد إنه ماشي على القواعد: قواعد الأمن، قواعد الشغل (business conduct)، والأخلاقيات (ethics).</li></ul>
<p>هذا هو الـ <b>Accountability</b>.</p>`,
ex:`في المول: الحارس يشيك عليش عند الباب ويخليش تدخل. بس داخل في كاميرات تسجل وين رحتي ووش سويتي. الدخول شي، والتتبع شي ثاني.`,
q:'وش الخطوة اللي تجي بعد Identification و Authentication و Authorization؟',o:['Encryption','Accountability','Revoke','Identification مرة ثانية'],a:1,
w:'Accountability: نتتبع وش سوى الشخص ونتأكد إنه ماشي على القواعد.'},

{h:'Accountability تعتمد على وش؟',s:'Slide 5',
b:`<ul><li>تحتاج أدوات ثانية موجودة وشغالة صح.</li>
<li>تعتمد على وجود <b>identification</b> و <b>authentication</b> و <b>access control</b>، عشان نعرف:
<ul><li>منو صاحب العملية (who a given transaction is associated with).</li><li>أي صلاحيات استخدمها عشان يسويها.</li></ul></li>
<li>لو عندنا <b>monitoring</b> و <b>logging</b> صح، نعرف تفاصيل الموقف في وقت قصير جدًا.</li></ul>`,
ex:`لو ما في بطاقات دخول للموظفين، ما بنعرف منو فتح الباب. لازم نعرف منو أنت أول، بعدين نقدر نحاسبك على اللي سويته.`,
q:'عشان نعرف «منو سوى العملية وبأي صلاحية»، الـ Accountability تعتمد على:',o:['identification و authentication و access control','الـ antivirus بس','الـ backup','الـ firewall بس'],a:0,
w:'السلايد يقول إن الـ Accountability تعتمد على identification و authentication و access control.'},

{h:'الفوائد الأربع + Nonrepudiation',s:'Slide 6 – 7',
b:`<p>الفوائد: <b>Nonrepudiation · Deterrence · Intrusion detection and prevention · Admissibility of records</b></p>
<p><b>Nonrepudiation:</b> عندنا دليل كافي يمنع الشخص ينكر إنه قال أو سوى شي. نحققه بـ:</p>
<ul><li><b>System or network logs:</b> تلتقط الـ traffic والأحداث من routers و switches و firewalls.</li>
<li><b>Digital forensic:</b> نحدد ونحفظ ونحلل ونقدم الأدلة الإلكترونية عشان تنفع في المحكمة.</li>
<li><b>Encryption technologies:</b> نستخدم الـ hash functions عشان نوقّع رسالة أو ملف رقميًا.</li></ul>
<div class="note"><b>Hash function:</b> خوارزمية تاخذ مدخل بأي حجم وتحوله لنص بطول ثابت.</div>`,
ex:`أرسلتي رسالة صوتية في القروب بصوتش. بعدين ما تقدرين تقولين «أنا ما قلت». الدليل موجود، فما في إنكار.`,
q:'موظف يقول «أنا ما حذفت الملف»، بس الـ logs تثبت إنه هو. أي فائدة هذي؟',o:['Deterrence','Nonrepudiation','Admissibility of records','Redundancy'],a:1,
w:'Nonrepudiation = دليل يمنعه ينكر.'},

{h:'Deterrence (الردع)',s:'Slide 8 – 9',
b:`<ul><li>نمنع المهاجم من الهجوم بدفاعات قوية ظاهرة، أو عواقب شديدة، أو ملاحقة قانونية أكيدة.</li>
<li>لما المهاجم يعرف إن عندنا logging قوي، و hashing ما يتغير، وفريق digital forensics ماهر، يعرف إنه بينمسك. <b>اليقين إنه بينمسك</b> هو الردع.</li></ul>
<p>أمثلة السلايد:</p>
<ul><li>نقارن أوقات الـ badge مع الـ time card عشان الموظف ما يزور الساعات.</li>
<li>نراقب اللي يتصفحون الإنترنت بدل ما يشتغلون.</li></ul>`,
ex:`لافتة «المكان مراقب بالكاميرات» في البقالة. أغلب الناس ما يفكرون يسرقون أصلًا لأنهم يعرفون إنهم بينمسكون.`,
q:'وش اللي يسوي الردع حسب السلايد؟',o:['إن المهاجم ما يعرف شي عن النظام','يقين المهاجم إنه بينمسك','إن النظام سريع','إن الملفات مشفرة بس'],a:1,
w:'اليقين إنه بينمسك (certainty of being caught) هو الردع النفسي.'},

{h:'IDS و IPS',s:'Slide 10 – 11',
b:`<ul><li><b>IDS (Intrusion detection system):</b> يراقب وينبه بس. يخبرنا إن في هجوم.</li>
<li><b>IPS (Intrusion prevention system):</b> غالبًا يشتغل من معلومات الـ IDS، و<b>يتصرف</b>، مثلًا يرفض الـ traffic اللي جاي من مصدر الهجوم.</li></ul>
<p>الـ IDS يراقب traffic الشبكة، ويحلل system logs، ويكتشف النشاط المشبوه، وينبه فريق الأمن.</p>`,
ex:`IDS مثل جرس الإنذار: يصيح بس. IPS مثل الحارس: يسمع الجرس ويسكر الباب في وجه الحرامي.`,
q:'جهاز رفض الـ traffic اللي جاي من مصدر الهجوم. هذا؟',o:['IDS','IPS','Logging','Audit'],a:1,
w:'الـ IDS ينبه بس. الـ IPS هو اللي يتصرف ويمنع.'},

{h:'Admissibility of records',s:'Slide 12',
b:`<ul><li>السجلات تنقبل في المحكمة أسهل لو طالعة من نظام تتبع <b>منظم وثابت</b> (regulated and consistent).</li>
<li>أدلة digital forensics غالبًا ما تنقبل إلا لو عندنا <b>chain of custody</b> قوية وموثقة.</li></ul>`,
ex:`لو لقيتي جوال ضايع وسلمتيه، الشرطة تسجل منو مسكه ومتى، خطوة خطوة. كذا محد يقدر يقول «يمكن أحد غيّر فيه».`,
q:'عشان أدلة digital forensics تنقبل في المحكمة، لازم يكون عندنا:',o:['chain of custody موثقة','كلمة مرور قوية','backup يومي','VPN'],a:0,
w:'السلايد يقول: غالبًا ما تنقبل إلا لو في chain of custody قوية وموثقة.'},

{h:'سيناريو الموظف في الشركة المالية',s:'Slide 13',
b:`<ul><li>موظف نزّل database عملاء محظورة عشان يبيعها لمنافس.</li>
<li>سيرفر الـ database نبّه فورًا على التصدير الكبير.</li>
<li>الـ network logs التقطت الـ user profile والـ local IP والوقت.</li>
<li>digital forensics أكدت النشاط، و <b>hash function</b> قفلت الـ logs عشان نثبت إنها ما تغيرت.</li>
<li>خلال ساعتين: مواجهة بدليل ما ينقدر ينكر، فصل، وتسليم للشرطة.</li>
<li>باقي الموظفين شافوا السرعة، فاختفت رغبتهم يخترقون (ردع).</li></ul>`,
q:'في السيناريو، وش اللي أثبت إن الـ logs ما تغيرت؟',o:['الـ firewall','الـ hash function','الـ VPN','الـ badge'],a:1,
w:'الـ hash function قفلت الـ logs كدليل إنها ما انعدلت.'},

{h:'Auditing',s:'Slide 14 – 16',
b:`<ul><li>نضمن الـ accountability بإننا نحط القواعد ونتأكد إنهم ماشين عليها. ما يكفي نقول «التزم».</li>
<li>نحتاج سجلات دقيقة: <b>منو سوى وش، ومتى</b>.</li>
<li>الـ Accountability تتحقق بشكل كبير عن طريق <b>auditing</b>.</li></ul>
<p><b>وش نسوي له audit؟</b></p>
<ul><li><b>Passwords:</b> policy كيف تنبني، وتغيير كل فترة قصيرة.</li><li><b>Software licensing:</b> كل البرامج مرخصة صح.</li></ul>
<p><b>ليش؟</b> يعطينا البيانات اللي نطبق فيها الـ accountability، خاصة في المنظمات الكبيرة، وممكن عقود أو قوانين تفرضه.</p>`,
ex:`المعلمة تقول «سووا الواجب». بس لازم تجمع الدفاتر وتشيك (audit)، وإلا ما بتعرف منو سوى ومنو لا.`,
q:'أي واحد من هذول السلايد يذكره كمثال على شي نسوي له audit؟',o:['Software licensing','لون الشاشة','سرعة الإنترنت','عدد الموظفين'],a:0,
w:'الأمثلة: Passwords و Software licensing.'},

{h:'Logging',s:'Slide 17 – 19',
b:`<ul><li>يعطينا <b>تاريخ النشاطات</b>. بدونه الـ audits والتحقيقات ما تنفع.</li>
<li>الـ logs تتولد تلقائيًا في أنظمة التشغيل.</li>
<li>الـ Logging أداة <b>reactive</b>: نشوف اللي صار بعد ما يصير. لو نبي نتصرف فورًا نحتاج IDS/IPS.</li>
<li>نضبطه يسجل الأحداث الحرجة بس، أو كل حركة (غالبًا للـ troubleshooting).</li>
<li>أحداث عادية: Software errors, Hardware failures, Users logging in or out, Resource access, Tasks requiring increased privileges.</li>
<li>متاحة للـ administrators بس. المستخدمين ما يعدلونها.</li>
<li>نجمع logs بدون مراجعة؟ ما له فايدة. لازم جدول مراجعة منتظم.</li></ul>`,
ex:`دفتر اليوميات يخبرش وش صار أمس، بس ما يوقف شي قبل لا يصير. عشان كذا نسميه reactive.`,
q:'ليش الـ Logging نسميه reactive؟',o:['لأنه يمنع الهجوم قبل ما يصير','لأننا نشوف اللي صار بعد ما يصير','لأنه يشفر البيانات','لأن المستخدمين يعدلونه'],a:1,
w:'Logging يعرض اللي صار بعدين. للتصرف الفوري نحتاج IDS/IPS.'}
],
rc:[
['وش معنى Accountability؟','نتتبع نشاطات الشخص ونتأكد إنه ماشي على القواعد (الأمن، الشغل، الأخلاق).'],
['عددي الفوائد الأربع للـ Accountability.','Nonrepudiation · Deterrence · Intrusion detection and prevention · Admissibility of records'],
['كيف نحقق Nonrepudiation؟ (3 طرق)','System or network logs · Digital forensic · Encryption technologies (hash functions للتوقيع)'],
['وش هي الـ Hash function؟','خوارزمية تاخذ مدخل بأي حجم وتطلع نص بطول ثابت.'],
['الفرق بين IDS و IPS؟','IDS يراقب وينبه بس. IPS يتصرف، مثل يرفض الـ traffic من مصدر الهجوم.'],
['وش نحتاج عشان أدلة forensics تنقبل في المحكمة؟','chain of custody قوية وموثقة، ونظام تتبع منظم وثابت.'],
['مثالين على أشياء نسوي لها audit.','Passwords و Software licensing.'],
['ليش Logging أداة reactive؟ ومنو يوصل للـ logs؟','لأنه يبين اللي صار بعد ما يصير. الـ administrators بس، والمستخدمين ما يعدلونها.']
]});

LEC.push({id:'l5',no:5,t:'Cryptography',ar:'كيف نخلي الرسالة سر، ونعرف منو أرسلها',
ch:[
{h:'ليش التشفير مهم؟',s:'Slide 3 – 4',
b:`<ul><li>الـ cryptography هي أهم إجراء أمني يخلينا نستخدم التقنيات.</li>
<li>جزء أساسي من الحوسبة والشبكات والمعاملات اليومية.</li>
<li>نعتمد عليها لما نتكلم في التلفون، نشيك الإيميل، نشتري أونلاين، ندفع الضرايب.</li></ul>`,
ex:`كل ما تفتحين الواتساب أو تشترين من موقع، في تشفير شغال وأنتِ ما تحسين فيه.`,
q:'حسب السلايد، وين نعتمد على الـ cryptography؟',o:['بس في الجيش','في التلفون والإيميل والشراء أونلاين','بس في البنوك','ما نستخدمها كل يوم'],a:1,
w:'السلايد يذكر التلفون والإيميل والشراء أونلاين ودفع الضرايب.'},

{h:'المصطلحات الخمسة (مثال WhatsApp)',s:'Slide 5 – 6',
b:`<table class="t"><tr><th>Term</th><th>معناه</th></tr>
<tr><td><b>Message</b></td><td>النص اللي تبين ترسلينه: «Hey, see you at 5 PM!»</td></tr>
<tr><td><b>Encryption</b></td><td>نحول النص المقروء لكود سري: «x89!pQ#z»</td></tr>
<tr><td><b>Decryption</b></td><td>نرجع الكود لنص مقروء عند المستلم</td></tr>
<tr><td><b>Cryptanalysis</b></td><td>علم كسر الأكواد: هاكر يحاول يكسرها بدون الـ key</td></tr>
<tr><td><b>Cryptology</b></td><td>دراسة صنع الأكواد وكسرها مع بعض</td></tr></table>
<p>المرسل يسوي Encryption للـ <b>Plaintext</b> فيصير <b>Ciphertext</b>، والمستلم يسوي Decryption فيرجع Plaintext.</p>`,
ex:`أنتِ وصديقتش عندكم لغة سرية بالرموز. تكتبين رسالة (Message)، تحولينها رموز (Encryption)، هي ترجعها كلام (Decryption). أخوش يحاول يفهم الرموز بدون ما تقولون له (Cryptanalysis).`,
q:'هاكر التقط «x89!pQ#z» ويحاول يكسره بدون الـ decryption key. هذا؟',o:['Decryption','Cryptanalysis','Encryption','Cryptology'],a:1,
w:'Cryptanalysis = علم كسر الأكواد السرية.'},

{h:'الأهداف الأربعة للتشفير',s:'Slide 7',
b:`<table class="t"><tr><th>Goal</th><th>بـ</th><th>كيف</th></tr>
<tr><td><b>Confidentiality</b></td><td>Encryption</td><td>تخفي البيانات عن غير المصرح لهم</td></tr>
<tr><td><b>Authenticity</b></td><td>Digital signatures</td><td>تثبت منو أرسل</td></tr>
<tr><td><b>Integrity</b></td><td>Hash functions</td><td>بصمة تأكد إن البيانات ما تغيرت</td></tr>
<tr><td><b>Non-Repudiation</b></td><td>Digital signatures</td><td>تربط المرسل برسالته فما ينكر</td></tr></table>
<div class="note">حيلة: الـ Digital signatures لها هدفين: Authenticity و Non-Repudiation.</div>`,
q:'نبي نتأكد إن الملف ما تغير. أي أداة؟',o:['Encryption','Hash functions','Digital certificates','VPN'],a:1,
w:'Integrity تتحقق بالـ Hash functions.'},

{h:'تشفير الملفات الشخصية',s:'Slide 8',
b:`<ul><li>التشفير يحول البيانات (<b>plaintext</b>) لـ <b>ciphertext</b>.</li>
<li>الـ ciphertext ما ينفع لأحد إلا بعد فك التشفير.</li>
<li>فك التشفير يحتاج <b>encryption key</b> عند المصرح لهم بس.</li>
<li>يشمل ملفات، إيميلات، مواعيد التقويم، وغيرها.</li>
<li>نقدر نحط أكثر من طبقة تشفير في نفس الوقت.</li></ul>
<div class="note">هذا اللي سويناه في Lab 1 لما حطينا password على ملف Word.</div>`,
ex:`دفتر مقفول بقفل أرقام. لو أحد لقاه ما يقدر يقراه، إلا اللي يعرف الرقم.`,
q:'الـ ciphertext ينفع نقراه متى؟',o:['على طول','بعد فك التشفير بالـ key','لو كبرنا الخط','ما ينقرا أبدًا'],a:1,
w:'الـ ciphertext ما ينفع للناس ولا للكمبيوتر إلا بعد فك تشفيره بالـ key.'},

{h:'Symmetric: مفتاح واحد',s:'Slide 9 – 11',
b:`<ul><li><b>Symmetric</b> (اسمها private key encryption): <b>نفس المفتاح</b> للتشفير وفكه، ولازم يكون سري.</li>
<li>أسرع بواجد من الـ asymmetric، بس فيه مشكلة <b>key exchange</b>: كيف المرسل والمستلم يتشاركون المفتاح.</li></ul>
<table class="t"><tr><th>Algorithm</th><th>الوصف</th></tr>
<tr><td><b>DES</b></td><td>block cipher، مفتاح <span class="en">56-bit</span></td></tr>
<tr><td><b>3DES</b></td><td>DES بس يشفر كل block <b>ثلاث مرات</b>، كل مرة بمفتاح مختلف</td></tr>
<tr><td><b>AES</b></td><td>البديل عن DES، مفاتيح <span class="en">128 / 192 / 256</span> bit، و block length <span class="en">128</span></td></tr></table>`,
ex:`خزانة لها مفتاح واحد. لو تبين أختش تفتحها لازم تعطينها نسخة. المشكلة: كيف توصلين لها النسخة بدون ما أحد ياخذها في الطريق؟ هذي مشكلة الـ key exchange.`,
q:'وش مشكلة الـ symmetric الأساسية؟',o:['بطيء جدًا','key exchange','يستخدم مفتاحين','ما يشفر الملفات'],a:1,
w:'الـ symmetric سريع، بس لازم الطرفين يتشاركون نفس المفتاح السري: key exchange.'},

{h:'Asymmetric: مفتاحين',s:'Slide 12 – 14',
b:`<ul><li><b>Public key:</b> أي أحد يعرفه. نشفر فيه الرسائل، ونتحقق فيه من التوقيعات.</li>
<li><b>Private key:</b> عند صاحبه بس. نفك فيه الرسائل، وننشئ فيه التوقيعات.</li></ul>
<p>تشبيهات السلايد:</p>
<ul><li>الـ public key مثل <b>فتحة صندوق البريد</b>: أي أحد يرمي رسالة. والـ private key <b>مفتاح الصندوق</b>: بس Bob يفتح.</li>
<li>الـ private key مثل <b>توقيع Bob على الشيك</b>. والـ public key مثل <b>بطاقة الهوية</b> اللي يشيك عليها البنك.</li></ul>`,
q:'خالد يبي يرسل رسالة سرية لفاطمة، وبس فاطمة تقراها. بأي مفتاح يشفر؟',o:["Khalid's Private Key","Fatima's Public Key","Fatima's Private Key","Khalid's Public Key"],a:1,
w:'نشفر بالـ public key حق المستلم (فتحة صندوق فاطمة)، وهي بس تفك بالـ private key حقها.'},

{h:'قاعدة الحفظ: أي مفتاح متى؟',s:'Slide 15',
b:`<table class="t"><tr><th>أبي</th><th>المفتاح</th></tr>
<tr><td>أشفر رسالة لأحد</td><td>Public key حق <b>المستلم</b></td></tr>
<tr><td>أفك رسالة جتني</td><td>Private key <b>حقي</b></td></tr>
<tr><td>أوقّع رسالتي</td><td>Private key <b>حقي</b> (المرسل)</td></tr>
<tr><td>أتحقق من توقيع</td><td>Public key حق <b>المرسل</b></td></tr></table>`,
ex:`الشي الخاص فيش (فك رسائلش وتوقيعش) يحتاج مفتاحش الخاص. الشي اللي أي أحد يقدر يسويه (يرسل لش أو يتأكد من توقيعش) يستخدم مفتاحش العام.`,
q:'خالد يبي يحط digital signature عشان فاطمة تتأكد إن الرسالة منه. بأي مفتاح يوقّع؟',o:["Fatima's Public Key","Khalid's Public Key","Khalid's Private Key","Fatima's Private Key"],a:2,
w:'التوقيع بالـ private key حق المرسل، لأنه بس هو عنده.'},

{h:'RSA',s:'Slide 16',
b:`<ul><li><b>RSA</b>: على أسماء Ron Rivest و Adi Shamir و Leonard Adleman.</li>
<li><b>asymmetric</b> algorithm مستخدم في كل العالم.</li>
<li>مستخدم في بروتوكول <b>SSL</b> (Secure Sockets Layer) اللي يحمي الـ Web والإيميل.</li></ul>`,
q:'RSA من أي نوع؟',o:['Symmetric','Asymmetric','Hash function','Firewall'],a:1,
w:'RSA asymmetric. أما DES و 3DES و AES فهي symmetric.'},

{h:'Hash functions',s:'Slide 17 – 18',
b:`<ul><li>نوع ثالث اسمه <b>keyless cryptography</b> (بدون مفتاح)، واسمها كذلك <b>message digests</b>.</li>
<li>تطلع hash value بطول ثابت ومميزة.</li>
<li>أي تغيير بسيط في الرسالة يغير الـ hash.</li>
<li>نرسل الـ hash مع الرسالة. المستلم يسوي hash للرسالة بنفس الخوارزمية ويقارن: تطابقوا؟ ما تغيرت. ما تطابقوا؟ انعدلت.</li>
<li>أمثلة: <b>MD5, SHA-3, RACE</b>.</li></ul>`,
ex:`مثل بصمة الإصبع للرسالة. لو أحد غيّر حرف واحد بس، البصمة كلها تتغير، فنعرف إن أحد لعب فيها.`,
q:'المستلم سوى hash للرسالة وطلع مختلف عن الـ hash اللي جا معاها. وش يعني؟',o:['الرسالة ما تغيرت','الرسالة انعدلت','المفتاح ضاع','لازم نشفرها مرة ثانية'],a:1,
w:'لو ما تطابقوا، يعني الرسالة تغيرت في الطريق. هذا الـ integrity check.'},

{h:'Digital signatures',s:'Slide 19',
b:`<p>نوقّع الرسالة عشان:</p>
<ul><li>نكتشف أي تغيير في محتواها.</li><li>نتأكد إن المرسل المتوقع هو اللي أرسلها.</li><li>نمنع المرسل ينكر (nonrepudiation).</li></ul>
<p><b>كيف ينعمل:</b></p>
<ol><li>المرسل يسوي hash للرسالة.</li><li>يشفر الـ hash بالـ <b>private key</b> حقه. هذا هو التوقيع.</li><li>يلصق التوقيع مع الرسالة، غالبًا في آخرها.</li></ol>`,
q:'المرسل يشفر الـ hash بأي مفتاح عشان يطلع الـ digital signature؟',o:['public key حقه','private key حقه','public key حق المستلم','ما يحتاج مفتاح'],a:1,
w:'التوقيع = hash مشفر بالـ private key حق المرسل.'},

{h:'Certificates',s:'Slide 20',
b:`<ul><li><b>Digital certificates</b> تربط <b>public key</b> بشخص معين، وتنستخدم كهوية إلكترونية له.</li>
<li>نسويها: ناخذ الـ public key + معلومات مثل الاسم والعنوان، ويوقعها <b>Certificate Authority (CA)</b>.</li></ul>`,
ex:`مثل البطاقة الشخصية: فيها اسمش وصورتش، وجهة رسمية ختمت عليها عشان الكل يصدق إنها حقش. الـ CA هي الجهة اللي تختم.`,
q:'منو يوقّع الـ certificate؟',o:['المستخدم نفسه','Certificate Authority (CA)','الـ firewall','أي موقع'],a:1,
w:'الـ CA توقّع على الـ public key ومعلومات الشخص.'}
],
rc:[
['وش الفرق بين Cryptanalysis و Cryptology؟','Cryptanalysis = كسر الأكواد. Cryptology = دراسة صنعها وكسرها مع بعض.'],
['الأهداف الأربعة وأداة كل واحد؟','Confidentiality: Encryption · Authenticity: Digital signatures · Integrity: Hash functions · Non-Repudiation: Digital signatures'],
['الفرق بين symmetric و asymmetric؟','Symmetric: مفتاح واحد سري، أسرع، مشكلته key exchange. Asymmetric: مفتاحين، public و private.'],
['DES و 3DES و AES، أرقامهم؟','DES: 56-bit · 3DES: يشفر 3 مرات بمفاتيح مختلفة · AES: 128/192/256 bit و block 128'],
['أشفر لأحد بأي مفتاح؟ وأوقّع بأي مفتاح؟','أشفر بالـ public key حق المستلم. أوقّع بالـ private key حقي.'],
['RSA وش هو ووين يستخدم؟','Asymmetric algorithm (Rivest, Shamir, Adleman)، مستخدم في SSL.'],
['الاسم الثاني للـ hash functions؟ وأمثلة؟','keyless cryptography / message digests. أمثلة: MD5, SHA-3, RACE.'],
['خطوات الـ digital signature؟','hash للرسالة ← نشفره بالـ private key حق المرسل ← نلصقه مع الرسالة.'],
['وش هي الـ certificate؟','تربط public key بشخص: public key + اسم وعنوان، موقعة من CA.']
]});

LEC.push({id:'l6',no:6,t:'Operations Security',ar:'خمس خطوات نحمي فيها أهم معلوماتنا',
ch:[
{h:'وش هي الـ OPSEC؟',s:'Slide 3 – 4',
b:`<ul><li><b>Operations security</b>، واسمها في الجيش والحكومة <b>OPSEC</b>: عملية (process) نستخدمها عشان نحمي معلوماتنا.</li>
<li>التشفير اللي أخذناه جزء صغير بس من العملية كاملة.</li></ul>`,
ex:`القفل على الباب شي واحد. بس الحماية الكاملة إنش تفكرين: وش الغالي عندي؟ منو ممكن يبيه؟ وين الضعف؟ وبعدين تحمينه.`,
q:'التشفير بالنسبة للـ OPSEC:',o:['هو العملية كاملة','جزء صغير من العملية','ما له علاقة','بديل عنها'],a:1,
w:'السلايد يقول إن التشفير جزء صغير من عملية الـ OPSEC كاملة.'},

{h:'الخطوات الخمس (دايرة)',s:'Slide 5',
b:`<ol><li><b>Identification of critical information:</b> وش المعلومات اللي تحتاج حماية؟</li>
<li><b>Analysis of threats</b></li>
<li><b>Analysis of vulnerabilities</b></li>
<li><b>Assessment of risks</b></li>
<li><b>Application of countermeasures</b> (طرق نخفف فيها)</li></ol>
<p>بسيطة نسبيًا بس فعالة جدًا، والصورة دايرة: الخطوات تلف وترجع.</p>
<div class="note">حيلة الحفظ بالترتيب: <b>وش؟ منو؟ وين الضعف؟ كم الخطر؟ وش الحل؟</b></div>`,
q:'وش الخطوة الثانية في عملية الـ OPSEC؟',o:['Assessment of risks','Analysis of threats','Application of countermeasures','Analysis of vulnerabilities'],a:1,
w:'الترتيب: Identification ← Threats ← Vulnerabilities ← Risks ← Countermeasures.'},

{h:'1. Identification of critical information',s:'Slide 6',
b:`<ul><li>أول خطوة، وممكن تكون <b>أهم خطوة</b>: نحدد أهم أصول المعلومات (most critical information assets).</li>
<li>الهدف <b>ليس</b> إننا نحدد كل معلومة صغيرة.</li>
<li>أمثلة: شركة مشروبات غازية: <b>الوصفة السرية</b>. شركة برامج: <b>الـ source code</b>. عملية عسكرية: <b>جدول وقت الهجوم</b>.</li>
<li>هذي اللي بتضرنا أكثر شي لو انكشفت.</li></ul>`,
ex:`في البيت: الذهب والجوازات هي الأشياء المهمة اللي تحمينها، ليس كل ملعقة في المطبخ.`,
q:'لشركة برامج، وش المعلومة الحرجة حسب السلايد؟',o:['قائمة الموظفين','الـ source code','لون الشعار','عنوان الشركة'],a:1,
w:'السلايد: شركة برامج = source code، شركة مشروبات = الوصفة السرية، عملية عسكرية = وقت الهجوم.'},

{h:'2. Analysis of threats',s:'Slide 7 – 8',
b:`<ul><li>الـ <b>threat</b>: شي ممكن يسبب لنا ضرر.</li>
<li>نشوف وش الضرر لو انكشفت المعلومة، ومنو ممكن يستغلها.</li></ul>
<p>مثال الـ source code: التهديدات <b>المهاجمين</b> و<b>المنافسين</b>:</p>
<ul><li>المهاجمين: يعرفون كيف تتولد الـ license keys، ويسوون أداة تولد keys، فنخسر بسبب القرصنة.</li>
<li>المنافس: ينسخ features، أو أجزاء من البرنامج ويبيعها.</li></ul>`,
ex:`الـ threat مثل <b>الحرامي</b>: شخص أو شي ممكن يضرش.`,
q:'في مثال الـ source code، منو التهديدات الرئيسية؟',o:['الموظفين الجدد والعملاء','المهاجمين والمنافسين','الحكومة','ما في تهديد'],a:1,
w:'السلايد: attackers و competitors.'},

{h:'3. Analysis of vulnerabilities',s:'Slide 9 – 10',
b:`<ul><li>الـ <b>Vulnerabilities</b>: نقاط ضعف ممكن تنستخدم عشان تضرنا.</li>
<li>نشوف كيف العمليات تمشي، ووين ممكن ينهاجم عشان يوصل للمعلومة.</li></ul>
<p>مثال: الـ security controls على الـ source code ضعيفة. أي أحد يوصل وينسخ ويحذف ويعدل. فالمهاجم اللي اخترق يقدر يعبث فيه، أو الملفات تتعدل بالغلط وقت الصيانة.</p>`,
ex:`الحرامي هو الـ threat. أما <b>الشباك المفتوح</b> فهو الـ vulnerability: نقطة الضعف اللي يدخل منها.`,
q:'«أي أحد يقدر يوصل للكود ويعدله بدون صلاحية خاصة». هذا threat ولا vulnerability؟',o:['Threat','Vulnerability','Risk','Countermeasure'],a:1,
w:'الـ controls الضعيفة نقطة ضعف، يعني vulnerability.'},

{h:'4. Assessment of risks',s:'Slide 11 – 12',
b:`<ul><li>نقرر وش المشاكل اللي لازم نهتم فيها فعلًا.</li>
<li><b>نحتاج threat و vulnerability متطابقين عشان يصير risk.</b></li></ul>
<p>مثال: Threat = الكود ممكن ينكشف. Vulnerability = controls ضعيفة وما في policy. الاثنين مع بعض = <b>Risk</b>.</p>
<div class="note">Threat + Vulnerability = Risk</div>`,
ex:`حرامي في الحي (threat) + شباكش مفتوح (vulnerability) = خطر حقيقي (risk). لو الشباك مسكر ومقفول، الحرامي موجود بس الخطر قليل.`,
q:'عندنا threat، بس ما في أي vulnerability تطابقه. وش الوضع؟',o:['Risk عالي','ما يصير عندنا risk','لازم نوقف الشغل','Vulnerability جديدة'],a:1,
w:'الـ risk يحتاج threat و vulnerability متطابقين مع بعض.'},

{h:'5. Application of countermeasures',s:'Slide 13 – 14',
b:`<ul><li>نحط إجراءات تخفف الـ risks، اسمها <b>countermeasures</b>.</li>
<li>لأن الـ risk يحتاج الاثنين، <b>يكفي نخفف واحد منهم</b>: الـ threat أو الـ vulnerability.</li>
<li>مثال الكود: نخفف الـ vulnerability: تحكم أقوى في الوصول، و policy تقول كيف نتعامل مع الكود.</li>
<li>لما نكسر الزوج threat/vulnerability، غالبًا ما يبقى risk خطير.</li></ul>`,
ex:`ما تقدرين تشيلين الحرامي من الدنيا، بس تقدرين تسكرين الشباك. كسرتي الزوج، فراح الخطر.`,
q:'في مثال الـ source code، وش اللي اشتغلنا عليه عشان نخفف الـ risk؟',o:['الـ threat','الـ vulnerability','حذفنا الكود','ما سوينا شي'],a:1,
w:'حطينا access control أقوى و policy، يعني خففنا الـ vulnerability.'},

{h:'سيناريو الكوفي شوب',s:'Slide 15',
b:`<table class="t"><tr><th>الخطوة</th><th>في السيناريو</th></tr>
<tr><td>Identification</td><td>يحمي الـ login credentials وبيانات العملاء</td></tr>
<tr><td>Threats</td><td>هاكرز على نفس الشبكة يلتقطون بيانات غير مشفرة</td></tr>
<tr><td>Vulnerabilities</td><td>متصل بـ Wi-Fi مجاني عام وغير آمن</td></tr>
<tr><td>Risks</td><td>لو انسرقت الـ credentials: تسريب أو خسارة مالية</td></tr>
<tr><td>Countermeasures</td><td>يشغّل الـ <b>VPN</b> حق الشركة</td></tr></table>`,
q:'«الموظف انتبه إنه متصل بـ Wi-Fi عام غير آمن». هذي أي خطوة؟',o:['Analysis of threats','Analysis of vulnerabilities','Assessment of risks','Application of countermeasures'],a:1,
w:'الـ Wi-Fi العام نقطة ضعف، يعني Analysis of vulnerabilities. والهاكرز هم الـ threat.'},

{h:"Haas' Laws",s:'Slide 16',
b:`<p>قوانين طورها <b>Kurt Haas</b> (Nevada Operations Office of the DOE):</p>
<ul><li><b>First law: Know the Threat</b> ← تقابل الخطوة الثانية.</li>
<li><b>Second law: Know What to Protect</b> ← تقابل الخطوة الأولى.</li>
<li><b>Third law: Protect the Information</b> ← مثل تفعيل MFA وأدوات التشفير.</li></ul>
<div class="note">انتبهي: القانون الأول يقابل الخطوة الثانية، والقانون الثاني يقابل الخطوة الأولى.</div>`,
q:"Haas' First law «Know the Threat» تقابل أي خطوة؟",o:['الأولى: Identification','الثانية: Analysis of threats','الرابعة: Assessment of risks','الخامسة: Countermeasures'],a:1,
w:'First law = Know the Threat = Analysis of threats (الخطوة الثانية).'},

{h:'OPSEC في حياتنا',s:'Slide 17 – 18',
b:`<p>بنسافر والبيت بيكون فاضي. العلامات اللي تبين إن البيت فاضي:</p>
<ul><li>قلنا للكل في Facebook إننا مسافرين.</li><li>ننشر في Twitter وش نسوي في السفر.</li>
<li>ما في صوت من البيت في الأوقات العادية.</li><li>الجرايد تتجمع عند الباب.</li><li>البريد يتجمع في الصندوق.</li>
<li>ما في سيارة.</li><li>ما في ناس داخلين وطالعين.</li></ul>`,
ex:`ستوري «أخيرًا في المطار» وأنتِ مسافرة أسبوعين، يعني تخبرين الكل إن البيت فاضي.`,
q:'حسب السلايد، أي واحد من هذول علامة تبين إن البيت فاضي؟',o:['البريد يتجمع في الصندوق','الباب مقفول','الإنترنت شغال','المكيف مطفي'],a:0,
w:'من علامات السلايد: البريد والجرايد تتجمع، ما في سيارة، والنشر في Facebook و Twitter.'}
],
rc:[
['عددي خطوات الـ OPSEC الخمس بالترتيب.','Identification of critical information ← Analysis of threats ← Analysis of vulnerabilities ← Assessment of risks ← Application of countermeasures'],
['أي خطوة ممكن تكون الأهم؟','الأولى: Identification of critical information.'],
['الفرق بين threat و vulnerability؟','Threat: شي ممكن يسبب ضرر. Vulnerability: نقطة ضعف ممكن تنستخدم عشان تضرنا.'],
['وش نحتاج عشان يصير عندنا risk؟','threat و vulnerability متطابقين.'],
['عشان نخفف الـ risk، لازم نخفف الاثنين؟','لا، يكفي نخفف واحد: الـ threat أو الـ vulnerability.'],
['الـ countermeasure في سيناريو الكوفي شوب؟','يشغّل الـ VPN حق الشركة عشان يشفر الـ traffic.'],
["Haas' Laws الثلاثة؟",'Know the Threat · Know What to Protect · Protect the Information']
]});

LEC.push({id:'l7',no:7,t:'Human Element Security',ar:'الإنسان هو الحلقة الأضعف',
ch:[
{h:'ليش الناس صعبين في الأمن؟',s:'Slide 3 – 4',
b:`<ul><li>من أصعب الأشياء: نوفر الأمن <b>للناس وضد الناس</b> اللي حول معلوماتنا: الموظفين، المتعاقدين، الشركاء، العملاء، مقدمي الخدمات.</li>
<li>نتوقع منهم تصرفات غريبة بثلاث طرق: <b>innocently</b> (ببراءة)، <b>ignorance</b> (بجهل)، أو <b>maliciously</b> (بنية سيئة).</li></ul>`,
ex:`طفل يضغط زر المصعد الأحمر (ببراءة)، واحد ما يعرف إن الرابط خطير ويضغطه (بجهل)، وواحد يقصد يخرب (بنية سيئة).`,
q:'موظف ضغط رابط خبيث لأنه ما يعرف إنه خطير. هذا تصرف:',o:['maliciously','ignorance','innocently بس','ما له علاقة بالأمن'],a:1,
w:'ما يعرف = ignorance (جهل).'},

{h:'Humans: The Weak Link',s:'Slide 5 – 6',
b:`<ul><li>المختصين يبنون طبقات أمن و controls (<b>administrative, technical, physical</b>).</li>
<li>يصرفون على intrusion detection و mail filtering و web proxies و firewalls.</li>
<li>بس قرار سيء من المستخدم يلغي كل هذا <b>بضغطة وحدة</b> (with a single click).</li></ul>
<p><b>Security awareness</b> أساسي. بنوده: protecting data, passwords, social engineering, network usage, malware, personal equipment, clean desk, policy knowledge.</p>`,
ex:`بيت فيه أقفال وكاميرات وإنذار، وواحد من أهل البيت يفتح الباب لأي أحد يدق. كل الأقفال راحت.`,
q:'حسب السلايد، وش اللي يقدر يلغي كل طبقات الأمن؟',o:['هجوم DDoS','ضغطة وحدة من مستخدم','انقطاع الكهربا','تحديث النظام'],a:1,
w:'قرار سيء من المستخدم يلغي كل شي with a single click.'},

{h:'Protecting data: القوانين',s:'Slide 7',
b:`<table class="t"><tr><th>الاختصار</th><th>لـ</th></tr>
<tr><td><b>PCI-DSS</b> Payment Card Industry Data Security Standard</td><td>اللي يعالجون معاملات بطاقات الائتمان</td></tr>
<tr><td><b>HIPAA</b> Health Insurance Portability and Accountability Act</td><td>بيانات المرضى</td></tr>
<tr><td><b>FERPA</b> Family Educational Rights and Privacy Act</td><td>البيانات التعليمية</td></tr></table>`,
ex:`حيلة: <b>P</b>CI = <b>P</b>ayment (بطاقات). <b>H</b>IPAA = <b>H</b>ealth (مرضى). <b>F</b>ERPA = <b>F</b>amily <b>E</b>ducational (تعليم).`,
q:'مستشفى يتعامل مع بيانات المرضى. أي قانون؟',o:['PCI-DSS','FERPA','HIPAA','SSL'],a:2,
w:'HIPAA لبيانات المرضى.'},

{h:'ليش نحمي البيانات غير القانون؟',s:'Slide 8',
b:`<ul><li>عشان <b>السمعة</b> ونحافظ على العملاء. خبر تسريب يودي العملاء للمنافسين.</li>
<li>عدم الالتزام ممكن يجيب عقوبات: إيقاف، غرامات، وأحيانًا سجن.</li>
<li>نعطي المستخدمين <b>تدريب متكرر</b>.</li>
<li>الشركات اللي تسوي تدريب <b>سنوي</b> لقت إن الناس ينسون بسرعة وتصرفاتهم ما تتغير كثير.</li></ul>`,
q:'وش لقت الشركات اللي تسوي تدريب سنوي بس؟',o:['الموظفين صاروا خبراء','الناس ينسون بسرعة وتصرفاتهم ما تتغير','الهجمات وقفت','ما في فرق'],a:1,
w:'لهذا السلايد ينصح بتدريب متكرر.'},

{h:'Passwords: القوة والانتهاء',s:'Slide 9 – 10',
b:`<p>قواعد القوة المعتادة:</p>
<ul><li>على الأقل <b>8 حروف</b>.</li><li>حرف كبير وحرف صغير على الأقل.</li><li>رمز ورقم على الأقل.</li></ul>
<p>هذا يطلع مثل <span class="en">P@ssw0rd</span>. ونوازن بين التعقيد وأهمية اللي نحميه (موقع صور العائلة غير حساب البنك).</p>
<p><b>Expiration:</b> نغير كل فترة، مثلًا <b>90 يوم</b>، والجديدة ليست نسخة معدلة من <b>آخر 10</b> كلمات.</p>`,
ex:`قفل دراجة بثلاث أرقام يكفي للدراجة، بس ما يكفي لخزنة الذهب. كل شي على قد أهميته.`,
q:'هل <span class="en">Pass1</span> تمشي على القواعد؟',o:['نعم','لا: أقل من 8 حروف وما فيها رمز','لا: ما فيها رقم','لا: ما فيها حرف كبير'],a:1,
w:'Pass1 فيها كبير وصغير ورقم، بس طولها 5 وما فيها رمز.'},

{h:'نفس كلمة المرور في كل مكان',s:'Slide 11 – 12',
b:`<ul><li>من أخطر التصرفات: <b>Password syncing</b>، ننسخ نفس الكلمة بين الأنظمة.</li>
<li>المستخدم يحط كلمة الشغل القوية في كل أنظمة الشركة (حتى الـ VPN)، وفي البيت في المنتديات والإيميل والألعاب.</li></ul>
<p><b>Misuse (القصة):</b> قاعدة بيانات المنتدى انخترقت وفيها الإيميل والكلمة ← المهاجم دخل الـ webmail ← لقى إرشادات الـ VPN حق الشركة ← وصل للشركة.</p>
<div class="note">الدرس: لا تستخدم نفس كلمة المرور في أكثر من نظام.</div>`,
ex:`مفتاح واحد يفتح بيتش وسيارتش ومكتبش. لو ضاع مرة وحدة، كل شي انفتح.`,
q:'في قصة السلايد، المهاجم وصل للشركة من وين بدأ؟',o:['من الـ firewall','من اختراق قاعدة بيانات منتدى','من سرقة لابتوب','من الـ Wi-Fi'],a:1,
w:'المنتدى انخترق، ونفس الكلمة فتحت الإيميل، والإيميل فيه إرشادات الـ VPN.'},

{h:'Social engineering و Pretexting',s:'Slide 13 – 15',
b:`<ul><li><b>Social engineering:</b> يعتمد على رغبة الناس في المساعدة، خاصة لشخص شكله في ورطة، أو يخوّف، أو متوقع نشوفه.</li>
<li>أمثلة: Pretexting, Phishing و spear phishing, Tailgating, Baiting.</li>
<li><b>Pretexting:</b> المهاجم يتقمص شخصية (مدير، عميل، صحفي، أو من أهل زميل)، ويسوي سيناريو مقنع يخلي الضحية يعطيه معلومات.</li>
<li>لو يذكر <b>أسماء وتفاصيل</b> عن المنظمة، فرصه تزيد بواجد.</li></ul>`,
ex:`واحد يتصل ويقول «أنا من البنك، وعندي اسمش واسم الفرع، بس أبي أتأكد من الرمز اللي وصلش». الأسماء الصح تخلي القصة تبين حقيقية.`,
q:'مهاجم اتصل وقال إنه أخو زميل في الشغل، وذكر أسماء وتفاصيل، وطلب معلومات. هذا؟',o:['Tailgating','Pretexting','Phishing','Malware'],a:1,
w:'تقمص هوية مع قصة مقنعة = Pretexting.'},

{h:'Phishing و Spear Phishing',s:'Slide 16 – 18',
b:`<ul><li><b>Phishing:</b> غالبًا بالإيميل أو الرسايل أو الاتصالات. أغلبه <b>عام</b>: يقنعش تضغطين رابط لموقع مزيف يجمع الـ credentials، أو تنزلين malware.</li>
<li>يعتمد على نسبة نجاح صغيرة من ملايين المحاولات.</li>
<li><b>Spear phishing:</b> <b>موجه</b> لشركة أو شخص معين، ويحتاج <b>advanced reconnaissance</b> (جمع معلومات مسبق).</li>
<li>الإيميل يبين من شخص تثقين فيه: HR، مدير، فريق IT، زميل، صديق.</li></ul>
<p>مثال السلايد: إيميل لـ Jane Doe إن بطاقة PayPal بتنتهي، ويطلب تسجيل دخول من رابط.</p>`,
ex:`Phishing مثل شبكة صيد كبيرة ترميها في البحر وتشوف وش يطيح. Spear phishing مثل رمح موجه لسمكة وحدة بالذات.`,
q:'إيميل لموظفة معينة، باسم مديرها، بعد ما المهاجم جمع معلومات عن الشركة. هذا؟',o:['Phishing عادي','Spear phishing','Tailgating','Pretexting بالتلفون'],a:1,
w:'موجه لشخص معين + جمع معلومات مسبق = Spear phishing.'},

{h:'Tailgating',s:'Slide 19 – 21',
b:`<ul><li><b>Physical tailgating</b> واسمه كذلك <b>piggybacking</b>: تمشي ورا شخص وتعدي باب آمن بدون badge أو مفتاح.</li>
<li>منتشر. سببه جزئيًا <b>الكسل</b>، وجزئيًا إن الناس <b>ما يبون مواجهة</b>.</li>
<li>المهاجم يستخدم أدوات (props) وعلم النفس.</li></ul>
<p>سيناريو السلايد: لبس مثل فني اتصالات معاه clipboard وأدوات، ولما موظف دخل بالـ badge، مشى وراه كأنه مستعجل، والموظف <b>مسك له الباب</b>.</p>`,
ex:`في العمارة، واحد شايل كراتين وراش وأنتِ تفتحين الباب بالبطاقة. من الذوق تمسكين له الباب، وهذا بالضبط اللي يستغله.`,
q:'الاسم الثاني لـ Tailgating؟',o:['Piggybacking','Baiting','Spoofing','Pretexting'],a:0,
w:'Physical tailgating = piggybacking.'},

{h:'Malware',s:'Slide 22',
b:`<ul><li><b>Malware</b> (malicious software): برنامج أو ملف مضر عمدًا بالكمبيوتر أو الشبكة أو السيرفر.</li>
<li>أنواعه: viruses, worms, Trojan horses, ransomware, spyware.</li></ul>
<p>مصادره المنتشرة:</p>
<ul><li>مرفقات إيميل من ناس ما تعرفينهم.</li><li>مرفقات بأنواع ملفات معينة (exe, zip, pdf).</li><li>روابط مختصرة مثل bit.ly.</li><li>تطبيقات تلفون من مواقع غير رسمية.</li><li>برامج مقرصنة (Pirated software).</li></ul>`,
q:'أي واحد من هذول مصدر منتشر للـ malware حسب السلايد؟',o:['روابط مختصرة مثل bit.ly','التحديثات الرسمية','الـ firewall','الـ backup'],a:0,
w:'السلايد يذكر الروابط المختصرة، المرفقات من غرباء، تطبيقات من مواقع غير رسمية، والبرامج المقرصنة.'}
],
rc:[
['الثلاث طرق اللي ممكن الناس يتصرفون فيها بشكل غلط؟','innocently · ignorance · maliciously'],
['ليش نقول الإنسان الحلقة الأضعف؟','لأن قرار سيء واحد من المستخدم يلغي كل طبقات الأمن بضغطة وحدة.'],
['PCI-DSS و HIPAA و FERPA لـ وش؟','PCI-DSS: بطاقات الائتمان · HIPAA: بيانات المرضى · FERPA: البيانات التعليمية'],
['قواعد قوة كلمة المرور؟ والانتهاء؟','8 حروف على الأقل، كبير وصغير، رمز ورقم. تتغير كل 90 يوم، وما تكون نسخة معدلة من آخر 10.'],
['وش الخطر في password syncing؟','لو انكشفت في مكان واحد (مثل منتدى)، المهاجم يدخل كل الحسابات حتى الشركة.'],
['الفرق بين Phishing و Spear phishing؟','Phishing عام لملايين الناس. Spear phishing موجه لشخص أو شركة معينة بعد جمع معلومات.'],
['وش هو Pretexting؟','يتقمص شخصية ويسوي سيناريو مقنع عشان الضحية يعطيه معلومات.'],
['Tailgating اسمه الثاني؟ وليش يصير؟','Piggybacking. بسبب الكسل وإن الناس ما يبون مواجهة.'],
['أنواع الـ malware؟','viruses, worms, Trojan horses, ransomware, spyware']
]});

LEC.push({id:'l8',no:8,t:'Network and Physical Security',ar:'نحمي الشبكة، وبعدين الناس والبيانات والأجهزة',
ch:[
{h:'نحمي الشبكة من تصميمها',s:'Slide 4 – 5',
b:`<ul><li>الشبكات تواجه تهديدات دايمة: مهاجمين، أخطاء configuration، وانقطاعات.</li>
<li>الانقطاع = توقف شغل وخسارة فلوس.</li>
<li>الهدف: نبني <b>resilience</b> (مرونة) داخل تصميم الشبكة نفسه.</li>
<li>نحط أجهزة مثل firewalls و IDSes على الحدود وداخل الشبكة.</li>
<li>نقلل الـ <b>single points of failure</b> قبل ما نحط أجهزة الأمن.</li></ul>`,
ex:`لو بيتش كله معتمد على عمود كهربا واحد، أي خلل فيه يطفي كل شي. هذا single point of failure.`,
q:'حسب السلايد، وش نقلل قبل ما نحط أجهزة الأمن التقنية؟',o:['عدد الموظفين','single points of failure','كلمات المرور','الـ backups'],a:1,
w:'نقلل الـ single points of failure أول.'},

{h:'Network Segmentation',s:'Slide 6',
b:`<ul><li>نقسم الشبكة الكبيرة لشبكات صغيرة معزولة (<b>subnets</b>).</li>
<li><b>Impact Mitigation:</b> يقيد الحركة الجانبية (<b>lateral movement</b>). الاختراق في subnet يبقى فيها.</li>
<li><b>Traffic Management:</b> يقيد أو يمنع تدفق البيانات غير المصرح بين المناطق.</li></ul>`,
ex:`عمارة فيها شقق، كل شقة لها بابها. لو حرامي دخل شقة وحدة، ما يقدر يمشي لكل الشقق.`,
q:'وش الفايدة الأساسية من الـ segmentation لو صار اختراق؟',o:['يسرّع الإنترنت','الاختراق يبقى في نفس الـ subnet','يلغي الحاجة للـ firewall','يشفر البيانات'],a:1,
w:'يقيد الـ lateral movement، فالاختراق ما ينتشر.'},

{h:'Choke Points و Redundancy',s:'Slide 7 – 8',
b:`<p><b>Choke points:</b> نمرر كل الـ traffic من ممرات ضيقة محددة للفحص، عن طريق routers و firewalls و proxies. كذا نفلتر ونراجع ونمنع بكفاءة.</p>
<p><b>Redundancy:</b> بنية احتياطية مكررة (أجهزة، روابط، مسارات) عشان التوفر المستمر. الهدف: نشيل الـ <b>SPOFs</b>. لو خرب جزء، الـ traffic يتحول تلقائيًا.</p>
<ul><li>Backup Devices: firewalls أو routers أو switches زيادة.</li>
<li>Alternative Connections: <b>ISP ثاني</b> وقت هجوم DDoS.</li>
<li>Traffic Rerouting: مسار ثاني.</li></ul>`,
ex:`Choke point مثل بوابة التفتيش في المطار: الكل يعدي منها فنفتشهم. Redundancy مثل لو الطريق انسكر، عندش طريق ثاني توصلين منه.`,
q:'شركة تحولت لـ ISP ثاني وقت هجوم DDoS. هذا مثال على؟',o:['Choke point','Redundancy','Segmentation','DMZ'],a:1,
w:'Alternative Connections من أمثلة الـ Redundancy.'},

{h:'Firewalls',s:'Slide 9 – 10',
b:`<ul><li>تنظم تدفق البيانات الداخل والطالع من الشبكة الداخلية.</li>
<li>مكانها على الحدود اللي يتغير فيها <b>مستوى الثقة</b> (مثل Internet to LAN).</li>
<li>تطبق access control policies على حدود الشبكة.</li>
<li>Vendors: Checkpoint, Cisco IOS, SonicWall.</li></ul>
<p>أنواعها: Personal · Packet filtering · Stateful · Stateless · Deep inspection · Proxy (Application gateway).</p>`,
q:'وين مكان الـ firewall بالضبط؟',o:['داخل كل ملف','على الحدود اللي يتغير فيها مستوى الثقة','في الـ backup','في جهاز المستخدم بس'],a:1,
w:'مثل الحد بين الإنترنت والـ LAN.'},

{h:'أنواع الـ firewalls: وش يفحص كل واحد؟',s:'Slide 11 – 13',
b:`<table class="t"><tr><th>Type</th><th>وش يفحص</th></tr>
<tr><td><b>Packet Filtering</b></td><td>headers الـ <b>Layer 3</b> (IPs، ports، protocols)، كل packet بروحه، <b>بدون context</b></td></tr>
<tr><td><b>Personal</b></td><td>برنامج على جهاز واحد (host-based) مثل Windows Firewall و BitDefender</td></tr>
<tr><td><b>Stateful</b></td><td>يتذكر حالة الاتصالات بـ <b>state table</b>. الـ packet اللي تنتمي لمحادثة بدأت من الداخل تمر</td></tr>
<tr><td><b>DPI</b></td><td>يفحص الـ <b>payload</b> (المحتوى): signatures، malware، spam</td></tr>
<tr><td><b>Proxy</b></td><td><b>Layer 7</b>، ينفذ الطلب <b>بالنيابة</b> عن المستخدم بعد ما يتأكد إنه سليم</td></tr></table>`,
ex:`ظرف بريد: <b>Packet filtering</b> يقرا العنوان اللي على الظرف بس. <b>DPI</b> يفتح الظرف ويقرا الرسالة. <b>Stateful</b> يتذكر: «هذا رد على رسالة أرسلناها احنا». <b>Proxy</b> مثل أخوش يروح يشتري بدالش بعد ما يتأكد إن الطلب سليم.`,
q:'أي firewall يفحص الـ payload (محتوى الـ packet)؟',o:['Packet Filtering','Stateful','Deep packet inspection (DPI)','Personal'],a:2,
w:'DPI يتعدى الـ headers ويفحص المحتوى نفسه.'},

{h:'DMZ',s:'Slide 14',
b:`<ul><li><b>DMZ</b> (demilitarized zone): للأجهزة اللي لازم تكون مكشوفة للإنترنت: mail servers, proxy servers, SaaS applications, Web servers.</li>
<li>نحميها بطبقة بين الجهاز والإنترنت، وطبقة ثانية بين الجهاز وباقي شبكتنا.</li></ul>
<p class="en" style="text-align:center">Internet ← External firewall ← DMZ ← Internal firewall ← Internal network</p>`,
ex:`مثل المجلس في البيت العماني: الضيوف يدخلون المجلس عند الباب، بس ما يدخلون داخل البيت. والمجلس نفسه له باب على الشارع وباب على البيت.`,
q:'أي جهاز مكانه في الـ DMZ؟',o:['Web server','جهاز المحاسب','قاعدة بيانات الرواتب','لابتوب المدير'],a:0,
w:'الأجهزة اللي لازم تنكشف للإنترنت: mail و proxy و Web servers.'},

{h:'IDS: HIDS و NIDS، Signature و Anomaly',s:'Slide 15 – 16',
b:`<ul><li><b>HIDS</b> Host-based: يراقب داخل نظام تشغيل واحد.</li>
<li><b>NIDS</b> Network-based: يحلل الـ traffic على subnets كاملة.</li></ul>
<ul><li><b>Signature-Based:</b> يقارن بقاعدة بيانات تهديدات معروفة (مثل الـ antivirus).</li>
<li><b>Anomaly-Based:</b> يبني baseline للسلوك الطبيعي، وينبه على أي انحراف أو شي جديد.</li></ul>`,
ex:`Signature مثل حارس عنده صور المطلوبين: يعرف بس اللي في الصور. Anomaly مثل أمش: تعرف إنش عادةً تنامين 11، فلو صاحية 3 الفجر تحس إن في شي غريب.`,
q:'هجوم جديد ما له signature للحين. منو يكتشفه؟',o:['Signature-Based','Anomaly-Based','ما أحد','الـ backup'],a:1,
w:'Anomaly يكتشف الانحراف عن الطبيعي، حتى لو الهجوم جديد.'},

{h:'Wireless و VPN',s:'Slide 17 – 20',
b:`<ul><li>إشارة الـ Wi-Fi تمشي في الهوا، فأي أحد قريب يلتقطها إلا لو مشفرة.</li>
<li><b>Public Hotspot:</b> Wi-Fi حقيقي يحطه المكان للزوار.</li>
<li><b>Rogue Access Point:</b> Wi-Fi خبيث متنكر كشبكة حقيقية. لو اتصلتي فيه، المهاجم يلتقط بياناتش.</li>
<li><b>WPA3:</b> الأحدث والأأمن، يمنع تخمين كلمة المرور offline. <b>WPA2-AES:</b> قوي، بس ينكسر لو كلمة المرور ضعيفة.</li></ul>
<p><b>VPN</b>: نفق خاص مشفر: <b>Encrypts Your Data</b>، <b>Hides Your Location</b> (IP مؤقت)، <b>Secures Public Wi-Fi</b> (ضد Man-in-the-Middle و rogue APs).</p>`,
ex:`الـ VPN مثل نفق تحت الأرض: الناس فوق يشوفون إنش رايحة، بس ما يشوفون وش معاش.`,
q:'Wi-Fi اسمه Cafe_WiFi_Free متنكر كشبكة الكافيه، بس حاطه مهاجم. هذا؟',o:['Public Hotspot','Rogue Access Point','WPA3','VPN'],a:1,
w:'شبكة خبيثة متنكرة = Rogue Access Point.'},

{h:'Physical Security: BCP و DRP',s:'Slide 21 – 26',
b:`<ul><li>الأمن الفيزيائي يحمي: <b>الناس، الأجهزة، البيانات</b>، وأهم شي الناس.</li>
<li><b>BCP</b> (business continuity planning): نضمن وظائف البزنس الحرجة <b>تستمر</b> وقت الطوارئ.</li>
<li><b>DRP</b> (disaster recovery planning): نستعد لكارثة، ووش نسوي وقتها وبعدها عشان <b>نرجّع</b> البنية التحتية.</li></ul>
<p>خطوات BCP: Understand the business ← Formulate continuity strategies ← Develop a response ← Test the plan</p>
<p>الكوارث: <b>Man-made</b> (war، terrorism، malware) و <b>Natural</b> (fire، flood، earthquake، hurricane، lightning، tornado).</p>
<p>DRP outline: Purpose and Scope · Recovery Team · Preparing for a Disaster · Emergency Procedures · Recovery Procedures</p>`,
ex:`BCP: انقطع الكهربا وقت الاختبار، فالكلية تكمل بمولد عشان الاختبار ما يوقف. DRP: بعد ما يرجع كل شي، كيف نصلح ونرجّع الوضع.`,
q:'الـ malware حسب السلايد كارثة من أي نوع؟',o:['Natural','Man-made','ليست كارثة','Physical control'],a:1,
w:'Man-made: war، terrorism، malware.'},

{h:'Physical security controls و Evacuation',s:'Slide 27 – 28',
b:`<ul><li><b>Deterrent:</b> يمنعه من إنه يسوي (Stop from doing).</li>
<li><b>Detective:</b> يكتشف (Identify).</li>
<li><b>Preventive:</b> كيف نوقفه (How to stop).</li></ul>
<p><b>Evacuation:</b></p>
<ul><li><b>وين:</b> rally point آمنة وعليها علامات.</li><li><b>كيف:</b> طرق واضحة تتجنب المصاعد والمخارج المسكرة.</li><li><b>منو:</b> أشخاص مسؤولين يتأكدون إن ما أحد انترك.</li></ul>`,
ex:`في تجربة إخلاء الحريق في المدرسة: تطلعين من الدرج ليس المصعد (كيف)، وتتجمعين في الساحة (وين)، والمعلمة تعد الطالبات (منو).`,
q:'المكان الآمن اللي يتجمع فيه الناس وقت الإخلاء اسمه؟',o:['DMZ','rally point','choke point','subnet'],a:1,
w:'الـ rally point لازم تكون آمنة وعليها علامات واضحة.'},

{h:'Backups وأنواعها',s:'Slide 29 – 32',
b:`<ul><li>البيانات لازم تكون متوفرة لما نحتاجها، وما تنوصل لما ما نحتاجها.</li>
<li>نستخدم <b>RAID</b> عشان ما نخسر لو خرب disk واحد، وننسخ على الشبكة، أو على DVDs و magnetic tapes.</li>
<li>أسئلة قبل الـ backup: كل كم؟ كم نحتفظ؟ وش ننسخ؟ أي media؟ وين نخزن (Onsite/Offsite)؟</li></ul>
<table class="t"><tr><th>Type</th><th>ينسخ</th></tr>
<tr><td><b>Full</b></td><td>كل الملفات</td></tr>
<tr><td><b>Differential</b></td><td>اللي تغير من آخر <b>full</b></td></tr>
<tr><td><b>Incremental</b></td><td>اللي تغير من آخر <b>full أو incremental</b></td></tr>
<tr><td><b>Copy</b></td><td>ملفات مختارة لمكان جديد</td></tr></table>`,
ex:`تصورين صور الجوال. الأحد نسختي كل الصور (Full). <b>Differential</b>: كل يوم تنسخين كل اللي جد من الأحد، فيكبر كل يوم. <b>Incremental</b>: كل يوم تنسخين بس صور اليوم.`,
q:'أي backup ينسخ اللي تغير من آخر full أو آخر incremental؟',o:['Full','Differential','Incremental','Copy'],a:2,
w:'Differential من آخر full بس. Incremental من آخر full أو incremental.'},

{h:'Protecting equipment',s:'Slide 33',
b:`<ul><li>حماية الأجهزة مهمة، بس <b>أقل أهمية</b> من الناس والبيانات.</li>
<li>حتى لو كارثة دمرت المبنى، الشغل يرجع لو حافظنا على الموظفين والمعلومات.</li>
<li>تبديل الأجهزة والانتقال غالبًا أشياء نقدر عليها.</li></ul>
<div class="note">الترتيب: 1. People ← 2. Data ← 3. Equipment</div>`,
q:'رتبي الأولوية في الأمن الفيزيائي:',o:['Equipment ثم Data ثم People','People ثم Data ثم Equipment','Data ثم People ثم Equipment','كلهم نفس الأهمية'],a:1,
w:'الناس أول، بعدين البيانات، بعدين الأجهزة.'}
],
rc:[
['وش يسوي الـ segmentation؟','يقسم الشبكة لـ subnets، ويقيد الـ lateral movement، وينظم الـ traffic بين المناطق.'],
['الفرق بين choke point و redundancy؟','Choke point: نمرر الـ traffic من ممر ضيق للفحص. Redundancy: بنية احتياطية عشان نشيل الـ SPOFs.'],
['الفرق بين Packet filtering و Stateful و DPI و Proxy؟','Packet: headers Layer 3 بدون context · Stateful: state table · DPI: يفحص الـ payload · Proxy: Layer 7 بالنيابة'],
['وش هي الـ DMZ؟','منطقة للأجهزة المكشوفة للإنترنت (mail و Web servers)، بين firewall خارجي وداخلي.'],
['HIDS و NIDS؟ Signature و Anomaly؟','HIDS: جهاز واحد · NIDS: subnet كاملة. Signature: تهديدات معروفة · Anomaly: انحراف عن الطبيعي.'],
['الفرق بين Public Hotspot و Rogue AP؟ و WPA3 و WPA2؟','Hotspot حقيقي، Rogue خبيث متنكر. WPA3 الأأمن، WPA2-AES ينكسر لو الكلمة ضعيفة.'],
['ثلاث أشياء تسويها الـ VPN؟','Encrypts Your Data · Hides Your Location · Secures Public Wi-Fi'],
['الفرق بين BCP و DRP؟','BCP: نكمل الشغل وقت الطوارئ. DRP: نرجّع البنية التحتية وقت وبعد الكارثة.'],
['أنواع الـ physical controls الثلاث؟','Deterrent · Detective · Preventive'],
['Differential ولا Incremental: أيهم من آخر full بس؟','Differential.']
]});

LEC.push({id:'l9',no:9,t:'OS and Application Security',ar:'نقوي نظام التشغيل، ونعرف ثغرات البرامج',
ch:[
{h:'ليش نظام التشغيل مهم؟',s:'Slide 3 – 4',
b:`<ul><li>من أكبر أماكن الضعف: <b>نظام التشغيل</b> اللي يشغل تطبيقاتنا (كمبيوتر، router، تلفون).</li>
<li>لو ما نحميه، ما عندنا <b>أساس</b> لأمن قوي.</li>
<li>وبنفس الأهمية: نتأكد إن التطبيقات ما تنستخدم غلط.</li></ul>`,
ex:`مثل أساس البيت: لو الأساس ضعيف، ما ينفع تحطين أقفال غالية على الأبواب.`,
q:'لو ما حمينا نظام التشغيل، وش يصير حسب السلايد؟',o:['ما في مشكلة','ما يكون عندنا أساس لأمن قوي','التطبيقات تصير أسرع','الـ firewall يكفي'],a:1,
w:'نظام التشغيل هو الأساس.'},

{h:'Hardening و Attack surface',s:'Slide 5',
b:`<ul><li>هدف الـ <b>hardening</b>: نقلل عدد الطرق اللي ممكن نظام التشغيل ينهاجم منها.</li>
<li>مجموع هذي الطرق اسمه <b>attack surface</b>.</li></ul>
<p>ست طرق نقلل فيها الـ attack surface:</p>
<ol><li>Remove all unnecessary <b>software</b></li><li>Remove all unnecessary <b>services</b></li><li>Alter <b>default accounts</b></li><li>Apply <b>least privilege</b></li><li>Perform <b>updates</b></li><li>Turn on <b>logging and auditing</b></li></ol>`,
ex:`بيت فيه 20 شباك وباب. كل شباك طريق ممكن للحرامي. الـ hardening إنش تسكرين اللي ما تحتاجينه، فيصغر الـ attack surface.`,
q:'وش اسم مجموع الطرق اللي ممكن ينهاجم منها النظام؟',o:['attack surface','choke point','state table','baseline'],a:0,
w:'attack surface، والـ hardening يصغره.'},

{h:'طرق الـ hardening بالتفصيل',s:'Slide 6 – 12',
b:`<ul><li><b>Software:</b> كل برنامج يكبر الـ attack surface. Web server نخلي فيه برنامج الـ Web والمكتبات وأدوات الإدارة، ونشيل Office و FTP.</li>
<li><b>Services:</b> نسكر الخدمات اللي ما نبيها. Ports: <span class="en">22 SSH · 53 DNS · 80 HTTP · 443 HTTPS</span>.</li>
<li><b>Default accounts:</b> مثل guest و administrator، كلمتها أحيانًا معروفة أو فاضية.</li>
<li><b>Least privilege:</b> المستخدم ما يشتغل دايمًا بصلاحيات admin.</li>
<li><b>Updates:</b> ننزل الـ security patches، وإلا نطيح في هجمات معروفة.</li>
<li><b>Logging:</b> نسجل استخدام admin، الدخول والخروج، فشل الدخول، تغييرات النظام.</li></ul>`,
ex:`جهاز جديد يجي بحساب اسمه admin وكلمته admin. مثل باب بيت جديد مفتاحه معلق عليه. أول شي تغيرينه.`,
q:'تغيير أو تعطيل حساب guest اللي يجي مع النظام. هذا أي طريقة؟',o:['Perform updates','Alter default accounts','Remove unnecessary software','Turn on logging'],a:1,
w:'Alter default accounts: guest و administrator.'},

{h:'Anti-malware و Software firewalls',s:'Slide 13 – 15',
b:`<ul><li>الـ malware يعطل أنظمة، يسرق بيانات، يبتز المستخدمين، يجمع معلومات.</li>
<li><b>Anti-malware</b> يكتشف مثل الـ IDS: بـ <b>signature</b> أو <b>anomaly</b>. يعتمد على الـ signatures أكثر.</li>
<li>اكتشاف الـ anomaly في الـ anti-malware اسمه <b>heuristics</b>.</li>
<li>يكتشف بطريقتين: يلقط في الوقت الحقيقي، أو يسوي scan للملفات والـ processes.</li></ul>
<p><b>Software firewalls:</b> طبقة إضافية على كل جهاز، تقدر تسوي packet filtering و stateful inspection، من اللي تجي مع Windows و OS X لين نسخ الشركات.</p>`,
q:'اكتشاف الـ anomaly في الـ anti-malware اسمه؟',o:['signatures','heuristics','hardening','bounds checking'],a:1,
w:'heuristics.'},

{h:'ثغرات البرمجة',s:'Slide 16 – 17',
b:`<p>ثغرات معروفة تسبب مشاكل أمنية:</p>
<ul><li>Buffer overflows</li><li>Race conditions</li><li>Input validation attacks</li><li>Authentication attacks</li><li>Authorization attacks</li><li>Cryptographic attacks</li></ul>
<div class="note">Input validation attacks مذكورة في القائمة بس ما في سلايد يشرحها.</div>`,
q:'أي واحد من هذول من ثغرات البرمجة في السلايد؟',o:['Race conditions','Rally point','DMZ','Tailgating'],a:0,
w:'Buffer overflows, Race conditions, Input validation, Authentication, Authorization, Cryptographic attacks.'},

{h:'Buffer Overflow',s:'Slide 18',
b:`<ul><li>اسمها كذلك <b>buffer overruns</b>. تصير لما ما نحسب حجم البيانات اللي تدخل صح.</li>
<li>نحجز مكان لكمية محددة، ولو ما حطينا حد (<b>bounds checking</b>) ممكن يجي 1000 حرف ونحن حاجزين <b>50</b>.</li>
<li>الـ <b>950</b> الزايدة تنكتب فوق أماكن ثانية في الذاكرة يستخدمها برنامج ثاني أو نظام التشغيل.</li></ul>`,
ex:`كوب يتسع 50 مل، وصبيتي فيه 1000. الزايد يفيض على الطاولة ويخرب الأوراق اللي جنبه. الـ bounds checking إنش توقفين الصب لما يمتلي.`,
q:'وش اللي يمنع الـ buffer overflow حسب السلايد؟',o:['bounds checking','encryption','backup','VPN'],a:0,
w:'نحط حد للبيانات اللي تدخل: bounds checking.'},

{h:'Race Conditions',s:'Slide 19 – 21',
b:`<ul><li>أكثر من process يتشاركون مورد واحد، والنتيجة الصح تعتمد على <b>ترتيب أو توقيت</b> العمليات.</li></ul>
<p><b>مثال الـ ATM:</b> الرصيد 100$. User 1 يسحب 20$ (يشيك 100، يسحب، يحدث 80). في نفس الوقت User 2 يسحب 30$ (شاف 100 بعد، فيحدث 70).</p>
<ul><li>انسجل <b>70$</b>، والمفروض <b>50$</b>.</li>
<li>صعب نكتشفها لأنها صعب تتكرر. ونتجنبها لو تعاملنا مع الموارد بحذر بدون الاعتماد على التوقيت.</li></ul>`,
ex:`علبة فيها 10 حبات شوكولاتة. أنتِ وأختش شفتوها في نفس اللحظة. أنتِ اخذتي 2 وكتبتي «باقي 8»، وهي اخذت 3 وكتبت «باقي 7». المكتوب 7 والحقيقي 5.`,
q:'في مثال الـ ATM، كم المفروض يكون الرصيد؟',o:['70$','80$','50$','100$'],a:2,
w:'100 − 20 − 30 = 50. بس بسبب الـ race condition انسجل 70.'},

{h:'Authentication attacks',s:'Slide 22',
b:`<ul><li>نستخدم طرق authentication قوية، مثل كلمات مرور قوية.</li>
<li><span class="en">hellobob</span> (8 حروف small): ينكسر في <b>ثواني</b>.</li>
<li><span class="en">H3lloBob!</span> (كبير وصغير ورقم ورمز): أكثر من <b>سنتين</b>.</li>
<li>والتطبيقات ما تستخدم <b>hard-coded passwords</b> (كلمات مدمجة ما تتغير).</li></ul>`,
q:'كلمة مدمجة داخل التطبيق وما تتغير اسمها؟',o:['hard-coded password','default account','hash','token'],a:0,
w:'hard-coded passwords، والسلايد يقول التطبيقات ما تستخدمها.'},

{h:'Authorization و Cryptography attacks',s:'Slide 23 – 24',
b:`<ul><li><b>Authorization:</b> نطبق least privilege للمستخدمين ولشغل البرنامج الداخلي. لو ما سوينا، نفتح باب للهجوم.</li>
<li><b>Cryptography:</b> التشفير سهل ينحط <b>بشكل سيء</b>، وهذا يعطي <b>إحساس كاذب بالأمان</b>.</li>
<li>أشهر الخوارزميات: <b>AES</b> و <b>RSA</b>، لأنها صمدت مع الوقت.</li></ul>`,
ex:`قفل غالي بس ركبتيه غلط على الباب. تحسين إنش آمنة، والباب ينفتح بدفة.`,
q:'وش الخطر لو حطينا التشفير بشكل سيء؟',o:['البرنامج يبطأ بس','إحساس كاذب بالأمان','ما في خطر','الـ hash يتغير'],a:1,
w:'السلايد: التشفير المنحط بشكل سيء يعطي false sense of security.'}
],
rc:[
['وش هو الـ attack surface؟ ووش يسوي الـ hardening؟','مجموع الطرق اللي ينهاجم منها النظام. الـ hardening يقللها.'],
['الست طرق للـ hardening؟','نشيل البرامج الزايدة · نشيل الخدمات الزايدة · نغير الـ default accounts · least privilege · updates · logging and auditing'],
['Ports: 22 و 53 و 80 و 443؟','22 SSH · 53 DNS · 80 HTTP · 443 HTTPS'],
['الاسم الثاني للـ anomaly في الـ anti-malware؟','heuristics'],
['اشرحي الـ buffer overflow بمثال السلايد.','حاجزين 50 وجا 1000 بدون bounds checking، فالـ 950 الزايدة تنكتب فوق ذاكرة ثانية.'],
['وش هي الـ race condition؟ ومثال الـ ATM؟','processes يتشاركون مورد والنتيجة تعتمد على التوقيت. 100 − 20 − 30: انسجل 70 والصح 50.'],
['hellobob و H3lloBob! كم ياخذون؟','hellobob: ثواني. H3lloBob!: أكثر من سنتين.'],
['أشهر خوارزميتين وليش؟','AES و RSA، لأنها صمدت مع الوقت بدون اختراق خطير.']
]});

LEC.push({id:'l10',no:10,t:'Mobile, Embedded, and IoT Security',ar:'التلفونات والأجهزة اللي ننسى أمنها',
ch:[
{h:'ثلاث أنواع أجهزة',s:'Slide 3 – 4',
b:`<ul><li><b>Mobile:</b> تلفونات، tablets، smartwatches.</li>
<li><b>IoT devices</b> (مثل الكاميرات والأجهزة الطبية): أي جهاز متصل بالإنترنت وما يشغل نظام تشغيل desktop كامل.</li>
<li><b>Embedded devices:</b> كمبيوترات تشتغل <b>داخل جهاز ثاني</b>، مثل الـ controller في السيارة.</li>
<li>كثير ما ننتبه لأمنها. لو انخترقت: يسرق الصور، يسبب انقطاع كهربا، أو يزيد جرعة مضخة الأنسولين.</li></ul>`,
ex:`الكاميرا اللي تشوفينها من تطبيق في الجوال = IoT. الكمبيوتر الصغير اللي داخل الغسالة ويتحكم في البرنامج = embedded.`,
q:'الـ controller اللي داخل السيارة من أي نوع؟',o:['Mobile','Embedded','IoT','Desktop'],a:1,
w:'كمبيوتر داخل جهاز ثاني = Embedded.'},

{h:'Mobile Security و MDM',s:'Slide 5 – 6',
b:`<ul><li>التلفونات عندها hardware قوي ومتصلة بشبكة طول الوقت، ونسوي فيها أغلب شغل الكمبيوتر.</li></ul>
<p><b>Mobile Device Management:</b> إدارة مركزية تخلينا:</p>
<ul><li>نصلح الثغرات ونرقي البرامج تلقائيًا.</li><li>نجبر المستخدمين يغيرون كلمة المرور كل فترة.</li><li>ننظم ونتتبع البرامج المثبتة.</li>
<li><b>Remotely wipe:</b> نمسح الجهاز عن بعد، كامل أو بيانات الشركة بس، أو نعطله كامل.</li></ul>`,
ex:`مثل لو جوالش ضاع وتقدرين من جهاز ثاني تمسحين كل اللي فيه قبل لا أحد يشوفه.`,
q:'موظف ضيّع تلفون الشغل، والشركة تبي تمسح بياناتها بس وتخلي صوره الشخصية. هذا؟',o:['Jailbreaking','Remote wipe لبيانات الشركة','Denial-of-sleep','Disable device'],a:1,
w:'الـ MDM يقدر يمسح بيانات الشركة بس، أو الجهاز كامل، أو يعطله.'},

{h:'Jailbreaking',s:'Slide 7',
b:`<ul><li>نعدل الجهاز عشان نشيل القيود اللي حطتها الشركة المصنعة.</li>
<li>عشان نفتح خصائص مثل الـ administrative access، ونثبت تطبيقات ما وافقت عليها الشركة.</li>
<li>الـ jailbreak الدائم يفتح <b>فتحة دائمة لين الـ kernel</b> (قلب نظام التشغيل).</li>
<li>فيصير الجهاز مفتوح للتطبيقات الخبيثة والهجمات.</li></ul>`,
ex:`مثل إنش تكسرين قفل باب العمارة عشان تدخلين بسهولة. صار سهل لش، وسهل لأي أحد ثاني بعد.`,
q:'ليش الـ jailbreak خطير حسب السلايد؟',o:['يبطئ البطارية بس','يفتح فتحة دائمة لين الـ kernel','يمسح الصور','يوقف الإنترنت'],a:1,
w:'الفتحة الدائمة للـ kernel تخلي الجهاز مفتوح للتطبيقات الخبيثة.'},

{h:'Malicious apps و Updates',s:'Slide 8 – 9',
b:`<ul><li>التطبيقات تطلب صلاحيات واجد: معلومات حساسة، تطبيقات ثانية، الإيميل، الشبكة.</li>
<li>التنزيل من المتجر الرسمي <b>ليس ضمان</b> إنش آمنة.</li>
<li><b>Updates:</b> نعتمد على الشركة المصنعة، بس التحديثات ما تجي دايمًا في وقتها أو ما تجي أبدًا.</li>
<li>غالبًا الشركة تحدث الجهاز <b>سنتين أو ثلاث</b>، وبعدها نادر، لأن بيع جهاز جديد أربح.</li>
<li>التطبيقات نفس المشكلة: ما في ضمان صاحبها يحدثها.</li></ul>`,
ex:`تطبيق كشاف يطلب يوصل لجهات الاتصال والرسايل. ليش كشاف يحتاج رسايلش؟`,
q:'حسب السلايد، الشركة المصنعة غالبًا تحدث التلفون كم؟',o:['للأبد','سنتين أو ثلاث','شهر واحد','عشر سنين'],a:1,
w:'سنتين أو ثلاث بانتظام، وبعدها نادر أو أبدًا.'},

{h:'Embedded devices',s:'Slide 10 – 12',
b:`<p>كمبيوتر داخل جهاز ثاني، غالبًا يسوي وظيفة وحدة. وين نلقاه:</p>
<ul><li><b>Industrial Control Systems</b> و SCADA.</li><li><b>Medical Devices:</b> pacemakers ومضخات الأنسولين.</li><li><b>Cars:</b> نظام الـ airbag وحساسات التصادم.</li></ul>
<p><b>ترقيتها صعبة:</b> غالبًا ما تكون على شبكة فما نحدثها تلقائيًا، والـ hardware متوقع يعيش طول عمر الجهاز.</p>
<p><b>Physical Impacts:</b> حمايتها قليلة، ولو انخترقت التأثير ضخم على سلامة الناس. تتحكم في الكهربا والماي والتدفئة، فصارت هدف للهاكرز.</p>`,
q:'ليش صعب نحدث الـ embedded devices تلقائيًا؟',o:['لأنها غالبًا ما تكون على شبكة','لأنها رخيصة','لأنها تستخدم WPA3','لأنها ما فيها كمبيوتر'],a:0,
w:'غالبًا ما تكون متصلة بشبكة، فما توصلها التحديثات تلقائيًا.'},

{h:'IoT و Lack of Transparency',s:'Slide 13 – 16',
b:`<ul><li>الـ IoT دخل حتى في المحمصة والثلاجة. أمثلة: <b>Surveillance Cameras</b> (مليانة ثغرات)، و <b>smart locks</b>.</li>
<li>Use cases: Home automation, Wearables, Healthcare, Connected cars, Smart city, Smart warehouses.</li>
<li><b>Lack of Transparency:</b> ما تعرفين بالضبط وش يسوي الجهاز ومع منو يتواصل.</li></ul>
<p>كيف نعرف؟ نوصله بـ <b>VPN</b> نعزله، أو نجبره يمر من <b>choke point</b>، أو نستخدم أداة <b>نتنصت</b> فيها.</p>
<p><b>Vulnerabilities:</b> poor access control · ما في patches منتظمة · المستخدمين ما يحدثون · التحديثات تختفي للأجهزة القديمة · حماية ضعيفة من الهجوم الفيزيائي (chip أو موجات راديو).</p>`,
ex:`كاميرا رخيصة في البيت ترسل بيانات لمكان ما تعرفينه. هذي مشكلة الـ transparency.`,
q:'وحدة من طرق معرفة وش يسوي جهاز IoT حسب السلايد:',o:['نجبره يمر من choke point نراقبه','نطفيه للأبد','نسوي له jailbreak','نغير لونه'],a:0,
w:'VPN نعزله، أو choke point، أو أداة نتنصت فيها.'},

{h:'هجمات الـ IoT',s:'Slide 17',
b:`<ul><li><b>Denial-of-service (DoS):</b> قدرتها على المعالجة محدودة، فـ traffic مزيف يخليها ما ترد على الطلبات الحقيقية.</li>
<li><b>Denial-of-sleep (DoSL):</b> الحساسات تشتغل ببطارية وتحافظ عليها بالـ sleep mode. الهجوم يستنزف البطارية فيتعطل الحساس.</li>
<li><b>Physical intrusion:</b> لو الجهاز انسرق، المهاجم يعبث بالقطع.</li></ul>`,
ex:`Denial-of-sleep مثل واحد يصحيش كل خمس دقايق طول الليل. الصبح ما فيش طاقة لشي.`,
q:'هجوم يخلي الحساس ما ينام لين تخلص بطاريته. هذا؟',o:['DoS','Denial-of-sleep (DoSL)','Jailbreaking','Physical intrusion'],a:1,
w:'DoSL يستنزف البطارية بمنع الـ sleep mode.'},

{h:'الفرق بين Embedded و IoT',s:'Slide 18',
b:`<table class="t"><tr><th></th><th>Embedded</th><th>IoT</th></tr>
<tr><td>مع الإنسان</td><td>غالبًا ما تتعامل مع شخص بانتظام، واجهتها بسيطة (تشغيل، إطفاء)</td><td colspan="1">الاثنين غالبًا داخل جهاز ثاني له واجهة</td></tr>
<tr><td>الإنترنت</td><td>عادةً <b>ما تتصل</b> بالإنترنت (بعضها شبكات داخلية مثل السيارة)</td><td><b>متصلة</b> بالإنترنت</td></tr></table>
<div class="note">بعض الناس يقولون: لو عطينا جهاز embedded اتصال بالإنترنت، يصير IoT.</div>`,
q:'وش الفرق الأوضح بين Embedded و IoT؟',o:['IoT متصل بالإنترنت، و Embedded عادةً لا','Embedded أكبر حجمًا','IoT ما فيه كمبيوتر','ما في فرق'],a:0,
w:'الإنترنت هو الفرق الأساسي في السلايد.'}
],
rc:[
['عرّفي IoT و Embedded.','IoT: جهاز متصل بالإنترنت وما يشغل نظام desktop كامل. Embedded: كمبيوتر داخل جهاز ثاني.'],
['وش يقدر يسوي الـ MDM؟','تحديث تلقائي، إجبار تغيير كلمة المرور، تتبع البرامج، remote wipe كامل أو جزئي، أو تعطيل.'],
['وش هو الـ jailbreaking وليش خطير؟','نشيل قيود الشركة المصنعة. يفتح فتحة دائمة للـ kernel فيصير الجهاز مفتوح للهجمات.'],
['مشكلة التحديثات في التلفونات؟','الشركة تحدث سنتين أو ثلاث بس، والتطبيقات ما في ضمان تتحدث.'],
['أمثلة على الـ embedded؟','Industrial Control Systems/SCADA، الأجهزة الطبية (pacemakers، مضخات الأنسولين)، الـ airbag في السيارة.'],
['ثلاث طرق نعرف فيها وش يسوي جهاز IoT؟','VPN نعزله · choke point نراقبه · أداة نتنصت فيها.'],
['هجمات الـ IoT الثلاث؟','DoS · Denial-of-sleep (DoSL) · Physical intrusion']
]});

LEC.push({id:'labs',lab:true,t:'Labs 6 · 9 · 10 · 11',ar:'التشفير، كشف الـ phishing، الـ firewall، الـ policies والـ backup',
ch:[
{h:'Lab 6: نوعين من الـ ciphers',s:'Lab 6 · Part 1',
b:`<ul><li><b>Substitution Ciphers:</b> نبدل كل حرف بحرف ثاني: <b>Caesar</b> و <b>Vigenère</b>.</li>
<li><b>Transposition Ciphers:</b> نخلي نفس الحروف بس نخربط ترتيبها: <b>Rail Fence</b> و <b>Route</b>.</li></ul>`,
ex:`Substitution مثل إنش تكتبين كل حرف برمز ثاني. Transposition مثل إنش تخلطين ترتيب الحروف، مثل «MUSCAT» تصير «MAUCTS»: نفس الحروف بس مخربطة.`,
q:'Rail Fence من أي نوع؟',o:['Substitution','Transposition','Asymmetric','Hash'],a:1,
w:'Rail Fence و Route يخربطون الترتيب = Transposition. Caesar و Vigenère يبدلون الحروف = Substitution.'},

{h:'Caesar Cipher',s:'Lab 6 · Part 1',
b:`<p><b>monoalphabetic substitution:</b> كل حرف ينزاح عدد ثابت <b>K</b> (من 1 لين 25).</p>
<ul><li>نحول الحروف أرقام: <span class="en">A=0, B=1, … Z=25</span>.</li>
<li>التشفير: <span class="en">E(x) = (x + K) mod 26</span></li>
<li>فك التشفير: <span class="en">D(c) = (c − K) mod 26</span></li></ul>
<p>مثال الملف: <span class="en">SECRET</span> و K=3 ← <span class="en">VHFUHW</span>. (S بعدها بثلاث V، و E بعدها بثلاث H...)</p>
<div class="note">الـ mod 26 يعني لو عديتي Z ترجعين من A. مثلًا Y + 3 = B.</div>`,
ex:`مثل ساعة الحائط: بعد 12 ترجع 1. والأبجدية بعد Z ترجع A.`,
q:'شفري <span class="en">CRYPTO</span> بـ Caesar و K=7:',o:['<span class="en">JYFWAV</span>','<span class="en">FUBSWR</span>','<span class="en">JYFXAV</span>','<span class="en">VHFUHW</span>'],a:0,
w:'C+7=J، R+7=Y، Y+7=F (لفت بعد Z)، P+7=W، T+7=A (لفت)، O+7=V. الجواب JYFWAV.'},

{h:'Vigenère Cipher',s:'Lab 6 · Part 1',
b:`<p><b>polyalphabetic substitution:</b> نستخدم <b>keyword</b>، وكل حرف منه يحدد إزاحة الحرف اللي قباله.</p>
<ol><li>نختار keyword.</li><li>نكرره لين يصير بطول الرسالة.</li><li>نجمع رقم حرف الرسالة مع رقم حرف الـ key (أو نستخدم Vigenère square).</li></ol>
<ul><li>التشفير: <span class="en">E(i) = (Pi + Ki) mod 26</span></li><li>فك التشفير: <span class="en">D(i) = (Ci − Ki) mod 26</span></li></ul>
<p>مثال الملف: <span class="en">SECRET</span> و key <span class="en">WORD</span> (يتكرر WORDWO) ← <span class="en">OSTUAH</span>.</p>`,
ex:`Caesar مثل إنش تمشين نفس عدد الخطوات كل مرة. Vigenère مثل إن كل حرف له عدد خطوات مختلف حسب الكلمة السرية.`,
q:'وش الفرق بين Caesar و Vigenère؟',o:['Caesar إزاحة ثابتة، Vigenère الإزاحة تتغير حسب الـ keyword','Vigenère transposition','Caesar يستخدم مفتاحين','ما في فرق'],a:0,
w:'Caesar = monoalphabetic (K ثابت). Vigenère = polyalphabetic (keyword).'},

{h:'Rail Fence Cipher',s:'Lab 6 · Part 2',
b:`<p>اسمه كذلك <b>zig-zag cipher</b>.</p>
<ol><li>نحدد العمق (عدد الصفوف).</li><li>نكتب الحروف مايل نازل وطالع على الصفوف.</li><li>نقرا صف صف من فوق لتحت: هذا الـ ciphertext.</li></ol>
<p>مثال: <span class="en">MUSCAT</span> بعمق 3:</p>
<p class="en" style="font-family:monospace;font-size:18px;line-height:1.4;text-align:center">M . . . A .<br>. U . C . T<br>. . S . . .</p>
<p>نقرا: <span class="en">MA + UCT + S = MAUCTS</span>. ومثال ثاني: <span class="en">CIPHERTEXT</span> بعمق 3 ← <span class="en">CEXIHRETPT</span>.</p>`,
ex:`مثل لما تنزلين الدرج وتطلعينه: نازل، طالع، نازل. وبعدين تقرين كل طابق لحاله.`,
q:'<span class="en">MUSCAT</span> بـ Rail Fence عمق 3 يطلع:',o:['<span class="en">MAUCTS</span>','<span class="en">MSAUCT</span>','<span class="en">TACSUM</span>','<span class="en">MUCATS</span>'],a:0,
w:'الصف الأول M A، الثاني U C T، الثالث S. فـ MAUCTS.'},

{h:'Route Cipher',s:'Lab 6 · Part 2',
b:`<ol><li>نختار حجم الجدول (مثلًا 3 أعمدة و 4 صفوف) والطريق (مثلًا spiral للداخل مع عقارب الساعة من فوق يسار).</li>
<li>نكتب الرسالة أفقيًا صف صف، والأماكن الفاضية نعبيها بـ <b>X</b>.</li>
<li>نطلع الحروف حسب الطريق: هذا الـ ciphertext.</li></ol>
<p>Example 1: <span class="en">HIDETHEGOLD</span>، 3 أعمدة، spiral مع عقارب الساعة:</p>
<p class="en" style="font-family:monospace;font-size:18px;line-height:1.4;text-align:center">H I D<br>E T H<br>E G O<br>L D X</p>
<p>نلف: فوق <span class="en">HID</span> ← نازل يمين <span class="en">HOX</span> ← تحت لليسار <span class="en">DL</span> ← طالع يسار <span class="en">EE</span> ← الوسط <span class="en">TG</span> = <span class="en">HIDHOXDLEETG</span></p>`,
ex:`مثل لما تقشرين برتقالة بشكل دايري: تبدين من برا وتلفين لين توصلين الوسط.`,
q:'في الـ Route cipher، لو الجدول ما امتلى، وش نسوي في الأماكن الفاضية؟',o:['نخليها فاضية','نعبيها بحرف مثل X','نحذف صف','نكرر أول حرف'],a:1,
w:'نعبي الأماكن الفاضية بحرف مثل X، مثل HIDETHEGOLD صارت آخرها X.'},

{h:'Lab 9: Spot the Phishing',s:'Lab 9',
b:`<p>لكل إيميل أربع أسئلة:</p>
<ol><li><b>Sender Verification:</b> قارني الاسم الظاهر بالإيميل الحقيقي. الدومين صح ولا فيه غلط إملائي؟</li>
<li><b>Hyperlink Inspection:</b> وقفي الماوس على الرابط (لا تضغطين!). وين يودي فعلًا؟</li>
<li><b>Psychological Trigger:</b> أي شعور يستغل؟ <b>Urgency</b>، <b>Fear</b>، <b>Greed/Excitement</b>، أو <b>Authority</b>.</li>
<li><b>Final Verdict:</b> Legitimate ولا Phishing؟</li></ol>`,
ex:`مثل لما يجيش مسج «مبروك فزتي بجائزة، ادخلي الرابط خلال ساعة». تشيكين: منو المرسل؟ وين الرابط؟ ليش مستعجلين؟`,
q:'إيميل يقول «لو ما سويتي reset خلال ساعتين، حسابش بيتوقف». أي شعور يستغل؟',o:['Greed','Fear و Urgency','Authority بس','ما يستغل شي'],a:1,
w:'تهديد بإيقاف الحساب = Fear، ومهلة ساعتين = Urgency.'},

{h:'Lab 9: الإيميلات الثلاثة',s:'Lab 9',
b:`<ul><li><b>Email 1:</b> من <span class="en">security@micros0ft-login-update.com</span> (صفر بدل o)، والرابط <span class="en">login-microsoft-verify-portal.net</span>، ومهلة ساعتين. <b>Phishing</b> (Fear و Urgency).</li>
<li><b>Email 2:</b> من <span class="en">info@account.netflix.com</span>، فاتورة شهرية، والرابط <span class="en">netflix.com/youraccount</span>، وما في ضغط. <b>Legitimate</b>.</li>
<li><b>Email 3:</b> باسم المدير بس الإيميل <span class="en">gmail.com</span>، يطلب من متدرب يشتري Apple gift cards خلال 30 دقيقة وبسرية. <b>Phishing</b> (Spear Phishing / CEO Fraud: Authority و Urgency).</li></ul>`,
ex:`لو أحد كلمش باسم الدكتور من رقم غريب ويبي «خدمة مستعجلة وسرية»، هذي نفس حيلة Email 3.`,
q:'Email 3 (المدير من gmail يبي gift cards). وش الحكم؟',o:['Legitimate لأنه المدير','Phishing: Authority و Urgency','Legitimate لأن ما فيه رابط','ما نقدر نعرف'],a:1,
w:'الإيميل ليس إيميل الشركة، والطلب مستعجل وسري: Spear phishing / CEO Fraud.'},

{h:'Lab 10: Windows Firewall',s:'Lab 10',
b:`<p>الـ firewall يراقب ويفلتر الـ traffic حسب سياسات أمن. Windows Firewall فيه ثلاث <b>profiles</b>: <b>Domain</b>، <b>Private</b>، <b>Public</b>.</p>
<p><b>نشوف الحالة:</b> Start ← Windows Security ← Firewall &amp; network protection ← جنب كل profile «Firewall is on/off».</p>
<p><b>نمنع تطبيق:</b> Allow an app or feature through Firewall ← Change settings (تحتاج admin) ← نلقى التطبيق (مثل Google Chrome) ← نشيل صح Private و Public ← نفتحه: الاتصال ينمنع. نرجع الصح عشان نسمح له.</p>`,
ex:`مثل لما تمنعين تطبيق من استخدام البيانات في إعدادات الجوال: التطبيق موجود بس ما يقدر يوصل للإنترنت.`,
q:'كم profile في Windows Firewall، ووش هي؟',o:['اثنين: Home و Work','ثلاثة: Domain و Private و Public','واحد: Public','أربعة'],a:1,
w:'Domain و Private و Public.'},

{h:'Lab 10: Packet Tracer',s:'Lab 10',
b:`<p>الـ firewall يسوي واحد من ثلاث:</p>
<ul><li><b>Accept:</b> يسمح.</li><li><b>Reject:</b> يمنع ويرد بخطأ.</li><li><b>Drop:</b> يمنع بدون رد.</li></ul>
<p>في Server0 ← Desktop ← Firewall IPv4: نشغل الخدمة، ونحط <b>Deny ICMP</b> و <b>Allow IP</b> (remote IP 0.0.0.0 و wildcard mask 255.255.255.255).</p>
<p>النتيجة من PC2: <b>ping</b> للسيرفر ← ما في رد (ICMP ممنوع). <b>web browser</b> للسيرفر ← يفتح (IP مسموح).</p>`,
ex:`Reject مثل لما تدقين الباب وأحد يقول «لا، ما نفتح». Drop مثل لما تدقين وما أحد يرد أبدًا.`,
q:'منعنا ICMP وسمحنا IP. من PC2 سوينا ping للسيرفر. وش يصير؟',o:['ينجح','ما في رد','السيرفر يطفي','الصفحة تفتح'],a:1,
w:'الـ ping يستخدم ICMP، وهو ممنوع. أما المتصفح فيفتح لأن IP مسموح.'},

{h:'Lab 11 (الجزء الأول): Windows Local Security Policy',s:'Lab 11 · Part 1',
b:`<p>الهدف: نفرض password policy قوية، ونحط account lockout policy.</p>
<p>نكتب في البحث <b>local security policy</b> ← Open.</p>
<p><b>Part 1: Enforcing Strict Passwords</b> (Account Policies ← Password Policy):</p>
<ul><li><b>Minimum password length:</b> من 0 إلى <b>12</b>.</li><li><b>Password must meet complexity requirements:</b> Enabled.</li></ul>
<p><b>Part 2: Preventing Guessing Attacks</b> (Account Policies ← Account Lockout Policy):</p>
<ul><li><b>Account lockout threshold:</b> <b>3</b> محاولات غلط، ونوافق على أوقات الـ lockout المقترحة.</li></ul>`,
ex:`مثل الجوال لما تغلطين في الرمز كم مرة ويقفل عليش فترة. كذا اللي يخمن ما يقدر يجرب للأبد.`,
q:'الـ Account lockout threshold في اللاب كم؟',o:['3 محاولات غلط','12 محاولة','0','90 يوم'],a:0,
w:'3 محاولات غلط. أما 12 فهي الـ Minimum password length.'},

{h:'Lab 11 (الجزء الثاني): Windows Backup',s:'Lab 11 · Part 2',
b:`<p>Windows Backup يحمي البيانات لو خرب الـ hardware، أو صار malware، أو حذفنا بالغلط.</p>
<ul><li><b>File History:</b> حماية مستمرة، ينسخ مجلدات المستخدم (Documents، Desktop، Downloads) <b>كل ساعة</b> افتراضيًا.</li>
<li><b>System Image:</b> نسخة مطابقة <b>block-by-block</b> للقرص كامل: Windows والإعدادات والبرامج والملفات.</li></ul>
<p><b>Part A (File History):</b> نوصل hard drive خارجي ← Settings ← Update &amp; Security ← Backup ← Add a drive ← Automatically back up my files: On ← More options (التكرار من كل 15 دقيقة لين يومي، ومدة الاحتفاظ).</p>
<p><b>Part B (System Image):</b> Control Panel ← System and Security ← Backup and Restore (Windows 7) ← Create a system image ← نختار المكان ← الـ drives (System Reserved و C:) ← Start backup.</p>`,
ex:`File History مثل نسخ صور الجوال كل شوي. System Image مثل إنش تصورين الجوال كله بكل تطبيقاته وإعداداته عشان ترجعينه بالضبط.`,
q:'أبي نسخة كاملة من الجهاز (Windows والبرامج والإعدادات). أي واحد؟',o:['File History','System Image','Account lockout','Firewall'],a:1,
w:'System Image نسخة block-by-block للقرص كامل. File History للملفات كل ساعة.'}
],
rc:[
['Substitution ولا Transposition: Caesar، Vigenère، Rail Fence، Route؟','Substitution: Caesar و Vigenère. Transposition: Rail Fence و Route.'],
['معادلة Caesar للتشفير وفكه؟','E(x) = (x + K) mod 26 · D(c) = (c − K) mod 26'],
['SECRET بـ Caesar و K=3؟','VHFUHW'],
['SECRET بـ Vigenère و key WORD؟','OSTUAH'],
['MUSCAT بـ Rail Fence عمق 3؟','MAUCTS'],
['HIDETHEGOLD بـ Route (3 أعمدة، spiral مع عقارب الساعة)؟','HIDHOXDLEETG'],
['الأسئلة الأربعة في Lab 9؟','Sender Verification · Hyperlink Inspection · Psychological Trigger · Final Verdict'],
['المشاعر الأربعة اللي يستغلها الـ phishing؟','Urgency · Fear · Greed/Excitement · Authority'],
['الفرق بين Accept و Reject و Drop؟','Accept يسمح · Reject يمنع ويرد بخطأ · Drop يمنع بدون رد'],
['في Lab 11 الجزء الأول: الطول الأدنى والـ threshold؟','Minimum password length = 12، complexity = Enabled، lockout threshold = 3.'],
['الفرق بين File History و System Image؟','File History: مجلدات المستخدم كل ساعة. System Image: نسخة block-by-block للقرص كامل.']
]});

return LEC; })();
// English text for the InfoSec questions (question + options) and recall-card questions.
// Options are in the same order as quiz.js before shuffling. Explanations and answers stay in Arabic.
window.SECQ_EN = {
l3: { q: [
 ["The manager said: \"Sara can view the sales files only.\" What is this?", ["Authorization", "Access Control", "ACL"]],
 ["The receptionist can see all employees' salaries, even though the job doesn't need it. This is:", ["Correct Implementation", "A violation of Least Privilege", "Normal, no problem"]],
 ["Which component answers the question \"What are you allowed to do?\"", ["Identification", "Authentication", "Authorization", "Audit"]],
 ["An employee's contract ended, so we disabled their account. Which function?", ["Deny", "Revoke", "Limit", "Allow"]],
 ["Tariq wants the project file private: only he can read, write and execute, and Amal and all other employees have no access. Which permission?", ['<span class="en">rwx rwx rwx</span>', '<span class="en">rwx --- ---</span>', '<span class="en">r-x r-x r-x</span>', '<span class="en">rwx r-x ---</span>']],
 ["Which port does SSH use?", ["21", "143", "22", "20"]],
 ["Tariq has his bank account open in one tab. In another tab, a malicious gaming site sent a hidden request to the bank to transfer money. The bank executed it because the session was active. What is the attack?", ["Clickjacking", "CSRF", "SQL Injection", "Man-in-the-Middle"]],
 ["Amal clicked a Claim Prize button, but a hidden layer on top of it was linked to Delete Account at the bank. What is the other name for this attack?", ["Pretexting", "user interface redressing", "Phishing", "Denial of Service"]],
 ["Tariq is an Engineer. He tried to log in at 11 PM from his phone in a coffee shop and was denied because the time and device don't match the rules. Which model?", ["DAC", "RBAC", "MAC", "ABAC"]],
 ["In Bell-LaPadula, a user with Secret clearance wants to write to an Unclassified file. What is the ruling?", ["Allowed", "Denied: No Write Down", "Denied: No Read Up", "Denied: No Write Up"]],
 ["Ahmed is a consultant who opened confidential information for Bank A, so the system blocked him from competitor Bank B. Which model?", ["Bell-LaPadula", "Biba", "Brewer and Nash", "RBAC"]]
], r: [
 "What is the difference between Authorization and Access Control?",
 "Define the Principle of Least Privilege.",
 "Put in order: Audit, Authorization, Identification, Authentication",
 "What is the difference between Deny and Revoke?",
 "What does rwx r-x --- mean?",
 "Port numbers: FTP, IMAP and SSH?",
 "When does a Confused deputy happen? And who is the deputy in CSRF?",
 "What is the other name for Clickjacking?",
 "Who decides in DAC, MAC, RBAC and ABAC?",
 "What are the rules of Bell-LaPadula and Biba?",
 "What does Brewer and Nash prevent?"
]},
l4: { q: [
 ["Which step comes after Identification, Authentication and Authorization?", ["Encryption", "Accountability", "Revoke", "Identification again"]],
 ["To know \"who performed the action and with what permission\", Accountability depends on:", ["identification, authentication and access control", "the antivirus only", "the backup", "the firewall only"]],
 ["An employee says \"I didn't delete the file\", but the logs prove it was them. Which benefit is this?", ["Deterrence", "Nonrepudiation", "Admissibility of records", "Redundancy"]],
 ["According to the slide, what creates deterrence?", ["The attacker knowing nothing about the system", "The attacker's certainty of getting caught", "The system being fast", "The files being encrypted only"]],
 ["A device rejected the traffic coming from the attack source. This is:", ["IDS", "IPS", "Logging", "Audit"]],
 ["For digital forensics evidence to be accepted in court, we must have:", ["a documented chain of custody", "a strong password", "a daily backup", "a VPN"]],
 ["In the scenario, what proved that the logs were not changed?", ["The firewall", "The hash function", "The VPN", "The badge"]],
 ["Which of these does the slide mention as an example of something we audit?", ["Software licensing", "Screen color", "Internet speed", "Number of employees"]],
 ["Why do we call Logging reactive?", ["Because it stops the attack before it happens", "Because we see what happened after it happens", "Because it encrypts the data", "Because users edit it"]]
], r: [
 "What does Accountability mean?",
 "List the four benefits of Accountability.",
 "How do we achieve Nonrepudiation? (3 ways)",
 "What is a Hash function?",
 "What is the difference between IDS and IPS?",
 "What do we need for forensics evidence to be accepted in court?",
 "Two examples of things we audit.",
 "Why is Logging a reactive tool? And who can access the logs?"
]},
l5: { q: [
 ["According to the slide, where do we rely on cryptography?", ["Only in the military", "In phones, email and online shopping", "Only in banks", "We don't use it every day"]],
 ["A hacker captured \"x89!pQ#z\" and is trying to break it without the decryption key. This is:", ["Decryption", "Cryptanalysis", "Encryption", "Cryptology"]],
 ["We want to make sure a file was not changed. Which tool?", ["Encryption", "Hash functions", "Digital certificates", "VPN"]],
 ["When can we read the ciphertext?", ["Right away", "After decrypting it with the key", "If we make the font bigger", "It can never be read"]],
 ["What is the main problem with symmetric encryption?", ["It is very slow", "key exchange", "It uses two keys", "It doesn't encrypt files"]],
 ["Khalid wants to send a secret message to Fatima, and only Fatima should read it. Which key does he encrypt with?", ["Khalid's Private Key", "Fatima's Public Key", "Fatima's Private Key", "Khalid's Public Key"]],
 ["Khalid wants to add a digital signature so Fatima can be sure the message is from him. Which key does he sign with?", ["Fatima's Public Key", "Khalid's Public Key", "Khalid's Private Key", "Fatima's Private Key"]],
 ["What type is RSA?", ["Symmetric", "Asymmetric", "Hash function", "Firewall"]],
 ["The receiver hashed the message and the result was different from the hash that came with it. What does this mean?", ["The message was not changed", "The message was modified", "The key was lost", "We must encrypt it again"]],
 ["The sender encrypts the hash with which key to produce the digital signature?", ["The sender's public key", "The sender's private key", "The receiver's public key", "No key is needed"]],
 ["Who signs the certificate?", ["The user themselves", "Certificate Authority (CA)", "The firewall", "Any website"]]
], r: [
 "What is the difference between Cryptanalysis and Cryptology?",
 "The four goals and the tool for each one?",
 "What is the difference between symmetric and asymmetric?",
 "DES, 3DES and AES: their numbers?",
 "Which key do I encrypt with for someone? And which key do I sign with?",
 "What is RSA and where is it used?",
 "The other name for hash functions? And examples?",
 "The steps of a digital signature?",
 "What is a certificate?"
]},
l6: { q: [
 ["Encryption, in relation to OPSEC, is:", ["The whole process", "A small part of the process", "Not related", "A replacement for it"]],
 ["What is the second step in the OPSEC process?", ["Assessment of risks", "Analysis of threats", "Application of countermeasures", "Analysis of vulnerabilities"]],
 ["For a software company, what is the critical information according to the slide?", ["The list of employees", "The source code", "The logo color", "The company address"]],
 ["In the source code example, who are the main threats?", ["New employees and customers", "Attackers and competitors", "The government", "There is no threat"]],
 ["\"Anyone can access the code and change it without special permission.\" Is this a threat or a vulnerability?", ["Threat", "Vulnerability", "Risk", "Countermeasure"]],
 ["We have a threat, but no vulnerability that matches it. What is the situation?", ["High risk", "We have no risk", "We must stop work", "A new vulnerability"]],
 ["In the source code example, what did we work on to reduce the risk?", ["The threat", "The vulnerability", "We deleted the code", "We did nothing"]],
 ["\"The employee noticed they were connected to an unsecured public Wi-Fi.\" Which step is this?", ["Analysis of threats", "Analysis of vulnerabilities", "Assessment of risks", "Application of countermeasures"]],
 ["Haas' First law \"Know the Threat\" matches which step?", ["First: Identification", "Second: Analysis of threats", "Fourth: Assessment of risks", "Fifth: Countermeasures"]],
 ["According to the slide, which of these is a sign that the house is empty?", ["Mail piling up in the mailbox", "The door is locked", "The internet is on", "The AC is off"]]
], r: [
 "List the five OPSEC steps in order.",
 "Which step may be the most important?",
 "What is the difference between a threat and a vulnerability?",
 "What do we need to have a risk?",
 "To reduce the risk, do we have to reduce both?",
 "What is the countermeasure in the coffee shop scenario?",
 "The three Haas' Laws?"
]},
l7: { q: [
 ["An employee clicked a malicious link because they didn't know it was dangerous. This behavior is:", ["maliciously", "ignorance", "innocently only", "Not related to security"]],
 ["According to the slide, what can cancel all layers of security?", ["A DDoS attack", "One click from a user", "A power outage", "A system update"]],
 ["A hospital handles patient data. Which law?", ["PCI-DSS", "FERPA", "HIPAA", "SSL"]],
 ["What did companies that do annual training only find?", ["Employees became experts", "People forget quickly and their behavior doesn't change", "Attacks stopped", "No difference"]],
 ['Does <span class="en">Pass1</span> follow the rules?', ["Yes", "No: fewer than 8 characters and no symbol", "No: no number", "No: no capital letter"]],
 ["In the slide's story, where did the attacker start to reach the company?", ["From the firewall", "From a breach of a forum database", "From a stolen laptop", "From the Wi-Fi"]],
 ["An attacker called saying he is a coworker's brother, mentioned names and details, and asked for information. This is:", ["Tailgating", "Pretexting", "Phishing", "Malware"]],
 ["An email to a specific employee, in her manager's name, after the attacker gathered information about the company. This is:", ["Regular Phishing", "Spear phishing", "Tailgating", "Pretexting by phone"]],
 ["What is the other name for Tailgating?", ["Piggybacking", "Baiting", "Spoofing", "Pretexting"]],
 ["According to the slide, which of these is a common source of malware?", ["Shortened links like bit.ly", "Official updates", "The firewall", "The backup"]]
], r: [
 "The three ways people may behave wrongly?",
 "Why do we say the human is the weakest link?",
 "What are PCI-DSS, HIPAA and FERPA for?",
 "Password strength rules? And expiration?",
 "What is the risk of password syncing?",
 "What is the difference between Phishing and Spear phishing?",
 "What is Pretexting?",
 "What is the other name for Tailgating? And why does it happen?",
 "Types of malware?"
]},
l8: { q: [
 ["According to the slide, what do we reduce before installing technical security devices?", ["The number of employees", "single points of failure", "Passwords", "The backups"]],
 ["What is the main benefit of segmentation if a breach happens?", ["It speeds up the internet", "The breach stays in the same subnet", "It removes the need for a firewall", "It encrypts the data"]],
 ["A company switched to another ISP during a DDoS attack. This is an example of:", ["Choke point", "Redundancy", "Segmentation", "DMZ"]],
 ["Where exactly is the firewall placed?", ["Inside every file", "On the border where the level of trust changes", "In the backup", "On the user's device only"]],
 ["Which firewall inspects the payload (the packet content)?", ["Packet Filtering", "Stateful", "Deep packet inspection (DPI)", "Personal"]],
 ["Which device belongs in the DMZ?", ["Web server", "The accountant's computer", "The payroll database", "The manager's laptop"]],
 ["A new attack has no signature yet. Who detects it?", ["Signature-Based", "Anomaly-Based", "No one", "The backup"]],
 ["A Wi-Fi named Cafe_WiFi_Free disguised as the cafe's network, but set up by an attacker. This is:", ["Public Hotspot", "Rogue Access Point", "WPA3", "VPN"]],
 ["According to the slide, malware is what type of disaster?", ["Natural", "Man-made", "Not a disaster", "Physical control"]],
 ["What is the safe place where people gather during an evacuation called?", ["DMZ", "rally point", "choke point", "subnet"]],
 ["Which backup copies what changed since the last full or the last incremental?", ["Full", "Differential", "Incremental", "Copy"]],
 ["Order the priority in physical security:", ["Equipment, then Data, then People", "People, then Data, then Equipment", "Data, then People, then Equipment", "All equally important"]]
], r: [
 "What does segmentation do?",
 "What is the difference between a choke point and redundancy?",
 "What is the difference between Packet filtering, Stateful, DPI and Proxy?",
 "What is the DMZ?",
 "HIDS and NIDS? Signature and Anomaly?",
 "What is the difference between a Public Hotspot and a Rogue AP? And WPA3 and WPA2?",
 "Three things a VPN does?",
 "What is the difference between BCP and DRP?",
 "The three types of physical controls?",
 "Differential or Incremental: which one is from the last full only?"
]},
l9: { q: [
 ["According to the slide, what happens if we don't protect the operating system?", ["No problem", "We don't have a foundation for strong security", "Applications become faster", "The firewall is enough"]],
 ["What is the name for all the ways a system can be attacked?", ["attack surface", "choke point", "state table", "baseline"]],
 ["Changing or disabling the guest account that comes with the system. Which method is this?", ["Perform updates", "Alter default accounts", "Remove unnecessary software", "Turn on logging"]],
 ["What is anomaly detection in anti-malware called?", ["signatures", "heuristics", "hardening", "bounds checking"]],
 ["Which of these is a programming vulnerability in the slide?", ["Race conditions", "Rally point", "DMZ", "Tailgating"]],
 ["According to the slide, what prevents a buffer overflow?", ["bounds checking", "encryption", "backup", "VPN"]],
 ["In the ATM example, what should the balance be?", ["70$", "80$", "50$", "100$"]],
 ["A password built into the application that doesn't change is called:", ["hard-coded password", "default account", "hash", "token"]],
 ["What is the risk if we implement encryption badly?", ["The program only gets slower", "A false sense of security", "No risk", "The hash changes"]]
], r: [
 "What is the attack surface? And what does hardening do?",
 "The six ways of hardening?",
 "Ports: 22, 53, 80 and 443?",
 "The other name for anomaly in anti-malware?",
 "Explain the buffer overflow with the slide's example.",
 "What is a race condition? And the ATM example?",
 "hellobob and H3lloBob!: how long do they take?",
 "The two most famous algorithms and why?"
]},
l10: { q: [
 ["The controller inside a car is of which type?", ["Mobile", "Embedded", "IoT", "Desktop"]],
 ["An employee lost the work phone, and the company wants to wipe only its own data and keep the employee's personal photos. This is:", ["Jailbreaking", "Remote wipe of company data", "Denial-of-sleep", "Disable device"]],
 ["According to the slide, why is a jailbreak dangerous?", ["It only drains the battery", "It opens a permanent hole down to the kernel", "It deletes the photos", "It stops the internet"]],
 ["According to the slide, how long does the manufacturer usually update the phone?", ["Forever", "Two or three years", "One month", "Ten years"]],
 ["Why is it hard to update embedded devices automatically?", ["Because they are often not on a network", "Because they are cheap", "Because they use WPA3", "Because they have no computer"]],
 ["According to the slide, one way to know what an IoT device does:", ["Force it to pass through a choke point that we monitor", "Turn it off forever", "Jailbreak it", "Change its color"]],
 ["An attack that keeps the sensor from sleeping until its battery runs out. This is:", ["DoS", "Denial-of-sleep (DoSL)", "Jailbreaking", "Physical intrusion"]],
 ["What is the clearest difference between Embedded and IoT?", ["IoT is connected to the internet, and Embedded usually is not", "Embedded is bigger in size", "IoT has no computer", "No difference"]]
], r: [
 "Define IoT and Embedded.",
 "What can MDM do?",
 "What is jailbreaking and why is it dangerous?",
 "What is the problem with phone updates?",
 "Examples of embedded systems?",
 "Three ways to know what an IoT device does?",
 "The three IoT attacks?"
]},
labs: { q: [
 ["Rail Fence is of which type?", ["Substitution", "Transposition", "Asymmetric", "Hash"]],
 ['Encrypt <span class="en">CRYPTO</span> with Caesar and K=7:', ['<span class="en">JYFWAV</span>', '<span class="en">FUBSWR</span>', '<span class="en">JYFXAV</span>', '<span class="en">VHFUHW</span>']],
 ["What is the difference between Caesar and Vigenère?", ["Caesar is a fixed shift, Vigenère's shift changes according to the keyword", "Vigenère is transposition", "Caesar uses two keys", "No difference"]],
 ['<span class="en">MUSCAT</span> with Rail Fence depth 3 gives:', ['<span class="en">MAUCTS</span>', '<span class="en">MSAUCT</span>', '<span class="en">TACSUM</span>', '<span class="en">MUCATS</span>']],
 ["In the Route cipher, if the grid isn't full, what do we do with the empty spaces?", ["Leave them empty", "Fill them with a letter like X", "Delete a row", "Repeat the first letter"]],
 ["An email says \"If you don't reset within two hours, your account will be suspended.\" Which emotion does it exploit?", ["Greed", "Fear and Urgency", "Authority only", "It exploits nothing"]],
 ["Email 3 (the manager from gmail wants gift cards). What is the verdict?", ["Legitimate because it's the manager", "Phishing: Authority and Urgency", "Legitimate because there is no link", "We can't tell"]],
 ["How many profiles are in Windows Firewall, and what are they?", ["Two: Home and Work", "Three: Domain, Private and Public", "One: Public", "Four"]],
 ["We blocked ICMP and allowed IP. From PC2 we pinged the server. What happens?", ["It succeeds", "No reply", "The server shuts down", "The page opens"]],
 ["What is the Account lockout threshold in the lab?", ["3 invalid attempts", "12 attempts", "0", "90 days"]],
 ["I want a full copy of the computer (Windows, programs and settings). Which one?", ["File History", "System Image", "Account lockout", "Firewall"]]
], r: [
 "Substitution or Transposition: Caesar, Vigenère, Rail Fence, Route?",
 "Caesar's formula for encryption and decryption?",
 "SECRET with Caesar and K=3?",
 "SECRET with Vigenère and key WORD?",
 "MUSCAT with Rail Fence depth 3?",
 "HIDETHEGOLD with Route (3 columns, clockwise spiral)?",
 "The four questions in Lab 9?",
 "The four emotions that phishing exploits?",
 "What is the difference between Accept, Reject and Drop?",
 "In Lab 11 part 1: the minimum length and the threshold?",
 "What is the difference between File History and System Image?"
]}
};
