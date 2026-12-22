reg('db',{id:'c3',t:'Chapter 3: Enhanced ER Diagrams (EERD)',en:'Chapter 3: Enhanced Entity Relationship Model',
src:'المصدر: ملف "1-7 Database"، سلايد 62 لين 79. رسومات الأمثلة (PATIENT و PART و VEHICLE) صور، فشرحناها من الكلام اللي تحتها.',
body:`
<div class="box key"><b>خريطة الفصل</b>EERD ← Supertype و Subtype ← Generalization و Specialization ← Inheritance ← القيود: Disjointness (d أو o) و Completeness (total أو partial) ← متى نستخدم الـ subtypes.</div>

<h1>1. يعني إيش EERD؟ <span class="sl">سلايد 63 و64</span></h1>
<p>ERD محسّن، فيه كل عناصر الـ ERD العادي ويضيف:</p>
<ul><li><b>Supertype / Subtype</b> (أهم إضافة): نعرّف entity عامة (supertype) ونقسمها لـ entities متخصصة (subtypes).</li><li>توريث الـ attributes والعلاقات (inheritance).</li><li>Category أو union types.</li><li>Specialization و Generalization.</li><li>Subclasses و Superclasses.</li></ul>
<div class="box ex"><b>مثال</b>CAR هي الـ supertype، و SEDAN و SPORTS CAR و COUPE هي الـ subtypes. كل subtype يورث attributes الـ CAR، ويقدر يكون له attributes وعلاقات خاصة فيه.</div>

<h1>2. Generalization مقابل Specialization <span class="sl">سلايد 65 و66</span></h1>
<p>عكس بعض:</p>
<table class="stack"><tr><th></th><th>Generalization</th><th>Specialization</th></tr>
<tr><td>الاتجاه</td><td><b>Bottom-up</b> (من تحت لفوق)</td><td><b>Top-down</b> (من فوق لتحت)</td></tr>
<tr><td>إيش نسوي</td><td>نجمع entities متخصصة في entity عامة</td><td>نقسم entity عامة لـ subtypes</td></tr>
<tr><td>على إيش نعتمد</td><td>الـ attributes <b>المشتركة</b></td><td>الـ attributes أو العلاقات <b>الخاصة</b> بكل subtype</td></tr></table>
<div class="box ex"><b>مثال تفكير</b>عندك CAR و TRUCK، الاثنين فيهم Vehicle_ID و Price. تطلعون منهم VEHICLE = <b>generalization</b>.<br>عندك EMPLOYEE وتقسمونه لـ HOURLY و SALARIED لأن كل واحد له attributes خاصة = <b>specialization</b>.</div>

<h1>3. Superclass و Subclass و Inheritance <span class="sl">سلايد 67 لين 69</span></h1>
<ul><li><b>Superclass</b>: entity عامة لها علاقة بـ subtype أو أكثر.</li><li><b>Subclass</b>: مجموعة entities لها attributes خاصة، وتورث كل attributes الـ superclass.</li></ul>
<p><b>Inheritance</b>: الـ subtypes تورث قيم كل الـ attributes وكل علاقات الـ supertype.</p>
<div class="box ex"><b>مثال السلايد</b>Emp_No موجود في EMPLOYEE بس، ليس في الـ subtypes. فالموظف "E101" في SALARIED_EMPLOYEE ورث رقمه من EMPLOYEE. أما Annual_Salary فهو attribute خاص بـ SALARIED_EMPLOYEE.</div>
<p>قاعدة مهمة <span class="sl">سلايد 69</span>: كل عضو في subtype <b>لازم</b> يكون عضو في الـ supertype. بس عضو الـ supertype ممكن يكون أو ما يكون في subtype.</p>

<h1>4. القيود على الـ EERD <span class="sl">سلايد 70 لين 78</span></h1>
<p>قيدين يمثلون قواعد الشغل:</p>

<h2>أ. Membership = Disjointness Constraint</h2>
<p>السؤال: هل الـ instance يقدر يكون في <b>أكثر من subtype في نفس الوقت</b>؟</p>
<table class="stack"><tr><th>القاعدة</th><th>الرمز</th><th>المعنى</th><th>مثال السلايد</th></tr>
<tr><td><b>Disjoint</b></td><td>d في الدائرة</td><td>subtype واحد بس</td><td>PATIENT: يا OUTPATIENT يا INPATIENT، ليس الاثنين</td></tr>
<tr><td><b>Overlap</b></td><td>o في الدائرة</td><td>ممكن أكثر من subtype</td><td>PART: ممكن تكون MANUFACTURED و PURCHASED مع بعض</td></tr></table>

<h2>ب. Participation = Completeness Constraint</h2>
<p>السؤال: هل كل instance في الـ supertype <b>لازم</b> يكون في subtype واحد على الأقل؟</p>
<table class="stack"><tr><th>القاعدة</th><th>الرمز</th><th>المعنى</th><th>مثال السلايد</th></tr>
<tr><td><b>Total specialization</b> (complete)</td><td>خط مزدوج ||</td><td>لازم يكون في subtype</td><td>المريض لازم outpatient أو resident، ما في نوع ثالث</td></tr>
<tr><td><b>Partial specialization</b></td><td>خط واحد |</td><td>مسموح ما يكون في أي subtype</td><td>VEHICLE: CAR و TRUCK موجودين، بس MOTORCYCLE ما لها subtype</td></tr></table>
<div class="box key"><b>طريقة سهلة تحفظونها</b><b>d / o</b> = "كم subtype في نفس الوقت؟" (واحد أو أكثر).<br><b>|| / |</b> = "لازم يدخل subtype ولا لا؟" (إجباري أو اختياري).<br>القيدين مستقلين، فممكن نركبهم: disjoint + total، disjoint + partial، overlap + total، overlap + partial.</div>

<h1>5. متى نستخدم Supertype/Subtype؟ <span class="sl">سلايد 79</span></h1>
<p>لما يصير واحد من الشرطين (أو الاثنين):</p>
<ol><li>في <b>attributes خاصة</b> بالـ subtype.</li><li>الـ subtype يشارك في <b>علاقة خاصة</b> فيه.</li></ol>
<div class="box ex"><b>تمرين صغير</b>جامعة فيها PERSON، وكل شخص يا STUDENT يا STAFF، وممكن يكون الاثنين (طالب يشتغل مساعد)، وفي زوار ما هم لا طلاب ولا موظفين.<br>الحل: <b>overlap (o)</b> لأنه ممكن يكون الاثنين، و <b>partial (|)</b> لأن الزائر ما يدخل أي subtype.</div>
`,
defs:[
['EERD','ERD محسّن يضيف supertype و subtype والتوريث والقيود','سلايد 63'],
['Supertype','entity عامة نقسمها لـ subtypes','سلايد 63'],
['Subtype','entity متخصصة تورث من الـ supertype ولها attributes خاصة','سلايد 63'],
['Generalization','نكوّن entity عامة من entities متخصصة بالـ attributes المشتركة، bottom-up','سلايد 65'],
['Specialization','نقسم entity عامة لـ subtypes بالـ attributes الخاصة، top-down','سلايد 66'],
['Superclass','entity عامة لها علاقة بـ subtype أو أكثر','سلايد 67'],
['Subclass','مجموعة entities لها attributes خاصة وتورث كل شي من الـ superclass','سلايد 67'],
['Inheritance','الـ subtypes تورث كل attributes وعلاقات الـ supertype','سلايد 68'],
['Disjointness constraint','هل الـ instance يقدر يكون في أكثر من subtype في نفس الوقت','سلايد 71'],
['Disjoint rule (d)','الـ instance في subtype واحد بس','سلايد 72'],
['Overlap rule (o)','الـ instance ممكن يكون في أكثر من subtype','سلايد 72'],
['Completeness constraint','هل لازم كل instance يكون في subtype','سلايد 75'],
['Total specialization','كل instance لازم يكون في subtype، خط مزدوج','سلايد 76'],
['Partial specialization','مسموح الـ instance ما يكون في أي subtype، خط واحد','سلايد 76']],
quiz:[
['Generalization is a:',['Top-down process','Bottom-up process','Mapping step','Normalization step'],1,'نجمع من المتخصص للعام. الـ specialization هي top-down.'],
['Specialization creates subtypes based on:',['Common attributes','Unique attributes or relationships','Primary keys only','Derived attributes'],1,'كل subtype له شي يميزه.'],
['A PATIENT is either OUTPATIENT or INPATIENT but not both. This is the:',['Overlap rule','Disjoint rule','Partial rule','Union rule'],1,'subtype واحد بس = disjoint (d).'],
['A PART can be both MANUFACTURED and PURCHASED. This is the:',['Disjoint rule','Overlap rule','Total rule','Weak rule'],1,'أكثر من subtype = overlap (o).'],
['Total specialization is drawn with:',['A single line','A double line','A dashed line','The letter d'],1,'الخط المزدوج = لازم يدخل subtype.'],
['VEHICLE has subtypes CAR and TRUCK, but a MOTORCYCLE belongs to no subtype. This is:',['Total specialization','Partial specialization','Overlap','Disjoint'],1,'مسموح الـ instance ما يدخل أي subtype.'],
['Which statement is TRUE?',['A supertype member must belong to a subtype','A subtype member must belong to the supertype','Subtypes cannot have their own attributes','Inheritance goes from subtype to supertype'],1,'العكس ليس شرط: عضو الـ supertype ممكن ما يكون في subtype.'],
['Emp_No is in EMPLOYEE and Annual_Salary is in SALARIED_EMPLOYEE. A salaried employee has:',['Only Annual_Salary','Only Emp_No','Both, by inheritance','Neither'],2,'يورث Emp_No وعنده Annual_Salary الخاص.'],
['We should use subtypes when:',['Every entity has a key','There are attributes or relationships unique to the subtype','The table has many rows','There is a derived attribute'],1,'سلايد 79: attributes خاصة أو علاقة خاصة.'],
['The disjointness constraint answers which question?',['Must an instance belong to a subtype?','Can an instance belong to two or more subtypes at once?','How many attributes are inherited?','Which key is primary?'],1,'الثاني هو الـ completeness.']],
recall:[
['إيش الفرق بين generalization و specialization؟','الـ generalization bottom-up: نجمع entities متخصصة في entity عامة بالـ attributes المشتركة. الـ specialization top-down: نقسم entity عامة لـ subtypes بالـ attributes الخاصة.'],
['اشرحوا الـ inheritance بمثال.','الـ subtype يورث كل attributes وعلاقات الـ supertype. مثلاً SALARIED_EMPLOYEE يورث Emp_No من EMPLOYEE وعنده Annual_Salary خاص فيه.'],
['إيش الفرق بين disjoint و overlap؟ أعطوا مثال لكل واحد.','disjoint (d): subtype واحد بس، مثل المريض inpatient أو outpatient. overlap (o): ممكن أكثر من subtype، مثل القطعة مصنعة ومشتراة.'],
['إيش الفرق بين total و partial specialization؟','total (خط مزدوج): كل instance لازم يكون في subtype. partial (خط واحد): مسموح ما يكون في أي subtype، مثل الدراجة النارية في مثال VEHICLE.'],
['متى نستخدم supertype و subtype؟','لما يكون في attributes خاصة بالـ subtype، أو الـ subtype يشارك في علاقة خاصة فيه.'],
['شخص في الجامعة ممكن يكون طالب وموظف مع بعض، وفي زوار ما هم الاثنين. إيش القيود؟','overlap لأنه ممكن يكون الاثنين، و partial لأن الزائر ما يدخل أي subtype.']],
sum:`<h3>Chapter 3 in English</h3><ul>
<li>EERD adds supertype/subtype relationships, inheritance, specialization/generalization, union types.</li>
<li><b>Generalization</b> = bottom-up, from common attributes. <b>Specialization</b> = top-down, from unique attributes/relationships.</li>
<li>Subtypes inherit all attributes and relationships of the supertype. Every subtype member is a supertype member, not the reverse.</li>
<li><b>Disjointness</b>: disjoint (d) = one subtype only; overlap (o) = more than one.</li>
<li><b>Completeness</b>: total (double line) = must be in a subtype; partial (single line) = may be in none.</li>
<li>Use subtypes when there are unique attributes or unique relationships.</li></ul>`});
