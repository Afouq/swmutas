reg('is',{id:'c4',t:'الفصل 4: حل المشكلات ومنطق البرمجة (لغات البرمجة، SDLC، الخوارزميات والمخططات)',en:'Chapter 4: Understanding Problem Solving and Programming Logic',
src:'المصدر: سلايدات Chapter 4 (90 سلايد، ملفها في البروجكت اسمه CHAPTE_1.PPT بس محتواه الفصل 4)، ومعها كتاب المقرر (Lontok, Understanding Problem Solving and Programming Logic). الرسومات والمخططات قريتها من الصور ووصفتها بالكلام.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2 إلى 4</span>
4 أجزاء: <b>4.1</b> مفهوم البرمجة ← <b>4.2</b> تطور لغات البرمجة (Machine, Assembly, High-level، والمترجمات Compiler/Interpreter/Assembler) ← <b>4.3</b> دورة حياة تطوير البرمجيات SDLC (7 مراحل وأدوار الفريق) ← <b>4.4</b> حل المشكلات: IPO، الخوارزمية، Pseudocode، Flowchart، وهياكل التحكم الثلاثة (Sequential, Selection, Repetition) ثم 10 تمارين محلولة.<br>
<b>Outcomes</b> <span class="sl">سلايد 3</span>: Outcome 5 = تشرحون SDLC. Outcome 6 = تصممون algorithms و flowcharts لمسائل بسيطة.<br>
هذا الفصل نصه حفظ (تعريفات ومراحل) ونصه <b>تطبيق</b> (تكتبون IPO و pseudocode وترسمون flowchart). التطبيق هو اللي يجيب الدرجات، فحلوا التمارين بأيديكم.</div>

<h1>الجزء 4.1: مفهوم البرمجة</h1>
<h2>1. شنو البرمجة؟ <span class="sl">سلايد 6</span></h2>
<p><b>Computer programming</b> (أو بس programming) = عملية <b>تصميم وكتابة تعليمات (code)</b> يتبعها الكمبيوتر عشان ينفذ مهام معينة أو يحل مشاكل.</p>
<p>المبرمج يستخدم <b>programming languages</b> عشان "يكلم" الكمبيوتر ويسوي software applications أو scripts أو algorithms. هذي اللغات تعطي <b>قواعد وsyntax</b> للتعبير عن التعليمات المنطقية والحسابية بشكل يقدر الإنسان يقراه (human-readable).</p>
<div class="box ex"><b>مثال من الحياة 🔸</b>تخيلوا تكتبون وصفة كبسة لوحدة ما تعرف تطبخ أبدا. لازم كل خطوة واضحة وبالترتيب: "اغسلوا الرز، قطعوا البصل، حمسوه 3 دقايق...". الكمبيوتر مثلها بالضبط: ما يفهم إلا التعليمات الدقيقة المرتبة. الوصفة = البرنامج، واللغة اللي كتبتوا فيها = لغة البرمجة.</div>

<h2>2. خطوات البرمجة الأربع <span class="sl">سلايد 7</span></h2>
<table class="stack"><thead><tr><th>#</th><th>الخطوة</th><th>شنو تعني</th></tr></thead><tbody>
<tr><td>1</td><td><b>Problem Solving</b></td><td>تفهمون المشكلة وتحددون الخطوات والمنطق المطلوب عشان توصلون للنتيجة.</td></tr>
<tr><td>2</td><td><b>Algorithm Design</b></td><td>تقسمون المشكلة لخطوات صغيرة سهلة وتصممون سلسلة تعليمات منطقية (algorithm) تحلها.</td></tr>
<tr><td>3</td><td><b>Writing Code</b></td><td>تترجمون الخوارزمية للغة برمجة بكتابة code يمثل الخطوات والمنطق.</td></tr>
<tr><td>4</td><td><b>Testing and Debugging</b></td><td>تشغلون البرنامج وتلقون الأخطاء (bugs) وتصلحينها عشان يشتغل صح.</td></tr></tbody></table>

<h2>3. لغة البرمجة <span class="sl">سلايد 8</span></h2>
<p><b>Programming languages</b> = لغات رسمية (formal languages) تستخدم لتوصيل التعليمات للكمبيوتر. أدوات أساسية لتطوير software ومواقع وتطبيقات وحلول رقمية.</p>

<h1>الجزء 4.2: تطور لغات البرمجة</h1>
<h2>4. التقسيم الكبير <span class="sl">سلايد 10 و11</span></h2>
<table class="stack"><thead><tr><th>Low Level Language</th><th>High Level Language</th></tr></thead><tbody>
<tr><td>Machine Language<br>Assembly Language</td><td>COBOL, FORTRAN, PASCAL, C<br>C#, JAVA, .NET, C++, PYTHON...</td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 11 (هرم)</b>هرم من تحت لفوق: <b>Hardware</b> (القاعدة) ← <b>Machine Language</b> ← <b>Assembly Language</b> ← <b>High-Level Language</b> (وفوقها Java و C++ و Pascal) ← <b>OO and Visual Language</b> (القمة). كل ما طلعتوا فوق: أقرب للإنسان وأبعد عن الهاردوير.</div>
<div class="box warn"><b>ملاحظة السلايد 12 (مهمة للامتحان)</b>اللغة الوحيدة اللي يفهمها الكمبيوتر هي <b>machine language</b>. أي لغة ثانية لازم تترجم لها.</div>

<h2>5. Machine Language <span class="sl">سلايد 13</span></h2>
<ul><li>أدنى مستوى (lowest level) من لغات الكمبيوتر، والوحيدة اللي الكمبيوتر يفهمها.</li>
<li>البرنامج كله <b>1s و 0s</b> بس.</li>
<li>كل statement = سلسلة bits، وكل bit يا 0 يا 1.</li>
<li>مجموعة bits تمثل تعليمة يفهمها الكمبيوتر.</li></ul>

<h2>6. Assembly Language و Assembler <span class="sl">سلايد 14 و15</span></h2>
<p><b>Assembly language</b> = لغة low-level <b>قريبة جدا</b> من تعليمات machine language لمعمارية الجهاز، بس تستخدم <b>mnemonics</b> (كلمات مختصرة) و operands بدل 1s و 0s.</p>
<p>تترجم لـ machine code عن طريق <b>Assembler</b>: برنامج يحول تعليمات assembly لـ machine code (تعليمات binary ينفذها المعالج مباشرة).</p>
<div class="box ex"><b>من الكتاب 📘</b>كل CPU عنده مجموعة تعليمات يفهمها اسمها <b>instruction set</b>. كل تعليمة فيها <b>opcode</b> و operand اختياري. مثلا 0x0A (0000 1010) ممكن يكون opcode الجمع. في assembly نكتب بداله <b>ADD</b>. أسهل للإنسان، بس لازم تفهمون كيف يشتغل الـ CPU والذاكرة.</div>

<h2>7. High Level Languages <span class="sl">سلايد 16</span></h2>
<p>لغة مصممة تكون <b>سهلة على الإنسان</b> في القراءة والكتابة والفهم، قريبة من اللغة الطبيعية. تستخدم <b>variables, loops, functions, objects</b> عشان تعبرون عن منطق معقد بشكل مختصر ومفهوم.</p>
<p>أمثلة السلايد: <b>Python, Java, C#, JavaScript, Ruby</b> وغيرها.</p>

<h2>8. المترجمات: Compiler و Interpreter <span class="sl">سلايد 17 إلى 19</span></h2>
<p><b>High-level language translator</b> = software يحول البرامج المكتوبة بلغة عالية المستوى لـ machine code. نوعين: <b>Compiler</b> و <b>Interpreter</b>.</p>
<table class="stack"><thead><tr><th>المقارنة</th><th>Compiler <span class="sl">18</span></th><th>Interpreter <span class="sl">19</span></th></tr></thead><tbody>
<tr><td>كيف يترجم</td><td>الكود <b>كله مرة وحدة</b> (in a single step)</td><td><b>سطر سطر</b> (line by line): يقرا السطر، يترجمه، ينفذه فورا</td></tr>
<tr><td>الناتج</td><td>ملف تنفيذي (executable file) محفوظ يشتغل مباشرة على نظام التشغيل</td><td><b>ما يطلع</b> ملف machine code منفصل</td></tr>
<tr><td>المراحل / الاستخدام</td><td>مراحل: lexical analysis، syntax analysis، semantic analysis، code optimization، code generation</td><td>يستخدم لما يكون التطوير السريع والـ debugging مهم، لأنه يخليك تجربون وتعدلون الكود بشكل تفاعلي</td></tr>
<tr><td>أمثلة (حسب السلايد)</td><td>C, C++, C#, Cobol, Fortran</td><td>Java, Perl, Python, Ruby</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b><b>Compiler</b> = مترجم يترجم كتاب كامل ويطبعه، بعدين تقرونه بدون المترجم. <b>Interpreter</b> = مترجم فوري في مؤتمر: يسمع جملة ويترجمها فورا، وكل مرة تبون تسمعون لازم يكون موجود.</div>
<div class="box warn"><b>ملاحظة 🔸</b>السلايد يحط Java مع اللغات interpreted. في الواقع Java تتحول أول لـ bytecode بـ compiler، وبعدين الـ JVM يشغلها. في الامتحان اعتمدوا على كلام السلايد: Java, Perl, Python, Ruby = interpreted.</div>

<h2>9. الصورة الكاملة: من مشكلة لبرنامج <span class="sl">سلايد 20</span></h2>
<div class="box img"><b>صورة سلايد 20</b>سهم من اليسار لليمين: <b>Human Languages</b> ← (Programmer) ← <b>High Level Languages</b> ← (Compiler) ← <b>Low Level Languages (Assembly)</b> ← (Assembler) ← <b>Lowest Level Language (Binary/Machine)</b>.<br>وتحتها خط: <b>Problem Statement</b> ← Programming ← High-Level Languages (C, C++, Fortran...) ← Compiling ← Low-Level (Assembly Language) ← Assembly ← Lowest-Level (Machine Language) ← <b>Computer Program</b> 01101100 1101011.</div>

<h2>10. مقارنة Low و High <span class="sl">سلايد 21</span></h2>
<table class="stack"><thead><tr><th>High-Level Language</th><th>Low-Level Language</th></tr></thead><tbody>
<tr><td><b>Programmer-friendly</b>: سهلة الإدارة والفهم والـ debug، ومستخدمة بكثرة اليوم</td><td><b>Machine-friendly</b>: سهلة على الجهاز، صعبة جدا على الإنسان بسبب تعقيدها</td></tr>
<tr><td>سهلة جدا في التنفيذ (execute)</td><td>صعبة جدا في التنفيذ</td></tr>
<tr><td><b>ما تعتمد</b> على الجهاز (machine-independent)</td><td><b>تعتمد</b> على الجهاز (machine-dependent) وصعبة على المستخدم العادي</td></tr>
<tr><td>تحتاج <b>compiler أو interpreter</b></td><td>تحتاج <b>assembler</b></td></tr>
<tr><td>أمثلة: Perl, BASIC, COBOL, Pascal, Ruby</td><td>أمثلة: Machine language و Assembly language</td></tr></tbody></table>
<p>سلايد 22 فيه فيديو عن الموضوع نفسه (High-level and Low-level languages)، ما فيه نص زيادة.</p>

<h1>الجزء 4.3: دورة حياة تطوير البرمجيات SDLC</h1>
<h2>11. تعريف SDLC <span class="sl">سلايد 24</span></h2>
<p><b>Software Development Life Cycle (SDLC)</b> = الطريقة المستخدمة في صناعة البرمجيات لشرح كيف ينصنع software جديد. هي <b>خريطة طريق (roadmap)</b> للمطورين عشان يطلع البرنامج: <b>cost-effective</b>، <b>high-quality</b>، و<b>finished quickly</b>.</p>
<p>فيها <b>7 مراحل</b>، وفيه نماذج (models) مختلفة حسب المشروع مثل <b>Waterfall Model</b> و <b>Agile Model</b>.</p>
<div class="box img"><b>صورة سلايد 24 (درج)</b>المراحل كدرج نازل: Planning ← Analysis ← Design ← Coding ← Testing ← Deployment ← Maintenance. وعلى <b>Analysis</b> ملاحظة: "Understand Problem: A. Input B. Output C. Process". وعلى <b>Design</b>: "Develop Algorithm: A. Pseudocode B. Flowchart".</div>
<div class="box key"><b>حفظ الترتيب 🔸</b>جملة: <b>P</b>lease <b>A</b>sk <b>D</b>ad <b>C</b>an <b>T</b>he <b>D</b>og <b>M</b>ove = Planning, Analysis, Design, Coding, Testing, Deployment, Maintenance.</div>

<h2>12. المراحل السبع بالتفصيل <span class="sl">سلايد 25 إلى 28</span></h2>
<table class="stack"><thead><tr><th>#</th><th>المرحلة</th><th>شنو يصير فيها</th><th>الـ Deliverable</th></tr></thead><tbody>
<tr><td>1</td><td><b>Planning</b></td><td>تحديد نطاق المشروع (scope)، الأهداف، المتطلبات، والموارد. ممكن فيها risk assessment و feasibility studies (دراسة الجدوى).</td><td>خطة المشروع</td></tr>
<tr><td>2</td><td><b>Analysis</b></td><td>تحليل المتطلبات بالتفصيل: احتياجات المستخدم، وظائف النظام، المواصفات التقنية. الهدف جمع معلومات شاملة توجه التصميم. وتحديد <b>قيود المشكلة (constraints)</b>.</td><td><b>IPO Model</b></td></tr>
<tr><td>3</td><td><b>Design</b></td><td>تصميم معمارية النظام بناء على التحليل: هيكل البرنامج، الواجهات، data models، والخوارزميات. <b>Develop algorithm</b>.</td><td><b>Pseudocode</b> و <b>Flowchart</b></td></tr>
<tr><td>4</td><td><b>Implementation / Coding / Programming</b></td><td>مرحلة كتابة الكود الفعلي حسب مواصفات التصميم مع best practices و coding standards.</td><td>الكود</td></tr>
<tr><td>5</td><td><b>Testing</b></td><td>اختبار البرنامج لاكتشاف الأخطاء وإصلاحها: functional testing، performance testing، usability testing وغيرها، عشان يطابق معايير الجودة.</td><td>برنامج مختبر</td></tr>
<tr><td>6</td><td><b>Deployment</b></td><td>إطلاق البرنامج للمستخدمين أو الزبائن. ممكن فيها installation و configuration و training.</td><td>نظام شغال عند المستخدم</td></tr>
<tr><td>7</td><td><b>Maintenance</b></td><td>صيانة ودعم مستمر بعد الإطلاق: الرد على feedback المستخدمين، إصلاح bugs، تحديثات وتحسينات، والتأكد إن البرنامج يظل شغال ومحدث.</td><td>تحديثات</td></tr></tbody></table>
<div class="box ex"><b>من الكتاب 📘 (تقسيم أقدم شوي)</b>الكتاب يقسم: <b>System Requirements</b> (يسمونها Planning: تعريف المشكلة ونطاقها، نظرة عامة على النظام الجديد وأهدافه، دراسة الجدوى) ← <b>Problem Analysis</b> (تحديد data objects، المدخلات والمخرجات، القيود) ← <b>Design</b> (تقسيم المشكلة لمشاكل أصغر، top-down design بـ <b>structured chart</b>، والخوارزمية: pseudocode و flowchart) ← <b>Implementation</b> (تحويل الخوارزمية للغة برمجة) ← <b>Testing</b> (system tests و unit tests) ← <b>Maintenance</b> (دعم بالتلفون أو في الموقع، متطلبات جديدة بعد التركيب، حل المشاكل بعد الاختبار).</div>

<h2>13. الأدوار في فريق SDLC <span class="sl">سلايد 29 و30</span></h2>
<table class="stack"><thead><tr><th>الدور</th><th>المسؤولية</th></tr></thead><tbody>
<tr><td><b>System / Business Analyst</b></td><td>يربط أصحاب المصلحة (stakeholders) بالفريق التقني، يجمع المتطلبات ويتأكد إنها متوافقة مع أهداف العمل.</td></tr>
<tr><td><b>Project Manager</b></td><td>يتابع الجداول الزمنية والميزانية والموارد، يدير الفرق، ويتعامل مع إدارة المخاطر (risk management).</td></tr>
<tr><td><b>Software Developer</b></td><td>يكتب الكود ويختبره ويصونه، ويهتم بالـ features والـ scalability.</td></tr>
<tr><td><b>QA (Quality Assurance) Engineer</b></td><td>يكتشف الأخطاء بالاختبار، يحل الثغرات الأمنية، ويتابع الأداء.</td></tr>
<tr><td><b>DevOps Engineer</b></td><td>البنية التحتية (infrastructure)، عملية الإطلاق (release management)، و CI/CD (continuous integration / continuous delivery).</td></tr>
<tr><td><b>UI/UX Designer</b></td><td>تصميم جذاب وعملي، يضمن إن النظام سهل الاستخدام ومتمحور حول المستخدم (user-centricity).</td></tr>
<tr><td><b>Technical Lead</b></td><td>التصميم المعماري، وضع المعايير التقنية، وتدريب المطورين.</td></tr></tbody></table>
<div class="box key"><b>سؤال متوقع 🔸</b>"مين اللي يختبر ويكتشف الأخطاء؟" = QA Engineer. "مين يربط الزبون بالمبرمجين؟" = Business Analyst. "مين مسؤول عن الميزانية؟" = Project Manager. "مين مسؤول عن CI/CD؟" = DevOps.</div>

<h2>14. Case Scenario: موقع بسيط <span class="sl">سلايد 31</span></h2>
<p>صاحب محل صغير يبي موقع يعرض منتجاته وخدماته. لازم تعرفون تحطون كل حدث في مرحلته:</p>
<table class="stack"><thead><tr><th>المرحلة</th><th>اللي صار في القصة</th></tr></thead><tbody>
<tr><td>Planning</td><td>الزبون يجتمع مع الفريق ويحدد المطلوب: homepage، صفحات منتجات، contact form، about us. الناتج: <b>خطة الموقع، توزيع الموارد، والميزانية الكلية</b>.</td></tr>
<tr><td>Analysis</td><td>الفريق يحلل الموقع ويطلع <b>functional و non-functional requirements</b>.</td></tr>
<tr><td>Design</td><td>تصميم layout كل صفحة، اختيار الألوان (colour scheme) والصور.</td></tr>
<tr><td>Coding</td><td>بعد اعتماد التصميم: كتابة ملفات <b>HTML, CSS, JavaScript</b> للواجهة الأمامية (frontend).</td></tr>
<tr><td>Testing</td><td>اختبار الموقع إنه يشتغل صح ويطابق متطلبات الزبون.</td></tr>
<tr><td>Deployment</td><td>رفع ملفات الموقع على web server وإعداده للجمهور.</td></tr>
<tr><td>Maintenance</td><td>متابعة الأداء، security patches، وحل المشاكل اللي يبلغ عنها المستخدمين.</td></tr></tbody></table>
<div class="box ex"><b>تمرين تطبيقي 🔸 (حددوا المرحلة)</b>1) "المبرمجة كتبت دالة الدفع بـ Python" = Coding. 2) "الفريق قرر الميزانية 3000 ريال ومدة شهرين" = Planning. 3) "بعد سنة أضافوا خاصية الدفع بالبطاقة" = Maintenance. 4) "رسموا flowchart لعملية الحجز" = Design. 5) "جربوا الموقع بـ 500 مستخدم بنفس الوقت" = Testing. 6) "عرفوا إن المستخدم يحتاج يدخل الاسم والرقم ويطلع له رقم الحجز" = Analysis (IPO). 7) "رفعوا الموقع على السيرفر ودربوا الموظفين" = Deployment.</div>

