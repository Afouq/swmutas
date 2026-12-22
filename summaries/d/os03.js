reg('os',{id:'c3',t:'Chapter 3: Process Management',en:'Chapter 3: Process Management',
src:'المصدر: سلايدات Chapter 3 (29 سلايد). رسمات حالات الـ process، الـ PCB، الـ threads، نماذج الـ multithreading والـ IPC قريتها من الصور ووصفتها بالكلام.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2 إلى 4</span>
3 أجزاء ومعها lab: <b>3.1</b> مفاهيم الـ process (program ضد process، الـ PID، حالات الـ process، الـ PCB) ← <b>3.2</b> الـ threads (single ضد multithreaded، فوائدها، user ضد kernel threads، نماذج Many-to-One و One-to-One و Many-to-Many) ← <b>3.3</b> الـ IPC (shared memory ضد message passing) ← <b>Lab 3.1</b> إدارة المهام في Windows (Task Manager).<br>
<b>Objectives</b> <span class="sl">سلايد 2</span>: تشرحون أساسيات الـ process (program ضد process، حقول الـ PCB، تنقلات الحالات)، مفاهيم الـ threads (process ضد thread، user ضد kernel threads)، ونماذج الـ IPC.<br>
<b>Outcomes</b> <span class="sl">سلايد 3</span>: Outcome 1 = تشرحون إيش هو الـ OS وكيف يشتغل. Outcome 2 = توضحون خوارزميات الـ process scheduling والـ threads.<br>
أهم شي للامتحان: <b>رسمة حالات الـ process والأسهم بينها</b>، <b>حقول الـ PCB</b>، و<b>الفرق بين نماذج الـ multithreading</b>.</div>

<h1>الجزء 3.1: مفاهيم الـ Process</h1>
<h2>1. إيش هو الـ Process؟ <span class="sl">سلايد 5</span></h2>
<ul><li><b>A process is a program in execution</b>: الـ process هو برنامج قاعد يتنفذ.</li>
<li>تنفيذ الـ process لازم يمشي <b>بشكل تسلسلي</b> (sequential fashion): تعليمة بعد تعليمة.</li>
<li>الـ <b>program</b> مجرد code محفوظ على الـ disk، <b>ما يسوي شي بروحه</b>.</li>
<li>لما الـ OS يحمل البرنامج ويبدأ يشغله، يصير <b>process</b>.</li>
<li>البرنامج الواحد ممكن يسوي <b>عدة processes</b> لو شغلتوه أكثر من مرة.</li></ul>
<table class="stack"><thead><tr><th>Program</th><th>Process</th></tr></thead><tbody>
<tr><td>code محفوظ على الـ disk</td><td>برنامج شغال في الذاكرة</td></tr>
<tr><td><b>passive</b> (ساكن، ما يسوي شي)</td><td><b>active</b> (له حالة، و program counter، وموارد)</td></tr>
<tr><td>نسخة وحدة على الـ disk</td><td>ممكن أكثر من process من نفس البرنامج</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة</b>وصفة الكيك في كتاب الطبخ = <b>program</b> (ورق ما يسوي شي). لما تبدون تخبزون فعلا بالوصفة = <b>process</b>. ولو ثلاث أشخاص يخبزون نفس الوصفة بنفس الوقت = ثلاث processes من نفس الـ program. نفس الشي لو فتحتوا Notepad ثلاث مرات: برنامج واحد، ثلاث processes.</div>

<h2>2. ليش الـ OS يسوي process؟ والـ PID <span class="sl">سلايد 6</span></h2>
<ul><li>عشان يعطي البرنامج الشغال <b>مساحة خاصة (private workspace)</b> في الذاكرة.</li>
<li>عشان <b>يتابعه ويتحكم فيه بأمان</b> وسط برامج كثيرة شغالة.</li>
<li>عشان يوفر له خدمات مثل الوصول للملفات، الشبكة، والـ timers.</li></ul>
<p>كل process ياخذ <b>Process ID (PID)</b>: رقم يستخدمه الـ OS عشان يلقى الـ process ويديره. أدوات مثل <b>Task Manager</b> تعرض الـ PIDs.</p>

<h2>3. حالات الـ Process (Process States) <span class="sl">سلايد 7 و8</span></h2>
<p><b>Process states</b> توصف المرحلة الحالية من دورة حياة الـ process، ومنها حالته وجاهزيته للتنفيذ. الـ process يكون في وحدة من هذي الحالات:</p>
<table class="stack"><thead><tr><th>الحالة</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>New</b></td><td>الـ process قاعد ينخلق (being created)</td></tr>
<tr><td><b>Ready</b></td><td>جاهز للتشغيل و<b>ينتظر الـ CPU</b> (ينتظر يتعين له processor)</td></tr>
<tr><td><b>Running</b></td><td>تعليماته <b>قاعدة تتنفذ</b> على الـ CPU</td></tr>
<tr><td><b>Waiting / Blocked</b></td><td>ينتظر <b>حدث معين</b> (event)، مثل disk I/O أو إدخال من المستخدم أو lock</td></tr>
<tr><td><b>Terminated</b></td><td>خلص تنفيذه أو انقتل (killed)</td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 7 (رسمة الحالات)</b>خمس دوائر: <b>new</b> فوق يسار، <b>terminated</b> فوق يمين، <b>ready</b> و <b>running</b> في النص، و <b>waiting</b> تحت. الأسهم:<br>
new ← ready مكتوب عليه <b>admitted</b>.<br>
ready ← running مكتوب عليه <b>scheduler dispatch</b>.<br>
running ← ready مكتوب عليه <b>interrupt</b>.<br>
running ← waiting مكتوب عليه <b>I/O or event wait</b>.<br>
waiting ← ready مكتوب عليه <b>I/O or event completion</b>.<br>
running ← terminated مكتوب عليه <b>exit</b>.</div>
<table class="stack"><thead><tr><th>من</th><th>إلى</th><th>السبب (اسم السهم)</th></tr></thead><tbody>
<tr><td>New</td><td>Ready</td><td>admitted (النظام قبله)</td></tr>
<tr><td>Ready</td><td>Running</td><td>scheduler dispatch (الـ scheduler عطاه الـ CPU)</td></tr>
<tr><td>Running</td><td>Ready</td><td>interrupt (انقطع، مثلا خلص وقته)</td></tr>
<tr><td>Running</td><td>Waiting</td><td>I/O or event wait (طلب I/O أو ينتظر حدث)</td></tr>
<tr><td>Waiting</td><td>Ready</td><td>I/O or event completion (الحدث خلص)</td></tr>
<tr><td>Running</td><td>Terminated</td><td>exit (خلص)</td></tr></tbody></table>
<div class="box warn"><b>أشهر فخ في الامتحان</b>الـ process <b>ما يروح من Waiting لـ Running مباشرة</b>. لما الـ I/O يخلص يرجع <b>Ready</b> ويوقف في الطابور لين الـ scheduler يعطيه الـ CPU. وكذلك <b>ما فيه سهم من Ready لـ Waiting</b>: الـ process لازم يكون Running عشان يطلب I/O. والوحيد اللي يروح لـ Terminated هو <b>Running</b>.</div>
<div class="box sx"><b>مثال محلول: رحلة process</b>تفتحون برنامج يقرا ملف ويطبع النتيجة:<br>
1) تضغطون على البرنامج ← <b>New</b>.<br>
2) الـ OS يحمله في الذاكرة ← <b>Ready</b> (admitted).<br>
3) الـ scheduler يعطيه الـ CPU ← <b>Running</b> (scheduler dispatch).<br>
4) يطلب يقرا الملف من الـ disk ← <b>Waiting</b> (I/O wait).<br>
5) الـ disk خلص القراءة ← <b>Ready</b> (I/O completion).<br>
6) ياخذ الـ CPU مرة ثانية ← <b>Running</b>.<br>
7) خلص وقته (time slice) قبل ما يكمل ← <b>Ready</b> (interrupt)، ثم يرجع <b>Running</b>.<br>
8) يطبع النتيجة ويخلص ← <b>Terminated</b> (exit).</div>

