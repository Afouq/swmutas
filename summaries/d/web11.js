reg('web',{id:'c11',t:'الشابتر 11: مقدمة في JavaScript',en:'Chapter 11: Introduction to JavaScript',
src:'المصدر: سلايدات Chapter 11_updated (25 سلايد). أمثلة سلايد 14 إلى 16 صور، قريتها ونقلتها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
شنو JavaScript وليش ← وين نحطها ← document.write ← المتغيرات وأنواع البيانات ← العمليات الحسابية وعملية + ← صناديق popup (alert, confirm, prompt) ← if و if...else ← إخفاء السكربت والتعليقات.</div>
<div class="box warn"><b>ملاحظة على المحتوى</b>قائمة سلايد 2 فيها "JavaScript HTML DOM Elements" و"Changing HTML Style"، بس <b>ما فيه ولا سلايد</b> لهم في الملف. فما شرحتهم هنا؛ لو الدكتورة شرحتهم في المحاضرة، تأكدوا منها.</div>

<h1>11.1 شنو JavaScript؟ <span class="sl">سلايد 3 و4</span></h1>
<ul><li><b>لغة سكربت (scripting language)</b> = لغة برمجة خفيفة (lightweight).</li>
<li><b>Object-based</b>: كثير من مكوناتها هي نفسها objects.</li>
<li>انصممت عشان تضيف <b>تفاعل (interactivity)</b> لصفحات HTML.</li>
<li><b>أي أحد يستخدمها بدون شراء رخصة (license)</b>.</li></ul>
<p><b>استخداماتها في الصفحات:</b></p>
<ol><li>تضيف عناصر ديناميكية للصفحة (<b>DHTML</b>).</li><li>تتفاعل مع <b>الأحداث events</b>.</li><li>تقرا وتكتب عناصر HTML.</li><li><b>تتحقق (validate)</b> من بيانات النموذج.</li><li>تعرف نوع متصفح الزائر.</li><li>تسوي <b>cookies</b>.</li></ol>
<div class="box ex"><b>تشبيه 🔸</b>HTML = هيكل البيت (الجدران)، CSS = الصبغ والديكور، JavaScript = الكهرباء: الأزرار اللي لما تضغطونها يصير شي.</div>

<h1>11.2 كيف تشتغل ووين نحطها <span class="sl">سلايد 5 إلى 7</span></h1>
<ul><li>المتصفح يشغل برنامج JavaScript لما الصفحة <b>تتحمل أول مرة</b>، أو كرد على <b>حدث (event)</b>.</li>
<li>نحطها <b>في أي مكان</b> في ملف HTML داخل وسم <b>&lt;script&gt;</b>.</li>
<li>إما مباشرة داخل ملف HTML، أو في <b>ملف خارجي</b>.</li></ul>
<h2>document.write() والفاصلة المنقوطة <span class="sl">سلايد 6</span></h2>
<p><code>document.write("Oman");</code> يطبع نص في الصفحة.</p>
<p>في C++ و Java كل جملة لازم تنتهي بـ <b>;</b>. في JavaScript الفاصلة المنقوطة <b>اختيارية</b>، بس <b>لازمة</b> لو حطيتوا أكثر من جملة في نفس السطر.</p>
<pre>document.write("A")
document.write("A"); document.write("B");</pre>
<p>السطر الأول صحيح بدون ;. السطر الثاني لازم فيه ; بين الجملتين.</p>
<h2>الطريقتين <span class="sl">سلايد 7</span></h2>
<div class="box sx"><b>Method I: داخل head</b><pre>&lt;html&gt;
  &lt;head&gt;
    &lt;script&gt;
      document.write("JavaScript works in head section!");
    &lt;/script&gt;
  &lt;/head&gt;
  &lt;body&gt; &lt;/body&gt;
&lt;/html&gt;</pre><b>Method II: داخل body</b><pre>&lt;html&gt;
  &lt;head&gt;&lt;/head&gt;
  &lt;body&gt;
    &lt;script&gt;
      document.write("JavaScript works in body section!");
    &lt;/script&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre></div>

<h1>11.3 المتغيرات <span class="sl">سلايد 8 و9</span></h1>
<p><b>المتغير (variable)</b> = حاوية لها اسم تخزن بيانات. كل متغير له <b>اسم</b> و<b>قيمة</b>.</p>
<pre>var student = "Ahmed";
var age = 10;</pre>
<h2>قواعد الأسماء</h2>
<ul><li>فيها حروف، أرقام، <b>_</b> و <b>$</b>.</li>
<li>تبدأ بـ <b>حرف</b> أو <b>$</b> أو <b>_</b> (ما تبدأ برقم).</li>
<li><b>Case sensitive</b>: X غير x.</li>
<li>ما يصير نستخدم <b>الكلمات المحجوزة</b> (keywords) مثل var و if.</li></ul>
<table class="stack"><thead><tr><th>الاسم</th><th>صحيح؟</th><th>ليش</th></tr></thead><tbody>
<tr><td>_total</td><td>✓</td><td>يبدأ بـ _</td></tr><tr><td>$price</td><td>✓</td><td>يبدأ بـ $</td></tr>
<tr><td>mark2</td><td>✓</td><td>الرقم ليس في البداية</td></tr><tr><td>2mark</td><td>✗</td><td>يبدأ برقم</td></tr>
<tr><td>my-name</td><td>✗</td><td>الشرطة - ليس مسموحة</td></tr><tr><td>var</td><td>✗</td><td>كلمة محجوزة</td></tr></tbody></table>
<h2>التعريف var و let و const <span class="sl">سلايد 9</span></h2>
<pre>var month = "December";
let day = 10;
const year = 2026;</pre>
<ul><li>المتغير <b>ينعرف مرة وحدة</b> في نفس الـ scope.</li><li>المتغير اللي بـ <b>const ما يصير نعيد تعيين قيمته</b>.</li><li>عادة برمجية جيدة: عرفوا المتغير <b>قبل</b> استخدامه.</li></ul>
<div class="box ex"><b>🔸 مثال على const</b><code>const year = 2026; year = 2027;</code> يطلع خطأ (TypeError) لأن const ثابت.</div>

<h1>11.4 أنواع البيانات <span class="sl">سلايد 10 و11</span></h1>
<ul><li><b>Numbers</b>: في JavaScript <b>نوع واحد بس</b> للأرقام، بفاصلة عشرية أو بدونها، موجب أو سالب: <code>var salary = 500; var negNum = -1.96; var x = 34.00;</code></li>
<li><b>Strings</b>: سلسلة حروف بين <b>' '</b> أو <b>" "</b>: <code>var empty = ""; var emp_name = 'Abraham'; var dept = "IT"; var emp_id = "2727";</code></li></ul>
<div class="box warn"><b>انتبهوا</b><code>"2727"</code> بين علامات تنصيص = <b>نص</b> ليس رقم، حتى لو شكله رقم.</div>
<div class="box sx"><b>سلايد 11</b><pre>&lt;script&gt;
var x = 5;
var y = 6;
var z = x + y;
document.write(z);
&lt;/script&gt;</pre>الناتج: <b>11</b></div>

<h1>11.5 العمليات <span class="sl">سلايد 12 و13</span></h1>
<table class="stack"><thead><tr><th>Operator</th><th>الوصف</th><th>مثال</th><th>النتيجة</th></tr></thead><tbody>
<tr><td>+</td><td>جمع</td><td>x=2, y=2, x+y</td><td>4</td></tr>
<tr><td>-</td><td>طرح</td><td>x=5, y=2, x-y</td><td>3</td></tr>
<tr><td>*</td><td>ضرب</td><td>x=5, y=4, x*y</td><td>20</td></tr>
<tr><td>/</td><td>قسمة</td><td>15/5 و 5/2</td><td>3 و 2.5</td></tr></tbody></table>
<div class="box warn"><b>خطأ كتابة في سلايد 12</b>نتيجة 5/2 مكتوبة "2,5" والمقصود <b>2.5</b>. وفي نفس الجدول مكتوب "Y=2" بحرف كبير والمقصود y.</div>
<h2>تعريف أكثر من متغير <span class="sl">سلايد 13</span></h2>
<p>نبدأ بـ var ونفصل بفواصل. قيمة المتغير ممكن تتغير وقت التشغيل، بس يخزن <b>قيمة وحدة في كل مرة</b>.</p>
<pre>var x, y, z;
x = 2;
x = 10;
y = x - 5;
z = y * 2;
document.write(z);</pre>
<div class="box ex"><b>تتبع خطوة خطوة</b>x = 2 ← بعدين x = 10 (القيمة القديمة راحت) ← y = 10 - 5 = 5 ← z = 5 × 2 = 10 ← الناتج <b>10</b>.</div>

<h1>11.6 عملية + <span class="sl">سلايد 14 إلى 17</span></h1>
<ul><li>+ تجمع الأرقام، و<b>تلصق (concatenate) النصوص</b>.</li>
<li>رقم + رقم = <b>مجموع</b>. رقم + نص = <b>نص</b>.</li></ul>
<pre>var txt1 = "What a very";
var txt2 = "nice day";
var txt3 = txt1 + " " + txt2;   // What a very nice day

var x = 5 + 5;        // 10
var y = "5" + 5;      // 55
var z = "Hello" + 5;  // Hello5</pre>
<div class="box warn"><b>ركزوا هنا (يجي في الامتحان كثير) 🔸</b><code>"5" + 5</code> = <b>"55"</b> ليس 10، لأن واحد منهم نص فيصير لصق. وبدون المسافة " " بين txt1 و txt2 يطلع "What a verynice day".</div>
<div class="box sx"><b>سلايد 16: + داخل document.write</b><pre>&lt;script&gt;
var a = 12;
var b = 28;
var sum = a + b;
document.write("Sum of " + a + " and " + b + " is " + sum);
&lt;/script&gt;</pre>الناتج: <b>Sum of 12 and 28 is 40</b></div>
<div class="box sx"><b>سلايد 17: HTML داخل document.write</b><pre>document.write("&lt;h2&gt;Hello World!&lt;/h2&gt;&lt;p&gt;Have a nice day!&lt;/p&gt;");</pre>يطلع عنوان h2 وتحته فقرة، يعني المتصفح يقرا الوسوم كـ HTML.</div>

<h1>11.7 صناديق Popup <span class="sl">سلايد 18 إلى 20</span></h1>
<table class="stack"><thead><tr><th>الصندوق</th><th>متى</th><th>الأزرار</th><th>يرجع</th></tr></thead><tbody>
<tr><td><b>alert()</b></td><td>نتأكد إن المعلومة وصلت للمستخدم</td><td>OK</td><td>ما يرجع شي</td></tr>
<tr><td><b>confirm()</b></td><td>المستخدم يأكد أو يقبل شي</td><td>OK / Cancel</td><td>OK = <b>true</b>، Cancel = <b>false</b></td></tr>
<tr><td><b>prompt()</b></td><td>المستخدم يدخل قيمة</td><td>OK / Cancel</td><td>OK = <b>القيمة المدخلة</b>، Cancel = <b>null</b></td></tr></tbody></table>
<pre>&lt;script&gt;
alert("Hello World!");
&lt;/script&gt;

&lt;script&gt;
var reply = confirm("Are you sure you want to cancel the order?");
if (reply)
  alert("Your order has been cancelled");
else
  alert("Your order has not been cancelled");
&lt;/script&gt;

&lt;script&gt;
var x;
x = prompt("What is your name?");
document.write("Welcome " + x);
&lt;/script&gt;</pre>
<div class="box ex"><b>تتبع 🔸</b>في مثال confirm: لو ضغطتوا OK، reply = true فيطلع "Your order has been cancelled". لو Cancel، reply = false فيطلع "has not been cancelled".<br>في مثال prompt: لو كتبتوا Jana وضغطتوا OK يطلع <b>Welcome Jana</b>. لو ضغطتوا Cancel يطلع <b>Welcome null</b>.</div>
<div class="box warn"><b>ملاحظة</b>في السلايدات علامات تنصيص مايلة “ ” من PowerPoint؛ في الكود الحقيقي اكتبوها " " وإلا يطلع خطأ.</div>

<h1>11.8 الجمل الشرطية <span class="sl">سلايد 21 و22</span></h1>
<p>جمل <b>اتخاذ قرار</b>: تسوي أشياء مختلفة حسب الشرط.</p>
<ul><li><b>if</b>: كود يتنفذ لو الشرط <b>true</b>.</li><li><b>else</b>: كود يتنفذ لو نفس الشرط <b>false</b>.</li></ul>
<pre>&lt;script&gt;
var mark = 85;
if (mark &gt; 60)
{
  alert("The student has passed");
}
&lt;/script&gt;

&lt;script&gt;
var mark = 52;
if (mark &lt; 60)
{
  alert("The student has failed");
}
else
{
  alert("The student has passed");
}
&lt;/script&gt;</pre>
<div class="box ex"><b>تتبع</b>المثال الأول: 85 > 60 صح ← "The student has passed". المثال الثاني: 52 < 60 صح ← "The student has failed".<br>🔸 لاحظوا المثال الأول: لو mark = 40 ما يطلع شي أبدا، لأنه ما فيه else.</div>

<h1>11.9 إخفاء السكربت والتعليقات <span class="sl">سلايد 23 و24</span></h1>
<p>المتصفحات القديمة اللي ما تدعم JavaScript تعرض الكود كنص عادي. نخفيه بتعليقات HTML:</p>
<pre>&lt;script&gt;
&lt;!-- Hide from non-JavaScript browsers
   JavaScript commands
// Stop hiding from older browsers --&gt;
&lt;/script&gt;</pre>
<p><b>تعليقات JavaScript:</b> سطر واحد <code>// comment text</code>، وأكثر من سطر <code>/* comment text covering several lines */</code>.</p>
<div class="box key"><b>لا تخلطون 🔸</b>تعليق HTML: &lt;!-- --&gt;. تعليق CSS: /* */. تعليق JavaScript: // أو /* */.</div>
`,
defs:[
['JavaScript','Lightweight, object-based scripting language designed to add interactivity to HTML pages; free to use without a license.','3'],
['Scripting language','A lightweight programming language.','3'],
['DHTML','Dynamic HTML: adding dynamic objects to an HTML page using JavaScript.','4'],
['<script>','Tag that holds JavaScript; can be placed in head or body, or link an external file.','5, 7'],
['document.write()','Prints text (or HTML) to the web page; after the page loads it deletes the existing HTML.','6, 17'],
['Semicolon in JS','Optional, but required when putting more than one statement on a line.','6'],
['Variable','Named container used to store data; has a name and a value.','8'],
['Variable naming rules','Letters, digits, _ and $; must begin with a letter, $ or _; case sensitive; no reserved words.','8'],
['var / let / const','Keywords to declare variables; const variables cannot be reassigned.','9'],
['Number type','JavaScript has only one number type, with or without decimals, positive or negative.','10'],
['String','Series of characters written in single or double quotes.','10'],
['+ operator','Adds numbers or concatenates strings; number + string gives a string.','14-15'],
['alert()','Popup with OK to make sure information reaches the user.','18'],
['confirm()','Popup with OK/Cancel; returns true or false.','19'],
['prompt()','Popup that asks for input; returns the value on OK or null on Cancel.','20'],
['if / else','Conditional statements: if runs code when the condition is true, else when it is false.','21'],
['JS comments','// single-line, /* */ multi-line.','24']],
quiz:[
['JavaScript لغة:',['markup','scripting','database','style sheet'],1,'سلايد 3.'],
['اسم متغير غير صحيح:',['_total','$price','2mark','mark2'],2,'سلايد 8: ما يبدأ برقم.'],
['المتغير اللي ما يصير نعيد تعيين قيمته:',['var','let','const','static'],2,'سلايد 9.'],
['ناتج "5" + 5:',['10','55','خطأ','5 5'],1,'سلايد 15: رقم + نص = نص.'],
['ناتج 5/2:',['2','2.5','3','2,5'],1,'سلايد 12 (مكتوب 2,5 بالغلط).'],
['confirm يرجع لما نضغط Cancel:',['null','0','false','undefined'],2,'سلايد 19.'],
['prompt يرجع لما نضغط Cancel:',['false','null','""','0'],1,'سلايد 20.'],
['الفاصلة المنقوطة في JavaScript:',['إجبارية دايما','اختيارية، ولازمة لو أكثر من جملة في سطر','ممنوعة','بس في آخر البرنامج'],1,'سلايد 6.'],
['ناتج كود سلايد 13 (x=2; x=10; y=x-5; z=y*2):',['6','10','20','-6'],1,'x صار 10، y=5، z=10.'],
['تعليق سطر واحد في JavaScript:',['&lt;!-- --&gt;','//','#','%'],1,'سلايد 24.'],
['Variable names are case sensitive يعني:',['X و x نفس المتغير','X و x متغيرين مختلفين','لازم كبير','لازم صغير'],1,'سلايد 8.'],
['var mark = 52; if(mark&lt;60) alert("failed"); else alert("passed"); يطلع:',['passed','failed','ما يطلع شي','خطأ'],1,'سلايد 22.']],
sum:`<h3>Chapter 11: Introduction to JavaScript</h3><ul>
<li>JavaScript is a lightweight, object-based scripting language that adds interactivity to HTML pages and is free to use. Uses: DHTML, reacting to events, reading/writing HTML, validating forms, detecting the browser, creating cookies.</li>
<li>Code goes in &lt;script&gt; in head or body or an external file; runs on page load or in response to events. document.write() prints output (HTML allowed). Semicolons are optional unless several statements share a line.</li>
<li>Variables (var, let, const) store one value at a time; names use letters, digits, _ and $, begin with a letter, $ or _, are case sensitive and cannot be keywords; const cannot be reassigned. One number type; strings in quotes.</li>
<li>Arithmetic: + - * /. + concatenates strings; number + string = string ("5"+5 = "55").</li>
<li>Popups: alert (OK), confirm (true/false), prompt (value/null). Conditionals: if and if...else.</li>
<li>Hide scripts from old browsers with HTML comments; JS comments are // and /* */.</li></ul>`});
