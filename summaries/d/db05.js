reg('db',{id:'c5',t:'Chapter 5: Normalization',en:'Chapter 5: Functional Dependency & Normalization',
src:'المصدر: ملف "1-7 Database"، سلايد 111 لين 137. رسمة الـ dependency diagram (سلايد 116)، جدول المدرسة (سلايد 120)، فاتورة العميل (123)، وتمرين Module Mark Sheet (136) صور. حلينا مثال الفاتورة كامل من الجداول المكتوبة، وحلينا مثال المدرسة من أسماء الأعمدة المذكورة.',
body:`
<div class="box key"><b>خريطة الفصل</b>Functional Dependency وأنواعها (full، partial، transitive) ← Dependency diagram ← Anomalies (insert، delete، update) ← Normalization: UNF ← 1NF ← 2NF ← 3NF ← مثالين محلولين.<br><b>أهم شي للامتحان:</b> تطلعون الـ dependencies وتوصلون لـ 3NF خطوة خطوة.</div>

<h1>1. Functional Dependency (FD) <span class="sl">سلايد 113</span></h1>
<p>علاقة بين attribute-ين: لو عرفت قيمة X تقدر تعرف قيمة Y بالضبط. نكتبها <b>X → Y</b>. X اسمه <b>determinant</b> و Y اسمه <b>dependent</b>.</p>
<div class="box ex"><b>مثال</b>StudentID → StudentName: لو عرفت رقم الطالب تعرف اسمه. العكس ليس شرط (ممكن طالبين نفس الاسم).</div>

<h2>أنواع الـ FD <span class="sl">سلايد 114 و115</span></h2>
<table class="stack"><tr><th>النوع</th><th>المعنى</th><th>مثال (PK = StudentID + CourseCode)</th></tr>
<tr><td><b>Full</b></td><td>Y يعتمد على X كامل، لو شلت أي جزء من X تخرب العلاقة</td><td>{StudentID, CourseCode} → Marks</td></tr>
<tr><td><b>Partial</b></td><td>Y يعتمد على <b>جزء</b> من الـ key</td><td>StudentID → StudentFName<br>CourseCode → CourseName</td></tr>
<tr><td><b>Transitive</b></td><td>X → Y و Y → Z، فـ X → Z بشكل غير مباشر عن طريق attribute ليس key</td><td>StudentID → AdvisorID → AdvisorName</td></tr></table>
<div class="box warn"><b>ملاحظة على سلايد 115</b>السلايد يقول "Here X must be having at least two attributes". هذا غير دقيق: الـ transitive dependency ممكن تصير مع key من attribute واحد (مثل StudentID → AdvisorID → AdvisorName). اللي لازم يكون فيه أكثر من attribute هو الـ key في حالة الـ <b>partial</b> dependency، لأن الـ partial تحتاج جزء من key.</div>

<h2>Dependency diagram <span class="sl">سلايد 116 و117</span></h2>
<p>كل attribute في مستطيل، والأسهم توري اتجاه الاعتماد. مثال السلايد:</p>
<ul><li>Full: {StudentID, CourseCode} → Marks</li><li>Partial: StudentID → StudentFName، StudentAge، AdvisorID، AdvisorName. و CourseCode → CourseName</li><li>Transitive: AdvisorID → AdvisorName</li></ul>

<h1>2. Anomalies <span class="sl">سلايد 118 و119</span></h1>
<p>مشاكل تصير لما كل البيانات في جدول واحد غير منظم:</p>
<table class="stack"><tr><th>النوع</th><th>المشكلة</th><th>مثال السلايد</th></tr>
<tr><td><b>Insert</b></td><td>ما تقدر تضيف بيانات بدون بيانات ثانية</td><td>ما تقدر تضيف منتج جديد بدون order وعميل</td></tr>
<tr><td><b>Delete</b></td><td>تحذف شي فيروح معه شي ثاني</td><td>تحذف order145 فتضيع بيانات المنتج SC005</td></tr>
<tr><td><b>Update</b></td><td>بيانات مكررة تتعدل في مكان وتنسى مكان</td><td>سعر COMP6 لازم يتعدل في صفين، وإلا تصير القاعدة inconsistent</td></tr></table>
<p>الحل: <b>Normalization</b> بالاعتماد على الـ functional dependencies <span class="sl">سلايد 121</span>.</p>

<h1>3. Normalization <span class="sl">سلايد 122</span></h1>
<p>خطوات تحول جدول واحد فيه مشاكل لجداول أكثر بدون مشاكل، عشان نضيف ونعدل ونحذف بدون inconsistency. المراحل: <b>UNF ← 1NF ← 2NF ← 3NF</b>.</p>
<table class="stack"><tr><th>المرحلة</th><th>الشرط</th><th>كيف نوصل لها</th></tr>
<tr><td><b>1NF</b> <span class="sl">125 و126</span></td><td>ما في <b>repeating groups</b></td><td>نشيل الأعمدة المتكررة لجدول جديد فيه PK الجدول الأصلي + key يميز (مثل ProductCode)، والـ PK الأصلي يصير FK</td></tr>
<tr><td><b>2NF</b> <span class="sl">128 و129</span></td><td>1NF + ما في <b>partial dependency</b></td><td>الأعمدة اللي تعتمد على جزء من الـ key تطلع لجدول جديد مع ذاك الجزء</td></tr>
<tr><td><b>3NF</b> <span class="sl">132 و133</span></td><td>2NF + ما في <b>transitive dependency</b></td><td>الأعمدة اللي تعتمد على عمود ليس key تطلع لجدول جديد مع العمود اللي تعتمد عليه، وهو يبقى FK</td></tr></table>
<div class="box key"><b>متى الجدول تلقائياً في 2NF؟</b>(سلايد 128) لو الـ PK من attribute واحد، أو ما في أعمدة غير الـ key، أو كل الأعمدة تعتمد على الـ key كامل.</div>

<h1>4. مثال محلول: فاتورة العميل <span class="sl">سلايد 123 لين 135</span></h1>
<p><b>UNF</b>: Bill_ID, BillDate, CustomerID, CustomerName, MobilePhone, {ProductCode, ProductName, UnitPrice, Quantity, Amount}, TotalAmount<br>(اللي بين الأقواس يتكرر لكل منتج في الفاتورة)</p>
<p><b>1NF</b>: نفصل الـ repeating group:</p>
<pre><code>BILL(Bill_ID, BillDate, CustomerID, CustomerName, MobilePhone, TotalAmount)
BILL_PRODUCT(Bill_ID(FK), ProductCode, ProductName, UnitPrice, Quantity, Amount)
PK الثاني = Bill_ID + ProductCode</code></pre>
<p><b>2NF</b>: BILL في 2NF لأن الـ PK عمود واحد. في BILL_PRODUCT: ProductName و UnitPrice يعتمدون على ProductCode بس (partial)، فنطلعهم:</p>
<pre><code>BILL(Bill_ID, BillDate, CustomerID, CustomerName, MobilePhone, TotalAmount)
BILL_PRODUCT(Bill_ID, ProductCode, Quantity, Amount)
PRODUCT(ProductCode, ProductName, UnitPrice)</code></pre>
<p><b>3NF</b>: في BILL: Bill_ID → CustomerID → CustomerName و MobilePhone (transitive)، فنطلعهم:</p>
<pre><code>BILL(Bill_ID, BillDate, CustomerID(FK), TotalAmount)
CUSTOMER(CustomerID, CustomerName, MobilePhone)
BILL_PRODUCT(Bill_ID(FK), ProductCode(FK), Quantity, Amount)
PRODUCT(ProductCode, ProductName, UnitPrice)</code></pre>
<div class="box warn"><b>تعارض في السلايدات</b>سلايد 134 يقول الجداول "already in 3NF... no transitive dependency"، بس سلايد 135 يطلع جدول CUSTOMER لأن في transitive dependency (Bill_ID → CustomerID → CustomerName). الصح هو سلايد 135. وسلايد 130 فيه غلطة إملائية "CustomeName".</div>
<div class="box ex"><b>ملاحظة إضافية</b>Amount = Quantity × UnitPrice و TotalAmount مجموع الـ Amounts، يعني الاثنين derived. السلايدات خلتهم، فخلوهم في الامتحان مثل السلايد إلا لو المدرس طلب غير كذا.</div>

<h1>5. مثال محلول ثاني: كشف درجات المدرسة <span class="sl">سلايد 120</span></h1>
<p>الأعمدة: Student No, Student Name, Major, Course No, Course Name, Lecturer No, Lecturer Name, Lecturer Country, Grade. الجدول نفسه صورة، فافترضنا إن كل مقرر يدرسه محاضر واحد.</p>
<pre><code>UNF: StudentNo, StudentName, Major, {CourseNo, CourseName, LecturerNo, LecturerName, LecturerCountry, Grade}

1NF: STUDENT(StudentNo, StudentName, Major)
     STUDENT_COURSE(StudentNo, CourseNo, CourseName, LecturerNo, LecturerName, LecturerCountry, Grade)

2NF: STUDENT(StudentNo, StudentName, Major)
     GRADE(StudentNo, CourseNo, Grade)          -- Grade يعتمد على الاثنين
     COURSE(CourseNo, CourseName, LecturerNo, LecturerName, LecturerCountry)

3NF: STUDENT(StudentNo, StudentName, Major)
     GRADE(StudentNo, CourseNo, Grade)
     COURSE(CourseNo, CourseName, LecturerNo(FK))
     LECTURER(LecturerNo, LecturerName, LecturerCountry)</code></pre>
<p>في 3NF طلعنا LECTURER لأن CourseNo → LecturerNo → LecturerName (transitive).</p>
`,
defs:[
['Functional dependency','X → Y: لو عرفت X تعرف Y بالضبط','سلايد 113'],
['Determinant','الـ attribute اللي على يسار السهم (X)','سلايد 113'],
['Full functional dependency','Y يعتمد على X كامل وما يعتمد على أي جزء منه','سلايد 114'],
['Partial dependency','Y يعتمد على جزء من الـ key المركب','سلايد 114'],
['Transitive dependency','X → Y و Y → Z فـ X → Z عن طريق attribute ليس key','سلايد 115'],
['Dependency diagram','رسمة توري الـ dependencies بأسهم بين المستطيلات','سلايد 116'],
['Anomaly','مشكلة تصير في جدول غير منظم عند الإضافة أو الحذف أو التعديل','سلايد 118'],
['Insert anomaly','ما تقدر تضيف بيانات بدون بيانات ثانية','سلايد 118'],
['Delete anomaly','تحذف بيانات فتضيع معها بيانات ثانية','سلايد 118'],
['Update anomaly','بيانات مكررة تتعدل في مكان وما تتعدل في الباقي','سلايد 118'],
['Normalization','خطوات تقسم جدول فيه مشاكل لجداول منظمة بدون anomalies','سلايد 122'],
['UNF','الجدول قبل التنظيم، فيه repeating groups','سلايد 124'],
['1NF','ما في repeating groups','سلايد 125'],
['2NF','1NF وما في partial dependency','سلايد 128'],
['3NF','2NF وما في transitive dependency','سلايد 132']],
quiz:[
['In X → Y, X is called the:',['Dependent','Determinant','Foreign key','Domain'],1,'X يحدد Y.'],
['With PK {StudentID, CourseCode}, StudentID → StudentName is a:',['Full dependency','Partial dependency','Transitive dependency','Multivalued dependency'],1,'يعتمد على جزء من الـ key.'],
['StudentID → AdvisorID and AdvisorID → AdvisorName gives:',['A partial dependency','A full dependency','A transitive dependency','No dependency'],2,'عن طريق AdvisorID اللي ليس key.'],
['You cannot add a new product without an order and a customer. This is a(n):',['Update anomaly','Delete anomaly','Insert anomaly','Referential anomaly'],2,'مثال سلايد 119.'],
['Deleting an order also loses the product details. This is a(n):',['Insert anomaly','Delete anomaly','Update anomaly','Domain violation'],1,'الحذف ضيع بيانات ثانية.'],
['A table is in 1NF when it has no:',['Partial dependencies','Transitive dependencies','Repeating groups','Foreign keys'],2,'أول خطوة.'],
['A table in 1NF is automatically in 2NF when:',['It has a foreign key','Its primary key has only one attribute','It has no nulls','It has many rows'],1,'ما يقدر يكون في partial بدون key مركب.'],
['3NF removes:',['Repeating groups','Partial dependencies','Transitive dependencies','Primary keys'],2,'2NF يشيل الـ partial، 3NF يشيل الـ transitive.'],
['In the bill example, ProductName depends only on ProductCode in BILL_PRODUCT. Which step removes it?',['1NF','2NF','3NF','It stays'],1,'partial dependency على جزء من الـ key المركب.'],
['In the bill example, which table is created in 3NF?',['PRODUCT','BILL_PRODUCT','CUSTOMER','BILL'],2,'لأن Bill_ID → CustomerID → CustomerName.'],
['Which is NOT a type of anomaly?',['Insert','Delete','Update','Select'],3,'الـ select ما يغير البيانات.']],
recall:[
['اشرحوا الأنواع الثلاثة للـ functional dependency بمثال.','Full: {StudentID, CourseCode} → Marks. Partial: StudentID → StudentName (جزء من الـ key). Transitive: StudentID → AdvisorID → AdvisorName.'],
['إيش الـ anomalies الثلاث؟','Insert: ما تقدر تضيف بدون بيانات ثانية. Delete: تحذف شي ويضيع شي ثاني. Update: تعدل نسخة وتنسى الباقي.'],
['إيش شرط كل مرحلة: 1NF و 2NF و 3NF؟','1NF ما في repeating groups. 2NF 1NF + ما في partial. 3NF 2NF + ما في transitive.'],
['طبقوا مثال الفاتورة لين 3NF.','BILL(Bill_ID, BillDate, CustomerID, TotalAmount)، CUSTOMER(CustomerID, CustomerName, MobilePhone)، BILL_PRODUCT(Bill_ID, ProductCode, Quantity, Amount)، PRODUCT(ProductCode, ProductName, UnitPrice).'],
['متى الجدول في 1NF يكون تلقائياً في 2NF؟','لو الـ PK attribute واحد، أو ما في أعمدة غير الـ key، أو كل الأعمدة تعتمد على الـ key كامل.'],
['إيش التعارض بين سلايد 134 و 135؟','134 يقول ما في transitive dependency، بس 135 يطلع CUSTOMER لأن Bill_ID → CustomerID → CustomerName. الصح 135.'],
['كيف نشيل الـ transitive dependency؟','نطلع الأعمدة اللي تعتمد على عمود ليس key لجدول جديد مع العمود اللي تعتمد عليه (يصير PK الجديد)، ويبقى في الجدول الأصلي كـ FK.']],
sum:`<h3>Chapter 5 in English</h3><ul>
<li>FD X → Y: X (determinant) uniquely determines Y (dependent).</li>
<li>Full: depends on the whole key. Partial: depends on part of a composite key. Transitive: X → Y → Z through a non-key attribute.</li>
<li>Anomalies: insert, delete, update. Fixed by normalization.</li>
<li>1NF: no repeating groups. 2NF: 1NF + no partial dependencies (a single-attribute PK is already 2NF). 3NF: 2NF + no transitive dependencies.</li>
<li>Bill example 3NF: BILL(Bill_ID, BillDate, CustomerID, TotalAmount), CUSTOMER(CustomerID, CustomerName, MobilePhone), BILL_PRODUCT(Bill_ID, ProductCode, Quantity, Amount), PRODUCT(ProductCode, ProductName, UnitPrice).</li></ul>`});