<h2>4. Process Control Block (PCB) <span class="sl">سلايد 9 إلى 11</span></h2>
<p><b>PCB</b> = <b>data structure</b> يستخدمها الـ OS عشان يتابع معلومات الـ process ويدير تنفيذه. اسمها كمان <b>Task Control Block (TCB)</b>. كل process له PCB واحد، مثل "ملف الموظف" عند الـ OS.</p>
<div class="box img"><b>صورة سلايد 9</b>عمود من المستطيلات الخضراء تحت عنوان Process Control Block، من فوق لتحت: Pointer، Process State، Process Number، Process Counter، Registers، Memory Limit، List of Open Files، وبعدها نقاط (حقول ثانية).</div>
<table class="stack"><thead><tr><th>الحقل</th><th>إيش يحفظ</th></tr></thead><tbody>
<tr><td><b>Pointer (Stack Pointer)</b> <span class="sl">10</span></td><td>يأشر على أعلى الـ stack. الـ OS يحفظه وقت التبديل عشان الـ process يكمل من نفس المكان</td></tr>
<tr><td><b>Process State</b> <span class="sl">10</span></td><td>حالة الـ process: new, ready, running, waiting, terminated</td></tr>
<tr><td><b>Process Number (PID)</b> <span class="sl">10</span></td><td>رقم فريد لكل process يستخدمه الـ OS للتعرف عليه</td></tr>
<tr><td><b>Program Counter</b> <span class="sl">10</span></td><td><b>عنوان التعليمة الجاية</b> اللي بتتنفذ</td></tr>
<tr><td><b>Registers</b> <span class="sl">11</span></td><td>قيم الـ CPU السريعة. وقت التبديل الـ OS يحفظ قيم الـ registers في الـ PCB ويرجعها بعدين عشان الـ process يكمل صح</td></tr>
<tr><td><b>Memory Limits / Memory Info</b> <span class="sl">11</span></td><td>كيف ذاكرة الـ process مرتبة (page tables، segment tables، النطاقات). الـ OS يستخدمها لإدارة الذاكرة وحمايتها</td></tr>
<tr><td><b>List of Open Files</b> <span class="sl">11</span></td><td>الملفات المفتوحة عند الـ process (file descriptors / handles)</td></tr>
<tr><td><b>Accounting information</b> <span class="sl">11</span></td><td>وقت الـ CPU المستخدم، الوقت اللي مر من البداية، وحدود الوقت</td></tr></tbody></table>
<div class="box warn"><b>ملاحظات على السلايدات</b>1) الرسمة كاتبة <b>Process Counter</b>، والاسم الصحيح <b>Program Counter</b> (السلايد 10 يذكر الاسمين). معناه واحد: عنوان التعليمة الجاية.<br>
2) السلايد يشرح <b>Pointer</b> كـ stack pointer. في كتاب Silberschatz الـ pointer في الـ PCB غالبا يعني رابط للـ PCB اللي بعده في الطابور (queue). في الامتحان اعتمدوا تعريف السلايد.</div>
<div class="box ex"><b>ليش الـ PCB مهم؟ (Context switch)</b>تخيلوا تقرون كتاب وجاكم اتصال: تحطون علامة على الصفحة (Program Counter) وتتذكرون وين وصلتوا (Registers). بعد الاتصال ترجعون لنفس المكان. الـ OS يسوي نفس الشي: لما يوقف process عشان يشغل ثاني، يحفظ كل شي في PCB حقه، وبعدين يرجعه منه. هذي العملية اسمها <b>context switch</b>.</div>

