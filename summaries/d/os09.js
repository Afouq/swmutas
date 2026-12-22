reg('os',{id:'c9',t:'Chapter 9: Protection',en:'Chapter 9: Protection',
src:'المصدر: سلايدات Chapter 9 - Protection (12 سلايد). رسمة الـ domains في سلايد 6، وجداول الـ access matrix وحلول الـ Activities في سلايد 8 إلى 11، قريتها من الصور وكتبتها جداول.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2</span>
مقدمة: إيش الـ Protection وفرقها عن الـ Security ← <b>9.1</b> Goals of Protection (و policy مقابل mechanism) ← <b>9.2</b> Principles of Protection (Principle of Least Privilege) ← <b>9.3</b> Domain of Protection (objects، operations، access rights) ← <b>9.4</b> Access Control ← <b>9.5</b> Access Matrix مع 3 Activities محلولة.<br>
<b>إيش لازم تطلعون فيه؟</b> تفرقون بين protection و security، وبين policy و mechanism، تشرحون least privilege بمثال، تعرفون إيش الـ domain والـ access right، و<b>ترسمون access matrix</b> من قصة أو من رسمة domains. الرسم هو السؤال المضمون في الامتحان.</div>
<div class="box warn"><b>ترقيم السلايدات مختلف عن صفحة الـ Outline</b>سلايد 2 يكتب 9.3 = Access Matrix و 9.4 = Access Control، بس السلايدات نفسها: 9.3 = Domain of Protection، 9.4 = Access Control، 9.5 = Access Matrix. المحتوى واحد، أنا مشيت على ترقيم السلايدات نفسها.</div>

<h1>مقدمة: إيش الـ Protection؟</h1>
<h2>1. الـ Protection في نظام التشغيل <span class="sl">سلايد 3</span></h2>
<p>في نظام التشغيل، لازم نحمي الـ processes <b>من تصرفات بعضها</b>. الـ <b>Protection</b> تضمن إن <b>الـ processes المصرّح لها بس (authorized)</b> تقدر توصل لموارد النظام مثل: <b>Files</b>، <b>Memory</b>، <b>CPU</b>، و <b>I/O devices</b>.</p>
<p><b>Protection</b> = mechanism (آلية) نتحكم فيها بوصول الـ <b>Programs</b> والـ <b>Processes</b> والـ <b>Users</b> لموارد النظام. وتشمل شيئين:</p>
<ul><li><b>Rules</b> (قواعد) تحدد الـ access controls.</li>
<li><b>Mechanisms</b> (آليات) تفرض هذي القواعد وتطبقها.</li></ul>
<table class="stack"><thead><tr><th>Protection</th><th>Security</th></tr></thead><tbody>
<tr><td>تتحكم في <b>مين يوصل لإيش</b> (who can access what)</td><td>تضمن <b>السلامة والموثوقية الكاملة</b> للنظام (overall integrity and trustworthiness)</td></tr>
<tr><td>شغل <b>داخلي</b>: بين الـ processes والـ users داخل النظام</td><td>أوسع: تشمل الحماية من التهديدات الخارجية كمان (هكر، فيروسات) 🔸</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>في سكن الطالبات أو الطلاب: <b>Protection</b> = نظام البطاقات اللي يحدد كل واحد أي غرفة يفتح وأي مرافق يدخل. <b>Security</b> = الصورة الكاملة: الحارس على البوابة، الكاميرات، أقفال الشبابيك، وكل شي يخلي السكن آمن من الداخل والخارج. الـ protection جزء من الـ security.</div>

<h1>الجزء 9.1: Goals of Protection</h1>
<h2>2. أهداف الـ Protection <span class="sl">سلايد 4</span></h2>
<ul><li>الهدف الرئيسي: <b>نحافظ على integrity و reliability</b> (السلامة والموثوقية) لأنظمة الكمبيوتر.</li>
<li>تسمح بـ <b>مشاركة آمنة</b> لموارد النظام مثل الـ files والـ memory في الـ <b>multiprogramming systems</b>.</li>
<li>تضمن إن كل برنامج يستخدم الموارد <b>بس حسب السياسات المحددة (defined policies)</b>.</li>
<li>تساعد تمنع: <b>Intentional misuse</b> (سوء استخدام متعمد من المستخدمين) و <b>Accidental errors</b> (أخطاء غير مقصودة بين أجزاء النظام).</li>
<li>ترفع الـ reliability لأنها <b>تكتشف الأخطاء بدري</b> وتمنع انتشار الـ faults من subsystem لثاني.</li>
<li>توفر <b>mechanisms</b> تفرض الـ <b>policies</b> اللي تحكم استخدام الموارد.</li></ul>
<table class="stack"><thead><tr><th>Policy</th><th>Mechanism</th></tr></thead><tbody>
<tr><td>تحدد <b>إيش المسموح</b> (what is allowed)</td><td>تحدد <b>كيف ينطبق</b> (how it is done)</td></tr>
<tr><td>مثال الذاكرة: "الـ process ما توصل إلا لـ memory space حقها"</td><td>مثال الذاكرة: الـ OS يستخدم <b>base and limit registers</b> أو الـ <b>MMU</b> عشان يمنع الوصول غير القانوني للذاكرة</td></tr></tbody></table>
<div class="box key"><b>ليش نفصل الـ policy عن الـ mechanism؟</b>عشان الـ <b>flexibility</b> (المرونة): الـ policies ممكن تتغير مع الوقت، ولو الآلية منفصلة ما نحتاج نغير النظام كله، بس نغير القاعدة.</div>
<div class="box ex"><b>مثال 🔸</b>Policy الجامعة: "الطالب ما يدخل المختبر بعد الساعة 10 الليل". Mechanism: بطاقة الدخول مبرمجة ترفض بعد 10. لو الجامعة غيرت القاعدة لـ 11، تعدل البرمجة بس، البوابة نفسها ما تتغير.</div>

<h1>الجزء 9.2: Principles of Protection</h1>
<h2>3. Principle of Least Privilege <span class="sl">سلايد 5</span></h2>
<p>أهم مبدأ في الـ protection هو <b>Principle of Least Privilege</b> (مبدأ أقل صلاحية): البرامج والمستخدمين والأنظمة ياخذون <b>أقل صلاحيات (minimum privileges)</b> يحتاجونها عشان يسوون شغلهم، <b>ولا شي زيادة</b>.</p>
<p>تقليل الصلاحيات <b>يقلل الضرر</b> اللي يسببه سوء الاستخدام أو الأخطاء أو الهجمات.</p>
<div class="box sx"><b>سلايد 5: مثال حارس الأمن والـ passkey</b><table class="stack"><thead><tr><th>الـ passkey يفتح...</th><th>لو انسرق أو انساء استخدامه</th></tr></thead><tbody>
<tr><td><b>بس المناطق اللي الحارس مسؤول عنها</b></td><td>الضرر <b>قليل (minimal damage)</b></td></tr>
<tr><td><b>كل المناطق</b></td><td>ضرر <b>خطير على النظام كله (serious system-wide damage)</b></td></tr></tbody></table>
الخلاصة: أعطوا المستخدمين والبرامج <b>بس الوصول اللي يحتاجونه، ولا أكثر</b>.</div>
<div class="box ex"><b>مثال من الحياة 🔸</b>كرت غرفة الفندق يفتح غرفتك والمصعد بس، ليس كل غرف الفندق. لو ضاع منك، اللي يلقاه ما يقدر يدخل إلا غرفة وحدة. وفي الكمبيوتر: حساب الطالب في نظام الجامعة يشوف درجاته بس، ما يعدلها. لو انسرق الحساب، الضرر محدود.</div>

<h1>الجزء 9.3: Domain of Protection</h1>
<h2>4. الـ Protection Domain والـ Objects <span class="sl">سلايد 6</span></h2>
<p>كل process <b>تشتغل داخل protection domain</b>. والـ domain يحدد شيئين:</p>
<ul><li><b>أي objects</b> تقدر الـ process توصل لها.</li>
<li><b>أي operations</b> تقدر تسويها على كل object.</li></ul>
<table class="stack"><thead><tr><th>نوع الـ Object</th><th>أمثلة</th></tr></thead><tbody>
<tr><td><b>Hardware objects</b></td><td>CPU، memory segments، printers، disks، tape drives</td></tr>
<tr><td><b>Software objects</b></td><td>files، programs، semaphores</td></tr></tbody></table>
<p>كل object: له <b>اسم فريد (unique name)</b>، وما نوصل له إلا عن طريق <b>operations محددة (well-defined operations)</b>.</p>
<h3>الـ Operations حسب نوع الـ Object</h3>
<table class="stack"><thead><tr><th>Object</th><th>Operations المسموحة</th></tr></thead><tbody>
<tr><td>CPU</td><td>execute</td></tr>
<tr><td>Memory</td><td>read، write</td></tr>
<tr><td>CD-ROM / DVD-ROM</td><td>read only</td></tr>
<tr><td>Tape drive</td><td>read، write، rewind</td></tr>
<tr><td>Data files</td><td>create، open، read، write، close، delete</td></tr>
<tr><td>Program files</td><td>read، write، execute، delete</td></tr></tbody></table>
<ul><li><b>Access right</b> = القدرة إنك تسوي <b>operation</b> على <b>object</b>.</li>
<li><b>Domain</b> = مجموعة access rights، كل واحد بالشكل: <b>⟨object-name, rights-set⟩</b>.</li>
<li>مثال السلايد: <b>⟨File F, {read, write}⟩</b> يعني الـ domain يقدر يقرا ويكتب في File F.</li></ul>
<div class="box img"><b>صورة سلايد 6 (ثلاث domains)</b>ثلاث أشكال بيضاوية زرقا:<br>
• <b>D1</b> لحاله: ⟨O3, {read, write}⟩، ⟨O1, {read, write}⟩، ⟨O2, {execute}⟩.<br>
• <b>D2</b> و <b>D3</b> متداخلين، وفي منطقة التداخل (الرمادية): ⟨O4, {print}⟩، يعني الاثنين يقدرون يطبعون على O4.<br>
• D2 لحاله فيه كمان: ⟨O2, {write}⟩.<br>
• D3 لحاله فيه كمان: ⟨O1, {execute}⟩، ⟨O3, {read}⟩.<br>
الفكرة: الـ domains <b>ممكن تتشارك</b> access rights (التداخل = right موجود في الاثنين).</div>
<div class="box sx"><b>تمرين 🔸: حولوا رسمة سلايد 6 لـ access matrix</b><table class="stack"><thead><tr><th>Domain \\ Object</th><th>O1</th><th>O2</th><th>O3</th><th>O4</th></tr></thead><tbody>
<tr><td><b>D1</b></td><td>read, write</td><td>execute</td><td>read, write</td><td></td></tr>
<tr><td><b>D2</b></td><td></td><td>write</td><td></td><td>print</td></tr>
<tr><td><b>D3</b></td><td>execute</td><td></td><td>read</td><td>print</td></tr></tbody></table>
لاحظوا: الـ print على O4 طلع في صف D2 وصف D3 لأنه في منطقة التداخل.</div>

<h1>الجزء 9.4: Access Control</h1>
<h2>5. Access Control <span class="sl">سلايد 7</span></h2>
<p><b>Access control</b> = mechanism نتحكم فيها <b>كيف</b> الـ processes أو الـ users أو البرامج يوصلون لموارد النظام. تضمن:</p>
<ul><li>الـ process توصل <b>بس لـ objects محددة</b> (files، memory، devices).</li>
<li>وتسوي <b>بس الـ operations المسموحة</b> (read، write، execute).</li></ul>
<p>الـ access control نمثله بالـ <b>access matrix</b>:</p>
<ul><li><b>Domains = الصفوف (rows)</b>: الـ process أو الـ user.</li>
<li><b>Objects = الأعمدة (columns)</b>: الموارد.</li>
<li><b>كل خانة (entry)</b> = الـ operations المسموحة (access rights).</li></ul>
<p>والنتيجة: الـ process اللي تشتغل في domain معين توصل <b>بس للـ objects اللي في صفها</b>، و<b>بس بالـ operations المكتوبة</b>.</p>

<h1>الجزء 9.5: Access Matrix</h1>
<h2>6. الـ Access Matrix <span class="sl">سلايد 8</span></h2>
<ul><li>الـ <b>access matrix</b> = <b>abstract model</b> (نموذج نظري) يمثل الـ protection في النظام.</li>
<li>منظمة كجدول: <b>Rows = domains</b>، و <b>Columns = objects</b>.</li>
<li>كل entry فيها <b>set of access rights</b>.</li>
<li>الخانة <b>access(i, j)</b> تحدد الـ operations اللي تقدر تسويها process شغالة في <b>domain Di</b> على <b>object Oj</b>.</li></ul>
<div class="box sx"><b>سلايد 8: المثال</b>Objects: الملفات F1، F2، F3 و laser printer. Domains: D1 إلى D4.
<table class="stack"><thead><tr><th>Domain \\ Object</th><th>F1</th><th>F2</th><th>F3</th><th>printer</th></tr></thead><tbody>
<tr><td><b>D1</b></td><td>read</td><td></td><td>read</td><td></td></tr>
<tr><td><b>D2</b></td><td></td><td></td><td></td><td>print</td></tr>
<tr><td><b>D3</b></td><td></td><td>read</td><td>execute</td><td></td></tr>
<tr><td><b>D4</b></td><td>read, write</td><td></td><td>read, write</td><td></td></tr></tbody></table>
القراءة: process في D1 تقرا F1 و F3. process في D4 تقرا وتكتب F1 و F3. الـ printer ما يوصل له إلا D2. وD3 تقرا F2 وتنفذ (execute) F3. <b>الخانة الفاضية = ما فيه ولا صلاحية</b>.</div>
<div class="box ex"><b>أسئلة سريعة على الجدول 🔸</b>1) تقدر process في D1 تطبع؟ لا، خانة printer فاضية في صف D1. 2) مين يقدر يكتب في F3؟ D4 بس. 3) إيش يقدر D3 يسوي بـ F3؟ execute.</div>