<h1>الجزء 4.4: حل المشكلات بالخوارزميات</h1>
<h2>15. Computer Science و Software Engineering و Problem Solving <span class="sl">سلايد 33</span></h2>
<ul><li><b>Computer science</b> = دراسة الأسس النظرية للمعلومات والحوسبة، والتقنيات العملية لتطبيقها في أنظمة الكمبيوتر.</li>
<li><b>Software engineering</b> = فرع من computer science يعطي تقنيات تسهل تطوير البرامج.</li>
<li><b>Problem solving</b> = العملية كاملة: تحديد المشكلة ونطاقها، وتطوير برنامج يحلها.</li></ul>
<div class="box img"><b>صورة سلايد 34 (Software Development Process)</b>شلال: Systems Requirements ← <b>Analysis</b> ← <b>Design</b> ← <b>Code</b> ← System Test ← Maintenance. الثلاث الوسط محوطين بدوائر حمرا، ومعهم ملاحظات: Analysis = "Understand the problem: Input, Output, Process". Design = "Develop the solution (Algorithm): Structure chart, Pseudocode, Flowchart". Code = "Converting design to computer codes، مثلا Flowchart ← C++ program". وتحت: "<b>Algorithm is the steps to solve problems</b>".</div>

<h2>16. خطوات حل المشكلة الخمس <span class="sl">سلايد 35</span></h2>
<p>قبل الكود لازم نحلل ونصمم الحل كذا:</p>
<ol><li>Understanding the problem (<b>problem analysis</b>)</li><li>Designing the solution using an <b>algorithm</b></li><li>Writing the program</li><li>Testing the program</li><li>Evaluating the solution</li></ol>

