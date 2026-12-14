reg('web',{id:'c9',t:'الشابتر 9: النماذج Forms',en:'Chapter 9: HTML Forms',
src:'المصدر: سلايدات Chapter 9_updated (16 سلايد). جدول الوسوم سلايد 9 وأمثلة CSS صور، قريتها.',
body:`
<div class="box key"><b>خريطة الشابتر</b> <span class="sl">سلايد 2</span>
شنو الـ form ← وسوم النماذج ← أنواع input ← خصائص input ← select و textarea و fieldset ← تنسيق النماذج بـ attribute selectors.</div>

<h1>9.1 النموذج <span class="sl">سلايد 3 و4</span></h1>
<p>عنصر <b>&lt;form&gt;</b> يعرف نموذج يجمع <b>مدخلات المستخدم</b> (تسجيل، دخول، بحث، استبيان). النموذج فيه <b>form elements</b>، وهي أنواع مختلفة من عناصر الإدخال: خانات نص، checkboxes، radio buttons، أزرار submit، وغيرها.</p>
<pre>&lt;form&gt;
  .
  form elements
  .
&lt;/form&gt;</pre>
<p><span class="sl">سلايد 4</span> <b>&lt;input&gt;</b> هو <b>أهم</b> عنصر في النموذج، ويطلع بأشكال مختلفة حسب <b>type</b>.</p>
<div class="box ex"><b>مثال من الحياة 🔸</b>الـ form مثل الاستمارة الورقية في الكلية: فيها خانات (input)، خيارات تختارون منها (radio, checkbox, select)، مكان لكتابة ملاحظة طويلة (textarea)، وفي الأخير "تسليم" (submit).</div>

<h1>9.2 وسوم النماذج <span class="sl">سلايد 9</span></h1>
<table class="stack"><thead><tr><th>الوسم</th><th>الوصف</th></tr></thead><tbody>
<tr><td><b>&lt;form&gt;</b></td><td>نموذج HTML لإدخال المستخدم</td></tr>
<tr><td><b>&lt;input&gt;</b></td><td>خانة إدخال</td></tr>
<tr><td><b>&lt;textarea&gt;</b></td><td>إدخال نص متعدد الأسطر</td></tr>
<tr><td><b>&lt;fieldset&gt;</b></td><td>يجمع عناصر مرتبطة في النموذج</td></tr>
<tr><td><b>&lt;legend&gt;</b></td><td>عنوان لـ fieldset</td></tr>
<tr><td><b>&lt;select&gt;</b></td><td>قائمة منسدلة drop-down</td></tr></tbody></table>

<h1>9.3 أنواع input <span class="sl">سلايد 5 و6</span></h1>
<p>نوع الخانة يتحدد بـ <code>type</code>:</p>
<table class="stack"><thead><tr><th>type</th><th>شكله</th></tr></thead><tbody>
<tr><td>text</td><td>سطر نص عادي</td></tr>
<tr><td>password</td><td>الحروف تطلع نقاط •••</td></tr>
<tr><td>email</td><td>يتأكد إن فيه @ وشكل إيميل 🔸</td></tr>
<tr><td>radio</td><td>دوائر، تختارون <b>واحد بس</b> من المجموعة (لازم نفس name)</td></tr>
<tr><td>checkbox</td><td>مربعات، تختارون <b>صفر أو أكثر</b></td></tr>
<tr><td>file</td><td>زر اختيار ملف</td></tr>
<tr><td>date</td><td>تقويم لاختيار تاريخ</td></tr>
<tr><td>number</td><td>أرقام بس، مع أسهم</td></tr>
<tr><td>submit</td><td>زر يرسل النموذج</td></tr>
<tr><td>reset</td><td>زر يرجع كل الخانات لقيمها الأصلية</td></tr></tbody></table>
<pre>&lt;form&gt;
  Name: &lt;input type="text" name="fname"&gt;&lt;br&gt;
  Password: &lt;input type="password" name="pw"&gt;&lt;br&gt;
  Gender: &lt;input type="radio" name="gender" value="female"&gt; Female
          &lt;input type="radio" name="gender" value="male"&gt; Male&lt;br&gt;
  Hobbies: &lt;input type="checkbox" name="h1" value="read"&gt; Reading
           &lt;input type="checkbox" name="h2" value="draw"&gt; Drawing&lt;br&gt;
  Birthday: &lt;input type="date" name="bd"&gt;&lt;br&gt;
  &lt;input type="submit" value="Send"&gt; &lt;input type="reset"&gt;
&lt;/form&gt;</pre>

<h1>9.4 خصائص input <span class="sl">سلايد 7 و8</span></h1>
<table class="stack"><thead><tr><th>Attribute</th><th>الشغل</th></tr></thead><tbody>
<tr><td><b>name</b></td><td>اسم الخانة، به تنرسل القيمة للسيرفر</td></tr>
<tr><td><b>value</b></td><td>القيمة الأولية (أو النص على الزر)</td></tr>
<tr><td><b>placeholder</b></td><td>تلميح رمادي داخل الخانة يختفي لما تكتبون</td></tr>
<tr><td><b>maxlength</b></td><td>أكثر عدد حروف مسموح</td></tr>
<tr><td><b>size</b></td><td>عرض الخانة بعدد الحروف</td></tr>
<tr><td><b>required</b></td><td>لازم تتعبى قبل الإرسال</td></tr>
<tr><td><b>autofocus</b></td><td>المؤشر يكون فيها أول ما تنفتح الصفحة</td></tr>
<tr><td><b>checked</b></td><td>radio أو checkbox مختار من البداية (بس مع هالنوعين)</td></tr></tbody></table>
<div class="box key"><b>placeholder أو value؟ 🔸</b>value قيمة حقيقية تنرسل لو ما غيرتوها. placeholder مجرد تلميح ما ينرسل.</div>

<h1>9.5 select و textarea و fieldset <span class="sl">سلايد 10 إلى 12</span></h1>
<pre>&lt;select name="college" size="1"&gt;
  &lt;option value="it"&gt;IT&lt;/option&gt;
  &lt;option value="eng" selected&gt;Engineering&lt;/option&gt;
  &lt;option value="bus"&gt;Business&lt;/option&gt;
&lt;/select&gt;

&lt;textarea name="msg" rows="4" cols="30"&gt;Write here...&lt;/textarea&gt;

&lt;fieldset&gt;
  &lt;legend&gt;Personal Info&lt;/legend&gt;
  Name: &lt;input type="text" name="n"&gt;
&lt;/fieldset&gt;</pre>
<ul><li><b>select</b>: قائمة منسدلة. name، و size (كم خيار يبين مرة وحدة). <b>option</b>: كل واحد له value (القيمة اللي تنرسل للسيرفر)، و <b>selected</b> = مختار من البداية.</li>
<li><b>textarea</b>: خانة متعددة الأسطر، تنستخدم للتعليقات والمراجعات. rows = عدد الأسطر الظاهرة، cols = العرض الظاهر، name.</li>
<li><b>fieldset</b> يرسم إطار حول المجموعة، و<b>legend</b> عنوانها على الإطار.</li></ul>

<h1>9.6 تنسيق النماذج <span class="sl">سلايد 13 إلى 15</span></h1>
<p>نستخدم <b>attribute selector</b> عشان ننسق نوع واحد من input:</p>
<pre>input[type=text] { border: 2px solid red; border-radius: 14px; }
input[type=password] { background-color: #3CBC8D; color: white; padding: 10px; }</pre>
<ul><li><code>input[type=text]</code> = بس خانات text، و <code>input[type=password]</code> بس خانات password، و <code>input[type=number]</code> بس الأرقام.</li><li><b>border</b> يغير سمك ولون الحدود.</li><li><b>border-radius: 14px</b> = زوايا مدورة.</li><li><b>background-color</b> خلفية الخانة، و<b>color</b> لون النص، و<b>padding: 10px</b> = مسافة داخل الخانة بين النص وحدودها.</li></ul>
`,
defs:[
['HTML form','The <form> element defines a form used to collect user input; it contains form elements.','3'],
['<input>','Input control; the most important form element; its type attribute sets how it is displayed.','4-6'],
['<textarea>','Multi-line text input for comments or reviews; rows and cols set its visible size.','9, 11'],
['<fieldset>','Groups related form elements and draws a box around them.','9, 12'],
['<legend>','Caption for a fieldset.','9, 12'],
['<select> / <option>','Drop-down list; each option has a value; selected pre-selects an option.','9-10'],
['radio','Select only one option from a group with the same name.','5'],
['checkbox','Select zero or more options.','5'],
['submit / reset','Submit sends the form; reset restores default values.','6'],
['placeholder','Hint describing the expected value of a field.','7'],
['maxlength','Maximum number of characters allowed.','7'],
['required','Field must be filled before submitting.','7'],
['autofocus','Field gets focus when the page loads.','7'],
['Attribute selector','CSS selector such as input[type=text] that targets elements by attribute value.','13']],
quiz:[
['نوع input اللي يخلي الحروف نقاط:',['text','hidden','password','secret'],2,'سلايد 5.'],
['تختارون خيار واحد بس من مجموعة:',['checkbox','radio','select multiple','text'],1,'سلايد 5.'],
['الزر اللي يرجع القيم الأصلية:',['submit','clear','reset','back'],2,'سلايد 6.'],
['إدخال نص متعدد الأسطر:',['&lt;input type="text"&gt;','&lt;textarea&gt;','&lt;text&gt;','&lt;para&gt;'],1,'سلايد 9.'],
['عنوان لمجموعة fieldset:',['&lt;caption&gt;','&lt;legend&gt;','&lt;label&gt;','&lt;title&gt;'],1,'سلايد 12.'],
['الخاصية اللي تمنع الإرسال لو الخانة فاضية:',['required','maxlength','autofocus','checked'],0,'سلايد 7.'],
['input[type=text] في CSS اسمه:',['class selector','id selector','attribute selector','universal selector'],2,'سلايد 13.'],
['option مختار من البداية بـ:',['checked','selected','default','active'],1,'سلايد 10.'],
['التلميح الرمادي داخل الخانة:',['value','title','placeholder','hint'],2,'سلايد 7.']],
sum:`<h3>Chapter 9: HTML Forms</h3><ul>
<li>A form collects user input and sends it to a server; tags: form, input, textarea, fieldset, legend, select/option.</li>
<li>Input types: text, password, email, radio (one choice per name), checkbox (zero or more), file, date, number, submit, reset.</li>
<li>Input attributes: name, value, placeholder, maxlength, size, required, autofocus, checked; select uses size and option uses value and selected; textarea uses rows and cols.</li>
<li>Style specific inputs with attribute selectors, e.g. input[type=text] { border-radius:14px; }.</li></ul>`});