<h1>الجزء 3.2: الـ Threads</h1>
<h2>5. إيش هو الـ Thread؟ <span class="sl">سلايد 12</span></h2>
<ul><li>لين الحين، الـ process كان له <b>thread واحد</b> للتنفيذ (single thread of execution).</li>
<li>أغلب التطبيقات الحديثة <b>multithreaded</b>.</li>
<li>الـ threads تشتغل <b>داخل</b> التطبيق.</li>
<li>إنشاء process <b>heavy-weight</b> (ثقيل ومكلف)، وإنشاء thread <b>light-weight</b> (خفيف).</li>
<li>تبسط الـ code وترفع الكفاءة (efficiency).</li></ul>
<p>وفي الـ lab <span class="sl">28</span>: <b>Thread = smallest schedulable unit inside a process</b> (أصغر وحدة يقدر الـ scheduler يشغلها داخل الـ process).</p>

<h2>6. Single-threaded ضد Multithreaded <span class="sl">سلايد 13</span></h2>
<p>لو الـ process فيه عدة threads، يقدر يشغل عدة مهام <b>بالتوازي</b> (in parallel).</p>
<div class="box img"><b>صورة سلايد 13</b><b>يسار (single-threaded process)</b>: فوق صف فيه code و data و files، وتحته صف فيه registers و PC و stack، وتحتهم خط متعرج واحد (thread واحد).<br>
<b>يمين (multithreaded process)</b>: فوق صف <b>code و data و files</b> مرة وحدة (مشتركة)، وتحته <b>ثلاث أعمدة</b> كل عمود فيه registers و stack و PC خاصين فيه، وتحت كل عمود خط متعرج (ثلاث threads).</div>
<table class="stack"><thead><tr><th>مشترك بين كل الـ threads</th><th>خاص بكل thread</th></tr></thead><tbody>
<tr><td><b>code، data، files</b></td><td><b>registers، stack، PC</b> (program counter)</td></tr></tbody></table>
<div class="box warn"><b>سؤال متوقع جدا</b>"أي واحد من هذول <b>ليس مشترك</b> بين الـ threads في نفس الـ process؟" الجواب: <b>stack</b> أو <b>registers</b> أو <b>program counter</b>. أما code و data و open files فمشتركة.</div>