<h2>17. تحليل المشكلة: نموذج IPO <span class="sl">سلايد 36 إلى 38</span></h2>
<ul><li>نستخدم <b>Input ← Process ← Output (IPO) Model</b>.</li>
<li>نحدد بيانات الإدخال والإخراج (أو الـ objects).</li>
<li>نحدد العمليات (حسابات رياضية، تحليل منطقي...).</li>
<li>في التحليل نستخدم IPO <b>بدون</b> ما نفكر في هياكل التحكم (control structures).</li></ul>
<p><b>Variable name</b> <span class="sl">37</span> = اسم نعطيه لمكان في ذاكرة الكمبيوتر نخزن فيه قيمة نستخدمها ونعدل عليها في البرنامج. القيمة ممكن تتغير بس العملية على المتغير تظل نفسها. لازم نختار اسم يدل على المعلومة اللي فيه (مثلا <code>Sum</code> ليس <code>x</code>).</p>
<table class="stack"><thead><tr><th>الجزء</th><th>كيف تعرفونه من نص السؤال <span class="sl">38</span></th></tr></thead><tbody>
<tr><td><b>Input</b></td><td>كلمات: <b>Enter, Read, Get, Accept</b></td></tr>
<tr><td><b>Output</b></td><td>كلمات: <b>Display, Print, Write</b></td></tr>
<tr><td><b>Process</b></td><td>أفعال (action words)، أو assignment بعلامة <b>=</b>، أو comparison operators للتحليل المنطقي</td></tr></tbody></table>

<h3>أمثلة IPO من السلايدات <span class="sl">39 إلى 41</span></h3>
<div class="box sx"><b>سلايد 39: مجموع عددين</b><table class="stack"><thead><tr><th>INPUT</th><th>PROCESS</th><th>OUTPUT</th></tr></thead><tbody><tr><td>Number1<br>Number2</td><td>Sum = Number1 + Number2</td><td>Sum</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 40: مساحة المستطيل</b><table class="stack"><thead><tr><th>INPUT</th><th>PROCESS</th><th>OUTPUT</th></tr></thead><tbody><tr><td>Length<br>Width</td><td>Area = length <b>×</b> width</td><td>Area</td></tr></tbody></table></div>
<div class="box warn"><b>خطأ في سلايد 40</b>السلايد كاتب <code>Area=length + width</code> بعلامة جمع. هذا غلط: مساحة المستطيل = الطول <b>ضرب</b> العرض. في الامتحان اكتبوا <code>Area = Length * Width</code>.</div>
<div class="box sx"><b>سلايد 41: نجاح ورسوب</b><table class="stack"><thead><tr><th>INPUT</th><th>PROCESS</th><th>OUTPUT</th></tr></thead><tbody><tr><td>grade</td><td>Remark="Pass" if grade ≥ 55<br>Remark="Fail" if grade &lt; 55</td><td>Remark</td></tr></tbody></table></div>
<div class="box ex"><b>من الكتاب 📘</b>نفس فكرة سلايد 39 بأسماء Num1 و Num2. الكتاب يقول تقدرون تسمون المتغير Num1 أو Int1 أو N1، المهم يدل على المعلومة. والمخرج Sum عرفناه من كلمة <b>display</b>، والعملية جمع.</div>

