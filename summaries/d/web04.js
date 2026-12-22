reg('web',{id:'c4',t:'الشابتر 4: تنسيق الصفحات بـ CSS',en:'Chapter 4: Applying CSS styles to web pages',
src:'المصدر: سلايدات Chapter 4_updated (52 سلايد). جداول الـ Box Model وخصائص النص ووحدات الخط والقوائم (سلايد 23 و26 و29 و49 و50) صور، قريتها ونقلتها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
شنو CSS ← 3 طرق لإضافته (Inline, Internal, External) ← الألوان والخلفية ← تركيب القاعدة (selector + declaration) ← Box Model ← خصائص النص ← Selectors (element, id, class) ← External stylesheet و link ← تنسيق الصور والروابط والقوائم ← التعليقات في CSS.<br>هذا أكبر شابتر في المادة وأكثر واحد يجي منه أسئلة كود.</div>

<h1>4.1 شنو CSS؟ <span class="sl">سلايد 4</span></h1>
<p><b>CSS = Cascading Style Sheets</b>. لغة نستخدمها <b>ننسق</b> صفحة HTML: الألوان، الخطوط، حجم النص، المسافات بين العناصر، أماكنها وترتيبها، الخلفيات، وطريقة العرض على الأجهزة والشاشات المختلفة.</p>
<div class="box ex"><b>مثال من الحياة 🔸</b>HTML = الهيكل الخرساني للبيت (الغرف والجدران). CSS = الصبغ والأثاث والديكور. نفس البيت ممكن يصير شكله مختلف تماما بتغيير الديكور بس.</div>

<h1>4.2 ثلاث طرق لإضافة CSS <span class="sl">سلايد 6</span></h1>
<table class="stack"><thead><tr><th>الطريقة</th><th>كيف</th><th>يأثر على</th></tr></thead><tbody>
<tr><td><b>Inline</b></td><td>attribute اسمه <b>style</b> داخل العنصر نفسه</td><td>عنصر واحد</td></tr>
<tr><td><b>Internal (Embedded)</b></td><td>عنصر <b>&lt;style&gt;</b> داخل <b>&lt;head&gt;</b></td><td>صفحة وحدة</td></tr>
<tr><td><b>External</b></td><td>عنصر <b>&lt;link&gt;</b> يربط ملف <b>.css</b> خارجي</td><td>صفحات كثيرة (الموقع كله)</td></tr></tbody></table>
<div class="box key"><b>🔸 لو تعارضوا</b>كلمة Cascading تعني "تتابع". لو نفس العنصر عليه أكثر من تنسيق، الأقرب للعنصر يغلب عادة: Inline يغلب Internal و External. (معلومة عامة ليس في السلايد.)</div>

<h1>4.3 Inline CSS <span class="sl">سلايد 8</span></h1>
<p>يطبق تنسيق خاص على <b>عنصر واحد</b> عن طريق attribute <b>style</b>.</p>
<div class="box img"><b>صورة سلايد 8</b><code>&lt;h1 style="font-color: navy"&gt;Special Note&lt;/h1&gt;</code> والأجزاء: starting h1 tag، inline style begins with style=، style rule in quotation marks، marked up text، ending h1 tag.</div>
<div class="box warn"><b>خطأ في صورة سلايد 8</b>ما فيه خاصية اسمها <code>font-color</code> في CSS. خاصية لون النص اسمها <b>color</b>. الصحيح: <code>&lt;h1 style="color: navy"&gt;Special Note&lt;/h1&gt;</code>. لو جاك سؤال "صححوا الخطأ" هذا أول شي تشوفونه.</div>

<h1>4.4 و 4.5 الألوان والخلفية <span class="sl">سلايد 10 إلى 14</span></h1>
<ul><li>نحدد اللون بـ <b>اسم جاهز</b> (red, green, white) أو بكود.</li>
<li>نوعين أكواد: <b>Hexadecimal</b> و <b>RGB</b>.</li>
<li>Hex = رقم من 6 خانات يقابل قيم RGB (Red, Green, Blue). 🔸 كل خانتين للون: #RRGGBB، من 00 إلى FF.</li>
<li>RGB = قيمة الأحمر والأخضر والأزرق، 🔸 كل وحدة من 0 إلى 255.</li>
<li>نستخدم اللون كقيمة للخاصية، مثلا رمادي للخلفية: <code>background-color: #808080;</code></li>
<li><b>background-color</b> تحدد لون خلفية العنصر <span class="sl">14</span>.</li></ul>
<div class="box sx"><b>سلايد 12: CSS Colors Example</b><pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
&lt;h1 style="color:grey;"&gt;About Us&lt;/h1&gt;
&lt;p style="color:#AAFF00;"&gt;
The University of Technology and Applied Sciences-Muscat (UTAS-Muscat) ...
&lt;/p&gt;
&lt;h4 style="color:rgb(255,10,3);"&gt;UTAS-Muscat has seven academic departments&lt;/h4&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>نفس المثال فيه الثلاث طرق: اسم (grey)، Hex (#AAFF00 أخضر فاتح)، RGB (255,10,3 أحمر تقريبا).</div>
<table class="stack"><thead><tr><th>اللون</th><th>Hex</th><th>RGB</th></tr></thead><tbody>
<tr><td>أحمر</td><td>#FF0000</td><td>rgb(255,0,0)</td></tr><tr><td>أخضر</td><td>#00FF00</td><td>rgb(0,255,0)</td></tr><tr><td>أزرق</td><td>#0000FF</td><td>rgb(0,0,255)</td></tr><tr><td>أسود</td><td>#000000</td><td>rgb(0,0,0)</td></tr><tr><td>أبيض</td><td>#FFFFFF</td><td>rgb(255,255,255)</td></tr><tr><td>رمادي</td><td>#808080</td><td>rgb(128,128,128)</td></tr></tbody></table>
<p>🔸 ربط مع مادة أنظمة المعلومات: FF بالـ hex = 255 بالعشري، و 80 = 128.</p>

<h1>4.6 Internal (Embedded) CSS <span class="sl">سلايد 16 إلى 20</span></h1>
<ul><li>يسمى <b>embedded</b> أو <b>internal style sheet</b>. يعرف تنسيق <b>لصفحة وحدة</b>.</li>
<li>ينكتب في <b>&lt;head&gt;</b> داخل <b>&lt;style&gt;</b>.</li></ul>
<h2>تركيب القاعدة CSS rule</h2>
<div class="box img"><b>صورة سلايد 17</b><code>body { background-color: green; }</code>: كلمة body = <b>selector</b>، واللي بين الأقواس = <b>declaration</b>.</div>
<ul><li><b>Selector</b> <span class="sl">18</span> = الجزء اللي يحدد <b>شنو ننسق</b>. أي عنصر HTML5 (body, header, nav, main, footer) أو قيمة <b>id</b> أو <b>class</b>.</li>
<li><b>Declaration</b> = التنسيق بالضبط. تتكون من <b>property</b> و <b>value</b>، بينهم <b>نقطتين :</b> وبعدهم <b>فاصلة منقوطة ;</b> <span class="sl">19</span>.</li>
<li>أمثلة properties: color، background-color، text-indent، border-width، font-style، text-align.</li></ul>
<pre>selector { property: value; property: value; }</pre>
<div class="box sx"><b>سلايد 20</b><pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
h1 { color: blue; text-align: center; }
body { background-color: pink; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;h1&gt;Welcome to the page&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>الناتج: خلفية الصفحة وردية، والعنوان أزرق في النص.</div>

<h1>4.7 CSS Box Model <span class="sl">سلايد 22 إلى 24</span></h1>
<p>كل عنصر HTML ملفوف بـ <b>صندوق</b> فيه 4 أجزاء من الداخل للخارج: <b>content</b> ← <b>padding</b> ← <b>border</b> ← <b>margin</b>.</p>
<table class="stack"><thead><tr><th>الجزء</th><th>الشرح <span class="sl">24</span></th></tr></thead><tbody>
<tr><td><b>Content</b></td><td>المحتوى نفسه (النص، الصورة)</td></tr>
<tr><td><b>Padding</b></td><td>مسافة فاضية <b>بين المحتوى والإطار</b> (داخل الإطار)</td></tr>
<tr><td><b>Border</b></td><td>الإطار، يفصل بين الـ padding والـ margin</td></tr>
<tr><td><b>Margin</b></td><td>مسافة فاضية <b>برا الإطار</b> بين العناصر، أو بين العنصر وأعلى/أسفل الصفحة</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>برواز صورة على الجدار: الصورة = content، الورقة البيضا حولها داخل البرواز = padding، الخشب = border، المسافة بين البرواز والبرواز اللي جنبه على الجدار = margin.</div>
<h2>خصائص الـ Box Model (جدول 4-4 من سلايد 23)</h2>
<table class="stack"><thead><tr><th>Property</th><th>الوصف</th><th>أمثلة</th></tr></thead><tbody>
<tr><td>margin</td><td>المسافة حول العنصر (top, right, bottom, left)</td><td>margin: 20px; margin-top: 2em; margin-bottom: 150%;</td></tr>
<tr><td>padding</td><td>المسافة بين المحتوى والإطار</td><td>padding: 10px; padding-left: 1.5em; padding-right: 125%;</td></tr>
<tr><td>border</td><td>شكل الإطار كامل</td><td>border: solid 1px #000000;</td></tr>
<tr><td>border-style</td><td>نوع الخط</td><td>border-top-style: solid; border-top-style: dotted;</td></tr>
<tr><td>border-width</td><td>سماكة الإطار</td><td>border-top-width: 1px; border-bottom-width: thick;</td></tr>
<tr><td>border-color</td><td>لون الإطار</td><td>border-top-color: #000000; border-bottom-color: gray;</td></tr>
<tr><td>border-radius</td><td>يدور زوايا الإطار</td><td>border-radius: 10px;</td></tr>
<tr><td>box-shadow</td><td>ظل للعنصر</td><td>box-shadow: 8px 8px 8px #000000;</td></tr></tbody></table>
<div class="box key"><b>🔸 ترتيب القيم الأربع</b><code>margin: 10px 20px 30px 40px;</code> = top 10، right 20، bottom 30، left 40 (مع عقارب الساعة من فوق). و <code>margin: 10px 20px;</code> = فوق وتحت 10، يمين ويسار 20.</div>

<h1>4.8 خصائص النص <span class="sl">سلايد 26 إلى 29</span></h1>
<h2>جدول 4-1: خصائص النص الشائعة</h2>
<table class="stack"><thead><tr><th>Property</th><th>الوصف</th><th>قيم شائعة</th></tr></thead><tbody>
<tr><td>font-family</td><td>اسم الخط (محدد وعام)</td><td>Cambria, "Times New Roman", serif / Verdana, Arial, sans-serif</td></tr>
<tr><td>font-size</td><td>حجم الخط</td><td>1.5em; 50%; x-large; 14pt;</td></tr>
<tr><td>font-weight</td><td>سماكة الخط</td><td>bold; bolder; lighter;</td></tr>
<tr><td>font-style</td><td>نوع الخط</td><td>normal; italic; oblique;</td></tr>
<tr><td>text-align</td><td>محاذاة النص</td><td>center; right; justify;</td></tr>
<tr><td>color</td><td>لون النص</td><td>red; blue; green;</td></tr></tbody></table>
<h2>text-transform <span class="sl">27</span></h2>
<table class="stack"><thead><tr><th>القيمة</th><th>الشغل</th><th>مثال "web design"</th></tr></thead><tbody>
<tr><td>uppercase</td><td>كل الحروف كبيرة</td><td>WEB DESIGN</td></tr><tr><td>lowercase</td><td>كل الحروف صغيرة</td><td>web design</td></tr><tr><td>capitalize</td><td>أول حرف من كل كلمة كبير</td><td>Web Design</td></tr></tbody></table>
<h2>Fallback values ووحدات الحجم <span class="sl">28 و29</span></h2>
<p><b>Fallback values</b> = قيم إضافية في font-family لو المتصفح ما يدعم الخط الأساسي. مثلا <code>font-family: Verdana, Arial, sans-serif;</code>: لو Verdana ليس موجود ياخذ Arial، ولو ليس موجود ياخذ أي sans-serif.</p>
<table class="stack"><thead><tr><th>Unit</th><th>التعريف</th><th>مثال</th><th>ملاحظة</th></tr></thead><tbody>
<tr><td><b>em</b></td><td>نسبة لحجم الخط الافتراضي للعنصر</td><td>font-size: 1.25em;</td><td>ينصح فيه W3C، نسبي لحجم خط المتصفح</td></tr>
<tr><td><b>%</b></td><td>نسبة لحجم الخط الافتراضي</td><td>font-size: 50%;</td><td>ينصح فيه W3C</td></tr>
<tr><td><b>px</b></td><td>عدد pixels</td><td>font-size: 25px;</td><td>يعتمد على دقة الشاشة</td></tr>
<tr><td><b>pt</b></td><td>نقاط (points)</td><td>font-size: 12pt;</td><td>للطباعة</td></tr>
<tr><td><b>keyword</b></td><td>مجموعة أحجام محدودة</td><td>font-size: xx-small;</td><td>نسبي لخط المتصفح بس الخيارات محدودة</td></tr></tbody></table>

<h1>4.9 Selectors <span class="sl">سلايد 31 إلى 35</span></h1>
<p>القاعدة تبدأ بـ selector. ممكن يكون: <b>اسم عنصر HTML</b>، أو <b>قيمة id</b>، أو <b>قيمة class</b>.</p>
<table class="stack"><thead><tr><th>النوع</th><th>الرمز</th><th>يختار</th><th>المثال</th></tr></thead><tbody>
<tr><td>Element</td><td>بدون رمز</td><td>كل العناصر من هذا النوع</td><td><code>p { color: red; }</code></td></tr>
<tr><td><b>ID</b></td><td><b>#</b></td><td>عنصر <b>واحد فريد</b> (الـ id ما يتكرر في الصفحة)</td><td><code>#para1 { text-align: center; color: red; }</code></td></tr>
<tr><td><b>Class</b></td><td><b>.</b> (نقطة)</td><td>كل العناصر اللي لها نفس الـ class</td><td><code>.sample { color: red; text-align: center; }</code></td></tr></tbody></table>
<pre>&lt;p id="para1"&gt;Only me&lt;/p&gt;
&lt;p class="sample"&gt;Me&lt;/p&gt;
&lt;h2 class="sample"&gt;Me too&lt;/h2&gt;</pre>
<div class="box ex"><b>مثال من الحياة 🔸</b>id = الرقم المدني: لكل شخص واحد بس. class = اسم الصف (مثلا "شعبة 2"): كثير طلاب ينادون بنفس الاسم.</div>

<h1>4.10 External Stylesheet <span class="sl">سلايد 37 إلى 41</span></h1>
<ul><li>نستخدمه لما نبي ننسق <b>صفحات كثيرة</b>. نغير شكل الموقع كله بتغيير <b>ملف واحد</b>.</li>
<li>اسمه بعد <b>linked style sheet</b>. ملف نصي امتداده <b>.css</b>.</li>
<li>نربطه بعنصر <b>&lt;link&gt;</b> داخل <b>&lt;head&gt;</b>.</li>
<li>ملف الـ css <b>ما يحتوي أي HTML tags</b>.</li>
<li>تغيير شكل الموقع كامل اسمه <b>reskinning</b>.</li></ul>
<p>عنصر link له attribute ين:</p>
<ul><li><b>rel</b> = قيمته <b>stylesheet</b>، يعني الصفحة مربوطة بملف تنسيق.</li>
<li><b>href</b> = مسار أو اسم ملف الـ CSS.</li></ul>
<pre>&lt;link rel="stylesheet" href="css/styles.css"&gt;</pre>
<p>هذا يربط ملف styles.css الموجود في مجلد css. (سلايد 40 و41 نفس المحتوى مكرر.)</p>
<div class="box ex"><b>مثال كامل 🔸</b>ملف <code>css/styles.css</code>:<pre>body { background-color: #f0f0f0; font-family: Arial, sans-serif; }
h1 { color: navy; }</pre>وصفحة index.html:<pre>&lt;head&gt;
  &lt;link rel="stylesheet" href="css/styles.css"&gt;
&lt;/head&gt;</pre></div>

<h1>4.11 تنسيق الصور <span class="sl">سلايد 43 و44</span></h1>
<table class="stack"><thead><tr><th>الخاصية</th><th>الشغل</th><th>مثال</th></tr></thead><tbody>
<tr><td><b>float</b></td><td>يحط الصورة يمين أو يسار، والنص يلف حولها</td><td><code>img { float: right; }</code></td></tr>
<tr><td><b>vertical-align</b></td><td>محاذاة عمودية: top أو middle أو bottom</td><td><code>img { vertical-align: middle; }</code></td></tr>
<tr><td><b>border</b></td><td>border-width و border-style و border-color</td><td><code>img { border: 3px solid black; }</code> 🔸</td></tr>
<tr><td><b>margin</b></td><td>margin-left, margin-right, margin-top, margin-bottom</td><td><code>img { margin-left: 20px; }</code> 🔸</td></tr>
<tr><td><b>opacity</b></td><td>الشفافية (0 شفاف تماما، 1 كامل)</td><td><code>img { opacity: 0.4; }</code></td></tr>
<tr><td><b>توسيط الصورة</b></td><td>نخليها block ونعطيها margin auto</td><td><code>img { display: block; margin: auto; }</code></td></tr></tbody></table>

<h1>4.12 تنسيق الروابط <span class="sl">سلايد 46</span></h1>
<table class="stack"><thead><tr><th>الحالة</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>a:link</b></td><td>رابط عادي ما انزار</td></tr>
<tr><td><b>a:visited</b></td><td>رابط زاره المستخدم</td></tr>
<tr><td><b>a:hover</b></td><td>لما الماوس فوقه</td></tr>
<tr><td><b>a:active</b></td><td>لحظة الضغط عليه</td></tr></tbody></table>
<div class="box key"><b>قاعدة الترتيب</b>a:hover لازم <b>بعد</b> a:link و a:visited، و a:active لازم <b>بعد</b> a:hover. 🔸 للحفظ: <b>L</b>o<b>V</b>e <b>HA</b>te = Link, Visited, Hover, Active.</div>
<pre>a:link    { color: blue; }
a:visited { color: purple; }
a:hover   { color: red; }
a:active  { color: orange; }</pre>

<h1>4.13 تنسيق القوائم <span class="sl">سلايد 48 إلى 50</span></h1>
<p>خصائص list-style تتحكم في شكل القوائم. افتراضيا <b>ul</b> تحط نقطة مصمتة، و <b>ol</b> تحط أرقام عربية (1، 2، 3).</p>
<table class="stack"><thead><tr><th>Property</th><th>الوصف</th></tr></thead><tbody>
<tr><td>list-style</td><td>Shorthand: يحدد كل خصائص القائمة في سطر واحد</td></tr>
<tr><td>list-style-type</td><td>نوع العلامة (marker)</td></tr></tbody></table>
<table class="stack"><thead><tr><th>القيمة</th><th>العلامة</th><th>لـ</th></tr></thead><tbody>
<tr><td>disc</td><td>دائرة مصمتة ● (الافتراضي لـ ul)</td><td>ul</td></tr>
<tr><td>circle</td><td>دائرة فاضية ○</td><td>ul</td></tr>
<tr><td>square</td><td>مربع ■</td><td>ul</td></tr>
<tr><td>decimal</td><td>رقم (الافتراضي لـ ol)</td><td>ol</td></tr>
<tr><td>decimal-leading-zero</td><td>01، 02، 03</td><td>ol</td></tr>
<tr><td>lower-alpha</td><td>a, b, c</td><td>ol</td></tr>
<tr><td>upper-alpha</td><td>A, B, C</td><td>ol</td></tr>
<tr><td>lower-roman</td><td>i, ii, iii</td><td>ol</td></tr>
<tr><td>upper-roman</td><td>I, II, III</td><td>ol</td></tr>
<tr><td>none</td><td>بدون علامة</td><td>الاثنين</td></tr></tbody></table>
<pre>ul { list-style-type: square; }
ol { list-style-type: upper-roman; }</pre>

<h1>التعليقات في CSS <span class="sl">سلايد 51</span></h1>
<p>تعطي معلومة عن مكان التنسيق أو شنو يسوي. الصيغة: <code>/* Place your comment here */</code></p>
<div class="box warn"><b>لا تخلطون 🔸</b>تعليق HTML = <code>&lt;!-- --&gt;</code>. تعليق CSS = <code>/* */</code>. تعليق JavaScript = <code>//</code> أو <code>/* */</code>.</div>

<div class="box key"><b>تمرين شامل 🔸</b>اكتبوا internal CSS: خلفية الصفحة lightblue، كل h2 لونها أحمر ومتوسطة، العنصر id="intro" حجم خطه 20px، وكل class="note" مائلة.<pre>&lt;style&gt;
body { background-color: lightblue; }
h2 { color: red; text-align: center; }
#intro { font-size: 20px; }
.note { font-style: italic; }
&lt;/style&gt;</pre></div>
`,
defs:[
['CSS','Cascading Style Sheets: the language used to style and lay out HTML documents.','4'],
['Inline CSS','Uses the style attribute inside an element; styles one element.','6, 8'],
['Internal (embedded) CSS','A <style> element in the <head>; styles a single page.','6, 16'],
['External CSS','A separate .css file linked with <link> in the <head>; styles many pages.','6, 37'],
['Hexadecimal colour','Six-digit code corresponding to RGB values, e.g. #808080.','10'],
['RGB','Colour value of Red, Green and Blue, e.g. rgb(255,10,3).','10'],
['background-color','Specifies the background colour of an element.','14'],
['CSS rule','A selector followed by a declaration.','17'],
['Selector','Part of the rule that identifies what to style: element name, id or class.','18, 31'],
['Declaration','A property and a value separated by a colon and followed by a semicolon.','19'],
['Box model','Box around every element: content, padding, border, margin.','22'],
['Padding','Space between the content and the border.','24'],
['Border','Separates the padding and the margin.','24'],
['Margin','Space outside the border between elements.','24'],
['text-transform','Controls capitalisation: uppercase, lowercase, capitalize.','27'],
['Fallback values','Additional font-family values used if the primary font is not supported.','28'],
['em','Font size relative to the default font size; recommended by W3C.','29'],
['ID selector','# followed by the id; selects one unique element.','32'],
['Class selector','. followed by the class name; selects all elements with that class.','34'],
['<link rel href>','Links an external stylesheet; rel="stylesheet", href = file path.','39-40'],
['Reskinning','Changing the look of an entire website through the external stylesheet.','38'],
['float','Aligns an image left or right with text around it.','43'],
['opacity','Transparency of an element, e.g. 0.4.','44'],
['Link states','a:link, a:visited, a:hover, a:active (hover after link/visited, active after hover).','46'],
['list-style-type','Specifies the list-item marker, e.g. disc, circle, square, decimal, upper-roman, none.','49-50'],
['CSS comment','/* comment */','51']],
quiz:[
['CSS اختصار:',['Creative Style System','Cascading Style Sheets','Computer Style Sheets','Colorful Style Syntax'],1,'سلايد 4.'],
['الطريقة اللي تنسق صفحات كثيرة بملف واحد:',['Inline','Internal','External','Embedded'],2,'سلايد 37.'],
['Internal CSS ينكتب في:',['&lt;body&gt; داخل &lt;css&gt;','&lt;head&gt; داخل &lt;style&gt;','attribute style','ملف .css'],1,'سلايد 16.'],
['في الـ declaration، بين الخاصية والقيمة نحط:',['=',';',':',','],2,'سلايد 19.'],
['الترتيب من الداخل للخارج في Box Model:',['content, border, padding, margin','content, padding, border, margin','margin, padding, border, content','padding, content, border, margin'],1,'سلايد 22 و24.'],
['المسافة بين المحتوى والإطار:',['margin','padding','border','outline'],1,'سلايد 24.'],
['text-transform: capitalize يسوي:',['كل الحروف كبيرة','أول حرف من كل كلمة كبير','كل الحروف صغيرة','يميل النص'],1,'سلايد 27.'],
['اختيار عنصر id="para1":',['.para1','#para1','para1','*para1'],1,'سلايد 32 و33.'],
['اختيار كل العناصر class="sample":',['#sample','.sample','sample','@sample'],1,'سلايد 34 و35.'],
['الربط الصحيح لملف CSS خارجي:',['&lt;link rel="stylesheet" href="styles.css"&gt;','&lt;style src="styles.css"&gt;','&lt;css href="styles.css"&gt;','&lt;script href="styles.css"&gt;'],0,'سلايد 40.'],
['ملف الـ css الخارجي:',['لازم فيه &lt;style&gt;','ما يحتوي أي HTML tags','ينحط في body','امتداده .html'],1,'سلايد 37.'],
['لتوسيط صورة:',['img{float:center}','img{display:block; margin:auto;}','img{align:center}','img{vertical-align:center}'],1,'سلايد 44.'],
['حالة الرابط لما الماوس فوقه:',['a:link','a:visited','a:hover','a:active'],2,'سلايد 46.'],
['الترتيب الصحيح لحالات الرابط:',['hover, link, visited, active','link, visited, hover, active','active, hover, visited, link','link, hover, active, visited'],1,'سلايد 46.'],
['العلامة الافتراضية لـ ol:',['disc','decimal','square','lower-alpha'],1,'سلايد 50.'],
['تعليق CSS:',['&lt;!-- --&gt;','//','/* */','#'],2,'سلايد 51.'],
['وحدة الخط المخصصة للطباعة:',['em','px','pt','%'],2,'سلايد 29.']],
sum:`<h3>Chapter 4: Applying CSS styles</h3><ul>
<li>CSS styles HTML. It is added inline (style attribute, one element), internally (&lt;style&gt; in head, one page) or externally (.css file linked with &lt;link rel="stylesheet" href="..."&gt;, many pages; contains no HTML).</li>
<li>A rule = selector + declaration { property: value; }. Selectors: element name, #id (unique element), .class (group of elements).</li>
<li>Colours: names, hexadecimal (#RRGGBB) or rgb(r,g,b); background-color sets the background.</li>
<li>Box model: content, padding, border, margin; related properties include border-style, border-width, border-color, border-radius and box-shadow.</li>
<li>Text: font-family (with fallback values), font-size (em, %, px, pt, keywords), font-weight, font-style, text-align, color, text-transform.</li>
<li>Images: float, vertical-align, border, margin, opacity, display:block with margin:auto to centre. Links: a:link, a:visited, a:hover, a:active in that order. Lists: list-style and list-style-type. Comments: /* */.</li></ul>`});
