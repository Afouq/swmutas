reg('web',{id:'c3',t:'الشابتر 3: الصور والروابط والقوائم',en:'Chapter 3: Enhancing website with Image, Link and List',
src:'المصدر: سلايدات Chapter 3_updated (37 سلايد). أمثلة الروابط (سلايد 20 و22 و23 و24) وجدول مسارات الملفات (سلايد 26) والقائمة المتداخلة (سلايد 36) صور، قريتها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
الصور: img وخصائصه، أنواع الملفات، alt، الحجم، figure/figcaption ← عناصر Block و Inline ← الروابط: a و href، relative و absolute، رابط صورة، رابط إيميل، مسارات الملفات، target ← القوائم: ul و ol و dl ← القوائم المتداخلة.</div>

<h1>3.1 و 3.2 الصور</h1>
<p><span class="sl">سلايد 4</span> الصور تحسن التصميم وشكل الصفحة، وتعرض المعلومة بشكل بصري جذاب. تشمل الصور الفوتوغرافية والرسومات والمخططات والـ charts. والمفروض الصورة <b>تخدم هدف الصفحة</b> أو توضح المحتوى.</p>
<h2>عنصر img <span class="sl">سلايد 6 و7</span></h2>
<ul><li>الصور تنعرف بـ <code>&lt;img&gt;</code>.</li><li>هو عنصر <b>فاضي (empty)</b>: فيه attributes بس، <b>ما له tag إغلاق</b>.</li></ul>
<table class="stack"><thead><tr><th>Attribute</th><th>الشغل</th></tr></thead><tbody>
<tr><td><b>src</b></td><td>مكان/رابط ملف الصورة (URL)</td></tr>
<tr><td><b>alt</b></td><td>نص بديل يطلع لو الصورة ما انعرضت</td></tr>
<tr><td><b>height</b></td><td>الارتفاع بالـ pixels</td></tr>
<tr><td><b>width</b></td><td>العرض بالـ pixels</td></tr></tbody></table>
<pre>&lt;img src="flowers.jpg" alt="Beautiful Flowers" width="460" height="345"&gt;</pre>
<p><span class="sl">سلايد 9</span> قيمة alt لازم <b>توصف الصورة</b>. 🔸 فايدتها: لو الصورة ما حملت يطلع النص مكانها، وبرامج قراءة الشاشة للمكفوفين تقراها، ومحركات البحث تفهم الصورة.</p>
<div class="box warn"><b>ملاحظة على السلايد</b>مثال سلايد 9 مكتوب فيه اسم الملف <code>flowrs.jpg</code> وعلامات تنصيص مايلة “ ” من PowerPoint. في الكود الحقيقي لازم علامات عادية " " واسم الملف لازم يطابق اسم الملف الفعلي حرف حرف.</div>

<h2>أنواع ملفات الصور <span class="sl">سلايد 8</span></h2>
<table class="stack"><thead><tr><th>الصيغة</th><th>اسمها الكامل</th><th>المميزات حسب السلايد</th></tr></thead><tbody>
<tr><td><b>JPEG / JPG</b></td><td>Joint Photographic Experts Group</td><td>مصممة للصور الفوتوغرافية. تعرض ملايين الألوان بدون dithering، فتناسب تدرجات الألوان المعقدة في الصور.</td></tr>
<tr><td><b>PNG</b></td><td>Portable Network Graphics</td><td>ضغط <b>lossless</b> (ما يضيع شي من الجودة)، مثل GIF بس بدون قيود حقوق. انعملت كصيغة مفتوحة تبديل GIF، ألوان كاملة وضغط أحسن. <b>أكثر صيغة lossless مستخدمة في الإنترنت</b>.</td></tr></tbody></table>
<div class="box ex"><b>متى أستخدم أيهم؟ 🔸</b>صورة من كاميرا الجوال (منظر، أشخاص) ← JPG. شعار أو screenshot فيه نص أو خلفية شفافة ← PNG.</div>

<h2>أبعاد الصورة وحجم الملف <span class="sl">سلايد 10</span></h2>
<ul><li><b>Pixel</b> = أصغر عنصر ضوء أو لون في الشاشة اللي تعرض الصورة.</li>
<li>الدقة الشائعة في اللابتوبات: <b>1366 × 768</b> pixels.</li>
<li>عيب الصورة عالية الدقة: <b>حجم الملف كبير</b> (تبطئ الصفحة).</li>
<li>الحل: نستخدم برامج تعديل الصور عشان نسوي <b>optimize</b> ونصغر الحجم ووقت التحميل.</li></ul>

<h2>عنوان الصورة figcaption <span class="sl">سلايد 11</span></h2>
<p><code>&lt;figcaption&gt;</code> يحط caption (تعليق/عنوان) لعنصر <code>&lt;figure&gt;</code>.</p>
<pre>&lt;figure&gt;
  &lt;img src="sunset.png" height="300"&gt;
  &lt;figcaption&gt;Fig.1&lt;/figcaption&gt;
&lt;/figure&gt;</pre>

<h1>3.3 عناصر Block و Inline <span class="sl">سلايد 13 و14</span></h1>
<table class="stack"><thead><tr><th>المقارنة</th><th>Block</th><th>Inline</th></tr></thead><tbody>
<tr><td>العرض</td><td>ياخذ <b>كل العرض المتاح</b></td><td>ياخذ <b>العرض اللي يحتاجه بس</b></td></tr>
<tr><td>سطر جديد</td><td>يبدأ دايما في <b>سطر جديد</b></td><td><b>ما يبدأ</b> بسطر جديد</td></tr>
<tr><td>أمثلة السلايد</td><td>&lt;p&gt;، &lt;h1&gt;...&lt;h6&gt;، &lt;ol&gt;، &lt;ul&gt; (و &lt;hr&gt;)</td><td>&lt;a&gt;، &lt;img&gt;</td></tr></tbody></table>
<p><code>&lt;hr&gt;</code> يرسم <b>خط أفقي</b> عرض الصفحة. والقاعدة المهمة: <b>Block يقدر يحتوي Inline، والعكس ما يصير</b>.</p>
<div class="box ex"><b>مثال من الحياة 🔸</b>Block مثل رف في الدولاب: كل رف ياخذ عرض الدولاب كامل، والرف اللي بعده تحته. Inline مثل الكتب على الرف: تتصف جنب بعض وكل كتاب ياخذ عرضه بس. تقدرون تحطون كتب على رف، بس ما تحطون رف داخل كتاب.</div>

<h1>3.4 الروابط</h1>
<h2>المصطلحات <span class="sl">سلايد 16 و17</span></h2>
<ul><li><b>Hyperlink</b> = رابط في الصفحة يخلي المستخدم يتنقل في الموقع من صفحة لصفحة.</li>
<li><b>Link</b> = نص أو صورة أو محتوى يضغط عليه الزائر عشان المتصفح يروح لمكان معين.</li>
<li><b>Text link</b> (ويسمى <b>hypertext link</b>) = نص مربوط، يطلع <b>تحته خط وبلون مختلف</b> عن باقي النص.</li>
<li><b>Image link</b> = صورة كرابط، وبعض المواقع تحط لها إطار.</li></ul>
<h2>عنصر Anchor <span class="sl">سلايد 18</span></h2>
<p><code>&lt;a&gt;</code> و <code>&lt;/a&gt;</code> يسوون الرابط. والـ attribute <b>href</b> في tag الفتح يحدد الوجهة: صفحة، إيميل، ملف، رقم تلفون... وقيمة href هي محتوى الرابط (وين يودي).</p>
<table class="stack"><thead><tr><th>النوع</th><th>التعريف</th><th>المثال من الصور</th></tr></thead><tbody>
<tr><td><b>Relative link</b> <span class="sl">19 و20</span></td><td>يربط بصفحات <b>داخل نفس الموقع</b>. href فيه اسم الملف أو المسار واسم الملف.</td><td><code>&lt;a href="index.html"&gt;Home&lt;/a&gt;</code><br>الأجزاء: starting anchor tag، href attribute، file name of content to link to، text marked as link (Home)، closing anchor tag.</td></tr>
<tr><td><b>Absolute link</b> <span class="sl">21 و22</span></td><td>يربط بصفحات <b>برا الموقع</b>. href فيه URL كامل.</td><td><code>&lt;a href="http://www.cengage.com"&gt;Cengage&lt;/a&gt;</code><br>الأجزاء: http protocol، domain name، text marked as link.</td></tr>
<tr><td><b>Image link</b> <span class="sl">23</span></td><td>صورة تربط بصفحة داخل الموقع أو موقع ثاني أو إيميل أو تلفون.</td><td><code>&lt;a href="index.html"&gt;&lt;img src="image.png"&gt;&lt;/a&gt;</code> (الـ img داخل الـ a)</td></tr>
<tr><td><b>Email link</b> <span class="sl">24</span></td><td>يربط بإيميل: href فيه <b>mailto:</b> ثم الإيميل.</td><td><code>&lt;a href="mailto:forwardfitness@club.net"&gt;forwardfitness@club.net&lt;/a&gt;</code></td></tr></tbody></table>
<div class="box ex"><b>🔸 رابط تلفون</b>السلايد يذكر إن href ممكن يكون رقم تلفون. الطريقة: <code>&lt;a href="tel:+96899999999"&gt;Call us&lt;/a&gt;</code>.</div>

<h2>مسارات الملفات File paths <span class="sl">سلايد 25 و26</span></h2>
<p><b>File path</b> = يوصف مكان الملف في هيكل مجلدات الموقع. نستخدمه لما نربط ملفات خارجية: صفحات، صور، style sheets، JavaScript.</p>
<table class="stack"><thead><tr><th>المسار</th><th>المعنى</th></tr></thead><tbody>
<tr><td><code>&lt;img src="picture.jpg"&gt;</code></td><td>الملف في <b>نفس المجلد</b> اللي فيه الصفحة الحالية</td></tr>
<tr><td><code>&lt;img src="images/picture.jpg"&gt;</code></td><td>الملف في مجلد <b>images</b> داخل المجلد الحالي</td></tr>
<tr><td><code>&lt;img src="/images/picture.jpg"&gt;</code></td><td>الملف في مجلد images في <b>جذر (root)</b> الموقع</td></tr>
<tr><td><code>&lt;img src="../picture.jpg"&gt;</code></td><td>الملف في المجلد اللي <b>فوق المجلد الحالي بمستوى</b></td></tr></tbody></table>
<div class="box ex"><b>تمرين 🔸</b>عندكم: <code>site/pages/about.html</code> و <code>site/img/logo.png</code>. من داخل about.html كيف توصلون للشعار؟ تطلعون من pages لفوق (..) وتدخلون img: <code>&lt;img src="../img/logo.png"&gt;</code>.</div>

<h2>target: وين ينفتح الرابط <span class="sl">سلايد 27 و28</span></h2>
<table class="stack"><thead><tr><th>القيمة</th><th>المعنى</th><th>المثال</th></tr></thead><tbody>
<tr><td><b>_blank</b></td><td>تبويب أو نافذة <b>جديدة</b> (حسب إعداد المستخدم)</td><td><code>&lt;a href="example.com" target="_blank"&gt;Text Here&lt;/a&gt;</code></td></tr>
<tr><td><b>_self</b></td><td><b>نفس</b> التبويب/النافذة 🔸 (وهو الافتراضي)</td><td><code>&lt;a href="example.com" target="_self"&gt;Text Here&lt;/a&gt;</code></td></tr></tbody></table>
<div class="box warn"><b>🔸 انتبهوا</b>في أمثلة السلايد href="example.com" بدون https://، فالمتصفح يعتبره ملف داخل الموقع (relative). عشان يكون absolute لازم <code>href="https://example.com"</code>.</div>

<h1>3.5 القوائم <span class="sl">سلايد 30 إلى 34</span></h1>
<p><b>List</b> = يرتب النص في شكل عناصر (itemized). ثلاث أنواع:</p>
<table class="stack"><thead><tr><th>النوع</th><th>الـ tags</th><th>الشكل</th></tr></thead><tbody>
<tr><td><b>Unordered list</b></td><td><code>&lt;ul&gt;</code> وداخلها <code>&lt;li&gt;</code></td><td>نقاط (bullets)، بدون ترتيب معين</td></tr>
<tr><td><b>Ordered list</b></td><td><code>&lt;ol&gt;</code> وداخلها <code>&lt;li&gt;</code></td><td>أرقام أو حروف بالتسلسل</td></tr>
<tr><td><b>Description (definition) list</b></td><td><code>&lt;dl&gt;</code> وداخلها <code>&lt;dt&gt;</code> للمصطلح و <code>&lt;dd&gt;</code> للتعريف</td><td>مصطلح وتحته تعريفه بمسافة</td></tr></tbody></table>
<pre>&lt;ul&gt;
  &lt;li&gt;First item&lt;/li&gt;
  &lt;li&gt;Second item&lt;/li&gt;
&lt;/ul&gt;

&lt;ol&gt;
  &lt;li&gt;First item&lt;/li&gt;
  &lt;li&gt;Second item&lt;/li&gt;
&lt;/ol&gt;

&lt;dl&gt;
  &lt;dt&gt;First term&lt;/dt&gt;
  &lt;dd&gt;First definition&lt;/dd&gt;
  &lt;dt&gt;Second term&lt;/dt&gt;
  &lt;dd&gt;Second definition - part 1&lt;/dd&gt;
  &lt;dd&gt;Second definition - part 2&lt;/dd&gt;
&lt;/dl&gt;</pre>
<p>لاحظوا في dl: المصطلح الواحد ممكن يكون له أكثر من dd.</p>

<h1>3.6 القائمة المتداخلة <span class="sl">سلايد 36</span></h1>
<p><b>Nested list</b> = قائمة داخل قائمة. مثال السلايد:</p>
<pre>&lt;ol&gt;
  &lt;li&gt;IT
     &lt;ul&gt;
       &lt;li&gt;DB&lt;/li&gt;
       &lt;li&gt;NW&lt;/li&gt;
     &lt;/ul&gt;
  &lt;/li&gt;
  &lt;li&gt;Business&lt;/li&gt;
&lt;/ol&gt;</pre>
<p><b>الناتج 🔸</b>: 1. IT وتحته نقطتين DB و NW بمسافة لداخل، بعدين 2. Business.</p>
<div class="box warn"><b>أهم نقطة 🔸</b>القائمة الداخلية تنحط <b>داخل الـ li</b> (قبل &lt;/li&gt;)، ليس بين li و li.</div>
`,
defs:[
['<img>','Empty element (no closing tag) that adds an image; attributes src, alt, height, width.','6-7'],
['src','Identifies the image file (URL) being inserted.','7'],
['alt','Alternate text shown if the image cannot be displayed; should describe the image.','7, 9'],
['JPEG','Joint Photographic Experts Group; designed for photographs, millions of colours.','8'],
['PNG','Portable Network Graphics; lossless compression, open replacement for GIF; most used lossless format on the web.','8'],
['Pixel','The smallest element of light or colour on a display device.','10'],
['<figcaption>','Defines a caption for a <figure> element.','11'],
['Block element','Takes the full available width and starts on a new line, e.g. p, h1-h6, ol, ul.','13'],
['Inline element','Takes only the required width and does not start a new line, e.g. a, img.','14'],
['<hr>','Displays a horizontal line across the page.','13'],
['Hyperlink','A link that lets users navigate from one page to another.','16'],
['Text link (hypertext link)','Text coded as a link; underlined and in a different colour.','16-17'],
['Anchor <a>','Creates a hyperlink; the href attribute identifies the destination.','18'],
['Relative link','Links to pages within the same website using a file name or path.','19'],
['Absolute link','Links to pages outside the website using a full URL.','21'],
['Email link','href="mailto:" followed by the email address.','24'],
['File path','Describes the location of a file in the website folder structure.','25'],
['target="_blank"','Opens the link in a new tab or window.','27'],
['target="_self"','Opens the link in the same tab or window.','28'],
['<ul>','Unordered (bulleted) list; items in <li>.','30'],
['<ol>','Ordered list using numbers or letters; items in <li>.','32'],
['<dl>, <dt>, <dd>','Description list: term in dt, description in dd.','33'],
['Nested list','A list inside another list.','36']],
quiz:[
['عنصر img:',['له tag إغلاق','عنصر فاضي بدون إغلاق','لازم يكون داخل figure','block element'],1,'سلايد 6.'],
['الـ attribute اللي يطلع نص لو الصورة ما انعرضت:',['src','title','alt','href'],2,'سلايد 7.'],
['الصيغة lossless البديلة لـ GIF:',['JPEG','PNG','BMP','MP4'],1,'سلايد 8.'],
['عيب الصورة عالية الدقة:',['ألوان أقل','حجم ملف كبير','ما تنعرض','تصير inline'],1,'سلايد 10.'],
['أي واحد inline؟',['&lt;p&gt;','&lt;h1&gt;','&lt;a&gt;','&lt;ul&gt;'],2,'سلايد 14.'],
['الرابط لصفحة داخل نفس الموقع اسمه:',['Absolute','Relative','Email','External'],1,'سلايد 19.'],
['رابط الإيميل يبدأ href فيه بـ:',['email:','mailto:','http:','tel:'],1,'سلايد 24.'],
['src="../pic.jpg" يعني الصورة:',['في نفس المجلد','في مجلد فوق بمستوى','في جذر الموقع','في مجلد pic'],1,'سلايد 26.'],
['عشان الرابط ينفتح في تبويب جديد:',['target="_self"','target="_new"','target="_blank"','target="_top"'],2,'سلايد 27.'],
['القائمة المرقمة:',['&lt;ul&gt;','&lt;ol&gt;','&lt;dl&gt;','&lt;li&gt;'],1,'سلايد 32.'],
['في description list التعريف يكون في:',['&lt;dt&gt;','&lt;dd&gt;','&lt;li&gt;','&lt;dl&gt;'],1,'سلايد 33.'],
['caption الصورة يكون بـ:',['&lt;caption&gt;','&lt;figcaption&gt;','&lt;alt&gt;','&lt;title&gt;'],1,'سلايد 11.']],
sum:`<h3>Chapter 3: Images, Links and Lists</h3><ul>
<li>&lt;img&gt; is an empty element with src, alt, width and height. JPEG suits photos; PNG is lossless and replaced GIF. High resolution means larger files, so optimise images. &lt;figure&gt; with &lt;figcaption&gt; adds a caption.</li>
<li>Block elements take full width and start a new line (p, h1–h6, ul, ol, hr); inline elements take only needed width (a, img). Block can contain inline, not the reverse.</li>
<li>&lt;a href&gt; creates links: relative (same site), absolute (full URL), image links, email (mailto:). File paths: same folder, subfolder, /root, ../ one level up. target="_blank" opens a new tab, "_self" the same tab.</li>
<li>Lists: ul (bullets), ol (numbers/letters), dl with dt/dd (descriptions). Nested lists go inside an li.</li></ul>`});