<h2>7. معمارية الـ Server متعدد الـ threads <span class="sl">سلايد 14</span></h2>
<div class="box img"><b>صورة سلايد 14 (Multithreaded Server Architecture)</b>ثلاث مربعات: <b>client</b> ← <b>server</b> ← <b>thread</b>. الخطوات: <b>(1) request</b>: الـ client يرسل طلب للـ server. <b>(2) create new thread to service the request</b>: الـ server يسوي thread جديد يخدم الطلب. <b>(3) resume listening for additional client requests</b>: سهم يلف ويرجع للـ server، يعني الـ server يرجع فورا يسمع لطلبات ثانية.</div>
<div class="box ex"><b>مثال من الحياة</b>مطعم: الموظف على الباب (server) يستقبل الزبون (request)، ويوديه لنادل (thread جديد) يخدمه، ويرجع على طول للباب يستقبل الزبون اللي بعده. لو الموظف نفسه يخدم كل زبون لين يخلص، الطابور بيطول.</div>

<h2>8. الـ Multithreading في التطبيقات الحديثة <span class="sl">سلايد 15</span></h2>
<p>برامج كثيرة تستخدم عدة threads داخل process واحد، فالبرنامج يسوي كذا مهمة بنفس الوقت، وهذا يحسن الـ responsiveness والكفاءة.</p>
<table class="stack"><thead><tr><th>التطبيق</th><th>الـ threads</th></tr></thead><tbody>
<tr><td><b>Web Browser</b></td><td>thread يعرض النص والصور، و thread ثاني ينزل البيانات من الشبكة</td></tr>
<tr><td><b>Word Processor</b></td><td>thread لضغطات الكيبورد، thread لعرض الرسومات، و thread للتدقيق الإملائي في الخلفية</td></tr></tbody></table>

<h2>9. فوائد الـ Multithreaded Programming <span class="sl">سلايد 16 و17</span></h2>
<table class="stack"><thead><tr><th>الفائدة</th><th>الشرح</th></tr></thead><tbody>
<tr><td><b>Responsiveness</b> <span class="sl">16</span></td><td>البرنامج التفاعلي يكمل يشتغل حتى لو جزء منه blocked أو يسوي عملية طويلة، فيظل يرد على المستخدم</td></tr>
<tr><td><b>Resource sharing</b> <span class="sl">16</span></td><td>الـ processes ما تقدر تتشارك الموارد إلا بتقنيات مثل shared memory و message passing، ولازم المبرمج يرتبها بنفسه. أما الـ threads فتتشارك ذاكرة وموارد الـ process تلقائيا</td></tr>
<tr><td><b>Economy</b> <span class="sl">17</span></td><td>تخصيص ذاكرة وموارد لـ process جديد مكلف. الـ threads تتشارك موارد الـ process، فإنشاؤها والـ context-switch بينها أرخص</td></tr>
<tr><td><b>Scalability</b> <span class="sl">17</span></td><td>الفايدة أكبر في الأجهزة multiprocessor: الـ threads تشتغل بالتوازي على cores مختلفة</td></tr></tbody></table>
<div class="box warn"><b>ملاحظة على سلايد 16</b>جملة Resource sharing في السلايد ناقصة: تقول بس إن الـ processes تحتاج shared memory أو message passing. الفكرة الكاملة (من الكتاب): الـ <b>threads تتشارك ذاكرة وموارد الـ process اللي تنتمي له بشكل افتراضي</b>، وهذا هو الفرق اللي يخلي resource sharing ميزة للـ threads.</div>
<div class="box key"><b>حفظ الفوائد الأربع</b><b>RRES</b>: <b>R</b>esponsiveness، <b>R</b>esource sharing، <b>E</b>conomy، <b>S</b>calability.</div>

<h2>10. User Threads و Kernel Threads <span class="sl">سلايد 18</span></h2>
<table class="stack"><thead><tr><th></th><th>User-level threads</th><th>Kernel-level threads</th></tr></thead><tbody>
<tr><td>مين يديرها</td><td><b>user-level thread library</b></td><td>الـ <b>operating system</b> مباشرة</td></tr>
<tr><td>الـ kernel يدري عنها؟</td><td><b>لا</b> (kernel is not aware of them)</td><td>نعم</td></tr>
<tr><td>الدعم</td><td>مكتبة في برنامج المستخدم</td><td>مدعومة بالكامل في الأنظمة الحديثة: Windows XP، Linux، macOS، Solaris</td></tr></tbody></table>

