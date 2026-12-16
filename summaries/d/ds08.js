reg('ds',{id:'c8',t:'Chapter 8: Exploratory Data Analysis (EDA)',en:'Chapter 8: Exploratory Data Analysis (EDA)',
src:'المصدر: كتاب المادة، Chapter 8 (الأقسام 8.1 إلى 8.28). الحسابات هنا من بيانات الكتاب نفسها وراجعناها.',
body:`
<div class="box key"><b>خريطة الفصل</b>وش الـ EDA وليش (<b>8.2 و 8.3</b>) ← دورة الأسئلة السبع (<b>8.4</b>) ← أول نظرة على البيانات (<b>8.5</b>) ← الأنواع الأربعة (<b>8.7</b>) ← mean و median و mode و range و SD و skewness (<b>8.8 و 8.9</b>) ← histogram و box و bar (<b>8.10 و 8.11</b>) ← crosstab (<b>8.12</b>) ← scatter و correlation و heat map (<b>8.13 إلى 8.15</b>) ← outliers (<b>8.16</b>) ← EDA مقابل التنظيف (<b>8.18</b>).<br>أهم شي: <b>الأنواع الأربعة مع مثال</b>، و<b>حساب mean/median/mode/range</b>، و<b>قراءة r</b>، و<b>correlation مب causation</b>.</div>

<h2>8.2 و 8.3 وش هو EDA؟ <span class="sl">8.2</span></h2>
<p><b>Exploratory Data Analysis</b> = نفحص البيانات ونلخص أهم خصائصها بالإحصاء والرسوم، <b>قبل</b> بناء أي نموذج. تخيلوا صندوق أغراض: تفتحونه، تعدون، تجمعون المتشابه، وتشوفون المكسور قبل لا تستخدمونه.</p>
<table class="stack"><tr><th>الهدف</th><th>مثال</th></tr>
<tr><td>Quality control</td><td>درجة 850 والحد الأعلى 100</td></tr>
<tr><td>Data understanding</td><td>أغلب أوقات المشوار بين 20 و 40 دقيقة</td></tr>
<tr><td>Pattern discovery</td><td>الدرجات تزيد مع ساعات المذاكرة</td></tr>
<tr><td>Anomaly detection</td><td>مشوار واحد 300 دقيقة</td></tr>
<tr><td>Hypothesis generation</td><td>هل اللي يذاكر أكثر يجيب أعلى؟</td></tr>
<tr><td>Communication</td><td>scatter يوضح العلاقة</td></tr></table>
<p>الـ EDA يعطي <b>أدلة (clues)</b> مب إثبات. بعض الأنماط تحتاج اختبار إحصائي أو بيانات أكثر.</p>

<h2>8.4 دورة الأسئلة <span class="sl">8.4</span></h2>
<p><b>Ask</b> ← <b>Inspect</b> ← <b>Summarize</b> ← <b>Visualize</b> ← <b>Investigate</b> ← <b>Refine</b> ← <b>Communicate</b>. وهي تتكرر (iterative)، وطلوع أسئلة جديدة شي زين مب فشل.</p>

<h2>8.5 و 8.6 أول نظرة <span class="sl">8.5</span></h2>
<pre><code>df.head()       # أمثلة من السجلات
df.shape        # الحجم
df.columns      # أسماء الأعمدة
df.dtypes       # الأنواع
df.info()       # البنية والناقص
df.describe()   # ملخص رقمي</code></pre>
<div class="box warn"><b>لا تتخطونها</b>الكود ممكن يشتغل والبيانات غلط (عمر مستحيل مثلًا). الـ EDA تفكير بالمعنى مب تشغيل أوامر بس.</div>
<p>بيانات الكتاب: 10 طلاب، أعمدة رقمية <b>Study_Hours</b> و <b>Marks</b> و <b>Travel_Min</b>، وعمود فئوي <b>Mode</b> (Bus، Car، Walk). متوسط الدرجات 69.9، والوسيط 69.</p>

<h2>8.7 الأنواع الأربعة <span class="sl">8.7</span></h2>
<table class="stack"><tr><th>النوع</th><th>المتغيرات</th><th>رسم؟</th><th>مثال</th></tr>
<tr><td>Univariate non-graphical</td><td>واحد</td><td>لا</td><td>mean و SD للدرجات</td></tr>
<tr><td>Univariate graphical</td><td>واحد</td><td>نعم</td><td>histogram للدرجات</td></tr>
<tr><td>Multivariate non-graphical</td><td>اثنين أو أكثر</td><td>لا</td><td>correlation أو crosstab</td></tr>
<tr><td>Multivariate graphical</td><td>اثنين أو أكثر</td><td>نعم</td><td>scatter أو heat map</td></tr></table>
<div class="box key"><b>حيلة للحفظ</b>UNI = واحد، MULTI = أكثر من واحد، GRAPHICAL = صورة، NON-GRAPHICAL = أرقام أو جداول.</div>

<h2>8.8 Univariate non-graphical <span class="sl">8.8</span></h2>
<table class="stack"><tr><th>المقياس</th><th>المعنى</th><th>متى</th></tr>
<tr><td>Mean</td><td>المجموع ÷ العدد</td><td>ما في قيم متطرفة قوية</td></tr>
<tr><td>Median</td><td>القيمة الوسطى بعد الترتيب</td><td>في قيم متطرفة أو skew</td></tr>
<tr><td>Mode</td><td>الأكثر تكرار</td><td>الأشيع، حتى للفئات</td></tr></table>
<div class="box ex"><b>مثال الكتاب</b>10، 20، 30، 30، 40، 40، 40، 60، 100. Mean = 370 ÷ 9 ≈ <b>41.1</b>، Median = <b>40</b>، Mode = <b>40</b>، Range = 100 − 10 = <b>90</b>. الـ 100 تسحب المتوسط فوق، والوسيط ما يتأثر.</div>
<div class="box ex"><b>تمرين</b>10، 12، 12، 14، 17: Mean = 65 ÷ 5 = <b>13</b>، Median = <b>12</b>، Mode = <b>12</b>، Range = <b>7</b>.<br>5، 5، 6، 6، 30: الـ <b>median (6)</b> يمثلها أحسن من الـ mean (10.4) بسبب الـ 30.</div>
<p><b>Range</b> = max − min. <b>Standard deviation</b> = كم القيم تبعد عن المتوسط عادةً. فصلين نفس المتوسط بس واحد SD أكبر ← درجاته <b>منتشرة أكثر</b> (فيه متفوقين وضعاف).</p>
<pre><code>s = pd.Series(data)
s.mean(); s.median(); s.mode().tolist()
s.max() - s.min(); s.std()</code></pre>

<h2>8.9 Skewness و Kurtosis <span class="sl">8.9</span></h2>
<p><b>Skewness</b> = عدم التماثل. ذيل طويل جهة القيم الكبيرة = <b>positive / right skew</b> (وهنا mean &gt; median). ذيل جهة القيم الصغيرة = <b>negative / left skew</b>. <b>Kurtosis</b> وصف رقمي للشكل والذيول، نفسره مع رسم.</p>
<pre><code>s.skew(); s.kurtosis()</code></pre>
<div class="box ex"><b>تحدي الكتاب</b>متوسط الرواتب 900 ووسيطها 550 ← في رواتب عالية جدًا قليلة تسحب المتوسط (right skew). نشوف histogram أو box plot.</div>

<h2>8.10 و 8.11 Univariate graphical <span class="sl">8.10</span></h2>
<pre><code>plt.hist(df['Marks'], bins=5, edgecolor='black')
plt.boxplot(df['Marks'])
df['Mode'].value_counts().plot(kind='bar')
(df['Mode'].value_counts(normalize=True) * 100).plot(kind='bar')   # نسب مئوية</code></pre>
<p>الـ histogram يبين التركز والانتشار والفجوات والـ skew، شي ما يبينه رقم المتوسط بروحه. والـ box يبين القيم البعيدة كـ <b>possible</b> outliers، و"محتمل" ما يعني "غلط". ومن الرسوم التقليدية بعد <b>stem-and-leaf</b> اللي يبقي القيم الأصلية ظاهرة.</p>

<h2>8.12 Crosstab <span class="sl">8.12</span></h2>
<p><b>Cross-tabulation / contingency table</b> = جدول أعداد لكل تركيبة من فئتين.</p>
<pre><code>df['Performance'] = pd.cut(df['Marks'], bins=[0, 60, 75, 100],
                           labels=['Up to 60', '61-75', 'Above 75'])
pd.crosstab(df['Mode'], df['Performance'])</code></pre>
<table class="stack"><tr><th>Mode</th><th>Up to 60</th><th>61-75</th><th>Above 75</th></tr>
<tr><td>Bus</td><td>1</td><td>3</td><td>0</td></tr><tr><td>Car</td><td>1</td><td>1</td><td>2</td></tr><tr><td>Walk</td><td>1</td><td>0</td><td>1</td></tr></table>
<p>الجدول أعداد في هذي البيانات بس. ما يثبت إن طريقة المواصلات <b>تسبب</b> الدرجات.</p>

<h2>8.13 إلى 8.15 Scatter و Correlation <span class="sl">8.14</span></h2>
<p><b>Correlation (r)</b> = قوة واتجاه العلاقة <b>الخطية</b> بين متغيرين رقميين، وقيمته من <b>−1 لين +1</b>.</p>
<table class="stack"><tr><th>r</th><th>المعنى</th></tr>
<tr><td>قريب من +1</td><td>علاقة خطية موجبة قوية</td></tr><tr><td>قريب من 0</td><td>علاقة خطية ضعيفة أو ما في</td></tr>
<tr><td>قريب من −1</td><td>علاقة خطية سالبة قوية</td></tr><tr><td>+1 أو −1</td><td>علاقة خطية تامة</td></tr></table>
<pre><code>df['Study_Hours'].corr(df['Marks'])                       # ≈ 0.99
corr = df[['Study_Hours', 'Marks', 'Travel_Min']].corr()
sns.heatmap(corr, annot=True)</code></pre>
<p>في بيانات الكتاب: ساعات المذاكرة والدرجات r ≈ <b>0.99</b>، ووقت المشوار مع الدرجات تقريبًا 0.47 (متوسطة). <b>القطر كله 1</b> لأن كل متغير مرتبط بنفسه تمامًا.</p>
<div class="box warn"><b>ثلاث نقاط تجي دايم</b>1) correlation مب causation (مثال: مبيعات الآيس كريم والكهرباء يرتفعون مع <b>الحر</b>، عامل ثالث). 2) r = 0 يعني ما في علاقة <b>خطية</b>، ممكن تكون علاقة على شكل U. 3) أكواد مثل 1=Muscat و 2=Dhofar ما لها معنى رقمي، فالـ correlation عليها مضلل.</div>

<h2>8.16 Outliers في الـ EDA <span class="sl">8.16</span></h2>
<p>مثال الكتاب: 123، 12، 14، 17، 15، 16، 75، 17، 18، 175. نرسم box و scatter (index ضد القيمة) فتبين الـ 123 و 175 بعيدة.</p>
<table class="stack"><tr><th>السؤال</th><th>الإجراء</th></tr>
<tr><td>خطأ إدخال؟</td><td>صححوه لو تعرفون القيمة الصح</td></tr>
<tr><td>مستحيل؟</td><td>ارجعوا للمصدر والقواعد</td></tr>
<tr><td>حالة نادرة حقيقية؟</td><td>غالبًا خلوها واشرحوها</td></tr>
<tr><td>يأثر بقوة؟</td><td>قارنوا النتائج معاه وبدونه مع تبرير</td></tr>
<tr><td>ما في دليل؟</td><td>لا تحذفونه لأنه شكله غريب بس</td></tr></table>

<h2>8.17 و 8.18 EDA مقابل التنظيف <span class="sl">8.18</span></h2>
<table class="stack"><tr><th>EDA</th><th>Cleaning</th></tr>
<tr><td>يكتشف المشاكل ويحقق فيها</td><td>يصحح أو يحذف أو يستبدل بمبرر</td></tr>
<tr><td>يسأل: كيف شكل البيانات؟</td><td>يجهزها للتحليل</td></tr>
<tr><td>يلقى outlier محتمل</td><td>يقرر كيف يتعامل معاه</td></tr></table>
<p>يتكررون: EDA يلقى قيمة غريبة ← التنظيف يصححها ← EDA مرة ثانية يتأكد. ونفحص دايم <code>isna().sum()</code> و <code>duplicated().sum()</code>.</p>

<h2>8.19 و 8.20 خطوات EDA كاملة وأسئلة أحسن <span class="sl">8.19</span></h2>
<ol><li>اقرأوا البيانات وشوفوا أول الصفوف.</li><li>shape والأعمدة والأنواع.</li><li>افهموا معنى كل عمود ووحدته.</li><li>الناقص والمكرر.</li><li>describe للأرقام و value_counts للفئات.</li><li>histogram و box للأرقام، bar للفئات.</li><li>scatter للأزواج المهمة و correlation لما يناسب.</li><li>حققوا في القيم الغريبة.</li><li>اكتبوا النتائج والقيود بلغة بسيطة، وحسنوا الأسئلة وكرروا.</li></ol>
<p>سؤال ضعيف: "هل الأداء زين؟". سؤال أحسن: "كيف توزيع الدرجات؟". واستخدموا عبارات حذرة: <b>suggests</b>، <b>is associated with</b>، <b>in this dataset</b>.</p>
<div class="box warn"><b>أخطاء المبتدئين</b>البدء بالنموذج، الاعتماد على الـ mean بس، حذف كل outlier، correlation = causation، رسم غلط، تجاهل الناقص، استنتاج من عينة صغيرة، رسوم كثيرة بدون أسئلة.</div>
`,
defs:[
['EDA','Early exploration and summary of a dataset, using statistics and visualizations, before formal modeling.','8.2'],
['Univariate','Studying one variable at a time.','8.7'],
['Multivariate','Studying two or more variables and their relationships.','8.7'],
['Graphical / non-graphical EDA','Graphical uses plots; non-graphical uses numbers and tables.','8.7'],
['Central tendency','A typical or central value: mean, median, mode.','8.8'],
['Variability','How spread out values are: range, standard deviation.','8.8'],
['Range','Maximum minus minimum.','8.8'],
['Skewness','Lack of symmetry; a long right tail is positive (right) skew.','8.9'],
['Kurtosis','A numerical description of the shape and tails of a distribution.','8.9'],
['Cross-tabulation','A contingency table of counts for combinations of categories (pd.crosstab).','8.12'],
['Correlation (r)','Strength and direction of a linear relationship, from −1 to +1.','8.14'],
['Correlation matrix','Correlations for every pair of numerical variables; the diagonal is 1.','8.15'],
['Outlier','An observation unusually far from the others.','8.16'],
['Anomaly','An observation or pattern that appears unusual.','8.3'],
['Hypothesis','A testable idea or proposed explanation suggested by EDA.','8.3']],
quiz:[
['Mean, median and mode of 10, 12, 12, 14, 17?',['12, 12, 13','13, 12, 12','13, 14, 12','12, 13, 12'],1,'65÷5 = 13، الوسط 12، والأكثر تكرار 12.'],
['A histogram of Marks is which EDA type?',['Univariate non-graphical','Univariate graphical','Multivariate graphical','Multivariate non-graphical'],1,'متغير واحد ورسم.'],
['A correlation between two variables is which EDA type?',['Univariate graphical','Multivariate non-graphical','Univariate non-graphical','Multivariate graphical'],1,'متغيرين ورقم بدون رسم.'],
['Mean salary 900 and median 550 suggests:',['Left skew','A few very high salaries (right skew)','No spread','Missing values'],1,'القيم العالية تسحب المتوسط فوق الوسيط.'],
['Which range is possible for r?',['0 to 1','−1 to +1','−100 to 100','0 to ∞'],1,'r دايم بين −1 و +1.'],
['A U-shaped scatter has r close to 0. Conclusion?',['No relationship at all','No linear relationship; another relationship may exist','Perfect relationship','Causation'],1,'r يقيس العلاقة الخطية بس.'],
['Why are diagonal values of a correlation matrix 1?',['A coding error','Each variable correlates perfectly with itself','They are means','They are counts'],1,'المتغير مع نفسه علاقة تامة.'],
['Ice-cream sales and electricity use rise together. A likely third factor?',['Exams','Hot weather','Holidays only','Prices'],1,'الحر يرفع الاثنين.'],
['What is pd.crosstab used for?',['Correlation','Counts for combinations of categories','Removing duplicates','Scaling'],1,'جدول تقاطع للفئات.'],
['Two classes have the same mean but X has a much larger SD. This means:',['X scored higher','X marks are more spread out','X has fewer students','Nothing'],1,'SD أكبر = انتشار أكبر.'],
['What should you do with a possible outlier shown in a box plot?',['Delete it','Investigate why it is there','Replace with 0','Ignore the plot'],1,'محتمل ما يعني غلط.'],
['Which is the correct first EDA step?',['Build a model','Look at head, shape and dtypes','Delete outliers','Normalize everything'],1,'نفهم البيانات قبل أي شي.']],
recall:[
['عرفوا EDA بجملة.','فحص وتلخيص البيانات بالإحصاء والرسوم قبل النمذجة.'],
['عددوا 4 فوائد للـ EDA.','Quality control، فهم البيانات، اكتشاف الأنماط، كشف الشواذ (وكمان توليد فرضيات والتوصيل).'],
['خطوات دورة الأسئلة السبع؟','Ask، Inspect، Summarize، Visualize، Investigate، Refine، Communicate.'],
['الأنواع الأربعة مع مثال لكل واحد.','Uni non-graph: mean. Uni graph: histogram. Multi non-graph: correlation أو crosstab. Multi graph: scatter أو heat map.'],
['متى median أحسن من mean؟','لما في قيم متطرفة أو skew.'],
['وش يعني SD أكبر؟','القيم منتشرة أكثر حول المتوسط.'],
['وش هي right skew؟','ذيل طويل جهة القيم الكبيرة، والمتوسط غالبًا أكبر من الوسيط.'],
['اشرحوا r موجب وسالب وصفر.','موجب: يزيدون مع بعض. سالب: واحد يزيد والثاني ينقص. صفر: ما في علاقة خطية.'],
['ليش correlation ما يثبت causation؟','ممكن عامل ثالث أو صدفة أو علاقة أعقد.'],
['الفرق بين EDA والتنظيف؟','EDA يكتشف ويحقق، والتنظيف يصحح ويجهز، ويتكررون.']],
sum:`<ul>
<li>EDA is the early investigation of data before modeling: look, summarize, visualize, question, check. It gives clues, not proof.</li>
<li>Purposes: quality control, understanding, pattern discovery, anomaly detection, hypothesis generation, communication.</li>
<li>Question cycle: ask, inspect, summarize, visualize, investigate, refine, communicate (iterative).</li>
<li>First look: head, shape, columns, dtypes, info, describe; check isna().sum() and duplicated().sum().</li>
<li>Four types: univariate/multivariate × graphical/non-graphical.</li>
<li>Center: mean (sensitive to extremes), median (resistant), mode. Spread: range, standard deviation. Shape: skewness, kurtosis.</li>
<li>Histograms and box plots show distributions; bar charts with value_counts show categories.</li>
<li>Crosstab counts category combinations. Scatter plots and r (−1 to +1) explore numerical relationships; heat maps show correlation matrices.</li>
<li>Correlation is not causation; r = 0 means no linear relationship only.</li>
<li>Investigate outliers before removing them. EDA finds problems; preprocessing treats them; then EDA repeats. Report findings with limitations and careful wording.</li></ul>`});
