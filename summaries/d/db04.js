reg('db',{id:'c4',t:'Chapter 4: Relational Model and ERD Mapping',en:'Chapter 4: Relational Data Model & Transformation',
src:'المصدر: ملف "1-7 Database"، سلايد 80 لين 110. الجداول والرسومات في سلايد 84 و85 و93 (مخالفات الـ integrity) وأمثلة التحويل في 94 لين 109 صور، فكتبنا أمثلة تحويل من عندنا بنفس الطريقة.',
body:`
<div class="box key"><b>خريطة الفصل</b>Relational model ← Domain و Tuple و Degree و Relation ← خصائص الجدول ← أنواع الـ Keys ← NULL ← Integrity rules (Domain و Entity و Referential) ← تحويل الـ ERD لجداول (entities، composite، multivalued، derived، 1:1، 1:M، M:N، unary، weak).<br><b>أهم شي للامتحان:</b> قواعد التحويل (mapping).</div>

<h1>1. المفاهيم الأساسية <span class="sl">سلايد 82 لين 86</span></h1>
<p>الـ relational model قدمه <b>E. F. Codd سنة 1970</b> (السلايد كاتب "C. F. Codd"، والاسم الصحيح Edgar F. Codd). يوصف العالم كمجموعة <b>جداول (relations)</b> مترابطة.</p>
<table class="stack"><tr><th>المصطلح</th><th>المعنى</th><th>مثال</th></tr>
<tr><td><b>Domain</b></td><td>مجموعة القيم المسموحة للعمود</td><td>Marital Status = {Married, Single, Divorced}، Salary بين 0 و 200,000</td></tr>
<tr><td><b>Tuple / Record</b></td><td>صف فيه حقول مترابطة</td><td>بيانات موظف واحد</td></tr>
<tr><td><b>Degree</b></td><td>عدد الأعمدة (attributes)</td><td>جدول فيه 4 أعمدة degree = 4</td></tr>
<tr><td><b>Relation</b></td><td>جدول (أو file)</td><td>EMPLOYEE</td></tr>
<tr><td><b>Attribute / Field</b></td><td>عمود</td><td>Salary</td></tr></table>
<div class="box ex"><b>لا تخلطون</b><b>Degree</b> = عدد الأعمدة. <b>Cardinality</b> (للجدول) = عدد الصفوف.</div>

<h2>خصائص الجدول <span class="sl">سلايد 87 و88</span></h2>
<ul><li>اسم الجدول ما يتكرر في القاعدة.</li><li><b>ما في صفوف مكررة</b>.</li><li>القيم <b>atomic</b>: ما في repeating groups ولا multivalued.</li><li>قيم العمود من نفس الـ domain (number، character، date، logical).</li><li>ممنوع عمليات تخلط أنواع بيانات مختلفة.</li><li>كل عمود اسمه مختلف.</li><li><b>ترتيب الأعمدة والصفوف ما يهم</b>.</li></ul>

<h1>2. أنواع الـ Keys <span class="sl">سلايد 89</span></h1>
<ul><li><b>Primary key (PK)</b>: يميز كل صف، و<b>ما يكون null</b>.</li><li><b>Composite key</b>: من attribute-ين أو أكثر.</li><li><b>Secondary key</b>: للبحث والاسترجاع بس (ممكن composite).</li><li><b>Foreign key (FK)</b>: عمود يشير للـ PK في جدول ثاني. <b>ممكن يكون null</b>. لازم نفس نوع البيانات مثل الـ PK.</li></ul>

<h2>NULL <span class="sl">سلايد 90</span></h2>
<p>رمز خاص معناه <b>غير معروف أو ما ينطبق</b>. <b>ليس صفر ومو فراغ</b>. ممنوع في الـ PK ونحاول نتجنبه في غيره. يمثل: قيمة مجهولة، قيمة معروفة بس ناقصة، أو "not applicable".</p>

<h1>3. Integrity Rules <span class="sl">سلايد 91 و92</span></h1>
<table class="stack"><tr><th>القاعدة</th><th>الشرط</th><th>مثال</th></tr>
<tr><td><b>Domain integrity</b></td><td>القيم داخل الـ domain المسموح</td><td>Birthdate بين 1 يناير 1950 و 1 يناير 2000</td></tr>
<tr><td><b>Entity integrity</b></td><td>كل جدول له PK، والـ PK (ولا أي جزء منه) ما يكون null</td><td>Phone ما يصلح PK لأن بعض الناس ما عندهم تلفون</td></tr>
<tr><td><b>Referential integrity</b></td><td>الـ FK لازم يطابق PK موجود أو يكون null</td><td>CustID في Order لازم موجود في Customer</td></tr></table>
<div class="box ex"><b>أمثلة مخالفات (سلايد 93 صورة، فهذي من عندنا)</b>
- تضيف order فيه CustID = 99 وما في عميل رقمه 99: مخالفة <b>referential</b>.<br>
- تضيف موظف بدون EmpID: مخالفة <b>entity</b>.<br>
- تكتب Salary = -500: مخالفة <b>domain</b>.</div>

<h1>4. تحويل الـ ERD لجداول (Mapping) <span class="sl">سلايد 94 لين 109</span></h1>
<p>الرمز: نكتب الجدول <code>NAME(<u>PK</u>, attr, FK)</code>.</p>
<table class="stack"><tr><th>الحالة</th><th>القاعدة</th><th>مثال</th></tr>
<tr><td><b>Regular entity</b></td><td>كل entity تصير جدول</td><td>STUDENT(<u>StudentID</u>, Name)</td></tr>
<tr><td><b>Composite attribute</b></td><td>نحط الأجزاء البسيطة بس</td><td>Name ← FName, LName</td></tr>
<tr><td><b>Multivalued attribute</b></td><td>جدولين: جدول الـ entity، وجدول جديد فيه الـ PK + القيمة، والاثنين PK</td><td>EMPLOYEE(<u>EmpID</u>, Name)<br>EMP_DEGREE(<u>EmpID, Degree</u>)</td></tr>
<tr><td><b>Derived attribute</b></td><td><b>ما نحطه</b> في الجدول</td><td>Age ما يدخل، نخلي Birthdate</td></tr></table>

<h2>العلاقات الثنائية (Binary)</h2>
<h3>One-to-One (1:1) <span class="sl">سلايد 98 لين 102</span></h3>
<ul><li><b>Mandatory على الطرفين</b>: ممكن ندمج الـ entity-ين في جدول واحد، أو نحط PK الأول كـ FK في الثاني.</li>
<li><b>Mandatory على طرف و optional على الثاني</b>: نحط الـ FK في الجدول اللي مشاركته <b>إجبارية</b>، عشان الـ FK ما يصير null أبداً.</li>
<li><b>Optional على الطرفين</b>: الـ FK في أي جهة.</li></ul>
<div class="box ex"><b>مثال السلايد (STAFF و CAR، optional على الطرفين)</b>STAFF(<u>Staffid</u>, Sname)<br>CAR(<u>Reg_No</u>, Year, Make, Type, Colour, StaffId)<br><b>أو</b><br>STAFF(<u>Staffid</u>, Sname, Reg_No)<br>CAR(<u>Reg_No</u>, Year, Make, Type, Colour)</div>
<div class="box warn"><b>أخطاء في السلايدات</b>سلايد 102 كاتب Type مرتين في جدول CAR، وهذا غلط لأن اسم العمود ما يتكرر. وسلايد 101 يقول "Move the primary key from one mandatory side to option side"، والمقصود إن الـ FK ينحط في الجدول اللي مشاركته إجبارية (مثل CAR لو كل سيارة لازم لها موظف)، فيصير الـ FK ما يكون null.</div>

<h3>One-to-Many (1:M) <span class="sl">سلايد 104</span></h3>
<p>الـ PK من جهة <b>الواحد</b> ينتقل لجهة <b>الـ many</b> كـ FK.</p>
<div class="box ex"><b>مثال</b>DEPARTMENT (1) ← EMPLOYEE (M):<br>DEPARTMENT(<u>DeptID</u>, DName)<br>EMPLOYEE(<u>EmpID</u>, Name, DeptID)</div>

<h3>Many-to-Many (M:N) <span class="sl">سلايد 105 و107</span></h3>
<p>نسوي <b>جدول جديد</b> فيه PK الجدولين كـ FKs، والاثنين مع بعض يصيرون الـ PK. أي attribute على العلاقة يدخل في الجدول الجديد.</p>
<div class="box ex"><b>مثال</b>EMPLOYEE works-on PROJECT مع Start_Date:<br>EMPLOYEE(<u>EmpID</u>, Name)<br>PROJECT(<u>ProjID</u>, PName)<br>WORKS_ON(<u>EmpID, ProjID</u>, Start_Date)</div>

<h2>العلاقات الأحادية (Unary)</h2>
<ul><li><b>Unary 1:M</b> <span class="sl">سلايد 103</span>: جدول واحد، ونضيف FK يشير لنفس الجدول. اسمه <b>recursive foreign key</b>.<br><code>EMPLOYEE(<u>EmpID</u>, Name, ManagerID)</code> و ManagerID يشير لـ EmpID.</li>
<li><b>Unary M:N</b> <span class="sl">سلايد 106</span>: جدولين: الـ entity، وجدول للعلاقة PK فيه attribute-ين من نفس الـ PK.<br><code>ITEM(<u>ItemID</u>, Name)</code> و <code>COMPONENT(<u>ItemID, ComponentID</u>, Quantity)</code>.</li></ul>

<h2>Weak Entity <span class="sl">سلايد 108 و109</span></h2>
<p>الـ weak entity ما لها identifier كامل، بس عندها <b>partial identifier</b>. نسوي لها جدول فيه PK الـ owner + الـ partial identifier، والاثنين مع بعض الـ PK.</p>
<div class="box ex"><b>مثال</b>EMPLOYEE(<u>EmpID</u>, Name)<br>DEPENDENT(<u>EmpID, DepName</u>, Birthdate, Relation)</div>
`,
defs:[
['Relational model','وصف البيانات كجداول مترابطة، قدمه E. F. Codd 1970','سلايد 82'],
['Domain','مجموعة القيم المسموحة للعمود','سلايد 83'],
['Tuple','صف (record) في الجدول','سلايد 84'],
['Degree','عدد الأعمدة في الجدول','سلايد 85'],
['Relation','جدول','سلايد 86'],
['Primary key','يميز كل صف وما يكون null','سلايد 89'],
['Composite key','key من attribute-ين أو أكثر','سلايد 89'],
['Secondary key','attribute للبحث والاسترجاع بس','سلايد 89'],
['Foreign key','عمود يشير لـ PK في جدول ثاني، ممكن يكون null','سلايد 89'],
['NULL','قيمة غير معروفة أو ما تنطبق، ليس صفر ومو فراغ','سلايد 90'],
['Domain integrity','القيم لازم تكون داخل الـ domain المسموح','سلايد 91'],
['Entity integrity','كل جدول له PK والـ PK ما يكون null','سلايد 91'],
['Referential integrity','الـ FK لازم يطابق PK موجود أو يكون null','سلايد 92'],
['Recursive foreign key','FK يشير للـ PK في نفس الجدول (علاقة unary)','سلايد 103'],
['Partial identifier','attribute يميز instances الـ weak entity لنفس الـ owner','سلايد 108'],
['Owner entity','الـ strong entity اللي تعتمد عليها الـ weak entity','سلايد 108']],
quiz:[
['The degree of a relation is the number of:',['Rows','Columns','Keys','Tables'],1,'Degree = عدد الأعمدة.'],
['Which property of a table is TRUE?',['Rows must be in order','Duplicate rows are allowed','The order of columns is insignificant','A column can hold many values'],2,'ترتيب الأعمدة والصفوف ما يهم.'],
['NULL means:',['Zero','A blank space','Unknown or not applicable','A default value'],2,'ليس صفر ومو فراغ.'],
['"A foreign key must match an existing primary key or be null" is:',['Domain integrity','Entity integrity','Referential integrity','Key integrity'],2,'بين جدول parent و child.'],
['Phone cannot be a primary key because some people have no phone. This relates to:',['Referential integrity','Entity integrity','Domain integrity','Normalization'],1,'الـ PK ما يكون null.'],
['How is a 1:M relationship mapped?',['A new table is created','The PK of the one side goes to the many side as an FK','The PK of the many side goes to the one side','The two tables are merged'],1,'الـ FK دايماً في جهة الـ many.'],
['How is an M:N relationship mapped?',['FK on either side','A new table with both PKs as a composite PK','Merge both tables','Ignore it'],1,'وأي attribute على العلاقة يدخل في الجدول الجديد.'],
['A multivalued attribute is mapped into:',['One column with commas','A new table with the entity PK and the value','A derived column','Nothing'],1,'عشان القيم تبقى atomic.'],
['A derived attribute is:',['Mapped to its own table','Not included in the relation','Made the primary key','Mapped as a foreign key'],1,'نقدر نحسبه، فما نخزنه.'],
['In a unary 1:M relationship, the FK that references the same table is called a:',['Secondary key','Recursive foreign key','Composite key','Partial key'],1,'مثل ManagerID يشير لـ EmpID.'],
['A weak entity table has as its primary key:',['Its partial identifier only','The owner PK plus the partial identifier','A new auto number','The owner PK only'],1,'الاثنين مع بعض.']],
recall:[
['إيش الفرق بين degree و domain؟','الـ degree عدد الأعمدة في الجدول. الـ domain مجموعة القيم المسموحة لعمود واحد.'],
['اشرحوا قواعد الـ integrity الثلاث بمثال لكل واحدة.','Domain: القيم داخل المسموح (Birthdate بين تاريخين). Entity: الـ PK موجود وما يكون null. Referential: الـ FK يطابق PK موجود أو null (CustID في Order موجود في Customer).'],
['كيف نحول علاقة 1:M؟ أعطوا مثال.','نحط PK جهة الواحد كـ FK في جهة الـ many: DEPARTMENT(DeptID, DName) و EMPLOYEE(EmpID, Name, DeptID).'],
['كيف نحول علاقة M:N لها attribute؟','نسوي جدول جديد فيه PK الجدولين كـ FKs، والاثنين PK مركب، ونضيف الـ attribute: WORKS_ON(EmpID, ProjID, Start_Date).'],
['كيف نحول multivalued attribute؟','جدولين: جدول الـ entity بدون الـ attribute، وجدول جديد فيه PK الـ entity والقيمة، والاثنين PK.'],
['إيش الفرق بين PK و FK من ناحية الـ null؟','الـ PK ما يكون null أبداً. الـ FK ممكن يكون null.'],
['كيف نحول weak entity؟','جدول فيه PK الـ owner + الـ partial identifier كـ PK مركب، مثل DEPENDENT(EmpID, DepName, ...).']],
sum:`<h3>Chapter 4 in English</h3><ul>
<li>Relational model (E. F. Codd, 1970): data as related tables. Domain = allowed values; tuple = row; degree = number of columns.</li>
<li>Table properties: unique name, no duplicate rows, atomic values, distinct column names, column and row order insignificant.</li>
<li>Keys: primary (unique, not null), composite, secondary (retrieval), foreign (references a PK, may be null). NULL is not zero or blank.</li>
<li>Integrity: domain, entity (PK not null), referential (FK matches a PK or is null).</li>
<li>Mapping: entity to table; composite to its parts; multivalued to a new table; derived not stored; 1:1 FK on either side (on the mandatory side when one side is optional); 1:M PK of one side goes to many side; M:N new table with composite PK; unary uses a recursive FK; weak entity PK = owner PK + partial identifier.</li></ul>`});
