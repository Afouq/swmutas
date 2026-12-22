reg('web',{id:'c6',t:'الشابتر 6: الوسائط (الفيديو والصوت)',en:'Chapter 6: HTML Media',
src:'المصدر: سلايدات Chapter 6_updated (13 سلايد). أكواد سلايد 7 و8 و11 صور، قريتها ونقلتها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
ليش نضيف وسائط ← الصيغ المدعومة ← عنصر video وخصائصه ← عنصر audio ← الخصائص المشتركة (controls, autoplay, muted, loop).</div>

<h1>ليش نضيف وسائط للصفحة؟ <span class="sl">سلايد 3</span></h1>
<ul><li>تقوي رسالة الموقع.</li><li>تعطي جو (ambience) للموقع.</li><li>توضح منتج أو خدمة.</li><li>تسويق قليل التكلفة.</li><li>الفيديو يساعد في <b>SEO</b> (تحسين الظهور في محركات البحث).</li><li>للترفيه.</li></ul>

<h1>الصيغ المدعومة <span class="sl">سلايد 4</span></h1>
<p>عنصرين <code>&lt;audio&gt;</code> و <code>&lt;video&gt;</code> يشغلون الصوت والفيديو <b>بدون plug-ins</b>.</p>
<table class="stack"><thead><tr><th>النوع</th><th>الصيغ المدعومة في HTML</th></tr></thead><tbody>
<tr><td>صوت</td><td><b>MP3</b>, WAV, OGG</td></tr>
<tr><td>فيديو</td><td><b>MP4</b>, WebM, Ogg</td></tr></tbody></table>
<ul><li>YouTube ينصح بـ <b>MP4</b>.</li><li><b>MP3 و MP4</b> مدعومين في المتصفحات الشائعة.</li></ul>

<h1>6.1 الفيديو <span class="sl">سلايد 6 إلى 8</span></h1>
<ul><li><code>&lt;video&gt;</code> = الطريقة القياسية في HTML5 لتضمين فيديو.</li>
<li><b>src</b> = ملف الفيديو.</li>
<li><b>controls</b> = يضيف أزرار تشغيل، إيقاف، صوت.</li>
<li>حطوا <b>width و height</b>. لو ما حطيتوهم المتصفح ما يعرف حجم الفيديو، فالصفحة <b>تتحرك/ترمش (flicker)</b> وقت التحميل.</li>
<li><code>&lt;source&gt;</code> يعطي صيغ بديلة، والمتصفح <b>ياخذ أول صيغة يعرفها</b>.</li>
<li>النص بين &lt;video&gt; و &lt;/video&gt; يطلع <b>بس</b> في المتصفحات اللي ما تدعم video.</li></ul>
<div class="box sx"><b>سلايد 7</b><pre>&lt;video width="320" height="240" controls&gt;
  &lt;source src="movie.mp4" type="video/mp4"&gt;
  &lt;source src="movie.ogg" type="video/ogg"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</pre></div>
<div class="box sx"><b>سلايد 8: التشغيل التلقائي</b><pre>&lt;video width="320" height="240" autoplay&gt;
  &lt;source src="movie.mp4" type="video/mp4"&gt;
  &lt;source src="movie.ogg" type="video/ogg"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</pre></div>
<div class="box warn"><b>🔸 معلومة عملية</b>أغلب المتصفحات الحين ما تشغل فيديو autoplay فيه صوت. عشان يشتغل تلقائي فعلا نضيف muted: <code>&lt;video autoplay muted&gt;</code>. وفي المثال هذا ما فيه controls فما بتطلع أزرار.</div>

<h1>6.2 الصوت <span class="sl">سلايد 10 و11</span></h1>
<ul><li><code>&lt;audio&gt;</code> = الطريقة القياسية لتضمين ملف صوتي.</li><li>نفس الفكرة: src، و source للصيغ البديلة (ياخذ أول صيغة يعرفها)، والنص الداخلي للمتصفحات اللي ما تدعمه.</li></ul>
<div class="box sx"><b>سلايد 11</b><pre>&lt;audio controls&gt;
  &lt;source src="horse.ogg" type="audio/ogg"&gt;
  &lt;source src="horse.mp3" type="audio/mpeg"&gt;
  Your browser does not support the audio element.
&lt;/audio&gt;</pre>لاحظوا: نوع MP3 يكتب <b>audio/mpeg</b> ليس audio/mp3.</div>

<h1>الخصائص المشتركة <span class="sl">سلايد 12</span></h1>
<table class="stack"><thead><tr><th>Attribute</th><th>الشغل</th></tr></thead><tbody>
<tr><td><b>controls</b></td><td>أزرار play, pause, volume</td></tr>
<tr><td><b>autoplay</b></td><td>يبدأ التشغيل أول ما يجهز</td></tr>
<tr><td><b>muted</b></td><td>الصوت مكتوم</td></tr>
<tr><td><b>loop</b></td><td>يعيد من البداية كل ما يخلص</td></tr></tbody></table>
<p>autoplay و muted و loop <b>اختيارية</b>. 🔸 هذي اسمها boolean attributes: مجرد وجود الكلمة يكفي، ما تحتاج قيمة.</p>
<div class="box key"><b>تمرين 🔸</b>فيديو intro.mp4 عرضه 640، فيه أزرار، يعيد نفسه، ويبدأ مكتوم:<pre>&lt;video width="640" height="360" controls loop muted&gt;
  &lt;source src="intro.mp4" type="video/mp4"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</pre></div>
`,
defs:[
['<video>','Standard HTML5 way to embed a video without plug-ins.','6'],
['<audio>','Standard HTML5 way to embed an audio file.','10'],
['<source>','Specifies alternate media formats; the browser uses the first recognised one.','6, 10'],
['controls','Adds play, pause and volume controls.','6, 12'],
['autoplay','Starts playing as soon as the media is ready.','8, 12'],
['muted','Mutes the audio output.','12'],
['loop','Starts over every time the media finishes.','12'],
['Supported formats','Audio: MP3, WAV, OGG. Video: MP4, WebM, Ogg. MP3 and MP4 are widely supported; YouTube recommends MP4.','4'],
['width/height on video','Prevents the page from flickering while the video loads.','6']],
quiz:[
['الخاصية اللي تضيف أزرار التشغيل:',['autoplay','controls','loop','muted'],1,'سلايد 6 و12.'],
['الصيغة اللي ينصح فيها YouTube:',['Ogg','WebM','MP4','WAV'],2,'سلايد 4.'],
['لو فيه أكثر من source، المتصفح:',['ياخذ آخر واحد','ياخذ أول صيغة يعرفها','يشغلهم كلهم','ما يشغل شي'],1,'سلايد 6.'],
['النص بين &lt;video&gt; و &lt;/video&gt; يطلع:',['دايما','في المتصفحات اللي ما تدعم video','لما الفيديو يخلص','كعنوان'],1,'سلايد 6.'],
['ليش نحط width و height للفيديو؟',['عشان الجودة','عشان الصفحة ما ترمش وقت التحميل','عشان الصوت','إجباري'],1,'سلايد 6.'],
['الخاصية اللي تعيد التشغيل:',['repeat','loop','again','autoplay'],1,'سلايد 12.'],
['وسائط HTML5 تشتغل:',['بـ Flash','بدون plug-ins','بـ Java','بـ iframe بس'],1,'سلايد 4.'],
['type لملف mp3:',['audio/mp3','audio/mpeg','audio/ogg','video/mp4'],1,'سلايد 11.']],
sum:`<h3>Chapter 6: HTML Media</h3><ul>
<li>Multimedia enhances a site's message, sets ambience, illustrates products, is cost-effective marketing, helps SEO and entertains.</li>
<li>&lt;audio&gt; and &lt;video&gt; play media without plug-ins. Supported: MP3, WAV, OGG (audio); MP4, WebM, Ogg (video). MP4 is recommended by YouTube.</li>
<li>Use src or &lt;source&gt; elements (first recognised format is used); set width and height on video to avoid flicker; text inside the element shows only in unsupported browsers.</li>
<li>Common attributes: controls, autoplay, muted, loop (the last three optional).</li></ul>`});
