reg('prog',{id:'t01',t:'Topic 1: مقدمة في البرمجة وبايثون',en:'Topic 1: Introduction',
src:'المصدر: Topic 1 - Introduction (39 سلايد). السلايدات 10 و26 و29 و35 و36 صور (شعارات شركات، لقطات شاشة) ما فيها معلومة إضافية للاختبار.',
body:`
<div class="box key"><b>هدف الموضوع</b> <span class="sl">سلايد 1</span> Outcome #1: تعريف مفاهيم برمجة الكمبيوتر. يعني هالموضوع كله <b>تعاريف ومفاهيم</b>، ركزوا على الكلمات.</div>

<h2>1. شنو هو البرنامج؟ <span class="sl">سلايد 2</span></h2>
<p><b>البرنامج program</b>: سلسلة من التعليمات تحدد <b>كيف</b> نسوي عملية حسابية computation.</p>
<p>العمليات تنقسم:</p>
<table class="stack"><thead><tr><th>النوع</th><th>مثال السلايد</th></tr></thead><tbody>
<tr><td><b>Mathematical</b> رياضية</td><td>حل المعادلات</td></tr>
<tr><td><b>Symbolic</b> رمزية</td><td>البحث والاستبدال في نص مستند</td></tr>
<tr><td><b>Graphical</b> رسومية</td><td>معالجة الصور أو الفيديو</td></tr></tbody></table>

<h2>2. ليش نتعلم البرمجة؟ <span class="sl">سلايد 3</span></h2>
<p><b>حل المشكلات problem solving</b>: القدرة على صياغة المشكلة، والتفكير بإبداع في حلول، والتعبير عنها بوضوح ودقة. وهي <b>أهم مهارة</b> لعالم الكمبيوتر، والبرمجة فرصة ممتازة لتمرينها.</p>
<div class="box sx"><b>مثال السلايد: السرعة في رحلة</b>تعرفون المسافة والوقت وتبين السرعة:
<ol><li>لازم تعرفون المسافة.</li><li>لازم تعرفون وقت الرحلة.</li><li>اقسموا المسافة على الوقت.</li><li>اعرضوا النتيجة.</li></ol>
🔸 نفس الخطوات بالبايثون:
<pre><code>distance = 300        # km
time = 3              # hours
speed = distance / time
print(speed)          # 100.0</code></pre>
لاحظوا: Input (المسافة والوقت) ← معالجة (القسمة) ← Output (الطباعة).</div>

<h2>3. اللغات <span class="sl">سلايد 4 إلى 6</span></h2>
<ul><li><b>اللغة</b>: أداة للتعبير عن الأفكار وتسجيلها.</li>
<li>الكمبيوتر له لغته: <b>لغة الآلة machine language</b>.</li>
<li><b>اللغة الطبيعية natural language</b>: لغة البشر (عربي، إنجليزي).</li>
<li>نحتاج لغة مشتركة: البشر يكتبون فيها برامجهم، والكمبيوتر ينفذها.</li>
<li><b>لغة البرمجة programming language</b>: لغة <b>رسمية formal</b> نستخدمها لإنشاء البرامج. <span class="sl">سلايد 5</span></li>
<li><b>المبرمج programmer</b>: شخص ماهر في البرمجة. يكتب <b>source code</b> للبرامج وتطبيقات الجوال، ويشارك في <b>الاختبار testing</b> و<b>الصيانة maintaining</b> و<b>تصحيح الأخطاء debugging</b>. <span class="sl">سلايد 6</span></li></ul>

<h2>4. اللبنات الأساسية للبرامج <span class="sl">سلايد 7</span></h2>
<p>أي برنامج في الدنيا مبني من هالست:</p>
<table class="stack"><thead><tr><th>اللبنة</th><th>المعنى</th><th>🔸 بالبايثون</th></tr></thead><tbody>
<tr><td><b>Input</b></td><td>ناخذ بيانات من "العالم الخارجي": كيبورد، ملف، حساس مثل مايك أو GPS</td><td><code>input()</code></td></tr>
<tr><td><b>Output</b></td><td>نعرض النتيجة على الشاشة، أو نحفظها في ملف، أو نرسلها لجهاز مثل سماعة</td><td><code>print()</code></td></tr>
<tr><td><b>Sequential execution</b></td><td>تنفيذ الجمل وحدة ورا الثانية بالترتيب</td><td>الأسطر العادية</td></tr>
<tr><td><b>Conditional execution</b></td><td>نفحص شرط، وننفذ أو نتجاوز مجموعة جمل</td><td><code>if</code> (Topic 3)</td></tr>
<tr><td><b>Repeated execution</b></td><td>نكرر مجموعة جمل، غالبًا مع تغيير بسيط</td><td><code>for</code> و <code>while</code> (Topic 4)</td></tr>
<tr><td><b>Reuse</b></td><td>نكتب تعليمات مرة، نعطيها اسم، ونستخدمها كل ما احتجنا</td><td>الدوال <code>def</code> (Topic 5)</td></tr></tbody></table>
<div class="box ex"><b>حفظ من عندي</b>"دخل، طلع، ترتيب، شرط، تكرار، إعادة استخدام".</div>

<h2>5. عن بايثون <span class="sl">سلايد 9 إلى 11</span></h2>
<ul><li>لغة <b>سهلة التعلم</b> ومستخدمة بكثرة (Google، NASA، Yahoo، سكربتات أنظمة التشغيل).</li>
<li>أنشأها <b>Guido van Rossum</b> سنة <b>1991</b>.</li>
<li>اسمها من فرقة كوميدية بريطانية: <b>"Monty Python's Flying Circus"</b> (ليس من الثعبان!).</li>
<li>بسيطة وقوية، فيها هياكل بيانات عالية المستوى وفعالة، وطريقة بسيطة وفعالة للبرمجة الكائنية.</li>
<li>التعريف الكامل: <b>interpreted, object-oriented, high-level programming language with dynamic semantics</b>.</li></ul>

<h2>6. مميزات بايثون <span class="sl">سلايد 13 إلى 20</span></h2>
<table class="stack"><thead><tr><th>الميزة</th><th>الشرح</th></tr></thead><tbody>
<tr><td><b>Simple</b></td><td>لغة بسيطة ومختصرة</td></tr>
<tr><td><b>Easy to learn</b></td><td>سهل تبدون فيها، وقواعد كتابتها (syntax) بسيطة جدًا</td></tr>
<tr><td><b>Free and Open Source</b></td><td>مثال على <b>FLOSS</b>: توزعون نسخ مجانًا، تقرون الكود، تعدلونه، وتستخدمون أجزاء منه في برامج مجانية جديدة</td></tr>
<tr><td><b>High-level</b></td><td>ما تهتمون بالتفاصيل المنخفضة مثل إدارة الذاكرة</td></tr>
<tr><td><b>Portable</b></td><td>بسبب إنها مفتوحة المصدر، البرامج تشتغل على منصات كثيرة <b>بدون أي تغيير</b></td></tr>
<tr><td><b>Interpreted</b></td><td>تشغلون البرنامج مباشرة من الكود. داخليًا بايثون تحول الكود لشكل وسيط اسمه <b>bytecodes</b>، ثم للغة جهازك وتشغله</td></tr>
<tr><td><b>Object-Oriented</b></td><td>تدعم البرمجة الإجرائية procedure-oriented والكائنية object-oriented، وطريقتها في OOP أبسط من C++ و Java</td></tr>
<tr><td><b>Extensible</b></td><td>لو تبون جزء يشتغل بسرعة كبيرة، تكتبونه بـ C أو C++ وتستخدمينه من بايثون</td></tr>
<tr><td><b>Embeddable</b></td><td>تقدرون تدمجون بايثون <b>داخل</b> برامج C/C++ عشان تعطون المستخدمين قدرة "scripting"</td></tr>
<tr><td><b>Extensive Libraries</b></td><td>مكتبة قياسية ضخمة: regular expressions، multi-threading، قواعد بيانات، متصفح، HTML، واجهات GUI…</td></tr></tbody></table>
<div class="box warn"><b>لا تخلطون</b>Extensible = نجيب C <b>لداخل</b> بايثون. Embeddable = نحط بايثون <b>داخل</b> C.</div>
<h3>إجرائية ضد كائنية <span class="sl">سلايد 17 و18</span></h3>
<table class="stack"><thead><tr><th></th><th>Procedure-oriented</th><th>Object-oriented</th></tr></thead><tbody>
<tr><td>البرنامج مبني حول</td><td>قطع قابلة لإعادة الاستخدام اسمها <b>procedures أو functions</b></td><td><b>Objects</b> تجمع البيانات والوظائف مع بعض</td></tr>
<tr><td>التنفيذ</td><td>أوامر بالتسلسل (مثل الهاردوير)، subroutines بترتيب محدد</td><td>كائنات وclasses تمثل نماذج تتفاعل مع العالم الحقيقي</td></tr></tbody></table>

<h2>7. المفسّر والمترجم Interpreter and Compiler <span class="sl">سلايد 21 إلى 29</span></h2>
<p>المعالج CPU يفهم <b>لغة الآلة</b> بس: أصفار وآحاد مثل <code>0010100011101001…</code>. ولأنها مرتبطة بالهاردوير، <b>ما تنتقل portable</b> بين أنواع أجهزة مختلفة. <span class="sl">سلايد 22</span></p>
<p>بايثون لغة <b>عالية المستوى high-level</b> (مثلها Java، C++، PHP، Ruby، Basic، Perl). ومترجمات اللغات نوعين: <b>interpreters</b> أو <b>compilers</b>. <span class="sl">سلايد 23</span></p>
<table class="stack"><thead><tr><th></th><th>Interpreter المفسر</th><th>Compiler المترجم</th></tr></thead><tbody>
<tr><td>كيف يشتغل</td><td>يقرا الكود، يحلله parse، وينفذ التعليمات <b>على الطاير on the fly</b></td><td>ياخذ <b>البرنامج كامل</b> في ملف، يترجمه للغة الآلة، ويحط الناتج في <b>ملف</b> ينفذ بعدين</td></tr>
<tr><td>التفاعل</td><td>تكتبون سطر، ينفذه فورًا، ويستناك للسطر الثاني (محادثة تفاعلية)</td><td>لا</td></tr>
<tr><td>مثال</td><td><b>Python</b></td><td><b>C و C++</b></td></tr>
<tr><td>الناتج</td><td>ما في ملف تنفيذي</td><td>ملفات <b>.exe</b> (executable) و <b>.dll</b> (dynamic link library) في ويندوز</td></tr></tbody></table>
<div class="box ex"><b>تشبيه من عندي</b>Interpreter = مترجم فوري في مؤتمر يترجم جملة جملة. Compiler = مترجم كتاب يترجم الكتاب كامل ويطبعه، وبعدين تقرونه متى ما تبون.</div>

<h2>8. أول برنامج: Hello World <span class="sl">سلايد 30</span></h2>
<pre><code># program begins
print("Hello world!")
# program ends</code></pre>
<ul><li>السطر 1 و3: <b>تعليقات comments</b> تبدأ بـ <code>#</code>، للقراءة بس، والمفسر <b>يتجاهلها</b>.</li>
<li>السطر 2: الدالة <code>print()</code> تطبع على الشاشة <code>Hello world!</code> وتنزل سطر جديد.</li></ul>
<pre><code>Hello world!</code></pre>

<h2>9. بيئة البرمجة: Jupyter Notebook <span class="sl">سلايد 31 إلى 38</span></h2>
<p>Jupyter Notebook يسمح بـ: <span class="sl">سلايد 32</span></p>
<ul><li>إنشاء وتنفيذ برامج تفاعلية (الكود ونتيجته في مستند واحد).</li><li>تشتغلون عليه من متصفح عادي.</li><li>مشاركة مباشرة.</li><li>نص منسق.</li><li>رسوم بيانية تفاعلية بسهولة.</li></ul>
<p><b>كيف تفتحونه:</b> Anaconda Navigator ← Jupyter Notebooks ← تفتح صفحة في المتصفح ← <b>New</b> ← <b>Python 3</b>. <span class="sl">سلايد 33 و34</span></p>
<h3>الخلايا Cells <span class="sl">سلايد 37</span></h3>
<p>النوتبوك سلسلة من <b>الخلايا</b>. الخلية: مربع نص متعدد الأسطر نقدر ننفذه.</p>
<table class="stack"><thead><tr><th>النوع</th><th>الوصف</th></tr></thead><tbody>
<tr><td><b>Code cell</b></td><td>فيها كود ينفذ، والنتيجة تطلع تحتها</td></tr>
<tr><td><b>Markdown cell</b></td><td>نص منسق بـ Markdown، يطلع منسق مكانه لما تشغلونها</td></tr>
<tr><td><b>Raw cell</b></td><td>ما فيها فرق بين دخل وخرج، تبقى مثل ما هي</td></tr></tbody></table>
<h3>نصائح <span class="sl">سلايد 38</span></h3>
<ul><li>تشغيل خلية: <b>Shift+Enter</b> أو <b>Ctrl+Enter</b>.</li><li>تشغيل الكل: <b>Run All</b>.</li><li>تقدرون تضيفون وتحذفون وتحركون الخلايا.</li><li>أرقام الأسطر: View ← Toggle Line numbers.</li><li>يحفظ تلقائيًا كثير.</li><li>تنزيل: File ← Download As: <b>.ipynb</b> أو <b>.py</b> أو pdf أو html.</li></ul>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: تعريف البرنامج وأنواع العمليات الثلاث، اللبنات الست، Guido van Rossum و1991 و Monty Python، المميزات (خصوصًا Interpreted و bytecodes و Portable و Extensible ضد Embeddable)، الفرق بين Interpreter و Compiler و .exe/.dll، التعليق #، أنواع خلايا Jupyter.</div>
`,
defs:[
['Program','سلسلة تعليمات تحدد كيف نسوي عملية حسابية','2'],
['Problem solving','صياغة المشكلة والتفكير بإبداع في حلول والتعبير عنها بدقة','3'],
['Machine language','لغة الآلة: أصفار وآحاد، مرتبطة بالهاردوير وما تنتقل','4،22'],
['Natural language','لغة البشر','4'],
['Programming language','لغة رسمية لإنشاء البرامج','5'],
['Programmer','يكتب source code ويختبر ويصين ويصحح الأخطاء','6'],
['Source code','الكود اللي يكتبه المبرمج','6'],
['Debugging','تصحيح الأخطاء','6'],
['Input / Output','أخذ بيانات من الخارج / عرض أو حفظ النتيجة','7'],
['Sequential / Conditional / Repeated execution','تنفيذ بالترتيب / حسب شرط / تكرار','7'],
['Reuse','كتابة تعليمات مرة وإعطاؤها اسم واستخدامها كثير','7'],
['Guido van Rossum','مخترع بايثون سنة 1991','9'],
['FLOSS','Free/Libré and Open Source Software','14'],
['High-level language','لغة ما تحتاج تهتمون فيها بتفاصيل مثل الذاكرة','15'],
['Portable','البرنامج يشتغل على منصات كثيرة بدون تغيير','15'],
['Bytecodes','الشكل الوسيط اللي تحول له بايثون الكود قبل التنفيذ','16'],
['Procedure-oriented','برنامج مبني حول functions/procedures','18'],
['Object-oriented','برنامج مبني حول objects تجمع البيانات والوظائف','18'],
['Extensible','نكتب جزء بـ C/C++ ونستخدمه في بايثون','19'],
['Embeddable','ندمج بايثون داخل برامج C/C++','19'],
['Interpreter','يقرا ويحلل وينفذ الكود سطر سطر على الطاير','24'],
['Compiler','يترجم البرنامج كامل للغة الآلة ويحفظه في ملف','27'],
['.exe / .dll','executable / dynamic link library','28'],
['Comment #','تعليق يتجاهله المفسر','30'],
['print()','دالة الطباعة على الشاشة','30'],
['Jupyter Notebook','بيئة في المتصفح تجمع الكود ونتيجته','32'],
['Code / Markdown / Raw cell','خلية كود / نص منسق / نص يبقى مثل ما هو','37']],
quiz:[
['البحث والاستبدال في مستند نوع عملية:',['Mathematical','Symbolic','Graphical','Physical'],1,'سلايد 2.'],
['أي وحدة من اللبنات الأساسية تعني تكرار جمل؟',['Reuse','Conditional execution','Repeated execution','Sequential execution'],2,'سلايد 7.'],
['كتابة تعليمات مرة وإعطاؤها اسم واستخدامها:',['Input','Reuse','Output','Sequential'],1,'سلايد 7.'],
['مين أنشأ بايثون ومتى؟',['Dennis Ritchie 1972','Guido van Rossum 1991','James Gosling 1995','Bjarne Stroustrup 1985'],1,'سلايد 9.'],
['اسم بايثون جاي من:',['نوع ثعبان','فرقة كوميدية بريطانية','اسم مدينة','اختصار'],1,'Monty Python\'s Flying Circus.'],
['بايثون تحول الكود داخليًا لشكل وسيط اسمه:',['Machine code','Bytecodes','Assembly','Binary tree'],1,'سلايد 16.'],
['تكتبون جزء بـ C عشان يكون أسرع وتستخدمينه من بايثون. هذي ميزة:',['Embeddable','Extensible','Portable','Interpreted'],1,'سلايد 19.'],
['ليش لغة الآلة ليس portable؟',['لأنها بطيئة','لأنها مرتبطة بالهاردوير','لأنها مجانية','لأنها كائنية'],1,'سلايد 22.'],
['أي وحدة تنفذ الكود سطر سطر وتسمح بمحادثة تفاعلية؟',['Compiler','Interpreter','Linker','Assembler'],1,'سلايد 24 و25.'],
['ملفات .exe و .dll ناتج:',['Interpreter','Compiler','Jupyter','Markdown'],1,'سلايد 28.'],
['شنو يطبع هالكود؟<pre><code># hi\nprint("Hi")</code></pre>',['# hi','Hi','"Hi"','خطأ'],1,'التعليق يتجاهل، و print يطبع النص بدون علامات التنصيص.'],
['خلية في Jupyter تعرض نص منسق:',['Code','Markdown','Raw','Output'],1,'سلايد 37.'],
['اختصار تشغيل خلية:',['Alt+F4','Shift+Enter','Ctrl+Z','Tab'],1,'سلايد 38.']],
sum:`<h3>Topic 1: Introduction</h3><ul>
<li>A program is a sequence of instructions specifying how to perform a computation (mathematical, symbolic, graphical).</li>
<li>Problem solving is the most important skill; programming practises it (e.g., speed = distance / time).</li>
<li>Machine language (0s and 1s) is hardware-specific and not portable; natural language is human; programming languages are formal languages for writing programs. Programmers write, test, maintain and debug code.</li>
<li>Building blocks: input, output, sequential execution, conditional execution, repeated execution, reuse.</li>
<li>Python: created by Guido van Rossum in 1991, named after Monty Python's Flying Circus; interpreted, object-oriented, high-level with dynamic semantics. Features: simple, easy, FLOSS, high-level, portable, interpreted (bytecodes), object-oriented and procedural, extensible (use C/C++ inside), embeddable (Python inside C/C++), extensive libraries.</li>
<li>Interpreter: reads, parses and runs code on the fly, interactively (Python). Compiler: translates the whole program into machine code saved in a file (.exe, .dll) for later (C, C++).</li>
<li>Hello World: comments start with #; print() displays text. Jupyter Notebook (via Anaconda Navigator → New → Python 3): code, Markdown and raw cells; Shift/Ctrl+Enter runs a cell; download as .ipynb, .py, etc.</li></ul>`});
