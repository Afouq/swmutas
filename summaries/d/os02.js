reg('os',{id:'c2',t:'Chapter 2: Introduction to Linux',en:'Chapter 2: Introduction to Linux',
src:'المصدر: سلايدات Chapter 2 (23 سلايد). لقطات الـ terminal في السلايدات قريتها من الصور وكتبتها كنص. موضوع 2.5 (Directory structure commands) مذكور في قائمة المواضيع بس ما له سلايدات.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2 إلى 4</span>
<b>2.1</b> مقدمة عن Unix ← <b>2.2</b> تاريخه ← <b>2.3</b> خصائصه الأساسية ← <b>2.4</b> أوامر Unix الأساسية (clear, echo, date, whoami, who, exit, uname, pwd, passwd, cal, ls) ← <b>2.5</b> أوامر الـ directory structure.<br>
<b>Outcomes</b> <span class="sl">سلايد 3</span>: Outcome 1 = تشرحون إيش هو الـ OS وكيف يشتغل. Outcome 5 = تفحصون إدارة أجهزة الـ I/O وإدارة الملفات (file management).<br>
الفصل قصير، بس أسئلته عملية: "إيش الأمر اللي يطلع كذا؟" أو "إيش يطلع لو كتبتوا كذا؟". فاحفظوا كل أمر مع مثاله، وجربوه في الـ terminal في الـ lab.</div>
<div class="box warn"><b>ملاحظة عن السلايدات</b>قائمة المواضيع (سلايد 4) فيها <b>2.5 Directory structure commands</b>، بس الملف ما فيه أي سلايد لهذا الموضوع (آخر سلايد أوامر هو ls). ارجعوا للـ lab manual أو اسألوا الأستاذ إذا داخل في الامتحان.</div>

<h1>الجزء 2.1 إلى 2.3: Unix و Linux</h1>
<h2>1. مقدمة عن Unix <span class="sl">سلايد 5</span></h2>
<ul><li><b>Unix</b> نظام تشغيل قوي (robust)، <b>multi-tasking</b> و <b>multi-user</b>.</li>
<li>لعب دور كبير في تطوير أنظمة التشغيل الحديثة.</li>
<li>أثر على أنظمة مثل <b>Linux</b> و <b>BSD</b>.</li></ul>
<div class="box ex"><b>ليش الفصل اسمه Linux والكلام عن Unix؟</b>Linux نظام <b>Unix-like</b>: مبني على أفكار Unix ويستخدم نفس الأوامر تقريبا (ls, pwd, date...). فكل الأوامر اللي بتشوفونها في الفصل تشتغل في Ubuntu اللي تستخدمونه في الـ lab. (Linux نفسه بدأ سنة 1991 على يد Linus Torvalds، وهذي معلومة زيادة ليس من السلايد.)</div>

<h2>2. التاريخ والتطوير <span class="sl">سلايد 6</span></h2>
<ul><li><b>البداية</b>: آخر الستينات وأول السبعينات (late 1960s – early 1970s) في <b>Bell Labs</b> التابعة لـ <b>AT&amp;T</b>.</li>
<li>انكتب أول شي بـ <b>assembly language</b>، وبعدين أعاد كتابته <b>Dennis Ritchie</b> بلغة <b>C</b>.</li>
<li>لأنه مكتوب بلغة high-level (C)، صار <b>portable</b>: ينقل ويشتغل على hardware مختلف.</li></ul>
<div class="box warn"><b>سؤال متوقع</b>"ليش Unix صار portable؟" الجواب: لأنه انكتب من جديد بلغة <b>C</b> (high-level language) بدل assembly. الـ assembly مربوطة بنوع معالج واحد، أما C تقدرون تعيدون ترجمتها (compile) لأي جهاز.</div>

<h2>3. الخصائص الأساسية لـ Unix <span class="sl">سلايد 7 إلى 9</span></h2>
<table class="stack"><thead><tr><th>الخاصية</th><th>الشرح</th></tr></thead><tbody>
<tr><td><b>Multi-user capability</b> <span class="sl">7</span></td><td>يدعم عدة مستخدمين بنفس الوقت. كل مستخدم له بيئته (environment) وملفاته الخاصة. ويخلي مشاركة الموارد فعالة.</td></tr>
<tr><td><b>Multitasking</b> <span class="sl">7</span></td><td>يشغل عدة processes بنفس الوقت، فالمستخدم يقدر يشغل كذا برنامج مع بعض (concurrently).</td></tr>
<tr><td><b>Portability</b> <span class="sl">8</span></td><td>سهل تعديله ونقله لـ hardware platforms مختلفة. موجود على أجهزة كثيرة من الـ servers للـ PCs.</td></tr>
<tr><td><b>Shell</b> <span class="sl">8</span></td><td>واجهة سطر أوامر (command-line interface) بين المستخدم والنظام. يدعم <b>shell scripting</b> لأتمتة المهام. يشتغل كـ <b>interface</b> وكـ <b>programming environment</b> بنفس الوقت.</td></tr>
<tr><td><b>Security and Permissions</b> <span class="sl">9</span></td><td>كل ملف و process له <b>owner</b> وصلاحيات محددة. الـ permissions تحدد مين يقدر <b>read</b> أو <b>write</b> أو <b>execute</b> الملف.</td></tr>
<tr><td><b>Networking Capability</b> <span class="sl">9</span></td><td>دعم مبكر لشبكات <b>TCP/IP</b>، فهو مثالي للـ servers وإدارة الشبكات.</td></tr></tbody></table>
<div class="box key"><b>حفظ الخصائص الست</b>"<b>M</b>ulti-user، <b>M</b>ultitasking، <b>P</b>ortability، <b>S</b>hell، <b>S</b>ecurity، <b>N</b>etworking" = MM PSS N.</div>
<div class="box ex"><b>مثال على الـ Shell</b>الـ shell مثل موظف خدمة العملاء: تكتبون له طلبكم (أمر)، يوصله للنظام (الـ kernel)، ويرجع لكم الجواب. ولو عندكم طلبات تتكرر كل يوم، تكتبونها مرة وحدة في ملف (shell script) وهو ينفذها كلها.</div>

<h1>الجزء 2.4: أوامر Unix الأساسية</h1>
<p>كل الأوامر تنكتب في الـ <b>terminal</b> بعد الـ <b>prompt</b>. في لقطات السلايدات الـ prompt شكله <code>shct@shct-VirtualBox:~$</code>، يعني: اسم المستخدم shct، على جهاز اسمه shct-VirtualBox، والمجلد الحالي <code>~</code> (مجلد الـ home)، وعلامة <code>$</code> تعني مستخدم عادي. وفي بعض السلايدات مكتوب <code>$ date</code>: الـ <code>$</code> هني بس رمز الـ prompt، ما تكتبونه.</p>

<h2>4. clear <span class="sl">سلايد 10</span></h2>
<p>يمسح شاشة الـ terminal لما تكون مزحومة بأوامر ونتايج كثيرة.</p>
<pre><code>shct@shct-VirtualBox:~$ clear</code></pre>
<p><b>Action</b>: الشاشة تصير نظيفة والـ prompt يطلع فوق. (الأوامر القديمة ما تنحذف من الـ history، بس تختفي من الشاشة.)</p>

<h2>5. echo <span class="sl">سلايد 11</span></h2>
<p>يعرض سطر نص (string) تعطونه كـ argument. يستخدم كثير في الـ scripting عشان يطبع رسائل أو قيم المتغيرات.</p>
<pre><code>$ echo "Hello World"
Hello World</code></pre>
<div class="box img"><b>صورة سلايد 11</b>لقطة terminal: <code>shct@shct-VirtualBox:~$ echo "Welcome to Unix Command Practice!"</code> وتحتها النتيجة <code>Welcome to Unix Command Practice!</code> بدون علامات التنصيص.</div>

<h2>6. date <span class="sl">سلايد 12</span></h2>
<p>يعرض أو يضبط (sets) تاريخ ووقت النظام. بدون خيارات يعرض التاريخ والوقت الحالي، مثل <code>Mon Mar 15 08:30:00 PDT 2021</code>.</p>
<table class="stack"><thead><tr><th>الأمر</th><th>يعرض</th><th>النتيجة في لقطة السلايد</th></tr></thead><tbody>
<tr><td><code>date</code></td><td>التاريخ والوقت</td><td><code>Thu Oct  9 20:51:21 GST 2014</code></td></tr>
<tr><td><code>date "+%D"</code></td><td>التاريخ بس بصيغة MM/DD/YY</td><td><code>10/09/14</code></td></tr>
<tr><td><code>date "+%T"</code></td><td>الوقت بس بصيغة HH:MM:SS</td><td><code>20:54:55</code></td></tr></tbody></table>
<div class="box warn"><b>انتبهوا لـ %D</b><code>10/09/14</code> معناها <b>October 9, 2014</b> (شهر/يوم/سنة على الطريقة الأمريكية) ليس 10 سبتمبر. وحرف <b>D</b> كبير = Date، و <b>T</b> كبير = Time. و GST في اللقطة = Gulf Standard Time (توقيت الخليج).</div>

<h2>7. whoami <span class="sl">سلايد 13</span></h2>
<p>يعرض <b>اسم المستخدم الحالي</b> (اللي كتب الأمر).</p>
<pre><code>shct@shct-VirtualBox:~$ whoami
shct</code></pre>

<h2>8. who <span class="sl">سلايد 14</span></h2>
<p>يعرض قائمة <b>كل المستخدمين المسجلين دخول</b> في النظام حاليا، مع تفاصيل: اسم المستخدم، الـ terminal، وتاريخ ووقت الدخول. مثال السلايد: <code>john tty7 2021-03-15 08:30 (:0)</code>.</p>
<pre><code>shct@shct-VirtualBox:~$ who
shct     :0          2024-09-17 11:54 (:0)
shct     pts/11      2024-09-17 11:54 (:0)</code></pre>
<p>نفس المستخدم ظاهر مرتين لأنه داخل من الشاشة الرسومية (<code>:0</code>) ومن نافذة terminal (<code>pts/11</code>).</p>
<div class="box warn"><b>whoami ضد who</b><code>whoami</code> = أنا مين؟ (اسم واحد). <code>who</code> = مين كل اللي داخلين الحين؟ (قائمة مع الوقت والـ terminal). سؤال مضمون تقريبا.</div>

<h2>9. exit <span class="sl">سلايد 15</span></h2>
<p>ينهي الجلسة الحالية (session) أو يسكر نافذة الـ terminal.</p>
<pre><code>shct@shct-VirtualBox:~$ exit</code></pre>

<h2>10. uname <span class="sl">سلايد 16</span></h2>
<p>يعرض معلومات النظام مثل اسم الـ <b>kernel</b> ونسخته. بالخيارات يعرض معلومات hardware و software أكثر.</p>
<pre><code>shct@shct-VirtualBox:~$ uname
Linux
shct@shct-VirtualBox:~$ uname -a
Linux shct-VirtualBox 4.2.0-16-generic #19-Ubuntu SMP Thu Oct 8 14:46:51 UTC 2015 i686 i686 i686 GNU/Linux</code></pre>
<p><code>uname</code> بروحه يعطي اسم الـ kernel بس (Linux). <code>uname -a</code> (a = all) يعطي كل شي: اسم الـ kernel، اسم الجهاز (host)، نسخة الـ kernel، تاريخ بنائه، نوع المعالج، والـ OS.</p>

<h2>11. pwd <span class="sl">سلايد 17</span></h2>
<p>اختصار <b>Print Working Directory</b>: يعرض المسار الكامل (full path) للمجلد اللي أنتم فيه الحين.</p>
<pre><code>shct@shct-VirtualBox:~$ pwd
/home/shct</code></pre>
<p>مثال السلايد: <code>/home/john</code>. لاحظوا إن <code>~</code> في الـ prompt هي نفسها <code>/home/shct</code>.</p>

<h2>12. passwd <span class="sl">سلايد 18</span></h2>
<p>يحدث الـ authentication token للمستخدم، يعني <b>يغير كلمة المرور</b>. ممكن يطلب كلمة المرور الحالية للتأكيد.</p>
<pre><code>$ passwd
Changing password for test.
Current UNIX password:
Enter new UNIX password:
Retype new UNIX password:
passwd: password updated successfully</code></pre>
<p>ملاحظة: وأنتم تكتبون كلمة المرور ما يطلع شي على الشاشة (ولا نجوم)، هذا طبيعي للحماية.</p>

<h2>13. cal <span class="sl">سلايد 19 و20</span></h2>
<p>يعرض <b>تقويم</b> (calendar) الشهر الحالي، وبالخيارات يعرض شهور وسنين ثانية.</p>
<table class="stack"><thead><tr><th>الأمر</th><th>النتيجة</th></tr></thead><tbody>
<tr><td><code>cal</code></td><td>تقويم الشهر الحالي، واليوم الحالي مظلل <span class="sl">19</span></td></tr>
<tr><td><code>cal 7 2025</code></td><td>شهر معين من سنة معينة: الشهر رقم من 1 إلى 12، والسنة 4 أرقام. هني July 2025 <span class="sl">19</span></td></tr>
<tr><td><code>cal 2023</code></td><td>السنة كاملة 2023 <span class="sl">20</span></td></tr>
<tr><td><code>cal 10</code></td><td>حسب السلايد: شهر October من السنة الحالية <span class="sl">20</span></td></tr></tbody></table>
<div class="box sx"><b>سلايد 19: نتيجة cal 7 2025</b><pre><code>     July 2025
Su Mo Tu We Th Fr Sa
       1  2  3  4  5
 6  7  8  9 10 11 12
13 14 15 16 17 18 19
20 21 22 23 24 25 26
27 28 29 30 31</code></pre>في لقطة السلايد اسم الشهر والأيام طالعة بالعربي (يوليو، والحروف ح ن ث ر خ ج س) لأن لغة الجهاز عربي، بس الأرقام نفسها: أول يوليو 2025 يوم ثلاثاء.</div>
<div class="box warn"><b>تنبيه عن cal 10</b>في أغلب نسخ Linux الحالية، رقم واحد بعد cal ينفهم كـ <b>سنة</b>، فـ <code>cal 10</code> ممكن يعرض تقويم <b>سنة 10 ميلادية</b> كاملة ليس شهر أكتوبر. في الامتحان جاوبوا مثل السلايد (cal 10 = أكتوبر السنة الحالية)، بس في الـ lab لو تبون شهر معين اكتبوا الشهر والسنة مع بعض، مثلا <code>cal 10 2026</code>.</div>

<h2>14. ls وأوامر إدارة الملفات <span class="sl">سلايد 21 و22</span></h2>
<p><b>File Management Commands</b> = أوامر لإنشاء وعرض وتعديل وحذف الملفات والمجلدات (directories). أولها <b>ls</b>: يعرض أسماء الملفات والمجلدات في المجلد الحالي.</p>
<p><b>Syntax</b>: <code>ls [options] [file/directory]</code></p>
<table class="stack"><thead><tr><th>الأمر</th><th>الخيار</th><th>إيش يسوي</th></tr></thead><tbody>
<tr><td><code>ls</code></td><td>بدون</td><td>يعرض الملفات والمجلدات في المجلد الحالي</td></tr>
<tr><td><code>ls -l</code></td><td><b>Long listing format</b></td><td>تفاصيل كل ملف: permissions، عدد الـ links، اسم الـ owner، اسم الـ group، الحجم، الـ timestamp، واسم الملف</td></tr>
<tr><td><code>ls -a</code></td><td><b>All files</b></td><td>يعرض كل شي حتى <b>الملفات المخفية</b> (hidden) اللي اسمها يبدأ بنقطة <code>.</code></td></tr>
<tr><td><code>ls -lh</code></td><td><b>Human-readable</b> مع -l</td><td>نفس -l بس الحجم بصيغة مفهومة (KB, MB) بدل bytes</td></tr>
<tr><td><code>ls -r</code></td><td><b>Reverse order</b></td><td>يعكس الترتيب (أبجدي معكوس)</td></tr></tbody></table>
<div class="box sx"><b>سلايد 22: أمثلة ls مع wildcards</b><table class="stack"><thead><tr><th>الأمر</th><th>المعنى</th></tr></thead><tbody>
<tr><td><code>$ ls</code></td><td>يعرض الملفات في المجلد</td></tr>
<tr><td><code>$ ls -a</code></td><td>كل الملفات حتى اللي أسماءها تبدأ بنقطة (المخفية)</td></tr>
<tr><td><code>$ ls -l</code></td><td>الملفات مع خصائصها (attributes)</td></tr>
<tr><td><code>$ ls *.txt</code></td><td>كل ملفات النص (اللي تنتهي بـ .txt)</td></tr>
<tr><td><code>$ ls a*.txt</code></td><td>ملفات النص اللي تبدأ بحرف a</td></tr>
<tr><td><code>$ ls ??a*.txt</code></td><td>ملفات النص اللي <b>الحرف الثالث</b> فيها a</td></tr></tbody></table></div>
<div class="box key"><b>قاعدة الـ wildcards</b><code>*</code> = أي عدد من الحروف (حتى صفر). <code>?</code> = <b>حرف واحد بالضبط</b>. فـ <code>??a*</code> = أي حرفين، بعدهم a، بعدها أي شي.<br>
جربوا: الملفات <code>bank.txt</code>، <code>apple.txt</code>، <code>data.csv</code>، <code>cat.txt</code>.<br>
<code>ls a*.txt</code> ← apple.txt بس.<br>
<code>ls ??a*.txt</code> ← نفحص الحرف الثالث: bank.txt (b,a,<b>n</b>) لا. apple.txt (a,p,<b>p</b>) لا. cat.txt (c,a,<b>t</b>) لا. data.csv ليس txt. فالنتيجة ولا ملف! لو عندنا <code>sea.txt</code> (s,e,<b>a</b>) بيطلع.</div>
<div class="box ex"><b>كيف تقرون سطر من ls -l (مثال توضيحي)</b><pre><code>-rw-r--r-- 1 shct shct 2048 Sep 17 11:54 notes.txt</code></pre>
<code>-rw-r--r--</code> = النوع (<code>-</code> ملف عادي، <code>d</code> مجلد) والصلاحيات ← <code>1</code> = عدد الـ links ← <code>shct</code> = الـ owner ← <code>shct</code> = الـ group ← <code>2048</code> = الحجم بالـ bytes (مع <code>-lh</code> يصير 2.0K) ← <code>Sep 17 11:54</code> = الـ timestamp ← <code>notes.txt</code> = الاسم.</div>
<div class="box warn"><b>غلط طباعي في سلايد 21</b>في بعض الأمثلة مكتوب <code>ls –l</code> و <code>ls –r</code> بشرطة طويلة (–). في الـ terminal لازم تكتبون الشرطة العادية القصيرة <code>-</code> وإلا الأمر يعطي error.</div>

<h2>15. جدول مراجعة كل الأوامر</h2>
<table class="stack"><thead><tr><th>الأمر</th><th>الوظيفة</th></tr></thead><tbody>
<tr><td><code>clear</code></td><td>يمسح الشاشة</td></tr>
<tr><td><code>echo</code></td><td>يطبع نص</td></tr>
<tr><td><code>date</code></td><td>التاريخ والوقت (<code>+%D</code> تاريخ، <code>+%T</code> وقت)</td></tr>
<tr><td><code>whoami</code></td><td>اسم المستخدم الحالي</td></tr>
<tr><td><code>who</code></td><td>كل المستخدمين الداخلين</td></tr>
<tr><td><code>exit</code></td><td>ينهي الجلسة</td></tr>
<tr><td><code>uname</code></td><td>معلومات الـ kernel والنظام (<code>-a</code> كل شي)</td></tr>
<tr><td><code>pwd</code></td><td>المسار الكامل للمجلد الحالي</td></tr>
<tr><td><code>passwd</code></td><td>يغير كلمة المرور</td></tr>
<tr><td><code>cal</code></td><td>التقويم</td></tr>
<tr><td><code>ls</code></td><td>يعرض الملفات (<code>-l -a -h -r</code>)</td></tr></tbody></table>
<div class="box ex"><b>تمرين: حددوا الأمر</b>1) تبون تعرفون في أي مجلد أنتم ← <code>pwd</code>. 2) تبون تشوفون الملفات المخفية مثل <code>.bashrc</code> ← <code>ls -a</code>. 3) تبون تقويم ديسمبر 2026 ← <code>cal 12 2026</code>. 4) تبون الوقت بس ← <code>date "+%T"</code>. 5) تبون تعرفون نسخة الـ kernel ← <code>uname -a</code>. 6) تبون تعرفون مين داخل على السيرفر الحين ← <code>who</code>. 7) تبون أحجام الملفات بالـ KB ← <code>ls -lh</code>.</div>
<p>سلايد 23 قائمة المراجع: كتاب Operating System Concepts (Silberschatz, Galvin, Gagne) وكتاب Garg و Verma.</p>
`,
defs:[
['Unix','A robust, multi-tasking, multi-user operating system developed at AT&T Bell Labs; it influenced Linux and BSD.','5-6'],
['Linux','A Unix-like operating system (e.g. Ubuntu, Fedora, Red Hat) that uses the same basic commands as Unix.','5'],
['Dennis Ritchie','Rewrote Unix in the C language, which made it portable.','6'],
['Portability','The ability to be modified and moved easily to different hardware platforms; Unix gained it by being written in C.','6, 8'],
['Multi-user capability','Unix supports many users at the same time, each with their own environment and files.','7'],
['Multitasking','Running multiple processes or programs at the same time.','7'],
['Shell','The command-line interface between the user and the system; also a programming environment for shell scripts.','8'],
['Shell scripting','Writing commands in a file so the shell runs them to automate tasks.','8'],
['Permissions','Access rights that decide who can read, write or execute a file; every file and process has an owner.','9'],
['Networking capability','Unix had early TCP/IP support, making it ideal for servers and network management.','9'],
['clear','Clears the terminal screen.','10'],
['echo','Displays a line of text or the value of a variable.','11'],
['date','Displays or sets the system date and time; +%D shows the date, +%T shows the time.','12'],
['whoami','Displays the username of the current user.','13'],
['who','Lists all users currently logged in, with terminal and login date and time.','14'],
['exit','Ends the current session or closes the terminal.','15'],
['uname','Displays system information such as the kernel name; uname -a shows all details.','16'],
['pwd','Print Working Directory: shows the full path of the current directory.','17'],
['passwd','Changes the user\'s password (authentication token).','18'],
['cal','Displays a calendar: the current month, a given month and year (cal 7 2025) or a whole year (cal 2023).','19-20'],
['ls','Lists the files and directories in the current directory.','21'],
['ls -l','Long listing: permissions, links, owner, group, size, timestamp and name.','21'],
['ls -a','Lists all files including hidden files whose names start with a dot.','21'],
['ls -lh','Long listing with human-readable file sizes (KB, MB).','21'],
['ls -r','Lists files in reverse order.','21'],
['Wildcards * and ?','* matches any number of characters; ? matches exactly one character, e.g. ls ??a*.txt.','22'],
['File management commands','Commands used for creating, viewing, modifying and deleting files and directories.','21']],
quiz:[
["Where was Unix originally developed?",["Microsoft","IBM","AT&T Bell Labs","Oracle"],2,"سلايد 6."],
["Why did Unix become portable across hardware?",["It was written in assembly","It was rewritten in the C language","It had a GUI","It used TCP/IP"],1,"سلايد 6."],
["Which Unix feature acts as both a command interface and a programming environment?",["The shell","Portability","Permissions","The kernel"],0,"سلايد 8."],
["Which command shows the username of the current user?",["who","pwd","uname","whoami"],3,"سلايد 13."],
["Which command lists all users currently logged in?",["whoami","ls","who","echo"],2,"سلايد 14."],
["What does pwd display?",["The password","The full path of the current directory","The list of files","The date"],1,"سلايد 17."],
["Which command displays only the current time?",["date \"+%T\"","date \"+%D\"","cal","uname -a"],0,"سلايد 12."],
["Which command shows the calendar of July 2025?",["cal 2025 7","cal July","date 7 2025","cal 7 2025"],3,"سلايد 19."],
["Which option of ls shows hidden files?",["-l","-r","-a","-h"],2,"سلايد 21."],
["ls -lh differs from ls -l because it:",["Shows hidden files","Shows sizes in KB/MB","Reverses the order","Shows only directories"],1,"سلايد 21."],
["ls ??a*.txt lists text files whose:",["Third letter is a","First letter is a","Second letter is a","Last letter is a"],0,"سلايد 22."],
["uname -a displays:",["All logged-in users","All files","The current user","Kernel, host and OS version details"],3,"سلايد 16."]],
sum:`<h3>Chapter 2: Introduction to Linux</h3><ul>
<li>Unix is a robust, multi-tasking, multi-user OS that influenced Linux and BSD. Linux is Unix-like and uses the same basic commands.</li>
<li>Unix was created in the late 1960s and early 1970s at AT&amp;T Bell Labs, first in assembly, then rewritten in C by Dennis Ritchie, which made it portable.</li>
<li>Key features: multi-user, multitasking, portability, the shell (command interface and scripting environment), security and permissions (read, write, execute; every file has an owner), and networking (early TCP/IP).</li>
<li>Basic commands: clear, echo, date (+%D date, +%T time), whoami (current user), who (logged-in users), exit, uname (-a for all details), pwd (current directory path), passwd (change password).</li>
<li>cal shows the current month; cal 7 2025 shows a given month and year; cal 2023 shows a whole year.</li>
<li>ls lists files: -l long listing, -a includes hidden dot files, -lh human-readable sizes, -r reverse order. Wildcards: * any characters, ? exactly one character.</li></ul>`});