<h2>18. الخوارزمية Algorithm <span class="sl">سلايد 42 إلى 44</span></h2>
<p>بعد التحليل نصمم الحل بأدوات تقسم المشكلة لأجزاء أصغر، وهذا يصير بتطوير <b>algorithm</b>.</p>
<p><b>Algorithm</b> = <b>sequence of finite number of steps arranged in a logical order to produce a solution to a problem</b> (سلسلة من عدد <b>محدود</b> من الخطوات مرتبة <b>منطقيا</b> تطلع حل للمشكلة).</p>
<table class="stack"><thead><tr><th>الخاصية</th><th>المعنى <span class="sl">44</span></th><th>مثال الغلط 🔸</th></tr></thead><tbody>
<tr><td><b>Unambiguous</b></td><td>واضحة، ما فيها احتمالين</td><td>"حطوا ملح شوي" (كم يعني شوي؟)</td></tr>
<tr><td><b>General</b></td><td>تنفع لمسائل من نفس النوع</td><td>خوارزمية تجمع 5+3 بس، ليس أي عددين</td></tr>
<tr><td><b>Correct</b></td><td>تطلع النتيجة المطلوبة</td><td>Area = length + width</td></tr>
<tr><td><b>Finite</b></td><td>لها بداية ونهاية</td><td>loop ما يزيد العداد فيه فما يخلص أبدا</td></tr>
<tr><td><b>Efficient</b></td><td>تحل المشكلة بأقصر وقت ممكن</td><td>تعدون من 1 لمليون عشان تعرفون إذا الرقم زوجي</td></tr></tbody></table>
<div class="box key"><b>حفظ 🔸</b>UGCFE: <b>U</b>nambiguous, <b>G</b>eneral, <b>C</b>orrect, <b>F</b>inite, <b>E</b>fficient.</div>

<h2>19. نوعين لكتابة الخوارزمية: Pseudocode و Flowchart</h2>
<h3>Pseudocode <span class="sl">سلايد 45 و46</span></h3>
<p><b>Pseudocode</b> = لغة <b>شبه رسمية</b> تشبه الإنجليزي، مفرداتها محدودة، نستخدمها نصمم ونوصف الخوارزميات بجمل قصيرة "تلغرافية" تشرح كل خطوة. <b>ما تعتمد على syntax أي لغة برمجة</b>.</p>
<div class="box sx"><b>سلايد 46: Algorithm for multiplying two numbers</b><pre>1. Start
2. Get A
3. Get B
4. Calculate result
   C = A * B
5. Display result C
6. End</pre>وجنبها سهم نازل مكتوب عليه <b>Execution sequence</b>: التنفيذ يمشي حسب ترتيب الخطوات. الكتاب 📘 يضيف: لازم تستخدمون <b>Start/Stop</b> أو <b>Begin/End</b> عشان تبينون بداية ونهاية الخطوات.</div>

<h3>Flowchart <span class="sl">سلايد 47</span></h3>
<p><b>Flowchart</b> = يمثل الخوارزمية <b>برسومات</b>: أشكال هندسية متصلة بخطوط توضح تسلسل الحل.</p>
<ul><li><b>Geometrical shapes</b> = تمثل نوع الـ statement في الخوارزمية.</li>
<li><b>Flow lines</b> = توضح ترتيب تنفيذ الـ statements.</li></ul>

<h2>20. رموز الـ Flowchart (احفظوها بالشكل) <span class="sl">سلايد 48</span></h2>
<table class="stack"><thead><tr><th>الشكل</th><th>الاسم</th><th>الوظيفة</th></tr></thead><tbody>
<tr><td>شكل بيضاوي / مستطيل بأطراف دائرية ⬭</td><td><b>Terminal</b></td><td>بداية أو نهاية الخوارزمية (Start / Stop)</td></tr>
<tr><td>متوازي أضلاع ▱</td><td><b>Input/Output</b></td><td>عملية إدخال أو إخراج (Read, Display)</td></tr>
<tr><td>مستطيل ▭</td><td><b>Process</b></td><td>حساب أو معالجة بيانات (Sum = A + B)</td></tr>
<tr><td>أسهم ← ↑ ↓</td><td><b>Flowlines</b></td><td>تربط الرموز وتبين اتجاه المنطق</td></tr>
<tr><td>معين ◇</td><td><b>Decision</b></td><td>اتخاذ قرار أو مقارنة (يطلع منه True و False)</td></tr>
<tr><td>دائرة صغيرة ○</td><td><b>Connector</b></td><td>يربط أجزاء الـ flowchart في نفس الصفحة</td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 49 (Explaining the Flowchart)</b>من فوق لتحت: ⬭ <b>Start</b> (Start Terminal: Program start here) ← ▱ <b>Read A, Read B</b> (Input: Enter values for A and B) ← ▭ <b>Calculate Result C=A*B</b> (Process) ← ▱ <b>Display the Result C</b> (Output) ← ⬭ <b>Stop</b> (Stop Terminal: Program end here).</div>
<div class="box img"><b>صورة سلايد 50 (Use of connectors)</b>رسمة فيها نوعين: <b>1- connection on the same flowchart portion</b> (دائرة فيها رقم 1 تطلع من الـ decision وتدخل فوق في نفس العمود) و <b>2- connection on the different flowchart portion</b> (دائرة رقم 2 في آخر العمود الأول، وتكمل من دائرة رقم 2 في عمود ثاني ينتهي بـ Stop). الفكرة: بدل ما ترسمون سهم طويل يقطع الرسمة، تحطون دائرتين بنفس الرقم.</div>
<div class="box warn"><b>أكثر غلط في الامتحان 🔸</b>تحطون Read أو Display في مستطيل. لا: الإدخال والإخراج دايما <b>متوازي أضلاع</b>، والحساب <b>مستطيل</b>، والمقارنة <b>معين</b>. هذا بالضبط الغلط اللي في سؤال Q#7.</div>

<h2>21. هياكل التحكم Control Structures <span class="sl">سلايد 51</span></h2>
<p><b>Control structures</b> تصف طريقة تدفق التنفيذ. 3 أنواع أساسية:</p>
<ol><li><b>Sequential (Linear)</b>: خطوات ورا بعض</li><li><b>Selection (Choice)</b>: قرار (if / else)</li><li><b>Repetition (Loop)</b>: تكرار (while / repeat)</li></ol>

<h3>A) Sequential Structure <span class="sl">سلايد 52 إلى 54</span></h3>
<p>سلسلة خطوات تتنفذ <b>بنفس ترتيب كتابتها</b>. في الـ pseudocode تحدد بداية ونهاية مجموعة statements. في الـ flowchart: عدة statements تعتبر كأنها statement واحد.</p>
<div class="box sx"><b>سلايد 53 (Pseudocode)</b><pre>1. Start
2. Statement_1
3. Statement_2
4. Statement_3
n. Statement_n+1
N+1. End</pre></div>
<div class="box img"><b>صورة سلايد 54 (Flowchart)</b>مستطيلين statement ورا بعض داخل مربع منقط أحمر، وعلامة يساوي، ومستطيل واحد statement. يعني مجموعة خطوات متسلسلة = خطوة وحدة كبيرة. والملاحظة: "Statement simply means command or instruction".</div>

<h3>Case Scenario سلايد 55 (حلول كاملة)</h3>
<div class="box ex"><b>1) Find the sum of 2 numbers 🔸</b><table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>N1, N2</td><td>Sum = N1 + N2</td><td>Sum</td></tr></tbody></table><pre>1. Start
2. Read N1, N2
3. Sum = N1 + N2
4. Display Sum
5. Stop</pre>Flowchart: ⬭ Start ← ▱ Read N1, N2 ← ▭ Sum = N1 + N2 ← ▱ Display Sum ← ⬭ Stop.</div>
<div class="box ex"><b>2) Total and average of 3 class activities 📘</b><table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>A, B, C</td><td>Total = A + B + C<br>Average = Total / 3</td><td>Total, Average</td></tr></tbody></table><pre>1. Start
2. Read A, B, C
3. Total = A + B + C
4. Average = Total / 3
5. Print Total, Average
6. Stop</pre>الكتاب يقول Read و Print ممكن تنكتب كخطوات منفصلة لو تبون. Flowchart: ⬭ Start ← ▱ Read A, B, C ← ▭ Total = A+B+C ← ▭ Average = Total/3 ← ▱ Print Total, Average ← ⬭ Stop.</div>
<div class="box ex"><b>3) Accept 2 numbers and perform the four basic operations 📘</b><table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>N1, N2</td><td>Sum = N1 + N2<br>Product = N1 * N2<br>Difference = N1 - N2<br>Quotient = N1 / N2</td><td>Sum, Product, Difference, Quotient</td></tr></tbody></table><pre>1. Start
2. Read N1, N2
3. Sum = N1 + N2
4. Product = N1 * N2
5. Difference = N1 - N2
6. Quotient = N1 / N2
7. Display Sum, Product, Difference, Quotient
8. End</pre></div>

