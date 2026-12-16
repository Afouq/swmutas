reg('ds',{id:'c9',t:'Chapter 9: Dimensionality Reduction',en:'Chapter 9: Dimensionality Reduction',
src:'المصدر: كتاب المادة، Chapter 9 (الأقسام 9.1 إلى 9.22).',
body:`
<div class="box key"><b>خريطة الفصل</b>وش هو dimension (<b>9.2</b>) ← وش هو dimensionality reduction وليش كثرة الأعمدة مشكلة (<b>9.3 و 9.4</b>) ← طريقتين: selection و extraction (<b>9.5</b>) ← filter و wrapper و embedded (<b>9.6</b>) ← ANOVA F-value و variance threshold (<b>9.7 و 9.8</b>) ← PCA و Factor Analysis و UMAP (<b>9.10 إلى 9.13</b>) ← خطوات العمل و data leakage (<b>9.15</b>).<br>أهم جملة: <b>Selection = choose، Extraction = create</b>.</div>

<h2>9.2 وش هو Dimension؟ <span class="sl">9.2</span></h2>
<p><b>Feature</b> = عمود يوصف الملاحظة. وكل feature داخلة كـ input = <b>dimension</b> واحد. ست درجات مواد (Math، Physics، Chemistry، Programming، Logic، Statistics) = <b>6 dimensions</b>. أما Student_ID و Result فمب inputs (الأول معرّف، والثاني الهدف).</p>
<p>عمودين نرسمهم على x و y، وثلاثة نتخيلها 3D، بس 20 أو 100 ما نقدر نشوفها.</p>

<h2>9.3 و 9.4 ليش نقلل الأعمدة؟ <span class="sl">9.4</span></h2>
<p><b>Dimensionality reduction</b> = نقلل عدد الـ features ونحاول نحافظ على أغلب المعلومة المفيدة. مب نصغّر بأي ثمن. مثل شنطة فيها 10 كتب وانتو تحتاجون 4 اليوم.</p>
<table class="stack"><tr><th>المشكلة</th><th>المعنى</th></tr>
<tr><td>More computation و storage</td><td>حسابات وذاكرة أكثر</td></tr>
<tr><td>Redundancy</td><td>أعمدة تقول تقريبًا نفس الشي (Math و Physics)</td></tr>
<tr><td>Multicollinearity</td><td>الـ inputs مرتبطة ببعض بقوة</td></tr>
<tr><td>Overfitting risk</td><td>النموذج يحفظ ضوضاء وأنماط صدفة</td></tr>
<tr><td>Harder interpretation</td><td>صعب نشرح وش المهم مع 100 عمود</td></tr>
<tr><td>Harder visualization</td><td>ما نقدر نرسم 30D</td></tr></table>
<div class="box warn"><b>بس انتبهوا</b>مب كل عمودين مرتبطين لازم نشيل واحد منهم، ممكن الاثنين مهمين. وما نشيل أعمدة عشوائية.</div>

<h2>9.5 الطريقتين <span class="sl">9.5</span></h2>
<table class="stack"><tr><th>Feature Selection</th><th>Feature Extraction</th></tr>
<tr><td>نخلي بعض الأعمدة الأصلية</td><td>نصنع أعمدة جديدة من الأصلية</td></tr>
<tr><td>الأسماء والمعاني تبقى</td><td>معاني جديدة أو أقل وضوح</td></tr>
<tr><td>أسهل في الشرح</td><td>ممكن أصعب</td></tr>
<tr><td>مثال: نختار Math و Physics و Chemistry</td><td>مثال: PC1 و PC2 من PCA</td></tr>
<tr><td>ANOVA F-value، Variance Threshold، Mutual Information، Random Forest importance</td><td>PCA، Factor Analysis، SVD، ICA، UMAP</td></tr></table>

<h2>9.6 Feature Selection وعائلاتها الثلاث <span class="sl">9.6</span></h2>
<p>الفايدة: تدريب أسرع، overfitting أقل، أداء أحسن لو شلنا الضوضاء، نموذج أسهل للشرح، والأعمدة تحتفظ بمعانيها.</p>
<table class="stack"><tr><th>العائلة</th><th>الفكرة</th><th>السؤال</th><th>أمثلة</th></tr>
<tr><td><b>Filter</b></td><td>نقيّم كل feature بقاعدة إحصائية بدون النموذج النهائي</td><td>هل هذا العمود يبين مفيد؟</td><td>ANOVA F، variance threshold، mutual information</td></tr>
<tr><td><b>Wrapper</b></td><td>نجرب مجموعات ونحكم بأداء النموذج</td><td>أي مجموعة تشتغل أحسن مع النموذج؟</td><td>Forward، backward، exhaustive selection</td></tr>
<tr><td><b>Embedded</b></td><td>الاختيار يصير داخل التدريب نفسه</td><td>النموذج نفسه يقول وش المهم</td><td>Random forest importance</td></tr></table>

<h2>9.7 ANOVA F-value <span class="sl">9.7</span></h2>
<p>درجة إحصائية تقيس قد إيش الـ feature الرقمية <b>تفرق بين الـ classes</b> في مسألة classification. العمود الزين: فرق كبير <b>بين</b> الفئات، وخلط قليل <b>داخل</b> كل فئة. <b>F أكبر = فصل أقوى</b>.</p>
<table class="stack"><tr><th>Feature</th><th>Low</th><th>High</th><th>F</th></tr>
<tr><td>A</td><td>52، 55، 58</td><td>82، 85، 88</td><td>عالي (منفصلين)</td></tr>
<tr><td>B</td><td>68، 72، 75</td><td>69، 71، 74</td><td>منخفض (متداخلين)</td></tr></table>
<pre><code>from sklearn.feature_selection import f_classif
X = df.iloc[:, :-1]   # الـ inputs: كل الأعمدة إلا الأخير
y = df.iloc[:, -1]    # الهدف: العمود الأخير
f_values, p_values = f_classif(X, y)
for name, f, p in zip(X.columns, f_values, p_values):
    print(name, f, p)</code></pre>
<p>يحتاج <b>y</b> لأن الفكرة كلها فصل الفئات. ومثال الكتاب: Math 18، Physics 22، Chemistry 17، Art 1.5 ← نبدأ بـ Physics و Math و Chemistry.</p>
<div class="box warn"><b>مهم</b>F عالي = فصل أقوى في هذا الاختبار، مب إثبات إنه زين لكل نموذج ولا إنه يسبب الهدف. ونتحقق بـ validation.</div>

<h2>9.8 Variance Threshold <span class="sl">9.8</span></h2>
<p>عمود قيمته تقريبًا نفسها لكل الصفوف (Country_Code = 1 للكل، variance = 0) ما يفرق بين أحد.</p>
<pre><code>from sklearn.feature_selection import VarianceThreshold
X_reduced = VarianceThreshold(threshold=0).fit_transform(X)   # يشيل الأعمدة اللي variance حقها صفر</code></pre>
<p>التباين القليل <b>تحذير</b>، مب سبب حذف تلقائي.</p>

<h2>9.9 و 9.10 Feature Extraction و PCA <span class="sl">9.10</span></h2>
<p><b>PCA = Principal Component Analysis</b>: يصنع أعمدة جديدة اسمها <b>principal components</b>، كل واحد خليط من الأعمدة الرقمية الأصلية. تخيلوا نقاط على شكل غيمة مايلة: PCA يدور المحاور ويلقى الاتجاه اللي فيه أكبر انتشار، وهذا <b>PC1</b>. يحاول يحط أكثر variation ممكن في أول كم component.</p>
<pre><code>from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
X_scaled = StandardScaler().fit_transform(X)
pca = PCA(n_components=2)
X_pca = pca.fit_transform(X_scaled)
print(pca.explained_variance_ratio_)</code></pre>
<p><b>ليش standardize قبل PCA؟</b> لأن العمود اللي مقياسه كبير (دخل بالآلاف مقابل عمر بالعشرات) بيسيطر على الـ variation.</p>
<div class="box ex"><b>Explained variance</b>PC1 = 0.55 و PC2 = 0.25 ← مع بعض <b>80%</b>.<br>PC1 = 48%، PC2 = 27%، PC3 = 10% ← أول اثنين <b>75%</b>، أول ثلاثة <b>85%</b>.</div>

<h2>9.11 Factor Analysis <span class="sl">9.11</span></h2>
<p>يحول متغيرات كثيرة إلى عدد قليل من <b>factors مخفية</b> تفسر ليش بعض المتغيرات تتحرك مع بعض. لو Math و Physics و Chemistry يطلعون وينزلون مع بعض ← factor ممكن نسميه "Science Ability".</p>
<p><b>Factor loading</b> = قوة علاقة المتغير بالـ factor. كل ما القيمة المطلقة أكبر، العلاقة أقوى.</p>
<pre><code>from factor_analyzer import FactorAnalyzer
fa = FactorAnalyzer(n_factors=2, rotation='varimax')
fa.fit(X)
loadings = fa.loadings_
scores = fa.transform(X)</code></pre>
<div class="box ex"><b>مثال</b>Math = .82، Physics = .86، Chemistry = .79، Programming = .15 ← الـ factor غالبًا "قدرة علمية"، لأن الثلاث العلمية loadings عالية والبرمجة ضعيفة.</div>
<p>التسمية <b>تفسير بشري</b>، فشوفوا الـ loadings لكذا متغير قبل لا تسمون، وبيانات ثانية ممكن تعطي factors غير.</p>

<h2>9.12 UMAP <span class="sl">9.12</span></h2>
<p><b>UMAP = Uniform Manifold Approximation and Projection</b>: يرسم البيانات عالية الأبعاد على خريطة 2D أو 3D بحيث الملاحظات المتشابهة تطلع قريبة من بعض. مفيد لاستكشاف المجموعات والـ clusters.</p>
<pre><code>import umap
umap_result = umap.UMAP(n_components=2, random_state=42).fit_transform(X_scaled)</code></pre>
<div class="box warn"><b>انتبهوا</b>UMAP1 و UMAP2 مجرد إحداثيات خريطة، ما لها معنى حقيقي مثل "قدرة". والمسافات والـ clusters نفسرها بحذر، فلو طلع clusterين ما نقدر نجزم إن في نوعين طلاب حقيقيين.</div>

<h2>9.13 و 9.14 المقارنة <span class="sl">9.13</span></h2>
<table class="stack"><tr><th>التقنية</th><th>الهدف</th><th>المخرج</th><th>سهل التفسير؟</th></tr>
<tr><td>PCA</td><td>نحافظ على أكبر variation بأعمدة أقل</td><td>PC1، PC2</td><td>مب دايم</td></tr>
<tr><td>Factor Analysis</td><td>factors مخفية ورا متغيرات مرتبطة</td><td>Factor 1، 2</td><td>غالبًا أسهل لو الـ loadings واضحة</td></tr>
<tr><td>UMAP</td><td>خريطة 2D/3D للاستكشاف</td><td>UMAP1، UMAP2</td><td>عادةً لا</td></tr></table>
<div class="box key"><b>اختاروا حسب الهدف</b>نموذج لازم يتشرح بأسماء الأعمدة الأصلية ← <b>selection</b>. 50 قراءة حساس وتبون خريطة 2D ← <b>extraction</b> (PCA أو UMAP). factors مفهومة ← Factor Analysis.</div>

<h2>9.15 خطوات العمل و Leakage <span class="sl">9.15</span></h2>
<ol><li>افهموا المشكلة والهدف.</li><li>افحصوا الأعمدة: الأنواع، الناقص، التوزيع، الـ correlation.</li><li>جهزوها (الـ scaling مهم للـ PCA و UMAP).</li><li>قرروا selection ولا extraction.</li><li>طبقوا الطريقة.</li><li>شوفوا كم معلومة أو أداء بقي.</li><li>تحققوا (validation).</li><li>وثقوا وش انشال أو تحول وليش.</li></ol>
<p>نفس فصل 6: الـ scaling والـ PCA والاختيار نسويهم <b>fit على التدريب</b> بس، ونطبقهم على الـ test.</p>
<p>حالة عمان (25 feature عن الطلاب): نموذج يشرحه المحاضرين ← selection (تبقى Attendance و Quiz_Score). خريطة 2D للمجموعات ← PCA أو UMAP مع scaling قبلها.</p>
<p>80 feature و 150 ملاحظة بس: تقليل الأبعاد يخفف الـ overfitting والحسابات.</p>
`,
defs:[
['Feature','An input column describing an observation.','9.2'],
['Dimension','One feature, or one direction of information.','9.2'],
['Dimensionality reduction','Reducing the number of features while keeping most useful information.','9.3'],
['Redundancy','Repeated or overlapping information between features.','9.4'],
['Multicollinearity','Strong relationships among input features.','9.4'],
['Feature selection','Choosing a subset of useful original features; names and meanings stay.','9.6'],
['Feature extraction','Creating fewer new features by combining or transforming the originals.','9.9'],
['Filter / Wrapper / Embedded','Filter scores features with a statistical rule; wrapper tests subsets with a model; embedded selects during training.','9.6'],
['ANOVA F-value','A score of how well a numerical feature separates target classes; larger means stronger separation.','9.7'],
['Variance threshold','A filter that can remove features with too little variation.','9.8'],
['PCA','Principal Component Analysis: creates principal components capturing major variation.','9.10'],
['Principal component','A new feature formed as a combination of original numerical features.','9.10'],
['Explained variance ratio','The share of data variation captured by each component.','9.10'],
['Factor Analysis','Finds a smaller number of underlying factors behind correlated variables.','9.11'],
['Factor loading','Strength of the relationship between a variable and a factor.','9.11'],
['UMAP','Uniform Manifold Approximation and Projection: low-dimensional coordinates for exploring structure.','9.12']],
quiz:[
['Selection vs extraction in short:',['Selection = create, extraction = choose','Selection = choose, extraction = create','Both delete random columns','Both need a target'],1,'نختار أعمدة أصلية، أو نصنع أعمدة جديدة.'],
['Which feature likely has the higher ANOVA F-value?',['Classes overlap strongly','Classes are clearly separated','All values equal','Missing values'],1,'F يقيس فصل الفئات.'],
['Why does f_classif need y?',['To scale X','It measures separation between target classes','To remove duplicates','To draw plots'],1,'بدون فئات ما في شي نفصله.'],
['PC1 = 48%, PC2 = 27%. Retained by the first two?',['21%','75%','48%','100%'],1,'48 + 27 = 75.'],
['Why standardize before PCA?',['To remove outliers','So large-scale features do not dominate the variation','To add features','It is never needed'],1,'المقياس الكبير يسيطر.'],
['Random forest feature importance belongs to which family?',['Filter','Wrapper','Embedded','Extraction'],2,'الاختيار يصير داخل التدريب.'],
['Forward and backward selection are:',['Filter','Wrapper','Embedded','PCA'],1,'نجرب مجموعات ونقيس الأداء.'],
['A feature equal to 1 for every row has variance:',['1','0','100','Unknown'],1,'ما في أي تغير.'],
['A factor has Math .82, Physics .86, Chemistry .79, Programming .15. Likely name?',['Programming skill','Science ability','Attendance','Random'],1,'الـ loadings العالية علمية.'],
['What do UMAP1 and UMAP2 usually mean?',['Ability and effort','Abstract map coordinates','Mean and SD','Original columns'],1,'إحداثيات بدون معنى مباشر.'],
['A model must be explained to managers using original names. Better choice?',['Feature selection','PCA','UMAP','Factor rotation'],0,'Selection يحافظ على الأسماء.'],
['Which is a feature extraction method?',['ANOVA F-value','Variance threshold','PCA','Mutual information'],2,'PCA يصنع أعمدة جديدة.']],
recall:[
['وش هو dimension؟','feature أو عمود input واحد.'],
['اذكروا 5 مشاكل لكثرة الأعمدة.','حسابات أكثر، redundancy، multicollinearity، overfitting، صعوبة التفسير والرسم.'],
['الفرق بين selection و extraction؟','Selection يختار أعمدة أصلية، Extraction يصنع أعمدة جديدة.'],
['العائلات الثلاث للـ selection مع مثال.','Filter: ANOVA F. Wrapper: forward selection. Embedded: random forest importance.'],
['فكرة الـ ANOVA F-value؟','فرق كبير بين الفئات وخلط قليل داخلها = F عالي.'],
['وش يقيس explained variance ratio؟','نسبة الـ variation اللي يحملها كل component.'],
['وش هو factor loading؟','قوة علاقة المتغير بالـ factor.'],
['متى نستخدم UMAP؟','لخريطة 2D أو 3D نستكشف فيها المجموعات.'],
['ليش ما نعطي UMAP1 معنى؟','لأنها إحداثيات مجردة للخريطة.'],
['كيف نتجنب leakage في تقليل الأبعاد؟','fit على التدريب بس وتطبيق على الـ test.']],
sum:`<ul>
<li>A dimension is an input feature. Dimensionality reduction lowers the number of features while keeping useful information.</li>
<li>Too many features: more computation and storage, redundancy, multicollinearity, overfitting risk, harder interpretation and visualization.</li>
<li>Feature selection keeps original features (choose); feature extraction creates new ones (create).</li>
<li>Selection families: filter (ANOVA F-value, variance threshold, mutual information), wrapper (forward/backward/exhaustive), embedded (random forest importance).</li>
<li>ANOVA F-value (f_classif(X, y)) measures class separation; high F is not causation. Variance threshold removes near-constant features.</li>
<li>PCA creates principal components capturing most variation; standardize first; explained variance ratios add up (0.55 + 0.25 = 80%).</li>
<li>Factor Analysis finds hidden factors; interpret them using loadings. UMAP gives abstract 2D/3D map coordinates for exploration.</li>
<li>Choose by purpose, evaluate the result, document changes, and fit on training data to avoid leakage.</li></ul>`});
