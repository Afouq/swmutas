reg('db',{id:'c1',t:'Chapter 1: Overview of Database',en:'Chapter 1: Overview of Database',
src:'المصدر: ملف "1-7 Database"، سلايد 1 لين 26. رسمة نظام الملفات للكلية (سلايد 7) صورة، فشرحناها من الكلام اللي حواليها.',
body:`
<div class="box key"><b>خريطة الفصل</b>Data و Information ← نظام الملفات القديم (File System) وعيوبه ← التقنيات الحديثة (Industry 4.0) ← Database و DBMS ← مميزات الـ database ← مقارنة File System مع Database ← مستخدمين قاعدة البيانات.</div>

<h1>1. يعني إيش Database؟</h1>
<p><b>Database</b> = مجموعة بيانات مترابطة ومشتركة، تخدم أنشطة منظمة معينة، ومصممة عشان تغطي احتياج المنظمة للمعلومات <span class="sl">سلايد 3</span>.</p>

<h2>Data مقابل Information <span class="sl">سلايد 4 و5</span></h2>
<table class="stack"><tr><th></th><th>Data</th><th>Information</th></tr>
<tr><td>التعريف</td><td>حقائق خام (raw facts) عن موضوع، غير مرتبة وغير منظمة</td><td>نتيجة معالجة البيانات: ترتيب، مقارنة، حساب، تنظيم</td></tr>
<tr><td>مثال السلايد</td><td>كلمات متفرقة: Ahmed، SOHAR، 16J45871، 99784555...</td><td>نفس الكلمات في جدول له أعمدة STUDENT_ID و NAME و ADDRESS و PHONE</td></tr></table>
<div class="box ex"><b>فكرة سهلة</b>البيانات لحالها ما تفهم منها شي. لما ترتبها وتعطيها معنى تصير معلومة تفيدك في قرار.</div>

<h1>2. نظام الملفات التقليدي (Traditional File System)</h1>
<p>برنامج يدير ملفات البيانات في الكمبيوتر. <b>كل ملف مستقل</b> عن الثاني، وعشان تربط بيانات من ملفات مختلفة لازم تكتب برنامج خاص لكل تطبيق <span class="sl">سلايد 6</span>. مثال الكلية: كل قسم (التسجيل، المالية، المكتبة) عنده ملفاته وبرامجه <span class="sl">سلايد 7</span>.</p>

<h2>عيوب نظام الملفات <span class="sl">سلايد 8</span></h2>
<ul>
<li><b>Data Redundancy عالي</b>: نفس البيانات مكررة في أكثر من ملف.</li>
<li><b>Program-Data Dependency عالي</b>: لو غيرت تركيب الملف، لازم تغير كل البرامج اللي تقرأ منه.</li>
<li><b>Data Integrity problems</b>: لو تغير شرط على بيان معين، لازم تعدل كل البرامج.</li>
<li><b>Concurrent Access Anomalies</b>: لما برنامج يفتح الملف ينقفل (locked)، فما حد ثاني يقدر يستخدمه في نفس الوقت.</li>
<li><b>Poor Security</b>: ما في تحكم، والإدارة ما تعرف منو يدخل أو يعدل.</li>
<li><b>Backup and Recovery</b>: ما في نسخ احتياطي واسترجاع تلقائي.</li></ul>

<h2>المميزات والعيوب باختصار <span class="sl">سلايد 9</span></h2>
<table class="stack"><tr><th>المميزات</th><th>العيوب</th></tr>
<tr><td>سهل الاستخدام، أقل تعقيد، تكلفة قليلة، ما يحتاج متخصص</td><td>تكرار، عدم تطابق (inconsistency)، مشاركة محدودة، أمان ضعيف، ياخذ وقت، اعتماد البيانات على البرامج، صعب للشركات الكبيرة</td></tr></table>

<h1>3. التقنيات الحالية (Industry 4.0) <span class="sl">سلايد 10 لين 18</span></h1>
<p>Industry 4.0 = مرحلة جديدة من الثورة الصناعية تركز على الترابط، الأتمتة، الـ machine learning، والبيانات اللحظية (real-time).</p>
<ul>
<li><b>Blockchain</b>: قاعدة بيانات موزعة (distributed) فيها قائمة سجلات مرتبة تسمى <b>blocks</b>. كل block فيه <b>hash</b> للـ block اللي قبله، و timestamp، وبيانات المعاملة. ورا العملات الرقمية مثل Bitcoin، ويسمح بمعاملات آمنة بدون وسيط.</li>
<li><b>IoT</b> (Internet of Things): ربط الأشياء (حساسات، أجهزة) بالإنترنت. أمثلة: أمن البيت الذكي، أجهزة تتبع النشاط، نظارات الواقع المعزز، كشف الحركة.</li>
<li><b>IIoT</b> (Industrial IoT): ربط الناس والبيانات والآلات في التصنيع.</li>
<li><b>Big Data</b>: مجموعات بيانات كبيرة (structured أو unstructured) نخزنها ونحللها عشان نطلع أنماط واتجاهات وفرص.</li>
<li><b>AI</b>: قدرة الكمبيوتر يسوي مهام وقرارات كانت تحتاج ذكاء بشري. أمثلة: Google Maps، التعرف على الوجه، الدفع الإلكتروني.</li>
<li><b>Text-to-Speech</b> و <b>ASR</b> (يحول الكلام لنص) و <b>NLP</b> (يخلي الكمبيوتر يفهم لغة البشر).</li>
<li><b>Cloud computing</b>: سيرفرات بعيدة على الإنترنت نخزن ونعالج فيها البيانات.</li></ul>

<h2>IoT مقابل IIoT <span class="sl">سلايد 14</span></h2>
<table class="stack"><tr><th></th><th>IoT</th><th>IIoT</th></tr>
<tr><td>الاستخدام</td><td>أفراد، بيوت، مكاتب</td><td>صناعة وتجارة</td></tr>
<tr><td>الأمان</td><td>أقل أهمية</td><td>همّ كبير</td></tr>
<tr><td>التطبيقات</td><td>أثرها قليل الخطورة</td><td>حساسات أدق وأكثر حساسية</td></tr>
<tr><td>التكلفة</td><td>أرخص</td><td>أغلى</td></tr></table>

<h1>4. Database و DBMS <span class="sl">سلايد 19 لين 22</span></h1>
<ul>
<li><b>Database</b>: مستودع بيانات نعرّفه مرة وحدة ويستخدمه مستخدمين كثير. نحتاجه لما يكون عندنا مستخدمين كثير وعناصر بيانات كثيرة.</li>
<li><b>DBMS</b> (Database Management System): برنامج يتحكم في تخزين وتنظيم واسترجاع البيانات. مجموعة برامج تسمح تنشئ قواعد البيانات وتحافظ عليها وتتحكم في الوصول لها. هدفه بيئة <b>مريحة وفعالة</b> للتخزين والاسترجاع.</li></ul>
<p>أمثلة الاستخدام: المدارس والكليات (طلاب، مقررات)، البنوك (عملاء، حسابات، قروض)، الطيران والقطارات (حجوزات)، الاتصالات (أرقام، مكالمات، فواتير).</p>

<h2>مميزات أسلوب قاعدة البيانات <span class="sl">سلايد 22</span></h2>
<ul>
<li><b>تكرار أقل</b> (Reduced Redundancy): كل بيان يتخزن في مكان واحد.</li>
<li><b>Program-Data dependence منخفض</b>: تركيب البيانات (metadata) محفوظ في الـ <b>system catalogue</b>، فتغيير واحد يكفي.</li>
<li><b>Enforcing Integrity Constraints</b>: نفرض شروط عشان المستخدم يدخل بيانات صحيحة.</li>
<li><b>Concurrent Access</b>: أكثر من مستخدم على نفس البيانات في نفس الوقت، وفي <b>concurrency control subsystem</b> ينظم التعديل.</li></ul>

<h2>File System مقابل Database System <span class="sl">سلايد 23</span></h2>
<table class="stack"><tr><th>File System</th><th>Database System</th></tr>
<tr><td>لملفات عامة تحتاج أمان وشروط أقل</td><td>لما الأمان والشروط مهمة</td></tr>
<tr><td>Redundancy عالي</td><td>Redundancy قليل</td></tr>
<tr><td>Inconsistency عالي</td><td>Inconsistency قليل</td></tr>
<tr><td>Security منخفض</td><td>Security عالي</td></tr>
<tr><td>بيانات غير منظمة في ملفات معزولة</td><td>بيانات منظمة بشروط وعلاقات واضحة</td></tr></table>

<h1>5. مستخدمين قاعدة البيانات <span class="sl">سلايد 24 و25</span></h1>
<ul>
<li><b>End Users</b>: يستخدمون التطبيقات الجاهزة، وما يعرفون شي عن تصميم القاعدة.</li>
<li><b>Database Designers</b>: يحددون المحتوى والتركيب والشروط والعمليات، ويتواصلون مع المستخدمين عشان يفهمون احتياجهم.</li>
<li><b>Application Programmers</b>: يكتبون البرامج اللي توصل للبيانات، ولازم يعرفون الـ DBMS.</li>
<li><b>DBA</b> (Database Administrator): شخص أو فريق مسؤول عن كل شي: صلاحيات الوصول، المتابعة، الكفاءة. مهامه: تحديد الـ instances، تعريف الـ <b>Schema</b>، التواصل مع المستخدمين، الأمان، الـ Backup والـ Recovery.</li></ul>
<div class="box warn"><b>انتبهوا للترقيم</b>السلايدات ترقم الأقسام 1.1 لين 1.6 بعدين تقفز لـ 1.8 (File vs Database) قبل 1.6. الترقيم ملخبط بس المحتوى نفسه.</div>
`,
defs:[
['Database','مجموعة بيانات مترابطة ومشتركة تخدم أنشطة منظمة','سلايد 3'],
['Data','حقائق خام غير مرتبة وغير منظمة','سلايد 4'],
['Information','بيانات بعد المعالجة والتنظيم صارت لها معنى ومفيدة','سلايد 5'],
['File Management System','برنامج يدير ملفات البيانات، وكل ملف مستقل عن الثاني','سلايد 6'],
['Data Redundancy','تكرار نفس البيانات في أكثر من مكان','سلايد 8'],
['Program-Data Dependency','تغيير تركيب الملف يجبرك تغير البرامج اللي تستخدمه','سلايد 8'],
['Concurrent Access','قدرة أكثر من مستخدم يوصلون لنفس السجل في نفس الوقت','سلايد 8'],
['Backup and Recovery','نسخ البيانات وحفظها عشان نرجعها لو ضاعت','سلايد 8'],
['Industry 4.0','مرحلة الثورة الصناعية اللي تركز على الترابط والأتمتة والبيانات اللحظية','سلايد 10'],
['Blockchain','قاعدة بيانات موزعة من blocks مربوطة بالتشفير، كل block فيه hash اللي قبله','سلايد 11'],
['IoT','ربط الأشياء الفعلية مثل الحساسات والأجهزة بالإنترنت','سلايد 12'],
['IIoT','ربط الناس والبيانات والآلات في التصنيع','سلايد 13'],
['Big Data','مجموعات بيانات كبيرة نحللها عشان نطلع أنماط واتجاهات','سلايد 15'],
['NLP','تقنية تخلي الكمبيوتر يفهم ويعالج لغة البشر','سلايد 17'],
['ASR','تحويل الكلام المنطوق إلى نص مكتوب','سلايد 17'],
['Cloud computing','استخدام سيرفرات بعيدة على الإنترنت للتخزين والمعالجة','سلايد 18'],
['DBMS','برنامج يتحكم في تخزين وتنظيم واسترجاع البيانات والوصول لها','سلايد 20'],
['System catalogue','المكان اللي تنحفظ فيه الـ metadata (وصف تركيب البيانات)','سلايد 22'],
['Integrity Constraints','شروط نفرضها عشان البيانات المدخلة تكون صحيحة','سلايد 22'],
['End Users','يستخدمون التطبيقات بدون معرفة بتصميم القاعدة','سلايد 24'],
['Database Designers','يحددون محتوى القاعدة وتركيبها وشروطها','سلايد 24'],
['Application Programmers','يكتبون البرامج اللي توصل للبيانات المخزنة','سلايد 24'],
['DBA','المسؤول عن القاعدة: الصلاحيات، الـ schema، الأمان، النسخ الاحتياطي','سلايد 25']],
quiz:[
['Which describes "data"?',['Processed and meaningful facts','Raw, unorganized facts','A report for managers','A database schema'],1,'البيانات حقائق خام. لما تنظمها تصير information.'],
['In a traditional file system, when an application opens a file:',['All users can edit it','The file is locked for others','The file is copied automatically','A backup starts'],1,'هذا سبب مشكلة الـ concurrent access في نظام الملفات.'],
['Which is an ADVANTAGE of the traditional file system?',['Low redundancy','High security','Minimal investment','Automatic recovery'],2,'سهل ورخيص وما يحتاج متخصص، بس عيوبه كثيرة.'],
['In the database approach, metadata is stored in the:',['Application program','System catalogue','Backup file','Block'],1,'عشان كذا تغيير واحد يكفي، والـ program-data dependence يصير منخفض.'],
['Each block in a blockchain contains:',['Only the user password','A hash of the previous block, a timestamp and transaction data','A copy of the whole database','An SQL query'],1,'الـ hash يربط الـ blocks ببعض.'],
['Which is TRUE about IIoT compared to IoT?',['Cheaper','Security is a major concern','Used mainly at home','Low-risk applications'],1,'IIoT صناعي، فالأمان مهم والتكلفة أعلى.'],
['Who defines the schema and is responsible for backup and recovery?',['End user','Application programmer','DBA','Database designer'],2,'الـ DBA مسؤول عن كل شي يخص القاعدة.'],
['Who uses applications without knowing how the database works?',['DBA','End users','Database designers','Programmers'],1,'المستخدم النهائي يتعامل مع الواجهة بس.'],
['Data redundancy in a database system is:',['High','Low','Equal to a file system','Not allowed to exist at all'],1,'الهدف إن كل بيان يتخزن مرة وحدة.'],
['Converting spoken language into written text is called:',['NLP','ASR','IIoT','Big Data'],1,'ASR = Automatic Speech Recognition.'],
['The DBMS component that controls many users updating the same data is the:',['Concurrency control subsystem','System catalogue','File manager','Backup tool'],0,'ينظم التعديل المتزامن عشان ما يصير تعارض.']],
recall:[
['إيش الفرق بين Data و Information؟ أعطوا مثال.','البيانات حقائق خام غير مرتبة مثل كلمات متفرقة (Ahmed، SOHAR، رقم). المعلومات هي نفس البيانات بعد ما نرتبها في جدول بأعمدة لها معنى.'],
['عددوا أربع عيوب لنظام الملفات التقليدي.','تكرار البيانات، اعتماد البرامج على تركيب الملف، مشاكل الـ integrity، قفل الملف ومنع الوصول المتزامن، أمان ضعيف، ما في backup تلقائي.'],
['ليش الـ program-data dependence منخفض في قاعدة البيانات؟','لأن وصف تركيب البيانات (metadata) محفوظ في الـ system catalogue، فتغيير واحد يكفي بدل ما نعدل كل برنامج.'],
['اشرحوا الـ blockchain في جملتين.','قاعدة بيانات موزعة فيها سجلات مرتبة اسمها blocks. كل block فيه hash للـ block اللي قبله و timestamp وبيانات المعاملة، فيصير آمن وبدون وسيط.'],
['قارنوا IoT و IIoT في أربع نقاط.','IoT للأفراد والبيوت، أمانه أقل أهمية، تطبيقاته قليلة الخطورة، وأرخص. IIoT للصناعة، الأمان همّ كبير، حساسات أدق، وأغلى.'],
['إيش مهام الـ DBA؟','تحديد الـ instances، تعريف الـ schema، التواصل مع المستخدمين، تحديد الأمان والصلاحيات، والنسخ الاحتياطي والاسترجاع.'],
['عددوا أربع مميزات لأسلوب قاعدة البيانات.','تكرار أقل، اعتماد أقل بين البرامج والبيانات، فرض شروط الـ integrity، والوصول المتزامن بتحكم.']],
sum:`<h3>Chapter 1 in English</h3><ul>
<li><b>Data</b> = raw facts; <b>Information</b> = processed, meaningful data.</li>
<li>File system: independent files, one program per application. Problems: redundancy, program-data dependency, integrity, concurrency (file locking), poor security, no automatic backup.</li>
<li>Industry 4.0: Blockchain, IoT, IIoT, Big Data, AI (TTS, ASR, NLP), Cloud, Quantum.</li>
<li><b>DBMS</b> controls storage, organization and retrieval; goal = convenient and efficient.</li>
<li>Database advantages: less redundancy, low program-data dependence (system catalogue), integrity constraints, controlled concurrent access.</li>
<li>Users: End users, Designers, Application programmers, DBA (schema, security, backup and recovery).</li></ul>`});