<h3>B) Selection Structure <span class="sl">سلايد 56 إلى 59</span></h3>
<p><b>Selection</b> يسمح بالاختيار بين بديلين أو أكثر، يعني <b>اتخاذ قرار</b>. في الـ pseudocode نستخدم <b>if</b> و <b>else</b> (والكتاب 📘 يضيف <b>ENDIF</b>).</p>
<pre>if condition
      statement 1
else
      statement 2
endif</pre>
<p><span class="sl">سلايد 58</span> يفحص شرط معين وبعدين ينفذ أو يتخطى مجموعة statements. الشرط <b>Boolean expression</b> نتيجته True أو False. Comparison operators:</p>
<table class="stack"><thead><tr><th>==</th><th>&lt;</th><th>&lt;=</th><th>&gt;</th><th>&gt;=</th><th>!=</th></tr></thead><tbody><tr><td>يساوي</td><td>أصغر</td><td>أصغر أو يساوي</td><td>أكبر</td><td>أكبر أو يساوي</td><td>لا يساوي</td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 57 (if بخيار واحد)</b>"do or don't": معين condition. TRUE يروح لمستطيل statement، FALSE يتجاوزه، والاثنين يلتقون تحت. = مستطيل statement واحد. والجملة: "If set condition is true, execute the statement, else do nothing".</div>
<div class="box img"><b>صورة سلايد 59 (مثال الجو)</b>معين <b>Condition: The Weather is nice</b>. True ← "Do something" = <b>go to the beach</b>. False ← "Do something else" = <b>will not go to the beach</b>. والطريقين يرجعون يلتقون ويكملون لتحت.</div>

<h3>Case Scenario سلايد 60 (حلول كاملة 📘)</h3>
<div class="box ex"><b>1) Moodle: Passed إذا الدرجة ≥ 55 وإلا Failed</b><table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>Grade</td><td>IF Grade >= 55: Remark = Passed<br>IF Grade &lt; 55: Remark = Failed</td><td>Remark</td></tr></tbody></table><pre>1. Start
2. Enter Grade
3. IF Grade >= 55
      Remark = "Passed"
   ELSE
      Remark = "Failed"
   ENDIF
4. Display Remark
5. End</pre>Flowchart: ⬭ Start ← ▱ Enter Grade ← ◇ Grade >= 55? ← True: ▭ Remark = Passed / False: ▭ Remark = Failed ← يلتقون ← ▱ Display Remark ← ⬭ End.</div>
<div class="box ex"><b>2) Lulu Hypermarket: خصم 5% إذا الفاتورة أكثر من 10 ريال، وإلا 1%</b><table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>Bill</td><td>IF Bill > 10: Discount = 0.05 * Bill<br>IF Bill &lt;= 10: Discount = 0.01 * Bill<br>Total_bill = Bill - Discount</td><td>Bill, Discount, Total_bill</td></tr></tbody></table><pre>1. Start
2. Read Bill
3. IF Bill > 10
      Discount = 0.05 * Bill
   ELSE
      Discount = 0.01 * Bill
   ENDIF
4. Total_bill = Bill - Discount
5. Display Bill, Discount, Total_bill
6. End</pre><b>جربوا 🔸</b>: Bill = 20 ← Discount = 1 ← Total = 19. Bill = 8 ← Discount = 0.08 ← Total = 7.92. Bill = 10 بالضبط ← ليس أكبر من 10 فالخصم 1% = 0.1 ← Total = 9.9.</div>

<h3>C) Repetition (Loop) Structure <span class="sl">سلايد 61 إلى 65</span></h3>
<p>مجموعة statements <b>تتكرر</b> لين يتحقق شرط. في الـ pseudocode نستخدم <b>while</b> أو <b>do...while</b> أو <b>repeat...until</b>.</p>
<table class="stack"><thead><tr><th>while (pre-test)</th><th>do...while (post-test)</th><th>repeat...until</th></tr></thead><tbody><tr><td><pre>while (Condition)
  statement 1
  statement 2
endwhile</pre></td><td><pre>do
  statement 1
  statement 2
While (Condition)</pre></td><td><pre>repeat
  statement 1
  statement 2
Until (Condition)</pre></td></tr>
<tr><td>يفحص الشرط <b>أول</b>. إذا True ينفذ الجسم ويرجع يفحص. إذا False من البداية ما ينفذ ولا مرة.</td><td>ينفذ الجسم <b>أول</b> بعدين يفحص. يكرر <b>while الشرط True</b>. ينفذ على الأقل مرة.</td><td>ينفذ الجسم أول بعدين يفحص. يكرر <b>while الشرط False</b> ويوقف لما يصير True.</td></tr></tbody></table>
<div class="box img"><b>صور سلايد 62 إلى 64</b><b>while Loop (pre-test loop)</b>: معين condition فوق، TRUE ← body of loop ← سهم أحمر يرجع للمعين. FALSE يطلع برا. "While a set condition is true, repeat statement (body of loop)".<br><b>do-while Loop (post-test loop)</b>: statement فوق، بعده معين condition، TRUE يرجع لفوق، FALSE يطلع. "Do the statement (body of loop) while a condition is true".<br><b>repeat...until</b>: Statement(s) ثم Condition، <b>False</b> يرجع لفوق و True يطلع. "Repeat the statement (body of loop) while a condition is false".</div>
<div class="box key"><b>الفرق الذهبي 🔸</b>do...while يرجع لما الشرط <b>True</b>. repeat...until يرجع لما الشرط <b>False</b>. الاثنين post-test (ينفذون مرة على الأقل). while هو الوحيد pre-test.</div>
<p><span class="sl">سلايد 65</span> في الـ loop لازم <b>Initialization</b>: نعطي قيم بداية للمتغيرات (العداد والمتغيرات اللي تخزن البيانات مثل sum = 0).</p>
<ul><li><b>Counter</b> = متغير يعد كم مرة تنفذ الكود.</li>
<li><b>Increment</b> = نزيد العداد (ctr + 1). <b>Decrement</b> = ننقصه (ctr - 1).</li>
<li>عادة while تستخدم counter عشان تعرف كم مرة تكرر (Kuri, 2019).</li></ul>
<div class="box warn"><b>ليش الـ initialization مهم 🔸</b>لو ما حطيتوا sum = 0 في البداية، sum = sum + ctr تبدأ من قيمة مجهولة. ولو نسيتوا ctr = ctr + 1 داخل الـ loop، الشرط يظل True للأبد = <b>infinite loop</b>، والخوارزمية تخالف خاصية <b>Finite</b>.</div>

<h3>Case Scenario سلايد 67 إلى 71</h3>
<div class="box sx"><b>1) Sum of numbers from 1 to 5 (سلايد 68)</b><pre>1. Start / Begin
2. Initialize ctr = 1, sum = 0
3. While (ctr &lt;= 5)
      sum = sum + ctr
      ctr = ctr + 1
   end while
4. Display sum
5. End / Stop</pre></div>
<p><b>تتبع (trace) 🔸</b> عشان تتأكدون:</p>
<table class="stack"><thead><tr><th>ctr قبل</th><th>ctr &lt;= 5؟</th><th>sum بعد</th><th>ctr بعد</th></tr></thead><tbody>
<tr><td>1</td><td>True</td><td>1</td><td>2</td></tr><tr><td>2</td><td>True</td><td>3</td><td>3</td></tr><tr><td>3</td><td>True</td><td>6</td><td>4</td></tr><tr><td>4</td><td>True</td><td>10</td><td>5</td></tr><tr><td>5</td><td>True</td><td>15</td><td>6</td></tr><tr><td>6</td><td>False ← يطلع</td><td colspan="2">Display 15</td></tr></tbody></table>
<div class="box ex"><b>نسخة الكتاب 📘</b>نفس المسألة بـ <code>Num = 1, Ctr = 1, Sum = 0</code> و <code>While Ctr &lt; 6</code> وداخلها <code>Sum = Sum + Num</code>, <code>Ctr = Ctr + 1</code>, <code>Num = Ctr</code>. نفس النتيجة 15. لاحظوا إن <code>Ctr &lt; 6</code> هي نفسها <code>Ctr &lt;= 5</code>. وIPO الكتاب: Input = Num، Process = Sum = Sum + Num و Ctr = Ctr + 1 مع initialization، Output = Sum.</div>
<div class="box ex"><b>نفس المسألة بـ repeat...until 🔸</b><pre>1. Start
2. ctr = 1, sum = 0
3. Repeat
      sum = sum + ctr
      ctr = ctr + 1
   Until (ctr > 5)
