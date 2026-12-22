reg('oo',{id:'c4',t:'Chapter 4: Object Oriented Design Methodologies',en:'Chapter 4: Object Oriented Design Methodologies',
src:'المصدر: ملف Chapter 4. رسومات الـ recursive aggregate والـ propagation والـ abstract class والـ MVC صور. حل تمرين المستشفى كتبناه بالخطوات.',
body:`
<div class="box key"><b>خريطة الفصل</b>Quality classes ← خطوات تحديد الـ semantics ← aggregation (fixed، variable، recursive) ← propagation ← abstract و concrete ← multiple inheritance ← metadata ← candidate keys ← constraints ← مقاييس Booch الخمسة ← MVC ← تصنيف الـ design patterns.</div>
<div class="box warn"><b>ملاحظات على السلايدات</b><ul>
<li>تعريف <b>variable aggregate</b> في السلايد ("contains an instance of the same kind of aggregate، levels unlimited") هو تعريف الـ <b>recursive</b> aggregate. الـ variable: عدد المستويات محدد بس عدد الأجزاء يتغير.</li>
<li>سلايد الـ candidate keys يقول مرتين "one-to-many": الأولى صح (مفتاح واحد، الطرف الـ many)، والثانية الصح فيها <b>one-to-one</b> (مفتاحين، أي واحد من الطرفين).</li>
<li>"bliss the normal separation" المقصود <b>blurs</b>: الـ metadata تخلط الحد بين النموذج والعالم الحقيقي.</li>
<li>سلايد الـ MVC يذكر C مع لغات OO، و C ليس لغة كائنية.</li></ul></div>

<h2>Building Quality Classes</h2>
<ul><li>النظام ينبني من أقل عدد أجزاء ثابتة، عامة قد ما نقدر، داخل framework موحد. في الـ OO هالأجزاء هي الـ classes والـ objects.</li>
<li>تصميم الـ classes عملية <b>incremental و iterative</b>، نادر نطلعها صح من أول مرة، والتحسين له تكلفة (إعادة compile، الفهم، تماسك التصميم).</li></ul>
<h3>خطوات تحديد semantics الـ classes</h3>
<ol><li>اختاروا سيناريوهات وحللوها.</li><li>وزعوا المسؤوليات عشان السلوك المطلوب.</li><li>قسموا المسؤوليات عشان يتوازن السلوك.</li><li>اختاروا object وعددوا أدواره ومسؤولياته.</li><li>عرفوا operations تحقق المسؤوليات.</li><li>دوروا التعاون بين الـ objects.</li></ol>

<h2>Aggregation: Fixed و Variable و Recursive</h2>
<table class="stack"><tr><th>النوع</th><th>الشرح</th><th>مثال</th></tr>
<tr><td><b>Fixed</b></td><td>تركيب ثابت، عدد ونوع الأجزاء محدد</td><td>سيارة: 4 كفرات ومحرك</td></tr>
<tr><td><b>Variable</b></td><td>المستويات محددة، بس عدد الأجزاء يتغير</td><td>شركة فيها أقسام بعدد متغير</td></tr>
<tr><td><b>Recursive</b></td><td>يحتوي نسخة من نفس النوع، والمستويات بلا حد</td><td>برنامج: blocks فيها compound statements، وتنتهي بـ simple statements</td></tr></table>
<p><b>شكل الـ recursive aggregate:</b> superclass (abstract) وتحته subclassين: واحد <b>intermediate node</b> (يتكون من نسخ من الـ superclass) وواحد <b>terminal node</b> (ورقة).</p>

<h2>Propagation of Operations</h2>
<p>اسمها الثاني <b>triggering</b>: تطبيق operation تلقائياً على شبكة objects لما نطبقها على object البداية. تحريك aggregate يحرك أجزاءه، وانتشار الـ operation للأجزاء <b>علامة قوية على aggregation</b>.</p>
<div class="box ex"><b>مثال النسخ</b>Person يملك Documents، و Document فيه Paragraphs، و Paragraph فيه Characters.<ul><li><code>copy</code> ينتشر من Document ← Paragraph ← Character.</li><li>ما ينتشر بالعكس: ننسخ فقرة بدون الوثيقة كلها.</li><li>نسخ Document ينسخ <b>رابط</b> المالك، ليس نسخة من الـ Person.</li></ul></div>
<p>تنفع بعد لـ save، restore، destroy، print، lock، display. رسمها: <b>سهم صغير واسم الـ operation</b> جنب الـ association، والسهم يبين اتجاه الانتشار.</p>

<h2>Abstract و Concrete Classes</h2>
<ul><li><b>Abstract class:</b> ما لها نسخ مباشرة، بس أولادها لهم.</li><li><b>Concrete class:</b> نقدر ننشئ منها نسخ. ممكن يكون تحتها abstract subclasses، و<b>الأوراق في شجرة الوراثة لازم concrete</b>.</li>
<li><b>Abstract operation:</b> الـ class يعرف الـ protocol بدون method، ونكتب جنبه <code>{abstract}</code>. مثال: <code>computePay</code> في Employee.</li><li><b>Original class</b> لأي feature = أعلى class عرفه، وهو اللي يحدد الـ protocol.</li></ul>

<h2>Multiple Inheritance</h2>
<p>الـ class يكون له أكثر من superclass ويورث منهم كلهم، فنخلط معلومات من مصدرين. أعقد من الوراثة الوحيدة (اللي تخلي الهرم شجرة). الـ class اللي يورث من أكثر من أب اسمه <b>join class</b>. كل generalization لازم تغطي <b>خاصية وحدة</b>.</p>

<h2>تمرين: Aggregation و Generalization (المستشفى)</h2>
<ul><li><b>Aggregation:</b> Hospital ◇── Doctor، Hospital ◇── Nurse، Hospital ◇── Patient (المستشفى "has a").</li><li><b>Generalization:</b> Patient ◁── In-Patient، Patient ◁── Out-Patient (المريض الداخلي "is a" مريض).</li></ul>

<h2>Metadata</h2>
<p>بيانات توصف بيانات ثانية. تستخدمها اللغات والـ RDBMS (meta tables تخزن تعريف الجداول). محيرة لأنها تخلط الحد بين النموذج والعالم الحقيقي.</p>

<h2>Candidate Keys</h2>
<ul><li>أقل مجموعة attributes تعرف الـ object أو الـ link بشكل فريد. مفهوم <b>منطقي</b> ليس خاص بقواعد البيانات.</li><li>الجدول ممكن يكون له أكثر من candidate key، وواحد منها هو الـ <b>primary key</b>.</li></ul>
<table class="stack"><tr><th>الـ association</th><th>الـ candidate key</th></tr><tr><td>many-to-many</td><td>الطرفين مع بعض</td></tr><tr><td>one-to-many</td><td>واحد: الـ object في طرف الـ many</td></tr><tr><td>one-to-one</td><td>اثنين: أي واحد من الطرفين</td></tr></table>

<h2>Constraints</h2>
<p>علاقات اعتماد بين objects ليس بينها input-output. تكون بين: objectين بنفس الوقت، نسخ نفس الـ object بأوقات مختلفة، أو objects مختلفة بأوقات مختلفة. <b>Preconditions</b> شروط على المدخلات، و<b>postconditions</b> شروط مضمونة على المخرجات.</p>

<h2>مقاييس Booch الخمسة لجودة الـ classes</h2>
<table class="stack"><tr><th>المقياس</th><th>المعنى</th></tr>
<tr><td><b>Coupling</b></td><td>قد إيش الـ classes تعتمد على بعض. الوراثة coupling قوي بس فيها إعادة استخدام. الرسائل بين الـ objects لازم أقل شي، والزيادة تمنع إعادة الاستخدام. <b>نبيه قليل</b>.</td></tr>
<tr><td><b>Cohesion</b></td><td>قد إيش الحالة والسلوك مترابطين. مستوياته: الـ method الواحد، الـ data والـ methods داخل الـ class، الهرم كله. <b>نبيه عالي</b>.</td></tr>
<tr><td><b>Sufficiency</b></td><td>الـ class فيه تفاصيل كفاية للشي اللي يمثله</td></tr>
<tr><td><b>Completeness</b></td><td>فيه كل السلوك المفيد عشان ينعاد استخدامه</td></tr>
<tr><td><b>Primitiveness</b></td><td>classes صغيرة وسهلة. الـ method primitive إذا ما ينكتب إلا بالوصول المباشر للحالة. لو نقدر نكتبه بـ methods ثانية، فهو ليس primitive.</td></tr></table>
<div class="box ex"><b>طريقة الحفظ</b>C-C-S-C-P: Coupling، Cohesion، Sufficiency، Completeness، Primitiveness. Coupling ينزل و Cohesion يرتفع.</div>

<h2>MVC (Model-View-Controller)</h2>
<p>design pattern يربط الواجهة بنماذج البيانات. يساعد في إعادة الاستخدام والتطوير المتوازي، والمكونات مستقلة.</p>
<table class="stack"><tr><th>المكون</th><th>الدور</th></tr>
<tr><td><b>Model</b></td><td>تركيب البيانات المنطقي، وما فيه أي شي عن الواجهة</td></tr>
<tr><td><b>View</b></td><td>عناصر الواجهة اللي المستخدم يشوفها (أزرار، صناديق عرض)</td></tr>
<tr><td><b>Controller</b></td><td>يربط الـ model بالـ view ويوصل بينهم</td></tr></table>

<h2>تصنيف الـ Design Patterns</h2>
<table class="stack"><tr><th>المعيار</th><th>الأنواع</th></tr>
<tr><td><b>Purpose</b></td><td><b>Creational</b> (إنشاء الـ objects)، <b>Structural</b> (تركيب الـ classes والـ objects)، <b>Behavioral</b> (التفاعل وتوزيع المسؤوليات)</td></tr>
<tr><td><b>Scope</b></td><td>للـ <b>classes</b> أو للـ <b>objects</b></td></tr></table>
<p>تجميعات ثانية: structural decomposition، organization of work، access control.</p>
<p>طرق ثانية لتنظيم الـ patterns: Granularity (architectural frameworks، design patterns، idioms)، Functionality، Structural principles (abstraction، encapsulation، separation of concerns، coupling and cohesion)، العلاقات بينها، الـ semantics بثلاث طبقات (basic، typical problems، application domain)، مستوى التصميم (scalability)، adaptability، approaches، و activity.</p>
`,
defs:[
['Fixed aggregate','تركيب ثابت، عدد ونوع الأجزاء محدد.','Recursive Aggregates'],
['Recursive aggregate','يحتوي نسخة من نفس النوع، مستويات بلا حد.','Recursive Aggregates'],
['Propagation (triggering)','تطبيق operation تلقائياً على شبكة objects من object البداية.','Propagation'],
['Abstract class','ما لها نسخ مباشرة، أولادها لهم.','Abstract Classes'],
['Concrete class','نقدر ننشئ منها نسخ. الأوراق لازم concrete.','Abstract Classes'],
['Abstract operation','protocol بدون method، يتكتب {abstract}.','Abstract Classes'],
['Join class','class يورث من أكثر من superclass.','Multiple Inheritance'],
['Metadata','بيانات توصف بيانات.','Meta Data'],
['Candidate key','أقل مجموعة attributes تعرف الـ object بشكل فريد.','Candidate Keys'],
['Constraint','علاقة اعتماد بين objects ليس input-output.','Constraints'],
['Coupling','قد إيش الـ classes تعتمد على بعض. نبيه قليل.','Booch Metrics'],
['Cohesion','قد إيش الحالة والسلوك مترابطين. نبيه عالي.','Booch Metrics'],
['Primitiveness','الـ method ما ينكتب إلا بالوصول المباشر للحالة.','Booch Metrics'],
['MVC','Model (بيانات)، View (واجهة)، Controller (يربطهم).','MVC'],
['Creational / Structural / Behavioral','تصنيف الـ patterns حسب الـ purpose.','Design Patterns']],
quiz:[
['An aggregate that contains an instance of the same kind of aggregate with unlimited levels is:',['Fixed','Recursive','Concrete','Abstract'],1,'السلايد سماه variable بالغلط.'],
['Propagation of operations is also called:',['Triggering','Coupling','Overriding','Normalization'],0,'تطبيق تلقائي على الشبكة.'],
['Copying a paragraph:',['Copies the whole document','Copies all its characters','Copies the owner person','Copies nothing'],1,'وما ينتشر بالعكس.'],
['Propagation to parts is a good indicator of:',['Generalization','Aggregation','Multiple inheritance','Metadata'],1,'التحريك يحرك الأجزاء.'],
['Leaf classes in an inheritance tree must be:',['Abstract','Concrete','Join classes','Interfaces'],1,'لأن لازم يكون لها نسخ.'],
['An abstract operation is marked with:',['{abstract}','<<include>>','[guard]','#'],0,'تعليق بين أقواس.'],
['A class inheriting from more than one superclass is a:',['Join class','Leaf class','Root class','Meta class'],0,'Multiple inheritance.'],
['A one-to-many association has how many candidate keys?',['None','One: the object on the many end','Two','Three'],1,'والـ one-to-one له اثنين.'],
['Which Booch metric should be LOW?',['Cohesion','Coupling','Completeness','Sufficiency'],1,'الـ coupling الزايد يمنع إعادة الاستخدام.'],
['A method that can be written using other methods of the class is:',['Primitive','Not primitive','Cohesive','Sufficient'],1,'الـ primitive يحتاج وصول مباشر للحالة.'],
['In MVC, the component that contains no information about the user interface is:',['View','Controller','Model','Router'],2,'البيانات بس.'],
['Patterns concerned with object creation are:',['Structural','Behavioral','Creational','Idioms'],2,'حسب الـ purpose.'],
['The scope criterion asks whether a pattern applies to:',['Classes or objects','Users or admins','Inputs or outputs','States or events'],0,'المعيار الثاني.'],
['In the hospital exercise, In-Patient and Patient are related by:',['Aggregation','Generalization','Association only','Composition'],1,'In-Patient is a Patient.']],
recall:[
['عددوا خطوات تحديد semantics الـ classes.','تحليل سيناريوهات، توزيع المسؤوليات، تقسيمها للتوازن، أدوار كل object، operations، التعاون.'],
['فرقوا بين fixed و variable و recursive aggregate.','Fixed أجزاؤه محددة. Variable مستوياته محددة وأجزاؤه تتغير. Recursive يحتوي نفس النوع بلا حد.'],
['اشرحوا الـ propagation بمثال الوثيقة.','copy ينتشر من Document لـ Paragraph لـ Character، وما ينتشر بالعكس، وينسخ رابط المالك ليس المالك.'],
['فرقوا بين abstract class و concrete class و abstract operation.','Abstract ما لها نسخ مباشرة. Concrete لها نسخ والأوراق لازم concrete. Abstract operation protocol بدون method، {abstract}.'],
['كم candidate key لكل نوع association؟','Many-to-many: الطرفين مع بعض. One-to-many: واحد (طرف الـ many). One-to-one: اثنين.'],
['عددوا مقاييس Booch الخمسة واشرحوا اثنين.','Coupling (اعتماد، نبيه قليل)، Cohesion (ترابط، نبيه عالي)، Sufficiency، Completeness، Primitiveness.'],
['إيش مكونات MVC؟','Model البيانات بدون واجهة، View الواجهة، Controller يربطهم.'],
['صنفوا الـ design patterns حسب الـ purpose والـ scope.','Purpose: creational، structural، behavioral. Scope: classes أو objects.'],
['حلوا تمرين المستشفى.','Aggregation: Hospital فيه Doctor و Nurse و Patient. Generalization: In-Patient و Out-Patient من Patient.']],
sum:`<h3>Chapter 4 in English</h3><ul>
<li>Class design is incremental and iterative. Semantics steps: scenarios, assign and partition responsibilities, roles, operations, collaborations.</li>
<li>Aggregation: fixed, variable, recursive (intermediate and terminal nodes under an abstract superclass).</li>
<li>Propagation (triggering): an operation flows through links (copy document → paragraphs → characters, not the reverse); shown by a small arrow with the operation name; indicates aggregation.</li>
<li>Abstract class (no direct instances), concrete class (leaves must be concrete), abstract operation {abstract}. Multiple inheritance → join class.</li>
<li>Metadata describes data. Candidate key: minimal unique attribute set (many-to-many: both ends; one-to-many: the many end; one-to-one: either end). Constraints, preconditions, postconditions.</li>
<li>Booch metrics: coupling (low), cohesion (high), sufficiency, completeness, primitiveness.</li>
<li>MVC: model (data, no UI), view (UI), controller (connects them).</li>
<li>Pattern purpose: creational, structural, behavioral; scope: class or object.</li></ul>`});