<h2>7. Activity 1: من قصة لـ Access Matrix <span class="sl">سلايد 9</span></h2>
<p>القصة: Khalid يقدر <b>يشوف (view)</b> الـ Grades. Mohammed يقدر <b>يعدل (edit)</b> موقع Techfest. Students يقدرون <b>يشوفون</b> موقع Techfest و<b>يشاركون (share)</b> Sample Project. Teachers يقدرون <b>يغيرون (change)</b> الـ Marks. Administrator يقدر <b>يتحول (switch)</b> لحساب t289.</p>
<div class="box sx"><b>الحل (من السلايد)</b><table class="stack"><thead><tr><th>Domain \\ Object</th><th>Grades</th><th>Techfest website</th><th>Sample Project</th><th>Marks</th><th>t289 account</th></tr></thead><tbody>
<tr><td><b>Khalid</b></td><td>View</td><td></td><td></td><td></td><td></td></tr>
<tr><td><b>Mohammed</b></td><td></td><td>Edit</td><td></td><td></td><td></td></tr>
<tr><td><b>Students</b></td><td></td><td>View</td><td>Share</td><td></td><td></td></tr>
<tr><td><b>Teachers</b></td><td></td><td></td><td></td><td>Change</td><td></td></tr>
<tr><td><b>Administrator</b></td><td></td><td></td><td></td><td></td><td>Switch</td></tr></tbody></table></div>
<div class="box key"><b>طريقة الحل 🔸</b>1) الأشخاص أو المجموعات (الفاعل) = <b>Domains</b> = صفوف. 2) الأشياء اللي يتعاملون معها = <b>Objects</b> = أعمدة (بدون تكرار). 3) الفعل (view, edit, share...) = <b>access right</b> في الخانة. 4) اللي ما انذكر = خانة فاضية. حتى "switch to account" نعتبر الحساب object، والـ switch right.</div>