4. Display sum
5. End</pre>لاحظوا: الشرط انقلب. while تكمل <b>طالما</b> ctr &lt;= 5، و until توقف <b>لما</b> ctr > 5.</div>

<div class="box sx"><b>2) Marks of 5 students: highest and lowest (سلايد 70)</b><pre>1. Start / Begin
2. Initialize ctr = 1, low = 0, high = 0
3. While (ctr &lt;= 5)
      read mark
      if (ctr == 1)
          low = mark
          high = mark
      endif
      if (mark &lt; low)
          low = mark
      endif
      if (mark > high)
          high = mark
      endif
   end while
4. Display low, high
5. End / Stop</pre></div>
<div class="box img"><b>صورة سلايد 71 (Flowchart نفس الحل)</b>Start ← Ctr=1, Low=0, High=0 ← ◇ Ctr &lt;= 5? (False ← Display low, high ← Stop) ← True ← ▱ Read mark ← ◇ Ctr==1? True ← Low = mark, High = mark ← ◇ Mark &lt; low? True ← Low = mark ← ◇ Mark > high? True ← High = mark ← ▭ <b>Ctr = Ctr + 1</b> ← يرجع للمعين الأول.</div>
<div class="box warn"><b>انتبهوا: نقص في pseudocode سلايد 70</b>الـ pseudocode في السلايد <b>ناسي</b> سطر <code>ctr = ctr + 1</code> قبل end while، فلو نفذتوه حرفيا يصير infinite loop. الـ flowchart في سلايد 71 فيه السطر صح. في الامتحان حطوه دايما. وكمان السؤال طالب <b>average</b> وطباعة كل البيانات، والسلايد ما حسبه. الحل الكامل تحت.</div>
<div class="box ex"><b>الحل الكامل مع المتوسط 🔸</b><pre>1. Start
2. ctr = 1, low = 0, high = 0, sum = 0
3. While (ctr &lt;= 5)
      Read mark
      If (ctr == 1)
          low = mark
          high = mark
      Endif
      If (mark &lt; low)
          low = mark
      Endif
      If (mark > high)
          high = mark
      Endif
      sum = sum + mark
      ctr = ctr + 1
   Endwhile
4. average = sum / 5
5. Display low, high, sum, average
6. Stop</pre><b>جربوا بالدرجات اللي يقترحها الكتاب 📘</b>: 55, 25, 80, 75, 90 ← low = 25، high = 90، sum = 325، average = 65.</div>
<div class="box ex"><b>طريقة الكتاب 📘</b>يقرا أول درجة <b>قبل</b> الـ loop: <code>Read Marks</code>، <code>Min = Marks, Max = Marks</code>، <code>Sum = Sum + Marks</code>، بعدين <code>While Ctr &lt; 5</code> يقرا الباقي ويقارن (IF Marks &lt; Min ... ELSE IF Marks > Max ...)، ويجمع ويزيد العداد. بعد الـ loop: <code>Average = Sum/5</code> و Print Sum, Min, Max, Average. الفكرة نفسها: أول درجة هي الأصغر والأكبر مبدئيا.</div>
<div class="box key"><b>ليش ما نبدأ low = 0؟ 🔸</b>لو بدأنا low = 0 وكل الدرجات موجبة، ولا درجة بتكون أقل من 0، فالـ low بيطلع 0 وهو غلط. عشان كذا نخلي أول درجة هي البداية (ctr == 1).</div>

<h1>تمارين السلايدات Q#1 إلى Q#10 (كلها محلولة) <span class="sl">سلايد 72 إلى 90</span></h1>
<div class="box sx"><b>Q#1: اكتبوا الخوارزمية من الـ flowchart (سلايد 72 و73)</b>الـ flowchart: START ← ACCEPT N1, N2 ← SUM = N1 + N2 ← DISPLAY SUM ← STOP.<pre>1. Start
2. Accept N1, N2
3. Sum = N1 + N2
4. Display Sum
5. Stop</pre></div>
<div class="box sx"><b>Q#2: Area and Perimeter of a circle (سلايد 74 و75)</b><table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>Radius</td><td>Perimeter = 2 * π * radius<br>Area = π * radius * radius</td><td>Perimeter, Area</td></tr></tbody></table><pre>1. Start / Begin
2. Read radius
3. Perimeter = 2 * π * radius
4. Area = π * radius * radius
5. Display Perimeter, Area
6. Stop / End</pre>Flowchart: Start ← ▱ Read radius ← ▭ Perimeter = 2*π*radius ← ▭ Area = π*radius*radius ← ▱ Display Perimeter, Area ← Stop. <b>جربوا 🔸</b>: radius = 7 و π ≈ 3.14 ← Perimeter = 43.96، Area = 153.86.</div>
<div class="box sx"><b>Q#3: Swap two numbers (سلايد 76 و77)</b>مثال: Input 10, 20 ← Output 20, 10.<table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>Num1, Num2</td><td>Temp = Num1<br>Num1 = Num2<br>Num2 = Temp</td><td>Num1, Num2</td></tr></tbody></table><pre>1. Start
2. Read Num1, Num2
3. Temp = Num1
   Num1 = Num2
   Num2 = Temp
4. Print Num1, Num2
5. Stop</pre><b>ليش Temp؟ 🔸</b> مثل تبديل عصير بين كاسين: تحتاجون كاس ثالث فاضي. لو كتبتوا Num1 = Num2 مباشرة، قيمة Num1 القديمة (10) تضيع والاثنين يصيرون 20. تتبع: Temp=10، Num1=20، Num2=10. ✓</div>
<div class="box sx"><b>Q#4: Omani Rial to UAE Dirham (سلايد 78 و79)</b>Formula: One Rial = 9.54 Dirhams.<table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>Rial</td><td>Dirham = Rial <b>*</b> 9.54</td><td>Dirham</td></tr></tbody></table><pre>1. Start
2. Read Rial
3. Dirham = Rial * 9.54
4. Print Dirham
5. Stop</pre></div>
<div class="box warn"><b>خطأ في حل سلايد 79</b>الحل في السلايد (والـ flowchart) كاتب <code>Dirham = Rial / 9.54</code>. هذا غلط رياضيا: إذا الريال الواحد = 9.54 درهم، فـ 10 ريال = 95.4 درهم، يعني <b>نضرب</b>. القسمة تطلع 1.05 وهذا مستحيل. اكتبوا في الامتحان <code>Dirham = Rial * 9.54</code>، ولو حابة تتأكدون اسألوا الأستاذ قبل الامتحان.</div>
<div class="box ex"><b>Q#5: Positive or negative (سلايد 80، السلايد ما فيه حل) 🔸</b><table class="stack"><thead><tr><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody><tr><td>Num</td><td>IF Num >= 0: Message = "Positive"<br>ELSE: Message = "Negative"</td><td>Message</td></tr></tbody></table><pre>1. Start
2. Read Num
3. If (Num >= 0) then
      Message = "Positive"
   Else
      Message = "Negative"
   Endif
4. Display Message
5. Stop</pre>Flowchart: ⬭ Start ← ▱ Read Num ← ◇ Num >= 0? ← True: ▱ Display "Positive" / False: ▱ Display "Negative" ← يلتقون ← ⬭ Stop.<br>ملاحظة: الصفر رياضيا لا موجب ولا سالب. لو تبون دقة أكثر: <code>If Num > 0 ← Positive, Else If Num &lt; 0 ← Negative, Else ← Zero</code>.</div>
<div class="box sx"><b>Q#6: صححوا الخوارزمية لطباعة الأصغر من عددين (سلايد 81 و82)</b>الخوارزمية الغلط:<pre>Step 1: read three numbers
        Read a, b, c
Step 2: Start
Step 3: if a &lt; b
          print "b is larger"
        else
          print "c is larger"
        end if
