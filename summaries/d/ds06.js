reg('ds',{id:'c6',t:'Chapter 6: Data Preprocessing',en:'Chapter 6: Data Preprocessing',
src:'المصدر: كتاب المادة، Chapter 6 (الأقسام 6.1 إلى 6.30). ترتيب الكتاب هنا متلخبط شوي: بعد 6.6 يجي 6.10 (أنواع البيانات) وبعدين 6.7، فرتبناه نفس ترتيب الكتاب.',
body:`
<div class="box key"><b>خريطة الفصل</b>ليش التنظيف مهم (GIGO) ← المراحل الست ← افحصوا أول (<b>6.6</b>) ← أنواع غلط (<b>6.10</b>) ← missing (<b>6.7</b>) ← duplicates (<b>6.8</b>) ← نص متلخبط (<b>6.9</b>) ← outliers (<b>6.11</b>) ← normalization و standardization (<b>6.13 و 6.14</b>) ← encoding (<b>6.15</b>) ← integration و reduction (<b>6.16 و 6.17</b>) ← groupby و sort (<b>6.18 و 6.19</b>) ← feature engineering (<b>6.20</b>) ← loc/iloc و query (<b>6.21 و 6.22</b>) ← train/test و data leakage (<b>6.23</b>).<br>في الاختبار يجيكم: <b>حسبة</b> (IQR، min-max، z-score)، و<b>اختيار طريقة</b> مع السبب، و<b>كود Pandas قصير</b>.</div>

<h2>6.2 إلى 6.4 ليش نجهز البيانات؟ <span class="sl">6.2</span></h2>
<p><b>Data preprocessing</b> = تجهيز البيانات الخام عشان تصير صالحة للتحليل أو الـ machine learning.</p>
<p><b>GIGO = Garbage In, Garbage Out</b>: لو دخلتوا بيانات خربانة، النتيجة بتطلع خربانة مهما كان النموذج قوي.</p>
<p>أسباب البيانات المتلخبطة: أخطاء إدخال، حقول فاضية، أنظمة مختلفة بصيغ مختلفة، تكرار، أجهزة قياس فيها خلل.</p>

<h2>6.5 المراحل الست <span class="sl">6.5</span></h2>
<table class="stack"><tr><th>المرحلة</th><th>وش تسوي</th></tr>
<tr><td>Data cleaning</td><td>تعالج missing و duplicates و أخطاء و outliers</td></tr>
<tr><td>Data transformation</td><td>تغير الشكل أو المقياس: normalization، encoding</td></tr>
<tr><td>Data integration</td><td>تدمج مصادر مختلفة</td></tr>
<tr><td>Data reduction</td><td>تقلل الحجم وتحافظ على المعلومة المهمة</td></tr>
<tr><td>Data splitting</td><td>تقسم train و test للنماذج</td></tr>
<tr><td>Feature engineering</td><td>تصنع أعمدة جديدة مفيدة</td></tr></table>

<h2>6.6 افحصوا قبل لا تغيرون <span class="sl">6.6</span></h2>
<pre><code>df.head()             # أول 5 صفوف
df.shape              # (عدد الصفوف, عدد الأعمدة)
df.info()             # الأنواع وعدد القيم غير الفاضية
df.isna().sum()       # كم قيمة ناقصة في كل عمود
df['City'].unique()   # القيم المختلفة
df['City'].value_counts()</code></pre>
<div class="box key"><b>القاعدة</b>افحصوا أول، غيروا بعدين، وافحصوا مرة ثانية بعد التغيير.</div>

<h2>6.10 أنواع بيانات غلط <span class="sl">6.10</span></h2>
<p>مثلًا السعر محفوظ كنص "12 OMR"، فما تقدرون تحسبون عليه. الحل: شيلوا الكلمة وحولوه لرقم.</p>
<pre><code>df['Price'] = df['Price'].str.replace(' OMR', '')
df['Price'] = pd.to_numeric(df['Price'], errors='coerce')</code></pre>
<p><code>errors='coerce'</code> = أي قيمة ما تتحول (مثل "unknown") تصير <b>NaN</b> بدل لا يطلع error.</p>

<h2>6.7 القيم الناقصة Missing values <span class="sl">6.7</span></h2>
<table class="stack"><tr><th>الطريقة</th><th>الكود</th><th>متى</th></tr>
<tr><td>حذف الصفوف</td><td><code>df.dropna()</code></td><td>لما الناقص قليل جدًا</td></tr>
<tr><td>تعبئة بالمتوسط</td><td><code>fillna(df['Age'].mean())</code></td><td>رقم، توزيع متوازن بدون قيم شاذة</td></tr>
<tr><td>تعبئة بالوسيط</td><td><code>fillna(df['Age'].median())</code></td><td>رقم فيه skew أو outliers</td></tr>
<tr><td>قيمة ثابتة</td><td><code>fillna('Unknown')</code></td><td>نص</td></tr>
<tr><td>المنوال</td><td><code>fillna(df['City'].mode()[0])</code></td><td>فئات categorical</td></tr>
<tr><td>ffill / bfill</td><td><code>df.ffill()</code></td><td>بيانات زمنية مرتبة</td></tr></table>
<div class="box ex"><b>مثال محلول</b>الأعمار: 20، 22، 24، 25، 300. المتوسط = 391 ÷ 5 = <b>78.2</b> (غير منطقي بسبب 300). الوسيط = <b>24</b>. إذن نستخدم <b>median</b> لأن الـ mean يتأثر بالقيمة الشاذة.</div>
<div class="box warn"><b>انتبهوا</b>لا تعبون كل ناقص بصفر. الصفر له معنى (مثلًا صفر مبيعات)، والناقص معناه "ما نعرف".</div>

<h2>6.8 التكرار Duplicates <span class="sl">6.8</span></h2>
<pre><code>df.duplicated().sum()                     # كم صف مكرر بالكامل
df = df.drop_duplicates()                 # شيل المكرر بالكامل
df = df.drop_duplicates(subset=['Student_ID'], keep='first')</code></pre>
<p>التكرار يتحدد بمعنى السجل: طالبين بنفس الاسم مب بالضرورة تكرار، بس نفس <b>Student_ID</b> مرتين غالبًا تكرار.</p>

<h2>6.9 نص متلخبط Inconsistent text <span class="sl">6.9</span></h2>
<p>"Muscat" و " muscat " و "MUSCAT" نفس المدينة بس الكمبيوتر يشوفها ثلاث.</p>
<pre><code>df['City'] = df['City'].str.strip().str.lower()
df['City'] = df['City'].replace({'msct': 'muscat'})</code></pre>

<h2>6.11 القيم الشاذة Outliers وقاعدة IQR <span class="sl">6.11</span></h2>
<p><b>IQR = Q3 − Q1</b>. الحد الأدنى = <b>Q1 − 1.5×IQR</b>، والحد الأعلى = <b>Q3 + 1.5×IQR</b>. أي قيمة برا الحدين = outlier محتمل.</p>
<div class="box ex"><b>مثال محلول</b>Q1 = 20، Q3 = 40. IQR = 20. الحد الأدنى = 20 − 30 = <b>−10</b>. الحد الأعلى = 40 + 30 = <b>70</b>. فلو عندكم 85، هذي outlier.</div>
<pre><code>Q1 = df['Mark'].quantile(0.25)
Q3 = df['Mark'].quantile(0.75)
IQR = Q3 - Q1
low, high = Q1 - 1.5*IQR, Q3 + 1.5*IQR
outliers = df[(df['Mark'] &lt; low) | (df['Mark'] &gt; high)]
df['Mark'] = df['Mark'].clip(low, high)   # خيار: قصّ القيم للحدود</code></pre>
<div class="box warn"><b>أهم نقطة</b>لا تحذفون الـ outlier تلقائي. ممكن يكون خطأ، وممكن يكون حالة حقيقية مهمة (مثل استهلاك كهرباء عالي في الصيف). تحققوا أول.</div>

<h2>6.12 و 6.13 Normalization (min-max) <span class="sl">6.13</span></h2>
<p><b>x_norm = (x − min) ÷ (max − min)</b>. النتيجة بين 0 و 1. الأصغر يصير 0، والأكبر يصير 1.</p>
<div class="box ex"><b>أمثلة</b>10، 20، 30 ← 0، 0.5، 1.<br>5، 10، 15 ← 0، 0.5، 1.<br>x = 40 و min = 20 و max = 60 ← (40−20)÷40 = <b>0.5</b>.</div>
<pre><code>from sklearn.preprocessing import MinMaxScaler
scaler = MinMaxScaler()
df[['Income_norm']] = scaler.fit_transform(df[['Income']])</code></pre>
<p>الـ normalization يغير المقياس بس ما يغير الترتيب. وتفيد لما الأعمدة بوحدات مختلفة (عمر بالسنين ودخل بالريالات).</p>

<h2>6.14 Standardization (z-score) <span class="sl">6.14</span></h2>
<p><b>z = (x − mean) ÷ standard deviation</b>. النتيجة متمركزة حول 0. موجب = فوق المتوسط، سالب = تحت، 0 = يساوي المتوسط.</p>
<div class="box ex"><b>أمثلة</b>mean = 60، SD = 10: x = 80 ← z = 2. x = 50 ← z = −1.<br>mean = 50، SD = 5، x = 60 ← <b>2</b>.<br>mean = 100، SD = 20، x = 80 ← <b>−1</b>.</div>
<table class="stack"><tr><th>Normalization</th><th>Standardization</th></tr>
<tr><td>غالبًا من 0 لين 1</td><td>متمركز حول 0</td></tr>
<tr><td>يستخدم min و max</td><td>يستخدم mean و SD</td></tr>
<tr><td>يتأثر بقوة بالقيم الشاذة لأنها ممكن تكون هي min أو max</td><td>يتأثر بالتوزيع والقيم الشاذة بعد</td></tr></table>

<h2>6.15 Encoding للفئات <span class="sl">6.15</span></h2>
<p>أغلب الخوارزميات تبي أرقام، فنحول الفئات.</p>
<p><b>Label / Ordinal encoding</b>: Muscat=0، Nizwa=1، Sohar=2. ينفع لو الفئات لها ترتيب حقيقي (Low، Medium، High).</p>
<div class="box warn"><b>المشكلة</b>للمدن ما في ترتيب، بس النموذج ممكن يفهم إن Sohar "أكبر" من Muscat. هنا الأفضل <b>One-hot</b>.</div>
<p><b>One-hot</b>: عمود لكل فئة، فيه 1 للفئة و 0 للباقي. Bus = [1,0,0]، Car = [0,1,0]، Walk = [0,0,1].</p>
<pre><code>encoded = pd.get_dummies(df['City'], prefix='City')
df = pd.concat([df, encoded], axis=1)</code></pre>

<h2>6.16 Data integration <span class="sl">6.16</span></h2>
<pre><code>combined = pd.merge(students, marks, on='Student_ID')</code></pre>
<p><b>Student_ID</b> أفضل من الاسم للربط لأنه فريد ما يتكرر وما يتكتب بأكثر من شكل.</p>
<p>مشاكل الدمج: IDs مختلفة الشكل (101 مقابل 'S101')، مفاتيح مكررة، وحدات مختلفة، صيغ تواريخ مختلفة، أسماء فئات مختلفة، سجلات ما لها مقابل.</p>

<h2>6.17 Data reduction <span class="sl">6.17</span></h2>
<table class="stack"><tr><th>الطريقة</th><th>المعنى</th></tr>
<tr><td>Feature selection</td><td>نخلي الأعمدة المفيدة ونشيل اللي ما لها داعي</td></tr>
<tr><td>Sampling</td><td>نحلل عينة تمثل الكل (500 طالب بدل الكل)</td></tr>
<tr><td>Aggregation</td><td>نلخص: معاملات يومية ← مبيعات شهرية</td></tr>
<tr><td>PCA</td><td>نصنع أعمدة أقل مدمجة (تفاصيلها برا الفصل)</td></tr></table>
<p>العينة السيئة تصنع bias، وشيل عمود مهم يخرب التحليل.</p>

<h2>6.18 و 6.19 Grouping و Sorting <span class="sl">6.18</span></h2>
<pre><code>df.groupby('Department')['Mark'].mean()       # متوسط كل قسم
df.groupby('Department')['Student_ID'].count()
df.groupby('Department').agg(Students=('Student_ID','count'), Avg=('Mark','mean'))
df.sort_values('Salary', ascending=False)      # من الأعلى للأقل
df.sort_values(['City','Age'], ascending=[True, True])</code></pre>
<p><code>groupby()</code> يجمع الصفوف في مجموعات، و<code>mean()</code> يحسب ملخص لكل مجموعة.</p>

<h2>6.20 Feature engineering <span class="sl">6.20</span></h2>
<pre><code>df['Date'] = pd.to_datetime(df['Date'])
df['Month'] = df['Date'].dt.month
df['Day_of_Week'] = df['Date'].dt.day_name()
df['Total'] = df['Price'] * df['Quantity']     # 4.5 × 6 = 27 OMR
df['Passed'] = df['Mark'] &gt;= 50
df['Age_Group'] = pd.cut(df['Age'], bins=[0,19,29,39,100], labels=['Under 20','20-29','30-39','40+'])</code></pre>
<p>من تاريخ واحد تطلعون: Year، Month، Day، Day_of_Week. وكل feature جديدة لازم يكون لها سبب واضح.</p>

<h2>6.21 و 6.22 Indexing و Querying <span class="sl">6.21</span></h2>
<pre><code>df[['Age', 'Salary']]              # عمودين
df.loc[0:3, ['City', 'Age']]       # loc بالأسماء، و 3 داخلة
df.iloc[0:3, 0:2]                  # iloc بالمواقع، أول 3 صفوف وأول عمودين
df[df['Salary'] &gt; 1000]
df.query("City == 'Muscat' and Mark &gt;= 70")</code></pre>
<div class="box key"><b>تذكروا</b>loc = labels، والنهاية داخلة. iloc = positions، والنهاية مب داخلة.</div>

<h2>6.23 Train / Validation / Test و Data leakage <span class="sl">6.23</span></h2>
<table class="stack"><tr><th>الجزء</th><th>الهدف</th></tr>
<tr><td>Training</td><td>النموذج يتعلم منه</td></tr>
<tr><td>Validation</td><td>نقارن خيارات ونضبط النموذج</td></tr>
<tr><td>Test</td><td>تقييم نهائي على بيانات ما شافها</td></tr></table>
<p><b>Data leakage</b> = معلومة من برا بيانات التدريب (مثل الـ test) تأثر على تجهيز النموذج، فتطلع النتيجة أحسن من الحقيقة.</p>
<pre><code>X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)   # يتعلم mean و SD من التدريب بس
X_test_scaled  = scaler.transform(X_test)        # يطبق نفس القيم على الاختبار</code></pre>
<div class="box warn"><b>الترتيب الصحيح</b>قسموا أول، بعدين fit على التدريب، بعدين transform للاختبار. لو سويتوا normalization على كل البيانات قبل التقسيم، الـ test "علّم" الـ scaler وهذا leakage.</div>

<h2>6.24 مثال كامل من الكتاب <span class="sl">6.24</span></h2>
<p>بيانات فيها: City متلخبطة ("Muscat" و " muscat " و "SOHAR" و None)، Age نص فيه "unknown"، Student_ID 103 مكرر، Mark ناقص، و Mark = 150.</p>
<ol><li>افحصوا: info، isna().sum()، unique، duplicated().sum().</li>
<li>نظفوا City: <code>str.strip().str.title()</code> ثم <code>fillna('Unknown')</code>.</li>
<li>حولوا Age: <code>pd.to_numeric(errors='coerce')</code>.</li>
<li>شيلوا المكرر: <code>drop_duplicates()</code>.</li>
<li>عبوا Age و Mark بالـ median.</li>
<li>150: لو القاعدة إن الدرجة من 0 لين 100، نخليها NaN ونعالجها بطريقة موثقة. والأفضل نرجع للمصدر أول.</li></ol>
<div class="box key"><b>الفكرة</b>المهم مب الكود بس، المهم تشرحون <b>ليش</b> كل خطوة مناسبة، وتوثقون القرارات.</div>

<h2>6.25 حالة عمانية: بيانات النقل <span class="sl">6.25</span></h2>
<p>المشاكل: Ibri و ibri و IBRI، و Bus و bus، و Distance ناقصة، و S03 مكرر، و Yanqul 250 km في 30 دقيقة (يعني 500 km/h، مستحيل بالسيارة، فغالبًا خطأ إدخال، بس نتحقق أول). Feature مفيدة: <b>Speed = Distance ÷ (Time÷60)</b>.</p>

<h2>6.26 أخطاء شائعة <span class="sl">6.26</span></h2>
<table class="stack"><tr><th>الخطأ</th><th>الأفضل</th></tr>
<tr><td>حذف كل صف فيه ناقص</td><td>قيسوا كم الناقص واختاروا حسب السياق</td></tr>
<tr><td>تعبئة كل ناقص بصفر</td><td>فرقوا بين "ناقص" و "صفر"</td></tr>
<tr><td>حذف كل outlier</td><td>تحققوا أول</td></tr>
<tr><td>mean لكل رقم ناقص</td><td>شوفوا التوزيع، وفكروا بالـ median</td></tr>
<tr><td>0، 1، 2 لفئات بدون ترتيب</td><td>One-hot</td></tr>
<tr><td>تجهيز الـ test بمعلومات كل البيانات</td><td>fit على التدريب بس</td></tr>
<tr><td>تغيير بدون توثيق</td><td>وثقوا كل خطوة</td></tr></table>
`,
defs:[
['Data preprocessing','Preparing raw data so it is suitable for analysis or machine learning.','6.2'],
['GIGO','Garbage In, Garbage Out: poor-quality input gives poor-quality results.','6.2'],
['Missing value / NaN','A value that is unavailable; Pandas often shows it as NaN.','6.7'],
['Duplicate','An unintended repeated record, judged by the meaning of a record (e.g. same Student_ID).','6.8'],
['Inconsistent data','The same meaning written in different ways, e.g. Muscat, muscat, MUSCAT.','6.9'],
['Outlier','An unusually high or low observation; may be an error or a genuine case.','6.11'],
['IQR rule','Outliers are below Q1 − 1.5×IQR or above Q3 + 1.5×IQR, where IQR = Q3 − Q1.','6.11'],
['Normalization (min-max)','(x − min) ÷ (max − min); rescales values, commonly to 0–1.','6.13'],
['Standardization (z-score)','(x − mean) ÷ SD; centers values around 0.','6.14'],
['Label / ordinal encoding','Giving each category a number; suits categories with a real order.','6.15'],
['One-hot encoding','One 0/1 column per category; safer for unordered (nominal) categories.','6.15'],
['Data integration','Combining related data from different sources using a reliable common key.','6.16'],
['Data reduction','Reducing data size while keeping needed information: selection, sampling, aggregation, PCA.','6.17'],
['Grouping / aggregation','Collecting records with common values, then summarising each group (count, mean, sum…).','6.18'],
['Feature engineering','Creating useful new variables from existing data.','6.20'],
['loc / iloc','loc selects by labels (end included); iloc by integer positions (end excluded).','6.21'],
['Data leakage','Information from outside the training data improperly influencing model preparation or training.','6.23']],
quiz:[
['Ages are 20, 22, 24, 25, 300. Which value is better to fill a missing age?',['Mean','Median','0','Max'],1,'الـ 300 ترفع المتوسط لـ 78.2، والوسيط 24 ما يتأثر.'],
['Q1 = 20 and Q3 = 40. What is the upper fence?',['60','70','80','40'],1,'IQR = 20، و 40 + 1.5×20 = 70.'],
['Normalize x = 40 when min = 20 and max = 60.',['0.4','0.5','0.67','1'],1,'(40−20)÷(60−20) = 0.5.'],
['Mean = 100, SD = 20. What is z for x = 80?',['1','−1','−0.8','0.2'],1,'(80−100)÷20 = −1، يعني تحت المتوسط بانحراف واحد.'],
['What does z = 0 mean?',['The value is missing','The value equals the mean','The value is the minimum','The value is an outlier'],1,'z يقيس البعد عن المتوسط، وصفر يعني نفس المتوسط.'],
['Which encoding is safer for an unordered City column?',['Label encoding','One-hot encoding','Normalization','Sorting'],1,'Label encoding يوهم بترتيب ما له وجود.'],
['What does errors=\'coerce\' do in pd.to_numeric()?',['Deletes the column','Turns values that cannot convert into NaN','Rounds the numbers','Raises an error'],1,'بدل لا يطلع error، القيمة اللي ما تتحول تصير NaN.'],
['Why is Student_ID a better join key than Student_Name?',['It is shorter','It is unique and written one way','It is text','It is sorted'],1,'الأسماء تتكرر وتنكتب بأشكال مختلفة.'],
['Which code selects the first three rows and first two columns by position?',['df.loc[0:3, 0:2]','df.iloc[0:3, 0:2]','df.iloc[0:2, 0:3]','df[0:3]'],1,'iloc بالمواقع والنهاية مب داخلة.'],
['Which order avoids data leakage?',['Scale all data, then split','Split, fit scaler on train, transform test','Fit scaler on test','Scale test only'],1,'الـ test ما لازم يعلم الـ scaler شي.'],
['A genuine mark of 99 among 52–61. What should you do?',['Delete it','Keep it after checking it is valid','Replace with 0','Replace with mean'],1,'القيمة الشاذة الحقيقية مهمة وما نحذفها تلقائي.'],
['Which is a data reduction method?',['One-hot','Aggregation','Standardization','ffill'],1,'Aggregation يلخص سجلات كثيرة مثل يومي إلى شهري.']],
recall:[
['وش معنى GIGO؟','Garbage In, Garbage Out: بيانات خربانة تعطي نتيجة خربانة.'],
['عددوا المراحل الست.','Cleaning، Transformation، Integration، Reduction، Splitting، Feature engineering.'],
['وش أوامر الفحص الأولي؟','head، shape، info، isna().sum()، unique، value_counts.'],
['متى نستخدم median بدل mean للتعبئة؟','لما في skew أو outliers.'],
['ليش ما نعبي الناقص بصفر؟','لأن الصفر له معنى حقيقي، والناقص معناه ما نعرف.'],
['اكتبوا قاعدة IQR.','IQR = Q3 − Q1. الحدود: Q1 − 1.5×IQR و Q3 + 1.5×IQR.'],
['قانون min-max وقانون z.','(x − min)÷(max − min)، و (x − mean)÷SD.'],
['ليش label encoding ممكن يضلل؟','يعطي ترتيب وهمي لفئات ما لها ترتيب.'],
['الفرق بين loc و iloc؟','loc بالأسماء والنهاية داخلة، iloc بالمواقع والنهاية مب داخلة.'],
['وش هو data leakage وكيف نتجنبه؟','معلومات الـ test تأثر على التجهيز. نقسم أول، fit على train، transform على test.'],
['ليش 250 km في 30 دقيقة مشكوك فيها؟','يعني 500 km/h، مستحيل بالسيارة، فغالبًا خطأ. نتحقق أول.']],
sum:`<ul>
<li>Preprocessing turns raw data into reliable data (GIGO). Stages: cleaning, transformation, integration, reduction, splitting, feature engineering.</li>
<li>Inspect first (head, shape, info, isna().sum(), unique, value_counts) and check again after changes.</li>
<li>Fix types with str.replace and pd.to_numeric(errors='coerce').</li>
<li>Missing values: dropna, fillna with mean, median (skew/outliers), mode or 'Unknown', ffill/bfill. Missing is not zero.</li>
<li>Duplicates: duplicated(), drop_duplicates(subset=…, keep='first'). Clean text with str.strip / str.lower / replace.</li>
<li>Outliers: IQR = Q3 − Q1; fences Q1 − 1.5×IQR and Q3 + 1.5×IQR. Investigate before removing.</li>
<li>Normalization (x − min)/(max − min) gives 0–1; standardization z = (x − mean)/SD centers on 0.</li>
<li>Encoding: label/ordinal for ordered categories; one-hot (get_dummies) for unordered ones.</li>
<li>Integration with pd.merge on a reliable key; reduction by feature selection, sampling, aggregation, PCA.</li>
<li>groupby + mean/count/agg, sort_values, feature engineering (dates, Total, pd.cut), loc/iloc, query.</li>
<li>Split into train/validation/test; fit preprocessing on training data only to avoid data leakage.</li></ul>`});
