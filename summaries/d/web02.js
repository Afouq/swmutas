reg('web',{id:'c2',t:'الشابتر 2: البداية مع HTML5',en:'Chapter 2: Getting started with HTML5',
src:'المصدر: سلايدات Chapter 2_updated (20 سلايد). سلايد 4 (رسمة الهيكل) وسلايد 19 (الرموز الخاصة) صور، قريتها ووصفتها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
مقدمة HTML5 ← هيكل الصفحة الأساسي ← العناوين h1 إلى h6 و br ← الفقرة p وأول صفحة كاملة ← التعليقات ← تنسيق النص (mark, strong, b, em, i, u, ins, del, s, q, sup, sub) ← الرموز الخاصة (entities).<br>هذا أساس كل الشباتر اللي بعده. أي سؤال كود في الامتحان يبدأ بهذا الهيكل.</div>

<h1>2.1 مقدمة HTML5 وهيكل الصفحة</h1>
<p><b>HTML</b> = HyperText Markup Language، لغة ترميز (markup) نكتب فيها محتوى صفحة الويب بالـ <b>tags</b>. <b>HTML5</b> هو الإصدار الحالي. 🔸 أغلب العناصر لها tag فتح مثل <code>&lt;p&gt;</code> و tag إغلاق فيه شرطة مثل <code>&lt;/p&gt;</code>، والمحتوى بينهم. والـ <b>attribute</b> معلومة إضافية نكتبها داخل tag الفتح مثل <code>lang="en"</code>.</p>
<h2>الهيكل الأساسي <span class="sl">سلايد 4</span></h2>
<div class="box img"><b>صورة سلايد 4</b>رسمة توضح: <code>&lt;!DOCTYPE html&gt;</code> = <b>DOCTYPE declaration</b>. بعده <code>&lt;html&gt;</code> وداخله جزئين: <code>&lt;head&gt;...&lt;/head&gt;</code> = <b>head element</b>، و <code>&lt;body&gt;...&lt;/body&gt;</code> = <b>body element</b>، وكل اللي بين &lt;html&gt; و &lt;/html&gt; اسمه <b>document tree</b>.</div>
<table class="stack"><thead><tr><th>Tag</th><th>المعنى <span class="sl">سلايد 5 و6</span></th></tr></thead><tbody>
<tr><td><code>&lt;!DOCTYPE&gt;</code></td><td>يحدد إصدار HTML المستخدم في الصفحة، وهنا HTML5. (ليس tag عادي وما له إغلاق 🔸)</td></tr>
<tr><td><code>&lt;html&gt;</code></td><td>يفتح الصفحة. ما ينكتب شي بعد &lt;/html&gt;. الـ attribute <b>lang</b> يحدد لغة الصفحة الأساسية بكود ISO (en للإنجليزي).</td></tr>
<tr><td><code>&lt;head&gt;</code></td><td>قسم ما يظهر في نافذة المتصفح. فيه معلومات عن الصفحة اسمها <b>metadata</b>، وممكن فيه ربط ملفات CSS و scripts خارجية. يقفل بـ &lt;/head&gt;.</td></tr>
<tr><td><code>&lt;meta&gt;</code></td><td>يعطي المتصفح metadata. الـ attribute <b>charset</b> يحدد ترميز الحروف، والمفروض دايما <b>UTF-8</b>. <b>ما يحتاج tag إغلاق</b>.</td></tr>
<tr><td><code>&lt;title&gt;</code></td><td>عنوان الصفحة. يظهر على <b>تبويب (tab)</b> المتصفح أو شريط العنوان، ليس داخل الصفحة.</td></tr>
<tr><td><code>&lt;body&gt;</code></td><td>الجزء اللي يشوفه المستخدم: كل المحتوى المرئي والمسموع. ما ينكتب شي بعد &lt;/body&gt;.</td></tr>
<tr><td><code>&lt;h1&gt;</code> إلى <code>&lt;h6&gt;</code></td><td>العناوين (headings).</td></tr>
<tr><td><code>&lt;p&gt;</code></td><td>فقرة نص عادية.</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>الصفحة مثل رسالة: الـ <b>head</b> مثل الظرف من برا (العنوان، نوع الورق) ما ينقرا كمحتوى، والـ <b>body</b> هو الرسالة نفسها اللي يقراها الشخص. والـ title مثل الاسم المكتوب على الظرف.</div>
<h2>لغة الصفحة <span class="sl">سلايد 7</span></h2>
<p>من الممارسات الجيدة تحدد لغة الصفحة في عنصر html: <code>&lt;html lang="en"&gt;</code>. هذا <b>بس</b> يحدد كود اللغة (en = English) لكل نص الصفحة، ما يترجم شي.</p>

<h1>2.2 العناوين وكسر السطر <span class="sl">سلايد 9</span></h1>
<pre>&lt;h1&gt;Heading 1&lt;/h1&gt;
&lt;h2&gt;Heading 2&lt;/h2&gt;
&lt;h3&gt;Heading 3&lt;/h3&gt;
&lt;h4&gt;Heading 4&lt;/h4&gt;
&lt;h5&gt;Heading 5&lt;/h5&gt;
&lt;h6&gt;Heading 6&lt;/h6&gt;</pre>
<p>h1 أكبر وأهم عنوان، و h6 أصغرهم. <code>&lt;br&gt;</code> يدخل <b>سطر جديد واحد</b> داخل النص، وهو عنصر فاضي (ما له إغلاق 🔸).</p>
<div class="box warn"><b>🔸 خطأ شائع</b>ما نختار h3 عشان "حجمه حلو". العناوين ترتيب أهمية، والحجم نغيره بـ CSS. وما فيه h7.</div>

<h1>2.3 الفقرة وأول صفحة كاملة <span class="sl">سلايد 11</span></h1>
<pre>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
&lt;title&gt;Page Title&lt;/title&gt;
&lt;meta charset="UTF-8"&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;h2&gt;My Website&lt;/h2&gt;
&lt;p&gt;Welcome to my page&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
<p><b>الناتج 🔸</b>: على التبويب يطلع "Page Title"، وداخل الصفحة عنوان عريض "My Website" وتحته سطر "Welcome to my page".</p>

<h1>2.4 التعليقات <span class="sl">سلايد 13</span></h1>
<p>Comments نستخدمها نترك ملاحظات لنفسنا أو للمطورين. تبدأ بـ <code>&lt;!--</code> وتنتهي بـ <code>--&gt;</code>، و<b>ما تظهر في المتصفح</b>.</p>
<pre>&lt;!-- This is an example --&gt;</pre>

<h1>2.5 تنسيق النص <span class="sl">سلايد 15 إلى 17</span></h1>
<table class="stack"><thead><tr><th>Tag</th><th>الشغل</th><th>شكله عادة</th></tr></thead><tbody>
<tr><td><code>&lt;mark&gt;</code></td><td>تمييز/تظليل نص. <b>جديد في HTML5</b></td><td><mark>خلفية صفرا</mark></td></tr>
<tr><td><code>&lt;strong&gt;</code> أو <code>&lt;b&gt;</code></td><td>نص عريض (Bold)</td><td><b>عريض</b></td></tr>
<tr><td><code>&lt;em&gt;</code> أو <code>&lt;i&gt;</code></td><td>نص مائل (Italic)</td><td><i>مائل</i></td></tr>
<tr><td><code>&lt;u&gt;</code></td><td>تحته خط</td><td><u>underlined</u></td></tr>
<tr><td><code>&lt;ins&gt;</code></td><td>نص <b>مضاف</b> (inserted). المتصفح عادة يحط تحته خط</td><td><ins>New Text</ins></td></tr>
<tr><td><code>&lt;del&gt;</code></td><td>نص <b>محذوف</b>. المتصفح عادة يشطبه</td><td><del>Deleted</del></td></tr>
<tr><td><code>&lt;s&gt;</code></td><td>نص عليه خط (strikethrough)</td><td><s>Text</s></td></tr>
<tr><td><code>&lt;q&gt;</code></td><td>اقتباس قصير (يحط علامات تنصيص)</td><td><q>Text</q></td></tr>
<tr><td><code>&lt;sup&gt;</code></td><td>Superscript: فوق السطر</td><td>x<sup>2</sup></td></tr>
<tr><td><code>&lt;sub&gt;</code></td><td>Subscript: تحت السطر</td><td>H<sub>2</sub>O</td></tr></tbody></table>
<div class="box ex"><b>فرق دقيق 🔸</b>strong و b شكلهم واحد، بس strong معناه "مهم" (semantic) و b بس شكل. نفس الشي em (تأكيد) و i (شكل). و del و s الاثنين يشطبون، بس del معناه انحذف من الوثيقة، و s معناه النص ما عاد صحيح. للامتحان: احفظوا أي tag يسوي أي شكل.</div>
<pre>&lt;p&gt;Area = r&lt;sup&gt;2&lt;/sup&gt; x 3.14&lt;/p&gt;
&lt;p&gt;Water is H&lt;sub&gt;2&lt;/sub&gt;O&lt;/p&gt;
&lt;p&gt;Price: &lt;del&gt;20 OMR&lt;/del&gt; &lt;ins&gt;15 OMR&lt;/ins&gt;&lt;/p&gt;
&lt;p&gt;She said &lt;q&gt;Study well&lt;/q&gt;&lt;/p&gt;</pre>

<h1>2.6 الرموز الخاصة <span class="sl">سلايد 19</span></h1>
<p>بعض الرموز ما نقدر نكتبها مباشرة، فنكتب <b>entity name</b>: تبدأ بـ <b>&amp;</b> وتنتهي بـ <b>;</b>.</p>
<table class="stack"><thead><tr><th>الوصف</th><th>Entity</th><th>الناتج</th></tr></thead><tbody>
<tr><td>Euro</td><td><code>&amp;euro;</code></td><td>€</td></tr>
<tr><td>Dollar</td><td><code>&amp;dollar;</code></td><td>$</td></tr>
<tr><td>Copyright</td><td><code>&amp;copy;</code></td><td>©</td></tr>
<tr><td>Registered</td><td><code>&amp;reg;</code></td><td>®</td></tr>
<tr><td>Trademark</td><td><code>&amp;trade;</code></td><td>™</td></tr>
<tr><td>Phone</td><td><code>&amp;phone;</code></td><td>☎</td></tr>
<tr><td>Non breaking space</td><td><code>&amp;nbsp;</code></td><td>مسافة ما ينكسر عندها السطر</td></tr></tbody></table>
<div class="box ex"><b>🔸 إضافة مفيدة</b>المتصفح يدمج المسافات الكثيرة في مسافة وحدة، فلو تبون 3 مسافات اكتبوا <code>&amp;nbsp;&amp;nbsp;&amp;nbsp;</code>. وأشهر رمزين بعد: <code>&amp;lt;</code> = &lt; و <code>&amp;gt;</code> = &gt; (عشان تكتبون tag كنص بدون ما ينفذ).</div>

<div class="box key"><b>تمرين 🔸</b>اكتبوا صفحة عنوان تبويبها "My CV"، فيها h1 باسمك، وفقرة فيها كلمة عريضة وكلمة مظللة، وسطر "© 2026".<pre>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
&lt;meta charset="UTF-8"&gt;
&lt;title&gt;My CV&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;h1&gt;Jana&lt;/h1&gt;
&lt;p&gt;I am a &lt;strong&gt;UTAS&lt;/strong&gt; student who loves &lt;mark&gt;web design&lt;/mark&gt;.&lt;/p&gt;
&lt;p&gt;&amp;copy; 2026&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre></div>
`,
defs:[
['HTML','HyperText Markup Language: the markup language used to structure web page content with tags.','3'],
['<!DOCTYPE>','Defines the HTML version used in the document (HTML5).','5'],
['<html>','Opens the page; the lang attribute declares the primary language (ISO code, e.g. en).','5, 7'],
['<head>','Section not shown in the browser window; holds metadata and links to stylesheets and scripts.','5'],
['Metadata','Information about the HTML document, placed in the head.','5'],
['<meta charset>','Declares character encoding; should be UTF-8; needs no closing tag.','5'],
['<title>','Page title shown on the browser tab or title bar.','6'],
['<body>','The visible/audible content of the page.','6'],
['<h1>–<h6>','Headings, h1 most important, h6 least.','6, 9'],
['<br>','Inserts a single line break.','9'],
['<p>','A paragraph of text.','6'],
['HTML comment','<!-- ... -->; notes in the code not displayed by the browser.','13'],
['<mark>','New in HTML5; highlights text.','15'],
['<strong> / <b>','Bold text.','15'],
['<em> / <i>','Italic text.','15'],
['<ins>','Inserted text, usually underlined.','16'],
['<del>','Deleted text, usually struck through.','16'],
['<s>','Text with a line through it.','16'],
['<q>','Short quotation.','16'],
['<sup> / <sub>','Superscript / subscript text.','17'],
['Entity','Special character code starting with & and ending with ;, e.g. &copy; &nbsp;.','19']],
quiz:[
['أي tag يحدد إن الصفحة HTML5؟',['&lt;html&gt;','&lt;!DOCTYPE html&gt;','&lt;meta&gt;','&lt;head&gt;'],1,'سلايد 5.'],
['وين يظهر نص &lt;title&gt;؟',['أول الصفحة','على تبويب المتصفح','في الـ footer','ما يظهر أبدا'],1,'سلايد 6.'],
['الـ attribute اللي يحدد ترميز الحروف:',['lang','charset','src','href'],1,'سلايد 5: charset="UTF-8".'],
['أي عنصر ما يحتاج tag إغلاق؟',['&lt;p&gt;','&lt;title&gt;','&lt;meta&gt;','&lt;body&gt;'],2,'سلايد 5.'],
['أصغر عنوان:',['h1','h6','h7','h0'],1,'سلايد 9.'],
['كيف يبدأ التعليق في HTML؟',['//','/*','&lt;!--','#'],2,'سلايد 13.'],
['العنصر الجديد في HTML5 لتظليل النص:',['&lt;mark&gt;','&lt;b&gt;','&lt;u&gt;','&lt;em&gt;'],0,'سلايد 15.'],
['لكتابة H₂O نستخدم:',['&lt;sup&gt;','&lt;sub&gt;','&lt;small&gt;','&lt;q&gt;'],1,'سلايد 17.'],
['النص اللي المتصفح عادة يشطبه:',['&lt;ins&gt;','&lt;del&gt;','&lt;u&gt;','&lt;mark&gt;'],1,'سلايد 16.'],
['الـ entity لرمز ©:',['&amp;copyright;','&amp;copy;','&amp;c;','&amp;reg;'],1,'سلايد 19.'],
['lang="en" في &lt;html&gt; يعني:',['يترجم الصفحة','يحدد إن لغة الصفحة إنجليزي','يغير الخط','يربط CSS'],1,'سلايد 7.']],
sum:`<h3>Chapter 2: Getting started with HTML5</h3><ul>
<li>An HTML5 document starts with &lt;!DOCTYPE html&gt;, then &lt;html lang="en"&gt; containing &lt;head&gt; (metadata: &lt;meta charset="UTF-8"&gt;, &lt;title&gt;) and &lt;body&gt; (visible content).</li>
<li>Headings h1–h6, paragraph &lt;p&gt;, line break &lt;br&gt;. Comments use &lt;!-- --&gt; and are not displayed.</li>
<li>Text formatting: mark (highlight, new in HTML5), strong/b (bold), em/i (italic), u (underline), ins (inserted), del (deleted), s (strikethrough), q (short quote), sup and sub.</li>
<li>Special characters are written as entities: &amp;euro; &amp;dollar; &amp;copy; &amp;reg; &amp;trade; &amp;phone; &amp;nbsp;.</li></ul>`});