Step 4: Stop</pre><b>الأخطاء 🔸</b>: (1) Start جاية بعد القراءة، لازم تكون أول خطوة. (2) يقرا <b>ثلاث</b> أعداد والسؤال عن <b>عددين</b>. (3) يطبع "larger" والمطلوب الأصغر. (4) لو a &lt; b المفروض a هو الأصغر، ليس b. (5) c ما له دخل.<br>الصحيحة (سلايد 82):<pre>1. Start
2. Read a, b
3. If (a &lt; b) then
      print "a is smaller than b"
   else
      print "b is smaller than a"
   endif
4. Stop</pre></div>
<div class="box sx"><b>Q#7: صححوا الـ flowchart لإيجاد الأكبر من عددين (سلايد 83 و84)</b><b>الـ flowchart الغلط</b>: START في مستطيل عادي، <b>Read P, Q داخل معين</b>، <b>P > Q داخل متوازي أضلاع</b>، True يروح لـ "Q is Largest" و False يروح لمستطيل "P is Largest"، و STOP في مستطيل.<br><b>الأخطاء 🔸</b>: Start و Stop لازم شكل Terminal (بيضاوي). Read لازم متوازي أضلاع ليس معين. المقارنة P > Q لازم معين ليس متوازي أضلاع. النتائج مقلوبة: لو P > Q صح فـ P هو الأكبر. والطباعة لازم متوازي أضلاع.<br><b>الصحيح (سلايد 84)</b>: ⬭ Start ← ▱ Read P, Q ← ◇ P > Q? ← True: ▱ Print "P is the Largest" / False: ▱ Print "Q is the Largest" ← يلتقون ← ⬭ Stop.<pre>1. Start
2. Read P, Q
3. If (P > Q) then
      Print "P is the Largest"
   Else
      Print "Q is the Largest"
   Endif
4. Stop</pre></div>
<div class="box sx"><b>Q#8: Discount on purchase amount (سلايد 85 و86)</b>أقل من 100 ريال ← خصم 5%. غير كذا ← خصم 12.5%.<pre>1. Start / Begin
2. Read purchaseamount
3. If (purchaseamount &lt; 100) then
      discount = 5% * purchaseamount
   else
      discount = 12.5% * purchaseamount
   endif
4. Display purchaseamount, discount</pre>السلايد ما كتب خطوة 5. Stop، حطوها أنتو في الامتحان (خاصية Finite). <b>جربوا 🔸</b>: 80 ريال ← خصم 4. 200 ريال ← خصم 25. 100 بالضبط ← ليس أقل من 100 فالخصم 12.5 ريال.</div>
<div class="box sx"><b>Q#9: Display numbers 1 to 25 (سلايد 87 و88)</b><pre>1. Start / Begin
2. Initialize ctr = 1
3. While (ctr &lt;= 25)
      Display ctr
      ctr = ctr + 1
   endwhile
4. End / Stop</pre></div>
<div class="box sx"><b>Q#10: 20 numbers, sum of positive ones (سلايد 89 و90)</b><pre>1. Start / Begin
2. Initialize ctr = 1, sumpos = 0
3. While (ctr &lt;= 20)
      read num
      if (num > 0)
          sumpos = sumpos + num
      endif
      ctr = ctr + 1
   endwhile
4. Display sumpos
5. End / Stop</pre>هنا <b>selection داخل repetition</b>. لاحظوا إن ctr = ctr + 1 <b>برا</b> الـ if: العداد يزيد مع كل رقم ننقراه، موجب أو سالب. لو حطيتوه داخل الـ if، الأرقام السالبة ما تنعد والـ loop يقرا أكثر من 20 رقم.</div>

<h1>تمارين إضافية من الكتاب 📘 (مع حلول مختصرة 🔸)</h1>
<table class="stack"><thead><tr><th>التمرين</th><th>الحل المختصر</th></tr></thead><tbody>
<tr><td>1. عمر الشخص من سنة الميلاد والسنة الحالية</td><td>Read BirthYear, CurrentYear ← Age = CurrentYear - BirthYear ← Print BirthYear, CurrentYear, Age</td></tr>
<tr><td>2. أصغر رقم من ثلاثة</td><td>Read A, B, C ← Small = A ← If B &lt; Small then Small = B ← If C &lt; Small then Small = C ← Display Small</td></tr>
<tr><td>3. الراتب الصافي</td><td>Read StaffID, Basic, Allow, Deduct ← Net = (Basic + Allow) - Deduct ← Display StaffID, Net</td></tr>
<tr><td>4. مجموع ومتوسط 3 كويزات</td><td>Read Q1, Q2, Q3 ← Total = Q1+Q2+Q3 ← Avg = Total/3 ← Display Total, Avg</td></tr>
<tr><td>5. Amount من الكمية والسعر</td><td>Read Qty, Rate ← Amount = Qty * Rate ← Display Amount</td></tr>
<tr><td>6. خصم المبيعات: 1–100 ← 10%، 101–500 ← 15%، أكثر من 500 ← 20%</td><td>Read Sales ← If Sales &lt;= 100: Disc = 0.10*Sales ← Else If Sales &lt;= 500: Disc = 0.15*Sales ← Else: Disc = 0.20*Sales ← Display Sales, Disc</td></tr>
<tr><td>7. الأكبر من عددين</td><td>نفس Q#7</td></tr>
<tr><td>8. موجب أو سالب</td><td>نفس Q#5</td></tr>
<tr><td>9. زوجي أو فردي</td><td>Read N ← If N mod 2 == 0: Display "Even" ← Else: Display "Odd" (mod = باقي القسمة)</td></tr>
<tr><td>10. مجموع ومتوسط الأعداد من 1 إلى N</td><td>Read N ← ctr = 1, sum = 0 ← While ctr &lt;= N: sum = sum + ctr, ctr = ctr + 1 ← Avg = sum / N ← Display sum, Avg</td></tr></tbody></table>
<div class="box ex"><b>تحويل pseudocode لـ flowchart (تمرين الكتاب 📘)</b><pre>1. Start
2. Enter M1, M2, M3, M4
3. Sum = M1+M2+M3+M4
4. Final = Sum/4
5. IF Final &lt; 50
      Final_Grade = Fail
   ELSE
      Final_Grade = Pass
   ENDIF
6. Print Final_Grade
7. Stop</pre><b>الحل 🔸</b>: ⬭ Start ← ▱ Enter M1, M2, M3, M4 ← ▭ Sum = M1+M2+M3+M4 ← ▭ Final = Sum/4 ← ◇ Final &lt; 50? ← True: ▭ Final_Grade = Fail / False: ▭ Final_Grade = Pass ← يلتقون ← ▱ Print Final_Grade ← ⬭ Stop. القاعدة: كل سطر Enter/Print = متوازي أضلاع، كل = حسابي = مستطيل، كل IF = معين.</div>
<p>الكتاب فيه تمرينين ثانيين (عد processes و inputs/outputs في flowchart، وكم مرة يطبع Hello World) بس رسوماتهم ما طلعت في نسخة الكتاب النصية، فما قدرت أحلهم هنا.</p>

