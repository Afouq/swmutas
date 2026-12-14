reg('web',{id:'c8',t:'الشابتر 8: الجداول Tables',en:'Chapter 8: HTML Tables',
src:'المصدر: سلايدات Chapter 8_updated (16 سلايد). أمثلة colspan و rowspan و caption صور، قريتها ونقلت جداولها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
بناء الجدول table/tr/td/th ← الحدود border و border-collapse ← العرض والارتفاع والمحاذاة ← دمج الخلايا colspan و rowspan ← العنوان caption.</div>

<h1>8.1 بناء الجدول <span class="sl">سلايد 3 إلى 5</span></h1>
<table class="stack"><thead><tr><th>الوسم</th><th>معناه</th></tr></thead><tbody>
<tr><td><b>&lt;table&gt;</b></td><td>الجدول كله</td></tr>
<tr><td><b>&lt;tr&gt;</b></td><td>table row = صف</td></tr>
<tr><td><b>&lt;td&gt;</b></td><td>table data = خلية بيانات عادية</td></tr>
<tr><td><b>&lt;th&gt;</b></td><td>table header = خلية عنوان. افتراضيا <b>عريض bold</b> و<b>في الوسط centered</b></td></tr></tbody></table>
<div class="box ex"><b>طريقة التفكير 🔸</b>الجدول يتبنى <b>صف صف</b>: تفتحون tr، تحطون خلاياه td واحدة ورا الثانية، تسكرون tr، وبعدين الصف اللي بعده. ما فيه وسم للأعمدة؛ العمود يطلع من ترتيب الخلايا.</div>
<pre>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;Firstname&lt;/th&gt;
    &lt;th&gt;Lastname&lt;/th&gt;
    &lt;th&gt;Age&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Jill&lt;/td&gt;
    &lt;td&gt;Smith&lt;/td&gt;
    &lt;td&gt;50&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Eve&lt;/td&gt;
    &lt;td&gt;Jackson&lt;/td&gt;
    &lt;td&gt;94&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</pre>

<h1>8.2 الحدود <span class="sl">سلايد 6</span></h1>
<p>افتراضيا الجدول <b>بدون حدود</b>. نضيفها بـ CSS:</p>
<pre>table, th, td { border: solid 1px black; }</pre>
<p>المشكلة: كل خلية لها إطار خاص فتطلع <b>حدود مزدوجة (double borders)</b>. الحل:</p>
<pre>table { border-collapse: collapse; }</pre>
<p><b>border-collapse: collapse</b> يدمج الحدود في خط واحد. 🔸 السلايد يحطها على table, th, td مع بعض، ويكفي تحطونها على table.</p>

<h1>8.3 العرض والارتفاع والمحاذاة <span class="sl">سلايد 7 إلى 9</span></h1>
<pre>table { width: 100%; }
th { height: 70px; }
td { text-align: center; }
th { text-align: left; }</pre>
<ul><li><code>width: 100%</code> = الجدول ياخذ عرض الصفحة كله.</li><li><code>height: 70px</code> لخلايا العنوان.</li>
<li>قيم text-align: left (يسار)، right (يمين)، center (وسط).</li><li><b>المحاذاة الافتراضية</b>: th في <b>الوسط</b>، و td على <b>اليسار</b>. نغيرها بـ <code>text-align</code>.</li></ul>

<h1>8.4 دمج الخلايا <span class="sl">سلايد 10 إلى 13</span></h1>
<h2>colspan = خلية تمتد على أكثر من عمود</h2><p>تنستخدم مع td و th، وقيمتها = عدد الأعمدة.</p>
<div class="box sx"><b>سلايد 11</b><pre>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;th colspan="2"&gt;Birthday List&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;James&lt;/td&gt;
    &lt;td&gt;11/08&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Karen&lt;/td&gt;
    &lt;td&gt;4/17&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</pre>الناتج:
<table class="stack"><thead><tr><th colspan="2">Birthday List</th></tr></thead><tbody><tr><td>James</td><td>11/08</td></tr><tr><td>Karen</td><td>4/17</td></tr></tbody></table></div>
<h2>rowspan = خلية تمتد على أكثر من صف</h2><p>تنستخدم مع td و th، وقيمتها = عدد الصفوف.</p>
<div class="box sx"><b>سلايد 13</b><pre>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;td rowspan="2"&gt;This spans two rows&lt;/td&gt;
    &lt;td&gt;A&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;B&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</pre>الناتج: خلية "This spans two rows" على اليسار طولها صفين، وعلى يمينها A فوق و B تحت.</div>
<div class="box warn"><b>الغلط الشائع 🔸</b>في الصف الثاني لا تكتبون خلية للعمود الأول! لأن rowspan حجزها من فوق. الصف الثاني فيه td واحدة بس (B). وكذلك مع colspan="2": الصف فيه خلية وحدة بدل اثنتين.</div>

<h1>8.5 العنوان caption <span class="sl">سلايد 14 و15</span></h1>
<ul><li><code>&lt;caption&gt;</code> = نص وصفي يكون عنوان للجدول أو يوضح غرضه.</li><li>لازم يكون <b>مباشرة بعد</b> <code>&lt;table&gt;</code>.</li><li><b>caption واحد بس</b> لكل جدول.</li><li>افتراضيا يطلع في الوسط فوق الجدول.</li></ul>
<div class="box sx"><b>سلايد 15</b><pre>&lt;table border="1"&gt;
  &lt;caption&gt;Bird Sightings&lt;/caption&gt;
  &lt;tr&gt;
    &lt;td&gt;Bobolink&lt;/td&gt;
    &lt;td&gt;5/25/10&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Upland Sandpiper&lt;/td&gt;
    &lt;td&gt;6/03/10&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</pre></div>
<div class="box key"><b>تمرين 🔸</b>جدول جدول امتحاناتك: عنوان "Final Exams"، صف عناوين (Subject, Date)، و"Web" و"28 Dec" إلخ، وآخر صف خلية "Good luck!" تمتد على العمودين.<pre>&lt;table border="1"&gt;
  &lt;caption&gt;Final Exams&lt;/caption&gt;
  &lt;tr&gt;&lt;th&gt;Subject&lt;/th&gt;&lt;th&gt;Date&lt;/th&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;Web Development&lt;/td&gt;&lt;td&gt;28 Dec&lt;/td&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td&gt;Information Security&lt;/td&gt;&lt;td&gt;2 Jan&lt;/td&gt;&lt;/tr&gt;
  &lt;tr&gt;&lt;td colspan="2"&gt;Good luck!&lt;/td&gt;&lt;/tr&gt;
&lt;/table&gt;</pre></div>
`,
defs:[
['<table>','Defines a table; tables organise tabular information in rows and columns.','3, 5'],
['<tr>','Table row.','5'],
['<td>','Table data cell.','5'],
['<th>','Table header cell; bold and centred by default.','4'],
['border-collapse: collapse','Collapses double cell borders into a single border.','6'],
['text-align (tables)','By default th is centred and td is left-aligned; text-align changes it.','8-9'],
['colspan','Makes a cell span more than one column.','10'],
['rowspan','Makes a cell span more than one row.','12'],
['<caption>','Table title; must come right after <table>; only one per table.','14']],
quiz:[
['خلية العنوان في الجدول:',['&lt;td&gt;','&lt;th&gt;','&lt;tr&gt;','&lt;thead&gt;'],1,'سلايد 4.'],
['الخاصية اللي تزيل الحدود المزدوجة:',['border-double','border-collapse: collapse','border: none','border-spacing'],1,'سلايد 6.'],
['خلية تمتد على عمودين:',['rowspan="2"','colspan="2"','span="2"','merge="2"'],1,'سلايد 10.'],
['خلية تمتد على صفين:',['rowspan="2"','colspan="2"','height="2"','row="2"'],0,'سلايد 12.'],
['مكان caption:',['آخر الجدول','مباشرة بعد &lt;table&gt;','داخل td','في head'],1,'سلايد 14.'],
['المحاذاة الافتراضية لـ td:',['وسط','يمين','يسار','ضبط'],2,'سلايد 8.'],
['كم caption ممكن لجدول واحد؟',['واحد','اثنين','بلا حد','ولا واحد'],0,'سلايد 14.'],
['tr معناه:',['table text','table row','table title','table reference'],1,'سلايد 5.']],
sum:`<h3>Chapter 8: HTML Tables</h3><ul>
<li>A table is built row by row: &lt;table&gt;, &lt;tr&gt; rows, &lt;td&gt; data cells and &lt;th&gt; header cells (bold and centred by default).</li>
<li>Add borders with CSS (table, th, td { border:1px solid black; }) and use border-collapse:collapse to avoid double borders.</li>
<li>width:100% fills the page; height sets row height; th is centred and td left-aligned by default, changed with text-align.</li>
<li>colspan spans columns, rowspan spans rows; &lt;caption&gt; gives one title right after &lt;table&gt;.</li></ul>`});
