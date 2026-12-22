reg('oo',{id:'c3',t:'Chapter 3: Object Oriented Analysis',en:'Chapter 3: Object Oriented Analysis',
src:'المصدر: ملف Chapter 3. رسومات النماذج (التأمين الصحي، الـ prototypes، رموز Booch و Coad و Rumbaugh، تاريخ UML) صور، وبعضها ما انقرى، فشرحنا الفكرة بدونها.',
body:`
<div class="box key"><b>خريطة الفصل</b>Domain analysis ← domain model وإرشاداته العشرة ← domain analysis document ← مثال موقع الورد ← prototypes ← OO methodology ← المنهجيات الست ← Booch و Coad & Yourdon و Rumbaugh بالتفصيل ← التاريخ.</div>
<div class="box warn"><b>ملاحظات على السلايدات</b><ul>
<li>"Matin and Odell" غلط كتابة، الصح <b>Martin</b> and Odell (James Martin).</li>
<li>Booch: سلايد يقول إنها للـ design بس، والسلايد اللي بعده يقول تغطي analysis و design. اعتمدوا إنها تغطي الثنتين، والتركيز الأكبر على التصميم.</li>
<li>في Coad & Yourdon مكتوب جنب Subjects "data flow diagrams for objects"، وهذا غريب. الـ subjects تقسيم النموذج لمجموعات كبيرة (packages). احفظوا كلام السلايد لو انسأل حرفياً.</li></ul></div>

<h2>Domain Analysis</h2>
<p>تحليل أنظمة البرمجيات اللي في نفس المجال عشان نلقى الأجزاء <b>المشتركة والمتغيرة</b>، ونطلع domain models (بـ UML أو ERD) يبني عليها المهندس المعمارية والتطبيقات. هي الطريقة اللي يتعلم فيها المهندس المجال عشان يفهم المشكلة.</p>
<ul><li><b>Domain:</b> المجال العام (business أو تقنية) اللي العميل بيستخدم فيه البرنامج.</li><li><b>Domain expert:</b> شخص عنده معرفة عميقة بالمجال.</li><li><b>الفوائد:</b> تطوير أسرع، نظام أفضل، وتوقع التوسعات.</li></ul>

<h2>Domain Model</h2>
<ul><li>Artifact حي وتعاوني، يتحدث طول المشروع عشان يعكس فهمنا الحالي.</li><li>"يمسك أهم أنواع الـ objects في سياق الـ business"، ويمثل الأشياء والأحداث في بيئة العمل (Jacobson).</li>
<li>يستخدم <b>مصطلحات المجال</b>، فنقدر نتواصل فيه مع ناس ليس تقنيين.</li><li>في UML نمثله بـ <b>class diagram</b>.</li></ul>
<h3>Top 10 Domain Modeling Guidelines</h3>
<ol><li>لا تحطون شاشات أو classes خاصة بالـ GUI.</li><li>الـ class diagram النهائي ما بيطابق الـ domain model بالضبط، بس فيه تشابه.</li><li>سووا الـ domain model قبل الـ use cases عشان تتجنبون غموض الأسماء.</li><li>استخدموه كـ <b>glossary</b> للمشروع.</li><li>لا تخلطون بين object (نسخة وحدة) و database table (مجموعة).</li><li>لا تحسبونه data model.</li><li>رتبوا الـ classes حول الـ abstractions الأساسية في المشكلة.</li><li>أول جهد فيه: <b>ساعتين</b> تقريباً بس.</li><li>استخدموا generalization (<b>is-a</b>) و aggregation (<b>has-a</b>).</li><li>ركزوا على objects من العالم الحقيقي.</li></ol>

<h2>Domain Analysis Document</h2>
<p>A. Introduction، B. Glossary، C. General knowledge about the domain، D. Customers and users، E. The environment، F. Tasks and procedures currently performed، G. Competing software، H. Similarities to other domains.</p>
<div class="box ex"><b>طريقة الحفظ</b>تعريف ← مصطلحات ← معرفة ← ناس ← بيئة ← شغلهم الحالي ← المنافسين ← مجالات تشبهنا.</div>

<h2>مثال: موقع لبيع وتوصيل الورد</h2>
<p><b>المشكلة:</b> الناس يبون طريقة سهلة يشترون فيها ورد ويوصلونه، ويشوفون اللي يشترونه، لأن الروحة للمحل تاخذ وقت.</p>
<ol><li>طلعوا الاحتياجات الأساسية: يبيع ورد، يرتب التوصيل، سهل الاستخدام.</li><li>لكل احتياج، إيش الضروري؟</li></ol>
<table class="stack"><tr><th>الاحتياج</th><th>المتطلبات الضرورية</th></tr><tr><td>Sell flowers</td><td>ورد متوفر للشراء، وطريقة دفع أونلاين</td></tr><tr><td>Arrange delivery</td><td>مكان لإدخال عنوان التوصيل</td></tr><tr><td>Easy to use</td><td>أقل عدد خطوات</td></tr></table>
<ol start="3"><li>إيش المنتجات المشابهة؟ مواقع ورد ثانية، مواقع توصيل أكل، مواقع تسوق.</li><li>زوروها وشوفوا كل شاشة وكل ميزة، لين حقوق النشر في صفحة about.</li><li>أي وظائف منها يحتاجها موقعكم؟</li><li>هل بتنافسونها؟</li><li>بتضيفون ميزات ليس عندهم؟ لو ضرورية لنجاحكم، تصير متطلبات إضافية نهائية.</li></ol>

<h2>Prototypes</h2>
<p>نماذج (mockups) للتطبيق قبل ما ينبنى: تساعد المستخدم يتخيل النظام، وتعطي نظرة مبكرة فتقل التعديلات بعدين. ممكن تكون رسومات مسطحة (<b>wireframes</b>) أو تطبيقات شغالة بوظائف مصطنعة. أنواعها في السلايدات: paper، UML، scale model، digital.</p>

<h2>Object Oriented Methodology</h2>
<p>طريقة تطوير تشجع <b>إعادة استخدام</b> مكونات البرنامج، عشان إنتاجية أعلى، صيانة أرخص، وجودة أحسن.</p>
<p>شروط المقارنة بين المنهجيات: المجتمع يقبلها كمنهجية OO حقيقية، ومنشورة في كتاب فيه معلومات كافية.</p>
<p><b>المنهجيات الست:</b> Booch، Coad and Yourdon، Martin and Odell، Rumbaugh et al، Shlaer and Mellor، Wirfs-Brock et al.</p>

<h2>1. Booch (OODA: Object Oriented Design with Applications)</h2>
<ul><li>معروفة، للتصميم بالـ object paradigm، وتغطي الـ analysis والـ design.</li><li>توصف خصائص الأنظمة المعقدة المنظمة، والأنظمة اللي تنبني فيها لازم تحققها.</li>
<li>تنمذج المشكلة من منظورين: <b>logical</b> و <b>physical</b>، ولكل واحد <b>static</b> و <b>dynamic</b>.</li><li>تنتقد لأن رموزها <b>كثيرة</b>.</li></ul>
<table class="stack"><tr><th>النموذج</th><th>يوصف</th></tr>
<tr><td><b>Physical</b></td><td>الـ processes والـ modules اللي بيكون فيها النظام</td></tr>
<tr><td><b>Logical</b></td><td>الـ classes والـ objects، ويوصف مجال المشكلة</td></tr>
<tr><td><b>Static</b></td><td>كيف الـ classes والـ objects مرتبطة</td></tr>
<tr><td><b>Dynamic</b></td><td>كيف تشتغل مع بعض عشان تطلع النتيجة، والسيناريوهات</td></tr></table>
<p><b>رسوماتها الست:</b> Class، Object، State Transition، Module، Process، Interaction.</p>
<div class="box key"><b>رمز Booch المشهور</b>الـ class <b>سحابة بحدود متقطعة</b>، والـ object <b>سحابة بحدود متصلة</b>.</div>

<h2>2. Coad & Yourdon</h2>
<p>مرحلتين: analysis و design.</p>
<table class="stack"><tr><th>خطوات التحليل الخمس</th><th>الشرح</th></tr>
<tr><td><b>Subjects</b></td><td>في السلايد: data flow diagrams for objects</td></tr>
<tr><td><b>Objects</b></td><td>نحدد الـ classes والـ hierarchies</td></tr>
<tr><td><b>Structures</b></td><td><b>Classification</b> (الوراثة) و <b>Composition</b> (باقي العلاقات)</td></tr>
<tr><td><b>Attributes</b></td><td>صفات كل class</td></tr>
<tr><td><b>Services</b></td><td>السلوك أو الـ methods</td></tr></table>
<div class="box ex"><b>طريقة الحفظ</b>S-O-S-A-S: Subjects، Objects، Structures، Attributes، Services.</div>
<table class="stack"><tr><th>مكونات التصميم الأربعة</th><th>الشرح</th></tr>
<tr><td><b>Problem domain</b></td><td>الـ classes اللي في مجال المشكلة</td></tr>
<tr><td><b>Human interaction</b></td><td>classes الواجهة</td></tr>
<tr><td><b>Task management</b></td><td>classes الإدارة على مستوى النظام</td></tr>
<tr><td><b>Data management</b></td><td>classes الوصول لقاعدة البيانات</td></tr></table>

<h2>3. Rumbaugh (OMT)</h2>
<p>سهلة وودية وتشبه الطريقة التقليدية (SAD). هي <b>أبسط</b> منهجية حسب الملخص. ثلاث مخرجات:</p>
<table class="stack"><tr><th>النموذج</th><th>الشرح</th></tr>
<tr><td><b>Object model</b></td><td>يشبه الـ ERD، ومعه السلوك والـ class hierarchies</td></tr>
<tr><td><b>Dynamic model</b></td><td>state transition diagram: كيف الكيان يتغير من حالة لحالة</td></tr>
<tr><td><b>Functional model</b></td><td>المدخلات والمخرجات، بـ <b>DFD</b>، ويركز كيف القيم تتغير وتتحول</td></tr></table>

<h2>منهجيات ثانية وتاريخ</h2>
<ul><li>RUP. Shlaer & Mellor (1989-91). Coad & Yourdon (1991، prototype-oriented). Wirfs-Brock (1990، <b>CRC</b>). Booch (1994-95). Odell & Martin (1994-96، IS applications). Jacobson (Ericsson، OO Software Engineering).</li>
<li>Rational اشترت Objectory و Jacobson سنة 1995، ومن OMG و Rational طلعت UML.</li></ul>
<div class="box key"><b>خلاصة السلايدات</b>مشكلة كثرة المنهجيات إن كل وحدة تستخدم رموز مختلفة لنفس الشي، وهذا سبب توحيدها في UML.</div>
`,
defs:[
['Domain analysis','تحليل الأنظمة في نفس المجال عشان نلقى المشترك والمتغير.','Domain Analysis'],
['Domain','المجال العام اللي العميل بيستخدم فيه البرنامج.','Domain Analysis'],
['Domain expert','شخص عنده معرفة عميقة بالمجال.','Domain Analysis'],
['Domain model','Artifact حي يمثل أهم الـ objects في الـ business، بـ class diagram.','Domain Model'],
['Prototype','Mockup للتطبيق قبل بنائه. wireframe أو تطبيق شغال.','Prototypes'],
['Wireframe','Prototype مسطح (رسمة).','Prototypes'],
['OO methodology','طريقة تطوير تشجع إعادة الاستخدام، لإنتاجية وجودة أعلى وصيانة أقل.','OO Methodology'],
['Booch (OODA)','منظورين logical و physical، ولكل واحد static و dynamic. رموز كثيرة وسحب.','Booch'],
['Coad & Yourdon','تحليل بخمس خطوات (subjects، objects، structures، attributes، services) وتصميم بأربع مكونات.','Coad & Yourdon'],
['Classification structure','تتعامل مع الوراثة بين الـ classes.','Coad & Yourdon'],
['Composition structure','تتعامل مع باقي العلاقات بين الـ classes.','Coad & Yourdon'],
['Rumbaugh (OMT)','Object، dynamic، functional models. الأبسط.','Rumbaugh'],
['Functional model','المدخلات والمخرجات بـ DFD.','Rumbaugh']],
quiz:[
['Domain analysis looks for:',['Only bugs','Common and variable parts of related systems','Database tables only','Screen layouts'],1,'المشترك والمتغير.'],
['In UML, a domain model is represented by a:',['Sequence diagram','Class diagram','Activity diagram','Use case diagram'],1,'مع مصطلحات المجال.'],
['Which is a domain modeling guideline?',['Put GUI classes in the domain model','Do the domain model after use cases','Use the domain model as a project glossary','Treat it as a data model'],2,'الباقي عكس الإرشادات.'],
['Initial domain modeling should be limited to about:',['A couple of hours','Two weeks','One semester','No limit'],0,'الإرشاد الثامن.'],
['Which is NOT a benefit of domain analysis?',['Faster development','Better system','Anticipation of extensions','No need for testing'],3,'الفوائد الثلاث الأولى.'],
['Booch models a domain from which two perspectives?',['Static and dynamic only','Logical and physical','Input and output','Analysis and testing'],1,'ولكل واحد static و dynamic.'],
['In Booch notation, a class is drawn as:',['A rectangle','A cloud with a dashed border','A cloud with a solid border','An oval'],1,'والـ object سحابة متصلة.'],
['Booch is often criticized for:',['Having no diagrams','Its large set of symbols','Ignoring classes','Being too simple'],1,'رموز كثيرة.'],
['Which is NOT one of Coad & Yourdon\'s five analysis steps?',['Subjects','Structures','Services','Modules'],3,'Modules من Booch.'],
['Human interaction, task management and data management belong to:',['Rumbaugh analysis','Coad & Yourdon design','Booch logical model','Domain analysis document'],1,'مع problem domain.'],
['Rumbaugh\'s functional model uses:',['State diagrams','Data flow diagrams','Cloud notation','CRC cards'],1,'المدخلات والمخرجات.'],
['The simplest methodology according to the slides is:',['Booch','Coad & Yourdon','Rumbaugh','Shlaer & Mellor'],2,'تشبه الطريقة التقليدية.'],
['Wirfs-Brock is linked to:',['CRC methodology','Cloud notation','OMT','Ada'],0,'1990.']],
recall:[
['عرفوا الـ domain analysis واذكروا فوائدها الثلاث.','تحليل الأنظمة بنفس المجال عشان المشترك والمتغير. الفوائد: تطوير أسرع، نظام أفضل، توقع التوسعات.'],
['اذكروا خمس من إرشادات الـ domain model.','بدون GUI classes، قبل الـ use cases، glossary، لا تخلطون object مع table، ساعتين بس، is-a و has-a، objects حقيقية.'],
['عددوا أقسام الـ domain analysis document.','Introduction، Glossary، General knowledge، Customers and users، Environment، Tasks and procedures، Competing software، Similarities to other domains.'],
['طبقوا خطوات الـ domain analysis على موقع الورد.','الاحتياجات (بيع، توصيل، سهولة) ← الضروري لكل واحد ← المنافسين ← زيارة الشاشات ← الوظائف المطلوبة ← المنافسة ← الميزات الإضافية.'],
['عددوا المنهجيات الست.','Booch، Coad & Yourdon، Martin & Odell، Rumbaugh، Shlaer & Mellor، Wirfs-Brock.'],
['اشرحوا نماذج Booch الأربعة ورسوماته الست.','Physical، Logical، Static، Dynamic. الرسومات: Class، Object، State Transition، Module، Process، Interaction.'],
['اذكروا خطوات التحليل الخمس ومكونات التصميم الأربعة في Coad & Yourdon.','Subjects، Objects، Structures، Attributes، Services. Problem domain، Human interaction، Task management، Data management.'],
['إيش نماذج Rumbaugh الثلاثة؟','Object (مثل ERD مع سلوك)، Dynamic (state transitions)، Functional (DFD للمدخلات والمخرجات).']],
sum:`<h3>Chapter 3 in English</h3><ul>
<li>Domain analysis finds common and variable parts of related systems; benefits: faster development, better system, anticipation of extensions. Domain expert = deep domain knowledge.</li>
<li>Domain model: living artifact, domain vocabulary, shown as a UML class diagram. Guidelines: no GUI classes, before use cases, use as glossary, object ≠ table, not a data model, couple of hours, is-a/has-a, real-world objects.</li>
<li>Domain analysis document A–H: introduction, glossary, general knowledge, customers and users, environment, current tasks, competing software, similar domains.</li>
<li>Prototypes: mockups (wireframes or working apps) that reduce later changes.</li>
<li>Six methodologies: Booch, Coad & Yourdon, Martin & Odell, Rumbaugh, Shlaer & Mellor, Wirfs-Brock.</li>
<li>Booch: logical/physical × static/dynamic; six diagrams; cloud notation (dashed = class, solid = object); many symbols.</li>
<li>Coad & Yourdon: analysis = subjects, objects, structures (classification, composition), attributes, services; design = problem domain, human interaction, task management, data management.</li>
<li>Rumbaugh: object, dynamic, functional (DFD) models; the simplest.</li></ul>`});