<div class="box key"><b>قبل الامتحان: checklist لأي سؤال flowchart/pseudocode 🔸</b>1) Start في البداية و Stop في النهاية. 2) كل Read/Display بشكل متوازي أضلاع. 3) الحسابات مستطيل. 4) الشروط معين وعليه True و False. 5) في الـ loop: initialization قبل، والعداد يزيد داخل. 6) جربوا الحل بأرقام صغيرة (trace) قبل ما تسلمون.</div>
`,
defs:[
['Computer programming','Designing and writing instructions (code) for a computer to perform specific tasks or solve problems.','6'],
['Programming steps','Problem solving, algorithm design, writing code, testing and debugging.','7'],
['Programming language','A formal language used to communicate instructions to a computer.','8'],
['Machine language','The lowest level language, made entirely of 1s and 0s; the only language a computer understands.','12-13'],
['Assembly language','A low-level language close to machine instructions that uses mnemonics and operands instead of 1s and 0s.','14'],
['Assembler','A program that translates assembly language code into machine code.','15'],
['High-level language','A language designed to be easy for humans to read, write and understand, using variables, loops, functions and objects. E.g. Python, Java, C#.','16'],
['Translator','Software that converts high-level programs into machine code. Two types: compiler and interpreter.','17'],
['Compiler','Translates the entire source code into machine code in a single step and saves an executable file. E.g. C, C++, C#, Cobol, Fortran.','18'],
['Interpreter','Translates and executes the program line by line without producing a separate machine code file. E.g. (per slide) Java, Perl, Python, Ruby.','19'],
['Machine-dependent','Low-level languages depend on the machine; high-level languages do not.','21'],
['SDLC','Software Development Life Cycle: the method used to explain how new software is made; a roadmap for cost-effective, high-quality, quickly finished software. 7 stages.','24'],
['SDLC models','Different models for different projects, e.g. Waterfall Model and Agile Model.','24'],
['Planning','Defining project scope, objectives, requirements and resources; may include risk assessment and feasibility studies.','25'],
['Analysis','Analysing requirements in detail and identifying constraints. Deliverable: IPO model.','25'],
['Design','Creating system architecture, interfaces, data models and algorithms. Deliverables: pseudocode and flowchart.','26'],
['Implementation / Coding','Writing the actual code according to design specifications.','26'],
['Testing','Identifying and fixing defects through functional, performance and usability testing.','27'],
['Deployment','Releasing the software to users; may include installation, configuration and training.','27'],
['Maintenance','Ongoing support after deployment: fixing bugs, updates, enhancements, user feedback.','28'],
['Business / System Analyst','Connects stakeholders and technical teams; collects requirements aligned with business goals.','29'],
['QA Engineer','Finds errors by testing, resolves security vulnerabilities and keeps pace with performance.','29'],
['DevOps Engineer','Handles infrastructure, release management and CI/CD.','30'],
['Software engineering','A branch of computer science that provides techniques to facilitate the development of computer programs.','33'],
['Problem solving','The entire process of identifying the problem and its scope and developing a program that solves it.','33'],
['IPO model','Input, Process, Output: used in problem analysis without regard to control structures.','36'],
['Variable name','A name given to a memory location used to store values referenced and manipulated in a program.','37'],
['Algorithm','A sequence of a finite number of steps arranged in a logical order to produce a solution to a problem.','43'],
['Algorithm characteristics','Unambiguous, General, Correct, Finite, Efficient.','44'],
['Pseudocode','A semi-formal, English-like language with limited vocabulary used to design and describe algorithms; independent of any programming language syntax.','45'],
['Flowchart','A graphical representation of an algorithm using geometrical shapes connected by flow lines.','47'],
['Terminal symbol','Oval shape: beginning or end of an algorithm.','48'],
['Input/Output symbol','Parallelogram: input or output operation.','48'],
['Process symbol','Rectangle: computation or data manipulation.','48'],
['Decision symbol','Diamond: decision making or comparison.','48'],
['Connector symbol','Small circle: connects parts of the flowchart.','48, 50'],
['Control structures','Describe the flow of execution: sequential, selection, repetition.','51'],
['Sequential structure','Steps executed in the order they are written.','52'],
['Selection structure','Allows a choice between two or more alternatives using if / else.','56'],
['Repetition structure','A block of statements repeatedly executed until a condition is satisfied (while, do-while, repeat-until).','61'],
['Pre-test loop','while loop: the condition is checked before the body runs.','62'],
['Post-test loop','do-while and repeat-until: the body runs first, then the condition is checked.','63-64'],
['Counter','A variable that keeps track of how many times code is executed; increment (ctr + 1) or decrement (ctr - 1).','65'],
['Initialization','Assigning starting values to counters and accumulator variables before a loop.','65']],
quiz:[
['اللغة الوحيدة اللي يفهمها الكمبيوتر:',['Assembly','Python','Machine language','C++'],2,'سلايد 12 و13.'],
['البرنامج اللي يحول Assembly إلى machine code:',['Compiler','Interpreter','Assembler','Debugger'],2,'سلايد 15.'],
['المترجم اللي يترجم الكود كله مرة وحدة ويطلع ملف تنفيذي:',['Interpreter','Compiler','Assembler','Editor'],1,'سلايد 18.'],
['حسب السلايد، أي لغة interpreted؟',['C','Fortran','Python','Cobol'],2,'سلايد 19: Java, Perl, Python, Ruby.'],
['أي جملة صحيحة عن low-level languages؟',['machine-independent','programmer-friendly','machine-dependent','تحتاج interpreter'],2,'سلايد 21.'],
['كم مرحلة في SDLC حسب السلايدات؟',['5','6','7','8'],2,'سلايد 24.'],
['الـ deliverable لمرحلة Analysis:',['Flowchart','IPO model','Source code','Executable'],1,'سلايد 25.'],
['رسم flowchart وكتابة pseudocode يصير في مرحلة:',['Planning','Design','Testing','Deployment'],1,'سلايد 26.'],
['تركيب البرنامج وتدريب المستخدمين:',['Coding','Testing','Deployment','Analysis'],2,'سلايد 27.'],
['مين مسؤول عن CI/CD؟',['QA Engineer','DevOps Engineer','Business Analyst','UI/UX Designer'],1,'سلايد 30.'],
['في قصة الموقع، كتابة ملفات HTML و CSS و JavaScript مرحلة:',['Design','Coding','Deployment','Planning'],1,'سلايد 31.'],
['كلمة Display في نص السؤال تدل على:',['Input','Process','Output','Decision'],2,'سلايد 38.'],
['أي خاصية تخالفها خوارزمية ما توقف أبدا؟',['General','Finite','Correct','Unambiguous'],1,'سلايد 44.'],
['شكل الإدخال والإخراج في الـ flowchart:',['مستطيل','معين','متوازي أضلاع','دائرة'],2,'سلايد 48.'],
['شكل المقارنة / القرار:',['مستطيل','معين','بيضاوي','متوازي أضلاع'],1,'سلايد 48.'],
['الدائرة الصغيرة في الـ flowchart:',['Terminal','Connector','Process','Input'],1,'سلايد 48 و50.'],
['if / else هي:',['Sequential','Selection','Repetition','Initialization'],1,'سلايد 56.'],
['الـ loop اللي يفحص الشرط قبل ما ينفذ:',['while','do-while','repeat-until','كلهم'],0,'سلايد 62: pre-test loop.'],
['repeat...until يكرر الجسم لما الشرط:',['True','False','يساوي صفر','دايما'],1,'سلايد 64.'],
['ctr = ctr + 1 اسمها:',['Decrement','Increment','Initialization','Comparison'],1,'سلايد 65.'],
['ناتج خوارزمية سلايد 68 (مجموع 1 إلى 5):',['10','15','5','20'],1,'1+2+3+4+5 = 15.'],
['في Swap، ليش نحتاج Temp؟',['عشان نطبع','عشان ما تضيع قيمة Num1','عشان نجمع','عشان الـ loop'],1,'سلايد 77.'],
['الصحيح لتحويل الريال لدرهم (1 ريال = 9.54 درهم):',['Dirham = Rial / 9.54','Dirham = Rial * 9.54','Dirham = Rial + 9.54','Dirham = 9.54 / Rial'],1,'سلايد 79 كاتب قسمة وهو خطأ؛ الصحيح ضرب.'],
['في Q#10، وين نحط ctr = ctr + 1؟',['داخل if','برا if وداخل while','قبل while','بعد endwhile'],1,'سلايد 90.']],
sum:`<h3>Chapter 4: Understanding Problem Solving and Programming Logic</h3><ul>
<li>Programming is designing and writing instructions for a computer. Steps: problem solving, algorithm design, writing code, testing and debugging.</li>
<li>Low-level languages: machine language (1s and 0s, the only language a computer understands) and assembly (mnemonics, translated by an assembler). High-level languages (Python, Java, C#...) are human-friendly and machine-independent and need a compiler (whole program at once, executable file) or an interpreter (line by line).</li>
<li>SDLC has 7 stages: Planning, Analysis (IPO), Design (pseudocode and flowchart), Coding, Testing, Deployment, Maintenance. Models include Waterfall and Agile. Roles: business analyst, project manager, developer, QA engineer, DevOps engineer, UI/UX designer, technical lead.</li>
<li>Problem solving steps: understand the problem (IPO), design the algorithm, write, test, evaluate. Input keywords: Enter/Read/Get/Accept; output: Display/Print/Write.</li>
<li>An algorithm is a finite, logically ordered sequence of steps. It must be unambiguous, general, correct, finite and efficient. It is written as pseudocode (English-like, language-independent) or a flowchart (terminal oval, input/output parallelogram, process rectangle, decision diamond, connector circle, flow lines).</li>
<li>Control structures: sequential, selection (if/else with comparison operators), repetition (while pre-test; do-while and repeat-until post-test). Loops need initialization and a counter that is incremented.</li></ul>`});
