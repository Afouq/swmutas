reg('ds',{id:'c1',t:'Chapter 1: Introduction to Data Science and Business Understanding',en:'Chapter 1: Introduction to Data Science and Business Understanding',
src:'المصدر: كتاب المادة، Chapter 1 (الأقسام 1.1 إلى 1.12). الأرقام اللي جنب كل فكرة هي رقم القسم في الكتاب.',
body:`
<div class="box key"><b>خريطة الفصل</b>
<b>1.1</b> إيش هي الـ Data ← <b>1.2</b> الـ Data Analysis والـ pattern ← <b>1.3</b> إيش هو الـ Data Science وأنواع البيانات ← <b>1.4</b> أنواع التحليل الثلاثة ← <b>1.5</b> ليش نحتاج Data Science ← <b>1.6</b> المكونات الخمسة ← <b>1.7</b> الخطوات السبع للـ Data Science Process ← <b>1.8</b> التطبيقات ← <b>1.9</b> الأدوات ← <b>1.10 إلى 1.12</b> الـ Business Understanding مع حالتين (Retail و Bank).<br>
أهم شي للامتحان: <b>الفرق بين data و information</b>، <b>structured / semi-structured / unstructured</b>، <b>diagnostic / predictive / prescriptive</b>، <b>الخطوات السبع بالترتيب</b>، و<b>الفرق بين problem statement و objective</b>.</div>

<h1>الجزء 1.1 و1.2: الـ Data والتحليل</h1>
<h2>1. إيش هي الـ Data؟ <span class="sl">1.1</span></h2>
<p>الـ <b>Data</b> هي حقائق وقيم وملاحظات وقياسات وسجلات نجمعها عن ناس أو أشياء أو أحداث. ممكن تكون أرقام، كلمات، تواريخ، صور، أصوات، فيديو، مواقع، ضغطات (clicks) أو رسائل.</p>
<p>مثال الكتاب: خمسة طلاب جابوا 70 و85 و66 و91 و78. هذي الأرقام الخمسة <b>data</b>. ولما المعلم يدرسها عشان يفهم مستوى الصف، هو يسوي <b>analysis</b>.</p>
<h3>Raw Data و Information</h3>
<ul>
<li><b>Raw data</b>: البيانات في شكلها الأصلي قبل التنظيف والترتيب والتلخيص. ممكن يكون فيها أخطاء، قيم ناقصة (missing values)، أو سجلات مكررة.</li>
<li><b>Information</b>: بيانات انعالجت أو انفسرت وصار لها معنى ومفيدة.</li>
</ul>
<div class="box ex"><b>مثال يفرق بينهم</b>قائمة فيها 100 درجة طالب = <b>data</b>. لما نحسب إن معدل الصف 76 = هذا <b>information</b>، لأنه يعطينا معنى مفيد عن الصف.</div>
<h3>Dataset</h3>
<p>الـ <b>Dataset</b> مجموعة منظمة من بيانات مرتبطة ببعض، وغالبا شكلها جدول: كل <b>row</b> يمثل شخص أو منتج أو عملية أو حدث، وكل <b>column</b> يمثل <b>feature</b> (صفة).</p>
<table class="stack"><thead><tr><th>Student</th><th>Age</th><th>Attendance (%)</th><th>Final Mark</th></tr></thead><tbody>
<tr><td>Ali</td><td>18</td><td>92</td><td>81</td></tr><tr><td>Maha</td><td>19</td><td>88</td><td>76</td></tr><tr><td>Salim</td><td>18</td><td>95</td><td>87</td></tr><tr><td>Noor</td><td>19</td><td>79</td><td>69</td></tr></tbody></table>
<p>هنا كل row طالب واحد، وكل column نوع واحد من المعلومات.</p>

<h2>2. الـ Data Analysis والـ Pattern <span class="sl">1.2</span></h2>
<p>الـ <b>Data Analysis</b> هو إنكم تفحصون البيانات بتمعن عشان تفهمون إيش تقول: ترتيب، حساب، مقارنة مجموعات، رسومات، أو إيجاد patterns. وما يحتاج دايما رياضيات متقدمة: أعلى درجة، أو عدد الزباين اللي اشتروا منتج، أو مقارنة مبيعات شهرين، كلها تحليل.</p>
<div class="box ex"><b>مثال</b>محل باع 100 قنينة ماي يوم الاثنين و160 يوم الثلاثاء. المقارنة تقول إن مبيعات الثلاثاء أعلى. هذا تحليل بسيط.</div>
<p>الـ <b>Pattern</b>: شي يتكرر، أو يتغير بطريقة نقدر نعرفها، أو يبين علاقة مفيدة. مثل: مبيعات الآيس كريم تزيد لما الجو يحر. ومثل سؤال الكتاب: الحضور يقل في الأيام اللي قبل الإجازات الطويلة، وهذا pattern لأنه يتكرر بشكل نقدر نتعرف عليه.</p>

<h1>الجزء 1.3: إيش هو الـ Data Science؟</h1>
<h2>3. التعريف <span class="sl">1.3</span></h2>
<p>الـ <b>Data Science</b> هو دراسة البيانات عشان نكتشف معلومات مفيدة، <b>hidden patterns</b>، علاقات، ونتايج ممكن تصير في المستقبل. يجمع بين: <b>statistics</b>، <b>computing</b>، <b>programming</b>، معرفة المجال (business / subject knowledge)، و<b>data visualization</b>.</p>
<div class="box key"><b>التعريف البسيط من الكتاب</b>Data Science is the process of using data, methods, and computing tools to understand a problem and support better decisions.</div>
<p>المشروع يبدأ دايما بـ <b>مشكلة أو سؤال حقيقي</b>، بعدين نجمع البيانات ونجهزها ونستكشفها ونبني model لو احتجنا، ونفسر النتايج ونوصلها. ويشتغل مع بيانات صغيرة أو كبيرة جدا، ومع جداول ونصوص وصور وصوت وفيديو.</p>
<h2>4. أنواع البيانات حسب التنظيم <span class="sl">1.3</span></h2>
<table class="stack"><thead><tr><th>النوع</th><th>المعنى</th><th>أمثلة</th></tr></thead><tbody>
<tr><td><b>Structured</b></td><td>منظمة بشكل واضح، rows و columns</td><td>جدول درجات الطلاب، العمليات البنكية، جدول مبيعات المنتجات</td></tr>
<tr><td><b>Semi-structured</b></td><td>فيها شوية تنظيم بس ليس مرتبة مثل الجدول</td><td>بيانات المواقع، الـ logs، ملفات JSON و XML</td></tr>
<tr><td><b>Unstructured</b></td><td>ما تدخل في جدول بسيط بشكل طبيعي</td><td>صور، فيديو، تسجيلات صوت، إيميلات، بوستات سوشال ميديا، مستندات طويلة</td></tr></tbody></table>
<div class="box warn"><b>انتبهوا</b>جدول درجات وقائمة عمليات بنكية = structured. صورة وتسجيل صوت = unstructured. ملف log أو JSON = semi-structured (ليس unstructured).</div>
<h2>5. Data Science مقابل Data Analytics <span class="sl">1.3</span></h2>
<p>الـ <b>Data Analytics</b> يركز على فحص البيانات عشان يجاوب أسئلة ويساعد في القرارات. الـ <b>Data Science</b> أوسع: يشمل جمع البيانات، التنظيف، البرمجة، الخوارزميات المتقدمة، <b>machine learning</b>، التنبؤ، وبناء أنظمة تعتمد على البيانات. يكفيكم تتذكرون إن Data Science يغطي نطاق أكبر.</p>

<h1>الجزء 1.4: أنواع التحليل الثلاثة</h1>
<h2>6. Diagnostic و Predictive و Prescriptive <span class="sl">1.4</span></h2>
<table class="stack"><thead><tr><th>النوع</th><th>السؤال</th><th>مثال</th></tr></thead><tbody>
<tr><td><b>Diagnostic</b></td><td>Why did it happen? ليش صار؟</td><td>ليش المبيعات نزلت الشهر اللي طاف؟ (ندرس الأسعار، الزيارات، المخزون، العروض)</td></tr>
<tr><td><b>Predictive</b></td><td>What may happen? إيش ممكن يصير؟</td><td>بنك يتوقع أي زباين ممكن يتركون الخدمة. هل المبيعات بتزيد الشهر الجاي؟</td></tr>
<tr><td><b>Prescriptive</b></td><td>What should we do? إيش نسوي؟</td><td>النظام يتوقع إن زبون بيترك، فيقترح نعطيه خصم أو خدمة خاصة</td></tr></tbody></table>
<div class="box warn"><b>الـ prediction ليس ضمان</b>هو تقدير مبني على البيانات والـ patterns المتوفرة، فممكن يطلع غلط.</div>
<div class="box ex"><b>أسئلة الكتاب وأجوبتها</b>زيارات الموقع نزلت الأسبوع اللي طاف ونبي نعرف ليش ← <b>Diagnostic</b>. نبي نقدّر الطلب الشهر الجاي ← <b>Predictive</b>. نبي نظام يقترح أفضل خصم لكل زبون ← <b>Prescriptive</b>.</div>

<h1>الجزء 1.5 و1.6: ليش نحتاجه ومكوناته</h1>
<h2>7. ليش نحتاج Data Science؟ <span class="sl">1.5</span></h2>
<p>زمان الشركات كانت تشتغل ببيانات صغيرة ومرتبة. اليوم الكمبيوترات والجوالات والمواقع والـ sensors والكاميرات والتسوق أونلاين والسوشال ميديا تنتج كمية ضخمة وبأشكال كثيرة. التحليل اليدوي صار بطيء وصعب. الهدف ليس بس نخزن بيانات أكثر، الهدف نحول الـ raw data إلى <b>insights</b> وقرارات أحسن.</p>
<p>الـ <b>Insight</b> = فهم مفيد نطلع فيه من البيانات، مثل: منتج معين يبيع أحسن بكثير في الويكند. ومثال الكتاب: شركة توصيل أكل تدرس أوقات التوصيل والتقييمات والمواقع والأكلات المطلوبة وأوقات الزحمة عشان تحسن خدمتها.</p>
<h2>8. المكونات الخمسة <span class="sl">1.6</span></h2>
<ol>
<li><b>Statistics</b>: طرق لتلخيص البيانات ومقارنتها وفهمها: counts، percentages، averages، أعلى وأقل قيمة، trends.</li>
<li><b>Domain Expertise</b>: معرفة المجال اللي جت منه البيانات (بنوك، صحة...). بدونها ممكن نفهم البيانات غلط أو نطلع بتوصية ما تنفع في الواقع.</li>
<li><b>Data Engineering</b>: جمع البيانات وتخزينها وتنظيفها ودمجها وتجهيزها للتحليل.</li>
<li><b>Data Visualization</b>: عرض البيانات بـ charts و graphs. رسمة وحدة زينة تبين الـ pattern أسرع من جدول طويل.</li>
<li><b>Advanced Computing</b>: كمبيوترات وبرامج وخوارزميات، وأحيانا أنظمة قوية، عشان نعالج بيانات كبيرة أو معقدة.</li>
</ol>
<div class="box key"><b>الفكرة المهمة</b>Data Science ليس بس برمجة ومو بس statistics. أقوى الحلول تجمع البيانات والـ computing والـ statistics ومعرفة المشكلة الحقيقية.</div>

<h1>الجزء 1.7: الـ Data Science Process (7 خطوات)</h1>
<h2>9. الخطوات السبع <span class="sl">1.7</span></h2>
<div class="box key"><b>احفظوها بالترتيب</b>Frame the problem ← Collect data ← Prepare data ← Explore data (EDA) ← Build a model ← Interpret results ← Communicate findings</div>
<ol>
<li><b>Frame the Problem</b>: نحدد المشكلة بوضوح. "حسّنوا الشغل" سؤال واسع جدا. الأحسن: "إيش العوامل المرتبطة بقلة المبيعات الشهرية في محلاتنا؟". السؤال الواضح يحدد إيش البيانات والتحليل اللي نحتاجه.</li>
<li><b>Collect the Raw Data</b>: نجمع بيانات <b>relevant</b> (مرتبطة بالمشكلة) من databases، استبيانات، ملفات، مواقع، sensors، عمليات، سجلات. جمع بيانات كثيرة ليس مرتبطة ما يحسن المشروع.</li>
<li><b>Process and Prepare the Data</b>: البيانات الحقيقية "messy": قيم ناقصة، غلط، مكررة، خربانة، أو بصيغ مختلفة. أمثلة الكتاب: درجات ناقصة، أعمار مستحيلة، تواريخ غلط، سجلات مكررة، فرق التوقيت (time-zone).</li>
<li><b>Exploratory Data Analysis (EDA)</b>: نستكشف البيانات قبل الاستنتاجات النهائية: هل البيانات كافية؟ كم قيمة ناقصة؟ إيش القيم الشائعة؟ في قيم غريبة؟ في patterns أو علاقات؟ وهدفها الثاني: نطلع بفكرة أولية عن الحل.</li>
<li><b>Formal Modeling</b>: نستخدم model إحصائي أو حاسوبي يجاوب المشكلة بشكل رسمي. الـ <b>model</b> = تمثيل مبسط لموقف حقيقي (معادلة، طريقة إحصائية، أو خوارزمية machine learning).</li>
<li><b>Interpretation</b>: نشرح معنى النتايج، نقارن الأدلة، نشوف أي نتيجة موثوقة، ونربطها بالمشكلة الأصلية. الرقم بروحه ما يكفي.</li>
<li><b>Communication</b>: نوصل النتايج للناس اللي يحتاجونها (مدراء، معلمين، زباين، جهات حكومية، <b>stakeholders</b>) بتقارير أو presentations أو <b>dashboards</b> أو charts. ونركز على: إيش لقينا، ليش مهم، وإيش الإجراء الممكن.</li>
</ol>
<div class="box warn"><b>العملية ليس خط مستقيم دايما</b>ممكن نرجع لخطوة قبل لو اكتشفنا مشكلة أو احتجنا بيانات زيادة (مثلا في الـ EDA نلقى قيم ناقصة كثيرة فنرجع نجمع بيانات).</div>
<div class="box ex"><b>مثال الكتاب: غياب الطلاب</b>1. نحدد العوامل المرتبطة بقلة الحضور. 2. نجمع الحضور والجدول والمقررات وبيانات الطلاب. 3. نصلح الإدخالات الناقصة أو الغلط. 4. نقارن الحضور حسب المقرر واليوم والمجموعة. 5. نستخدم طريقة تبين أي عوامل مرتبطة بقوة بالحضور. 6. نشرح أي عوامل تبين مهمة. 7. نعرض النتايج والحلول على إدارة الكلية.</div>

<h1>الجزء 1.8 و1.9: التطبيقات والأدوات</h1>
<h2>10. التطبيقات <span class="sl">1.8</span></h2>
<ul>
<li><b>Image Recognition</b>: الكمبيوتر يتعرف على أشياء أو وجوه أو نصوص في الصور (image tagging).</li>
<li><b>Speech Recognition</b>: يحول الكلام لشكل يفهمه الكمبيوتر، مثل المساعد الصوتي.</li>
<li><b>Transport</b>: الزحمة، الطرق، وقت الرحلة، أداء المركبات، والسيارات ذاتية القيادة.</li>
<li><b>Healthcare</b>: تحليل الصور الطبية، أبحاث الأمراض، اكتشاف الأدوية. والخبير البشري يبقى مهم في قرارات المريض.</li>
<li><b>Recommendation Systems</b>: يقترح منتجات أو أفلام أو موسيقى حسب سلوك المستخدم.</li>
<li><b>Risk Detection</b>: البنوك تدرس المخاطر والنشاط الغريب والخسائر.</li>
<li><b>Crime Analysis</b>: أماكن وأوقات الجرائم، مع الحذر لأن البيانات ممكن فيها <b>bias</b> أو ناقصة.</li>
<li><b>Sentiment Analysis</b>: يحلل نصوص (تقييمات، بوستات) ويحدد الرأي positive أو negative أو neutral.</li>
<li><b>Churn Prediction</b>: الـ <b>churn</b> = الزبون يوقف استخدام منتج أو خدمة. الشركة تتوقع مين بيترك.</li>
<li><b>Education</b>: الحضور، نشاط التعلم، الأداء في التقييمات، والتفاعل.</li>
</ul>
<h2>11. الأدوات <span class="sl">1.9</span></h2>
<table class="stack"><thead><tr><th>الفئة</th><th>أمثلة</th><th>الغرض</th></tr></thead><tbody>
<tr><td>Data Analysis</td><td>Python, R, Excel, SAS, MATLAB, RapidMiner</td><td>تحليل وحساب وتنظيف ومعالجة</td></tr>
<tr><td>Data Storage / Warehousing</td><td>SQL, ETL tools, Hadoop, data warehouses</td><td>تخزين ودمج وإدارة بيانات كبيرة</td></tr>
<tr><td>Visualization</td><td>Python, R, Jupyter, Tableau, Cognos</td><td>رسومات و dashboards وتقارير مرئية</td></tr>
<tr><td>Machine Learning</td><td>Python libraries, Spark, Azure ML</td><td>بناء models تتعلم patterns من البيانات</td></tr></tbody></table>
<p><b>ليش Python مشهورة؟</b> سهلة القراءة نسبيا، فيها <b>libraries</b> كثيرة، وتنفع للتنظيف والتحليل والرسم والـ machine learning والأتمتة (automation).</p>

<h1>الجزء 1.10 إلى 1.12: الـ Business Understanding</h1>
<h2>12. إيش هو؟ <span class="sl">1.10</span></h2>
<p>الـ <b>Business Understanding</b> = نتعلم عن المشكلة الحقيقية والمؤسسة والمستخدمين والعمليات قبل ما نقرر كيف نحلل. وكلمة <b>business</b> هنا ما تعني بس شركة خاصة: ممكن مدرسة، مستشفى، بنك، جهة حكومية، أو جامعة.</p>
<div class="box warn"><b>القاعدة الذهبية</b>لا تبدون بسؤال "أي algorithm نستخدم؟". ابدوا بـ "إيش المشكلة اللي نبي نحلها؟". تحليل صحيح تقنيا ممكن يكون بلا فايدة لو جاوب السؤال الغلط.</div>
<h3>الأنشطة الأربعة</h3>
<ol><li>نفهم الـ <b>problem domain</b> ومتطلبات الشغل.</li><li>ندرس الـ <b>business processes</b>.</li><li>نكتب <b>problem statement</b> واضح.</li><li>نحدد الـ <b>objectives</b> للتحليل.</li></ol>
<h2>13. حالة Retail: زيادة المبيعات <span class="sl">1.11</span></h2>
<p>شركة بيع تبي تزيد مبيعاتها، والمبيعات تتأثر بالسعر والخصومات وموقع المحل والطلب والمواسم والعروض.</p>
<ol>
<li><b>Problem domain</b>: المحلل يعرف إيش تبيع الشركة، مين زباينها، كيف تشتغل المحلات، وإيش يأثر في المبيعات. يكلم المدراء والموظفين ويقرأ التقارير عشان ما يفترض افتراضات غلط.</li>
<li><b>Business processes</b>: كيف المنتجات تنجاب وتتسعر وتنعرض وتنباع، ويراجع سجلات المبيعات القديمة.</li>
<li><b>Problem statement</b>: "A retail company wants to improve its sales by identifying the key factors that affect sales." الـ problem statement لازم يكون واضح ومركز ومرتبط بحاجة حقيقية، و<b>ما فيه الحل</b>.</li>
<li><b>Objectives</b>: نعرف أكثر المنتجات ربح، أي فئات زباين أكثر شراء، أي استراتيجيات تسويق أنجح، وكيف السعر والخصم والموسم والموقع مرتبطين بالمبيعات.</li>
</ol>
<div class="box key"><b>Problem statement مقابل Objective</b>الـ problem statement يوصف المشكلة الرئيسية. الـ objectives تقسمها لنتايج أصغر ومحددة لازم التحليل يحققها.</div>
<h2>14. حالة البنك: رضا الزباين <span class="sl">1.12</span></h2>
<p>بنك يبي يحسن رضا الزباين، لأن الراضي يبقى ويستخدم الخدمات. الولاء (loyalty) يتأثر بجودة الخدمة، سرعة الرد، أسعار الفائدة، تجربة الـ digital banking، تعامل الموظفين، والثقة.</p>
<ul>
<li><b>Domain</b>: قطاع البنوك، منتجات البنك وخدماته، والزباين.</li>
<li><b>Processes</b>: كيف يجيب زباين جدد، يعالج العمليات، يدير الحسابات، ويقدم خدمة العملاء.</li>
<li><b>Problem statement</b>: A bank wants to improve customer satisfaction by identifying the factors that influence customer loyalty.</li>
<li><b>Objectives</b>: نعرف عوامل الولاء المهمة، أي فئات زباين أكثر ولاء، وأي استراتيجيات خدمة عملاء فعالة.</li>
</ul>
`,
defs:[
['Data','Facts, values, observations, measurements or records collected about people, objects, events or activities.','§1.1'],
['Raw data','Data in its original form, before it is cleaned, organized, summarized or interpreted.','§1.1'],
['Information','Data that has been processed or interpreted so that it becomes meaningful and useful.','§1.1'],
['Dataset','An organized collection of related data, often a table: rows are records, columns are features.','§1.1'],
['Data analysis','Examining data carefully to understand what it tells us.','§1.2'],
['Pattern','Something that repeats, changes in a recognizable way, or shows a useful relationship.','§1.2'],
['Data Science','Using data, methods and computing tools to understand a problem and support better decisions.','§1.3'],
['Structured data','Data clearly organized in rows and columns, e.g. a marks table.','§1.3'],
['Semi-structured data','Partly organized data, e.g. web logs, JSON or XML files.','§1.3'],
['Unstructured data','Data with no fixed table structure, e.g. images, video, email text.','§1.3'],
['Diagnostic analysis','Studies past data to explain why something happened.','§1.4'],
['Predictive analysis','Uses past patterns to estimate what may happen next. A prediction is not a guarantee.','§1.4'],
['Prescriptive analysis','Recommends an action or decision: what should we do?','§1.4'],
['Insight','A useful understanding obtained from data.','§1.5'],
['Domain expertise','Knowledge of the field the data comes from.','§1.6'],
['Data engineering','Collecting, storing, cleaning, combining and preparing data for analysis.','§1.6'],
['EDA','Exploratory Data Analysis: exploring data to understand it before final conclusions.','§1.7'],
['Model','A simplified representation of a real situation.','§1.7'],
['Stakeholders','The people who need the findings, e.g. managers, customers, officers.','§1.7'],
['Churn','When a customer stops using a company\'s product or service.','§1.8'],
['Sentiment analysis','Studying text to decide whether an opinion is positive, negative or neutral.','§1.8'],
['Business Understanding','Learning about the real problem, organization, users and processes before deciding how to analyze the data.','§1.10'],
['Problem statement','A clear, focused statement of the main problem, without the solution.','§1.11'],
['Objectives','Smaller, specific outcomes the analysis should achieve.','§1.11']],
quiz:[
['A list of 100 student marks is ____, while "the class average is 76" is ____.',['information / data','data / information','a dataset / a pattern','raw data / a model'],1,'قسم 1.1: الدرجات نفسها data، والمعدل معنى مفيد = information.'],
['Which of these is semi-structured data?',['A bank transactions table','A photograph','A website log file','A voice recording'],2,'قسم 1.3: الـ logs و JSON و XML منظمة جزئيا.'],
['A company wants to know WHY website visits dropped last week. Which analysis fits?',['Predictive','Prescriptive','Descriptive only','Diagnostic'],3,'قسم 1.4: Why did it happen = Diagnostic.'],
['A system recommends the best discount for each customer. This is:',['Prescriptive analysis','Diagnostic analysis','Data engineering','EDA'],0,'قسم 1.4: What should we do = Prescriptive.'],
['Which is NOT one of the five components of Data Science in this chapter?',['Statistics','Domain expertise','Cyber security','Data visualization'],2,'قسم 1.6: المكونات: Statistics, Domain expertise, Data engineering, Data visualization, Advanced computing.'],
['What is the correct order of the first four steps of the Data Science process?',['Collect → Frame → EDA → Prepare','Frame → Collect → Prepare → EDA','Frame → Prepare → Collect → Model','Collect → Prepare → Frame → Communicate'],1,'قسم 1.7.'],
['Exploring data to check missing values, common values and unusual values before final conclusions is called:',['Formal modeling','Communication','EDA','Business understanding'],2,'قسم 1.7، الخطوة 4.'],
['"A customer stops using a company\'s service" is called:',['Churn','Sentiment','Insight','Risk'],0,'قسم 1.8.'],
['Which tool category is SQL mainly used for?',['Visualization','Data storage / warehousing','Speech recognition','Machine learning only'],1,'قسم 1.9.'],
['A good problem statement should:',['Contain the complete solution','Name the algorithm to use','Be clear, focused and connected to a real need','Be as broad as possible'],2,'قسم 1.11: ما يحتوي الحل.'],
['In Business Understanding, the word "business" means:',['Only private companies','The real-world setting of the problem (school, hospital, bank, government...)','Only banks','Only online shops'],1,'قسم 1.10.']],
recall:[
['إيش الفرق بين data و information؟ أعطوا مثال.','الـ data هي المادة الخام (مثلا 100 درجة)، والـ information هي المعنى المفيد بعد المعالجة (مثلا المعدل 76).'],
['اذكروا أنواع البيانات الثلاثة حسب التنظيم مع مثال لكل نوع.','Structured: جدول درجات. Semi-structured: log أو JSON. Unstructured: صورة أو فيديو أو إيميل.'],
['إيش السؤال اللي يجاوبه كل نوع من أنواع التحليل الثلاثة؟','Diagnostic: ليش صار؟ Predictive: إيش ممكن يصير؟ Prescriptive: إيش نسوي؟'],
['عددوا المكونات الخمسة للـ Data Science.','Statistics، Domain expertise، Data engineering، Data visualization، Advanced computing.'],
['عددوا الخطوات السبع للـ Data Science process بالترتيب.','Frame the problem، Collect data، Prepare data، EDA، Formal modeling، Interpretation، Communication.'],
['إيش هدفين الـ EDA؟','نفهم البيانات (كفايتها، القيم الناقصة، الشائعة، الغريبة، العلاقات)، ونطلع بفكرة أولية عن الحل.'],
['ليش ما نبدأ المشروع باختيار الـ algorithm؟','لأن تحليل صحيح تقنيا يكون بلا فايدة لو جاوب السؤال الغلط. نبدأ بـ إيش المشكلة.'],
['إيش الأنشطة الأربعة في الـ Business Understanding؟','نفهم الـ domain والمتطلبات، ندرس الـ business processes، نكتب problem statement، نحدد الـ objectives.'],
['إيش الفرق بين problem statement و objective؟','الـ problem statement يوصف المشكلة الرئيسية بدون حل، والـ objectives تقسمها لنتايج أصغر ومحددة.']],
sum:`<h3>Chapter 1: Introduction to Data Science and Business Understanding</h3><ul>
<li>Data are facts, values, observations or records. Raw data is unprocessed; information is processed, meaningful data. A dataset is an organized collection of related data (rows = records, columns = features).</li>
<li>Data analysis examines data to understand it; a pattern is a repeating or recognizable relationship.</li>
<li>Data Science uses data, methods and computing tools to understand a problem and support better decisions. It combines statistics, computing, programming, domain knowledge and visualization, and is broader than data analytics.</li>
<li>Data can be structured (tables), semi-structured (logs, JSON, XML) or unstructured (images, video, audio, emails).</li>
<li>Diagnostic analysis asks why something happened; predictive asks what may happen (not a guarantee); prescriptive asks what we should do.</li>
<li>Five components: statistics, domain expertise, data engineering, data visualization and advanced computing.</li>
<li>Process: frame the problem, collect raw data, prepare data, EDA, formal modeling, interpretation, communication. The process can loop back.</li>
<li>Applications include image and speech recognition, transport, healthcare, recommendations, risk detection, crime analysis, sentiment analysis, churn prediction and education.</li>
<li>Business Understanding comes first: understand the domain, study the processes, write a clear problem statement (no solution inside) and specify objectives.</li></ul>`});