<h2>8. Activity 2 <span class="sl">سلايد 10</span></h2>
<p>القصة: Peter يقدر <b>ينسخ (copy)</b> الـ Grades. John يقدر <b>يشوف ويعدل (view and edit)</b> موقع www.bb.cas.edu. Scholars يقدرون <b>يعدلون</b> موقع FURAP و<b>يشاركون</b> Project data. Sam يقدر <b>يقرا (read)</b> الـ Grades. Admin يقدر <b>يتحول</b> لحساب ibr3735.</p>
<div class="box sx"><b>الحل (من السلايد)</b><table class="stack"><thead><tr><th>Domain \\ Object</th><th>Grades</th><th>www.bb.cas.edu website</th><th>FURAP website</th><th>Project data</th><th>ibr3735 account</th></tr></thead><tbody>
<tr><td><b>Peter</b></td><td>Copy</td><td></td><td></td><td></td><td></td></tr>
<tr><td><b>John</b></td><td></td><td>View, Edit</td><td></td><td></td><td></td></tr>
<tr><td><b>Scholars</b></td><td></td><td></td><td>Edit</td><td>Share</td><td></td></tr>
<tr><td><b>Sam</b></td><td>Read</td><td></td><td></td><td></td><td></td></tr>
<tr><td><b>Admin</b></td><td></td><td></td><td></td><td></td><td>Switch</td></tr></tbody></table>
لاحظوا: Peter و Sam الاثنين على نفس العمود (Grades) بس بصلاحيات مختلفة (Copy و Read). ولو domain عنده صلاحيتين على نفس الـ object (John: View, Edit) نكتبهم في <b>نفس الخانة</b>.</div>

