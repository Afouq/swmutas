reg('web',{id:'c12',t:'الشابتر 12: الدوال والأحداث والنماذج في JavaScript',en:'Chapter 12: JavaScript Functions, Events and Forms',
src:'المصدر: سلايدات Chapter 12_updated (16 سلايد).',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
الدوال functions (تعريف، استدعاء، كيف تشتغل) ← الأحداث events ← قراءة قيم النموذج document.myform.t1.value ← parseInt و parseFloat ← خطر document.write بعد تحميل الصفحة.</div>

<h1>12.1 الدوال <span class="sl">سلايد 3 و4</span></h1>
<p><b>Function</b> = مجموعة كود مصممة تسوي <b>مهمة معينة</b>، وتتنفذ لما شي <b>يستدعيها (invoke/call)</b>.</p>
<p><b>ليش الدوال؟</b> تعيدون استخدام الكود (reuse)، وتستخدمون نفس الكود مرات كثيرة مع arguments مختلفة عشان نتائج مختلفة.</p>
<div class="box ex"><b>تشبيه 🔸</b>الدالة مثل وصفة الكيك المكتوبة: تكتبينها مرة وحدة، وكل ما تبين كيك "تستدعون" الوصفة. لو ما استدعيتوها، الوصفة موجودة بس ما يصير كيك.</div>
<h2>الصيغة</h2>
<ul><li>كلمة <b>function</b>، بعدها <b>الاسم</b>، بعدها <b>()</b>.</li>
<li>قواعد الاسم نفس قواعد المتغيرات (حروف، أرقام، _ و $).</li>
<li>الكود داخل <b>{ }</b>.</li><li>الـ parameters داخل <b>()</b> في التعريف.</li></ul>
<pre>function wish()
{
  document.write("Good Morning");
}</pre>

<h1>12.2 استدعاء الدالة <span class="sl">سلايد 5 إلى 7</span></h1>
<div class="box sx"><b>سلايد 5: استدعاء أكثر من مرة</b><pre>&lt;script&gt;
function wish()
{
  document.write("Good Morning&lt;br&gt;");
  document.write("Have a nice day&lt;br&gt;&lt;br&gt;");
}
wish();
document.write("Practice more &lt;br&gt;");
document.write("Study well&lt;br&gt;");
document.write("Be attentive&lt;br&gt;&lt;br&gt;");
wish();
&lt;/script&gt;</pre>الناتج بالترتيب:
<pre>Good Morning
Have a nice day

Practice more
Study well
Be attentive

Good Morning
Have a nice day</pre>تعريف الدالة نفسه ما يطبع شي؛ الطباعة تصير بس وقت <b>wish()</b>، ومرتين لأنها انستدعت مرتين.</div>
<div class="box sx"><b>سلايد 6: لازم تستدعينها</b><pre>&lt;script&gt;
function add()
{
  var x = 5;
  var y = 10;
  var z = x + y;
  document.write("Output is " + z);
}
add()
&lt;/script&gt;</pre>الناتج: <b>Output is 15</b>. لو شلنا سطر add() ما يطلع شي.</div>
<p><b>متى يتنفذ كود الدالة؟</b> <span class="sl">سلايد 7</span></p>
<ol><li>لما يصير <b>حدث (event)</b>، مثل ضغطة زر.</li><li>لما <b>تنستدعى من كود JavaScript</b>.</li><li><b>تلقائيا (self invoked)</b>.</li></ol>

<h1>12.3 الأحداث Events <span class="sl">سلايد 8 إلى 10</span></h1>
<p><b>HTML event</b> = شي يسويه <b>المتصفح</b> أو <b>المستخدم</b>، مثل: الصفحة خلصت تحميل، خانة input تغيرت، زر انضغط. لما يصير حدث، غالبا نبي نسوي شي.</p>
<table class="stack"><thead><tr><th>Event handler</th><th>متى</th></tr></thead><tbody>
<tr><td><b>onclick</b></td><td>ضغطة ماوس على عنصر</td></tr>
<tr><td><b>onload</b></td><td>المتصفح خلص تحميل الصفحة</td></tr>
<tr><td><b>onmouseover</b></td><td>مؤشر الماوس دخل فوق العنصر</td></tr>
<tr><td><b>onmouseout</b></td><td>المستخدم بعد الماوس عن العنصر</td></tr>
<tr><td><b>onsubmit</b></td><td>المستخدم أرسل النموذج</td></tr></tbody></table>
<div class="box sx"><b>سلايد 10: onload مع body</b><pre>&lt;html&gt;
&lt;head&gt;
&lt;script&gt;
function test()
{
  alert("Welcome to the new Website");
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body onload="test()"&gt;
&lt;h1&gt;Enjoy shopping&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>أول ما تخلص الصفحة تحميل يطلع alert "Welcome to the new Website"، والصفحة فيها عنوان "Enjoy shopping". (السلايد ناقصه &gt; في آخر &lt;/html.)</div>

<h1>12.4 JavaScript مع النماذج <span class="sl">سلايد 11</span></h1>
<table class="stack"><thead><tr><th>الكود</th><th>الشغل</th></tr></thead><tbody>
<tr><td><b>document.myform.t1.value</b></td><td>ياخذ القيمة المكتوبة في العنصر <b>t1</b> داخل النموذج اللي <b>name</b> حقه <b>myform</b></td></tr>
<tr><td><b>parseInt(x)</b></td><td>يحول نص إلى <b>عدد صحيح</b> (integer)</td></tr>
<tr><td><b>parseFloat(x)</b></td><td>يحول نص إلى <b>عدد عشري</b> (floating-point)</td></tr></tbody></table>
<div class="box ex"><b>اقروا document.myform.t1.value كذا 🔸</b>الوثيقة ← النموذج اسمه myform ← الخانة اسمها t1 ← قيمتها. يعني الأسماء لازم تطابق name في HTML بالضبط.</div>
<div class="box warn"><b>ليش parseInt؟ 🔸</b>أي شي ينكتب في خانة input يوصل كـ <b>نص</b>. لو كتبتوا 5 و 10 وجمعتوهم بدون تحويل: "5" + "10" = <b>"510"</b>. مع parseInt: 5 + 10 = <b>15</b>.<br>parseInt("7.9") = 7 (يقص الكسر)، و parseFloat("7.9") = 7.9.</div>

<h2>سلايد 12: hi()</h2>
<pre>&lt;html&gt;
&lt;head&gt;
&lt;script&gt;
function hi()
{
  var x = document.myform.t1.value;
  alert(" Hello " + x);
}
&lt;/script&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;form name="myform"&gt;
&lt;h1&gt; Enter Your name&lt;/h1&gt;
&lt;input type="text" name="t1"&gt;&lt;br&gt;&lt;br&gt;
&lt;input type="submit" value="Say Hello" onclick="hi();"&gt;
&lt;/form&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
<p>تكتبون Jana وتضغطون "Say Hello" ← onclick يستدعي hi() ← x = "Jana" ← alert: <b>Hello Jana</b>.</p>

<h2>سلايد 13: لصق النصوص display()</h2>
<pre>function display()
{
  var x, y, result;
  x = document.myform.t1.value;
  y = document.myform.t2.value;
  result = x + " " + y;
  alert("Full Name: " + result);
}</pre>
<p>مع خانتين First Name (t1) و Last Name (t2) وزر "Display Name". لو كتبتوا Jana و Khalifa يطلع: <b>Full Name: Jana Khalifa</b>. هنا نبي اللصق فما نستخدم parseInt.</p>

<h2>سلايد 14: الجمع calc()</h2>
<pre>function calc()
{
  var x, y, tot;
  x = document.myform.t1.value;
  y = document.myform.t2.value;
  tot = parseInt(x) + parseInt(y);
  alert("Total Price = " + tot);
}</pre>
<p>نموذج "Shopping Bill" فيه خانتين وزر "Calculate Total". 20 و 30 ← alert: <b>Total Price = 50</b>.</p>
<div class="box warn"><b>خطأ كتابة في سلايد 14 و15</b>الخانتين مكتوب جنبهم "Item 1 Price" مرتين؛ الثانية المفروض <b>Item 2 Price</b>.</div>

<h1>12.5 document.write بعد تحميل الصفحة <span class="sl">سلايد 15</span></h1>
<p>لو استخدمنا <b>document.write()</b> بعد ما الصفحة <b>خلصت تحميل</b> (مثلا داخل دالة يستدعيها زر)، <b>يمسح كل HTML الموجود</b>.</p>
<p>في سلايد 15 نفس calc() بس بـ <code>document.write("Total Price = " + tot);</code> بدل alert. لما تضغطون الزر، النموذج كله يختفي وما يبقى في الصفحة إلا "Total Price = 50".</p>
<div class="box key"><b>الخلاصة</b>document.write وقت تحميل الصفحة = يضيف. document.write بعد التحميل (من event) = يمسح ويكتب من جديد. عشان كذا الأمثلة اللي فيها أزرار تستخدم alert.</div>
`,
defs:[
['Function','Block of code designed to perform a particular task; executed when invoked (called).','3'],
['Why functions','Reuse code; run the same code many times with different arguments for different results.','3'],
['Function syntax','function keyword, name, parentheses with parameters, code in curly brackets.','4'],
['Function call','The function code runs only when the function is called, e.g. add().','6'],
['Invocation','A function runs when an event occurs, when called from JS code, or automatically (self invoked).','7'],
['HTML event','Something the browser or user does, e.g. page finished loading, input changed, button clicked.','8'],
['onclick','Mouse click on an element.','9'],
['onload','Browser finishes loading the page.','9'],
['onmouseover / onmouseout','Mouse moves over / away from an element.','9'],
['onsubmit','User submits the form.','9'],
['document.myform.t1.value','Value entered in element t1 inside the form named myform.','11'],
['parseInt(x)','Converts a string into an integer.','11'],
['parseFloat(x)','Converts a string into a floating-point number.','11'],
['document.write after load','Deletes all existing HTML when used after the document is loaded.','15']],
quiz:[
['الدالة تتنفذ:',['أول ما تنكتب','لما تنستدعى','دايما مرتين','بس في head'],1,'سلايد 3 و6.'],
['ناتج add() في سلايد 6:',['Output is 510','Output is 15','15','ما يطلع شي'],1,'5+10=15.'],
['كم مرة يطلع Good Morning في سلايد 5؟',['مرة','مرتين','3 مرات','ولا مرة'],1,'wish() انستدعت مرتين.'],
['الحدث اللي يصير لما الصفحة تخلص تحميل:',['onclick','onsubmit','onload','onmouseover'],2,'سلايد 9.'],
['الحدث لما الماوس يبعد عن العنصر:',['onmouseover','onmouseout','onleave','onblur'],1,'سلايد 9.'],
['parseInt("12") + parseInt("8"):',['128','20','"20"','خطأ'],1,'سلايد 11 و14.'],
['"12" + "8" بدون parseInt:',['20','128','خطأ','4'],1,'لصق نصوص.'],
['parseFloat يحول النص إلى:',['عدد صحيح','عدد عشري','نص','boolean'],1,'سلايد 11.'],
['document.write داخل دالة يستدعيها زر بعد تحميل الصفحة:',['يضيف تحت الصفحة','يمسح HTML الموجود','ما يشتغل','يفتح نافذة'],1,'سلايد 15.'],
['document.myform.t1.value: myform هو:',['id الخانة','name النموذج','اسم الدالة','قيمة الخانة'],1,'سلايد 11.'],
['من طرق استدعاء الدالة:',['حدث مثل ضغطة زر','من كود JavaScript','تلقائيا','كل اللي فوق'],3,'سلايد 7.']],
sum:`<h3>Chapter 12: JavaScript Functions, Events and Forms</h3><ul>
<li>A function is a reusable block of code for a task, defined with function name(params) { ... } and executed only when invoked: by an event, from JS code, or self-invoked.</li>
<li>Events are things the browser or user does. Common handlers: onclick, onload, onmouseover, onmouseout, onsubmit (e.g. &lt;body onload="test()"&gt;).</li>
<li>document.myform.t1.value reads a form field. Input values are strings: parseInt() converts to integer, parseFloat() to a decimal number; without them + concatenates ("5"+"10" = "510").</li>
<li>Using document.write() after the page has loaded deletes all existing HTML.</li></ul>`});