<h2>11. نماذج الـ Multithreading <span class="sl">سلايد 19 إلى 22</span></h2>
<p>لازم يكون فيه <b>mapping</b> (ربط) بين الـ user threads والـ kernel threads عشان تقدر تشتغل على الـ CPU <span class="sl">19</span>. ثلاث نماذج:</p>
<table class="stack"><thead><tr><th>النموذج</th><th>الربط</th><th>الميزة / العيب</th><th>مثال السلايد</th></tr></thead><tbody>
<tr><td><b>Many-to-One</b> <span class="sl">20</span></td><td>user threads كثيرة ← <b>kernel thread واحد</b></td><td>لو thread واحد سوى blocking، <b>الكل يتوقف</b>. أنظمة قليلة تستخدمه الحين</td><td><b>Solaris Green Threads</b></td></tr>
<tr><td><b>One-to-One</b> <span class="sl">21</span></td><td>كل user thread ← kernel thread خاص فيه. إنشاء user thread يسوي kernel thread</td><td>concurrency أكثر من Many-to-One</td><td><b>Word Processors</b> (مثل MS Word)</td></tr>
<tr><td><b>Many-to-Many</b> <span class="sl">22</span></td><td>user threads كثيرة ← kernel threads كثيرة (عدد أقل أو مساوي)</td><td>الـ OS يسوي عدد كافي من الـ kernel threads</td><td><b>Network servers</b> عليها ضغط عالي</td></tr></tbody></table>
<div class="box img"><b>صور سلايد 20 إلى 22</b>كل رسمة فيها مربع مقسوم بخط: فوق <b>user space</b> فيه 4 user threads (خطوط متعرجة)، وتحت <b>kernel space</b> فيه kernel threads.<br>
<b>Many-to-One</b>: الأربع user threads تلتقي في نقطة وحدة وتنزل لـ kernel thread <b>واحد</b>.<br>
<b>One-to-One</b>: كل user thread له خط مستقيم ينزل لـ kernel thread خاص فيه (4 فوق، 4 تحت).<br>
<b>Many-to-Many</b>: الأربع user threads تلتقي في نقطة وتتوزع على <b>3</b> kernel threads.</div>
<div class="box sx"><b>تفاصيل الأمثلة</b><b>Solaris Green Threads</b> <span class="sl">20</span>: نظام threads قديم على مستوى المستخدم في Solaris. كل إدارة الـ threads (الإنشاء، الجدولة، التبديل) كانت في <b>user space</b> ليس في الـ kernel. العيب: لو user thread سوى blocking system call، <b>الـ process كله يتوقف</b>.<br>
<b>MS Word</b> <span class="sl">21</span>: threads منفصلة لتحديث الواجهة (UI updates)، التدقيق الإملائي الفوري، والحفظ التلقائي (auto-save). كل واحد يصير kernel thread، فيشتغلون بتوازي حقيقي على CPU متعدد الأنوية.<br>
<b>Network server</b> <span class="sl">22</span>: يسوي user thread لكل طلب من client، بس يربطها بعدد محدود من الـ kernel threads (مثلا بعدد الـ cores). لو kernel thread فضى، الـ kernel يشغل عليه user thread ثاني، فالـ throughput يظل عالي.</div>
<div class="box warn"><b>كيف تفرقون في الامتحان</b>"thread واحد يوقف الكل" = <b>Many-to-One</b>. "كل user thread يسوي kernel thread" = <b>One-to-One</b>. "عدد محدود من الـ kernel threads يخدم user threads كثيرة" = <b>Many-to-Many</b>. والعيب في One-to-One (من الكتاب): كثرة الـ kernel threads ممكن تثقل النظام.</div>

<h1>الجزء 3.3: Inter-Process Communication (IPC)</h1>
<h2>12. Independent ضد Cooperating <span class="sl">سلايد 23</span></h2>
<p>الـ processes في النظام يا <b>independent</b> (مستقلة، ما تأثر ولا تتأثر) يا <b>cooperating</b> (متعاونة): تقدر تأثر أو تتأثر بـ processes ثانية، ومنها مشاركة البيانات.</p>
<p><b>أسباب التعاون</b>: Information sharing، Computation speedup (تسريع الحساب)، Modularity (تقسيم النظام لأجزاء)، Convenience (الراحة).</p>
<p>الـ cooperating processes تحتاج <b>IPC</b>، وفيه نموذجين: <b>Shared memory</b> و <b>Message passing</b>.</p>

