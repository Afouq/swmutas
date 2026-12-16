reg('db',{id:'c7',t:'Chapter 7: NoSQL',en:'Chapter 7: NoSQL Databases',
src:'المصدر: ملف "1-7 Database"، سلايد 154 لين 185. جداول STUDENT و EMPLOYEE ورسومات الـ graph والـ column family (سلايد 159 و163 و167 و172 و175 و176 و180 و182 و183) صور. حلينا التمارين على جدول EMPLOYEE من عندنا لأن جدول السلايد صورة.',
body:`
<div class="box key"><b>خريطة الفصل</b>إيش NoSQL ← ليش نحتاجه ← Relational مقابل Non-relational ← SQL مقابل NoSQL ← الأنواع الأربعة: Key-Value، Document، Graph، Column store ← مقارنة نفس السيناريو بالنماذج الثلاثة.<br><b>أهم شي للامتحان:</b> تحولون جدول لـ key-value ولـ document.</div>

<h1>1. يعني إيش NoSQL؟ <span class="sl">سلايد 156</span></h1>
<p>الاسم يعني "Non SQL" أو "Non relational" أو <b>"Not only SQL"</b>. قدمه <b>Carl Strozzi سنة 1998</b> لقاعدة بيانات مبنية على ملفات. اليوم يعني مجموعة منتجات ومفاهيم لتخزين وإدارة البيانات الكبيرة.</p>

<h2>ليش NoSQL؟ <span class="sl">سلايد 157 و158</span></h2>
<ul><li>مع مواقع التواصل (Facebook و Twitter) صار الطلب كبير على إدارة بيانات ضخمة.</li><li>يحل مشاكل التخزين والإدارة والتحليل والأرشفة.</li><li><b>السرعة والمرونة (agility)</b>: لما تتغير متطلبات التطبيق يتغير نموذج البيانات.</li><li>في الـ relational الـ schema ثابت ومحدد مسبقاً، وتغييره يدوي وياخذ وقت.</li><li>الـ NoSQL <b>schema-less</b>، فيدعم التطوير المرن.</li></ul>

<h1>2. Relational مقابل Non-Relational <span class="sl">سلايد 160 و161</span></h1>
<table class="stack"><tr><th></th><th>SQL</th><th>NoSQL</th></tr>
<tr><td>النوع</td><td>Relational (جداول)</td><td>Non-relational (documents، key-value، graphs...)</td></tr>
<tr><td>البيانات</td><td>Structured</td><td>Structured أو semi-structured أو unstructured</td></tr>
<tr><td>الـ schema</td><td>محدد مسبقاً، وكل الصفوف نفس الأعمدة والأنواع</td><td>ديناميكي، أي سجل يقدر يحمل أي بيانات</td></tr>
<tr><td>أمثلة</td><td>Oracle، MySQL، MS-Access</td><td>MongoDB، HBase، Cassandra</td></tr></table>

<h1>3. أنواع NoSQL <span class="sl">سلايد 162</span></h1>
<p>أربعة: <b>Key-Value</b>، <b>Document</b>، <b>Graph</b>، <b>Column store</b>.</p>
<div class="box warn"><b>ملاحظة</b>سلايد 157 يذكر ثلاثة أنواع بس (column، key/value، document)، وسلايد 162 يذكر أربعة (يضيف graph). اعتمدوا الأربعة.</div>

<h2>أ. Key-Value <span class="sl">سلايد 164 لين 166</span></h2>
<ul><li><b>أبسط</b> نوع. كل عنصر يتخزن كـ key مع قيمته.</li><li>الـ key لازم <b>unique</b>، والاسترجاع بمطابقة الـ key بالضبط.</li><li>القيمة ممكن رقم أو نص أو بيانات معقدة.</li><li>نضيف أنواع بيانات جديدة بسهولة كأزواج جديدة.</li><li>ثلاث عمليات: <code>put(key, value)</code> و <code>get(key)</code> و <code>delete(key)</code>.</li><li>أمثلة: <b>Redis</b>، Riak، Oracle NoSQL.</li></ul>
<p>الصيغة في السلايدات: <code>Table_name:primary_key_value:attribute_name = value</code></p>
<pre><code>Student:16s143:SFName = "Ahmed"
Student:16s143:SPhone = 95214785
Student:16j7890:SFName = "Wafa"
Student:16j7890:SPhone = 99663145</code></pre>
<div class="box ex"><b>تمرين محلول (سلايد 167، الجدول صورة فهذا جدول من عندنا)</b>EMPLOYEE(EmpID, EName, Salary): (E1, Ali, 1000) و (E2, Moza, 2100)<br><code>Employee:E1:EName = "Ali"</code><br><code>Employee:E1:Salary = 1000</code><br><code>Employee:E2:EName = "Moza"</code><br><code>Employee:E2:Salary = 2100</code><br>الـ PK ما ينكتب كـ attribute لحاله، لأنه جزء من الـ key.</div>

<h2>ب. Document-oriented <span class="sl">سلايد 169 لين 171</span></h2>
<ul><li>مثل الـ key-value، بس القيمة <b>document</b> فيه بيانات structured أو semi-structured.</li><li>الـ document يوصف البيانات ويحملها: بدل ما نعرف أعمدة بأنواع، البيانات نفسها موصوفة.</li><li>حقل جديد = نضيف زوج key-value في الـ document.</li><li>أمثلة: <b>MongoDB</b>، CouchDB، DocumentDB.</li></ul>
<pre><code>{_id: "16S143", SFName: "Ahmed", Sphone: 95214785}
{_id: "16j7890", SFName: "Wafa", Sphone: 99663145}</code></pre>
<div class="box ex"><b>تمرين محلول (سلايد 172)</b>نفس جدول EMPLOYEE:<br><code>{_id: "E1", EName: "Ali", Salary: 1000}</code><br><code>{_id: "E2", EName: "Moza", Salary: 2100}</code></div>

<h2>ج. Graph <span class="sl">سلايد 174 لين 176</span></h2>
<ul><li>البيانات على شكل رسم بياني: <b>nodes</b> و <b>edges</b>.</li><li>الـ node = entity، والـ edge = العلاقة بين entity-ين.</li><li>ممتاز للشبكات الاجتماعية (منو صديق منو).</li><li>أمثلة: <b>Neo4J</b>، OrientDB، ArangoDB.</li></ul>

<h2>د. Column store <span class="sl">سلايد 181 لين 183</span></h2>
<ul><li>البيانات تتخزن في خلايا مجمعة <b>بالأعمدة</b> بدل الصفوف.</li><li><b>Key space</b> (مثل الـ schema) فيه <b>column families</b> (مثل الجداول)، وفيها rows، وفيها columns.</li><li>كل column فيه <b>name و value و timestamp</b>.</li><li>كل row ممكن عدد أعمدته يختلف عن الثاني.</li><li>أمثلة: BigTable، <b>Cassandra</b>، HBase.</li></ul>
<table class="stack"><tr><th>Relational</th><th>Column store</th></tr><tr><td>Schema</td><td>Key space</td></tr><tr><td>Table</td><td>Column family</td></tr><tr><td>Row</td><td>Row (أعمدته مختلفة)</td></tr></table>

<h1>4. نفس السيناريو في ثلاث نماذج <span class="sl">سلايد 177 لين 180</span></h1>
<p>الطالب يسجل مقرر أو أكثر، والمقرر يسجله طالب أو أكثر (M:N). نحفظ SId و SName، و CourseCode و Title، و RegDate.</p>
<p><b>Relational</b>:</p>
<pre><code>STUDENT(SId, SName)
COURSE(CourseCode, Title)
REGISTER(SId, CourseCode, RegDate)</code></pre>
<p><b>Document</b>: المقررات داخل document الطالب كـ array:</p>
<pre><code>{ SId: "16S111", SName: "Ahmed",
  Course: [ {CourseCode: "ITDB101", Title: "Introduction to Database", RegDate: "2019-11-01"},
            {CourseCode: "ITNT101", Title: "Hardware", RegDate: "2019-11-02"} ] }</code></pre>
<p><b>Graph</b>: node لكل طالب و node لكل مقرر، و edge اسمه REGISTERS عليه RegDate.</p>
<div class="box warn"><b>غلطة صغيرة في سلايد 178</b>مكتوب <code>COURSE(CourseCode,Title</code> ناقص القوس الأخير.</div>

<h1>5. الخلاصة <span class="sl">سلايد 184</span></h1>
<ul><li>NoSQL يتعامل مع structured و semi-structured و unstructured.</li><li>schema مرن يتغير بسرعة.</li><li>تطبيقه أبسط من الـ relational.</li></ul>
`,
defs:[
['NoSQL','"Not only SQL": قواعد بيانات غير علائقية للبيانات الكبيرة، قدمه Carl Strozzi 1998','سلايد 156'],
['Schema-less','ما في تركيب محدد مسبقاً، فيدعم التغيير السريع','سلايد 158'],
['Agile','لما تتغير متطلبات التطبيق يتغير نموذج البيانات معها','سلايد 158'],
['Key-Value database','أبسط نوع: كل عنصر key فريد مع قيمته','سلايد 164'],
['put / get / delete','العمليات الثلاث على قاعدة key-value','سلايد 165'],
['Document database','مثل key-value بس القيمة document فيه بيانات structured أو semi-structured','سلايد 169'],
['Document','سجل يوصف البيانات ويحملها مع بعض','سلايد 170'],
['Graph database','بيانات على شكل nodes و edges','سلايد 174'],
['Node','يمثل entity في الـ graph','سلايد 174'],
['Edge','يمثل العلاقة بين nodes','سلايد 174'],
['Column store database','بيانات مخزنة بالأعمدة بدل الصفوف','سلايد 181'],
['Key space','مثل الـ schema في الـ column store','سلايد 181'],
['Column family','مثل الجدول في الـ column store','سلايد 181']],
quiz:[
['NoSQL most commonly stands for:',['No Structured Query Language','Not only SQL','New SQL','Normalized SQL'],1,'الأشهر "Not only SQL".'],
['Who introduced the term NoSQL and when?',['Peter Chen, 1976','E. F. Codd, 1970','Carl Strozzi, 1998','Bill Gates, 2000'],2,'لقاعدة بيانات مبنية على ملفات.'],
['Why does NoSQL support agile development?',['It uses SQL','It is schema-less','It has fixed tables','It needs normalization'],1,'ما في schema ثابت.'],
['The simplest NoSQL type is:',['Graph','Document','Key-value','Column store'],2,'key وقيمته.'],
['The three operations of a key-value database are:',['select, insert, update','put, get, delete','create, alter, drop','push, pop, peek'],1,'سلايد 165.'],
['MongoDB is an example of a:',['Key-value database','Document database','Graph database','Relational database'],1,'وكذلك CouchDB.'],
['Neo4J is an example of a:',['Graph database','Column store','Key-value database','Document database'],0,'nodes و edges.'],
['In a column store, a "column family" is similar to a relational:',['Schema','Table','Row','Key'],1,'والـ key space مثل الـ schema.'],
['Each column in a column store contains:',['Only a value','A name, a value and a timestamp','A primary key','A document'],1,'سلايد 183.'],
['Which is TRUE about SQL databases?',['Dynamic schema','Pre-defined schema','Unstructured data only','No tables'],1,'كل الصفوف نفس الأعمدة.'],
['Correct key-value form for student 16s143 named Ahmed:',['16s143 = Ahmed','Student:16s143:SFName = "Ahmed"','{_id: 16s143}','SFName:Student = Ahmed'],1,'Table:PK:attribute = value.']],
recall:[
['ليش ظهر الـ NoSQL؟','مع مواقع التواصل صار في بيانات ضخمة، والـ relational schema ثابت وتغييره يدوي ياخذ وقت، والـ NoSQL schema-less ومرن.'],
['قارنوا SQL و NoSQL في ثلاث نقاط.','SQL جداول وبيانات structured و schema محدد (Oracle). NoSQL documents و key-value و graphs، بيانات structured أو semi أو unstructured، و schema ديناميكي (MongoDB).'],
['عددوا أنواع NoSQL الأربعة مع مثال لكل واحد.','Key-value (Redis)، Document (MongoDB)، Graph (Neo4J)، Column store (Cassandra).'],
['حولوا الموظف (E1, Ali, 1000) لـ key-value.','Employee:E1:EName = "Ali" و Employee:E1:Salary = 1000.'],
['حولوا نفس الموظف لـ document.','{_id: "E1", EName: "Ali", Salary: 1000}'],
['اشرحوا تركيب الـ column store.','key space (مثل schema) فيه column families (مثل جداول)، فيها rows، وكل row فيه columns لكل واحد name و value و timestamp، وعدد الأعمدة يختلف من row لـ row.'],
['كيف يتمثل تسجيل الطالب في المقررات في الـ document model؟','document للطالب فيه SId و SName و array اسمه Course، فيه لكل مقرر CourseCode و Title و RegDate.']],
sum:`<h3>Chapter 7 in English</h3><ul>
<li>NoSQL = Not only SQL / non-relational; term by Carl Strozzi (1998). Driven by big data from social media; schema-less, so it supports agile development.</li>
<li>SQL: tables, structured data, pre-defined schema (Oracle, MySQL). NoSQL: structured/semi/unstructured, dynamic schema (MongoDB, HBase, Cassandra).</li>
<li>Key-value: unique key + value; put, get, delete; Redis, Riak. Form: Table:PK:attribute = value.</li>
<li>Document: value is a self-describing document; MongoDB, CouchDB.</li>
<li>Graph: nodes (entities) and edges (relationships); Neo4J.</li>
<li>Column store: key space > column families > rows > columns (name, value, timestamp); BigTable, Cassandra, HBase.</li></ul>`});
