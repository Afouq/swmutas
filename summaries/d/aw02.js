reg('aw',{id:'c2',t:'Chapter 2: React Basics and JavaScript',en:'Chapter 2: React Basics and JavaScript Essentials',
src:'المصدر: سلايدات المادة، Chapter 2 (React 1). بعض لقطات الشاشة (شكل مشروع Vite والنتائج) ما وصلت كنص.',
body:`
<div class="box key"><b>خريطة الفصل</b>إنشاء مشروع بـ Vite ← ملفات المشروع ← JSX ← var و let و const ← الدوال و arrow functions ← الأحداث (events) ← if و switch و try ← Function components ← import و export ← المصفوفات والـ objects و JSON ← دوال النصوص والأرقام والتاريخ والمصفوفات ← destructuring و spread و ternary.</div>

<h2>2.1 إنشاء مشروع React بـ Vite <span class="sl">2.1</span></h2>
<pre><code>npm create vite@latest      # اختاروا React ثم JavaScript
cd my-app
npm install
npm run dev                 # يشغل السيرفر المحلي</code></pre>
<table class="stack"><tr><th>الملف أو المجلد</th><th>دوره</th></tr>
<tr><td>index.html</td><td>الصفحة الوحيدة، فيها div id="root"</td></tr>
<tr><td>src/main.jsx</td><td>نقطة البداية، يركّب App داخل root</td></tr>
<tr><td>src/App.jsx</td><td>الـ component الرئيسي</td></tr>
<tr><td>src/index.css</td><td>الستايل العام</td></tr>
<tr><td>src/assets</td><td>الصور والملفات</td></tr>
<tr><td>node_modules</td><td>المكتبات المنزلة (ثقيل)</td></tr></table>
<div class="box ex"><b>نسخة احتياطية للمشروع</b>احذفوا <b>node_modules</b> و <b>dist</b> قبل الضغط أو الرفع. خلوا src و public و index.html و package.json و package-lock.json و vite.config.js. ولما ترجعونه: <code>npm install</code> يرجع node_modules.</div>

<h2>2.2 JSX <span class="sl">2.2</span></h2>
<p><b>JSX</b> = كتابة شي يشبه HTML داخل JavaScript. أي تعبير JS نحطه بين <code>{ }</code>.</p>
<pre><code>const name = "Sara";
return &lt;h1&gt;Hello {name}, 2 + 3 = {2 + 3}&lt;/h1&gt;;</code></pre>
<p><b>قاعدة:</b> الـ component يرجع <b>عنصر أب واحد</b>. لو عندكم أكثر من عنصر:</p>
<ul><li>لفوهم في <code>&lt;div&gt;</code></li><li>أو Fragment: <code>&lt;&gt; ... &lt;/&gt;</code> أو <code>&lt;React.Fragment&gt;</code> (ما يضيف عنصر زيادة في الصفحة)</li><li>أو مصفوفة عناصر (كل عنصر يحتاج key)</li></ul>
<p><b>الخصائص بـ camelCase</b>: <code>className</code> بدل class، <code>tabIndex</code>، <code>onClick</code>. والصورة نستوردها:</p>
<pre><code>import logo from "./assets/logo.png";
&lt;img src={logo} alt="logo" className="w-25" /&gt;</code></pre>
<div class="box warn"><b>ملاحظة على السلايد</b>مثال المصفوفة مكتوب <code>[&lt;h1&gt;..&lt;/h1&gt; &lt;h2&gt;..&lt;/h2&gt;]</code> بدون فاصلة بين العنصرين، وهذا خطأ. الصح: <code>[&lt;h1 key="a"&gt;..&lt;/h1&gt;, &lt;h2 key="b"&gt;..&lt;/h2&gt;]</code>. وفي مثال الصورة فيه <code>);</code> زايدة.</div>
<p><b>اللي ما ينحط داخل { }</b>: object خام (مثل <code>{user}</code> لو user object، يطلع error)، و statements مثل if و for. تحطون قيمة أو تعبير بس: <code>{user.name}</code>.</p>

<h2>2.3 var و let و const <span class="sl">2.3</span></h2>
<table class="stack"><tr><th></th><th>var</th><th>let</th><th>const</th></tr>
<tr><td>النطاق (scope)</td><td>function</td><td>block</td><td>block</td></tr>
<tr><td>إعادة إسناد</td><td>نعم</td><td>نعم</td><td>لا</td></tr>
<tr><td>إعادة تعريف</td><td>نعم</td><td>لا</td><td>لا</td></tr>
<tr><td>Hoisting</td><td>يرتفع وقيمته undefined</td><td>يرتفع بس في TDZ (error لو استخدمتوه قبل التعريف)</td><td>نفس let</td></tr></table>
<p><b>القاعدة الذهبية:</b> استخدموا <b>const</b> افتراضيًا، و <b>let</b> لو القيمة بتتغير، وتجنبوا <b>var</b>. ملاحظة: const مع object أو array يمنع إعادة الإسناد بس، تقدرون تعدلون المحتوى (<code>arr.push(1)</code> يشتغل).</p>

<h2>2.4 الدوال <span class="sl">2.4</span></h2>
<pre><code>function add(a, b) { return a + b; }      // regular
const add2 = (a, b) =&gt; a + b;              // arrow مع implicit return
const sq = x =&gt; x * x;                     // باراميتر واحد بدون أقواس</code></pre>
<p>الـ arrow function لو جسمها سطر واحد بدون { } ترجع القيمة تلقائي (<b>implicit return</b>). لو حطيتوا { } لازم تكتبون return.</p>

<h2>2.5 الأحداث (Events) <span class="sl">2.5</span></h2>
<pre><code>function App() {
  const hi = () =&gt; alert("Hi");
  const greet = (n) =&gt; alert("Hi " + n);
  const show = (e) =&gt; console.log(e.target);
  return (&lt;&gt;
    &lt;button onClick={hi}&gt;1&lt;/button&gt;                 {/* بدون () */}
    &lt;button onClick={() =&gt; greet("Ali")}&gt;2&lt;/button&gt; {/* مع باراميتر */}
    &lt;button onClick={show}&gt;3&lt;/button&gt;               {/* event object */}
  &lt;/&gt;);
}</code></pre>
<div class="box warn"><b>غلطة مشهورة</b><code>onClick={hi()}</code> تشغل الدالة أول ما تنعرض الصفحة، مب لما تضغطون. مرروا اسم الدالة أو arrow.</div>

<h2>2.6 الشروط والأخطاء <span class="sl">2.6</span></h2>
<pre><code>let grade;
if (marks &gt;= 90) grade = "A";
else if (marks &gt;= 80) grade = "B";
else grade = "C";

switch (day) {
  case 1: name = "Sun"; break;
  case 2: name = "Mon"; break;
  default: name = "Other";
}

try { JSON.parse(text); }
catch (err) { console.log(err.message); }
finally { console.log("always runs"); }</code></pre>
<div class="box warn"><b>ملاحظة على السلايد</b>مثال switch يكتب <code>case (marks&lt;50):</code>. هذا ما يشتغل لأن switch يقارن marks نفسها مع true أو false، فما يطابق أي case. الصح: <code>switch (true) { case marks &lt; 50: ... }</code> أو استخدموا if و else if. وفي نفس المثال <code>default: day = "A"</code> المفروض <code>grade = "A"</code>.</div>

<h2>2.7 Function components <span class="sl">2.7</span></h2>
<ul><li>الاسم يبدأ <b>بحرف كبير</b> (Header مب header).</li><li>ترجع JSX.</li><li>نصدرها <code>export default</code> ونستخدمها كوسم <code>&lt;Header /&gt;</code>.</li></ul>
<pre><code>// Header.jsx
export default function Header() {
  return &lt;h1&gt;UTAS Portal&lt;/h1&gt;;
}
// App.jsx
import Header from "./Header";
function App() { return (&lt;&gt;&lt;Header /&gt;&lt;Footer /&gt;&lt;/&gt;); }</code></pre>
<p><b>شجرة الـ components</b> في مثال السلايد: App فيه Header و Login و Banner و Mission و Sections و Footer.</p>

<h2>2.8 Modules: named و default <span class="sl">2.8</span></h2>
<table class="stack"><tr><th>Named export</th><th>Default export</th></tr>
<tr><td>أكثر من واحد في الملف</td><td>واحد بس في الملف</td></tr>
<tr><td><code>export const PI = 3.14159;</code></td><td><code>export default function product(a,b){}</code></td></tr>
<tr><td>تستوردونه بنفس الاسم بين { }</td><td>تستوردونه بأي اسم بدون { }</td></tr></table>
<pre><code>import product, { PI, sum } from "./myFunctions.jsx";</code></pre>
<div class="box warn"><b>ملاحظة على السلايد</b>السلايد يكتب <code>import {PI, sum}, product from ...</code>، وهذا ترتيب غلط ويطلع syntax error. الـ default يجي أول: <code>import product, { PI, sum } from ...</code>. وقيمة PI في السلايد 3.4159، الصح 3.14159.</div>

<h2>2.9 المصفوفات والـ objects و JSON <span class="sl">2.9</span></h2>
<pre><code>const names = ["Ali", "Sara", "Huda"];
names[0];        // "Ali"
const student = { name: "Sara", age: 20, major: "IT" };
student.name;    // "Sara"
const list = [ {id:1, name:"Ali"}, {id:2, name:"Sara"} ];  // array of objects
JSON.stringify(student);  // object ← نص
JSON.parse('{"a":1}');    // نص ← object</code></pre>
<div class="box warn"><b>ملاحظة على السلايد</b>في مثال الوصول للعناصر ينتقل من names[1] إلى names[3] ويقفز index 2.</div>

<h2>2.10 دوال جاهزة <span class="sl">2.10</span></h2>
<table class="stack"><tr><th>النوع</th><th>الدوال</th></tr>
<tr><td>String</td><td><code>toUpperCase()</code>، <code>toLowerCase()</code>، <code>trim()</code> يشيل المسافات من الأطراف</td></tr>
<tr><td>Number</td><td><code>Number("5")</code>، <code>parseInt("12.7")</code> = 12، <code>parseFloat("12.7")</code> = 12.7، <code>isNaN(x)</code>، <code>(3.14159).toFixed(2)</code> = "3.14" (نص)</td></tr>
<tr><td>Date</td><td><code>Date.now()</code>، <code>d.getDate()</code>، <code>d.getMonth()</code> <b>من 0 إلى 11</b> (يناير = 0)، <code>d.getFullYear()</code></td></tr>
<tr><td>Array</td><td><code>push</code> يضيف آخر، <code>pop</code> يشيل الأخير، <code>find</code> أول عنصر يحقق الشرط، <code>length</code>، <code>sort</code>، <code>map</code> يرجع مصفوفة جديدة</td></tr></table>
<pre><code>const nums = [3, 1, 2];
nums.map(n =&gt; n * 2);          // [6, 2, 4]
nums.find(n =&gt; n &gt; 1);         // 3
list.map(s =&gt; &lt;li key={s.id}&gt;{s.name}&lt;/li&gt;)   // عرض قائمة في React</code></pre>

<h2>2.11 Destructuring و Spread و Ternary <span class="sl">2.11</span></h2>
<pre><code>const { name, age } = student;        // object destructuring
const [first, second] = names;        // array destructuring
const more = [...names, "Mona"];      // spread نسخ ودمج
const settings = { ...defaults, theme: "dark" };  // الأخير يغلب
const msg = age &gt;= 18 ? "Adult" : "Minor";       // ternary</code></pre>
<table class="stack"><tr><th>if/else</th><th>Ternary</th></tr>
<tr><td>statement، ينفع لأكثر من سطر</td><td>تعبير يرجع قيمة، ينفع داخل JSX { }</td></tr></table>
<div class="box warn"><b>ملاحظة على السلايد</b>في مثال destructuring العمر 17 بس التعليق يقول 25. وفي مثال spread القيمة notifications = true بس التعليق يقول false. صدقوا الكود مب التعليق.</div>
`,
defs:[
['Vite','A fast build tool used to create and run React projects (npm create vite@latest).','2.1'],
['main.jsx','Entry file that renders App into the root element.','2.1'],
['node_modules','Folder of installed packages; delete before backup, restore with npm install.','2.1'],
['JSX','A syntax extension that lets you write HTML-like markup inside JavaScript; expressions go inside { }.','2.2'],
['Fragment','<> </> or React.Fragment; groups elements without adding an extra DOM node.','2.2'],
['className','JSX attribute used instead of class (camelCase attributes).','2.2'],
['let','Block-scoped variable that can be reassigned but not redeclared.','2.3'],
['const','Block-scoped variable that cannot be reassigned.','2.3'],
['Hoisting','Declarations are moved to the top of scope; var becomes undefined, let/const are in the TDZ.','2.3'],
['TDZ','Temporal Dead Zone: accessing let/const before declaration throws an error.','2.3'],
['Arrow function','Short function syntax (a, b) => a + b with implicit return for single expressions.','2.4'],
['Event object','The object passed to an event handler, e.g. e.target.','2.5'],
['Function component','A JavaScript function with a capitalised name that returns JSX.','2.7'],
['Named export','Several per file; imported with the same name inside { }.','2.8'],
['Default export','One per file; imported with any name without { }.','2.8'],
['JSON','Text format for data; JSON.stringify and JSON.parse convert to and from objects.','2.9'],
['map()','Array method that returns a new array by applying a function to each element.','2.10'],
['Destructuring','Unpacking values from objects or arrays into variables.','2.11'],
['Spread operator','... copies or merges arrays and objects.','2.11'],
['Ternary operator','condition ? a : b; an expression usable inside JSX.','2.11']],
quiz:[
['Command to create a new React project with Vite:',['npm start vite','npm create vite@latest','node new react','npx vite-react'],1,'npm create vite@latest.'],
['Which folders do you delete before backing up a project?',['src and public','node_modules and dist','index.html','package.json'],1,'ترجع بـ npm install.'],
['In JSX, JavaScript expressions are written inside:',['( )','[ ]','{ }','< >'],2,'الأقواس المعقوفة.'],
['Which attribute replaces class in JSX?',['class','className','cssClass','styleClass'],1,'camelCase.'],
['Which wrapper groups elements without adding a DOM node?',['div','span','Fragment <> </>','section'],2,'Fragment.'],
['Which keyword cannot be reassigned?',['var','let','const','all of them'],2,'const.'],
['Using let before its declaration gives:',['undefined','0','ReferenceError (TDZ)','null'],2,'Temporal Dead Zone.'],
['var is scoped to the:',['block','function','file only','loop only'],1,'function scope.'],
['What does const sq = x => x * x return for sq(4)?',['8','16','undefined','x*x'],1,'implicit return.'],
['onClick={hi()} will:',['Run hi on click','Run hi immediately during render','Throw nothing','Pass the event'],1,'مرروا hi بدون ().'],
['How do you pass an argument to a click handler?',['onClick={greet("Ali")}','onClick={() => greet("Ali")}','onClick="greet(Ali)"','onClick={greet, "Ali"}'],1,'arrow function.'],
['A React component name must:',['Be lowercase','Start with a capital letter','End with Comp','Contain a dash'],1,'حرف كبير.'],
['Correct import of a default and two named exports:',['import {PI, sum}, product from "./f"','import product, { PI, sum } from "./f"','import { product, PI, sum } default from "./f"','import product { PI, sum } from "./f"'],1,'الـ default أول.'],
['How many default exports can a file have?',['None','One','Two','Unlimited'],1,'واحد.'],
['new Date(2026, 0, 5).getMonth() returns:',['1','0','5','January'],1,'الشهور من 0.'],
['parseInt("12.7") returns:',['12.7','13','12','NaN'],2,'يقطع العشري.'],
['(3.14159).toFixed(2) returns:',['3.14 as a number','"3.14" as a string','3','"3.1416"'],1,'toFixed يرجع نص.'],
['[3,1,2].map(n => n * 2) returns:',['[6,2,4]','12','[3,1,2]','6'],0,'مصفوفة جديدة.'],
['[3,1,2].find(n => n > 1) returns:',['[3,2]','3','2','true'],1,'أول عنصر يحقق.'],
['const { name } = student; is an example of:',['Spread','Destructuring','Hoisting','JSON'],1,'destructuring.'],
['{ ...a, theme: "dark" } when a.theme is "light" gives theme:',['"light"','"dark"','undefined','both'],1,'الأخير يغلب.'],
['Why does switch(marks){ case (marks<50): } fail?',['switch needs strings','marks is compared to true/false','case cannot have brackets','break is missing'],1,'استخدموا switch(true) أو if.'],
['JSON.stringify(obj) returns:',['An object','A string','An array','A number'],1,'نص JSON.']],
recall:[
['خطوات إنشاء مشروع React بـ Vite؟','npm create vite@latest ثم React و JavaScript، بعدين npm install و npm run dev.'],
['وش تحذفون قبل نسخة المشروع وكيف ترجعونه؟','node_modules و dist، وترجعونه بـ npm install.'],
['ثلاث طرق ترجعون فيها أكثر من عنصر من component؟','div، أو Fragment، أو مصفوفة عناصر مع key.'],
['الفرق بين var و let و const؟','var function scope ويتعرف مرة ثانية، let block ويتغير، const block وما يتغير.'],
['وش هو TDZ؟','استخدام let أو const قبل تعريفها يطلع error.'],
['ليش onClick={hi()} غلط؟','لأنها تشغل الدالة وقت العرض، مب وقت الضغط.'],
['الفرق بين named و default export؟','Named أكثر من واحد وتستورد بالاسم بين { }، default واحد وتستورد بأي اسم.'],
['getMonth() ترجع وش ليناير؟','0.'],
['الفرق بين parseInt و parseFloat؟','parseInt يرجع عدد صحيح، parseFloat يحتفظ بالعشري.'],
['وش يسوي map في React؟','يحول مصفوفة بيانات إلى عناصر JSX، كل عنصر مع key.'],
['متى تستخدمون ternary بدل if؟','داخل JSX لأنه تعبير يرجع قيمة.']],
sum:`<ul>
<li>Create a project with npm create vite@latest (React, JavaScript), then npm install and npm run dev. Key files: index.html, main.jsx, App.jsx, index.css, assets. Back up without node_modules and dist; restore with npm install.</li>
<li>JSX puts HTML-like markup in JavaScript; expressions go in { }. Return one parent: div, Fragment or an array with keys. Use camelCase attributes such as className and onClick.</li>
<li>Prefer const, use let when the value changes, avoid var. let/const are block-scoped and sit in the TDZ before declaration.</li>
<li>Arrow functions give short syntax and implicit return. Pass handlers as onClick={fn}; use an arrow to pass arguments; handlers receive the event object.</li>
<li>Function components start with a capital letter, return JSX and are exported. Named exports use { }; the default export comes first in an import.</li>
<li>Arrays, objects, arrays of objects and JSON (stringify/parse). Useful methods: toUpperCase, trim, parseInt, parseFloat, toFixed, getMonth (0–11), push, pop, find, sort, map.</li>
<li>Destructuring unpacks values, spread copies and merges, ternary is an expression for JSX.</li></ul>`});