<h2>13. رسمة النموذجين <span class="sl">سلايد 24</span></h2>
<div class="box img"><b>صورة سلايد 24</b><b>(a) Shared memory</b>: عمود فيه process A فوق، تحته منطقة <b>shared memory</b>، تحتها process B، وتحت الـ kernel. سهم من process A ينزل للـ shared memory، وسهم من process B يطلع لها. يعني الاثنين يكتبون ويقرون من نفس المنطقة <b>بدون ما يمرون على الـ kernel</b>.<br>
<b>(b) Message passing</b>: process A و process B فوق، وتحت عند الـ kernel <b>message queue</b> فيها رسائل m0, m1, m2, m3 ... mn. سهم من process B ينزل للطابور، وسهم من الطابور يطلع لـ process A. يعني الرسائل <b>تمر عن طريق الـ kernel</b>.</div>

<h2>14. Shared Memory <span class="sl">سلايد 25</span></h2>
<ul><li>الـ processes تتواصل عن طريق <b>منطقة ذاكرة مشتركة</b> (common memory region).</li>
<li>التواصل تحت تحكم <b>user processes</b> ليس الـ operating system.</li>
<li>لازم الـ processes تضمن <b>ما يصير كتابة بنفس الوقت</b>: يحتاج <b>synchronization</b>.</li>
<li>الـ synchronization الصح يضمن إن الـ process ما يقرا بيانات <b>ما انكتبت لين الحين</b>.</li></ul>
<div class="box sx"><b>مثال السلايد: Producer–Consumer Buffer</b>الـ <b>Producer</b> يكتب عناصر في <b>circular buffer</b> مشترك، والـ <b>Consumer</b> يقرا العناصر من نفس الـ buffer. لازم ينسقون عشان: الـ consumer ما يقرا من buffer <b>فاضي</b>، والـ producer ما يكتب فوق buffer <b>مليان</b>.</div>
<div class="box ex"><b>مثال من الحياة</b>سبورة في البيت: الأم تكتب قائمة المقاضي (producer) والأب يقراها ويشتري (consumer). لو الأب قرا قبل ما تكتب، بيروح ما يجيب شي. ولو السبورة مليانة، ما تقدر تكتب لين يمسح. هذا هو الـ synchronization.</div>

<h2>15. Message Passing <span class="sl">سلايد 26 و27</span></h2>
<ul><li>يخلي الـ processes تتواصل وتتزامن <b>بدون shared memory</b>.</li>
<li>منتشر في <b>distributed systems</b> اللي الـ processes فيها على أجهزة مختلفة.</li>
<li>فيه عمليتين أساسيتين: <code>send(message)</code> و <code>receive(message)</code>.</li>
<li>الرسائل ممكن تكون <b>fixed</b> أو <b>variable size</b>.</li>
<li>يحتاج <b>communication link</b> بين الـ processes، يتنفذ بشكل منطقي (logically) بدون الاهتمام بتفاصيل الـ hardware.</li></ul>
<table class="stack"><thead><tr><th></th><th>Direct communication</th><th>Indirect communication</th></tr></thead><tbody>
<tr><td>الفكرة</td><td>الـ processes <b>تسمي بعض صراحة</b></td><td>الـ processes تتواصل عن طريق <b>mailboxes / ports</b></td></tr>
<tr><td>مثال السلايد</td><td><code>send(P, msg)</code> ← يرسل لـ process P<br><code>receive(Q, msg)</code> ← يستقبل من process Q</td><td><code>send(MailboxA, msg)</code><br><code>receive(MailboxA, msg)</code></td></tr>
<tr><td>تشبيه</td><td>تعطون الرسالة للشخص بيده</td><td>تحطون الرسالة في صندوق بريد، وأي أحد له الصندوق ياخذها</td></tr></tbody></table>

<h3>مقارنة النموذجين</h3>
<table class="stack"><thead><tr><th></th><th>Shared Memory</th><th>Message Passing</th></tr></thead><tbody>
<tr><td>كيف</td><td>منطقة ذاكرة مشتركة</td><td>send و receive</td></tr>
<tr><td>مين يتحكم</td><td>الـ user processes</td><td>عن طريق الـ kernel (message queue)</td></tr>
<tr><td>المسؤولية</td><td>الـ processes لازم تسوي synchronization</td><td>الـ send/receive نفسها تنظم التواصل</td></tr>
<tr><td>وين ينفع</td><td>processes على نفس الجهاز</td><td>distributed systems وأجهزة مختلفة</td></tr>
<tr><td>مثال</td><td>Producer–Consumer buffer</td><td>send(P, msg)، mailboxes</td></tr></tbody></table>

