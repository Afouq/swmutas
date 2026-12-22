reg('is',{id:'c1',t:'الفصل 1: نظرة عامة على الحوسبة ونظم المعلومات',en:'Chapter 1: Overview of Computing and Information Systems',
src:'المصدر: سلايدات Chapter 1 (94 سلايد)، وكتاب الفصل Chapter 1 - Introduction to Information Systems (PDF). الإضافات من الكتاب معلّمة 📘. السلايدات اللي كلها صور قريتها ووصفتها.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2 إلى 4</span>
3 مواضيع: (1) المفاهيم والتعريفات، (2) مكونات نظام المعلومات المعتمد على الكمبيوتر، (3) خصائص المعلومات القيّمة.<br>
المطلوب منك: تفرقون بين data و information و knowledge، توضحون input/process/output، تشرحون المكونات الخمسة، تعرفون خصائص جودة المعلومات، وتحللون سيناريو.</div>

<h1>الجزء 1: المفاهيم والتعريفات</h1>
<h2>1. البيانات (Data) <span class="sl">سلايد 7 و8</span></h2>
<p><b>DATA</b> = وصف لأشياء أو أحداث أو أنشطة أو معاملات (transactions) <b>مسجّلة ومصنّفة ومخزنة</b>، لكنها <b>ليس منظمة بطريقة تعطي معنى</b>. يعني: مجموعة نصوص وأرقام ورموز <b>بدون معنى</b>. لازم تنعالج أو ينعطى لها سياق (context) عشان يصير لها معنى.</p>
<div class="box sx"><b>أمثلة السلايد 8</b><code>3, 6, 9, 12</code> — <code>camel, cows, goats, donkeys</code> — <code>161.2, 175.3, 166.4, 164.7, 169.3</code> — <code>A, B, C</code> — <code>Abdullah, Mohammed</code><br>كلها بيانات بدون معنى: ممكن تكون أي شي، وبدون سياق ما نعرف شنو هي.</div>

<h2>2. المعلومات (Information) <span class="sl">سلايد 9 إلى 11</span></h2>
<p><b>INFORMATION</b> = بيانات <b>انتظمت</b> فصار لها <b>معنى وقيمة</b> عند المستلم. هي <b>نتيجة معالجة البيانات</b>، غالبًا بالكمبيوتر.</p>
<table class="stack"><thead><tr><th>Data</th><th>Information</th></tr></thead><tbody>
<tr><td>3,6,9,12</td><td>أول أربع نتائج في جدول الضرب 3</td></tr>
<tr><td>camel, cows, goats, donkeys</td><td>حيوانات تلقونها في جبال ظفار</td></tr>
<tr><td>161.2, 175.3 ...</td><td>أطوال طلاب في صف بالسنتيمتر</td></tr></tbody></table>
<div class="box key"><b>المعادلة</b> <span class="sl">سلايد 11</span><b>Data + Meaning = Information</b><br>البيانات لحالها ما لها معنى؛ تصير معلومات لما <b>تنفسر (interpreted)</b>.</div>

<h2>3. المعرفة (Knowledge) <span class="sl">سلايد 12 إلى 15</span></h2>
<p><b>KNOWLEDGE</b> = بيانات و/أو معلومات انتظمت وانعالجت عشان تعطي <b>فهم وخبرة وتعلم متراكم</b> نطبقه على مشكلة عمل حالية. باختصار: <b>استخدام المعلومات لحل المشاكل</b>.</p>
<div class="box key"><b>المعادلة</b> <span class="sl">سلايد 12</span><b>Information + application or use = Knowledge</b></div>
<div class="box sx"><b>سلايد 13</b>البيانات: 161.2، 175.3... ← المعلومة: أطوال طلاب بالسنتيمتر ← المعرفة: <b>أطول طالب في الصف طوله 175.3 سم</b>.</div>
<div class="box sx"><b>سلايد 14</b>البيانات: 3 ← المعلومة: المعدل التراكمي CGPA = 3 ← المعرفة: شركة لاحظت إن الطلاب اللي معدلهم فوق 3.0 نجحوا أكثر في برامجها، فقررت <b>تقابل بس</b> اللي معدلهم فوق 3.0.</div>
<p><b>الرابط</b> <span class="sl">سلايد 15 (صورة)</span>: Data <b>تصير</b> Information، و Information <b>تصير</b> Knowledge (سهم من فوق لتحت).</p>
<div class="box ex"><b>مثال من الحياة</b>درجة الحرارة 46 = data. "حرارة مسقط اليوم 46" = information. "بلبس خفيف وما بطلع الظهر" = knowledge (استخدمتوا المعلومة في قرار).</div>
<div class="box key"><b>📘 من الكتاب: طرق تحويل البيانات لمعلومات</b><b>Aggregating</b> تلخيص (مثل المتوسط)، <b>Classification</b> تصنيف (توصيل في الوقت ومتأخر)، <b>Sorting</b> ترتيب (الطلبات حسب تاريخ التوصيل)، <b>Calculations</b> حسابات (الراتب = الساعات × أجر الساعة)، <b>Selection</b> اختيار بشرط (العملاء حسب المنطقة).</div>

<h2>4. النظام (System) <span class="sl">سلايد 16 إلى 19</span></h2>
<p><b>SYSTEM</b> = مجموعة مكونات <b>تشتغل مع بعض لهدف مشترك</b>. هدفه: يستقبل <b>inputs</b> ويحولها إلى <b>outputs</b>.</p>
<div class="box img"><b>أمثلة بالصور</b><span class="sl">17</span> جسم الإنسان (قلب، رئة، مخ، كلى...). <span class="sl">18</span> السيارة (محرك، فرامل، توجيه، ناقل حركة، عادم...). <span class="sl">19</span> الكمبيوتر (شاشة، كيبورد، ماوس، طابعة، هارد دسك، سماعات...).</div>
<div class="box key"><b>📘 من الكتاب</b>النظام ممكن يكون فيه أنظمة فرعية (subsystems) لكل واحد هدف فرعي (مثل المالية والتسويق في الشركة). مكونات النظام العام <b>خمسة</b>: input و process و output و <b>feedback</b> و <b>control</b>.</div>

<h2>5. نظام المعلومات (Information System) <span class="sl">سلايد 20 إلى 27</span></h2>
<p><b>INFORMATION SYSTEM</b> = مزيج من <b>الناس، الهاردوير، السوفتوير، أجهزة الاتصال، الشبكة، والبيانات</b>، يعالج البيانات والمعلومات (تخزين، استرجاع، تحويل) <b>لغرض معين</b>.</p>
<table class="stack"><thead><tr><th>النظام</th><th>شنو يسوي</th></tr></thead><tbody>
<tr><td>Student Registration System</td><td>الإرشاد، الجدولة، اختيار الشعب، طباعة الجداول</td></tr>
<tr><td>Library System</td><td>استعارة وإرجاع، سجلات وجرد الكتب</td></tr>
<tr><td>Payroll System</td><td>حساب رواتب الموظفين ومتابعة الشيكات</td></tr>
<tr><td>Cash Deposit and Withdrawal</td><td>معاملات البنك</td></tr>
<tr><td>Loan Management System</td><td>القروض بكل مراحلها: طلب، معالجة، موافقة، صرف، خدمة، إغلاق</td></tr>
<tr><td>Inventory System</td><td>متابعة المخزون</td></tr>
<tr><td>Point of Sales / Billing</td><td>آلة الكاشير الحديثة: الحساب، طرق الدفع، الإيصال، تحديث المخزون</td></tr></tbody></table>
<p>السلايد 22 يقول: الأنظمة الثلاثة الأولى (التسجيل والمكتبة والرواتب) <b>منفصلة</b> عن بعض. أمثلة ثانية <span class="sl">25</span>: حجز الفنادق، حجز الطيران، نظام المستشفى، الحضور، حجز تذاكر السينما.</p>
<table class="stack"><thead><tr><th>المصطلح</th><th>التعريف</th></tr></thead><tbody>
<tr><td><b>CBIS</b> Computer-Based Information System</td><td>نظام معلومات يستخدم <b>تقنية الكمبيوتر</b> لأداء كل أو بعض مهامه <span class="sl">27</span></td></tr>
<tr><td><b>BIS</b> Business Information System</td><td>مكونات مترابطة تسوي input و processing و output و storage و control عشان تحول البيانات لمعلومات تدعم التنبؤ والتخطيط والرقابة والتنسيق واتخاذ القرار والعمليات في المنظمة <span class="sl">27</span></td></tr></tbody></table>
<div class="box key"><b>📘 من الكتاب</b>مزايا BIS: <b>السرعة، الدقة، الاعتمادية</b>، والمرونة. عيوبها: ما عندها <b>إبداع</b> البشر، وصعب تدخل فيها الحدس والابتكار.<br>نوعين: <b>OIS</b> (Operations IS) للعمليات اليومية والمعاملات، و <b>MIS</b> (Management IS) لدعم قرارات المدراء.</div>

<h2>6. أنشطة نظام المعلومات <span class="sl">سلايد 28 إلى 35</span></h2>
<div class="box img"><b>الرسمة (سلايد 28)</b>INPUT ← PROCESSING ← OUTPUT، و PROCESSING مربوطة بـ STORAGE (رايح جاي)، وسهم <b>FEEDBACK</b> يرجع من OUTPUT إلى INPUT. احفظوها لأنهم ممكن يطلبون رسمها.</div>
<table class="stack"><thead><tr><th>النشاط</th><th>التعريف</th></tr></thead><tbody>
<tr><td><b>INPUT</b></td><td>البيانات اللي تدخل النظام <b>من برا</b></td></tr>
<tr><td><b>PROCESSING</b></td><td>تحويل الـ input لشكل <b>أفيد</b></td></tr>
<tr><td><b>OUTPUT</b></td><td>نتيجة المعالجة اللي <b>تطلع</b> من النظام (المعلومات الخارجة)</td></tr>
<tr><td><b>STORAGE</b></td><td>حفظ المعلومات <b>لاستخدام لاحق</b>؛ ممكن تكون input، أو بيانات نص معالجة، أو غالبًا output. مثل الهارد دسك <span class="sl">35</span></td></tr></tbody></table>
<table class="stack"><thead><tr><th>المثال</th><th>Input</th><th>Process</th><th>Output</th></tr></thead><tbody>
<tr><td>طباخة الرز <span class="sl">30</span></td><td>نحط الرز ونختار البرنامج</td><td>يطبخ حسب الخطوات المبرمجة</td><td>نطلع الرز مطبوخ</td></tr>
<tr><td>تسليم الواجب <span class="sl">31</span></td><td>تشتغلون على الواجب وتسلمينه</td><td>المعلمة تستلمه وتصححه</td><td>تعطيك الدرجة</td></tr>
<tr><td>نظام الحضور <span class="sl">32</span></td><td>المعلم يدخل الحضور</td><td>النظام يعالج السجلات</td><td>إنذار للطالب، تقارير بالغياب</td></tr>
<tr><td>تسجيل الجدول <span class="sl">33</span></td><td>بيانات الطالب، الجدول (محاضر، شعبة، مادة، وقت)، المرشد، كشف الدرجات، المواد المطروحة</td><td>Timetable Registration System</td><td>الجدول المسجّل</td></tr>
<tr><td>الكتابة بالكيبورد <span class="sl">34</span></td><td>شخص يكتب بيانات</td><td>الضغطات تتحول إلى <b>ASCII</b></td><td>تطلع على الشاشة</td></tr></tbody></table>
<div class="box key"><b>📘 من الكتاب: Feedback و Control</b><b>Feedback</b>: لما النتيجة تأثر على المدخلات. مثال المسابقة: تسلمون برنامج (input) ← الحكام يقيمون (process) ← درجة (output) ← يقولون لك وين أحسنتوا ووين لا (feedback) فتسوون أحسن المرة الجاية.<br>
<b>Negative feedback</b>: إذا زاد الـ input ينقص الـ output، <b>يخلي النظام مستقر</b>. <b>Positive feedback</b>: إذا زاد الـ input يزيد الـ output، <b>يخلي النظام غير مستقر</b> وقليل الاستخدام.<br>
<b>Open-loop</b>: ما فيه طريقة تضمن تحقيق الأهداف، ما يصلح للمنظمات. <b>Closed-loop</b>: فيه <b>feedback control</b> (يصحح بعد الفرق، عيبه التأخير) و <b>feed forward control</b> (فيه تنبؤ عشان يتفادى التأخير، مثل خطط إدارة المشاريع).</div>

<h1>الجزء 2: مكونات (موارد) CBIS</h1>
<p><span class="sl">سلايد 38</span> خمسة موارد: <b>People</b>، <b>Hardware</b>، <b>Software</b>، <b>Data</b>، <b>Network</b>.</p>
<div class="box ex"><b>طريقة حفظ</b>"<b>P H S D N</b>": ناس يشغلون جهاز فيه برامج تعالج بيانات عبر شبكة.</div>

<h2>7. الموارد البشرية (People) <span class="sl">سلايد 40 إلى 43</span></h2>
<table class="stack"><thead><tr><th>النوع</th><th>التعريف</th><th>مثال: نظام تسجيل UTAS</th><th>مثال: البنك</th></tr></thead><tbody>
<tr><td><b>End-Users</b></td><td>اللي <b>يستخدمون</b> النظام أو المعلومات اللي يطلعها</td><td>المعلمين، المرشدين، شؤون الطلاب، الطلاب، المدراء الأكاديميين</td><td>موظفين البنك (teller، مدير)، العملاء</td></tr>
<tr><td><b>IS Specialists</b></td><td>اللي <b>يطورون ويشغلون</b> النظام</td><td colspan="2">system analysts، software designers، programmers، software testers، computer operators</td></tr></tbody></table>

<h2>8. الهاردوير (Hardware) <span class="sl">سلايد 45 إلى 51</span></h2>
<p>كل <b>الأجهزة والمواد الملموسة</b> المستخدمة في معالجة المعلومات. أقسامها: input devices، CPU، internal و external memory، output devices.</p>
<table class="stack"><thead><tr><th>القسم</th><th>الوظيفة</th></tr></thead><tbody>
<tr><td><b>Input devices</b></td><td>إدخال البيانات (كيبورد، ماوس، ميكروفون)</td></tr>
<tr><td><b>CPU</b></td><td>تنفذ التعليمات اللي في البرامج. السلايد يذكر: Case و Motherboard و Processor <span class="sl">47</span></td></tr>
<tr><td><b>Internal / Primary memory</b></td><td>تخزين <b>مؤقت</b> للبيانات والتعليمات. مثال: <b>RAM</b></td></tr>
<tr><td><b>External / Secondary memory</b></td><td>تخزين <b>خارج</b> الكمبيوتر، ما تنمسح لو طفى الجهاز. مثال: hard disk و external disk</td></tr>
<tr><td><b>Output devices</b></td><td>تحول نتائج المعالجة لشكل <b>يقراه الإنسان</b> (شاشة، طابعة، سماعات)</td></tr></tbody></table>
<div class="box warn"><b>تناقض صغير</b>السلايد 49 يقول RAM ذاكرة داخلية والهارد دسك خارجية. الكتاب (صورة 1.10) يكتب "hard disk as internal memory". 🔸 اعتمدوا على السلايد في الاختبار: <b>RAM = primary</b>، <b>hard disk = secondary</b>.</div>
<p><b>ملاحظات</b> <span class="sl">51</span>: <b>Machines</b> = كل الأجهزة (كمبيوتر، ملحقات، شبكات). <b>Media</b> = كل الأشياء الملموسة اللي تنسجل عليها البيانات (ورق، أقراص مغناطيسية).</p>
<div class="box key"><b>📘 من الكتاب</b>سرعة المعالج تعتمد على <b>clock speed</b> (كم تعليمة في الثانية) و <b>bus width</b> (كم قطعة بيانات تنتقل مرة وحدة). كل ما زادوا، صار المعالج أقوى.</div>

<h2>9. السوفتوير (Software) <span class="sl">سلايد 53 إلى 69</span></h2>
<p><b>Software resources</b> = كل مجموعات التعليمات. <b>Software</b> = تعليمات مفصلة تتحكم في الكمبيوتر، موجودة كبرامج يطورها المبرمجين.</p>
<div class="box img"><b>شجرة الأنواع (سلايد 54)</b>Software ← <b>Systems Software</b> (Operating System، Software Development Programs، Utility Programs) و <b>Application Software</b> (General-purpose، Application-specific).</div>
<h3>Systems Software</h3>
<p>تدير وتتحكم في تشغيل الكمبيوتر وهو يسوي المهام نيابة عن المستخدم <span class="sl">55</span>.</p>
<table class="stack"><thead><tr><th>النوع</th><th>الشرح</th><th>أمثلة</th></tr></thead><tbody>
<tr><td><b>Operating System</b></td><td>يتعامل مع الهاردوير ويدير موارد الجهاز؛ <b>وسيط</b> بين المستخدم والهاردوير. وظائفه: <b>توزيع وإدارة الموارد، جدولة استخدامها، مراقبة أنشطة الجهاز</b> <span class="sl">58 و59</span></td><td>Windows, Unix, Linux, MacOS, iOS, Android</td></tr>
<tr><td><b>Software Development Programs</b></td><td>تخلي المستخدم يطور برامجه <span class="sl">61</span></td><td>لغات البرمجة بأجيالها</td></tr>
<tr><td><b>Utility Programs</b></td><td>أدوات تدعم تشغيل وإدارة الجهاز <span class="sl">63</span></td><td>مراقبة الأداء، antivirus، backup، disk tools</td></tr></tbody></table>
<table class="stack"><thead><tr><th>جيل اللغة</th><th>الوصف</th></tr></thead><tbody>
<tr><td>الأول (Machine)</td><td>المبرمج يكتب بـ <b>0 و 1</b></td></tr>
<tr><td>الثاني (Assembly)</td><td>اختصارات أقصر سهّلت الشغل</td></tr>
<tr><td>الثالث</td><td>تقلل وقت كتابة الكود كثير: FORTRAN, COBOL, BASIC, Pascal, C</td></tr>
<tr><td>الرابع</td><td>مبنية حول قاعدة بيانات وأسهل: <b>SQL</b></td></tr></tbody></table>
<div class="box img"><b>سلايد 62 (صورة)</b>مستويات الكود: High Level Language (C++, Python, Java) ← <b>Compiler</b> ← Assembly (ARM, MIPS, x86) ← <b>Assembler</b> ← Machine Language (0 و 1).</div>
<h3>Application Software</h3>
<p>برامج تخلي المستخدم يسوي مهام معالجة معلومات <b>محددة</b> <span class="sl">55</span>.</p>
<table class="stack"><thead><tr><th>General-purpose (مهام عامة كثيرة)</th><th>أمثلة <span class="sl">66 و67</span></th></tr></thead><tbody>
<tr><td>Word processors</td><td>MS Word, Writer, Google Docs</td></tr>
<tr><td>Spreadsheets (تخزين وتحليل أرقام)</td><td>MS Excel, Calc, Google Sheets</td></tr>
<tr><td>Database software (تخزين واسترجاع)</td><td>MS Access, MySQL, SQLite, MS SQL Server</td></tr>
<tr><td>Desktop publishing</td><td>MS Publisher, Adobe InDesign, CorelDraw</td></tr>
<tr><td>Graphics</td><td>Adobe InDesign, Photoshop, Illustrator, GIMP, Inkscape</td></tr>
<tr><td>Multimedia (نص، صوت، أنيميشن، فيديو)</td><td>Premiere Pro, VLC, PowerPoint, Prezi</td></tr></tbody></table>
<p><b>Application-specific</b>: لغرض <b>محدد واضح</b>، مثل نظام التسجيل، المكتبة، الرواتب، المخزون، POS <span class="sl">68</span>. 📘 الكتاب يسمي General-purpose أيضًا <b>productivity software</b>.</p>
<table class="stack"><tbody>
<tr><td><b>Program</b></td><td>تعليمات <b>للكمبيوتر</b> عشان يسوي مهمة (نظام تشغيل، spreadsheet) <span class="sl">69</span></td></tr>
<tr><td><b>Procedures</b></td><td>تعليمات <b>للناس</b> عشان يكملون مهمة (إجراءات إدخال البيانات، تصحيح الأخطاء) <span class="sl">69</span></td></tr></tbody></table>

<h2>10. البيانات (Data Resources) <span class="sl">سلايد 71 إلى 73</span></h2>
<p>البيانات <b>مورد قيّم</b> للمنظمة، لازم تنُدار بكفاءة عشان تفيد كل المستخدمين. أشكالها: <b>records، files، reports، documents، databases</b>.</p>
<pre><code>Student Record (StudentID, StudentName, LevelofStudy, Specialization, DateofBirth, Email, ContactNumber)
Employee Record (EmployeeID, EmployeeName, Position, Department, JoiningDate, EmailAddress, MobileNumber)</code></pre>

<h2>11. الشبكة (Network Resources) <span class="sl">سلايد 75 إلى 82</span></h2>
<p>تشمل شبكات الاتصال مثل <b>Internet، intranets، extranets</b>، ووسائط الاتصال مثل <b>twisted-pair wire، coaxial cable، fiber-optic cable، microwave، satellite</b>.<br><b>NETWORK</b> = أجهزة متصلة ببعض عبر روابط اتصال، عشان المعلومات تتدفق باستمرار بين الناس.</p>
<table class="stack"><thead><tr><th>مكون الشبكة</th><th>الشرح</th></tr></thead><tbody>
<tr><td><b>1. Server</b></td><td>يتحكم في تدفق المعلومات ويدير موارد الشبكة باستخدام <b>NOS</b> (Network Operating System). أنواعه حسب الوظيفة: Web، Email، Database، File، DNS، Print <span class="sl">76</span></td></tr>
<tr><td><b>2. End-user computers / terminals</b></td><td>تسمى clients، nodes، workstations، أو PCs. <b>نقاط وصول</b> المستخدمين للشبكة <span class="sl">78</span></td></tr>
<tr><td><b>3. Telecommunications processors</b></td><td>الهاردوير اللي يربط السيرفرات والعملاء والشبكات: <b>hubs، multiplexers، bridges، switches، routers</b> <span class="sl">79</span></td></tr></tbody></table>
<table class="stack"><thead><tr><th>المزايا <span class="sl">81</span></th><th>العيوب <span class="sl">82</span></th></tr></thead><tbody>
<tr><td>تعاون الناس مع بعض</td><td>تكلفة التركيب وضمان الأمان والاعتمادية</td></tr>
<tr><td>مشاركة الطابعات والفاكس بتكلفة أقل</td><td>مخاطر أمنية: اختراق، malware، تسريب بيانات</td></tr>
<tr><td>تربط الشركة بالعملاء والموردين والشركاء</td><td>لو تعطلت، يضيع الوصول للملفات والطابعات وتقل الإنتاجية</td></tr>
<tr><td>تقليل التكاليف (مثل الإيميل)</td><td>تحتاج موظفين IT مدربين، والصيانة معقدة</td></tr>
<tr><td>تدفق المعلومات أسرع</td><td></td></tr>
<tr><td>مشاركة قاعدة بيانات عبر الشبكة</td><td></td></tr></tbody></table>
<div class="box key"><b>📘 من الكتاب</b><b>Replication</b>: نفس نسخة البيانات على أكثر من سيرفر. <b>Distributed computing</b>: توزيع الشغل على سيرفرات بدال جهاز مركزي واحد. <b>Router</b> يختار أفضل طريق للـ packets، وغالبًا معه <b>firewall</b>. <b>Middleware</b>: سوفتوير "غراء" يخلي برامج مختلفة تتواصل.</div>

<h1>الجزء 3: خصائص المعلومات القيّمة <span class="sl">سلايد 84 إلى 86</span></h1>
<p>11 خاصية:</p>
<table class="stack"><thead><tr><th>الخاصية</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>1. Accessible</b></td><td>سهل يوصلها <b>المصرح لهم</b> بالشكل والوقت المناسب</td></tr>
<tr><td><b>2. Accurate</b></td><td>بدون أخطاء. بيانات غلط = معلومات غلط (<b>garbage in, garbage out</b>)</td></tr>
<tr><td><b>3. Complete</b></td><td>فيها كل الحقائق المهمة</td></tr>
<tr><td><b>4. Economical</b></td><td>إنتاجها رخيص نسبيًا</td></tr>
<tr><td><b>5. Flexible</b></td><td>تستخدم لأغراض متعددة</td></tr>
<tr><td><b>6. Relevant</b></td><td>مهمة لصاحب القرار</td></tr>
<tr><td><b>7. Reliable</b></td><td>يوثق فيها؛ تعتمد على موثوقية طريقة جمع البيانات</td></tr>
<tr><td><b>8. Secure</b></td><td>محمية من غير المصرح لهم</td></tr>
<tr><td><b>9. Simple</b></td><td>بسيطة؛ الزيادة تسبب <b>information overload</b> وصاحب القرار ما يعرف شنو المهم</td></tr>
<tr><td><b>10. Timely</b></td><td>توصل <b>وقت الحاجة</b></td></tr>
<tr><td><b>11. Verifiable</b></td><td>نقدر نتأكد إنها صحيحة</td></tr></tbody></table>
<div class="box ex"><b>طريقة حفظ (بالترتيب الأبجدي مثل السلايد)</b>A-A-C-E-F-R-R-S-S-T-V. الأزواج: <b>A</b>ccessible/<b>A</b>ccurate، <b>R</b>elevant/<b>R</b>eliable، <b>S</b>ecure/<b>S</b>imple.</div>
<div class="box warn"><b>فرق يلخبط</b><b>Accurate</b> = ما فيها غلط. <b>Reliable</b> = نثق في مصدرها. <b>Verifiable</b> = نقدر نتحقق منها. <b>Accessible</b> = نوصل لها. <b>Secure</b> = غيرنا ما يوصل لها.</div>

<h2>12. السيناريو <span class="sl">سلايد 92 و93</span></h2>
<div class="box sx"><b>Lifeline Hospital</b>نظام ويب للمرضى والمواعيد والمعلومات الطبية. المطلوب: حددوا المكونات الخمسة.</div>
<table class="stack"><thead><tr><th>المورد</th><th>الحل 🔸 من نص السيناريو</th></tr></thead><tbody>
<tr><td>People</td><td>End-users: المرضى، الأطباء. IS specialists: system analysts، software designers، software testers، programmers</td></tr>
<tr><td>Hardware</td><td>PCs، laptops، smartphones، servers (و hubs و routers و switches كأجهزة)</td></tr>
<tr><td>Software</td><td>PHP، CSS، JavaScript، Windows OS، Linux OS، Mac OS، Chrome، Firefox، Edge</td></tr>
<tr><td>Data</td><td>اسم المريض، تاريخ الميلاد، العنوان، رقم الجوال، كلمة المرور، رقم المريض، تاريخ ووقت الموعد، الأعراض</td></tr>
<tr><td>Network</td><td>WAN، servers، hubs، routers، switches، أجهزة الاتصال، الإيميل</td></tr></tbody></table>
<div class="box key"><b>📘 تمارين الكتاب للتدريب</b>وضحوا IPO لـ: نظام الدرجات في UTAS، دفع الفواتير، السحب من الصراف ATM، التسجيل الإلكتروني. وحالات: مطعم Palm Island (الطلبات بجهاز يدوي تنرسل للمطبخ، الفاتورة تنحسب تلقائي)، وتسجيل الدخول الذاتي في Malaysia Airlines (شاشة لمس، باركود، قارئ جواز، طباعة boarding pass).</div>
<div class="box sx"><b>حل 🔸: ATM</b>Input: إدخال البطاقة، الرقم السري، المبلغ. Process: التحقق من الرقم والرصيد وخصم المبلغ. Output: الفلوس، الإيصال، الرصيد الجديد.<br><b>Malaysia Airlines</b>: Hardware: touch screen، bar code scanner، passport reader، printer. People: المسافر. Input: رقم التذكرة، بيانات الجواز، اختيار المقعد. Process: عرض البيانات والتأكيد وحجز المقعد. Output: boarding pass.</div>
`,
defs:[
['Data','وصف مسجّل لأشياء وأحداث ومعاملات بدون معنى','7'],
['Information','بيانات منظمة لها معنى وقيمة؛ Data + Meaning','9-11'],
['Knowledge','استخدام المعلومات لحل المشاكل؛ Information + application','12'],
['System','مكونات تشتغل مع بعض لهدف مشترك، تحول inputs إلى outputs','16'],
['Information System','ناس وهاردوير وسوفتوير واتصالات وشبكة وبيانات تعالج البيانات لغرض معين','20'],
['CBIS','نظام معلومات يستخدم تقنية الكمبيوتر','27'],
['BIS','مكونات مترابطة تحول البيانات لمعلومات تدعم قرارات وعمليات المنظمة','27'],
['Input','البيانات الداخلة للنظام من برا','29'],
['Processing','تحويل الـ input لشكل أفيد','29'],
['Output','نتيجة المعالجة الخارجة من النظام','29'],
['Storage','حفظ المعلومات لاستخدام لاحق','35'],
['Feedback','النتيجة تأثر على المدخلات (من الكتاب)','28'],
['End-Users','اللي يستخدمون النظام أو معلوماته','41'],
['IS Specialists','اللي يطورون ويشغلون النظام: analysts, programmers, operators','41'],
['Hardware','كل الأجهزة والمواد الملموسة لمعالجة المعلومات','45'],
['CPU','تنفذ تعليمات البرامج','47'],
['Primary memory','ذاكرة داخلية مؤقتة مثل RAM','48-49'],
['Secondary memory','تخزين خارجي دائم مثل hard disk','48-49'],
['Machines','كل الأجهزة الفيزيائية','51'],
['Media','الأشياء الملموسة اللي تنسجل عليها البيانات: ورق، أقراص','51'],
['Software','تعليمات مفصلة تتحكم في الكمبيوتر','53'],
['Systems Software','تدير وتتحكم في تشغيل الكمبيوتر','55'],
['Application Software','برامج لمهام معالجة معلومات محددة','55'],
['Operating System','يدير الموارد ويجدولها ويراقب الجهاز؛ وسيط مع الهاردوير','58-59'],
['Software Development Programs','أدوات وأجيال لغات البرمجة لتطوير البرامج','61'],
['Utility Programs','أدوات دعم: antivirus, backup, disk tools','63'],
['General-purpose applications','برامج لمهام عامة كثيرة: Word, Excel','65-67'],
['Application-specific','برامج لغرض محدد: رواتب، مكتبة','65،68'],
['Program','تعليمات للكمبيوتر','69'],
['Procedures','تعليمات للناس لإكمال مهمة','69'],
['Network','أجهزة متصلة عبر روابط لتدفق المعلومات','75'],
['Server','يدير موارد الشبكة باستخدام NOS','76'],
['NOS','Network Operating System','76'],
['Telecommunications processors','hubs, multiplexers, bridges, switches, routers','79'],
['Garbage in, garbage out','بيانات غلط تطلع معلومات غلط','84'],
['Information overload','معلومات كثيرة تخلي صاحب القرار ما يعرف المهم','86']],
quiz:[
['"161.2, 175.3, 166.4" بدون أي سياق هي:',['Information','Data','Knowledge','System'],1,'سلايد 8.'],
['Data + Meaning =',['Knowledge','Information','System','Output'],1,'سلايد 11.'],
['"أطول طالب في الصف طوله 175.3" مثال على:',['Data','Information','Knowledge','Storage'],2,'سلايد 13.'],
['أي واحد ليس من الموارد الخمسة لـ CBIS؟',['People','Network','Procedures','Data'],2,'سلايد 38: People, Hardware, Software, Data, Network.'],
['المبرمج ومحلل الأنظمة من:',['End-users','IS specialists','Hardware','Data resources'],1,'سلايد 41.'],
['عميل البنك اللي يسحب فلوس:',['IS specialist','End-user','Operator','Analyst'],1,'سلايد 43.'],
['RAM مثال على:',['External memory','Primary memory','Output device','Media'],1,'سلايد 49.'],
['Antivirus و backup من:',['Operating systems','Utility programs','General-purpose apps','Application-specific'],1,'سلايد 63.'],
['SQL من لغات الجيل:',['الأول','الثاني','الثالث','الرابع'],3,'سلايد 61.'],
['نظام الرواتب (Payroll) مثال على:',['General-purpose','Application-specific','Utility','OS'],1,'سلايد 68.'],
['"تعليمات للناس لإكمال مهمة مثل إدخال البيانات":',['Program','Procedures','Software','Media'],1,'سلايد 69.'],
['الجهاز اللي يدير موارد الشبكة باستخدام NOS:',['Router','Server','Client','Hub'],1,'سلايد 76.'],
['Router و switch من:',['End-user computers','Telecommunications processors','Servers','Media'],1,'سلايد 79.'],
['"Garbage in, garbage out" مرتبطة بخاصية:',['Timely','Accurate','Flexible','Economical'],1,'سلايد 84.'],
['معلومات كثيرة جدًا لدرجة صاحب القرار ما يعرف المهم، ضد خاصية:',['Simple','Secure','Complete','Verifiable'],0,'سلايد 86: information overload.'],
['"تقدر تتأكد إنها صحيحة":',['Reliable','Verifiable','Relevant','Accessible'],1,'سلايد 86.'],
['في نظام الحضور، إنذار الغياب للطالب هو:',['Input','Process','Output','Storage'],2,'سلايد 32.'],
['تحويل ضغطات الكيبورد إلى ASCII هو:',['Input','Processing','Output','Storage'],1,'سلايد 34.']],
sum:`<h3>Chapter 1: Overview of Computing and IS</h3><ul>
<li>Data: raw facts with no meaning. Information: data organized to have meaning (Data + Meaning). Knowledge: information applied to solve problems (Information + application).</li>
<li>System: components working together toward a common goal, turning inputs into outputs. Information system: people, hardware, software, communication devices, network and data processing data for a purpose. CBIS uses computer technology; BIS converts data into information to support planning, control and decisions.</li>
<li>IS activities: input, processing, output, storage, plus feedback.</li>
<li>Five resources: People (end-users, IS specialists), Hardware (input, CPU, primary and secondary memory, output; machines and media), Software (systems software: OS, development programs, utilities; application software: general-purpose, application-specific; programs vs procedures), Data (records, files, reports, documents, databases), Network (server with NOS, clients, telecommunications processors; advantages and disadvantages).</li>
<li>Valuable information: accessible, accurate, complete, economical, flexible, relevant, reliable, secure, simple, timely, verifiable.</li></ul>`});
