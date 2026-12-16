reg('ds',{id:'c7',t:'Chapter 7: Data Visualization',en:'Chapter 7: Data Visualization',
src:'المصدر: كتاب المادة، Chapter 7 (الأقسام 7.1 إلى 7.27). الأرقام في الأمثلة من جدول الكتاب (year, sales, profit, rating).',
body:`
<div class="box key"><b>خريطة الفصل</b>وش الـ visualization وليش (<b>7.2 و 7.3</b>) ← ابدأوا بالسؤال مب بالرسم (<b>7.4</b>) ← مبادئ التصميم السبعة (<b>7.5</b>) ← Matplotlib: line، scatter، histogram، bar، barh، box، pie (<b>7.8 إلى 7.15</b>) ← subplots و savefig (<b>7.16 و 7.17</b>) ← Seaborn (<b>7.18</b>) ← الرسوم المضللة (<b>7.20</b>) ← دليل الاختيار (<b>7.22</b>).<br>أكثر شي يجي: <b>أي رسم يناسب أي سؤال</b>، و<b>وش الغلط في هذا الرسم</b>، و<b>قراءة كود Matplotlib</b>.</div>

<h2>7.2 و 7.3 وش هو Data visualization؟ <span class="sl">7.2</span></h2>
<p>تمثيل البيانات برسوم أو خرايط أو مخططات عشان المعلومة تنفهم بسرعة. الهدف <b>التوصيل الواضح</b>، مب الزينة.</p>
<p>الفوائد: يبسط البيانات المعقدة، يكشف الأنماط والاتجاهات، يساعد في القرار، <b>يكشف أخطاء البيانات</b>، يوفر وقت، ويفهمه حتى اللي مب تقنيين.</p>

<h2>7.4 ابدأوا بالسؤال <span class="sl">7.4</span></h2>
<table class="stack"><tr><th>السؤال</th><th>الرسم</th></tr>
<tr><td>كيف يتغير الشي مع الوقت؟</td><td><b>Line</b></td></tr>
<tr><td>مقارنة بين فئات</td><td><b>Bar</b></td></tr>
<tr><td>علاقة بين متغيرين رقميين</td><td><b>Scatter</b></td></tr>
<tr><td>توزيع متغير رقمي واحد</td><td><b>Histogram</b></td></tr>
<tr><td>median و quartiles و outliers</td><td><b>Box plot</b></td></tr>
<tr><td>أجزاء من كل (فئات قليلة)</td><td><b>Pie</b> بحذر</td></tr></table>
<div class="box key"><b>القاعدة السريعة</b>وقت ← line. فئات ← bar. علاقة ← scatter. توزيع ← histogram أو box. جزء من كل ← pie، بس لو فعلًا تكوّن كل.</div>

<h2>7.5 مبادئ التصميم السبعة <span class="sl">7.5</span></h2>
<table class="stack"><tr><th>المبدأ</th><th>المعنى</th><th>تجنبوا</th></tr>
<tr><td>Clarity</td><td>سهل ينفهم</td><td>عناصر كثيرة تتزاحم</td></tr>
<tr><td>Simplicity</td><td>ركزوا على الرسالة</td><td>3D وزخرفة ما لها داعي</td></tr>
<tr><td>Consistency</td><td>نفس الأسلوب</td><td>تغيير الألوان والأشكال بدون سبب</td></tr>
<tr><td>Context</td><td>عناوين ووحدات وملاحظات</td><td>أرقام بدون شرح</td></tr>
<tr><td>Accuracy</td><td>تمثيل صادق</td><td>محور مقطوع يضخم الفرق</td></tr>
<tr><td>Functionality</td><td>الرسم مفيد</td><td>تفاعل ما يخدم المهمة</td></tr>
<tr><td>Aesthetics</td><td>مريح ومقروء</td><td>حلو بس يلخبط</td></tr></table>
<p>العنوان يقول وش يبين الرسم: <b>"Sales and Profit by Year"</b> أحسن من "Line Chart".</p>

<h2>7.6 و 7.7 بيانات الفصل و Matplotlib <span class="sl">7.6</span></h2>
<table class="stack"><tr><th>year</th><th>sales</th><th>profit</th><th>rating</th></tr>
<tr><td>2010</td><td>50</td><td>20</td><td>B</td></tr><tr><td>2011</td><td>70</td><td>24</td><td>B</td></tr><tr><td>2012</td><td>90</td><td>30</td><td>A</td></tr>
<tr><td>2013</td><td>80</td><td>15</td><td>B</td></tr><tr><td>2014</td><td>100</td><td>35</td><td>A</td></tr><tr><td>2015</td><td>120</td><td>50</td><td>A</td></tr></table>
<pre><code>import matplotlib.pyplot as plt   # pyplot باسم مختصر plt</code></pre>

<h2>7.8 و 7.9 Line plot <span class="sl">7.8</span></h2>
<pre><code>plt.plot(df['year'], df['sales'], label='Sales', linestyle='-', marker='o')
plt.plot(df['year'], df['profit'], label='Profit', linestyle='--', marker='s')
plt.xlabel('Year'); plt.ylabel('Amount')
plt.title('Sales and Profit by Year')
plt.legend()          # يبين أي خط هو أي سلسلة
plt.show()</code></pre>
<p>القراءة: المبيعات تزيد بشكل عام، بس تنزل من 90 (2012) إلى 80 (2013). والربح ينزل بقوة في 2013 (15).</p>
<pre><code>plt.figure(figsize=(8, 4))    # عرض 8 وارتفاع 4
plt.xlim(2010, 2015); plt.ylim(0, 130)
plt.xticks([2010, 2011, 2012, 2013, 2014, 2015])</code></pre>
<div class="box warn"><b>انتبهوا</b>تغيير الـ limits يحسن القراءة، بس مقياس غلط ممكن يضخم الفرق أو يخفيه.</div>

<h2>7.10 Scatter plot <span class="sl">7.10</span></h2>
<pre><code>plt.scatter(df['sales'], df['profit'])</code></pre>
<p>كل نقطة = ملاحظة وحدة (سنة). يحتاج <b>متغيرين رقميين</b>. يكشف علاقة موجبة أو سالبة، clusters، فجوات، outliers. هنا المبيعات الأعلى غالبًا معها ربح أعلى (الـ correlation تقريبًا 0.85)، بس 2013 شاذة شوي.</p>
<div class="box warn"><b>مهم</b>الـ scatter يبين <b>علاقة (association)</b>، مب إن واحد <b>يسبب</b> الثاني.</div>

<h2>7.11 Histogram <span class="sl">7.11</span></h2>
<pre><code>plt.hist(df['sales'], bins=4, edgecolor='black')</code></pre>
<p><b>Bin</b> = فترة رقمية. ارتفاع العمود = <b>عدد القيم (frequency)</b> في الفترة. يكشف التركز والانتشار والـ skew والقيم الغريبة.</p>
<div class="box key"><b>Histogram مب Bar chart</b>أعمدة الـ histogram فترات رقمية ومتلاصقة. أعمدة الـ bar فئات منفصلة. ولو الـ bins قليلة جدًا تخفي التفاصيل، جربوا تزيدونها.</div>

<h2>7.12 و 7.13 Bar و Horizontal bar <span class="sl">7.12</span></h2>
<pre><code>df.groupby('rating')['profit'].median().plot(kind='bar')    # A = 35, B = 20
df.groupby('rating')['profit'].mean().plot(kind='barh')     # أفقي</code></pre>
<p>الـ <code>groupby()</code> مهم لأنه يعطي قيمة ملخصة وحدة لكل فئة، بدل لا نرسم الصفوف المكررة. الـ <b>barh</b> مفيد لما أسماء الفئات طويلة أو كثيرة.</p>

<h2>7.14 Box plot <span class="sl">7.14</span></h2>
<pre><code>plt.boxplot(df['profit'])</code></pre>
<p>يلخص: <b>median</b>، <b>quartiles</b> (الصندوق من Q1 لين Q3)، الانتشار، والنقاط البعيدة كـ outliers محتملة. مفيد في الـ preprocessing، بس <b>نتحقق من الـ outlier قبل لا نحذفه</b> (نفس فصل 6).</p>

<h2>7.15 Pie chart <span class="sl">7.15</span></h2>
<pre><code>df.groupby('rating')['sales'].mean().plot(kind='pie', autopct='%1.1f%%')</code></pre>
<p><code>autopct='%1.1f%%'</code> يكتب النسبة برقم عشري واحد. الـ pie ينفع لفئات <b>قليلة</b> تكوّن <b>كل حقيقي</b>. للمقارنة الدقيقة الـ bar أوضح.</p>
<div class="box warn"><b>ملاحظة على مثال الكتاب</b>المثال يرسم <b>متوسط</b> المبيعات لكل rating في pie. المتوسطات ما تكوّن "كل" (A ≈ 103.3 و B ≈ 66.7، فالـ 60.8% و 39.2% ما لها معنى كحصة). هذا يخالف قاعدة الكتاب نفسه، فلو انسألتوا: المتوسطات مكانها <b>bar</b>، والـ pie للمجاميع أو الأعداد اللي تكمل بعض.</div>

<h2>7.16 و 7.17 Subplots و الحفظ <span class="sl">7.16</span></h2>
<pre><code>plt.figure(figsize=(10, 7))
plt.subplot(2, 2, 3)     # صفين، عمودين، فعّل المكان الثالث
plt.suptitle('Combined Chart')   # عنوان للشكل كله
plt.tight_layout()       # يرتب المسافات
plt.savefig('chart1.jpg', dpi=300, bbox_inches='tight')   # قبل show</code></pre>
<p>شبكة 2 × 3 = <b>6</b> رسومات. ارفعوا dpi عشان الصورة تطلع أوضح.</p>

<h2>7.18 Seaborn <span class="sl">7.18</span></h2>
<p><b>Seaborn</b> مكتبة رسوم إحصائية <b>مبنية على Matplotlib</b> وتشتغل مع Pandas، بكود أقصر.</p>
<pre><code>import seaborn as sns
sns.displot(data=df, x='profit', kde=True)    # histogram + منحنى كثافة ناعم
sns.pairplot(data=df, hue='rating')          # كل العلاقات الثنائية، ملون حسب rating
sns.heatmap(df[['sales','profit']].corr(), annot=True)   # مصفوفة correlation بالألوان</code></pre>
<p><b>kde=True</b> يضيف منحنى الكثافة. <b>Pair plot</b> نظرة سريعة في الـ EDA بس يزحم لو المتغيرات كثيرة. <b>Heat map</b> يلون قيم مصفوفة، أشهر استخدام له مصفوفة الـ correlation، و<code>annot=True</code> يكتب الأرقام فوقها.</p>

<h2>7.19 و 7.21 أمثلة عمانية و Annotations <span class="sl">7.19</span></h2>
<p>مثال السياحة (بيانات تعليمية مب رسمية): أعلى قيمة في <b>Apr (83)</b> وبعدها تنزل. Line مناسب لأن الشهور مرتبة. والكتاب يقول لازم تكتبون تحذير إنها بيانات توضيحية مب رسمية.</p>
<pre><code>plt.annotate('Profit dropped here', xy=(2013, 15), xytext=(2011.5, 35),
             arrowprops={'arrowstyle': '->'})   # xy = النقطة، xytext = مكان النص</code></pre>
<p>الـ storytelling: أبرزوا المهم، بس لا تتلاعبون بالرسم عشان تدفون القارئ لاستنتاج غلط.</p>

<h2>7.20 الرسوم المضللة <span class="sl">7.20</span></h2>
<div class="box ex"><b>Truncated axis</b>درجات 95 و 100 و 105، الفرق كله 10. لو المحور يبدأ من 90، الأعمدة تبين كأن الفرق ضخم. ونفس الشي 98 و 100 مع محور يبدأ من 97: العمود الثاني يبين 3 أضعاف الأول.</div>
<ul><li>3D يشوه الأحجام.</li><li>فترات غير متساوية على المحور بدون توضيح.</li><li>حذف نقاط مزعجة بدون مبرر.</li><li>ألوان وزخرفة كثيرة.</li><li>رسم ما يناسب السؤال.</li><li>نقص الوحدات أو الفترة أو السياق.</li></ul>

<h2>7.22 و 7.25 دليل الاختيار والأخطاء <span class="sl">7.22</span></h2>
<table class="stack"><tr><th>البيانات</th><th>الرسم</th></tr>
<tr><td>رقمي واحد</td><td>Histogram</td></tr><tr><td>رقمي واحد + outliers</td><td>Box plot</td></tr>
<tr><td>رقميين</td><td>Scatter</td></tr><tr><td>فئة + ملخص رقمي</td><td>Bar</td></tr>
<tr><td>وقت + قيمة</td><td>Line</td></tr><tr><td>جزء من كل صغير</td><td>Pie</td></tr>
<tr><td>علاقات ثنائية كثيرة</td><td>Pair plot</td></tr><tr><td>مصفوفة correlation</td><td>Heat map</td></tr></table>
<div class="box warn"><b>أخطاء المبتدئين</b>Line لفئات ما لها ترتيب (الخط يوحي بترتيب، استخدموا bar). Pie لـ 12 قسم (استخدموا bar). شهور مرتبة Apr، Jan، Mar، Feb (رتبوها زمنيًا). اعتبار الـ correlation سببية. رسم فئات مكررة بدون groupby.</div>
`,
defs:[
['Data visualization','Representing data with charts, graphs, maps or diagrams so it is easier to understand.','7.2'],
['Line plot','Shows change across an ordered x-axis such as time.','7.8'],
['Scatter plot','Shows the relationship between two numerical variables; each point is one observation.','7.10'],
['Histogram','Shows frequency of a numerical variable across intervals (bins); bars touch.','7.11'],
['Bin','A numerical interval used to group values in a histogram.','7.11'],
['Bar plot','Compares categories or grouped summaries; barh draws it horizontally.','7.12'],
['Box plot','Summarizes median, quartiles, spread and possible outliers.','7.14'],
['Pie chart','Shows simple part-to-whole proportions when categories form a total.','7.15'],
['Subplot','One of several plots in the same figure, e.g. plt.subplot(rows, cols, index).','7.16'],
['Legend','Explains which line, colour or marker belongs to which series.','7.8'],
['Annotation','Text or an arrow added to explain a point on a chart.','7.21'],
['Matplotlib','A widely used Python visualization library; pyplot is imported as plt.','7.7'],
['Seaborn','A statistical visualization library built on Matplotlib that works with Pandas.','7.18'],
['Pair plot','Shows pairwise relationships among several numerical variables.','7.18'],
['Heat map','Uses colour intensity to show matrix values, often a correlation matrix.','7.18'],
['Truncated axis','An axis that does not start at the usual baseline and may exaggerate differences.','7.20']],
quiz:[
['Which chart best shows monthly tourism over a year?',['Pie','Line','Histogram','Box'],1,'الوقت مرتب، والـ line يبين الاتجاه.'],
['Which chart shows the relationship between study hours and marks?',['Bar','Scatter','Pie','Histogram'],1,'متغيرين رقميين = scatter.'],
['What does the height of a histogram bar show?',['A category name','How many values fall in that bin','The mean','The maximum'],1,'الارتفاع = frequency داخل الـ bin.'],
['Compare average marks across 12 departments. Best chart?',['Pie','Bar','Line','Scatter'],1,'12 فئة في pie صعبة، والمتوسطات ما تكوّن كل.'],
['What does plt.subplot(2, 2, 3) mean?',['3 rows, 2 columns','2 rows, 2 columns, third position','2 plots, 3 times','2 rows, 3 columns'],1,'صفين، عمودين، المكان الثالث.'],
['How many plots fit in a 2 x 3 subplot grid?',['5','6','3','2'],1,'2 × 3 = 6.'],
['What does kde=True add in sns.displot?',['A legend','A smooth density curve','A title','Outlier labels'],1,'منحنى كثافة فوق الـ histogram.'],
['Seaborn is built on top of:',['NumPy only','Matplotlib','Excel','SQL'],1,'Seaborn يستخدم Matplotlib تحت.'],
['Values 98 and 100 with the y-axis starting at 97. The problem?',['Missing legend','Truncated axis exaggerates the difference','Wrong colours','Too many bins'],1,'العمود الثاني يبين 3 أضعاف الأول مع إن الفرق 2.'],
['A strong positive scatter between study hours and marks proves:',['Study causes marks','An association only','Nothing at all','Marks cause study'],1,'Correlation مب causation.'],
['Which plot is usually used for a correlation matrix?',['Pie','Heat map','Histogram','Line'],1,'الألوان تبين قوة كل قيمة في المصفوفة.'],
['Why use a line chart for unordered categories carefully?',['Lines imply order or continuity','Lines are slow','Lines need Seaborn','Lines cannot have labels'],0,'الخط يوحي بترتيب ما له وجود.']],
recall:[
['اذكروا الرسم لكل سؤال: وقت، فئات، علاقة، توزيع، جزء من كل.','Line، Bar، Scatter، Histogram أو Box، Pie.'],
['عددوا مبادئ التصميم السبعة.','Clarity، Simplicity، Consistency، Context، Accuracy، Functionality، Aesthetics.'],
['الفرق بين histogram و bar chart؟','Histogram فترات رقمية متلاصقة، bar فئات منفصلة.'],
['وش يبين الـ box plot؟','Median و quartiles والانتشار و outliers محتملة.'],
['متى نستخدم pie؟','فئات قليلة تكوّن كل حقيقي.'],
['ليش groupby قبل الـ bar؟','عشان قيمة ملخصة وحدة لكل فئة.'],
['وش يسوي savefig و dpi؟','يحفظ الرسم كصورة، و dpi أعلى يعطي دقة أعلى.'],
['اذكروا 3 رسوم في Seaborn وفايدتها.','displot للتوزيع، pairplot للعلاقات الثنائية، heatmap لمصفوفة الـ correlation.'],
['وش هو truncated axis؟','محور ما يبدأ من الصفر فيضخم فروق صغيرة.'],
['اذكروا 3 ممارسات مضللة غير المحور.','3D، فترات غير متساوية، حذف نقاط بدون مبرر.']],
sum:`<ul>
<li>Visualization communicates data clearly; start with the question, not the chart.</li>
<li>Time → line; categories → bar/barh; two numbers → scatter; distribution → histogram or box; part-to-whole → pie (few categories that form a total).</li>
<li>Design principles: clarity, simplicity, consistency, context, accuracy, functionality, aesthetics. Use meaningful titles, labels and units.</li>
<li>Matplotlib (plt): plot, scatter, hist(bins), groupby + plot(kind='bar'/'barh'/'pie'), boxplot, figure(figsize), xlim/ylim, xticks, legend, annotate.</li>
<li>Histogram bins are numerical intervals and touch; bar charts compare separate categories.</li>
<li>Scatter shows association, not causation. Box plots reveal possible outliers to investigate, not delete automatically.</li>
<li>subplot(rows, cols, index), suptitle, tight_layout; savefig('file.jpg', dpi=300, bbox_inches='tight').</li>
<li>Seaborn is built on Matplotlib: displot (kde=True), pairplot (hue), heatmap of a correlation matrix (annot=True).</li>
<li>Misleading charts: truncated axes, 3D distortion, unequal intervals, removed points, clutter, wrong chart, missing context.</li></ul>`});