<h1>Lab 3.1: إدارة المهام في Windows</h1>
<h2>16. مصطلحات الـ Task Manager <span class="sl">سلايد 28</span></h2>
<p>السلايد يقول ارجعوا للـ <b>Lab Manual</b> للأنشطة، ويعطي المصطلحات اللي بتشوفونها:</p>
<table class="stack"><thead><tr><th>المصطلح</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Process</b></td><td>برنامج شغال له ذاكرته الخاصة، مثل <code>notepad.exe</code></td></tr>
<tr><td><b>Thread</b></td><td>أصغر وحدة يقدر الـ scheduler يشغلها داخل الـ process</td></tr>
<tr><td><b>PID</b></td><td>رقم الـ process (process ID)</td></tr>
<tr><td><b>Priority</b></td><td>قد إيش الـ scheduler يستعجل في تشغيله</td></tr>
<tr><td><b>Affinity</b></td><td>أي cores في الـ CPU مسموح للـ process يستخدمها</td></tr></tbody></table>
<div class="box ex"><b>في الـ lab (زيادة توضيح)</b>افتحوا Task Manager بـ Ctrl+Shift+Esc ← تبويب <b>Details</b> تشوفون الـ PID لكل process. كليك يمين على process ← <b>Set priority</b> تغيرون الأولوية، و <b>Set affinity</b> تختارون الـ cores. وتقدرون تضيفون عمود <b>Threads</b> عشان تشوفون كم thread في كل process. وافتحوا Notepad مرتين: بتشوفون اثنين processes كل واحد بـ PID مختلف من نفس البرنامج.</div>
<p>سلايد 29 قائمة المراجع: كتاب Operating System Concepts (Silberschatz, Galvin, Gagne)، الطبعة العاشرة.</p>

