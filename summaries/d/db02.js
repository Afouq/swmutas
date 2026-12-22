reg('db',{id:'c2',t:'Chapter 2: Data Modeling and ER Diagrams',en:'Chapter 2: Data Modeling & Entity Relationship Diagrams',
src:'المصدر: ملف "1-7 Database"، سلايد 27 لين 61. رسومات الـ ERD (مكونات التطوير في سلايد 32، خطوات بناء الـ ERD في 37، الرموز في 58 و59، والأمثلة في 47 و50 و57 و60 و61) صور، فكتبنا الرموز المعروفة من الكتاب.',
body:`
<div class="box key"><b>خريطة الفصل</b>Data Modeling ← أنواع النماذج ← Conceptual model ← ER Model وأهدافه ← Entity و Instance ← أنواع الـ Attributes ← Key ← Relationship وأنواعه ← Degree ← Cardinality (min و max) ← Attribute على علاقة ← Weak Entity.<br><b>أهم شي للامتحان:</b> ترسمون ERD من سيناريو وتحددون الـ cardinality صح.</div>

<h1>1. Data Modeling <span class="sl">سلايد 28 و29</span></h1>
<p>أول مرحلة في تصميم قاعدة البيانات، وهي صورة عامة (high-level). نلتقط مفاهيم وقواعد الشغل ونرسمها في diagram يصير "مخطط البناء" (blueprint).</p>
<p>هدفها يوصف ثلاث أشياء:</p>
<ol><li><b>إيش البيانات</b> (entities: Students، Lecturers، Courses).</li><li><b>العلاقات بينها</b> (Lecturers يدرسون Courses).</li><li><b>القيود</b> (رقم الطالب ما يكون null).</li></ol>
<p>أنواع النماذج <span class="sl">سلايد 30</span>: Flat file، Hierarchical، Network، Object-oriented، Relational.</p>

<h2>Conceptual Model <span class="sl">سلايد 33</span></h2>
<ul><li>يغطي احتياجات الشغل الوظيفية والمعلوماتية، الحالية وممكن المستقبلية.</li><li>يركز على <b>إيش المثالي</b>، ليس على طريقة التنفيذ.</li><li>فيه كل الـ entities والعلاقات والـ attributes.</li><li>اسمه <b>ERM</b> ونرسمه بـ <b>ERD</b>.</li></ul>

<h1>2. ER Model <span class="sl">سلايد 34 لين 38</span></h1>
<p>قدمه <b>Peter Chen سنة 1976</b>. تمثيل منطقي مفصل لبيانات المنظمة: قائمة بكل الـ entities والـ attributes والعلاقات المهمة.</p>
<h2>أهداف ER Modeling</h2>
<ul><li>كل معلومة تظهر <b>مرة وحدة</b>.</li><li>نلتقط كل المعلومات المطلوبة.</li><li>ما نخزن معلومة نقدر نحسبها من غيرها (derivable).</li><li>كل معلومة في مكان منطقي متوقع.</li></ul>
<p>مبني على مفهومين: <b>Entities</b> (جداول فيها بيانات) و <b>Relationships</b> (الارتباط بينها).</p>
<p><b>فوائد الـ ERD</b>: المصمم يفهم البيانات أحسن، أداة توثيق، ويوصل التركيب المنطقي للمستخدمين.</p>

<h1>3. Entity و Instance <span class="sl">سلايد 39 و40</span></h1>
<p><b>Entity</b>: شخص، مكان، شي، حدث، أو مفهوم نبي نحفظ بياناته. نرسمه <b>مستطيل</b> واسمه داخله.</p>
<table class="stack"><tr><th>النوع</th><th>أمثلة</th></tr>
<tr><td>Person</td><td>EMPLOYEE، STUDENT، PATIENT</td></tr><tr><td>Place</td><td>STORE، HOSPITAL</td></tr><tr><td>Object</td><td>MACHINE، BOOK، CAR</td></tr><tr><td>Event</td><td>SALE، REGISTRATION</td></tr><tr><td>Concept</td><td>ACCOUNT، COURSE</td></tr></table>
<p><b>Entity instance</b>: نسخة وحدة من الـ entity (مثلاً الطالب أحمد هو instance من STUDENT).</p>

<h1>4. Attributes وأنواعها <span class="sl">سلايد 41 لين 47</span></h1>
<p>تصف الـ entity، ونرسمها <b>بيضاوي (oval)</b>.</p>
<h2>قواعد التسمية <span class="sl">سلايد 42</span></h2>
<ul><li>اسم الـ entity كله <b>CAPITAL</b>، وأول حرف من الـ attribute كابيتال.</li><li>ممنوع الرموز (مسافة، +، -، &lt;، ?) إلا الـ underscore (_).</li><li>الاسم ما يتكرر إلا في حالة الـ foreign key.</li></ul>
<table class="stack"><tr><th>النوع</th><th>الشرح</th><th>مثال</th><th>الرسم</th></tr>
<tr><td><b>Simple / Atomic</b></td><td>ما ينقسم</td><td>Age = 23</td><td>oval عادي</td></tr>
<tr><td><b>Composite</b></td><td>ينقسم لأجزاء لها معنى</td><td>Name ← First, Last</td><td>oval متفرع منه ovals</td></tr>
<tr><td><b>Multivalued</b></td><td>أكثر من قيمة لنفس الـ entity</td><td>Degrees: BTech, MTech, PhD</td><td>oval بخطين (double)</td></tr>
<tr><td><b>Derived</b></td><td>نحسبه من attribute ثاني</td><td>Age من Birthdate</td><td>oval بخط متقطع</td></tr></table>
<p>في مثال الـ derived، الـ <b>Birthdate</b> اسمه <b>stored attribute</b> لأنه ينحفظ فعلاً في القاعدة <span class="sl">سلايد 46</span>.</p>

<h2>Key Identifier <span class="sl">سلايد 48</span></h2>
<p>attribute أو مجموعة attributes قيمتها تميز كل instance. مثال: EMPLOYEE = {EmpID, Name, Address, Age, Salary}، أي مجموعة فيها EmpID تصلح key. في الرسم نحط <u>خط تحت</u> الـ key.</p>

<h1>5. Relationships <span class="sl">سلايد 49 لين 53</span></h1>
<p><b>Relationship</b>: ارتباط مهم باتجاهين بين entity-ين، أو بين entity ونفسه. مثال: Employee (Ali) <i>joins</i> Project (Sohar Airport). نرسمه <b>معين (diamond)</b>.</p>
<ul><li><b>Relationship instance</b>: ربط بين instances، فيه instance وحدة من كل entity.</li><li><b>Relationship type</b>: مجموعة الارتباطات بين الـ entity types.</li></ul>
<h2>أنواع العلاقات <span class="sl">سلايد 51</span></h2>
<ul><li><b>One-to-One (1:1)</b>: كل A مرتبط بـ B وحدة بس، والعكس.</li><li><b>One-to-Many (1:M)</b>: A وحدة مرتبطة بأكثر من B.</li><li><b>Many-to-Many (M:N)</b>: A مرتبطة بأكثر من B، والعكس.</li></ul>
<p>الـ <b>maximum cardinality</b> على الطرفين هي اللي تحدد نوع العلاقة.</p>
<h2>Degree <span class="sl">سلايد 52 و53</span></h2>
<p>عدد الـ entity types المشاركة في العلاقة:</p>
<ul><li><b>Unary (recursive)</b>: entity وحدة مع نفسها (موظف يشرف على موظف).</li><li><b>Binary</b>: entity-ين، وهي الأشهر.</li></ul>
<div class="box warn"><b>ملاحظة على السلايد</b>سلايد 52 يقول في نوعين بس من الـ degree. في الكتب في نوع ثالث اسمه <b>Ternary</b> (ثلاث entities). للامتحان اعتمدوا اللي في السلايد، بس لا تتفاجأون لو انذكر.</div>

<h1>6. Cardinality Constraints <span class="sl">سلايد 54 لين 57</span></h1>
<p>كم instance من B ممكن (أو لازم) ترتبط بكل instance من A.</p>
<ul><li><b>Minimum cardinality</b>: صفر أو واحد. <b>صفر = optional</b>، <b>واحد = mandatory</b>.</li><li><b>Maximum cardinality</b>: واحد أو many.</li></ul>
<div class="box ex"><b>مثال محلول (سلايد 54 لين 56)</b>محل يأجر CDs أفلام. الفيلم الواحد ممكن ما له ولا CD في المخزن، وممكن له كذا CD.<br>MOVIE ← CD: <b>min = 0</b> (optional)، <b>max = many</b>.</div>
<div class="box ex"><b>مثال محلول (سلايد 57)</b>الموظف يشتغل على many مشاريع كحد أعلى، وصفر كحد أدنى (لو في إجازة). المشروع يحتاج many موظفين، وأقل شي موظف واحد.<br>EMPLOYEE ← PROJECT: min 0، max M.<br>PROJECT ← EMPLOYEE: min 1، max M.<br>فالعلاقة <b>M:N</b>.</div>

<h2>رموز الـ ERD (Crow's foot) <span class="sl">سلايد 58 و59</span></h2>
<table class="stack"><tr><th>الرمز</th><th>المعنى</th></tr>
<tr><td>خط عمودي |</td><td>واحد</td></tr><tr><td>دائرة O</td><td>صفر (optional)</td></tr><tr><td>رجل الغراب &lt;</td><td>many</td></tr>
<tr><td>|| </td><td>واحد بالضبط (mandatory one)</td></tr><tr><td>O&lt;</td><td>صفر أو أكثر</td></tr><tr><td>|&lt;</td><td>واحد أو أكثر</td></tr></table>
<p>الرموز نفسها صور في السلايدات، فهذا الجدول من الطريقة المعروفة. راجعوا شكلها في سلايد المدرس.</p>

<h1>7. Attribute على علاقة <span class="sl">سلايد 60</span></h1>
<p>العلاقة M:N ممكن يكون لها attributes. مثال: works-on بين EMPLOYEE و PROJECT لها <b>Task_Assigned</b> و <b>Start_Date</b>، لأنها ما تخص الموظف لحاله ولا المشروع لحاله.</p>

<h1>8. Weak Entity <span class="sl">سلايد 61</span></h1>
<p>entity وجودها يعتمد على entity ثانية (strong). ما عندها key خاص فيها، والـ key ينأخذ جزئياً أو كلياً من الـ strong entity. نرسمها <b>مستطيل بخطين</b>، وعلاقتها <b>معين بخطين</b>. مثال: DEPENDENT (أفراد عائلة الموظف) تعتمد على EMPLOYEE.</p>
`,
defs:[
['Data Modeling','أول مرحلة في التصميم: نرسم مفاهيم وقواعد الشغل في diagram','سلايد 28'],
['Conceptual Model','نموذج يغطي احتياجات الشغل بدون ما يهتم بطريقة التنفيذ','سلايد 33'],
['ER Model','تمثيل منطقي للبيانات بالـ entities والـ attributes والعلاقات، قدمه Peter Chen 1976','سلايد 34'],
['ERD','رسمة تبين الـ entities والعلاقات بينها','سلايد 38'],
['Entity','شخص أو مكان أو شي أو حدث أو مفهوم نحفظ بياناته، يرسم مستطيل','سلايد 39'],
['Entity Instance','نسخة وحدة من الـ entity','سلايد 40'],
['Attribute','خاصية تصف الـ entity، ترسم oval','سلايد 41'],
['Simple attribute','attribute ما ينقسم (atomic)','سلايد 43'],
['Composite attribute','attribute ينقسم لأجزاء لها معنى','سلايد 44'],
['Multivalued attribute','attribute له أكثر من قيمة لنفس الـ entity','سلايد 45'],
['Derived attribute','attribute نحسبه من attribute ثاني','سلايد 46'],
['Stored attribute','attribute ينحفظ فعلاً في القاعدة ونحسب منه غيره','سلايد 46'],
['Key Identifier','attribute أو مجموعة تميز كل instance','سلايد 48'],
['Relationship','ارتباط مهم باتجاهين بين entities، يرسم معين','سلايد 49'],
['Relationship instance','ربط فيه instance وحدة من كل entity مشاركة','سلايد 49'],
['Degree of relationship','عدد الـ entity types المشاركة في العلاقة','سلايد 52'],
['Unary (recursive)','علاقة entity مع نفسها','سلايد 52'],
['Binary relationship','علاقة بين entity-ين، الأشهر','سلايد 53'],
['Cardinality constraint','كم instance من B ترتبط بكل instance من A','سلايد 54'],
['Minimum cardinality','أقل عدد، صفر يعني optional وواحد يعني mandatory','سلايد 55'],
['Maximum cardinality','أكثر عدد، واحد أو many','سلايد 56'],
['Weak entity','entity وجودها يعتمد على entity ثانية وما لها key خاص','سلايد 61']],
quiz:[
['Who introduced the ER model?',['C. F. Codd, 1970','Peter Chen, 1976','Carl Strozzi, 1998','Bill Inmon, 1990'],1,'Peter Chen سنة 1976. Codd هو صاحب الـ relational model.'],
['An entity is drawn as a:',['Oval','Diamond','Rectangle','Dashed oval'],2,'المستطيل للـ entity، الـ oval للـ attribute، والمعين للعلاقة.'],
['"Age" calculated from "Birthdate" is a:',['Composite attribute','Derived attribute','Multivalued attribute','Key attribute'],1,'نحسبه من attribute ثاني، والـ Birthdate هو الـ stored.'],
['An employee with degrees BTech, MTech and PhD: "Degrees" is a:',['Simple attribute','Derived attribute','Multivalued attribute','Composite attribute'],2,'أكثر من قيمة لنفس الموظف.'],
['A minimum cardinality of zero means participation is:',['Mandatory','Optional','Many','Recursive'],1,'صفر = optional، واحد = mandatory.'],
['What determines the type of relationship (1:1, 1:M, M:N)?',['Minimum cardinality','Maximum cardinality on both sides','Number of attributes','The degree'],1,'الـ max على الطرفين يحدد النوع.'],
['A relationship between an entity and itself is called:',['Binary','Unary (recursive)','Weak','Composite'],1,'مثل موظف يشرف على موظف.'],
['Which entity name follows the naming convention?',['Student Info','STUDENT_INFO','student-info','Student+Info'],1,'اسم الـ entity كابيتال، ومسموح الـ underscore بس.'],
['An entity that depends on another entity and has no key of its own is:',['Strong entity','Weak entity','Supertype','Instance'],1,'الـ weak entity تاخذ الـ key من الـ strong entity.'],
['"Start_Date" on the works-on relationship between EMPLOYEE and PROJECT is:',['An attribute on a relationship','A derived attribute','A weak entity','A key identifier'],0,'ما يخص الموظف لحاله ولا المشروع لحاله.'],
['Which is NOT a goal of ER modeling?',['Information appears only once','Capture all required information','Model information derivable from other information','Locate information in a predictable place'],2,'الهدف إننا ما نخزن معلومة نقدر نحسبها.']],
recall:[
['إيش الثلاث أشياء اللي يوصفها الـ data modeling؟','إيش البيانات (entities)، العلاقات بينها، والقيود على البيانات.'],
['عددوا أنواع الـ attributes الأربعة مع مثال لكل واحد.','Simple مثل Age، Composite مثل Name (First و Last)، Multivalued مثل Degrees، Derived مثل Age من Birthdate.'],
['إيش الفرق بين minimum و maximum cardinality؟','الـ minimum أقل عدد (صفر optional أو واحد mandatory)، والـ maximum أكثر عدد (واحد أو many) وهو اللي يحدد نوع العلاقة.'],
['حددوا الـ cardinality في مثال الموظف والمشروع.','الموظف: min 0 (لو في إجازة) و max many. المشروع: min 1 و max many. فالعلاقة M:N.'],
['إيش الـ weak entity وكيف نرسمها؟','entity تعتمد على entity ثانية وما لها key خاص. نرسمها مستطيل بخطين وعلاقتها معين بخطين.'],
['إيش قواعد تسمية الـ entity والـ attribute؟','الـ entity كله كابيتال، أول حرف من الـ attribute كابيتال، ممنوع الرموز إلا الـ underscore، وما يتكرر الاسم إلا للـ foreign key.'],
['عددوا أهداف الـ ER modeling.','كل معلومة مرة وحدة، نلتقط كل المطلوب، ما نخزن شي نقدر نحسبه، وكل معلومة في مكان منطقي.']],
sum:`<h3>Chapter 2 in English</h3><ul>
<li>Data modeling describes data, relationships and constraints. ER model by Peter Chen (1976), drawn as an ERD.</li>
<li>Entity = rectangle; attribute = oval; relationship = diamond; key = underlined.</li>
<li>Attributes: simple, composite, multivalued (double oval), derived (dashed oval); stored attribute is saved.</li>
<li>Relationship types: 1:1, 1:M, M:N, set by the maximum cardinality. Degree: unary (recursive), binary.</li>
<li>Minimum cardinality 0 = optional, 1 = mandatory. Maximum = one or many.</li>
<li>M:N relationships can carry attributes. Weak entity depends on a strong (owner) entity and has only a partial key.</li></ul>`});
