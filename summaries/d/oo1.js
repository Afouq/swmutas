reg('oo',{id:'c1',t:'Chapter 1: Object Oriented Concepts',en:'Chapter 1: Object Oriented Software Development Concepts',
src:'المصدر: ملف Chapter 1 (80 صفحة). رسومات المقارنة بين procedural و OO، والـ class diagrams، وأجوبة الـ sample scenarios صور، فكتبنا الحلول من عندنا.',
body:`
<div class="box key"><b>خريطة الفصل</b>إيش الـ object ← الـ semantic gap ← procedural مقابل OO ← الـ object model (4 عناصر رئيسية و3 ثانوية) ← طبيعة الـ object (state، behavior، identity) ← أنواع العمليات ← roles و responsibilities ← العلاقات بين الـ objects (links، aggregation، composition) ← الـ class ← العلاقات بين الـ classes (association، inheritance وأنواعه) ← سيناريوهات محلولة.</div>

<h1>1. يعني إيش Object؟</h1>
<ul><li>كل شي في حياتنا object، وكل object له وجود وهوية خاصة.</li><li>في البرنامج، الـ object كيان مكتفي بذاته: فيه <b>بيانات</b> (attributes) و<b>عمليات</b> (methods).</li><li>نفكر في البرنامج كمجموعة objects، ليس مجموعة بيانات وعمليات منفصلة.</li></ul>
<div class="box ex"><b>كيف تعرفون الـ object من السيناريو؟</b>دوروا على <b>الأسماء (nouns)</b>، وجربوا تحطون "The" قبلها (The bank، The date). <b>الأفعال (verbs)</b> تصير behaviors أو methods.</div>
<table class="stack"><tr><th>Attributes (characteristics)</th><th>Behaviors (things it can do)</th></tr>
<tr><td>السيارة 4wd أو saloon، التلفون أسود أو أبيض، التلفزيون 40 أو 55 إنش</td><td>التلفون يرن، السيارة تتحرك، الكورة تنط</td></tr></table>
<p>الـ attributes توصف <b>الحالة الحالية</b> للـ object. والـ objects تتواصل بتبادل <b>messages</b> وتنادي methods بعض (مثل getSalary()).</p>

<h1>2. Semantic Gap</h1>
<p>الفرق بين اللي نشوفه في الواقع واللي نمثله في البرنامج. في الـ <b>procedural</b> الفرق <b>كبير</b>، وفي الـ <b>OO</b> الفرق <b>صغير</b>. كل ما صغر الفرق: المتطلبات أسهل تنفهم، والتعديل أسهل.</p>
<ul><li>البشر يفكرون بالأسماء (objects) والأفعال (behaviors).</li><li>في OOAD نمثل المشكلة والحل بنفس مفاهيم الـ OO.</li><li><b>UML</b> هي المعيار لتمثيل الـ OO software، وهي جسر بين التفكير والتنفيذ.</li></ul>
<p><b>ليش OO؟</b> أغلب اللغات الحديثة OO (Java، C++، C#)، وتستخدم في الألعاب والتطبيقات. يخلي البرنامج: <b>Modular</b>، سهل الصيانة، سهل التحديث، وسهل الفهم.</p>

<h1>3. Object Model</h1>
<table class="stack"><tr><th>Major (رئيسية)</th><th>Minor (ثانوية)</th></tr>
<tr><td>Abstraction، Encapsulation، Modularity، Hierarchy</td><td>Typing، Concurrency، Persistence</td></tr></table>
<div class="box ex"><b>حيلة حفظ</b>الرئيسية: <b>A E M H</b>. الثانوية: <b>T C P</b>.</div>

<h2>Major elements</h2>
<ul>
<li><b>Abstraction</b>: نركز على الخصائص المهمة اللي تميز الـ object، ونخفي الباقي، حسب منظور اللي يشوف. يركز على الـ <b>interface</b> (الشكل الخارجي) ويفصل السلوك عن التنفيذ.</li>
<li><b>Encapsulation</b>: مكمل للـ abstraction. يركز على <b>التنفيذ</b> ويخفيه. اسمه الثاني <b>information hiding</b>. يخلي التعديل على البرنامج آمن وبجهد قليل.<br><i>العلاقة بينهم:</i> الـ interface بسيط، المستخدم يشوف صورة عامة، والمصمم يقدر يغير التنفيذ والـ interface يبقى نفسه.</li>
<li><b>Modularity</b>: نقسم البرنامج لمكونات لها حدود واضحة. "Divide and conquer". في Java و C++ الـ classes هي الـ modules الأساسية.</li>
<li><b>Hierarchy</b>: ترتيب للـ abstractions. أهم نوعين:
 <ul><li><b>"IS A"</b> = class structure = <b>Inheritance</b>.</li><li><b>"HAS A" / "PART OF"</b> = object structure = <b>Aggregation</b> (مثل النباتات جزء من الحديقة).</li></ul>
 المستويات العليا أكثر abstract.</li></ul>

<h2>Minor elements</h2>
<ul>
<li><b>Typing</b>: الـ object instance من class واحد، وما نبدل objects من أنواع مختلفة إلا بشروط. <b>Strong</b>: الفحص وقت الـ compile. <b>Weak</b>: الفحص وقت التشغيل.</li>
<li><b>Concurrency</b>: تنفيذ أكثر من thread في نفس الوقت (يعتمد على الـ OS).</li>
<li><b>Persistence</b>: الـ object يبقى موجود حتى بعد ما ينتهي اللي أنشأه.</li></ul>

<h1>4. طبيعة الـ Object: State و Behavior و Identity</h1>
<p>"An object has <b>state, behavior, and identity</b>". كلمة instance و object نفس الشي. في أشياء ليس objects بل attributes، مثل العمر واللون.</p>
<div class="box warn"><b>مثال المطرقة</b>اللي ماسك مطرقة يشوف كل شي مسمار. المبرمج الـ OO ممكن يحسب كل شي object، وهذا غلط.</div>
<ul>
<li><b>State</b>: كل خصائص الـ object (عادة ثابتة) + قيمها الحالية (عادة متغيرة). مثال: آلة البيع في حالة "ينتظر فلوس"، بعد ما تحط الفلوس تنتقل لحالة "ينتظر اختيار". القيمة ممكن ثابتة (الرقم التسلسلي للسيارة) أو متغيرة (ثروة الشخص).</li>
<li><b>Behavior</b>: كيف الـ object يتصرف ويرد، بتغيير حالته وتبادل الرسائل. لما ترسل message أنت تنادي method. السلوك ممكن يعتمد على الحالة الحالية.</li>
<li><b>Identity</b>: الخاصية اللي تميز الـ object عن غيره. كل object له مكان في الذاكرة. حتى لو تغيرت قيمه يبقى نفس الـ object. أشكالها: <b>Value</b> (مثل PK)، <b>Name</b> (اسم ملف)، <b>Built-in</b> (اللغة نفسها تعطيه).</li></ul>
<div class="box ex"><b>مثال السلايد</b>Car class فيه model و color، و turnRight() و turnLeft()، وما ياخذ مكان في الذاكرة. "My car" (model 2014، red) object ياخذ مكان، وعنوانه في الذاكرة هو هويته.</div>

<h2>أنواع العمليات (Operations)</h2>
<table class="stack"><tr><th>النوع</th><th>الشغل</th><th>مثال</th></tr>
<tr><td><b>Modifier</b></td><td>يغير الحالة</td><td>karan.setNetWorth(25000)</td></tr>
<tr><td><b>Selector</b></td><td>يقرأ الحالة بدون تغيير</td><td>age = s.getAge()</td></tr>
<tr><td><b>Iterator</b></td><td>يمر على كل الأجزاء بترتيب</td><td>for each item</td></tr>
<tr><td><b>Constructor</b></td><td>ينشئ الـ object ويعطيه قيم أولية</td><td>X();</td></tr>
<tr><td><b>Destructor</b></td><td>يدمر الـ object ويحرر الذاكرة</td><td>~X();</td></tr></table>

<h2>Roles و Responsibilities</h2>
<p>كل methods الـ object هي الـ <b>protocol</b> حقه. نقسمه لمجموعات، كل مجموعة <b>role</b> (قناع يلبسه الـ object، وعقد بينه وبين عملائه). الـ <b>responsibilities</b> = كل الخدمات اللي يقدمها. الأدوار متغيرة وممكن ما تجتمع.</p>

<h1>5. العلاقات بين الـ Objects</h1>
<h2>Links</h2>
<p>اتصال فعلي أو مفهومي بين objects. الأدوار:</p>
<ul><li><b>Controller</b>: يشغل objects ثانية، وما حد يشغله.</li><li><b>Server</b>: ما يشغل أحد، بس غيره يشغله.</li><li><b>Proxy</b>: يشغل وينشغل، وعادة يمثل object من الواقع.</li></ul>
<h2>Aggregation و Composition</h2>
<table class="stack"><tr><th></th><th>Aggregation</th><th>Composition</th></tr>
<tr><td>القوة</td><td>ضعيفة (shared association)</td><td>قوية</td></tr>
<tr><td>الجزء بدون الكل</td><td><b>يعيش</b> لحاله</td><td><b>ما يعيش</b> لحاله</td></tr>
<tr><td>الرسم</td><td>معين <b>فاضي</b> عند الكل</td><td>معين <b>معبى</b> عند الكل</td></tr>
<tr><td>مثال</td><td>Class و Student، College و Student</td><td>House و Room، College و Department</td></tr></table>
<div class="box warn"><b>تعارض في السلايدات</b>في جزء الـ Hierarchy، الـ aggregation موصوفة "part of"، وبعدين في جزء الـ links الـ aggregation "has a" والـ composition "part of". للامتحان: aggregation = has-a ضعيفة، composition = part-of قوية.</div>

<h1>6. الـ Class</h1>
<p>"A class is a set of objects that share a common structure and a common behavior". الـ class تجريد (abstraction)، والـ object نسخة ملموسة منه موجودة في الوقت والمكان. يرسم في UML <b>مستطيل بثلاث أجزاء</b>: الاسم، الـ attributes، الـ operations.</p>
<div class="box ex"><b>مثال الورود</b>الـ daisy نوع من flower والـ rose نوع ثاني (inheritance). الـ red rose و yellow rose كلهم roses. الـ petal جزء من الوردة (aggregation). الـ ladybug تاكل الحشرات اللي على الورد (association).</div>

<h1>7. العلاقات بين الـ Classes</h1>
<h2>Association</h2>
<p>أعم علاقة وأضعفها في المعنى. خط متصل بين الـ classes. لها جانبين: <b>Semantics</b> (تسمية دور كل class) و<b>Multiplicity</b> (1:1، 1:M، M:N).</p>
<p><b>Degree</b>: Unary (نفس الـ class)، Binary (classين)، Ternary (ثلاثة).</p>
<div class="box warn"><b>ملاحظة على السلايد</b>مكتوب "Ternary connects objects of three or more classes". الـ ternary ثلاثة بالضبط، والأكثر اسمه n-ary.</div>
<h2>Inheritance (generalization / specialization)</h2>
<table class="stack"><tr><th>النوع</th><th>الشرح</th></tr>
<tr><td><b>Single</b></td><td>subclass من superclass واحد</td></tr>
<tr><td><b>Multiple</b></td><td>subclass من أكثر من superclass</td></tr>
<tr><td><b>Multilevel</b></td><td>A ← B ← C (سلسلة)</td></tr>
<tr><td><b>Hierarchical</b></td><td>class واحد له subclasses كثير على شكل شجرة</td></tr>
<tr><td><b>Hybrid</b></td><td>خليط من multiple و multilevel</td></tr></table>

<h1>8. سيناريوهات محلولة (الأجوبة في السلايدات صور، فهذي من عندنا)</h1>
<div class="box ex"><b>سيناريو الموظفين</b><br><code>Person</code> (name, address) ← <code>Employee</code> (empNo, calculatePay()) ← ثلاث subclasses:<br>- <code>SalariedEmployee</code> (weeklySalary)<br>- <code>HourlyEmployee</code> (hourlyRate, hours, overtimeRate)<br>- <code>Manager</code> (salary, allowance)<br>و <code>Customer</code> يورث من Person. <code>Company</code> عندها employees (1 إلى many) و customers.</div>
<div class="box ex"><b>سيناريو المطعم</b><code>Order</code> (orderNo, amount, pay()) ← <code>CashOrder</code> (amount ≤ 100)، <code>CardOrder</code> (cardNo, VISA، 100 &lt; amount ≤ 300)، <code>CheckOrder</code> (checkNo, amount &gt; 300). <code>Customer</code> 1 ← many <code>Order</code>.</div>
<div class="box ex"><b>سيناريو الشركة والمشاريع</b><code>Company</code> (name, address) <b>composition</b> 1..* <code>Department</code>. Company 1 ← * <code>Employee</code> (empNo, salary)، والموظف لشركة وحدة. Company 1 ← 1 president (Employee). Department 1 ← 1..* <code>Project</code>. Employee 2..50 ← 1..3 Project.</div>
`,
defs:[
['Object','كيان مكتفي بذاته فيه بيانات وعمليات، له state و behavior و identity','Ch1'],
['Attribute','بيانات الـ object اللي توصف حالته','Ch1'],
['Method','عملية يسويها الـ object (behavior)','Ch1'],
['Semantic gap','الفرق بين الواقع وتمثيله في البرنامج، صغير في OO','Ch1'],
['Abstraction','نركز على الخصائص المهمة ونخفي الباقي حسب منظور اللي يشوف','Ch1'],
['Encapsulation','إخفاء تفاصيل التنفيذ (information hiding)','Ch1'],
['Modularity','تقسيم البرنامج لمكونات لها حدود واضحة','Ch1'],
['Hierarchy','ترتيب الـ abstractions: is-a و has-a','Ch1'],
['Typing','الـ object من class واحد، strong يفحص وقت الـ compile و weak وقت التشغيل','Ch1'],
['Persistence','الـ object يبقى حتى بعد ما ينتهي اللي أنشأه','Ch1'],
['State','خصائص الـ object وقيمها الحالية','Ch1'],
['Behavior','كيف الـ object يتصرف بتغيير حالته وتبادل الرسائل','Ch1'],
['Identity','الخاصية اللي تميز الـ object عن غيره','Ch1'],
['Modifier','عملية تغير حالة الـ object','Ch1'],
['Selector','عملية تقرأ الحالة بدون تغيير','Ch1'],
['Protocol','كل methods الـ object','Ch1'],
['Role','مجموعة سلوك، قناع يلبسه الـ object','Ch1'],
['Controller / Server / Proxy','أدوار الـ link: يشغل، ينشغل، الاثنين','Ch1'],
['Aggregation','علاقة has-a ضعيفة، الجزء يعيش لحاله','Ch1'],
['Composition','علاقة part-of قوية، الجزء ينتهي مع الكل','Ch1'],
['Class','مجموعة objects لها نفس التركيب والسلوك','Ch1'],
['Association','أعم علاقة بين الـ classes، خط متصل','Ch1'],
['Multilevel inheritance','subclass من superclass مشتق من superclass ثاني','Ch1'],
['Hybrid inheritance','خليط من multiple و multilevel','Ch1']],
quiz:[
['When reading a scenario, nouns usually become:',['Methods','Objects or attributes','Relationships','Messages'],1,'الأفعال تصير methods.'],
['The semantic gap in an OO system is:',['Big','Small','Zero','Larger than procedural'],1,'الـ OO أقرب للواقع.'],
['Which is a MINOR element of the object model?',['Abstraction','Encapsulation','Persistence','Hierarchy'],2,'الثانوية: Typing و Concurrency و Persistence.'],
['Information hiding is another name for:',['Abstraction','Encapsulation','Modularity','Typing'],1,'يخفي التنفيذ.'],
['"Is-a" hierarchy corresponds to:',['Aggregation','Inheritance','Association','Composition'],1,'و has-a للـ aggregation.'],
['Strong typing checks operations at:',['Execution time','Compile time','Design time','Never'],1,'الـ weak وقت التشغيل.'],
['age = s.getAge(); is a:',['Modifier','Selector','Iterator','Constructor'],1,'يقرأ بدون ما يغير.'],
['An object that operates on others but is never operated on plays the role of:',['Server','Proxy','Controller','Client'],2,'الـ server ينشغل بس، والـ proxy الاثنين.'],
['House and Room: rooms cannot exist without the house. This is:',['Aggregation','Composition','Association','Inheritance'],1,'الجزء ينتهي مع الكل.'],
['A subclass derives from a superclass that itself derives from another superclass:',['Multiple','Multilevel','Hybrid','Hierarchical'],1,'سلسلة A ← B ← C.'],
['Which property distinguishes an object from all others even if its values change?',['State','Behavior','Identity','Typing'],2,'مثل عنوانه في الذاكرة.']],
recall:[
['عددوا العناصر الرئيسية والثانوية للـ object model.','الرئيسية: Abstraction و Encapsulation و Modularity و Hierarchy. الثانوية: Typing و Concurrency و Persistence.'],
['إيش الفرق بين abstraction و encapsulation؟','الـ abstraction يركز على الشكل الخارجي والخصائص المهمة. الـ encapsulation يخفي التنفيذ الداخلي. مكملين لبعض.'],
['اشرحوا state و behavior و identity بمثال آلة البيع.','الـ state "ينتظر فلوس"، الـ behavior لما تحط الفلوس يتغير لـ "ينتظر اختيار"، والـ identity إن هذي الآلة بالذات مختلفة عن غيرها حتى لو حالتها نفسها.'],
['عددوا أنواع العمليات الخمسة.','Modifier و Selector و Iterator و Constructor و Destructor.'],
['إيش الفرق بين aggregation و composition؟ مثال لكل واحد.','aggregation ضعيفة والجزء يعيش لحاله (College و Student). composition قوية والجزء ينتهي مع الكل (House و Room).'],
['عددوا أنواع الـ inheritance الخمسة.','Single و Multiple و Multilevel و Hierarchical و Hybrid.'],
['إيش أدوار الـ object في الـ link؟','Controller يشغل غيره بس، Server ينشغل بس، Proxy الاثنين.']],
sum:`<h3>Chapter 1 in English</h3><ul>
<li>Object = data (attributes) + operations (methods); state, behavior, identity. Nouns → objects, verbs → methods.</li>
<li>OO has a small semantic gap; modular, easy to maintain, update and understand.</li>
<li>Object model: major = Abstraction, Encapsulation (information hiding), Modularity, Hierarchy (is-a inheritance, has-a aggregation); minor = Typing (strong/weak), Concurrency, Persistence.</li>
<li>Operations: modifier, selector, iterator, constructor, destructor. Link roles: controller, server, proxy.</li>
<li>Aggregation (part can exist alone) vs composition (part dies with the whole).</li>
<li>Class relationships: association (semantics, multiplicity, degree), inheritance (single, multiple, multilevel, hierarchical, hybrid).</li></ul>`});