<div class="box key"><b>قبل الامتحان: checklist</b>1) Process = program in execution، والـ program ساكن على الـ disk. 2) الحالات الخمس والأسهم الستة (admitted, dispatch, interrupt, I/O wait, I/O completion, exit)، ولا تنسون إن Waiting يرجع Ready ليس Running. 3) حقول الـ PCB (اسمه كمان TCB) وأهمها PC و registers. 4) الـ threads تتشارك code/data/files، وكل thread له registers/stack/PC. 5) الفوائد الأربع. 6) user threads (library، الـ kernel ما يدري) ضد kernel threads. 7) Many-to-One / One-to-One / Many-to-Many مع أمثلتها. 8) Shared memory (synchronization، producer-consumer) ضد Message passing (send/receive، direct ضد indirect).</div>
`,
defs:[
['Process','A program in execution; it becomes a process when the OS loads and starts it.','5'],
['Program','Code stored on disk that does nothing by itself (passive).','5'],
['PID (Process ID)','A unique number the OS uses to identify and manage a process; shown in Task Manager.','6, 10'],
['Process states','The stage of a process\'s life cycle: new, ready, running, waiting (blocked), terminated.','7-8'],
['New','The process is being created.','8'],
['Ready','The process is prepared to run and waiting to be assigned to the CPU.','8'],
['Running','The process\'s instructions are being executed.','8'],
['Waiting / Blocked','The process is waiting for an event such as disk I/O, user input or a lock.','8'],
['Terminated','The process has finished execution or was killed.','8'],
['Scheduler dispatch','The transition from ready to running when the scheduler gives the process the CPU.','7'],
['PCB (Process Control Block)','A data structure the OS uses to keep track of process information and manage execution; also called Task Control Block (TCB).','9'],
['Program counter','PCB field that holds the address of the next instruction to execute.','10'],
['Registers (PCB)','Saved CPU register values, restored later so the process continues correctly after a switch.','11'],
['Memory limits','PCB field describing the process memory layout (page tables, segment tables, ranges).','11'],
['Accounting information','PCB field holding CPU time used, elapsed clock time and time limits.','11'],
['Context switch','Saving the state of one process in its PCB and restoring another process\'s state so it can run.','10-11'],
['Thread','The smallest schedulable unit inside a process; threads share the process code, data and files.','12, 28'],
['Multithreaded process','A process with several threads, each with its own registers, stack and PC, sharing code, data and files.','13'],
['Responsiveness','A multithreaded program keeps running even if part of it is blocked or doing a long task.','16'],
['Economy','Threads share process resources, so creating and switching them is cheaper than for processes.','17'],
['Scalability','Threads can run in parallel on different cores in a multiprocessor system.','17'],
['User-level threads','Threads managed by a user-level thread library; the kernel is not aware of them.','18'],
['Kernel-level threads','Threads managed directly by the operating system, e.g. in Windows, Linux, macOS.','18'],
['Many-to-One model','Many user threads mapped to one kernel thread; one blocking thread blocks all. E.g. Solaris Green Threads.','20'],
['One-to-One model','Each user thread maps to its own kernel thread; more concurrency. E.g. MS Word threads.','21'],
['Many-to-Many model','Many user threads mapped to many (fewer or equal) kernel threads. E.g. network servers with high load.','22'],
['Cooperating process','A process that can affect or be affected by other processes, including sharing data.','23'],
['IPC','Inter-Process Communication: the mechanism cooperating processes use to exchange data; two models.','23'],
['Shared memory','IPC model where processes share a common memory region; controlled by user processes and needs synchronization.','25'],
['Producer-consumer problem','A producer writes into a shared circular buffer and a consumer reads from it; they must coordinate on empty and full buffer.','25'],
['Message passing','IPC model using send(message) and receive(message) without shared memory; common in distributed systems.','26'],
['Direct communication','Processes name each other explicitly, e.g. send(P, msg), receive(Q, msg).','27'],
['Indirect communication','Processes communicate through mailboxes or ports, e.g. send(MailboxA, msg).','27'],
['Priority','How urgently the scheduler runs a process.','28'],
['Affinity','Which CPU cores a process may use.','28']],
quiz:[
["A program becomes a process when:",["It is saved on disk","It is compiled","It is deleted","The OS loads it and starts running it"],3,"سلايد 5."],
["A process waiting for its turn on the CPU is in which state?",["New","Waiting","Ready","Terminated"],2,"سلايد 8."],
["A running process requests data from the disk. It moves to:",["Ready","Waiting","New","Terminated"],1,"سلايد 7: I/O or event wait."],
["When the I/O of a waiting process completes, the process moves to:",["Ready","Running","Terminated","New"],0,"سلايد 7: يرجع Ready ليس Running."],
["The transition from ready to running is called:",["Admitted","Interrupt","Exit","Scheduler dispatch"],3,"سلايد 7."],
["Which PCB field holds the address of the next instruction?",["Process state","List of open files","Program counter","Accounting information"],2,"سلايد 10."],
["The PCB is also called:",["Thread Control Block","Task Control Block","Process Table Block","Kernel Control Block"],1,"سلايد 9."],
["Which is NOT shared among threads of the same process?",["Stack","Code","Data","Open files"],0,"سلايد 13."],
["Creating and switching threads is cheaper than processes. This benefit is called:",["Responsiveness","Scalability","Modularity","Economy"],3,"سلايد 17."],
["User-level threads are managed by:",["The kernel","The hardware","A user-level thread library","The hypervisor"],2,"سلايد 18."],
["In which model does one blocking thread block the entire process?",["One-to-One","Many-to-One","Many-to-Many","Two-level"],1,"سلايد 20."],
["A network server maps many client threads to a limited set of kernel threads. This is:",["Many-to-Many","Many-to-One","One-to-One","Single-threaded"],0,"سلايد 22."],
["In shared memory IPC, communication is controlled by:",["The operating system","The network","The mailbox","The user processes"],3,"سلايد 25."],
["send(MailboxA, msg) is an example of:",["Direct communication","Shared memory","Indirect communication","Context switch"],2,"سلايد 27."],
["Which CPU cores a process may use is called its:",["Priority","Affinity","PID","Thread"],1,"سلايد 28."]],
sum:`<h3>Chapter 3: Process Management</h3><ul>
<li>A process is a program in execution; a program is passive code on disk. One program can create many processes. Each process gets a unique PID.</li>
<li>Process states: new, ready, running, waiting (blocked), terminated. Transitions: admitted, scheduler dispatch, interrupt, I/O or event wait, I/O or event completion, exit. A waiting process returns to ready, never directly to running.</li>
<li>The PCB (Task Control Block) stores the pointer, process state, PID, program counter, registers, memory limits, open files and accounting information, so a process can resume after a context switch.</li>
<li>A thread is the smallest schedulable unit inside a process. Threads share code, data and files but each has its own registers, stack and PC. Thread creation is light-weight; process creation is heavy-weight.</li>
<li>Benefits of multithreading: responsiveness, resource sharing, economy and scalability. User threads are managed by a library (the kernel is unaware); kernel threads are managed by the OS.</li>
<li>Multithreading models: many-to-one (one blocking thread blocks all, Solaris Green Threads), one-to-one (more concurrency, MS Word) and many-to-many (network servers).</li>
<li>Cooperating processes need IPC. Shared memory uses a common region controlled by user processes and needs synchronization (producer-consumer). Message passing uses send and receive, through direct naming or indirect mailboxes.</li></ul>`});
