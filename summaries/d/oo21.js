reg('oo',{id:'c21',t:'Chapter 2.1: Class and Object Diagrams',en:'Chapter 2.1: UML Class Diagram',
src:'المصدر: ملف Chapter 2.1 (Class Diagram). أمثلة الـ generalization والرسومات صور، فحلينا تمرين "Your Turn" والمكتبة من عندنا.',
body:`
<div class="box key"><b>خريطة الفصل</b>Structural مقابل Functional models ← Object diagram ← تركيب الـ class ← العلاقات الأربع ← كيف نطلع الـ objects ← الـ attributes والـ visibility ← أنواع الـ operations ← Aggregation مقابل Composition ← خطوات رسم الـ class diagram ← تمارين محلولة.</div>

<h1>1. Structural و Functional</h1>
<ul><li><b>Functional models</b>: سلوك النظام (use case، activity).</li><li><b>Structural models</b>: الـ objects وعلاقاتها (ناس، أماكن، أشياء). نبدأ بنموذج مفاهيمي ونطوره لتصميم بالـ <b>class diagrams</b> و <b>object diagrams</b>.</li></ul>

<h1>2. Object Diagram</h1>
<p>class diagram بس بـ <b>instances</b> فعلية. بدل class اسمه Doctor نرسم طبيب حقيقي "Dr. Smith" ونحط قيم في الـ attributes. فايدته: نكتشف attributes أو علاقات أو operations ناقصة أو في مكان غلط.</p>
<pre><code>drSmith : Doctor
----------------
name = "Smith"
specialty = "Heart"</code></pre>
<p>اسم الـ object يتكتب <u>تحته خط</u> بالشكل <code>objectName : ClassName</code>.</p>

<h1>3. تركيب الـ Class</h1>
<table class="stack"><tr><th>الجزء</th><th>المعنى</th></tr>
<tr><td><b>Class name</b></td><td>قالب لـ instances (ناس، أماكن، أشياء)</td></tr>
<tr><td><b>Attributes</b></td><td>خصائص توصف حالة الـ object</td></tr>
<tr><td><b>Operations</b></td><td>الأفعال اللي يقدر يسويها الـ class</td></tr></table>

<h2>Attributes و Visibility</h2>
<ul><li>الـ attribute ممكن يكون <b>derived</b>، ونكتب قبله <b>/</b> (مثل <code>/age</code> من تاريخ الميلاد).</li></ul>
<table class="stack"><tr><th>الرمز</th><th>النوع</th><th>منو يشوفه</th></tr>
<tr><td><b>+</b></td><td>Public</td><td>كل الـ classes</td></tr>
<tr><td><b>-</b></td><td>Private</td><td>نفس الـ class بس</td></tr>
<tr><td><b>#</b></td><td>Protected</td><td>نفس الـ class والـ subclasses</td></tr></table>
<pre><code>Student
-----------------------
- studentId : int
- name : String
# dateOfBirth : Date
/ age : int
-----------------------
+ register() : void
+ getName() : String</code></pre>

<h2>أنواع الـ Operations</h2>
<ul><li><b>Constructor</b>: ينشئ object.</li><li><b>Query</b>: يرجع معلومات عن حالة الـ object.</li><li><b>Update</b>: يغير قيم بعض أو كل الـ attributes.</li></ul>
<p>العمليات الشائعة (create، delete، get، set) عادة <b>ما نرسمها</b>.</p>

<h1>4. العلاقات الأربع</h1>
<table class="stack"><tr><th>العلاقة</th><th>المعنى</th><th>الرسم</th></tr>
<tr><td><b>Generalization</b></td><td>"a-kind-of" أو "is-a"، فيها inheritance</td><td>خط متصل وسهم <b>مثلث فاضي</b> يأشر على الـ superclass</td></tr>
<tr><td><b>Aggregation</b></td><td>"a-part-of"، يربط الأجزاء بالكل</td><td>معين <b>فاضي</b> عند الكل</td></tr>
<tr><td><b>Association</b></td><td>علاقات عامة، عادة أضعف من الـ aggregation</td><td>خط متصل مع multiplicity</td></tr>
<tr><td><b>Dependency</b></td><td>class يعتمد على ثاني، تغيير واحد يجبر تغيير الثاني</td><td>خط <b>متقطع</b> بسهم</td></tr></table>
<p>والـ <b>Composition</b> نوع أقوى من الـ aggregation: معين <b>معبى</b>.</p>

<h2>Aggregation مقابل Composition</h2>
<table class="stack"><tr><th>Aggregation</th><th>Composition</th></tr>
<tr><td>نوع خاص من الـ association، وأضعف من الـ composition. "has-a" منطقية</td><td>أقوى، الأجزاء تعتمد على الكل. "a-part-of" فعلية</td></tr>
<tr><td>المحرك يعيش بدون السيارة، والفيلم يعيش بدون السينما</td><td>الغرفة ما تعيش بدون البيت، OrderItem بدون Order، والصفحة بدون الكتاب</td></tr></table>

<h2>Multiplicity</h2>
<table class="stack"><tr><th>الرمز</th><th>المعنى</th></tr>
<tr><td>1</td><td>واحد بالضبط</td></tr><tr><td>0..1</td><td>صفر أو واحد</td></tr><tr><td>* أو 0..*</td><td>صفر أو أكثر</td></tr><tr><td>1..*</td><td>واحد أو أكثر</td></tr><tr><td>2..50</td><td>من 2 لين 50</td></tr></table>

<h1>5. كيف نطلع الـ Objects</h1>
<ul><li><b>Textual analysis</b> للـ use cases: الأسماء = classes، والأفعال = operations. أول قائمة تقريبية.</li><li><b>Brainstorming</b>: الفريق يطرح أفكار، أول جولة قائمة classes، والثانية نضيف attributes و operations وعلاقات.</li></ul>

<h1>6. خطوات رسم الـ Class Diagram</h1>
<ol><li>نحدد كل الـ objects.</li><li>نحدد العلاقات بينها.</li><li>نضيف الـ attributes.</li><li>نضيف الـ operations.</li><li>نراجع العلاقات ونرتب الرسمة.</li></ol>

<h1>7. تمرين "Your Turn" محلول</h1>
<table class="stack"><tr><th>الزوج</th><th>العلاقة</th></tr>
<tr><td>Customer و BankAccount</td><td>Association (1 إلى *)</td></tr>
<tr><td>Student و Enrollment</td><td>Association (الطالب له تسجيلات كثير)</td></tr>
<tr><td>Item و VideoTape</td><td><b>Generalization</b> (VideoTape نوع من Item)</td></tr>
<tr><td>PC و hard disk</td><td><b>Aggregation</b> (الهارد يعيش ويتركب في جهاز ثاني)</td></tr>
<tr><td>Passenger و Flight</td><td>Association (M:N)</td></tr>
<tr><td>Customer و Order</td><td>Association (1 إلى *)</td></tr>
<tr><td>Eyeglass و Lens</td><td><b>Composition</b> أو aggregation (العدسات جزء من النظارة، وأغلب الكتب تحطها composition)</td></tr>
<tr><td>Student و Schedule</td><td>Association (أو composition لو الجدول ما له معنى بدون الطالب)</td></tr>
<tr><td>Shape و Circle</td><td><b>Generalization</b> (Circle نوع من Shape)</td></tr></table>

<div class="box ex"><b>تمرين المكتبة</b>Classes: <code>Person</code> (name, id) ← <code>Student</code> و <code>Employee</code> (generalization). <code>Library</code> ◇ <code>Book</code> (aggregation، 1 إلى *). <code>Book</code> (isbn, title, author, +search()). <code>Loan</code> (loanDate, returnDate, +borrow(), +returnBook()) يربط Person 1 ← * Loan * ← 1 Book.<br>Object diagram: <code>ali : Student</code> (id = 1001) مربوط بـ <code>loan1 : Loan</code> مربوط بـ <code>db : Book</code> (title = "Database").</div>
`,
defs:[
['Structural model','يمثل الـ objects وعلاقاتها','Ch2.1'],
['Functional model','يمثل سلوك النظام','Ch2.1'],
['Object diagram','class diagram بـ instances فعلية وقيم','Ch2.1'],
['Class','قالب لـ instances من ناس أو أماكن أو أشياء','Ch2.1'],
['Derived attribute','attribute نحسبه، نكتب قبله /','Ch2.1'],
['Public (+)','يشوفه كل الـ classes','Ch2.1'],
['Private (-)','يشوفه نفس الـ class بس','Ch2.1'],
['Protected (#)','يشوفه نفس الـ class والـ subclasses','Ch2.1'],
['Query operation','يرجع معلومات عن حالة الـ object','Ch2.1'],
['Update operation','يغير قيم الـ attributes','Ch2.1'],
['Generalization','علاقة is-a، سهم مثلث فاضي للـ superclass','Ch2.1'],
['Aggregation','علاقة جزء وكل ضعيفة، معين فاضي','Ch2.1'],
['Composition','علاقة جزء وكل قوية، معين معبى','Ch2.1'],
['Dependency','تغيير class يجبر تغيير الثاني، خط متقطع','Ch2.1'],
['Multiplicity','كم object يرتبط بـ object ثاني','Ch2.1'],
['Textual analysis','نطلع الـ classes من الأسماء والـ operations من الأفعال','Ch2.1']],
quiz:[
['An object diagram is:',['A diagram of use cases','A class diagram with instantiated classes','A sequence of messages','A data model'],1,'مثل Dr. Smith بدل Doctor.'],
['The symbol # means:',['Public','Private','Protected','Derived'],2,'نفس الـ class والـ subclasses.'],
['A derived attribute is preceded by:',['+','-','#','/'],3,'مثل /age.'],
['Generalization is drawn as:',['A filled diamond','A hollow triangle arrow pointing to the superclass','A dashed line','A plain line'],1,'المثلث الفاضي.'],
['A page cannot exist without a book. This is:',['Aggregation','Composition','Generalization','Dependency'],1,'الجزء يعتمد على الكل.'],
['An engine can exist without a car. This is:',['Composition','Aggregation','Generalization','Realization'],1,'الجزء يعيش لحاله.'],
['Shape and Circle have a:',['Composition','Association','Generalization','Dependency'],2,'Circle is-a Shape.'],
['An operation that makes information about the state available is a:',['Constructor','Query','Update','Destructor'],1,'يقرأ بس.'],
['Multiplicity 1..* means:',['Exactly one','Zero or one','One or more','Zero or more'],2,'أقل شي واحد.'],
['In textual analysis, verbs suggest:',['Classes','Attributes','Operations','Packages'],2,'والأسماء تصير classes.'],
['The FIRST step in drawing a class diagram is:',['Add operations','Identify all objects','Verify relationships','Add attributes'],1,'بعدها العلاقات ثم الـ attributes ثم الـ operations.']],
recall:[
['إيش الفرق بين class diagram و object diagram؟','الـ class diagram يرسم القوالب، والـ object diagram يرسم instances فعلية بقيم (Dr. Smith بدل Doctor).'],
['عددوا رموز الـ visibility الثلاثة ومعناها.','+ public للكل، - private لنفس الـ class، # protected لنفس الـ class والـ subclasses.'],
['عددوا العلاقات الأربع في class diagram مع رسمتها.','Generalization (مثلث فاضي)، Aggregation (معين فاضي)، Association (خط)، Dependency (خط متقطع). والـ composition معين معبى.'],
['أعطوا مثالين للـ aggregation ومثالين للـ composition.','Aggregation: محرك وسيارة، فيلم وسينما. Composition: غرفة وبيت، صفحة وكتاب.'],
['إيش خطوات رسم الـ class diagram؟','نحدد الـ objects، العلاقات، الـ attributes، الـ operations، ثم نراجع.'],
['حددوا العلاقة: PC و hard disk، Shape و Circle، Customer و Order.','PC و hard disk aggregation، Shape و Circle generalization، Customer و Order association 1 إلى many.']],
sum:`<h3>Chapter 2.1 in English</h3><ul>
<li>Structural models show objects and relationships; built with class and object diagrams. Object diagram = class diagram with instances and values.</li>
<li>Class: name, attributes, operations. Visibility: + public, - private, # protected. Derived attribute: /.</li>
<li>Operations: constructor, query, update (common get/set not shown).</li>
<li>Relationships: generalization (is-a, hollow triangle), aggregation (part-of, hollow diamond), association, dependency (dashed). Composition = strong aggregation (filled diamond).</li>
<li>Find objects by textual analysis (nouns → classes, verbs → operations) and brainstorming.</li>
<li>Steps: objects, relationships, attributes, operations, verify.</li></ul>`});
