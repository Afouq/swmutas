reg('db',{id:'c6',t:'Chapter 6: Introduction to SQL',en:'Chapter 6: Overview of SQL (DDL and DML)',
src:'المصدر: ملف "1-7 Database"، سلايد 138 لين 153. مثال CREATE TABLE في سلايد 140 و141 صورة، فكتبنا جدولين يناسبون أوامر الـ INSERT اللي في السلايدات. الصيغة Oracle (VARCHAR2 والتاريخ بشكل DD-MON-YY).',
body:`
<div class="box key"><b>خريطة الفصل</b>إيش SQL ← أقسام الأوامر الخمسة ← CREATE TABLE ← ALTER TABLE ← INSERT ← SELECT مع WHERE (مقارنة، BETWEEN، LIKE، AND و OR) ← UPDATE ← DELETE.<br><b>أهم شي للامتحان:</b> تكتبون الأمر صح من سؤال بالإنجليزي.</div>

<h1>1. يعني إيش SQL؟ <span class="sl">سلايد 138 و139</span></h1>
<p>لغة قياسية لتخزين البيانات وتعديلها واسترجاعها. تشتغل على MySQL و SQL Server و Oracle و Access و Postgres وغيرها.</p>
<table class="stack"><tr><th>القسم</th><th>الاسم</th><th>أمثلة</th></tr>
<tr><td><b>DDL</b></td><td>Data Definition Language</td><td>CREATE، ALTER، DROP</td></tr>
<tr><td><b>DQL</b></td><td>Data Query Language</td><td>SELECT</td></tr>
<tr><td><b>DML</b></td><td>Data Manipulation Language</td><td>INSERT، UPDATE، DELETE</td></tr>
<tr><td><b>DCL</b></td><td>Data Control Language</td><td>GRANT، REVOKE</td></tr>
<tr><td><b>TCL</b></td><td>Transaction Control Language</td><td>COMMIT، ROLLBACK</td></tr></table>
<p>في هذا المقرر التركيز على بعض أوامر DDL و DML. السلايدات تحسب SELECT مع DML في بعض الأماكن، وفي القائمة حاطينه DQL.</p>

<h1>2. CREATE TABLE (DDL) <span class="sl">سلايد 140 و141</span></h1>
<pre><code>CREATE TABLE department (
  dept_id    NUMBER(3) PRIMARY KEY,
  dept_name  VARCHAR2(30) NOT NULL,
  manager    VARCHAR2(30)
);

CREATE TABLE employee (
  emp_id     NUMBER(4) PRIMARY KEY,
  name       VARCHAR2(30) NOT NULL,
  salary     NUMBER(7,2),
  city       VARCHAR2(20),
  hire_date  DATE,
  dept_id    NUMBER(3) REFERENCES department(dept_id)
);</code></pre>
<p>الجدول اللي فيه الـ FK (employee) لازم ينشأ <b>بعد</b> الجدول اللي يشير له (department).</p>

<h1>3. ALTER TABLE (DDL) <span class="sl">سلايد 142</span></h1>
<p>يضيف أو يحذف أو يعدل عمود أو constraint في جدول موجود.</p>
<pre><code>-- نضيف عمود Email
ALTER TABLE Employee ADD Email VARCHAR2(30);

-- نمنع تكرار الإيميل
ALTER TABLE Employee ADD CONSTRAINT email_unq UNIQUE(Email);</code></pre>

<h1>4. INSERT (DML) <span class="sl">سلايد 143 و144</span></h1>
<pre><code>INSERT INTO department VALUES (1, 'Marketing', 'Adil');
INSERT INTO department VALUES (2, 'Accounting', 'Rami');

INSERT INTO employee VALUES (10, 'Ali', 1000, 'Sohar', '25-DEC-20', 1, 'Ali@gmail.com');
INSERT INTO employee VALUES (11, 'Moza', 2100, 'Liwa', '19-JAN-99', 2, NULL);</code></pre>
<ul><li>الترتيب نفس ترتيب الأعمدة في الجدول (والـ Email آخر عمود لأنه انضاف بالـ ALTER).</li><li>النصوص والتواريخ بين علامات <b>' '</b>، والأرقام بدون.</li><li>NULL بدون علامات.</li></ul>
<div class="box warn"><b>غلطة في سلايد 143</b>مكتوب <code>‘Rami'</code> بعلامة اقتباس مائلة في البداية. في SQL لازم العلامة العادية <code>'Rami'</code> على الطرفين، وإلا الأمر يعطي error.</div>

<h1>5. SELECT <span class="sl">سلايد 145 لين 151</span></h1>
<p>لازم فيه <b>SELECT</b> و <b>FROM</b> على الأقل، والـ <b>WHERE</b> اختياري.</p>
<pre><code>SELECT * FROM Employees;                                  -- كل الأعمدة
SELECT Employee_Id, First_Name, Salary FROM Employees;   -- أعمدة محددة</code></pre>
<div class="box warn"><b>انتبهوا</b>أمثلة الـ SELECT في السلايدات على جدول اسمه Employees بأعمدة Employee_Id و First_Name و Job_Id (جدول HR المعروف في Oracle)، ليس جدول employee اللي أنشأوه قبل. لا تلخبطون بينهم.</div>

<h2>WHERE ومعاملات المقارنة</h2>
<p>المعاملات: <code>&gt; &lt; &gt;= &lt;= = &lt;&gt;</code> (والـ &lt;&gt; يعني "لا يساوي")، و BETWEEN AND، و LIKE، و AND، و OR.</p>
<table class="stack"><tr><th>المطلوب</th><th>الأمر</th></tr>
<tr><td>راتب أكثر من 2000</td><td><code>WHERE Salary &gt; 2000</code></td></tr>
<tr><td>الوظيفة IT_PROG</td><td><code>WHERE Job_Id = 'IT_PROG'</code></td></tr>
<tr><td>تعين بعد 12-DEC-06</td><td><code>WHERE Hire_Date &gt; '12-DEC-06'</code></td></tr>
<tr><td>راتب بين 1500 و 3000 (شامل)</td><td><code>WHERE Salary BETWEEN 1500 AND 3000</code></td></tr>
<tr><td>الاسم يبدأ بـ A</td><td><code>WHERE First_Name LIKE 'A%'</code></td></tr>
<tr><td>الاسم ينتهي بـ d</td><td><code>WHERE First_Name LIKE '%d'</code></td></tr>
<tr><td>الاسم فيه a</td><td><code>WHERE First_Name LIKE '%a%'</code></td></tr>
<tr><td>قسم 50 <b>و</b> راتب أقل من 1500</td><td><code>WHERE Department_Id = 50 AND Salary &lt; 1500</code></td></tr>
<tr><td>قسم 50 <b>أو</b> راتب أقل من 1500</td><td><code>WHERE Department_Id = 50 OR Salary &lt; 1500</code></td></tr></table>
<div class="box ex"><b>الـ %</b>تعني "أي عدد من الحروف، حتى صفر". فـ 'A%' يطابق Ali و Ahlam و A بروحها.<br>وفي <b>_</b> (underscore) تعني حرف واحد بالضبط: '_li' يطابق Ali بس.<br>انتبهوا: LIKE في Oracle حساسة للحروف الكبيرة والصغيرة، فـ '%a%' ما يطابق Amna من حرف A الكبير، بس يطابقه من الـ a اللي في آخرها.</div>

<h1>6. UPDATE <span class="sl">سلايد 152</span></h1>
<p>يعدل صفوف موجودة. يحتاج: اسم الجدول، العمود، القيمة الجديدة، والشرط.</p>
<pre><code>UPDATE Employees
SET Salary = 5000
WHERE Employee_Id = 101;</code></pre>

<h1>7. DELETE <span class="sl">سلايد 153</span></h1>
<pre><code>DELETE FROM employees
WHERE employee_id = 303;</code></pre>
<div class="box warn"><b>خطير</b>لو نسيتوا WHERE في UPDATE أو DELETE، الأمر يطبق على <b>كل الصفوف</b>.</div>

<div class="box ex"><b>تمرين سريع</b>اكتبوا أمر يعرض اسم ومدينة الموظفين اللي في قسم 2 وراتبهم 1500 أو أكثر.<br>الحل:<br><code>SELECT name, city FROM employee WHERE dept_id = 2 AND salary &gt;= 1500;</code><br>من بيانات السلايد يطلع: Moza (Liwa) و Khalid (Shinas).</div>
`,
defs:[
['SQL','لغة قياسية لتخزين وتعديل واسترجاع البيانات','سلايد 138'],
['DDL','أوامر تعريف التركيب: CREATE و ALTER و DROP','سلايد 138'],
['DML','أوامر تعديل البيانات: INSERT و UPDATE و DELETE','سلايد 138'],
['DQL','أمر الاستعلام SELECT','سلايد 138'],
['DCL','أوامر الصلاحيات مثل GRANT و REVOKE','سلايد 138'],
['TCL','أوامر التحكم بالـ transaction مثل COMMIT و ROLLBACK','سلايد 138'],
['CREATE TABLE','أمر DDL ينشئ جدول جديد','سلايد 140'],
['ALTER TABLE','أمر DDL يضيف أو يحذف أو يعدل عمود أو constraint','سلايد 142'],
['UNIQUE constraint','يمنع تكرار القيم في العمود','سلايد 142'],
['INSERT','أمر DML يضيف صف','سلايد 143'],
['SELECT','يسترجع البيانات، أقل شي SELECT و FROM','سلايد 145'],
['WHERE','شرط يحدد الصفوف','سلايد 146'],
['BETWEEN AND','قيمة داخل مدى شامل الطرفين','سلايد 148'],
['LIKE','مطابقة نمط نصي مع % و _','سلايد 149'],
['UPDATE','يعدل قيم صفوف موجودة','سلايد 152'],
['DELETE','يحذف صفوف، وبدون WHERE يحذف الكل','سلايد 153']],
quiz:[
['ALTER TABLE belongs to:',['DML','DDL','DCL','TCL'],1,'يغير تركيب الجدول.'],
['Which is a DML command?',['CREATE','ALTER','INSERT','GRANT'],2,'INSERT و UPDATE و DELETE.'],
['Which clauses are required in a SELECT statement?',['SELECT and WHERE','SELECT and FROM','FROM and WHERE','SELECT, FROM and WHERE'],1,'الـ WHERE اختياري.'],
['Which value must NOT be in single quotes?',['A name','A date','A number','A job id'],2,'النصوص والتواريخ بين علامات، والأرقام بدون.'],
['Names starting with "A":',["LIKE '%A'","LIKE 'A%'","LIKE '%A%'","= 'A%'"],1,'الـ % بعد الحرف.'],
['Names ending with "d":',["LIKE 'd%'","LIKE '%d'","LIKE '_d'","LIKE 'd'"],1,'الـ % قبل الحرف.'],
['Salary BETWEEN 1500 AND 3000 includes:',['Only 1501 to 2999','1500 and 3000 too','Only values above 3000','Only 1500'],1,'BETWEEN شامل الطرفين.'],
['What happens if you run DELETE FROM employees; with no WHERE?',['Nothing','An error','All rows are deleted','Only the first row is deleted'],2,'كل الصفوف تنحذف.'],
['Which adds a column Email to Employee?',['UPDATE Employee ADD Email VARCHAR2(30);','ALTER TABLE Employee ADD Email VARCHAR2(30);','INSERT INTO Employee Email;','CREATE Email IN Employee;'],1,'ALTER TABLE ... ADD.'],
['Which operator means "not equal"?',['!=<','<>','=<','><'],1,'الصيغة القياسية <>.'],
['department 50 OR salary < 1500 returns employees who:',['Meet both conditions','Meet at least one condition','Meet neither','Are in department 50 only'],1,'OR يكفي شرط واحد.']],
recall:[
['عددوا أقسام أوامر SQL الخمسة مع مثال.','DDL (CREATE)، DQL (SELECT)، DML (INSERT)، DCL (GRANT)، TCL (COMMIT).'],
['اكتبوا أمر يضيف عمود Email ويمنع تكراره.','ALTER TABLE Employee ADD Email VARCHAR2(30); ثم ALTER TABLE Employee ADD CONSTRAINT email_unq UNIQUE(Email);'],
['اكتبوا أمر يعرض الموظفين اللي اسمهم فيه حرف a.',"SELECT Employee_Id, First_Name, Last_Name FROM Employees WHERE First_Name LIKE '%a%';"],
['اكتبوا أمر يرفع راتب الموظف 101 إلى 5000.','UPDATE Employees SET Salary = 5000 WHERE Employee_Id = 101;'],
['إيش الفرق بين AND و OR في WHERE؟','AND لازم الشرطين يتحققون. OR يكفي شرط واحد.'],
['ليش الجدول اللي فيه FK ينشأ بعد الجدول الثاني؟','لأن الـ FK يشير لـ PK في جدول لازم يكون موجود قبل.'],
['إيش الغلطة في سلايد 143؟','علامة الاقتباس قبل Rami مائلة، والمفروض علامة عادية على الطرفين.']],
sum:`<h3>Chapter 6 in English</h3><ul>
<li>SQL categories: DDL (CREATE, ALTER, DROP), DQL (SELECT), DML (INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE), TCL (COMMIT, ROLLBACK).</li>
<li>ALTER TABLE t ADD col type; ALTER TABLE t ADD CONSTRAINT name UNIQUE(col);</li>
<li>INSERT INTO t VALUES (...); strings and dates in single quotes, numbers without.</li>
<li>SELECT cols FROM t WHERE ...; operators: = &lt;&gt; &gt; &lt; &gt;= &lt;=, BETWEEN x AND y (inclusive), LIKE with % (any characters) and _ (one character), AND, OR.</li>
<li>UPDATE t SET col = v WHERE ...; DELETE FROM t WHERE ...; without WHERE every row is affected.</li></ul>`});
