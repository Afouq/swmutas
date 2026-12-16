reg('aw',{id:'c5',t:'Lesson 5: MongoDB',en:'Lesson 5: Introduction to MongoDB',
src:'المصدر: سلايدات المادة، Lesson 5 (MongoDB). صور واجهة Atlas ما وصلت كنص.',
body:`
<div class="box key"><b>خريطة الدرس</b>NoSQL ← أنواعه الأربعة ← MongoDB: database و collection و document ← مقارنة مع RDBMS ← الـ _id (12 بايت) ← المميزات ← Atlas ← CRUD ← كيف React يكلم MongoDB.</div>

<h2>5.1 NoSQL <span class="sl">5.1</span></h2>
<p><b>NoSQL</b> = قواعد بيانات مب جداول علائقية. مميزاتها: <b>flexible schema</b> (كل document ممكن يختلف في الحقول)، و<b>horizontal scaling</b> (نزيد سيرفرات بدل لا نكبر سيرفر واحد)، وسرعة مع البيانات الكبيرة.</p>
<table class="stack"><tr><th>النوع</th><th>الفكرة</th><th>مثال</th></tr>
<tr><td>Document</td><td>documents شبه JSON</td><td>MongoDB</td></tr>
<tr><td>Key-value</td><td>مفتاح وقيمة</td><td>Redis</td></tr>
<tr><td>Wide-column</td><td>أعمدة مرنة لكل صف</td><td>Cassandra</td></tr>
<tr><td>Graph</td><td>عقد وعلاقات</td><td>Neo4j</td></tr></table>

<h2>5.2 مكونات MongoDB <span class="sl">5.2</span></h2>
<p><b>Database</b> فيها ← <b>Collections</b> فيها ← <b>Documents</b> (بصيغة BSON، تشبه JSON).</p>
<pre><code>{
  "_id": ObjectId("..."),
  "name": "Sara",
  "major": "Software Engineering",
  "courses": ["CSSE3101", "CSDS3202"],
  "address": { "city": "Muscat" }
}</code></pre>
<p>لاحظوا: الـ document يقدر يحتوي <b>مصفوفات</b> و <b>documents متداخلة</b> (embedded)، وهذا شي ما تقدرون تسوونه في جدول عادي بدون جداول إضافية.</p>

<h2>5.3 مقارنة مع RDBMS <span class="sl">5.3</span></h2>
<table class="stack"><tr><th>RDBMS</th><th>MongoDB</th></tr>
<tr><td>Database</td><td>Database</td></tr>
<tr><td>Table</td><td>Collection</td></tr>
<tr><td>Row (tuple)</td><td>Document</td></tr>
<tr><td>Column</td><td>Field</td></tr>
<tr><td>Join</td><td>Embedded documents أو references</td></tr>
<tr><td>Primary key</td><td>_id (يتولد تلقائي)</td></tr></table>

<h2>5.4 الـ _id (ObjectId) <span class="sl">5.4</span></h2>
<p>كل document له <b>_id</b> فريد، لو ما حددتوه MongoDB يولده. طوله <b>12 بايت</b>:</p>
<table class="stack"><tr><th>البايتات</th><th>المحتوى</th></tr>
<tr><td>4</td><td>Timestamp (وقت الإنشاء بالثواني)</td></tr>
<tr><td>3</td><td>Machine identifier</td></tr>
<tr><td>2</td><td>Process id</td></tr>
<tr><td>3</td><td>Counter (عداد يبدأ من رقم عشوائي)</td></tr></table>
<div class="box ex"><b>للحفظ</b>4 + 3 + 2 + 3 = 12. ولأن أوله timestamp، تقدرون تعرفون متى انضاف الـ document من الـ _id.</div>
<p>النسخ الأحدث من MongoDB تخلي الـ 5 بايت الوسطانية قيمة عشوائية بدل machine و process، بس للاختبار احفظوا تقسيم السلايد.</p>

<h2>5.5 مميزات MongoDB <span class="sl">5.5</span></h2>
<ul><li>Schema مرن: نضيف حقول بدون تعديل هيكل.</li>
<li>Documents شبه JSON، فتمشي طبيعي مع JavaScript و Node.</li>
<li>سرعة: البيانات المرتبطة مخزنة مع بعض، فنحتاج joins أقل.</li>
<li>Horizontal scaling (sharding) و replication للتوفر العالي.</li>
<li>Indexing و query language قوية.</li></ul>

<h2>5.6 MongoDB Atlas <span class="sl">5.6</span></h2>
<p><b>Atlas</b> = MongoDB كخدمة على السحابة (cloud). تسوون cluster، مستخدم لقاعدة البيانات، تسمحون لعنوان الـ IP، وتاخذون <b>connection string</b> تحطونه في السيرفر.</p>

<h2>5.7 CRUD <span class="sl">5.7</span></h2>
<pre><code>db.students.insertOne({ name: "Sara", gpa: 3.2 })        // Create
db.students.find({ gpa: { $gt: 3 } })                      // Read
db.students.updateOne({ name: "Sara" }, { $set: { gpa: 3.5 } })   // Update
db.students.deleteOne({ name: "Sara" })                    // Delete</code></pre>
<p>فيه نسخ Many: insertMany و updateMany و deleteMany، و findOne يرجع أول واحد بس.</p>

<h2>5.8 كيف React يوصل لـ MongoDB <span class="sl">5.8</span></h2>
<p><b>React</b> (المتصفح) ← طلب HTTP بـ Axios ← <b>Express على Node</b> (السيرفر، فيه الـ API) ← <b>MongoDB Atlas</b>. ثم الرد يرجع JSON بنفس الطريق.</p>
<div class="box warn"><b>ليش ما يكلم React قاعدة البيانات مباشرة؟</b>لأن الـ connection string وكلمة المرور لازم يكونون في السيرفر بس. لو حطيتوهم في كود React أي أحد يفتح المتصفح يشوفهم.</div>
<p>التمرين العملي في السلايد: مشروع بسيط يضيف طلاب ويعرضهم بهذا المسار.</p>
`,
defs:[
['NoSQL','Non-relational databases with flexible schemas and horizontal scaling.','5.1'],
['Flexible schema','Documents in the same collection can have different fields.','5.1'],
['Horizontal scaling','Adding more servers instead of a bigger server.','5.1'],
['Document database','NoSQL type storing JSON-like documents, e.g. MongoDB.','5.1'],
['Key-value store','NoSQL type storing pairs of keys and values, e.g. Redis.','5.1'],
['Wide-column store','NoSQL type with flexible columns per row, e.g. Cassandra.','5.1'],
['Graph database','NoSQL type storing nodes and relationships, e.g. Neo4j.','5.1'],
['Collection','Group of documents; equivalent of a table.','5.2'],
['Document','A record in BSON (JSON-like) format; equivalent of a row.','5.2'],
['BSON','Binary JSON, the storage format used by MongoDB.','5.2'],
['Field','A key in a document; equivalent of a column.','5.3'],
['Embedded document','A document nested inside another, replacing a join.','5.3'],
['_id / ObjectId','Unique 12-byte identifier: 4 timestamp, 3 machine, 2 process id, 3 counter.','5.4'],
['MongoDB Atlas','Cloud-hosted MongoDB service.','5.6'],
['CRUD','Create, Read, Update, Delete: insertOne, find, updateOne, deleteOne.','5.7']],
quiz:[
['Which is an advantage of NoSQL?',['Fixed schema','Flexible schema','Only vertical scaling','No queries'],1,'flexible schema.'],
['MongoDB is which NoSQL type?',['Key-value','Graph','Document','Wide-column'],2,'document.'],
['A MongoDB collection corresponds to an RDBMS:',['Row','Column','Table','Join'],2,'table.'],
['A MongoDB document corresponds to an RDBMS:',['Row','Table','Database','Key'],0,'row.'],
['A field corresponds to:',['Table','Column','Row','Index'],1,'column.'],
['What replaces joins in MongoDB?',['Triggers','Embedded documents or references','Views','Stored procedures'],1,'embedded أو references.'],
['How many bytes is an ObjectId?',['8','12','16','24'],1,'12.'],
['The first 4 bytes of an ObjectId hold:',['Counter','Machine id','Timestamp','Process id'],2,'timestamp.'],
['Which byte split matches the slides?',['4,3,2,3','3,3,3,3','4,4,2,2','2,4,3,3'],0,'4+3+2+3.'],
['Redis is an example of:',['Document','Key-value','Graph','Wide-column'],1,'key-value.'],
['Neo4j is an example of:',['Graph','Document','Key-value','Relational'],0,'graph.'],
['MongoDB Atlas is:',['A React library','A cloud MongoDB service','A CSS framework','A Node version'],1,'cloud.'],
['Which command reads documents?',['insertOne','find','updateOne','deleteOne'],1,'find.'],
['updateOne uses which operator to change a field?',['$get','$set','$put','$change'],1,'$set.'],
['Correct MERN data path:',['React → MongoDB directly','React → Express/Node → MongoDB','MongoDB → React → Node','Node → React → MongoDB'],1,'السيرفر في النص.'],
['Why should React not connect to MongoDB directly?',['React cannot send HTTP','The connection string would be exposed in the browser','MongoDB blocks JSON','It is slower to type'],1,'أمان.']],
recall:[
['ميزتين لـ NoSQL؟','flexible schema و horizontal scaling.'],
['أنواع NoSQL الأربعة مع مثال؟','Document (MongoDB)، Key-value (Redis)، Wide-column (Cassandra)، Graph (Neo4j).'],
['ترتيب مكونات MongoDB؟','Database ← Collection ← Document.'],
['قابلوا RDBMS مع MongoDB.','Table = collection، row = document، column = field، join = embedded أو reference، PK = _id.'],
['تقسيم الـ ObjectId؟','12 بايت: 4 timestamp، 3 machine، 2 process، 3 counter.'],
['وش هو Atlas؟','MongoDB على السحابة.'],
['أوامر CRUD؟','insertOne، find، updateOne مع $set، deleteOne.'],
['مسار البيانات من React لـ MongoDB؟','React بـ Axios ← Express على Node ← Atlas.']],
sum:`<ul>
<li>NoSQL databases offer flexible schemas and horizontal scaling. Four types: document (MongoDB), key-value, wide-column, graph.</li>
<li>MongoDB structure: database → collection → document (BSON). Documents can hold arrays and embedded documents.</li>
<li>RDBMS mapping: table → collection, row → document, column → field, join → embedded/references, primary key → _id.</li>
<li>_id is a 12-byte ObjectId: 4 bytes timestamp, 3 machine, 2 process id, 3 counter.</li>
<li>Advantages: flexible schema, JSON-like data, fewer joins, scaling and replication, indexing.</li>
<li>Atlas is cloud MongoDB. CRUD: insertOne, find, updateOne ($set), deleteOne, plus Many versions.</li>
<li>MERN data path: React (Axios) → Express/Node API → MongoDB Atlas; keep the connection string on the server.</li></ul>`});
