reg('os',{id:'c1',t:'Chapter 1: Introduction to Operating Systems and its Architecture',en:'Chapter 1: Introduction to Operating Systems and its Architecture',
src:'المصدر: سلايدات Chapter 1 (27 سلايد). الرسومات (Fig 1.1، مكونات الكمبيوتر، الطبقات Layered، والـ Virtual Machine) قريتها من الصور ووصفتها بالكلام.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2 إلى 4</span>
11 موضوع: <b>1.1</b> مقدمة وأهداف الـ OS ← <b>1.2</b> تعريف الـ Operating System ← <b>1.3 و1.4</b> مكونات الكمبيوتر وهيكله (Hardware, OS, Application programs, Users) ← <b>1.5 و1.6</b> وظائف الـ OS وشو يسوي (resource allocator و control program) ← <b>1.7</b> أمثلة ← <b>1.8</b> أنواع الـ OS (تسعة أنواع) ← <b>1.9</b> الواجهات CLI و GUI ← <b>1.10</b> الـ Layered Approach ← <b>1.11</b> الـ Virtual Machines.<br>
<b>Objectives</b> <span class="sl">سلايد 2</span>: تعرفون كيف يشتغل الـ OS ومعماريته (architecture)، تشوفون كيف مفاهيم الـ OS تتطبق في نظام حقيقي، وتطبقون basic systems programming.<br>
<b>Outcome 1</b> <span class="sl">سلايد 3</span>: تشرحون إيش هو الـ Operating System وكيف يشتغل.<br>
هذا الفصل أغلبه تعريفات ومقارنات، وأهم جزء للامتحان هو <b>أنواع الـ OS</b>: لازم تعرفون تميزون كل نوع من وصف أو مثال.</div>

<h1>الجزء 1.1 إلى 1.4: إيش هو الـ Operating System؟</h1>
<h2>1. المقدمة: فكرة الوسيط <span class="sl">سلايد 5</span></h2>
<p>السلايد يبدأ بسؤال: لو شخصين يتكلمون لغتين مختلفتين، واحد ألماني (A) وواحد إنجليزي (B)، كيف بيتفاهمون؟ صعب جدا. الحل: نجيب شخص ثالث في النص يفهم اللغتين ويترجم بينهم. هذا الشخص اسمه <b>intermediate</b> (وسيط).</p>
<p>نفس الشي بين المستخدم والكمبيوتر: المستخدم يتكلم "لغة بشر" (يضغط أيقونة، يكتب أمر)، والـ hardware يفهم بس إشارات وتعليمات machine. الـ <b>Operating System</b> هو الوسيط اللي يترجم بينهم.</p>
<h3>أهداف الـ OS (Goals of an OS)</h3>
<ol><li><b>Execute user programs</b> ويسهل حل مشاكل المستخدم.</li>
<li>يخلي الكمبيوتر <b>convenient</b> (مريح وسهل) في الاستخدام.</li>
<li>يستخدم الـ hardware بطريقة <b>efficient</b> (كفاءة، بدون هدر).</li></ol>
<div class="box ex"><b>مثال من الحياة</b>تخيلوا موظف الاستقبال في فندق: الضيف ما يدخل المطبخ ولا غرفة الكهرباء بنفسه، يطلب من الاستقبال، والاستقبال ينسق مع الأقسام. الضيف = المستخدم، الأقسام = الـ hardware، والاستقبال = الـ OS.</div>

<h2>2. تعريف الـ Operating System <span class="sl">سلايد 6</span></h2>
<p>الـ Operating System = <b>an intermediate between computer hardware and users</b> (وسيط بين الـ hardware والمستخدمين).</p>
<div class="box img"><b>صورة سلايد 6 (Fig 1.1: Operating System between User and Hardware)</b>ثلاث رسمات: <b>الأولى</b> شخص وجنبه أسهم رايحة وجاية لدائرة مكتوب فيها OS، ومن الـ OS أسهم رايحة وجاية لجهاز كمبيوتر. <b>الثانية</b> ثلاث مربعات فوق بعض: HARDWARE (CPU, Memory, Hard Drive) ← OPERATING SYSTEM (Windows, Apple OS X, Linux) ← END USER. <b>الثالثة</b> مستخدم فوق يستخدم برامج (Web browser, E-mail reader, Music player)، تحتها طبقة User Program ثم طبقة Operating System (الاثنين اسمهم Software)، وتحتهم Hardware (أجهزة). الفكرة وحدة: الـ OS دايما في النص.</div>

<h2>3. مكونات الكمبيوتر (الرسمة) <span class="sl">سلايد 7</span></h2>
<div class="box img"><b>صورة سلايد 7 (Components of a Computer System)</b>فوق: مربعات user 1، user 2، user 3 ... user n، كل واحد بسهم رايح جاي لتحت. تحتهم مستطيل كبير اسمه <b>system and application programs</b> وفيه أمثلة: compiler، assembler، text editor ... database system. تحته مستطيل أصغر <b>operating system</b>، وتحته في القاع <b>computer hardware</b>. يعني المستخدمين يتعاملون مع البرامج، والبرامج تعتمد على الـ OS، والـ OS هو اللي يكلم الـ hardware.</div>

<h2>4. هيكل الكمبيوتر: 4 مكونات <span class="sl">سلايد 8</span></h2>
<table class="stack"><thead><tr><th>المكون</th><th>دوره</th><th>أمثلة السلايد</th></tr></thead><tbody>
<tr><td><b>Hardware</b></td><td>يوفر موارد الحوسبة الأساسية (basic computing resources)</td><td>CPU, memory, I/O devices</td></tr>
<tr><td><b>Operating system</b></td><td>يتحكم وينسق (controls and coordinates) استخدام الـ hardware بين البرامج والمستخدمين</td><td>Windows, Linux...</td></tr>
<tr><td><b>Application programs</b></td><td>تحدد طريقة استخدام موارد النظام عشان تحل مشاكل المستخدمين الحسابية</td><td>Word processors, compilers, web browsers, database systems, video games</td></tr>
<tr><td><b>Users</b></td><td>اللي يستخدمون النظام</td><td>People, machines, other computers</td></tr></tbody></table>
<div class="box warn"><b>انتبهوا</b>الـ <b>Users</b> ليس بس بشر: ممكن يكون جهاز (machine) أو كمبيوتر ثاني يتواصل مع النظام. والـ compiler محسوب هني من <b>Application programs</b> ليس من الـ OS.</div>

<h1>الجزء 1.5 إلى 1.7: وظائف الـ OS وأمثلته</h1>
<h2>5. وظائف الـ OS <span class="sl">سلايد 9</span></h2>
<table class="stack"><thead><tr><th>#</th><th>الوظيفة</th><th>معناها ببساطة</th></tr></thead><tbody>
<tr><td>1</td><td>Prepares a list of all <b>authorized users</b></td><td>يعرف مين مسموح له يدخل النظام (حسابات المستخدمين)</td></tr>
<tr><td>2</td><td>Maintains a list of all <b>resources</b> in the system/process</td><td>عنده قائمة بكل الموارد: ذاكرة، ملفات، أجهزة</td></tr>
<tr><td>3</td><td><b>Creates processes</b></td><td>يحول البرنامج لـ process شغال (بنشرحه في Chapter 3)</td></tr>
<tr><td>4</td><td>Initiates the <b>execution of programs</b></td><td>يبدأ تشغيل البرامج</td></tr>
<tr><td>5</td><td>Provides <b>controlled access</b> of resources to the programs</td><td>كل برنامج ياخذ بس اللي مسموح له</td></tr>
<tr><td>6</td><td>Performs <b>CPU scheduling</b></td><td>يقرر أي process ياخذ الـ CPU ومتى (Chapter 4)</td></tr>
<tr><td>7</td><td>Allocates <b>main memory</b> to the processes</td><td>يعطي كل process مكانه في الـ RAM (Chapter 6)</td></tr>
<tr><td>8</td><td>Provides <b>Inter-Process Communication</b></td><td>يخلي الـ processes يتواصلون مع بعض (IPC، Chapter 3)</td></tr>
<tr><td>9</td><td>Provides <b>security and protection</b></td><td>يحمي البيانات والموارد من الاستخدام غير المسموح (Chapter 9)</td></tr></tbody></table>

<h2>6. إيش يسوي الـ OS؟ دورين <span class="sl">سلايد 10</span></h2>
<table class="stack"><thead><tr><th>الدور</th><th>الشرح</th></tr></thead><tbody>
<tr><td><b>Resource allocator</b> (موزع الموارد)</td><td>يدير كل الموارد (manages all resources)، ولما يكون فيه طلبات متعارضة (conflicting requests) يقرر بينها بطريقة <b>efficient و fair</b>.</td></tr>
<tr><td><b>Control program</b> (برنامج تحكم)</td><td>يتحكم في تنفيذ البرامج عشان يمنع <b>الأخطاء</b> و<b>الاستخدام الغلط</b> (improper use) للكمبيوتر.</td></tr></tbody></table>
<div class="box ex"><b>مثال</b>برنامجين يبون يطبعون بنفس اللحظة: الـ OS كـ <b>resource allocator</b> يحط واحد قبل الثاني بالدور. برنامج يحاول يكتب في ذاكرة برنامج ثاني: الـ OS كـ <b>control program</b> يوقفه.</div>

<h2>7. أمثلة على أنظمة التشغيل <span class="sl">سلايد 11</span></h2>
<ul><li>Windows 8, 10, 11</li><li>Windows Server 2019</li><li>Red Hat Linux، Ubuntu، Fedora</li><li>Mac OS</li></ul>
<p>وتقدرون تستخدمون <b>VMM</b> (Virtual Machine Manager) مثل <b>VMware Player</b> (مجاني على Windows) أو <b>VirtualBox</b> (open source ومجاني على أنظمة كثيرة) عشان تشغلون <b>guest operating systems</b> وتجربونها. هذا بالضبط اللي بنستخدمه في الـ lab (نشغل Ubuntu داخل Windows)، وبنشرحه في آخر الفصل.</p>

<h1>الجزء 1.8: أنواع أنظمة التشغيل</h1>
<h2>8. القائمة <span class="sl">سلايد 12</span></h2>
<p>الأنظمة تتقسم حسب <b>طريقة أدائها لوظائفها</b>:</p>
<ol><li>Single-user و Multiuser System</li><li>Batch Operating System</li><li>Interactive Operating System</li><li>Multi-Programmed System</li><li>Time-Sharing Operating System</li><li>Real Time System</li><li>Multiprocessor Operating System</li><li>Network Operating System</li></ol>

<h2>9. Single-user و Multiuser <span class="sl">سلايد 13 و14</span></h2>
<table class="stack"><thead><tr><th></th><th>Single User System <span class="sl">13</span></th><th>Multiuser OS <span class="sl">14</span></th></tr></thead><tbody>
<tr><td>التعريف</td><td>يدير الكمبيوتر بحيث <b>مستخدم واحد</b> يسوي <b>مهمة وحدة في كل مرة</b> بكفاءة</td><td>يسمح لـ <b>عدة مستخدمين</b> يدخلون نظام واحد <b>بنفس الوقت</b> من terminals أو كمبيوترات مختلفة، وكلهم تحت تحكم OS واحد</td></tr>
<tr><td>الخصائص</td><td>مستخدم واحد بس، بسيط وسهل، مشاركة موارد قليلة (minimal resource sharing)</td><td>عدة مستخدمين بنفس الوقت، مشاركة موارد بكفاءة (CPU, memory, storage)</td></tr>
<tr><td>أمثلة</td><td><b>Palm OS</b> (أجهزة Palm المحمولة)، <b>MS-DOS</b></td><td><b>UNIX</b>، <b>VMS</b> (Virtual Memory System)</td></tr>
<tr><td>تطبيقات</td><td>PDAs (Personal digital assistants)، مهام بسيطة مثل word processing و data entry و file management</td><td>المؤسسات التعليمية (المختبرات المشتركة)، data centers والأنظمة الحكومية</td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 13</b>رسمة شخص أبيض ثلاثي الأبعاد ماسك جهاز محمول (PDA)، توضح إن الجهاز لشخص واحد.</div>

<h2>10. Batch Operating System <span class="sl">سلايد 15</span></h2>
<p><b>التعريف</b>: يجمع الـ jobs المتشابهة مع بعض وينفذها على شكل <b>batches</b> (دفعات) عشان يقلل وقت التجهيز (setup time) ويرفع استغلال الـ CPU. <b>المستخدم ما يتفاعل</b> مع البرنامج وهو شغال.</p>
<ul><li><b>Features</b>: الـ jobs تتعالج في دفعات تلقائيا، تفاعل المستخدم قليل أو معدوم وقت التنفيذ، والـ jobs تتنفذ <b>sequentially</b> (ورا بعض).</li>
<li><b>Examples</b>: Database Updating Systems، University Result Processing Systems.</li>
<li><b>Applications</b>: Statistical report generation، Large-scale automated computations.</li></ul>
<div class="box ex"><b>مثال قريب منكم</b>نظام نتائج الجامعة: آخر الفصل يجمع درجات كل الطلاب ويحسب الـ GPA للكل دفعة وحدة بالليل، وما أحد يتدخل وهو يحسب. هذا Batch.</div>

<h2>11. Interactive Operating System <span class="sl">سلايد 16</span></h2>
<p><b>التعريف</b>: يسمح للمستخدم <b>يتواصل ويتفاعل مباشرة</b> مع الكمبيوتر وهو يعالج البيانات أو ينفذ المهام.</p>
<ul><li><b>Features</b>: فيه user interface للتفاعل (CLI أو GUI)، تواصل باتجاهين (two-way communication)، ومعالجة ورد فوري (immediate response).</li>
<li><b>Examples</b>: ATM Machines، Spreadsheet Applications، Windows و Linux (GUI/CLI modes).</li>
<li><b>Applications</b>: Banking systems و ATMs، أدوات تحليل البيانات والـ spreadsheets.</li></ul>
<div class="box img"><b>صورة سلايد 16</b>يد شخص تضغط على شاشة لمس في جهاز ATM، يعني المستخدم يتفاعل مع النظام لحظة بلحظة.</div>
<div class="box warn"><b>Batch ضد Interactive</b>السؤال المعتاد: "نظام ما فيه تفاعل مع المستخدم وقت التنفيذ" = <b>Batch</b>. "نظام يرد على المستخدم فورا" = <b>Interactive</b>.</div>

<h2>12. Multiprogramming Operating System <span class="sl">سلايد 17</span></h2>
<p><b>التعريف</b>: يسمح بتحميل <b>عدة برامج في الـ main memory بنفس الوقت</b>. لما برنامج ينتظر عملية <b>I/O</b>، الـ CPU <b>ينتقل لبرنامج ثاني</b>، فما يضيع وقت الـ CPU.</p>
<ul><li><b>Features</b>: برامج كثيرة في الذاكرة مع بعض، الـ CPU <b>ما يقعد idle</b> أبدا، يحسن الأداء والـ throughput، ويرفع استغلال الموارد.</li>
<li><b>Examples</b>: UNIX، IBM OS/360.</li>
<li><b>Applications</b>: الحسابات العلمية والهندسية، معالجة بيانات الشركات.</li></ul>
<div class="box ex"><b>مثال من الحياة</b>طباخ عنده ثلاث قدور: حط الرز يفور (ينتظر = I/O)، فبدل ما يقعد يطالعه، يقطع السلطة. ما يقعد فاضي أبدا. الطباخ = الـ CPU، والقدور = البرامج في الذاكرة.</div>

<h2>13. Time-Sharing Operating System <span class="sl">سلايد 18</span></h2>
<p><b>التعريف</b>: يخلي عدة مستخدمين وبرامج <b>يتقاسمون وقت الـ CPU</b> بكفاءة. يستخدم multiprogramming مع CPU scheduling عشان يقسم وقت الـ CPU لوحدات صغيرة اسمها <b>time slots</b> (أو time slices أو quanta أو chunks).</p>
<ul><li><b>Features</b>: عدة مستخدمين يشتغلون بنفس الوقت، وقت الـ CPU مقسم لفترات صغيرة ثابتة، واستغلال CPU عالي بالـ scheduling.</li>
<li><b>Examples</b>: UNIX، Windows Server (time-sharing mode).</li>
<li><b>Applications</b>: Online transaction processing، شبكات كمبيوتر متعددة المستخدمين.</li></ul>
<div class="box warn"><b>الفرق المهم: Multiprogramming ضد Time-sharing</b><b>Multiprogramming</b>: الـ CPU يتنقل لبرنامج ثاني <b>لما البرنامج الحالي ينتظر I/O</b>. الهدف: الـ CPU ما يقعد فاضي.<br><b>Time-sharing</b>: كل برنامج/مستخدم ياخذ <b>time slice صغيرة ثابتة</b> وبعدها ينتقل الدور حتى لو البرنامج ما خلص. الهدف: كل المستخدمين يحسون إن الجهاز لهم وحدهم (رد سريع).<br>كلمة <b>time slice / quantum</b> في السؤال = Time-sharing.</div>

<h2>14. Real Time Systems <span class="sl">سلايد 19</span></h2>
<p><b>التعريف</b>: كل process <b>لازم تخلص خلال وقت محدد</b> (time limit). لو المهمة فاتها الـ <b>deadline</b>، النظام ممكن يفشل أو يطلع نتائج غلط.</p>
<ul><li><b>Features</b>: ينفذ المهام تحت قيود وقت صارمة (strict time constraints)، موثوقية ودقة عالية.</li>
<li><b>Examples</b>: Air Traffic Control Systems، Missile Guidance Systems، Traffic Light Control Systems.</li>
<li><b>Applications</b>: الطيران والدفاع، Robotics و automation، أجهزة المراقبة الطبية.</li></ul>
<div class="box img"><b>صورة سلايد 19</b>مجموعة صور صغيرة لأمثلة real-time: طيارة، مصنع روبوتات، أجهزة طبية، لابتوب وأجهزة تحكم. كلها أنظمة التأخير فيها خطير.</div>
<div class="box ex"><b>مثال</b>الـ airbag في السيارة: لازم ينفتح خلال أجزاء من الثانية بعد الصدمة. لو تأخر ثانية وحدة ما له فايدة. هذا real-time.</div>

<h2>15. Multiprocessor System <span class="sl">سلايد 20</span></h2>
<p><b>التعريف</b>: نظام فيه <b>اثنين أو أكثر من الـ CPUs</b> يشتغلون مع بعض ويتواصلون عشان ينفذون المهام بنفس الوقت. اسمه كمان <b>parallel systems</b>.</p>
<ul><li><b>Features</b>: الـ CPUs يتشاركون <b>common memory</b>، فيه inter-processor communication (IPC) للتنسيق، وينفذ المهام بالتوازي (parallel execution).</li>
<li><b>Examples</b>: Windows Server، Linux.</li>
<li><b>Applications</b>: المحاكاة العلمية والهندسية، الحوسبة عالية الأداء والـ real-time.</li></ul>

<h2>16. Network Operating System (NOS) <span class="sl">سلايد 21</span></h2>
<p><b>التعريف</b>: software يخلي عدة كمبيوترات تتصل في <b>شبكة</b> وتتشارك الموارد مثل الملفات والطابعات والفاكس. يشتغل على أجهزة قوية اسمها <b>servers</b>.</p>
<ul><li><b>Features</b>: مشاركة الملفات والطابعات، remote access والتواصل، دعم عدة مستخدمين.</li>
<li><b>Examples</b>: Windows Server، Linux، UNIX.</li>
<li><b>Applications</b>: مشاركة الملفات في الشركات، أنظمة الإيميل والرسائل، خدمات الإنترنت والـ intranet.</li></ul>

<h3>جدول مراجعة سريع لكل الأنواع</h3>
<table class="stack"><thead><tr><th>النوع</th><th>الكلمة المفتاحية في السؤال</th><th>مثال</th></tr></thead><tbody>
<tr><td>Single-user</td><td>مستخدم واحد، مهمة وحدة</td><td>MS-DOS, Palm OS</td></tr>
<tr><td>Multiuser</td><td>عدة مستخدمين من terminals مختلفة</td><td>UNIX, VMS</td></tr>
<tr><td>Batch</td><td>jobs متشابهة في دفعات، بدون تفاعل</td><td>University result processing</td></tr>
<tr><td>Interactive</td><td>تفاعل مباشر ورد فوري</td><td>ATM</td></tr>
<tr><td>Multiprogramming</td><td>عدة برامج في الذاكرة، CPU يتنقل وقت الـ I/O</td><td>IBM OS/360</td></tr>
<tr><td>Time-sharing</td><td>time slices / quantum</td><td>UNIX</td></tr>
<tr><td>Real-time</td><td>deadline، قيود وقت صارمة</td><td>Air traffic control</td></tr>
<tr><td>Multiprocessor</td><td>أكثر من CPU، parallel، common memory</td><td>Windows Server, Linux</td></tr>
<tr><td>Network OS</td><td>servers، مشاركة ملفات وطابعات في شبكة</td><td>Windows Server</td></tr></tbody></table>
<div class="box warn"><b>ملاحظة</b>UNIX و Windows Server و Linux مكررة في أكثر من نوع. يعني النظام الواحد ممكن يكون multiuser و time-sharing و network في نفس الوقت. فلو السؤال عطاكم مثال بس، ارجعوا للوصف عشان تحددون النوع.</div>

<h1>الجزء 1.9: واجهات نظام التشغيل</h1>
<h2>17. إيش هي الـ Interface؟ <span class="sl">سلايد 22</span></h2>
<p>الطريقة اللي المستخدم يتعامل فيها مع الـ OS اسمها <b>interface</b>. عادة فيه نوعين:</p>
<ol><li><b>Command User Interface (CUI)</b></li><li><b>Graphical User Interface (GUI)</b></li></ol>
<div class="box warn"><b>ملاحظة على الأسماء</b>سلايد 22 يسميها <b>CUI</b> (Command User Interface)، وسلايد 23 يسميها <b>CLI</b> (Command Line Interface). الاثنين نفس الشي: واجهة الأوامر المكتوبة. (وبعض الكتب تقول CUI = Character User Interface.) لو شفتوا أي اسم منهم في الامتحان، المقصود الواجهة النصية.</div>

<h2>18. CLI ضد GUI <span class="sl">سلايد 23 و24</span></h2>
<table class="stack"><thead><tr><th></th><th>Command Line Interface (CLI) <span class="sl">23</span></th><th>Graphical User Interface (GUI) <span class="sl">24</span></th></tr></thead><tbody>
<tr><td>كيف تتعاملون</td><td>لازم <b>تكتبون أوامر</b> (typed commands) عشان تعطون تعليمات للـ hardware</td><td>تتعاملون مع عناصر رسومية، وأنتم دايما تتعاملون مع واحد منها</td></tr>
<tr><td>المطلوب من المستخدم</td><td>لازم <b>يحفظ الأوامر</b> عشان يستخدم النظام صح</td><td>ما يحتاج يحفظ أوامر</td></tr>
<tr><td>المكونات</td><td>سطر أوامر (prompt)</td><td>5 مكونات أساسية: <b>windows, icons, menu bars, pointing devices, graphics</b></td></tr>
<tr><td>مثال</td><td><b>DOS</b> (Disk Operating System)</td><td><b>Windows</b>، <b>MAC OS</b></td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 23</b>لقطة شاشة لـ terminal في Ubuntu (خلفية بنفسجية) فيها أوامر ونتائجها نص بس، بدون أيقونات.</div>
<div class="box img"><b>صورة سلايد 24</b>لقطة شاشة Windows 10 وعليها أسهم توضح الأجزاء: قائمة <b>START</b>، شريط <b>TASKBAR</b> تحت، و<b>NOTIFICATION AREA</b> في الزاوية، وفيها نافذة File Explorer وأيقونات.</div>
<div class="box key"><b>حفظ المكونات الخمسة للـ GUI</b>WIMP + Graphics: <b>W</b>indows, <b>I</b>cons, <b>M</b>enu bars, <b>P</b>ointing devices، وأخيرا Graphics.</div>

<h1>الجزء 1.10 و1.11: هيكل الـ OS والـ Virtual Machines</h1>
<h2>19. Layered Approach <span class="sl">سلايد 25</span></h2>
<ul><li>الـ OS يتقسم لعدة <b>layers</b> (طبقات / levels). كل طبقة <b>تقعد فوق اللي تحتها</b> وتعتمد على الخدمات اللي توفرها الطبقة الأدنى مباشرة.</li>
<li>الطبقة السفلى (<b>layer 0</b>) هي الـ <b>hardware</b>، والطبقة العليا (<b>layer N</b>) هي الـ <b>user interface</b>.</li>
<li>كل طبقة فيها <b>data structures</b> و <b>routines</b> (دوال) تقدر الطبقات الأعلى تستدعيها.</li></ul>
<div class="box img"><b>صورة سلايد 25</b>دوائر داخل بعض (مثل البصلة): في المركز <b>layer 0 hardware</b>، حولها <b>layer 1</b>، بعدها نقاط (طبقات في النص)، وأبعد دائرة <b>layer N user interface</b>.</div>
<div class="box ex"><b>مثال من الحياة</b>عمارة: كل طابق مبني فوق الطابق اللي تحته، وما تقدرون تبنون الطابق الثالث قبل الثاني. والفايدة: لو فيه مشكلة في طابق، تعرفون وين تدورون، لأن كل طبقة تعتمد بس على اللي تحتها.</div>

<h2>20. Virtual Machines <span class="sl">سلايد 26</span></h2>
<p><b>Virtual machine (VM)</b> = نظام كمبيوتر <b>مُحاكى</b> (emulated) يسويه software اسمه <b>hypervisor</b> أو <b>Virtual Machine Manager (VMM)</b>. يتصرف مثل كمبيوتر حقيقي له CPU وذاكرة وتخزين و OS، بس كلها <b>virtual ليس physical</b>.</p>
<table class="stack"><thead><tr><th>المكون</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Host</b></td><td>الـ hardware الحقيقي (physical)</td></tr>
<tr><td><b>VMM / Hypervisor</b></td><td>software يسوي الـ VMs ويديرها، ويعطيها interface يشبه الـ hardware حق الـ host</td></tr>
<tr><td><b>Guest</b></td><td>process (غالبا operating system) يشتغل داخل الـ VM كأنه على hardware حقيقي</td></tr></tbody></table>
<p><b>مثال السلايد</b>: <b>VirtualBox</b> (من Oracle) أداة مجانية تخليكم تشغلون أكثر من OS على كمبيوتر واحد. مثلا تشغلون <b>Ubuntu Linux داخل Windows</b>. هني Windows = host OS، و Ubuntu = guest.</p>
<div class="box img"><b>صورة سلايد 26 (Non-virtual ضد Virtual machine)</b><b>يسار (Non-virtual machine)</b>: hardware تحت، فوقه kernel واحد، وفوقه processes. وسهم يأشر على الحد بين الـ processes والـ kernel مكتوب عليه "programming interface". <b>يمين (Virtual machine)</b>: hardware تحت، فوقه <b>virtual machine manager</b>، وفوقه ثلاث أجهزة VM1 و VM2 و VM3، كل واحد له kernel خاص فيه وفوقه processes خاصة فيه.</div>
<div class="box warn"><b>سؤال متوقع</b>"الـ software اللي يسوي ويدير الـ VMs اسمه؟" = <b>Hypervisor / VMM</b>. "الجهاز الحقيقي؟" = <b>Host</b>. "النظام اللي يشتغل داخل الـ VM؟" = <b>Guest</b>.</div>
<p>سلايد 27 قائمة المراجع: كتاب Silberschatz, Galvin, Gagne (Operating System Concepts) وكتاب Garg و Verma (Operating Systems: An Introduction).</p>

<div class="box key"><b>قبل الامتحان: checklist</b>1) التعريف: الـ OS وسيط بين المستخدم والـ hardware. 2) الأهداف الثلاثة: execute programs، convenient، efficient. 3) المكونات الأربعة: Hardware, OS, Application programs, Users. 4) الدورين: resource allocator و control program. 5) ميزوا الأنواع التسعة من الوصف (خصوصا multiprogramming ضد time-sharing، و batch ضد interactive). 6) CLI ضد GUI ومكونات الـ GUI الخمسة. 7) layer 0 = hardware، layer N = user interface. 8) Host, Hypervisor, Guest.</div>
`,
defs:[
['Operating System (OS)','An intermediate between computer hardware and users; it controls and coordinates use of the hardware.','6'],
['Goals of an OS','Execute user programs and make solving problems easier, make the computer convenient to use, use the hardware efficiently.','5'],
['Hardware','Provides basic computing resources: CPU, memory, I/O devices.','8'],
['Application programs','Define how system resources are used to solve users\' problems, e.g. word processors, compilers, web browsers, database systems, games.','8'],
['Users','People, machines or other computers that use the system.','8'],
['Resource allocator','The OS role of managing all resources and deciding between conflicting requests efficiently and fairly.','10'],
['Control program','The OS role of controlling program execution to prevent errors and improper use of the computer.','10'],
['Single-user system','Lets one user perform one task at a time. E.g. MS-DOS, Palm OS.','13'],
['Multiuser OS','Lets multiple users access one system at the same time from different terminals. E.g. UNIX, VMS.','14'],
['Batch OS','Groups similar jobs and runs them in batches, sequentially, with no user interaction during execution.','15'],
['Interactive OS','Lets the user communicate directly with the system while it runs, with immediate response. E.g. ATM.','16'],
['Multiprogramming OS','Keeps several programs in main memory; when one waits for I/O the CPU switches to another so it is never idle. E.g. IBM OS/360.','17'],
['Time-sharing OS','Shares CPU time among many users and programs by dividing it into small fixed time slots (time slices, quanta).','18'],
['Time slice (quantum)','A small, fixed unit of CPU time given to each program in a time-sharing system.','18'],
['Real-time OS','Each process must finish within a strict time limit (deadline); missing it may cause failure. E.g. air traffic control.','19'],
['Multiprocessor OS','Two or more CPUs sharing common memory and working in parallel; also called parallel systems.','20'],
['Network OS (NOS)','Software that connects computers in a network to share files, printers and other resources; runs on servers.','21'],
['Interface','The way a user interacts with the operating system.','22'],
['CLI / CUI','Command line (command user) interface: the user types commands and must remember them. E.g. DOS.','22-23'],
['GUI','Graphical user interface made of windows, icons, menu bars, pointing devices and graphics. E.g. Windows, Mac OS.','24'],
['Layered approach','OS structure where each layer relies on the layer below; layer 0 is hardware and layer N is the user interface.','25'],
['Virtual machine (VM)','An emulated computer system with virtual CPU, memory, storage and OS, created by a hypervisor.','26'],
['Hypervisor / VMM','Software that creates and manages virtual machines and gives them an interface like the host hardware.','26'],
['Host','The actual physical hardware that runs the virtual machines.','26'],
['Guest','A process, usually an operating system, that runs inside a VM as if on real hardware.','26'],
['VirtualBox','A free virtualization tool by Oracle for running several operating systems on one computer.','11, 26']],
quiz:[
["The operating system is best defined as:",["A program that only runs games","An intermediate between computer hardware and users","A type of hardware device","A web browser"],1,"سلايد 6."],
["Which is NOT one of the four components of a computer system?",["Compiler design","Hardware","Users","Application programs"],0,"سلايد 8: Hardware, OS, Application programs, Users."],
["When two programs request the printer at the same time, the OS decides between them. This shows the OS as a:",["Control program","Guest","Hypervisor","Resource allocator"],3,"سلايد 10."],
["An OS that groups similar jobs and runs them with no user interaction is:",["Interactive OS","Real-time OS","Batch OS","Network OS"],2,"سلايد 15."],
["Which OS type switches the CPU to another program when the current one waits for I/O?",["Single-user OS","Multiprogramming OS","Batch OS","GUI"],1,"سلايد 17."],
["Dividing CPU time into small fixed units called quanta is a feature of:",["Time-sharing OS","Network OS","Single-user OS","Batch OS"],0,"سلايد 18."],
["An air traffic control system that must respond before a strict deadline uses a:",["Batch OS","Single-user OS","Network OS","Real-time OS"],3,"سلايد 19."],
["Multiprocessor systems are also known as:",["Batch systems","Single-user systems","Parallel systems","Guest systems"],2,"سلايد 20."],
["Which is an example of a single-user operating system?",["UNIX","MS-DOS","VMS","Windows Server"],1,"سلايد 13."],
["Which is NOT one of the five primary GUI components?",["Typed commands","Icons","Menu bars","Pointing devices"],0,"سلايد 24. الأوامر المكتوبة من CLI."],
["In the layered approach, layer 0 is:",["The user interface","The kernel shell","The application layer","The hardware"],3,"سلايد 25."],
["The software that creates and manages virtual machines is called the:",["Host","Guest","Hypervisor (VMM)","Shell"],2,"سلايد 26."],
["Running Ubuntu inside Windows using VirtualBox, Ubuntu is the:",["Host","Guest","Hypervisor","Hardware"],1,"سلايد 26."]],
sum:`<h3>Chapter 1: Introduction to Operating Systems and its Architecture</h3><ul>
<li>An operating system is an intermediate between the user and the computer hardware. Its goals: execute user programs, make the computer convenient to use, and use the hardware efficiently.</li>
<li>A computer system has four components: hardware (CPU, memory, I/O), the operating system, application programs, and users (people, machines, other computers).</li>
<li>OS functions include managing authorized users and resources, creating processes, CPU scheduling, memory allocation, inter-process communication, and security. The OS acts as a resource allocator and a control program.</li>
<li>OS types: single-user, multiuser, batch (no interaction), interactive (immediate response), multiprogramming (CPU switches on I/O wait), time-sharing (time slices), real-time (deadlines), multiprocessor (parallel CPUs, shared memory) and network OS (servers sharing files and printers).</li>
<li>Interfaces: CLI/CUI, where users type and remember commands (DOS), and GUI, made of windows, icons, menu bars, pointing devices and graphics (Windows, Mac OS).</li>
<li>In the layered approach, each layer uses the services of the layer below; layer 0 is hardware and layer N is the user interface.</li>
<li>A virtual machine is an emulated computer created by a hypervisor (VMM). The host is the physical hardware and the guest is the OS running inside the VM, e.g. Ubuntu inside Windows using VirtualBox.</li></ul>`});
