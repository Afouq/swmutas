reg('web',{id:'c10',t:'الشابتر 10: الإطارات iframe',en:'Chapter 10: HTML iframes',
src:'المصدر: سلايدات Chapter 10_updated (11 سلايد). كود سلايد 6 وصور التنسيق قريتها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
شنو iframe ← خصائصه ← استخدامه كهدف للروابط ← تنسيق حدوده.</div>

<h1>10.1 iframe <span class="sl">سلايد 3 و4</span></h1>
<p><b>iframe (inline frame)</b> = يعرض <b>صفحة ويب داخل صفحة ويب</b>. يضمن وثيقة ثانية داخل الوثيقة الحالية، مع scrollbars وحدود. الرابط في src ممكن يكون <b>absolute أو relative</b>.</p>
<pre>&lt;iframe src="url" title="description"&gt;&lt;/iframe&gt;</pre>
<div class="box ex"><b>مثال من الحياة 🔸</b>مثل شاشة تلفزيون صغيرة معلقة في غرفتك: الغرفة صفحتك، والشاشة تعرض محتوى من مكان ثاني (موقع، فيديو، خريطة Google).</div>
<table class="stack"><thead><tr><th>Attribute</th><th>الشغل</th></tr></thead><tbody>
<tr><td><b>src</b></td><td>عنوان الصفحة اللي تنعرض داخله</td></tr>
<tr><td><b>width</b></td><td>العرض بالـ pixels أو %</td></tr>
<tr><td><b>height</b></td><td>الارتفاع بالـ pixels أو %</td></tr>
<tr><td><b>name</b></td><td>اسم الإطار، نستخدمه مع &lt;a&gt; عشان نغير src حقه</td></tr></tbody></table>

<h1>10.2 iframe كهدف للرابط <span class="sl">سلايد 5 و6</span></h1>
<pre>&lt;iframe src="webpage.html" name="myiframe"&gt;&lt;/iframe&gt;
&lt;a href="different_webpage.html" target="myiframe"&gt;Change the iframe content&lt;/a&gt;</pre>
<p>نعطي الإطار <b>name</b>، وفي الرابط نحط <b>target</b> = نفس الاسم. لما نضغط الرابط، الصفحة تنفتح <b>داخل الإطار</b> ليس في نافذة جديدة.</p>
<div class="box sx"><b>سلايد 6</b><pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
    &lt;body&gt;
        &lt;h2&gt;iFrame Example&lt;/h2&gt;
        &lt;iframe src="https://www.timesofoman.com" height="600px" width="100%" name="f1"&gt; &lt;/iframe&gt;

        &lt;p&gt;&lt;a href="hello.html" target="f1"&gt;Hello Page&lt;/a&gt;&lt;/p&gt;

        &lt;p&gt;&lt;a href="https://www.shct.edu.om" target="f1"&gt;UTAS-Shinas Website&lt;/a&gt;&lt;/p&gt;

        &lt;p&gt;&lt;a href="video.mp4" target="f1"&gt;Video Playback&lt;/a&gt;&lt;/p&gt;
    &lt;/body&gt;
&lt;/html&gt;</pre>الإطار يبدأ يعرض موقع Times of Oman. الروابط الثلاثة كلها target="f1"، فلما تضغطون أي واحد، محتواه (صفحة hello.html، أو موقع الكلية، أو الفيديو) يتحمل <b>داخل نفس الإطار</b> بدل نافذة جديدة. سلايد 7 إلى 9 صور لهالشي: نفس الصفحة والإطار يتغير محتواه.</div>
<div class="box warn"><b>🔸 معلومة عملية</b>بعض المواقع الكبيرة تمنع عرضها داخل iframe (لأسباب أمنية)، فيطلع الإطار فاضي أو رسالة رفض. هذا ليس غلط في كودك.</div>

<h1>10.3 تنسيق الإطار <span class="sl">سلايد 10</span></h1>
<p>افتراضيا iframe له إطار. نغيره أو نشيله بـ CSS:</p>
<pre>&lt;iframe src="demo_iframe.html" style="border:5px double red;"&gt;&lt;/iframe&gt;
&lt;iframe src="demo_iframe.html" style="border:none;"&gt;&lt;/iframe&gt;</pre>
<ul><li><code>border:5px double red</code> = إطار سمكه 5px، خطين، أحمر.</li><li><code>border:none</code> = بدون إطار، فيطلع المحتوى كأنه جزء من الصفحة.</li></ul>
`,
defs:[
['iframe','Inline frame: displays a web page within a web page.','3'],
['src (iframe)','URL of the page shown in the iframe.','4'],
['name (iframe)','Name used as a link target.','4-5'],
['target="name"','Opens a link inside the iframe with that name.','5-6'],
['border: none','Removes the default iframe border.','10']],
quiz:[
['iframe يستخدم عشان:',['يرسم جدول','يعرض صفحة داخل صفحة','يرسل نموذج','يشغل صوت'],1,'سلايد 3.'],
['عشان رابط يفتح داخل iframe اسمه f1:',['href="f1"','target="f1"','name="f1"','src="f1"'],1,'سلايد 5 و6.'],
['نشيل إطار iframe بـ:',['border:none','frame:0','outline:hidden','display:none'],0,'سلايد 10.'],
['الخاصية اللي تحدد الصفحة المعروضة في iframe:',['href','src','link','url'],1,'سلايد 4.']],
sum:`<h3>Chapter 10: HTML iframes</h3><ul>
<li>An iframe (inline frame) displays a web page within a web page: &lt;iframe src="url" title="..."&gt;.</li>
<li>Attributes: src, width, height, name.</li>
<li>A link with target equal to the iframe's name opens inside that iframe.</li>
<li>Style the border with CSS, e.g. border:5px double red or border:none.</li></ul>`});
