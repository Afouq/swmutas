reg('web',{id:'c5',t:'الشابتر 5: عناصر HTML5 الجديدة (Semantic)',en:'Chapter 5: HTML5 New Elements',
src:'المصدر: سلايدات Chapter 5_updated (29 سلايد، عنوانها Topic 5). رسومات تخطيط الصفحة والأمثلة (سلايد 6 و7 و12 و16 و20 و23 و28) صور، قريتها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
شنو يعني semantic ← العناصر الجديدة: header, nav, section, main, footer, article ← div و aside و details/summary ← تنسيق هذي العناصر بـ CSS.</div>

<h1>5.1 العناصر الدلالية Semantic <span class="sl">سلايد 4 و5</span></h1>
<p><b>Semantic element</b> = عنصر <b>اسمه يوضح معناه</b> للمتصفح وللمطور. مهمة لأنها تحدد هيكل الصفحة وتساعد <b>قارئات الشاشة</b> و<b>محركات البحث</b> تقرا الصفحة صح.</p>
<p>العناصر الجديدة في HTML5: <code>&lt;article&gt; &lt;aside&gt; &lt;details&gt; &lt;summary&gt; &lt;footer&gt; &lt;header&gt; &lt;main&gt; &lt;section&gt;</code> (و nav).</p>
<div class="box ex"><b>مثال من الحياة 🔸</b>بدل ما تكتبون على كل صندوق في البيت "صندوق"، تكتبون "مطبخ" و"غرفة نوم". نفس الصناديق، بس اللي يشيلها (المتصفح، Google، قارئ الشاشة) يعرف شنو فيها. div هو "صندوق" بدون اسم.</div>
<div class="box img"><b>صورة سلايد 6 (هيكل الصفحة)</b>من فوق لتحت: <b>&lt;header&gt;</b> بعرض الصفحة ← <b>&lt;nav&gt;</b> بعرض الصفحة ← في الوسط على اليسار <b>&lt;section&gt;</b> وتحته <b>&lt;article&gt;</b>، وعلى اليمين عمود <b>&lt;aside&gt;</b> ← تحت <b>&lt;footer&gt;</b> بعرض الصفحة.</div>
<div class="box img"><b>صورة سلايد 7 (موقع Kayak)</b>نفس الفكرة على موقع حقيقي: الشريط اللي فيه الشعار = header، القائمة على اليسار (Flights, Hotels, Cars...) = nav، نموذج البحث في الوسط = section، الصندوق الجانبي على اليمين = aside، الروابط في الأسفل = footer.</div>

<h1>5.2 header, nav, section, main, footer, article</h1>
<table class="stack"><thead><tr><th>العنصر</th><th>الشرح</th><th>ملاحظات مهمة</th></tr></thead><tbody>
<tr><td><b>&lt;header&gt;</b> <span class="sl">9</span></td><td>رأس للصفحة أو لقسم. حاوية للمحتوى التمهيدي (شعار، عنوان)</td><td>ممكن <b>أكثر من header</b> في الصفحة</td></tr>
<tr><td><b>&lt;nav&gt;</b> <span class="sl">10</span></td><td>مجموعة روابط تنقل</td><td>بس للمجموعات <b>الرئيسية</b> من الروابط</td></tr>
<tr><td><b>&lt;section&gt;</b> <span class="sl">11</span></td><td>قسم في الوثيقة. حسب W3C: "مجموعة محتوى بموضوع واحد، عادة لها عنوان"</td><td>الصفحة الرئيسية ممكن تنقسم: مقدمة، محتوى، تواصل</td></tr>
<tr><td><b>&lt;main&gt;</b> <span class="sl">13</span></td><td>المحتوى الرئيسي للوثيقة</td><td>محتواه <b>فريد</b> للصفحة، و<b>ما يصير أكثر من main واحد</b></td></tr>
<tr><td><b>&lt;footer&gt;</b> <span class="sl">14</span></td><td>تذييل للصفحة أو لقسم: الكاتب، حقوق النشر، روابط الشروط، معلومات التواصل</td><td>ممكن <b>أكثر من footer</b></td></tr>
<tr><td><b>&lt;article&gt;</b> <span class="sl">15</span></td><td>محتوى <b>مستقل بذاته</b>، يفهم لو انقرا لحاله</td><td>أمثلة: منشور منتدى، تدوينة blog، مقال جريدة</td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 12 (section داخل article)</b>Header و Navigation فوق، بعدين صندوق <b>Article</b> وداخله 3 صناديق <b>Section</b>، وتحت Footer. يعني المقال الواحد ممكن ينقسم لأقسام.<br><b>صورة سلايد 16 (article داخل main)</b>Header و Navigation، بعدين <b>Main</b> وداخله 3 صناديق <b>Article</b>، وتحت Footer. يعني المحتوى الرئيسي ممكن فيه مقالات كثيرة (مثل صفحة أخبار).</div>
<div class="box key"><b>section أو article؟ 🔸</b>اسألوا: لو قصيته وحطيته في موقع ثاني، يفهم لحاله؟ إذا نعم = article (تغريدة، خبر، تعليق). إذا لا وهو جزء من موضوع أكبر = section (فصل من مقال، قسم "تواصل معنا").</div>

<h1>5.3 div و aside و details/summary</h1>
<h2>div <span class="sl">18</span></h2>
<ul><li><b>غير دلالي (non-semantic)</b>: اسمه ما يقول شي عن محتواه.</li><li>حاوية لعناصر HTML ثانية، يستخدم لتجميع أجزاء الصفحة.</li><li>مع CSS ينسق مجموعات (blocks) من المحتوى.</li></ul>
<h2>aside <span class="sl">19 و20</span></h2>
<p>محتوى <b>جانبي</b> بعيد عن المحتوى اللي هو فيه (مثل <b>sidebar</b>)، بس لازم يكون <b>مرتبط</b> بالمحتوى المحيط.</p>
<div class="box img"><b>صورة سلايد 20</b>Header و Navigation، بعدين Main وداخله صفين، كل صف فيه <b>Article</b> وجنبه على اليمين <b>Aside</b> صغير، وتحت Footer.</div>
<h2>details و summary <span class="sl">21 إلى 23</span></h2>
<ul><li><b>&lt;details&gt;</b> = تفاصيل إضافية المستخدم يفتحها أو يسكرها. يسوي <b>widget تفاعلي</b>، وأي محتوى ينحط داخله.</li>
<li>المحتوى <b>مخفي</b> إلا لو حطينا attribute <b>open</b>.</li>
<li><b>&lt;summary&gt;</b> = العنوان الظاهر لـ details. نضغط عليه يفتح/يسكر.</li></ul>
<div class="box sx"><b>سلايد 23</b><pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
&lt;details open&gt;
&lt;summary&gt;Web browser&lt;/summary&gt;
&lt;p&gt;A web browser is a software program that allows a user to locate, access, and display web pages. Browsers are used primarily for displaying and accessing websites on the internet&lt;/p&gt;
&lt;/details&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>الناتج: سهم ▼ جنب "Web browser" والفقرة ظاهرة تحته (لأن فيه open). لو شلنا open يطلع ► Web browser بس، والفقرة تطلع لما نضغط.</div>

<h1>5.4 تنسيق العناصر الدلالية <span class="sl">سلايد 25 إلى 28</span></h1>
<pre>header, footer { text-align: center; text-transform: uppercase; color: red; }
aside { float: right; width: 250px; font-style: italic; }
nav { background-color: yellow; }
main { border: solid 4px red; border-radius: 37px; }
section { background-color: pink; font-weight: bold; text-indent: 15px; }
article { text-indent: 30px; }</pre>
<ul><li><code>header, footer</code>: الفاصلة تعني نفس التنسيق للاثنين (🔸 grouping selector).</li>
<li>aside مع float:right و width:250px يصير عمود جانبي على اليمين.</li>
<li>border-radius يدور زوايا إطار main.</li>
<li>text-indent يزيح أول سطر من الفقرة لداخل.</li></ul>
<div class="box warn"><b>أخطاء كتابة في السلايدات</b>سلايد 25 مكتوب <code>text-ransform</code> والصحيح <b>text-transform</b>. وسلايد 26 مكتوب <code>Aside</code> و <code>Nav</code> بحرف كبير؛ المتصفح يقبلها لأن أسماء عناصر HTML ما تفرق كبير وصغير، بس الأصح تكتبونها صغيرة.</div>
<div class="box sx"><b>سلايد 28: مثال كامل</b><pre>&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
header, footer { font-weight: bold; }
aside { color: blue; float: right; width: 150px; }
nav { background-color: pink; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;main style="border: dotted 3px red;"&gt;
&lt;header&gt;
&lt;nav&gt;
Home  About Us  Sign Up
&lt;/nav&gt;
&lt;/header&gt;
&lt;section&gt;
&lt;aside&gt;
&lt;img src="pic.jpg" height="100px" width="90px"&gt;
&lt;/aside&gt;
A search engine is a software program or script available through the Internet that searches documents and files for keywords ...
&lt;/section&gt;
&lt;section style="text-transform: capitalize; font-style: italic;"&gt;
For users, a search engine is accessed through a browser on their computer, smartphone, tablet ...
&lt;/section&gt;
&lt;/main&gt;
&lt;footer&gt;
Copyright - W3Schools.com&amp;copy;
&lt;/footer&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>الناتج: إطار أحمر منقط حول main، شريط تنقل وردي، الصورة على يمين القسم الأول والنص يلف حولها، القسم الثاني كل كلمة تبدأ بحرف كبير ومائل، والـ footer عريض وفيه ©.</div>

<div class="box key"><b>تمرين 🔸</b>ابنوا هيكل صفحة مدونة: رأس فيه اسم المدونة، روابط تنقل، محتوى رئيسي فيه تدوينتين، شريط جانبي "عن الكاتبة"، وتذييل.<pre>&lt;header&gt;&lt;h1&gt;Jana's Blog&lt;/h1&gt;&lt;/header&gt;
&lt;nav&gt;&lt;a href="index.html"&gt;Home&lt;/a&gt; &lt;a href="about.html"&gt;About&lt;/a&gt;&lt;/nav&gt;
&lt;main&gt;
  &lt;article&gt;&lt;h2&gt;My first post&lt;/h2&gt;&lt;p&gt;...&lt;/p&gt;&lt;/article&gt;
  &lt;article&gt;&lt;h2&gt;Exam tips&lt;/h2&gt;&lt;p&gt;...&lt;/p&gt;&lt;/article&gt;
&lt;/main&gt;
&lt;aside&gt;&lt;h3&gt;About the author&lt;/h3&gt;&lt;p&gt;...&lt;/p&gt;&lt;/aside&gt;
&lt;footer&gt;&amp;copy; 2026 Jana&lt;/footer&gt;</pre></div>
`,
defs:[
['Semantic element','An element whose name clearly describes its meaning to the browser and developer; helps screen readers and search engines.','4'],
['<header>','Header for a document or section; container for introductory content; can appear several times.','9'],
['<nav>','Defines a set of major navigation links.','10'],
['<section>','A thematic grouping of content, typically with a heading.','11'],
['<main>','The main, unique content of the document; only one per document.','13'],
['<footer>','Footer for a document or section: author, copyright, terms, contact; can appear several times.','14'],
['<article>','Independent, self-contained content, e.g. forum post, blog post, newspaper article.','15'],
['<div>','Non-semantic container used to group elements and style blocks with CSS.','18'],
['<aside>','Content aside from the main content (sidebar), related to its surroundings.','19'],
['<details>','Interactive widget with additional details the user can show or hide; hidden unless open is set.','21'],
['<summary>','Visible heading of a <details> element; clicking it shows or hides the details.','22'],
['text-indent','Indents the first line of text.','27'],
['border-radius','Rounds the corners of an element border.','27']],
quiz:[
['العنصر غير الدلالي من هذول:',['&lt;header&gt;','&lt;div&gt;','&lt;article&gt;','&lt;nav&gt;'],1,'سلايد 18.'],
['كم main مسموح في الصفحة؟',['واحد بس','اثنين','بلا حد','ولا واحد'],0,'سلايد 13.'],
['تدوينة blog مستقلة بذاتها تنحط في:',['&lt;aside&gt;','&lt;article&gt;','&lt;nav&gt;','&lt;summary&gt;'],1,'سلايد 15.'],
['الشريط الجانبي المرتبط بالمحتوى:',['&lt;aside&gt;','&lt;footer&gt;','&lt;section&gt;','&lt;main&gt;'],0,'سلايد 19.'],
['محتوى details يكون ظاهر لما نحط:',['visible','show','open','summary'],2,'سلايد 21.'],
['العنوان القابل للضغط داخل details:',['&lt;title&gt;','&lt;legend&gt;','&lt;summary&gt;','&lt;caption&gt;'],2,'سلايد 22.'],
['حقوق النشر ومعلومات التواصل عادة في:',['&lt;header&gt;','&lt;footer&gt;','&lt;nav&gt;','&lt;main&gt;'],1,'سلايد 14.'],
['ليش العناصر الدلالية مهمة؟',['تسرع الإنترنت','تساعد قارئات الشاشة ومحركات البحث','تلون الصفحة','تحمي الموقع'],1,'سلايد 4.'],
['nav مخصص لـ:',['أي رابط','المجموعات الرئيسية من روابط التنقل','الصور','النماذج'],1,'سلايد 10.'],
['هل ممكن أكثر من header في الصفحة؟',['لا','نعم'],1,'سلايد 9.']],
sum:`<h3>Chapter 5: HTML5 New Elements</h3><ul>
<li>Semantic elements describe their meaning to browsers and developers and help screen readers and search engines: header, nav, section, article, aside, main, footer, details, summary.</li>
<li>header (introductory content, can repeat), nav (major navigation links), section (thematic group with heading), main (unique main content, only one), footer (author, copyright, contact; can repeat), article (self-contained content such as a blog post).</li>
<li>div is a non-semantic container; aside is related side content (sidebar); details/summary create an expandable widget, hidden unless open is set.</li>
<li>Semantic elements are styled with CSS like any element, e.g. header, footer { text-align:center; } aside { float:right; width:250px; }.</li></ul>`});
