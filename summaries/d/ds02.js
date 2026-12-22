reg('ds',{id:'c2',t:'Chapter 2: Statistics for Data Science',en:'Chapter 2: Statistics for Data Science',
src:'المصدر: كتاب المادة، Chapter 2 (الأقسام 2.1 إلى 2.18). الأرقام اللي جنب كل فكرة هي رقم القسم في الكتاب.',
body:`
<div class="box key"><b>خريطة الفصل</b><b>2.1</b> الإحصاء ← <b>2.2 إلى 2.5</b> أنواع البيانات والمتغيرات ← <b>2.6</b> population و sample و bias ← <b>2.7</b> descriptive ضد inferential ← <b>2.8</b> mean و median و mode ← <b>2.9</b> range و variance و SD ← <b>2.10</b> quantiles ← <b>2.11</b> z-score ← <b>2.12</b> normal و 68-95-99 ← <b>2.13</b> correlation و regression ← <b>2.14 و 2.15</b> inference و hypothesis testing ← <b>2.16</b> skewness و kurtosis.<br>أهم شي للامتحان: <b>تصنيف البيانات</b>، <b>الحسابات اليدوية</b> (mean، median، variance، SD، quantile، z)، و<b>خطوات الـ hypothesis testing</b>.</div>

<h2>2.1 إيش هو الإحصاء؟ <span class="sl">2.1</span></h2>
<p>علم <b>جمع</b> البيانات و<b>تحليلها</b> و<b>تفسيرها</b> عشان نفهم الدليل وناخذ <b>informed decisions</b> بدل التخمين.</p>
<div class="box ex"><b>مثال</b>المعلم يسجل درجات 30 طالب (collecting)، يحسب المتوسط وأعلى درجة (analyzing)، ويشرح هل الصف أداؤه زين (interpreting).</div>

<h2>2.2 أنواع البيانات <span class="sl">2.2</span></h2>
<table class="stack"><tr><th>النوع</th><th>الفرعي</th><th>المعنى</th><th>مثال</th></tr>
<tr><td rowspan="2"><b>Qualitative</b> (categorical)<br>"إيش النوع؟"</td><td><b>Nominal</b></td><td>فئات <b>بدون ترتيب</b></td><td>فصيلة الدم، اللون، القسم</td></tr>
<tr><td><b>Ordinal</b></td><td>فئات <b>مرتبة</b>، بس الفرق بينها ليس مقاس</td><td>Poor ← Average ← Good، تقييم 1 لين 5</td></tr>
<tr><td rowspan="2"><b>Quantitative</b> (numerical)<br>"كم؟"</td><td><b>Discrete</b></td><td>قيم <b>نعدها</b> (أعداد صحيحة)</td><td>عدد الطلاب، عدد المبيعات</td></tr>
<tr><td><b>Continuous</b></td><td>قيم <b>نقيسها</b> وفيها كسور</td><td>الطول 165.5، الحرارة 36.7</td></tr></table>
<div class="box warn"><b>انتبهوا</b>تقييم الفيلم من 1 لين 5 أرقام، بس نوعه <b>ordinal</b> لأنه فئات مرتبة.</div>

<h2>2.3 المتغيرات <span class="sl">2.3</span></h2>
<p>الـ <b>variable</b> صفة تاخذ قيم مختلفة (Age، Department، Height). <b>Numerical variables</b> = discrete و continuous. <b>Categorical variables</b> = nominal و ordinal، وكثير مرات <b>نحولها لأرقام (encoding)</b> قبل التحليل.</p>

<h2>2.4 و 2.5 النص والصوت والصور والفيديو <span class="sl">2.4</span></h2>
<table class="stack"><tr><th>الشكل</th><th>كيف يمثله الكمبيوتر</th></tr><tr><td>Text</td><td>نحوله لـ features رقمية</td></tr><tr><td>Audio</td><td>frequency و amplitude</td></tr><tr><td>Image</td><td>قيم <b>pixels</b> في arrays</td></tr><tr><td>Video</td><td>صور تتغير مع الوقت، وغالباً معها صوت</td></tr></table>
<p>هذي تعتبر <b>unstructured</b> أو semi-structured. الفكرة المهمة: أغلب البيانات تتحول لأرقام قبل ما الموديلات تشتغل عليها. وفي 2.5: صنفوا <b>المتغير نفسه</b> ليس اسم الـ dataset.</p>

<h2>2.6 Population و Sample و Census و Bias <span class="sl">2.6</span></h2>
<table class="stack"><tr><th>المصطلح</th><th>المعنى</th><th>مثال</th></tr>
<tr><td><b>Population</b></td><td>المجموعة كاملة اللي نبي ندرسها</td><td>كل طلاب الجامعة</td></tr>
<tr><td><b>Sample</b></td><td>جزء منها</td><td>200 طالب من 8000</td></tr>
<tr><td><b>Census</b></td><td>نجمع من الكل: تغطية كاملة بس وقت وفلوس أكثر</td><td>استبيان لكل الطلاب</td></tr>
<tr><td><b>Bias</b></td><td>طريقة الجمع تفضل فئة على ثانية</td><td>جامعة 50% ذكور و 50% إناث والعينة 80% ذكور</td></tr></table>
<p><b>Random selection</b>: كل فرد له نفس الفرصة، فالعينة تصير <b>representative</b> ويقل الـ selection bias.</p>

<h2>2.7 Descriptive ضد Inferential <span class="sl">2.7</span></h2>
<table class="stack"><tr><th>Descriptive</th><th>Inferential</th></tr><tr><td>يوصف البيانات اللي عندنا</td><td>يستخدم العينة عشان يحكم على الـ population</td></tr><tr><td>متوسط صف واحد</td><td>استطلاع 500 ناخب يقدر رأي كل الناخبين</td></tr><tr><td>mean، SD، range</td><td>probability، estimation، hypothesis testing</td></tr></table>

<h2>2.8 Central Tendency <span class="sl">2.8</span></h2>
<ul><li><b>Mean</b> = مجموع القيم ÷ عددها. {2, 3, 5, 6}: 16 ÷ 4 = <b>4</b>. الرمز x̄ للعينة و μ للـ population.</li>
<li><b>Mode</b> = الأكثر تكرار. لو قيمتين بنفس أعلى تكرار = <b>bimodal</b> (مثال الكتاب: 53 و 72).</li>
<li><b>Median</b> = القيمة الوسطى <b>بعد الترتيب</b>. فردي (15 قيمة): القيمة الثامنة = 76. زوجي (14 قيمة): متوسط السابعة والثامنة = (76 + 78) ÷ 2 = <b>77</b>.</li></ul>
<pre><code>from statistics import mean, median, multimode
marks = [52, 60, 65, 67, 70, 71, 74, 76, 78, 78, 78, 80, 86, 89, 95]
print(mean(marks), median(marks), multimode(marks))</code></pre>
<div class="box ex"><b>حل تمرين 7</b>10, 12, 14, 14, 15, 18, 21: المجموع 104 ÷ 7 = <b>14.86</b>، الـ median الرابع = <b>14</b>، الـ mode = <b>14</b>.</div>

<h2>2.9 Variability <span class="sl">2.9</span></h2>
<ul><li><b>Range</b> = أكبر − أصغر. 4, 7, 9, 12, 15 ← 15 − 4 = <b>11</b>.</li><li><b>Deviation</b> = x − mean. سالب تحت المتوسط، موجب فوقه.</li>
<li><b>Variance</b> = متوسط مربعات الـ deviations. التربيع يخلي كلها موجبة ويعطي وزن أكبر للبعيدة.</li><li><b>Standard deviation</b> = √variance، وبنفس وحدة البيانات. صغير = القيم قريبة من المتوسط.</li></ul>
<table class="stack"><tr><th>x</th><th>x − 4</th><th>(x − 4)²</th></tr><tr><td>2</td><td>−2</td><td>4</td></tr><tr><td>3</td><td>−1</td><td>1</td></tr><tr><td>5</td><td>1</td><td>1</td></tr><tr><td>6</td><td>2</td><td>4</td></tr></table>
<p>Variance = 10 ÷ 4 = <b>2.5</b>، و SD = √2.5 ≈ <b>1.58</b>.</p>
<div class="box key"><b>Population ضد sample</b>لو البيانات هي الـ population كاملة نقسم على <b>N</b>. لو عينة نقسم على <b>n − 1</b>. في التمارين لو ما قال، اعتبروها population.</div>
<div class="box ex"><b>حل تمرين 3</b>2, 4, 6, 8: mean = 5، deviations −3, −1, 1, 3، مربعاتها 9, 1, 1, 9 = 20، variance = 20 ÷ 4 = <b>5</b>، SD = √5 ≈ <b>2.24</b>.<br><b>تمرين 4</b>: 5, 5, 5, 5 ← range و variance و SD كلها <b>صفر</b> لأن ما فيه انتشار.</div>

<h2>2.10 Percentiles و Quantiles <span class="sl">2.10</span></h2>
<p>الـ percentile نقطة تحتها نسبة معينة من القيم. الـ quantile نفس الفكرة بنسبة q بين 0 و 1 (0.25 = الـ 25th percentile).</p>
<div class="box key"><b>طريقة الكتاب</b><code>R = q(N − 1) + 1</code>، نقسم R لجزء صحيح k وكسر d، وبعدين <code>Q = x_k + d(x_(k+1) − x_k)</code>. البيانات لازم مرتبة.</div>
<div class="box ex"><b>مثال</b>10, 20, 30, 40, 50, 60, 90, 120 و q = 0.25: R = 0.25 × 7 + 1 = 2.75 ← k = 2، d = 0.75 ← 20 + 0.75 × (30 − 20) = <b>27.5</b>.<br><b>حل تمرين 1 (q = 0.5)</b>: R = 4.5 ← 40 + 0.5 × 10 = <b>45</b>.</div>

<h2>2.11 Z-score <span class="sl">2.11</span></h2>
<p><code>z = (x − μ) ÷ σ</code>: كم standard deviation القيمة بعيدة عن المتوسط. z = 0 يساوي المتوسط، z = −2 تحته بانحرافين.</p>
<div class="box ex"><b>مثال</b>μ = 70، σ = 10، الدرجة 85 ← z = <b>1.5</b>.<br><b>حل تمرين 5 و 6</b>: صف A (70، 5) والدرجة 80 ← z = 2. صف B (60، 10) والدرجة 75 ← z = 1.5. طالب A <b>أفضل نسبياً</b> مع إن درجته وحدة.</div>
<p><b>Standardization</b> = تحويل القيم لـ z-scores عشان نقارنها.</p>

<h2>2.12 Normal Distribution <span class="sl">2.12</span></h2>
<p>شكل <b>الجرس</b>: أغلب القيم قريبة من المتوسط. <b>Empirical rule</b>: تقريباً <b>68%</b> داخل 1 SD، <b>95%</b> داخل 2، و <b>99%</b> داخل 3 (الكتاب يكتب 99، والمشهور 99.7). القاعدة تقريبية وللبيانات اللي قريبة من normal بس.</p>

<h2>2.13 Correlation و Linear Regression <span class="sl">2.13</span></h2>
<ul><li><b>r</b> يقيس قوة واتجاه العلاقة <b>الخطية</b>: قريب من +1 موجبة قوية، من −1 سالبة قوية، من 0 ما فيه نمط خطي.</li><li><b>Correlation ≠ causation</b>.</li>
<li><b>Linear regression</b>: خط best fit. الـ <b>least-squares line</b> يقلل مجموع <b>مربعات الأخطاء</b>.</li></ul>
<pre><code>import numpy as np
r = np.corrcoef([1,2,3,4,5], [52,58,65,72,80])[0, 1]</code></pre>

<h2>2.14 سلسلة الاستدلال <span class="sl">2.14</span></h2>
<ol><li>سؤال عن population.</li><li>نختار sample.</li><li>نجمع ونحلل.</li><li>نستخدم <b>probability</b> عشان نحكم على ثقتنا.</li><li>نستنتج عن الـ population.</li></ol>
<p>الدقة تعتمد على إن العينة <b>representative و unbiased</b>.</p>

<h2>2.15 Hypothesis Testing <span class="sl">2.15</span></h2>
<p><b>H₀</b> (null): ما فيه فرق أو أثر. <b>H₁</b> (alternative): فيه فرق أو أثر.</p>
<ol><li>نكتب H₀ و H₁.</li><li>نختار <b>α</b> (0.05 أو 0.01).</li><li>نختار الاختبار: z-test، t-test، chi-square.</li><li>نحسب الـ test statistic.</li><li>نحدد الـ critical value أو الـ p-value.</li><li>نطبق قاعدة القرار: reject H₀ أو fail to reject.</li><li>نفسر النتيجة بلغة الواقع.</li></ol>
<div class="box warn"><b>صياغة مهمة</b>نقول <b>"fail to reject H₀"</b> ليس "أثبتنا H₀". الاختبار يقيم الدليل وما يعطي إثبات مطلق.</div>

<h2>2.16 Skewness و Kurtosis <span class="sl">2.16</span></h2>
<table class="stack"><tr><th>الشكل</th><th>المعنى</th><th>مثال</th></tr><tr><td><b>Positive skew</b></td><td>الذيل الطويل <b>يمين</b></td><td>الدخل</td></tr><tr><td><b>Negative skew</b></td><td>الذيل الطويل <b>يسار</b></td><td>درجات امتحان سهل</td></tr><tr><td><b>High kurtosis</b></td><td>قمة حادة وقيم متطرفة أكثر</td><td></td></tr><tr><td><b>Low kurtosis</b></td><td>مسطح ومنتشر</td><td></td></tr></table>

<h2>2.17 و 2.18 بايثون والتمارين <span class="sl">2.17</span></h2>
<pre><code>from statistics import mean, median, multimode, pvariance, pstdev
marks = [65, 70, 72, 72, 75, 78, 80, 88]
print(mean(marks), median(marks), multimode(marks), pvariance(marks), pstdev(marks))</code></pre>
<p><code>pvariance</code> و <code>pstdev</code> للـ population. احسبوا باليد أول، والبايثون للبيانات الكبيرة.</p>
<div class="box ex"><b>حل تمرين 1 من 2.18</b>6, 8, 10, 12, 14: mean = 10، median = 10، range = 8، variance = (16 + 4 + 0 + 4 + 16) ÷ 5 = <b>8</b>، SD ≈ <b>2.83</b>.</div>
`,
defs:[
['Statistics','جمع البيانات وتحليلها وتفسيرها للقرار.','2.1'],
['Nominal','فئات بدون ترتيب.','2.2'],['Ordinal','فئات مرتبة والفرق ليس مقاس.','2.2'],
['Discrete','قيم نعدها.','2.2'],['Continuous','قيم نقيسها وفيها كسور.','2.2'],
['Population','المجموعة كاملة.','2.6'],['Sample','جزء من الـ population.','2.6'],['Census','جمع من الكل.','2.6'],['Bias','الجمع يفضل فئة على ثانية.','2.6'],
['Descriptive statistics','يوصف البيانات اللي عندنا.','2.7'],['Inferential statistics','يحكم على الـ population من العينة.','2.7'],
['Mean / Median / Mode','المتوسط، الوسط بعد الترتيب، الأكثر تكرار.','2.8'],['Bimodal','قيمتين بنفس أعلى تكرار.','2.8'],
['Variance','متوسط مربعات الـ deviations.','2.9'],['Standard deviation','جذر الـ variance، بنفس الوحدة.','2.9'],
['Quantile','R = q(N − 1) + 1 ثم interpolation.','2.10'],['Z-score','(x − μ) ÷ σ.','2.11'],
['Empirical rule','68% و 95% و 99% داخل 1 و 2 و 3 SD.','2.12'],['Correlation (r)','قوة واتجاه العلاقة الخطية من −1 لين +1.','2.13'],
['Least-squares line','الخط اللي يقلل مجموع مربعات الأخطاء.','2.13'],['H₀ / H₁','ما فيه أثر / فيه أثر.','2.15'],['α (significance level)','0.05 أو 0.01.','2.15'],
['Skewness','اتجاه الذيل الطويل.','2.16'],['Kurtosis','حدة القمة مقارنة بالـ normal.','2.16']],
quiz:[
['Satisfaction levels Poor, Average, Good are:',['Nominal','Ordinal','Discrete','Continuous'],1,'فئات مرتبة.'],
['Blood group is:',['Nominal','Ordinal','Discrete','Continuous'],0,'بدون ترتيب.'],
['Body temperature is:',['Discrete','Continuous','Ordinal','Nominal'],1,'نقيسها وفيها كسور.'],
['A movie rated 1 to 5 is:',['Continuous','Discrete','Ordinal','Nominal'],2,'فئات مرتبة.'],
['A survey of 500 voters used to estimate all voters is:',['Descriptive','Inferential','A census','Bias'],1,'من العينة للـ population.'],
['The median of 2, 4, 6, 8, 10, 12 is:',['6','7','8','6.5'],1,'(6 + 8) ÷ 2.'],
['The population variance of 2, 3, 5, 6 is:',['2.5','10','1.58','4'],0,'10 ÷ 4.'],
['The population SD of 2, 4, 6, 8 is about:',['5','2.24','20','4'],1,'√5.'],
['Using the chapter method, Q(0.25) of 10, 20, 30, 40, 50, 60, 90, 120 is:',['20','25','27.5','30'],2,'R = 2.75.'],
['Mean 50, SD 5, x = 60. z =',['1','2','10','−2'],1,'(60 − 50) ÷ 5.'],
['About what % of normal data lies within 2 SD?',['68%','95%','99%','50%'],1,'Empirical rule.'],
['r close to −1 means:',['No relationship','Strong negative linear relationship','Strong positive','Causation'],1,'واتجاهها سالب.'],
['The least-squares line minimizes:',['The sum of errors','The sum of squared errors','The number of points','r'],1,'مربعات الأخطاء.'],
['If evidence against H₀ is weak we:',['Prove H₀','Fail to reject H₀','Reject H₁','Accept H₁'],1,'ما نقول أثبتنا.'],
['Income data usually has:',['Negative skew','Positive skew','No skew','Low kurtosis'],1,'الذيل يمين.']],
recall:[
['عددوا أنواع البيانات الأربعة مع مثال لكل واحد.','Nominal (فصيلة الدم)، Ordinal (الرضا)، Discrete (عدد الطلاب)، Continuous (الطول).'],
['فرقوا بين population و sample و census و bias.','Population الكل، sample جزء، census جمع من الكل، bias تفضيل فئة.'],
['احسبوا mean و median و mode لـ 65, 70, 72, 72, 75, 78, 80, 88.','Mean = 600 ÷ 8 = 75، median = (72 + 75) ÷ 2 = 73.5، mode = 72.'],
['احسبوا variance و SD للبيانات 1, 3, 5, 7, 9.','Mean 5، المربعات 16, 4, 0, 4, 16 = 40، variance = 8، SD ≈ 2.83.'],
['اكتبوا طريقة الكتاب للـ quantile.','R = q(N − 1) + 1، k الجزء الصحيح و d الكسر، Q = x_k + d(x_(k+1) − x_k).'],
['إيش معنى z = −2؟','القيمة تحت المتوسط بانحرافين معياريين.'],
['عددوا خطوات الـ hypothesis testing.','H₀ و H₁، α، الاختبار، الـ statistic، critical value أو p-value، القرار، التفسير.'],
['ليش correlation ما تعني causation؟','متغيرين يتحركون مع بعض بدون ما واحد يسبب الثاني.'],
['فرقوا بين positive و negative skew.','Positive الذيل يمين (الدخل). Negative الذيل يسار (امتحان سهل).']],
sum:`<h3>Chapter 2 in English</h3><ul>
<li>Statistics: collect, analyze, interpret. Data types: nominal, ordinal (qualitative); discrete, continuous (quantitative). Categorical variables are encoded before modelling.</li>
<li>Population, sample, census, bias; random selection gives representative samples. Descriptive describes; inferential generalizes from a sample.</li>
<li>Central tendency: mean, median (middle after sorting), mode (bimodal if two). Variability: range, deviation, variance (÷N population, ÷n−1 sample), SD = √variance.</li>
<li>Quantile: R = q(N−1)+1, Q = x_k + d(x_(k+1) − x_k). Z-score = (x − μ)/σ. Empirical rule 68–95–99.</li>
<li>Correlation r from −1 to +1 (not causation). Least-squares regression minimizes squared errors.</li>
<li>Hypothesis testing: H₀/H₁, α, test (z, t, chi-square), statistic, p-value or critical value, decision ("fail to reject"), interpretation.</li>
<li>Skewness: positive = right tail (income), negative = left tail (easy exam). Kurtosis: peaked vs flat.</li></ul>`});