<h2>9. Activity 3: من رسمة domains لـ Access Matrix <span class="sl">سلايد 11</span></h2>
<p>المعطى: رسمة فيها 5 domains، وكل domain فيه objects مع الـ rights: <b>R</b>ead، <b>W</b>rite، e<b>X</b>ecute.</p>
<div class="box img"><b>صورة سلايد 11</b>5 دوائر من اليسار لليمين:<br>
• <b>Domain 0</b> (لحاله): File 0 [RWX]، Printer 1 [W].<br>
• <b>Domain 1</b>: فيه File 1 [R]، ومتداخل مع Domain 2، وفي التداخل Printer 1 [W].<br>
• <b>Domain 2</b> (الدائرة الكبيرة في النص): فيه Printer 1 [W] (التداخل مع 1)، و File 2 [W]، و Printer 2 [W] (التداخل مع 3).<br>
• <b>Domain 3</b>: فيه Printer 2 [W] (التداخل مع 2)، و File0 [R].<br>
• <b>Domain 4</b> (لحاله): File 1 [RX]، File 2 [W].</div>
<div class="box sx"><b>الحل (من السلايد)</b><table class="stack"><thead><tr><th>Domain \\ Object</th><th>File 0</th><th>File 1</th><th>File 2</th><th>Printer 1</th><th>Printer 2</th></tr></thead><tbody>
<tr><td><b>0</b></td><td>RWX</td><td></td><td></td><td>W</td><td></td></tr>
<tr><td><b>1</b></td><td></td><td>R</td><td></td><td>W</td><td></td></tr>
<tr><td><b>2</b></td><td></td><td></td><td>W</td><td>W</td><td>W</td></tr>
<tr><td><b>3</b></td><td>R</td><td></td><td></td><td></td><td>W</td></tr>
<tr><td><b>4</b></td><td></td><td>RX</td><td>W</td><td></td><td></td></tr></tbody></table></div>
<div class="box warn"><b>أكثر غلط في هذا السؤال</b>الـ object اللي في <b>منطقة التداخل</b> بين دائرتين ينكتب في <b>صف الـ domain-ين الاثنين</b>. Printer 1 [W] في تداخل Domain 1 و 2، فيطلع W في الصفين. و Printer 2 [W] في تداخل 2 و 3، فيطلع W في الصفين. ولا تنسون Printer 1 [W] في Domain 0 بعد (هذا موجود لحاله داخل Domain 0). تأكدوا: كل عمود لازم تعدون كل الدوائر اللي فيها الـ object.</div>
<div class="box key"><b>قبل الامتحان: checklist 🔸</b>1) Protection = مين يوصل لإيش، Security = سلامة النظام كله. 2) Policy = إيش المسموح، Mechanism = كيف نطبقه (base/limit registers، MMU). 3) Least Privilege = أقل صلاحية تكفي (مثال الحارس). 4) Domain = مجموعة ⟨object, rights-set⟩. 5) Access matrix: domains صفوف، objects أعمدة، rights في الخانات، والتداخل يتكرر في الصفين.</div>
<p>المراجع (سلايد 12): Silberschatz, Galvin &amp; Gagne, <i>Operating System Concepts</i> (10th ed., 2022)، و Stallings, <i>Operating Systems: Internals and Design Principles</i> (9th ed., 2018).</p>
`,
defs:[
['Protection','A mechanism that controls the access of programs, processes and users to system resources.','3'],
['Security','Ensuring the overall integrity and trustworthiness of the system; broader than protection.','3'],
['Protection vs security','Protection controls who can access what; security protects the whole system.','3'],
['Goal of protection','To preserve the integrity and reliability of computer systems and allow safe sharing of resources.','4'],
['Policy','A rule that defines what is allowed.','4'],
['Mechanism','The method that enforces a policy (defines how it is done).','4'],
['Separation of policy and mechanism','Keeping rules separate from enforcement so policies can change without changing the mechanism.','4'],
['Base and limit registers / MMU','Hardware mechanisms the OS uses to stop a process from accessing memory outside its own space.','4'],
['Principle of Least Privilege','Give programs, users and systems only the minimum privileges they need to perform their tasks.','5'],
['Protection domain','The environment a process executes in; it defines which objects it can access and which operations it can perform.','6'],
['Object','A hardware or software resource with a unique name, accessed only through well-defined operations.','6'],
['Hardware objects','Objects such as the CPU, memory segments, printers, disks and tape drives.','6'],
['Software objects','Objects such as files, programs and semaphores.','6'],
['Access right','The ability to perform an operation on an object.','6'],
['Rights-set','The set of operations a domain may perform on one object, e.g., {read, write}.','6'],
['Domain (as access rights)','A collection of access rights of the form object-name, rights-set.','6'],
['Access control','A mechanism that controls how processes, users or programs access objects and which operations they may perform.','7'],
['Access matrix','An abstract model of protection where rows are domains, columns are objects, and entries are access rights.','7-8'],
['access(i, j)','The matrix entry listing the operations a process in domain Di can perform on object Oj.','8'],
['Empty entry','A blank cell in the access matrix, meaning the domain has no rights on that object.','8-11'],
['RWX','Read, Write and eXecute rights on an object.','11']],
quiz:[
['Which statement best describes the difference between protection and security?',['Protection is about hackers; security is about processes','They mean exactly the same thing','Protection controls who can access what; security ensures overall system integrity','Security is a part of protection'],2,'سلايد 3.'],
['What is the main goal of protection?',['To preserve the integrity and reliability of the system','To make the CPU faster','To increase memory size','To remove all users'],0,'سلايد 4.'],
['"A process can only access its own memory space" is an example of a:',['Mechanism','Domain','Object','Policy'],3,'سلايد 4: الـ policy تحدد إيش المسموح.'],
['Base and limit registers used by the OS to block illegal memory access are an example of a:',['Policy','Mechanism','Access right','Rights-set'],1,'سلايد 4.'],
['Why is policy separated from mechanism?',['To save memory','To remove the need for rules','To make access matrices smaller','To give flexibility because policies may change over time'],3,'سلايد 4.'],
['A guard\'s passkey opens only the areas the guard is responsible for. Which principle is this?',['Mutual exclusion','Defense in depth','Principle of Least Privilege','Separation of duties'],2,'سلايد 5.'],
['A protection domain defines:',['Which objects a process can access and which operations it can perform','Only the CPU speed','The size of each file','The order of process execution'],0,'سلايد 6.'],
['Which of the following is a software object?',['Printer','Semaphore','Tape drive','Memory segment'],1,'سلايد 6.'],
['Which operations apply to a CD-ROM / DVD-ROM?',['Read and write','Execute','Read, write and rewind','Read only'],3,'سلايد 6.'],
['In an access matrix, rows represent:',['Domains','Objects','Operations','Files only'],0,'سلايد 7 و8.'],
['The entry access(i, j) specifies:',['The size of object Oj','The number of processes in Di','The operations a process in domain Di can perform on object Oj','The owner of object Oj'],2,'سلايد 8.'],
['In slide 8\'s matrix, which domain can use the printer?',['D1','D2','D3','D4'],1,'سلايد 8.'],
['In Activity 3, Printer 2 [W] lies where Domain 2 and Domain 3 overlap. In the matrix:',['W appears only in Domain 2\'s row','Printer 2 is left empty','W appears in every row','W appears in both Domain 2 and Domain 3 rows'],3,'سلايد 11.'],
['In Activity 3, what does Domain 4 have on File 1?',['RX','R','W','RWX'],0,'سلايد 11.']],
sum:`<h3>Chapter 9: Protection</h3><ul>
<li>Protection is a mechanism that controls the access of programs, processes and users to resources (files, memory, CPU, I/O). It includes rules that specify access and mechanisms that enforce them. Protection controls who can access what; security ensures the overall integrity and trustworthiness of the system.</li>
<li>Goals: preserve integrity and reliability, allow safe sharing in multiprogramming systems, prevent intentional misuse and accidental errors, and detect errors early so faults do not spread.</li>
<li>Policies define what is allowed; mechanisms enforce how it is done (e.g., policy: a process accesses only its own memory; mechanism: base and limit registers or the MMU). Separating them gives flexibility.</li>
<li>Principle of Least Privilege: give users and programs only the minimum access they need, like a guard's passkey that opens only the guard's own areas.</li>
<li>A process runs in a protection domain: a set of access rights of the form object-name, rights-set. Objects are hardware (CPU, memory, printers, disks) or software (files, programs, semaphores), each with its own operations.</li>
<li>Access control is represented by the access matrix: rows are domains, columns are objects, and entry access(i, j) lists the rights of domain Di on object Oj. Empty cells mean no rights; an object in an overlap of two domains appears in both rows.</li></ul>`});
