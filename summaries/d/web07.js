reg('web',{id:'c7',t:'الشابتر 7: التصميم المتجاوب Responsive',en:'Chapter 7: Responsive Design',
src:'المصدر: سلايدات Chapter 7_updated (16 سلايد). سلايد 4 و5 صور توضيحية بدون نص.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
الصفحة المتجاوبة والـ viewport ← النص المتجاوب بوحدة vw ← الصورة والفيديو المتجاوبين بـ max-width.</div>

<h1>7.1 الصفحة المتجاوبة</h1>
<p><span class="sl">سلايد 4 و5</span> صور توضيحية: صورة "Content is like water" (المحتوى مثل الماء ياخذ شكل الإناء، كأس أو قنينة)، وصورة نفس الموقع على شاشة كمبيوتر وتابلت وجوال.</p>
<p><b>Responsive Web Design</b> <span class="sl">6</span> = نستخدم HTML و CSS عشان الموقع <b>تلقائيا</b>: يتغير حجمه (resize)، يخفي أشياء (hide)، يصغر (shrink)، أو يكبر (enlarge)، عشان يطلع حلو على <b>كل الأجهزة</b> (desktop, tablet, phone).</p>
<p>هو استراتيجية تطوير هدفها <b>أفضل تجربة مستخدم</b> مهما كان الجهاز أو المتصفح.</p>
<h2>الـ Viewport <span class="sl">سلايد 7 و8</span></h2>
<p><b>Viewport</b> = المنطقة الظاهرة للمستخدم من الصفحة. تختلف حسب الجهاز: في الجوال أصغر من الكمبيوتر. نتحكم فيها بعنصر <code>&lt;meta&gt;</code>:</p>
<pre>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</pre>
<table class="stack"><thead><tr><th>الجزء</th><th>المعنى</th></tr></thead><tbody>
<tr><td>meta viewport</td><td>يعطي المتصفح تعليمات عن أبعاد الصفحة والتكبير</td></tr>
<tr><td><b>width=device-width</b></td><td>عرض الصفحة = عرض شاشة الجهاز (يختلف من جهاز لجهاز)</td></tr>
<tr><td><b>initial-scale=1.0</b></td><td>مستوى التكبير (zoom) أول ما تنفتح الصفحة</td></tr></tbody></table>
<div class="box ex"><b>🔸 بدونه شنو يصير؟</b>الجوال يتظاهر إن شاشته عريضة (حوالي 980px) ويصغر الصفحة كلها، فتطلع الحروف صغيرة جدا وتحتاجون تكبرون بأصابعك.</div>

<h1>7.2 النص المتجاوب <span class="sl">سلايد 10 و11</span></h1>
<p>حجم النص نحدده بوحدة <b>vw</b> = <b>viewport width</b>. <b>1vw = 1% من عرض الشاشة</b>.</p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
h1 { font-size: 10vw; color: red; }
p { font-size: 5vw; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;h1&gt;Responsive Text&lt;/h1&gt;
&lt;p&gt;Resize the browser window to see how the text size scales.&lt;/p&gt;
&lt;p&gt;Use the "vw" unit when sizing the text. 10vw will set the size to 10% of the viewport width.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</pre>
<div class="box ex"><b>احسبوها 🔸</b>شاشة عرضها 1000px: h1 = 10vw = 100px، و p = 5vw = 50px. جوال عرضه 400px: h1 = 40px، p = 20px.</div>

<h1>7.3 الصورة والفيديو المتجاوبين <span class="sl">سلايد 13 إلى 15</span></h1>
<ul><li>الصورة المتجاوبة تتأقلم تلقائيا مع حجم الشاشة.</li>
<li><b>max-width: 100%</b> = الصورة <b>تصغر</b> لو احتاجت، بس <b>ما تكبر أبدا</b> أكبر من حجمها الأصلي.</li>
<li><b>height: auto</b> = المتصفح يضبط الارتفاع بشكل صحيح (يحافظ على النسبة 🔸).</li></ul>
<div class="box sx"><b>سلايد 14: Responsive Image</b><pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;meta charset="UTF-8"&gt;
&lt;style&gt;
img { max-width: 100%; height: auto; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;img src="pic.jpg" height="250" width="400"&gt;
&lt;/body&gt;
&lt;/html&gt;</pre></div>
<div class="box sx"><b>سلايد 15: Responsive Video</b><pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
video { max-width: 100%; height: auto; }
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
&lt;video controls width="600px"&gt;
&lt;source src="movie.mp4"&gt;
&lt;/video&gt;
&lt;/body&gt;
&lt;/html&gt;</pre></div>
<div class="box key"><b>max-width أو width؟ 🔸</b><code>width: 100%</code> تخلي الصورة دايما بعرض الحاوية، حتى لو صارت أكبر من أصلها فتتشوه/تتكسر. <code>max-width: 100%</code> أذكى: تصغر بس. وفي سلايد 14 و15 فيه علامات تنصيص مايلة “ ” من PowerPoint؛ في الكود الحقيقي اكتبوها " ".</div>
`,
defs:[
['Responsive web design','Using HTML and CSS to automatically resize, hide, shrink or enlarge a website so it looks good on all devices.','6'],
['Viewport','The user\'s visible area of a web page; smaller on phones than computers.','7'],
['meta viewport','<meta name="viewport" content="width=device-width, initial-scale=1.0"> controls page dimensions and scaling.','8'],
['width=device-width','Sets the page width to follow the device screen width.','8'],
['initial-scale=1.0','Sets the initial zoom level when the page first loads.','8'],
['vw','Viewport width unit; 1vw = 1% of the viewport width.','10-11'],
['max-width: 100%','Image scales down if needed but never up beyond its original size.','13'],
['height: auto','Lets the browser handle image resizing properly.','13']],
quiz:[
['هدف التصميم المتجاوب:',['تسريع السيرفر','يطلع الموقع حلو على كل الأجهزة','حماية الموقع','تقليل الصور'],1,'سلايد 6.'],
['الـ viewport هو:',['حجم الملف','المنطقة الظاهرة من الصفحة للمستخدم','الـ header','عرض الصورة'],1,'سلايد 7.'],
['width=device-width يعني:',['عرض الصفحة 100px','عرض الصفحة يتبع عرض شاشة الجهاز','التكبير 100%','عرض الصورة'],1,'سلايد 8.'],
['initial-scale=1.0 يحدد:',['لون الصفحة','مستوى التكبير الأولي','عرض الخط','عدد الأعمدة'],1,'سلايد 8.'],
['font-size: 10vw يعني:',['10 pixels','10% من عرض الشاشة','10 نقاط','10 أضعاف'],1,'سلايد 11.'],
['max-width:100% للصورة:',['تكبر وتصغر','تصغر بس وما تكبر أكبر من أصلها','تختفي','تثبت حجمها'],1,'سلايد 13.'],
['الوسم المستخدم للتحكم بالـ viewport:',['&lt;style&gt;','&lt;meta&gt;','&lt;link&gt;','&lt;view&gt;'],1,'سلايد 7.']],
sum:`<h3>Chapter 7: Responsive Design</h3><ul>
<li>Responsive web design uses HTML and CSS to resize, hide, shrink or enlarge a site so it gives the best experience on any device.</li>
<li>The viewport is the visible area of a page; control it with &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;.</li>
<li>Responsive text uses the vw unit (1vw = 1% of viewport width).</li>
<li>Responsive images and videos use max-width:100%; height:auto; so they scale down but never above their original size.</li></ul>`});
