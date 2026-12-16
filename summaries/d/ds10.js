reg('ds',{id:'c10',t:'Chapter 10: Model Building',en:'Chapter 10: Model Building',
src:'المصدر: كتاب المادة، Chapter 10 (الأقسام 10.1 إلى 10.29). الحسابات في الأمثلة من أرقام الكتاب وراجعناها.',
body:`
<div class="box key"><b>خريطة الفصل</b>وش الـ ML والمصطلحات (<b>10.2 و 10.3</b>) ← دورة حياة النموذج (<b>10.4</b>) ← supervised و unsupervised و reinforcement (<b>10.5</b>) ← regression ولا classification (<b>10.6</b>) ← linear regression (<b>10.7 إلى 10.10</b>) ← train/test (<b>10.11</b>) ← fit و predict (<b>10.12</b>) ← MAE و MSE و RMSE و R² (<b>10.13 و 10.14</b>) ← K-NN والمسافة (<b>10.15 إلى 10.18</b>) ← accuracy و confusion matrix (<b>10.19 و 10.20</b>) ← overfitting و leakage (<b>10.21 و 10.22</b>).<br>أكثر شي ينحسب: <b>y = b0 + b1x</b>، <b>MAE</b>، <b>المسافة</b>، <b>accuracy</b>.</div>

<h2>10.2 و 10.3 وش هو Machine Learning؟ <span class="sl">10.2</span></h2>
<p><b>ML</b> = فرع من الـ AI، الكمبيوتر يتعلم أنماط من البيانات ويستخدمها يتوقع أو يقرر.</p>
<table class="stack"><tr><th>البرمجة العادية</th><th>Machine Learning</th></tr>
<tr><td>Rules + Data → Answer</td><td>Data + Known Answers → Learned Model</td></tr>
<tr><td>المبرمج يكتب القواعد</td><td>الخوارزمية تتعلم من الأمثلة</td></tr>
<tr><td>لما القواعد واضحة</td><td>لما النمط معقد ما ينكتب يدوي</td></tr></table>
<table class="stack"><tr><th>المصطلح</th><th>المعنى</th><th>مثال</th></tr>
<tr><td>Observation</td><td>صف واحد</td><td>موظف</td></tr>
<tr><td>Feature (X)</td><td>المدخلات</td><td>سنوات الخبرة</td></tr>
<tr><td>Target (y)</td><td>اللي نبي نتوقعه</td><td>الراتب</td></tr>
<tr><td>Algorithm</td><td>طريقة التعلم</td><td>Linear Regression</td></tr>
<tr><td>Model</td><td>القاعدة المتعلمة بعد التدريب</td><td>معادلة راتب جاهزة</td></tr>
<tr><td>Training</td><td>التعلم من الأمثلة</td><td><code>fit(X_train, y_train)</code></td></tr>
<tr><td>Prediction</td><td>مخرج النموذج لبيانات جديدة</td><td>1,450 OMR</td></tr></table>
<div class="box key"><b>الفرق بين Algorithm و Model</b>الـ algorithm هو الطريقة (Linear Regression)، والـ model هو النتيجة بعد ما تعلمت من البيانات.</div>

<h2>10.4 دورة حياة النموذج <span class="sl">10.4</span></h2>
<p>1) حددوا المشكلة ← 2) اجمعوا البيانات ← 3) نظفوها ← 4) EDA ← 5) اختاروا X و y ← 6) قسموا ← 7) دربوا ← 8) توقعوا ← 9) قيموا ← 10) حسنوا واستخدموا بمسؤولية.</p>
<p>الـ evaluate ما يجي قبل الـ predict، لأننا نقيم التوقعات نفسها.</p>

<h2>10.5 الأنواع الثلاثة <span class="sl">10.5</span></h2>
<table class="stack"><tr><th>النوع</th><th>الفكرة</th><th>مثال</th></tr>
<tr><td>Supervised</td><td>نتعلم من أمثلة الجواب الصح فيها معروف (X و y)</td><td>توقع الراتب، تصنيف spam</td></tr>
<tr><td>Unsupervised</td><td>ما في target، نكتشف بنية أو مجموعات</td><td>تجميع الزباين (clustering)</td></tr>
<tr><td>Reinforcement</td><td>agent يتعلم أفعال بمكافأة أو عقاب</td><td>agent يتعلم لعبة</td></tr></table>
<p>الـ regression والـ classification الاثنين <b>supervised</b>.</p>

<h2>10.6 Regression ولا Classification؟ <span class="sl">10.6</span></h2>
<p><b>Regression</b> يتوقع <b>رقم</b> (راتب، حرارة، kWh، إنفاق). <b>Classification</b> يتوقع <b>فئة</b> (Pass/Fail، Spam، Bus، Low/Medium/High).</p>
<div class="box key"><b>الاختبار السريع</b>الجواب كمية أو قياس ← regression. الجواب اسم مجموعة ← classification. حتى لو الفئات مرتبة (Low، Medium، High) تبقى classification.</div>

<h2>10.7 إلى 10.10 Linear Regression <span class="sl">10.8</span></h2>
<p><b>Simple linear regression</b>: feature واحدة ← <b>y = b0 + b1x</b>. <b>b0</b> = الـ intercept (قيمة y لما x = 0)، و<b>b1</b> = الـ slope (كم يزيد y لكل زيادة وحدة في x).</p>
<div class="box ex"><b>أمثلة</b>Salary = 400 + 150 × Experience: الـ 150 يعني الراتب المتوقع يزيد 150 OMR لكل سنة. لـ 6 سنوات: 400 + 900 = <b>1,300 OMR</b> (تقدير مب ضمان).<br>y = 10 + 5x و x = 4 ← <b>30</b>.</div>
<p><b>Multiple linear regression</b>: أكثر من feature ← <b>y = b0 + b1x1 + b2x2 + ...</b>، وبرضو يتوقع رقم.</p>
<p>الخط ما يمر بكل النقاط، هو أحسن نمط عام، والناس الحقيقيين يختلفون عنه بسبب عوامل ثانية.</p>
<p><b>تجهيز البيانات</b>: المدخلات أرقام (الفئات تحتاج encoding)، ما في missing، نحقق في الـ outliers لأنها تسحب الخط (مب نحذفها كلها)، والعلاقة تقريبًا خط مستقيم.</p>

<h2>10.11 و 10.12 Train/Test و fit و predict <span class="sl">10.11</span></h2>
<pre><code>from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
X = df[['Experience']]     # جدول ثنائي الأبعاد، لاحظوا القوسين
y = df['Salary']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.30, random_state=42)
model = LinearRegression()
model.fit(X_train, y_train)          # التعلم
y_pred = model.predict(X_test)       # التوقع لبيانات ما شافها
model.predict(pd.DataFrame({'Experience': [6.5]}))</code></pre>
<p><b>test_size=0.30</b> = 30% اختبار، فـ 100 صف ← 70 تدريب و 30 اختبار، و 200 صف ← <b>140 و 60</b>. <b>random_state=42</b> = نفس التقسيم كل مرة (reproducible). <b>y_test</b> ما نستخدمه إلا بعد التوقع عشان نقارن.</p>

<h2>10.13 و 10.14 مقاييس الـ Regression <span class="sl">10.14</span></h2>
<table class="stack"><tr><th>Actual</th><th>Predicted</th><th>Error</th><th>|Error|</th></tr>
<tr><td>900</td><td>950</td><td>−50</td><td>50</td></tr><tr><td>1200</td><td>1130</td><td>70</td><td>70</td></tr>
<tr><td>1500</td><td>1580</td><td>−80</td><td>80</td></tr><tr><td>1800</td><td>1740</td><td>60</td><td>60</td></tr>
<tr><td>2100</td><td>2180</td><td>−80</td><td>80</td></tr></table>
<p><b>Residual / error = Actual − Predicted</b>. الأخطاء الموجبة والسالبة تلغي بعض، عشان كذا نستخدم القيمة المطلقة أو التربيع.</p>
<div class="box ex"><b>من الجدول</b>MAE = (50+70+80+60+80) ÷ 5 = <b>68 OMR</b>.<br>MSE = (2500+4900+6400+3600+6400) ÷ 5 = <b>4,760</b> (وحدة مربعة).<br>RMSE = √4760 ≈ <b>69 OMR</b>.<br>تمرين: الفعلي 10، 20، 30 والمتوقع 12، 18، 27 ← الأخطاء 2، 2، 3 ← MAE ≈ <b>2.33</b>.</div>
<table class="stack"><tr><th>المقياس</th><th>الأحسن</th><th>الملاحظة</th></tr>
<tr><td>MAE</td><td>أقل</td><td>نفس وحدة الهدف، متوسط الخطأ</td></tr>
<tr><td>MSE</td><td>أقل</td><td>وحدة مربعة، يعاقب الأخطاء الكبيرة (خطأ 100 = 10,000)</td></tr>
<tr><td>RMSE</td><td>أقل</td><td>جذر MSE، يرجع لنفس الوحدة</td></tr>
<tr><td>R²</td><td>أعلى (قريب من 1)</td><td>كم من التغير فسره النموذج مقارنة بتوقع المتوسط</td></tr></table>
<p><b>R² = 1</b> تطابق تام على البيانات المقيمة. <b>R² = 0</b> مب أحسن من توقع المتوسط. <b>R² سالب</b> أسوأ من المتوسط.</p>
<pre><code>from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
mse = mean_squared_error(y_test, y_pred); rmse = np.sqrt(mse)</code></pre>

<h2>10.15 إلى 10.18 K-Nearest Neighbors <span class="sl">10.16</span></h2>
<p><b>K-NN</b> يصنف النقطة الجديدة حسب فئات أقرب نقاط معروفة لها:</p>
<ol><li>اختاروا K.</li><li>احسبوا المسافة لنقاط التدريب.</li><li>خذوا أقرب K.</li><li>عدوا فئاتهم.</li><li>الأغلبية تفوز.</li></ol>
<div class="box ex"><b>K = 3</b>الجيران: On Track، Needs Support، On Track ← <b>On Track</b> (2 من 3).</div>
<p>K صغير جدًا = حساس لنقطة وحدة. K كبير جدًا = قرار عام. K إعداد (<b>hyperparameter</b>) نختاره بالـ validation، مب بالـ test.</p>
<p><b>Euclidean distance = √((x2−x1)² + (y2−y1)²)</b>.</p>
<div class="box ex"><b>أمثلة</b>(2,3) و (5,7): √(9+16) = <b>5</b>.<br>(1,1) و (4,5): √(9+16) = <b>5</b>.</div>
<div class="box warn"><b>الـ scaling ضروري</b>عمر من 18 لين 25 ودخل من 5,000 لين 50,000: الدخل بيسيطر على المسافة. نسوي standardization أو normalization (فصل 6)، fit على التدريب بس.</div>
<pre><code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.30, random_state=42, stratify=y)
scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train); X_test_s = scaler.transform(X_test)
model = KNeighborsClassifier(n_neighbors=3).fit(X_train_s, y_train)</code></pre>
<p><b>stratify=y</b> يحافظ على نسب الفئات متقاربة في التدريب والاختبار.</p>

<h2>10.19 و 10.20 Accuracy و Confusion matrix <span class="sl">10.19</span></h2>
<p><b>Accuracy = الصح ÷ الكل</b>. 92 من 100 ← 92%. و 45 من 50 ← <b>90%</b>.</p>
<div class="box warn"><b>Accuracy ممكن تخدع</b>لو 95% من الحالات فئة وحدة، نموذج يقول دايم هذي الفئة ياخذ 95% وهو ما لقى ولا حالة من الفئة الصغيرة. عشان كذا نشوف الـ confusion matrix.</div>
<p><b>Confusion matrix</b> يعد الصح والغلط لكل فئة. <b>القطر = صح</b>، والباقي أخطاء. مثال الكتاب: 42 No صح و 50 Yes صح، و 5 و 3 أخطاء ← accuracy = 92 ÷ 100.</p>
<table class="stack"><tr><th>المصطلح</th><th>المعنى</th></tr>
<tr><td>TP</td><td>فعليًا موجب، توقعناه موجب</td></tr><tr><td>TN</td><td>فعليًا سالب، توقعناه سالب</td></tr>
<tr><td>FP</td><td>فعليًا سالب، توقعناه موجب (إنذار كاذب)</td></tr><tr><td>FN</td><td>فعليًا موجب، توقعناه سالب (فاتنا)</td></tr></table>
<p>في نظام دعم الطلاب، الـ <b>FN</b> = طالب يحتاج دعم والنموذج قال ما يحتاج، وهذا ممكن أخطر.</p>

<h2>10.21 و 10.22 Overfitting و Leakage <span class="sl">10.21</span></h2>
<table class="stack"><tr><th>الحالة</th><th>التدريب</th><th>الاختبار</th></tr>
<tr><td>Underfitting (بسيط زيادة)</td><td>ضعيف</td><td>ضعيف</td></tr>
<tr><td>Good fit</td><td>زين</td><td>زين</td></tr>
<tr><td>Overfitting (حافظ مب فاهم)</td><td>ممتاز</td><td>أسوأ بوضوح</td></tr></table>
<p>مثل طالب حافظ ورقة تمارين وحدة ويطيح لما تتغير الأسئلة.</p>
<table class="stack"><tr><th>غير آمن</th><th>آمن</th></tr>
<tr><td>scale لكل البيانات ← split</td><td>split ← fit على التدريب ← transform للاثنين</td></tr>
<tr><td>اختيار K بالنظر لـ test accuracy مرة ورا مرة</td><td>نضبط بالـ validation ونخلي الـ test للنهاية</td></tr>
<tr><td>عمود يكشف الهدف مباشرة</td><td>نشيله قبل التدريب</td></tr></table>
<p>حالات عمانية: استهلاك الكهرباء بالـ kWh ← regression. Needs Support أو On Track ← classification. إنفاق السائح بالريال ← regression. Car/Bus/Taxi/Walk ← multiclass classification.</p>
`,
defs:[
['Machine learning','A field of AI where a computer learns patterns from data and uses them to predict or decide.','10.2'],
['Feature (X) / Target (y)','X are the inputs; y is the value or class we want to predict.','10.3'],
['Algorithm vs model','The algorithm is the learning method; the model is the learned rule after training.','10.3'],
['Supervised learning','Learning from examples where the correct target is known; includes regression and classification.','10.5'],
['Unsupervised learning','Finding structure without a target label, e.g. clustering.','10.5'],
['Reinforcement learning','An agent learns actions using rewards or penalties.','10.5'],
['Regression / classification','Regression predicts a number; classification predicts a category.','10.6'],
['Simple linear regression','y = b0 + b1x; b0 is the intercept, b1 the slope.','10.8'],
['Training set / test set','Training data fits the model; test data evaluates it on unseen examples.','10.11'],
['Residual','Actual value minus predicted value.','10.13'],
['MAE / MSE / RMSE','Mean absolute error; mean squared error; square root of MSE (same unit as target).','10.14'],
['R-squared','How much target variation the model explains compared with predicting the mean; can be negative.','10.14'],
['K-NN','Classifies a new point by majority vote of its K nearest labeled training points.','10.16'],
['Euclidean distance','√((x2−x1)² + (y2−y1)²).','10.17'],
['Accuracy','Correct predictions ÷ total predictions.','10.19'],
['Confusion matrix','A table of correct and incorrect predictions for each class; the diagonal is correct.','10.20'],
['Overfitting / underfitting','Overfitting: great on training, worse on new data. Underfitting: too simple, poor on both.','10.21'],
['Data leakage','Information unavailable at training time influencing the model or its preprocessing.','10.22']],
quiz:[
['Predicting electricity consumption in kWh is:',['Classification','Regression','Clustering','Reinforcement'],1,'الجواب رقم.'],
['Predicting Low, Medium or High risk is:',['Regression','Classification','Unsupervised','Reinforcement'],1,'فئات حتى لو مرتبة.'],
['Grouping customers with no target column is:',['Supervised','Unsupervised','Reinforcement','Regression'],1,'ما في y.'],
['Salary = 400 + 150 × Experience. Predicted salary for 6 years?',['1,000','1,300','900','1,550'],1,'400 + 900.'],
['Absolute errors 50, 70, 80, 60, 80. MAE?',['70','68','60','340'],1,'340 ÷ 5 = 68.'],
['Which metric is in squared units?',['MAE','RMSE','MSE','Accuracy'],2,'MSE يربع الأخطاء.'],
['R² is negative. This means:',['Perfect fit','Worse than predicting the mean','No errors','Overfitting is impossible'],1,'أسوأ من خط المتوسط.'],
['Distance between (1,1) and (4,5)?',['7','5','25','3'],1,'√(9+16) = 5.'],
['K = 3 neighbors: On Track, Needs Support, On Track. Prediction?',['Needs Support','On Track','Tie','No prediction'],1,'الأغلبية.'],
['Why scale features before K-NN?',['To add classes','Large-scale features dominate distance','To remove the target','It is not needed'],1,'الدخل يغطي على العمر.'],
['45 of 50 predictions correct. Accuracy?',['85%','90%','95%','45%'],1,'45 ÷ 50.'],
['Excellent training score, poor test score suggests:',['Underfitting','Overfitting','Good fit','Leakage is impossible'],1,'حافظ مب فاهم.'],
['A student scales the whole dataset, then splits. Problem?',['Overfitting','Data leakage','Underfitting','Wrong metric'],1,'الـ test أثر على الـ scaler.'],
['Actual positive, predicted negative is a:',['TP','FP','FN','TN'],2,'فاتنا الموجب.']],
recall:[
['الفرق بين البرمجة العادية والـ ML؟','العادية: قواعد + بيانات = جواب. الـ ML: بيانات + أجوبة معروفة = نموذج متعلم.'],
['الفرق بين algorithm و model؟','الـ algorithm الطريقة، والـ model القاعدة بعد التدريب.'],
['الأنواع الثلاثة للـ ML مع مثال.','Supervised: توقع الراتب. Unsupervised: تجميع الزباين. Reinforcement: agent في لعبة.'],
['كيف تفرقون regression من classification؟','رقم ← regression، فئة ← classification.'],
['وش b0 و b1؟','b0 الـ intercept، و b1 الـ slope (الزيادة لكل وحدة x).'],
['وش يسوي fit و predict؟','fit يتعلم من التدريب، predict يطبق على بيانات جديدة.'],
['ليش test_size و random_state؟','نسبة الاختبار، وتثبيت التقسيم عشان يتكرر نفسه.'],
['عرفوا MAE و MSE و RMSE و R².','متوسط الخطأ المطلق، متوسط مربع الخطأ، جذره، ونسبة التغير المفسر.'],
['خطوات K-NN؟','اختاروا K، احسبوا المسافة، خذوا الأقرب، عدوا الفئات، الأغلبية.'],
['ليش accuracy لحالها ما تكفي؟','لو الفئات مب متوازنة تخفي إن النموذج يفوت الفئة الصغيرة.'],
['TP و TN و FP و FN؟','صح موجب، صح سالب، إنذار كاذب، موجب فاتنا.'],
['اذكروا 3 أمثلة على leakage.','scale قبل split، اختيار K بالـ test، عمود يكشف الهدف.']],
sum:`<ul>
<li>Machine learning learns patterns from data (data + known answers → model). Features X go in; target y is predicted. Algorithm = method; model = learned rule.</li>
<li>Lifecycle: define, collect, clean, explore, choose X and y, split, train, predict, evaluate, improve responsibly.</li>
<li>Supervised (known targets: regression, classification), unsupervised (no labels, e.g. clustering), reinforcement (rewards/penalties).</li>
<li>Regression predicts numbers; classification predicts categories.</li>
<li>Linear regression: y = b0 + b1x (simple) or y = b0 + b1x1 + b2x2 + … (multiple). Needs numerical, complete data; investigate outliers.</li>
<li>train_test_split(test_size, random_state); fit() trains, predict() predicts unseen data.</li>
<li>Regression metrics: MAE, MSE, RMSE (lower is better), R² (higher is better, can be negative).</li>
<li>K-NN votes among the K nearest points using Euclidean distance; scale features; choose K with validation.</li>
<li>Accuracy = correct/total; the confusion matrix shows TP, TN, FP, FN. Accuracy alone can hide a missed minority class.</li>
<li>Overfitting: great training, poor test; underfitting: poor on both. Avoid data leakage: split, fit preprocessing on training data, keep the test set for the end.</li></ul>`});
