reg('aw',{id:'c3',t:'Chapter 3: Bootstrap with React',en:'Chapter 3: Bootstrap with React',
src:'المصدر: سلايدات المادة، Chapter 3 (Bootstrap). لقطات النتائج في المتصفح ما وصلت كنص.',
body:`
<div class="box key"><b>خريطة الفصل</b>تثبيت Bootstrap في React ← container ← نظام الـ grid (12 عمود) ← gutters و spacing ← النصوص والألوان ← الأزرار والصور والجداول ← الكروت ← الفورمات ← الـ navbar ← تمرين Student Dashboard.<br>في الاختبار غالبًا يعطونكم شكل ويطلبون الـ classes، أو العكس. احفظوا أسماء الـ classes.</div>

<h2>3.1 تثبيت Bootstrap <span class="sl">3.1</span></h2>
<pre><code>npm install bootstrap</code></pre>
<pre><code>// main.jsx
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";   // للـ navbar toggler والـ dropdown</code></pre>
<p>في JSX نستخدم <code>className</code> مب class.</p>

<h2>3.2 Container <span class="sl">3.2</span></h2>
<table class="stack"><tr><th>.container</th><th>.container-fluid</th></tr>
<tr><td>عرض ثابت حسب حجم الشاشة، وفيه مسافات على الجوانب</td><td>عرض كامل 100% دائمًا</td></tr></table>

<h2>3.3 نظام الـ Grid <span class="sl">3.3</span></h2>
<p>الترتيب دائمًا: <b>container ← row ← col</b>. كل صف = <b>12 عمود</b>.</p>
<pre><code>&lt;div className="container"&gt;
  &lt;div className="row"&gt;
    &lt;div className="col-12 col-md-6 col-lg-4"&gt;A&lt;/div&gt;
    &lt;div className="col-12 col-md-6 col-lg-4"&gt;B&lt;/div&gt;
    &lt;div className="col-12 col-md-12 col-lg-4"&gt;C&lt;/div&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
<table class="stack"><tr><th>الـ class</th><th>المعنى</th></tr>
<tr><td>col-12</td><td>عرض كامل على الجوال</td></tr>
<tr><td>col-md-6</td><td>نص الصف من التابلت (md) وفوق، يعني عمودين</td></tr>
<tr><td>col-lg-4</td><td>ثلث الصف من الشاشات الكبيرة (lg)، يعني 3 أعمدة</td></tr></table>
<div class="box ex"><b>طريقة الحساب</b>كم عنصر في الصف؟ 12 ÷ رقم الـ col. col-lg-3 يعني 4 عناصر في الصف، col-md-4 يعني 3.</div>

<h2>3.4 Gutters و Spacing <span class="sl">3.4</span></h2>
<p><b>Gutters</b> = المسافات بين الأعمدة، تنحط على الـ row: <code>gx-3</code> أفقي، <code>gy-3</code> عمودي، <code>g-4</code> الاثنين.</p>
<p><b>Spacing</b>: <code>m</code> = margin (برا)، <code>p</code> = padding (داخل)، بعدها الجهة ثم الرقم من 0 إلى 5:</p>
<table class="stack"><tr><th>الحرف</th><th>الجهة</th></tr>
<tr><td>t / b</td><td>top / bottom</td></tr>
<tr><td>s / e</td><td>start / end (يسار ويمين في الاتجاه العادي)</td></tr>
<tr><td>x / y</td><td>أفقي (الجهتين) / عمودي (الجهتين)</td></tr>
<tr><td>بدون حرف</td><td>كل الجهات</td></tr></table>
<p>أمثلة: <code>mt-3</code>، <code>px-4</code>، <code>mb-0</code>، <code>p-5</code>، <code>my-2</code>.</p>

<h2>3.5 النصوص والألوان <span class="sl">3.5</span></h2>
<ul><li>عناوين h1 لين h6، والـ class <code>.h3</code> يعطي شكل h3 لأي عنصر.</li>
<li><code>display-1</code> لين <code>display-6</code>: عناوين كبيرة جدًا.</li>
<li>المحاذاة: <code>text-start</code>، <code>text-center</code>، <code>text-end</code>، و responsive مثل <code>text-center text-md-start</code> (في الوسط على الجوال، وعلى البداية من md).</li>
<li><b>8 ألوان</b>: primary، secondary، success، danger، warning، info، light، dark. للنص <code>text-success</code>، وللخلفية <code>bg-dark</code>.</li></ul>

<h2>3.6 الأزرار والصور والجداول <span class="sl">3.6</span></h2>
<pre><code>&lt;button className="btn btn-primary"&gt;Save&lt;/button&gt;
&lt;button className="btn btn-outline-danger btn-sm"&gt;Delete&lt;/button&gt;
&lt;button className="btn btn-success btn-lg w-100"&gt;Submit&lt;/button&gt;

&lt;img src={pic} className="img-fluid rounded-circle" alt="" /&gt;

&lt;table className="table table-striped table-bordered table-hover table-sm"&gt;...&lt;/table&gt;</code></pre>
<table class="stack"><tr><th>الـ class</th><th>وش يسوي</th></tr>
<tr><td>btn-outline-*</td><td>زر بإطار ملون بدون تعبئة</td></tr>
<tr><td>btn-sm / btn-lg</td><td>صغير / كبير</td></tr>
<tr><td>w-100</td><td>عرض كامل</td></tr>
<tr><td>img-fluid</td><td>الصورة تصغر مع الشاشة (responsive)</td></tr>
<tr><td>rounded / rounded-circle / img-thumbnail</td><td>زوايا مدورة / دائرة / إطار</td></tr>
<tr><td>table-striped / bordered / hover / sm</td><td>صفوف مخططة / حدود / تظليل عند المرور / مضغوط</td></tr></table>

<h2>3.7 الكروت (Cards) <span class="sl">3.7</span></h2>
<pre><code>&lt;div className="row g-4"&gt;
  &lt;div className="col-12 col-md-4"&gt;
    &lt;div className="card"&gt;
      &lt;img src={pic} className="card-img-top" alt="" /&gt;
      &lt;div className="card-body"&gt;
        &lt;h5 className="card-title"&gt;Web&lt;/h5&gt;
        &lt;p className="card-text"&gt;Advanced Web Technologies&lt;/p&gt;
        &lt;button className="btn btn-primary"&gt;Open&lt;/button&gt;
      &lt;/div&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
<div class="box warn"><b>ملاحظة على السلايد</b>مكتوب <code>&lt;div className="card" w-25&gt;</code>، والـ w-25 طالعة برا النص فما تشتغل. الصح: <code>className="card w-25"</code>.</div>

<h2>3.8 الفورمات <span class="sl">3.8</span></h2>
<pre><code>&lt;div className="mb-3"&gt;
  &lt;label className="form-label"&gt;Email&lt;/label&gt;
  &lt;input type="email" className="form-control form-control-lg" /&gt;
&lt;/div&gt;
&lt;select className="form-select"&gt;&lt;option&gt;IT&lt;/option&gt;&lt;/select&gt;
&lt;div className="form-check"&gt;
  &lt;input type="checkbox" className="form-check-input" id="r" /&gt;
  &lt;label className="form-check-label" htmlFor="r"&gt;Remember me&lt;/label&gt;
&lt;/div&gt;</code></pre>
<p><code>mb-3</code> مسافة بين الحقول، و <code>form-control-lg</code> أو <code>-sm</code> للحجم. في JSX نكتب <code>htmlFor</code> بدل for.</p>

<h2>3.9 Navbar <span class="sl">3.9</span></h2>
<pre><code>&lt;nav className="navbar navbar-expand-lg bg-dark navbar-dark"&gt;
  &lt;div className="container"&gt;
    &lt;a className="navbar-brand" href="#"&gt;UTAS&lt;/a&gt;
    &lt;button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu"&gt;
      &lt;span className="navbar-toggler-icon"&gt;&lt;/span&gt;
    &lt;/button&gt;
    &lt;div className="collapse navbar-collapse" id="menu"&gt;
      &lt;ul className="navbar-nav ms-auto"&gt;
        &lt;li className="nav-item"&gt;&lt;a className="nav-link" href="#"&gt;Home&lt;/a&gt;&lt;/li&gt;
      &lt;/ul&gt;
    &lt;/div&gt;
  &lt;/div&gt;
&lt;/nav&gt;</code></pre>
<ul><li><b>navbar-expand-lg</b>: القائمة مفتوحة من lg وفوق، وتنطوي تحت زر ☰ على الشاشات الأصغر.</li>
<li><b>data-bs-target</b> لازم يطابق <b>id</b> حق الـ div اللي فيه collapse (هنا #menu ↔ id="menu").</li>
<li>الزر ما يشتغل إلا إذا استوردتوا <b>bootstrap.bundle</b>.</li></ul>

<h2>3.10 تمرين Student Dashboard <span class="sl">3.10</span></h2>
<p>الفكرة تجمع كل الفصل: navbar فوق ← container ← صف كروت للمواد (col-12 col-md-6 col-lg-4 مع g-4) ← جدول درجات table-striped ← فورم تحديث بيانات بـ form-control ← أزرار btn.</p>
`,
defs:[
['Bootstrap','A CSS framework of ready-made responsive classes and components.','3.1'],
['bootstrap.bundle.min.js','Bootstrap JavaScript (with Popper) needed for collapse, dropdowns and the navbar toggler.','3.1'],
['.container','Fixed-width responsive container with side margins.','3.2'],
['.container-fluid','Full-width container (100%).','3.2'],
['Grid system','container → row → col, with 12 columns per row.','3.3'],
['col-md-6','Half the row from medium screens up.','3.3'],
['Gutters','Spacing between columns: gx, gy, g.','3.4'],
['Spacing utilities','m (margin) / p (padding) + side (t, b, s, e, x, y) + size 0–5.','3.4'],
['display-1…6','Very large heading styles.','3.5'],
['text-* / bg-*','Text and background colour classes (primary, secondary, success, danger, warning, info, light, dark).','3.5'],
['btn-outline-*','Outlined button without fill.','3.6'],
['img-fluid','Responsive image that scales with its parent.','3.6'],
['table-striped','Zebra-striped table rows.','3.6'],
['card','Flexible content box with card-img-top, card-body, card-title, card-text.','3.7'],
['form-control','Class for styled text inputs.','3.8'],
['form-select','Class for styled select dropdowns.','3.8'],
['navbar-expand-lg','Navbar is expanded from large screens and collapsed below.','3.9'],
['data-bs-target','Attribute pointing the toggler at the id of the collapse element.','3.9']],
quiz:[
['Command to add Bootstrap to a React project:',['npm get bootstrap','npm install bootstrap','import bootstrap','npx bootstrap'],1,'npm install bootstrap.'],
['Which file is needed for the navbar toggler to work?',['bootstrap.min.css','bootstrap.bundle.min.js','index.css','App.css'],1,'الـ JS bundle.'],
['Which container is always 100% wide?',['.container','.container-fluid','.row','.col'],1,'fluid.'],
['How many columns does a Bootstrap row have?',['10','12','16','24'],1,'12.'],
['Correct grid order:',['row → container → col','container → row → col','col → row → container','container → col → row'],1,'container ثم row ثم col.'],
['With col-lg-3, how many items fit per row on large screens?',['3','4','6','12'],1,'12 ÷ 3 = 4.'],
['col-12 col-md-6 means on a phone the item is:',['Half width','Full width','A third','Hidden'],1,'col-12 كامل.'],
['Which class adds spacing between columns both ways?',['gx-4','gy-4','g-4','m-4'],2,'g للاثنين.'],
['mt-3 means:',['margin top 3','padding top 3','margin total','text margin'],0,'m = margin، t = top.'],
['px-4 means:',['padding on x only left','padding left and right','padding top and bottom','margin x'],1,'x = الجهتين الأفقيتين.'],
['Which class centers text on phones and aligns start from md?',['text-center','text-md-center text-start','text-center text-md-start','text-start-center'],2,'responsive alignment.'],
['A button with only a coloured border:',['btn-primary','btn-outline-primary','btn-border','btn-lg'],1,'outline.'],
['Which class makes a button full width?',['btn-block-100','w-100','full-btn','col-12'],1,'w-100.'],
['Responsive image class:',['img-thumbnail','img-fluid','rounded','img-auto'],1,'img-fluid.'],
['Circle-shaped image class:',['rounded','rounded-circle','img-round','circle'],1,'rounded-circle.'],
['Zebra-striped table rows:',['table-hover','table-striped','table-sm','table-bordered'],1,'striped.'],
['Image at the top of a card:',['card-img-top','card-image','card-top','img-card'],0,'card-img-top.'],
['Styled dropdown select class:',['form-control','form-select','form-check','dropdown'],1,'form-select.'],
['In JSX the label attribute "for" becomes:',['for','htmlFor','labelFor','forId'],1,'htmlFor.'],
['data-bs-target="#menu" must match:',['class="menu"','id="menu"','name="menu"','href="#menu"'],1,'id.'],
['What is wrong with <div className="card" w-25>?',['card is not a class','w-25 is outside the className string','w-25 does not exist','Nothing'],1,'لازم داخل النص.']],
recall:[
['خطوتين لتجهيز Bootstrap في React؟','npm install bootstrap، واستيراد ملف الـ css والـ bundle في main.jsx.'],
['الفرق بين container و container-fluid؟','container عرض ثابت حسب الشاشة، fluid عرض كامل.'],
['ترتيب الـ grid؟','container ثم row ثم col، والصف 12 عمود.'],
['وش معنى col-12 col-md-6 col-lg-4؟','كامل على الجوال، نصين من md، ثلاثة من lg.'],
['الفرق بين gx و gy و g؟','أفقي، عمودي، الاثنين.'],
['فكّوا mb-3 و px-2.','margin bottom 3، و padding يسار ويمين 2.'],
['اذكروا الألوان الثمانية.','primary، secondary، success، danger، warning، info، light، dark.'],
['أجزاء الكرت؟','card، card-img-top، card-body، card-title، card-text.'],
['classes الفورم؟','form-label، form-control، form-select، form-check، mb-3.'],
['ليش زر الـ navbar ما يفتح؟','غالبًا ما استوردتوا bootstrap.bundle، أو data-bs-target ما يطابق الـ id.']],
sum:`<ul>
<li>Install with npm install bootstrap and import bootstrap.min.css and bootstrap.bundle.min.js in main.jsx. Use className in JSX.</li>
<li>.container is fixed-width; .container-fluid is full width. Grid: container → row → col, 12 columns; col-12, col-md-6, col-lg-4 change layout by screen size.</li>
<li>Gutters gx, gy, g on the row; spacing m/p + t, b, s, e, x, y + 0–5.</li>
<li>Typography: h1–h6, .h3, display-1…6, text-start/center/end with responsive variants. Colours: 8 theme colours via text-* and bg-*.</li>
<li>Buttons btn btn-*, outline, sm, lg, w-100. Images img-fluid, rounded, rounded-circle, img-thumbnail. Tables table, striped, bordered, hover, sm.</li>
<li>Cards: card, card-img-top, card-body, card-title, card-text, in a grid with g-4. Forms: form-label, form-control, form-select, form-check, mb-3.</li>
<li>Navbar: navbar-expand-lg, navbar-brand, navbar-toggler with data-bs-toggle="collapse" and data-bs-target matching the collapse id, nav-link.</li></ul>`});
