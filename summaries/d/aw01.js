reg('aw',{id:'c1',t:'Chapter 1: Introduction to MERN Stack and Setup',en:'Chapter 1: Introduction to MERN Stack and Setup',
src:'المصدر: سلايدات المادة، Chapter 1 (Introduction to MERN & Setup). صور السلايدات (رسم الطلب والرد، وأمر التحقق من Node) ما وصلت كنص، فشرحناها من العناوين.',
body:`
<div class="box key"><b>خريطة الفصل</b>Client-Server ← Front-end و Back-end ← Tech stack ← MERN (MongoDB، Express، React، Node) ← تجهيز VS Code و Node و npm ← Virtual DOM ← HTML و CSS وطرق الستايل الثلاث.<br>أكثر شي يجي: <b>وش كل حرف في MERN</b>، و<b>ليش Virtual DOM أسرع</b> (diffing و reconciliation)، و<b>الفرق بين front-end و back-end</b>.</div>

<h2>1.1 Web application architecture و Client-Server <span class="sl">1.1</span></h2>
<p><b>Web application architecture</b> = الطريقة اللي تتواصل فيها أجزاء التطبيق، يعني كيف الـ client يتصل بالـ server.</p>
<p><b>Client-server architecture</b>: الـ client (المتصفح أو تطبيق الجوال) <b>يطلب (request)</b>، والـ server المركزي <b>يعالج ويرد (response)</b>.</p>
<div class="box ex"><b>مثال من الحياة</b>تكتبون رابط الموقع ← المتصفح يرسل طلب للسيرفر ← السيرفر يجيب البيانات من قاعدة البيانات ← يرجع صفحة أو JSON ← المتصفح يعرضها.</div>

<h2>Front-end و Back-end <span class="sl">1.1</span></h2>
<table class="stack"><tr><th>Front-end (client-side)</th><th>Back-end (server-side)</th></tr>
<tr><td>واجهة الموقع اللي المستخدم يشوفها ويتعامل معها</td><td>السيرفر وقواعد البيانات اللي توصل المعلومات</td></tr>
<tr><td>الشكل والتصميم والـ UI والـ debugging</td><td>المنطق والتخزين والـ APIs</td></tr>
<tr><td>HTML، CSS، JavaScript، React</td><td>Node.js، Express، قواعد بيانات مثل MongoDB</td></tr></table>

<h2>1.2 Tech stack <span class="sl">1.2</span></h2>
<p><b>Tech stack</b> (أو solutions stack) = مجموعة التقنيات اللي تبني وتشغل التطبيق: لغات برمجة، frameworks، قاعدة بيانات، أدوات front-end و back-end، وتطبيقات متصلة بـ APIs. أمثلة: MERN، MEAN (Angular بدل React)، LAMP.</p>

<h2>1.3 MERN Stack <span class="sl">1.3</span></h2>
<table class="stack"><tr><th>الحرف</th><th>التقنية</th><th>دورها</th></tr>
<tr><td><b>M</b></td><td>MongoDB</td><td>قاعدة بيانات NoSQL من نوع document، تخزن البيانات بشكل يشبه JSON (اسمه <b>BSON</b>)، سريعة وسهلة التوسع</td></tr>
<tr><td><b>E</b></td><td>Express.js</td><td>framework خفيف ومرن فوق Node لبناء REST APIs و web servers</td></tr>
<tr><td><b>R</b></td><td>React.js</td><td>مكتبة front-end من Meta، declarative و component-based، لبناء واجهات سريعة وتفاعلية</td></tr>
<tr><td><b>N</b></td><td>Node.js</td><td>runtime يشغل JavaScript برا المتصفح، مبني على محرك V8 حق Chrome</td></tr></table>
<p>الميزة الكبيرة: <b>JavaScript في كل الطبقات</b> (الواجهة والسيرفر)، والبيانات تمشي بصيغة JSON من أول لين آخر.</p>
<div class="box warn"><b>ملاحظة على السلايد</b>السلايد يقول "MERN stack is a web development framework". الأدق إنه <b>stack</b> (مجموعة تقنيات)، وفيه framework واحد بس (Express)، و React مكتبة (library) مب framework.</div>

<h2>1.4 إلى 1.6 تجهيز البيئة <span class="sl">1.4</span></h2>
<p><b>VS Code</b>: محرر خفيف من Microsoft، يشتغل على Windows و macOS و Linux، يدعم HTML و CSS و JS و TypeScript، فيه terminal مدمج لأوامر Node و npm، ودعم Git، وإضافات كثيرة.</p>
<p><b>الإضافات</b>: Ctrl + Shift + X ← ابحثوا (مثل Prettier أو Thunder Client) ← Install.</p>
<p><b>Node.js و npm</b>: نزلوا نسخة <b>LTS</b> (Long Term Support) من موقع Node، ثبتوها بالإعدادات العادية، و<b>npm ينزل معها تلقائي</b>. تتأكدون من الترمنال:</p>
<pre><code>node -v    # يطلع رقم نسخة Node
npm -v     # يطلع رقم نسخة npm</code></pre>

<h2>1.7 Virtual DOM <span class="sl">1.7</span></h2>
<p><b>DOM</b> = الشجرة اللي يبنيها المتصفح من عناصر HTML. أي تغيير مباشر فيها يخلي المتصفح يعيد حساب الـ layout والستايل ويرسم من جديد (reflow و repaint)، وهذا بطيء. مثل إنكم تهدون جدار طوب كامل عشان تبدلون طوبة وحدة.</p>
<p><b>Virtual DOM</b> = نسخة خفيفة من الـ DOM في الذاكرة (RAM) مبنية من objects عادية في JavaScript. تعديلها ما يكلف شي لأنها ما ترسم على الشاشة. مثل المخطط (blueprint): تمسحون غرفة بالقلم في ثانيتين بدل لا تهدونها في البيت.</p>
<ol><li>الـ state تتغير ← React يبني Virtual DOM جديد.</li>
<li><b>Diffing</b>: يقارن الجديد بالنسخة السابقة.</li>
<li><b>Reconciliation</b>: يحدث في الـ DOM الحقيقي <b>بس</b> العناصر اللي تغيرت.</li></ol>
<table class="stack"><tr><th></th><th>Real DOM</th><th>Virtual DOM</th></tr>
<tr><td>السرعة</td><td>أبطأ (reflow و repaint)</td><td>أسرع (مقارنة في الذاكرة)</td></tr>
<tr><td>التعديل</td><td>مباشر ومكلف</td><td>دفعة وحدة للعناصر المتغيرة بس</td></tr>
<tr><td>الذاكرة</td><td>أثقل</td><td>objects خفيفة</td></tr></table>

<h2>1.8 HTML و CSS وطرق الستايل <span class="sl">1.8</span></h2>
<p><b>HTML</b> = الهيكل والمحتوى (عناوين، روابط، صور، وسوم semantic). <b>CSS</b> = الشكل (ألوان، خطوط، تخطيط responsive، حركات). الاثنين مع بعض يفصلون المحتوى عن التصميم.</p>
<table class="stack"><tr><th>الطريقة</th><th>وين</th><th>مثال</th></tr>
<tr><td><b>Inline</b></td><td>داخل الوسم نفسه بـ style</td><td><code>&lt;p style="color:red"&gt;Hi&lt;/p&gt;</code></td></tr>
<tr><td><b>Internal</b></td><td>داخل &lt;style&gt; في الـ head</td><td><code>&lt;style&gt; p { color: red; } &lt;/style&gt;</code></td></tr>
<tr><td><b>External</b></td><td>ملف .css منفصل نربطه</td><td><code>&lt;link rel="stylesheet" href="style.css"&gt;</code></td></tr></table>
<p>الأولوية عادةً: inline أقوى، بعدين internal و external حسب الترتيب. والـ external أحسن للمشاريع لأنه يتكرر استخدامه في كل الصفحات.</p>
`,
defs:[
['Web application architecture','The way application components communicate, i.e. how the client and server are connected.','1.1'],
['Client-server architecture','Clients request resources or services; central servers process the requests and return results.','1.1'],
['Front-end','Client-side development: the look, design and user interface that users interact with.','1.1'],
['Back-end','Server-side development: the server system and databases that deliver the information.','1.1'],
['Tech stack','The combination of languages, frameworks, database and tools used to build and run an application.','1.2'],
['MERN','MongoDB, Express.js, React.js and Node.js.','1.3'],
['MongoDB','A NoSQL document database storing JSON-like (BSON) documents.','1.3'],
['Express.js','A minimal Node.js web framework for building REST APIs and web servers.','1.3'],
['React.js','A declarative, component-based front-end library by Meta.','1.3'],
['Node.js','A JavaScript runtime built on Chrome V8 that runs JavaScript outside the browser.','1.3'],
['npm','Node Package Manager; installed with Node.js and used to install packages.','1.5'],
['DOM','The tree-like structure the browser builds from HTML elements.','1.7'],
['Virtual DOM','A lightweight in-memory copy of the real DOM made of JavaScript objects.','1.7'],
['Diffing','Comparing the new Virtual DOM with the previous snapshot.','1.7'],
['Reconciliation','Updating only the real DOM nodes that actually changed.','1.7']],
quiz:[
['In MERN, which part runs JavaScript outside the browser?',['MongoDB','Express','React','Node.js'],3,'Node runtime مبني على V8.'],
['Which MERN part builds REST APIs on top of Node?',['React','Express.js','MongoDB','Vite'],1,'Express framework للسيرفر.'],
['MongoDB stores data as:',['Tables of rows','JSON-like BSON documents','XML files','Spreadsheets'],1,'Document database.'],
['Front-end development is also called:',['Server-side','Client-side','Database-side','Network-side'],1,'اللي يشوفه المستخدم.'],
['Why is updating the real DOM directly slow?',['It uses too much disk','The browser recalculates layout and repaints','It needs the internet','It deletes data'],1,'reflow و repaint.'],
['What does React do in reconciliation?',['Rebuilds the whole page','Updates only the nodes that changed','Deletes the Virtual DOM','Reloads the browser'],1,'بس العناصر المتغيرة.'],
['Comparing the new Virtual DOM with the previous one is called:',['Hoisting','Diffing','Routing','Bundling'],1,'Diffing.'],
['Which Node.js version should you download?',['Nightly','LTS','Beta','Any old one'],1,'Long Term Support.'],
['Shortcut to open the VS Code Extensions panel:',['Ctrl + Shift + X','Ctrl + S','Ctrl + Z','Alt + F4'],0,'Ctrl + Shift + X.'],
['CSS written in a separate .css file linked to the page is:',['Inline','Internal','External','Embedded JS'],2,'External stylesheet.'],
['npm is installed:',['Separately from GitHub','Automatically with Node.js','With VS Code','With React only'],1,'ينزل مع Node.']],
recall:[
['وش هو client-server architecture؟','الـ client يطلب، والـ server يعالج ويرد.'],
['الفرق بين front-end و back-end؟','Front-end الواجهة اللي يشوفها المستخدم، back-end السيرفر وقاعدة البيانات.'],
['وش هو tech stack؟','مجموعة التقنيات اللي تبني وتشغل التطبيق.'],
['وش كل حرف في MERN ودوره؟','MongoDB قاعدة بيانات documents، Express للـ APIs، React للواجهة، Node يشغل JS برا المتصفح.'],
['كيف تتأكدون إن Node و npm مثبتين؟','node -v و npm -v في الترمنال.'],
['ليش تعديل الـ DOM مباشرة بطيء؟','لأن المتصفح يعيد الـ layout والرسم.'],
['اشرحوا Virtual DOM بالخطوات.','نسخة في الذاكرة ← diffing مع السابقة ← reconciliation للمتغير بس.'],
['طرق الستايل الثلاث؟','Inline داخل الوسم، Internal في style، External ملف css.']],
sum:`<ul>
<li>Web application architecture defines how client and server communicate. Clients request; servers process and respond.</li>
<li>Front-end (client-side) is the user interface; back-end (server-side) is the server and database.</li>
<li>A tech stack combines languages, frameworks, database and tools. MERN = MongoDB (NoSQL document DB, BSON), Express.js (Node web framework, REST APIs), React.js (component-based UI library by Meta), Node.js (JavaScript runtime on V8).</li>
<li>Setup: VS Code (extensions with Ctrl + Shift + X, integrated terminal), Node.js LTS with npm; verify with node -v and npm -v.</li>
<li>Real DOM updates are slow (reflow/repaint). React's Virtual DOM is an in-memory copy; diffing finds changes and reconciliation updates only changed nodes.</li>
<li>HTML gives structure; CSS gives style. CSS can be inline, internal (style tag) or external (.css file).</li></ul>`});
