reg('oo',{id:'c20',t:'Chapter 2: UML Introduction',en:'Chapter 2: UML Introduction',
src:'المصدر: ملف Chapter 2 (UML Introduction). رموز الـ things والرسومات الأربعة صور، فوصفناها بالكلام.',
body:`
<div class="box key"><b>خريطة الفصل</b>ليش نمذجة ← إيش UML ← أهداف UML ← OOAD و UML ← Building blocks (Things، Relationships، Diagrams) ← أقل رسومات نحتاجها ← فوائد UML.</div>

<h1>1. ليش Modeling؟</h1>
<ul><li>الأنظمة صارت معقدة، وما نفهمها بدون نمذجة.</li><li><b>Modeling</b> = تصميم التطبيق قبل الكود.</li><li>الطريقة الوحيدة نشوف التصميم ونقارنه بالمتطلبات قبل البرمجة.</li><li>أشهر منهجية OO اليوم <b>Unified Process</b>، وهي منهجية مرنة ليس خطوات ثابتة.</li></ul>

<h1>2. يعني إيش UML؟</h1>
<p><b>Unified Modeling Language</b>: لغة قياسية لـ <b>specifying و visualizing و constructing و documenting</b> مكونات الأنظمة.</p>
<ul><li>مفيدة لرسم نموذج الـ OOAD.</li><li><b>ليس لغة برمجة</b>، بس نقدر نولد منها كود.</li><li>صارت معيار من <b>OMG</b> (Object Management Group).</li></ul>
<div class="box warn"><b>ملاحظة على السلايد</b>السلايد يقول "UML was created by OMG". الأدق إن UML صممها Booch و Rumbaugh و Jacobson في شركة Rational، وبعدين OMG اعتمدتها كمعيار (الفصل 3 نفسه يذكر هذا). لو انسألتوا "منو يعتمدها كمعيار" الجواب OMG.</div>

<h2>أهداف UML</h2>
<ol><li>لغة نمذجة بصرية جاهزة ومعبرة نتبادل فيها النماذج.</li><li>آليات للتوسع والتخصيص (extensibility) للمفاهيم الأساسية.</li><li>مستقلة عن لغات البرمجة وطرق التطوير.</li><li>أساس رسمي لفهم اللغة.</li><li>تشجع نمو سوق أدوات الـ OO.</li><li>تدعم مفاهيم عليا: collaborations و frameworks و patterns و components.</li><li>تجمع أفضل الممارسات.</li></ol>
<p>السلايد مقسم الهدف الثاني على سطرين ومرقمه 2 و3، فالأهداف فعلياً سبعة ليس ثمانية.</p>

<h1>3. OOAD و UML</h1>
<p>هدف الـ OOAD: أول شي نحدد الـ <b>objects</b>، بعدين <b>العلاقات</b> بينها، وأخيراً نطلع <b>التصميم</b>.</p>
<p>ثلاث مراحل: <b>OO analysis ← OO design ← OO implementation</b>. التصميم يتحول لرسومات UML حسب المتطلبات.</p>

<h1>4. Building Blocks</h1>
<p>النموذج المفاهيمي لـ UML فيه ثلاث عناصر: الـ building blocks، قواعد ربطها، والآليات المشتركة. الـ building blocks ثلاثة:</p>

<h2>أ. Things</h2>
<table class="stack"><tr><th>النوع</th><th>العناصر</th></tr>
<tr><td><b>Structural</b> (الجزء الثابت)</td><td><b>Class</b> (objects بنفس الخصائص والسلوك)، <b>Interface</b> (مجموعة operations تحدد مسؤولية class)، <b>Collaboration</b> (تفاعل بين عناصر)، <b>Use case</b> (أفعال يسويها النظام لهدف)، <b>Component</b> (جزء فعلي من النظام)، <b>Node</b> (عنصر فعلي وقت التشغيل)</td></tr>
<tr><td><b>Behavioural</b> (الجزء المتحرك)</td><td><b>Interaction</b> (رسائل تتبادل بين العناصر لمهمة)، <b>State machine</b> (تسلسل الحالات اللي يمر فيها الـ object مع الأحداث)</td></tr>
<tr><td><b>Grouping</b></td><td><b>Package</b> (الوحيد)</td></tr>
<tr><td><b>Annotational</b></td><td><b>Note</b> (الوحيد، للتعليقات والقيود)</td></tr></table>

<h2>ب. Relationships</h2>
<table class="stack"><tr><th>العلاقة</th><th>المعنى</th></tr>
<tr><td><b>Association</b></td><td>مجموعة links تربط العناصر، وتوضح كم object يشارك</td></tr>
<tr><td><b>Dependency</b></td><td>تغيير في عنصر يأثر على الثاني</td></tr>
<tr><td><b>Generalization</b></td><td>عنصر متخصص مع عنصر عام (inheritance)</td></tr>
<tr><td><b>Realization</b></td><td>عنصر يوصف مسؤولية بدون تنفيذ، والثاني ينفذها (في الـ interfaces)</td></tr></table>
<div class="box warn"><b>تعارض في السلايدات</b>سلايد الـ building blocks يقول العلاقات ثلاث (Dependency، Association، Generalization)، وبعدها سلايد الـ relationships يشرح أربع ويضيف <b>Realization</b>. احفظوا الأربع.</div>

<h2>ج. Diagrams</h2>
<p>Class، Object، Use case، Sequence، Collaboration، Activity، State.</p>

<h1>5. أقل رسومات نحتاجها</h1>
<ol><li><b>Class diagram</b>: الـ objects والروابط بينها. للتحليل والتصميم.</li><li><b>Use case diagram</b>: إيش يسوي النظام ومنو يتعامل معه. يوضح هدف النظام.</li><li><b>Sequence diagram</b>: الأحداث في النظام وكيف يتصرف.</li><li><b>Data model</b>: البيانات، ومفيد أكثر في مرحلة التنفيذ.</li></ol>

<h1>6. فوائد UML</h1>
<ul><li>نظام مصمم وموثق باحتراف قبل التنفيذ.</li><li>تكلفة تطوير أقل: نكتشف الكود اللي يتكرر استخدامه.</li><li>نكتشف الثغرات المنطقية في التصميم.</li><li>سلوك النظام متوقع.</li><li>القرارات الصح تنأخذ قبل الكود السيئ، فالتكلفة الكلية أقل.</li><li>صيانة أسهل وأرخص، وأنظمة أكفأ.</li></ul>
<div class="box ex"><b>سؤال النقاش: ليش ما نبدأ الكود مباشرة؟</b>لأن الأخطاء في التصميم أرخص بكثير من الأخطاء بعد البرمجة، والـ UML يخلي الفريق والعميل يتفقون على شي واضح قبل ما نصرف وقت على كود ممكن ينعاد.</div>
`,
defs:[
['Modeling','تصميم التطبيق قبل كتابة الكود','Ch2'],
['Unified Process','أشهر منهجية OO، مرنة ليس خطوات ثابتة','Ch2'],
['UML','لغة قياسية لتحديد وتصوير وبناء وتوثيق مكونات النظام','Ch2'],
['OMG','Object Management Group، الجهة اللي تعتمد UML كمعيار','Ch2'],
['Structural things','الجزء الثابت من النموذج مثل class و interface و component','Ch2'],
['Interface','مجموعة operations تحدد مسؤولية class','Ch2'],
['Component','جزء فعلي من النظام','Ch2'],
['Node','عنصر فعلي موجود وقت التشغيل','Ch2'],
['Behavioural things','الجزء المتحرك: interaction و state machine','Ch2'],
['Interaction','رسائل تتبادل بين العناصر لإنجاز مهمة','Ch2'],
['State machine','تسلسل الحالات اللي يمر فيها الـ object مع الأحداث','Ch2'],
['Package','العنصر الوحيد للتجميع (grouping)','Ch2'],
['Note','العنصر الوحيد للتعليقات (annotational)','Ch2'],
['Dependency','علاقة تغيير عنصر فيها يأثر على الثاني','Ch2'],
['Generalization','علاقة بين عنصر متخصص وعنصر عام (inheritance)','Ch2'],
['Realization','عنصر يوصف مسؤولية والثاني ينفذها، في الـ interfaces','Ch2']],
quiz:[
['UML is:',['A programming language','A standard modeling language','A database','An operating system'],1,'ليس لغة برمجة.'],
['UML is a standard of:',['IEEE','ISO only','OMG','W3C'],2,'Object Management Group.'],
['The only grouping thing in UML is:',['Note','Package','Node','Component'],1,'والـ note هو الوحيد للتعليقات.'],
['Which is a behavioural thing?',['Class','State machine','Component','Node'],1,'الـ interaction والـ state machine.'],
['A physical element that exists at run time is a:',['Use case','Node','Package','Note'],1,'مثل سيرفر.'],
['The relationship found with interfaces, where one element implements what the other specifies:',['Generalization','Dependency','Realization','Association'],2,'الـ interface يوصف والـ class ينفذ.'],
['Change in one element affects the other. This is:',['Dependency','Realization','Generalization','Aggregation'],0,'تعريف الـ dependency.'],
['The correct order of OOAD stages is:',['Design, analysis, implementation','Analysis, design, implementation','Implementation, analysis, design','Analysis, implementation, design'],1,'تحليل ثم تصميم ثم تنفيذ.'],
['Which diagram shows who interacts with the system and what it does?',['Class diagram','Use case diagram','Sequence diagram','Data model'],1,'يوضح هدف النظام.'],
['Which is NOT a goal of UML?',['Be independent of programming languages','Encourage the OO tools market','Replace programming languages','Integrate best practices'],2,'UML ما تستبدل لغات البرمجة.']],
recall:[
['عرفوا UML بالأفعال الأربعة.','لغة قياسية لـ specifying و visualizing و constructing و documenting مكونات النظام.'],
['إيش الأنواع الأربعة للـ things؟','Structural و Behavioural و Grouping (package) و Annotational (note).'],
['عددوا العلاقات الأربع في UML.','Association و Dependency و Generalization و Realization.'],
['إيش أقل أربع رسومات نحتاجها؟','Class diagram و Use case diagram و Sequence diagram و Data model.'],
['اذكروا أربع فوائد لـ UML.','تصميم موثق قبل التنفيذ، تكلفة أقل، نكتشف الثغرات المنطقية، وصيانة أسهل.'],
['إيش التعارض في السلايدات عن العلاقات؟','الـ building blocks تقول ثلاث علاقات، وسلايد العلاقات يشرح أربع ويضيف Realization.']],
sum:`<h3>Chapter 2 in English</h3><ul>
<li>Modeling = designing before coding; the Unified Process is the main OO methodology.</li>
<li>UML: standard language for specifying, visualizing, constructing and documenting software; not a programming language; OMG standard.</li>
<li>OOAD: identify objects, then relationships, then produce the design (analysis, design, implementation).</li>
<li>Building blocks: Things (structural: class, interface, collaboration, use case, component, node; behavioural: interaction, state machine; grouping: package; annotational: note), Relationships (association, dependency, generalization, realization), Diagrams.</li>
<li>Minimum diagrams: class, use case, sequence, data model.</li></ul>`});
