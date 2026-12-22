reg('sec',{id:'l01',t:'المحاضرة 1: ما هو أمن المعلومات؟',en:'Lecture 1: What is Information Security?',
src:'المصدر: Lecture1_Information_Security_Presentation (21 سلايد). السلايدات 11 و12 صور فقط، قرأتها من الصورة وشرحتها تحت. السلايدات 1 إلى 3 غلاف ومراجع وفهرس.',
body:`
<div class="box key"><b>خريطة المحاضرة</b>
هذي أول محاضرة وهي الأساس لكل المادة. لو فهمتوها زين، نص المادة يصير سهل. فيها 9 أفكار <span class="sl">سلايد 3</span>:
<ol><li>تعريف أمن المعلومات</li><li>أهداف أمن المعلومات: مثلث <span class="en-t">CIA</span></li><li>أنواع الهجمات (4 أنواع)</li><li>المصطلحات الأساسية: <span class="en-t">Asset, Threat, Vulnerability, Risk</span>…</li><li>أنواع الضوابط <span class="en-t">Controls</span></li><li>دورة إدارة المخاطر <span class="en-t">Risk Management</span></li><li>الاستجابة للحوادث <span class="en-t">Incident Response</span> (6 مراحل)</li><li>الدفاع في العمق <span class="en-t">Defense in Depth</span></li><li>القوانين والأنظمة <span class="en-t">Laws and Regulations</span></li></ol></div>

<h2>1. يعني إيش أمن المعلومات؟ <span class="sl">سلايد 4</span></h2>
<p>التعريف الرسمي في السلايد:</p>
<div class="box sx"><b>التعريف (احفظوه بالإنجليزي)</b><span class="en-t">Protecting information and information systems from unauthorized access, use, disclosure, disruption, modification, or destruction.</span></div>
<p>يعني: حماية المعلومات <b>والأنظمة</b> اللي تشيلها من ست حاجات، وكلها تبدأ بكلمة "غير مصرّح" <span class="en-t">unauthorized</span>:</p>
<table class="stack"><thead><tr><th>الكلمة</th><th>معناها</th></tr></thead><tbody>
<tr><td class="en-t">access</td><td>الوصول: أحد يدخل على المعلومة وهو ما له حق</td></tr>
<tr><td class="en-t">use</td><td>الاستخدام: أحد يستعملها لغرض غير مسموح</td></tr>
<tr><td class="en-t">disclosure</td><td>الكشف: المعلومة تنتشر وتوصل لناس ما المفروض يشوفونها</td></tr>
<tr><td class="en-t">disruption</td><td>التعطيل: النظام يوقف أو يتعطل</td></tr>
<tr><td class="en-t">modification</td><td>التعديل: أحد يغيّر البيانات</td></tr>
<tr><td class="en-t">destruction</td><td>الإتلاف: البيانات تنمسح أو تخرب</td></tr></tbody></table>
<p>والسلايد يختصرها بجملة: <b>أمن المعلومات = حماية أصولنا</b> <span class="en-t">protecting our assets</span>. والأصل <span class="en-t">Asset</span> حسب السلايد هو: أي مورد مادي أو رقمي تملكه المؤسسة وله قيمة ولازم ينحمى من التهديدات والسرقة والوصول غير المصرّح.</p>
<p>والسلايد يذكر أربع مصادر للخطر: <span class="en-t">Malicious Actors</span> (أشخاص خبيثين مثل الهكر)، <span class="en-t">Environment</span> (البيئة مثل الحريق والفيضان)، <span class="en-t">Infrastructure</span> (البنية التحتية مثل انقطاع الكهرباء أو عطل السيرفر)، و<span class="en-t">Human Error</span> (خطأ بشري مثل إنك تحذفون ملف بالغلط).</p>
<div class="box ex"><b>مثال من عندي</b>جوالك فيه صورك ورسايلك. لو أحد فتحه بدون إذنك هذا <span class="en-t">unauthorized access</span>. لو نشر صورك هذا <span class="en-t">disclosure</span>. لو حذفها هذا <span class="en-t">destruction</span>. أمن المعلومات هو كل شي تسوونه عشان ما يصير أي واحد من هذي.</div>

<h2>2. مثلث CIA: الأهداف الثلاثة <span class="sl">سلايد 5</span></h2>
<p>أهم ثلاث مفاهيم في أمن المعلومات كلها: <b>Confidentiality</b> (السرية)، <b>Integrity</b> (السلامة أو النزاهة)، <b>Availability</b> (التوفر). مع بعض اسمها <span class="en-t">CIA triad</span>. السلايد يقول إن هذا المثلث "نموذج" نفكر فيه ونناقش من خلاله أي مفهوم أمني، خصوصًا لما يكون عن البيانات. يعني أي هجمة أو حماية في المادة كلها، اسألوا نفسك: هذي تمس أي حرف من الثلاثة؟</p>

<h3>أ) السرية Confidentiality <span class="sl">سلايد 6</span></h3>
<p>عنوان السلايد يشرحها: إبقاء البيانات الحساسة خاصة ومخفية عن الناس اللي ما المفروض يشوفونها. والمبدأ: المعلومات والأنظمة ما يوصل لها أو يقراها أو يعرفها إلا <b>المصرّح لهم</b> فقط. باختصار: خصوصية وسرية.</p>
<p><b>كيف تنكسر السرية؟</b> السلايد يعطي 4 طرق، وهذي ممكن تجي سؤال:</p>
<table class="stack"><thead><tr><th>الطريقة</th><th>مثال السلايد</th></tr></thead><tbody>
<tr><td><span class="en-t">Physical Loss</span> (فقدان مادي)</td><td>لابتوب فيه بيانات حساسة ضاع أو انسرق</td></tr>
<tr><td><span class="en-t">Human Error</span> (خطأ بشري)</td><td>إيميل فيه مرفق انرسل للشخص الغلط بالغلط</td></tr>
<tr><td><span class="en-t">Direct Observation</span> (المراقبة المباشرة)</td><td>أحد يطالع من فوق كتفك وإنتو تكتبون الباسوورد</td></tr>
<tr><td><span class="en-t">Malicious Attack</span> (هجوم خبيث)</td><td>مهاجم يخترق أنظمتك عشان يوصل لمعلومات خاصة</td></tr></tbody></table>

<div class="box sx"><b>سيناريو السلايد 7: اللابتوب المفتوح</b>
موظف قام يجيب قهوة وخلّى شاشته مفتوحة. أي أحد يمر يقدر يشوف ملفات العملاء السرية. بعدين تذكّر التدريب الأمني، وقفل الشاشة بـ <span class="en-t">Windows Key + L</span> وراح.
<br><b>أسئلة السلايد وأجوبتها:</b>
<br>1. إيش الخطر الرئيسي؟ إن أي أحد يشوف بيانات العملاء. الجزء اللي انكسر (أو كان بينكسر) هو <b>Confidentiality</b>.
<br>2. إيش استخدم الموظف عشان يحمي البيانات؟ قفل الشاشة بـ <span class="en-t">Windows + L</span>.
<br>3. ليش خطير تخلون الكمبيوتر مفتوح ولو دقايق؟ لأن دقيقة وحدة تكفي أحد يشوف أو يصوّر أو ينسخ بيانات سرية 🔸 (هذا التعليل من عندي).</div>

<h3>ب) السلامة Integrity <span class="sl">سلايد 8</span></h3>
<p>عنوان السلايد: <span class="en-t">unauthorized update</span>، يعني الموضوع كله عن <b>التعديل</b> غير المصرّح. التعريف: القدرة على منع البيانات إنها تتغير بطريقة غير مصرّحة أو غير مرغوبة، وإنها تبقى سليمة وهي مخزنة أو مستخدمة.</p>
<p>مثال السلايد: مهاجم يغير قيمة في قاعدة بيانات، أو يحذف بيانات بدون تصريح.</p>
<div class="box sx"><b>سيناريو السلايد 8: مغيّر الدرجات</b>
طالب مدرسة اخترق دفتر الدرجات الإلكتروني. ما تفرّج على بيانات أحد، بس غيّر درجة راسبة من F إلى A. لأن البيانات تغيرت بدون تصريح، انكسرت <b>Integrity</b>.
<br><b>الأسئلة:</b>
<br>1. إيش الفعل اللي كسر السلامة؟ تغيير الدرجة من F إلى A.
<br>2. لو بس تفرّج على الدرجات بدون ما يغير؟ ساعتها تنكسر <b>Confidentiality</b> ليس Integrity.
<br>3. صح أو خطأ: السلامة تهتم بس بإبقاء المعلومات سرية؟ <b>خطأ</b>. هذا تعريف السرية. السلامة عن منع التغيير.</div>
<div class="box key"><b>الفرق اللي لازم يثبت في راسك</b>شاف ولا لمس = <b>C</b>. غيّر أو حذف = <b>I</b>. ما قدرت أوصل لها = <b>A</b>.</div>

<h3>ج) التوفر Availability <span class="sl">سلايد 9</span></h3>
<p>التعريف: إن المستخدمين المصرّح لهم يقدرون يوصلون للأنظمة والبيانات والخدمات <b>وقت ما يحتاجونها</b>.</p>
<div class="box sx"><b>سيناريو السلايد 9</b>موظف حذف بالغلط مجلد قاعدة بيانات مشتركة، وراحت كل ملفات العملاء. الشركة اكتشفت إن آخر نسخة احتياطية <span class="en-t">backup</span> عمرها 6 شهور، يعني بيانات شهور راحت للأبد. هنا انكسر <b>Availability</b> لأن البيانات ما عادت متوفرة. 🔸 وانتبهوا: السبب هنا <span class="en-t">Human Error</span>، والدرس إن النسخ الاحتياطي المنتظم يحمي التوفر.</div>
<div class="box ex"><b>مثال من عندي يجمع الثلاثة</b>حسابك في بوابة الجامعة: لو أحد شاف درجاتك = C. لو غيّرها = I. لو البوابة طاحت يوم التسجيل وما قدرتوا تدخلون = A.</div>

<h2>3. المصطلحات الأساسية <span class="sl">سلايد 10</span></h2>
<p>هذا السلايد من أهم سلايدات المادة. ست مصطلحات، احفظوها بالإنجليزي مع الفرق بينها:</p>
<table class="stack"><thead><tr><th>المصطلح</th><th>التعريف من السلايد</th><th>بالعربي البسيط</th></tr></thead><tbody>
<tr><td class="en-t">Asset</td><td>Anything of value to the organization that needs protection (data, hardware, reputation)</td><td>أي شي له قيمة ونحتاج نحميه: بيانات، أجهزة، وحتى السمعة</td></tr>
<tr><td class="en-t">Threat</td><td>Any potential event that could cause a loss or harm to an asset</td><td>أي <b>حدث محتمل</b> ممكن يضر الأصل</td></tr>
<tr><td class="en-t">Threat Agent</td><td>The actual entity or actor that carries out that threat (hacker, malware, natural disaster)</td><td><b>الجهة اللي تنفذ</b> التهديد: هكر، برنامج خبيث، كارثة طبيعية</td></tr>
<tr><td class="en-t">Vulnerability</td><td>A flaw or weakness in a system, process, or control that leaves it open to attack</td><td><b>ثغرة أو نقطة ضعف</b> في النظام أو الإجراء</td></tr>
<tr><td class="en-t">Exploiting</td><td>The act of taking advantage of a vulnerability to breach security or cause harm</td><td><b>استغلال</b> الثغرة فعليًا عشان تخترق</td></tr>
<tr><td class="en-t">Risk</td><td>The likelihood or probability that a threat agent will successfully exploit a vulnerability, resulting in a loss</td><td><b>احتمالية</b> إن المهاجم ينجح يستغل الثغرة وتصير خسارة</td></tr></tbody></table>
<div class="box key"><b>الفرق بين Threat و Threat Agent (سؤال متكرر)</b>Threat هو "الشي اللي ممكن يصير" مثل سرقة البيانات. Threat Agent هو "اللي يسويه" مثل الهكر. التهديد حدث، والعميل فاعل.</div>

<h3>سيناريو البنك الإلكتروني <span class="sl">سلايد 11 (صورة)</span></h3>
<table class="stack"><thead><tr><th>المصطلح</th><th>في البنك</th></tr></thead><tbody>
<tr><td>Asset</td><td>قاعدة بيانات العملاء، فيها آلاف أرقام البطاقات والأرصدة، فقيمتها عالية</td></tr>
<tr><td>Threat Agent</td><td>هكر مجرم محترف يبي فلوس</td></tr>
<tr><td>Threat</td><td>تسريب بيانات <span class="en-t">data breach</span>: البيانات تنسرق وتنباع في الدارك ويب</td></tr>
<tr><td>Vulnerability</td><td>تحديث أمني قديم <span class="en-t">outdated security patch</span> على سيرفر البنك نسي فريق IT يحدّثه</td></tr>
<tr><td>Exploiting</td><td>الهكر لقى السيرفر غير المحدث واستخدم سكربت خبيث عشان يكسر الثغرة ويوصل لقاعدة البيانات</td></tr>
<tr><td>Risk</td><td>الاحتمال العالي إن هكر بيفحص الإنترنت ويلقى هالسيرفر ويسرق البيانات</td></tr></tbody></table>
<h3>سيناريو صور الجوال <span class="sl">سلايد 12 (صورة)</span></h3>
<table class="stack"><thead><tr><th>المصطلح</th><th>في الجوال</th></tr></thead><tbody>
<tr><td>Asset</td><td>صورك الخاصة وسجل المحادثات، لها قيمة عاطفية وخصوصية</td></tr>
<tr><td>Threat Agent</td><td>زميل فضولي أو حرامي جالس جنبك</td></tr>
<tr><td>Threat</td><td>وصول غير مصرّح لحياتك الخاصة، وفقدان خصوصية أو إحراج</td></tr>
<tr><td>Vulnerability</td><td>ما في رمز قفل أو PIN على الشاشة</td></tr>
<tr><td>Exploiting</td><td>رحتوا تجيبون قهوة، واللي جنبك شال الجوال المفتوح وفتح الاستوديو</td></tr>
<tr><td>Risk</td><td>الاحتمال العالي إن أحد يشوف بياناتك لو خليتوا جوالك مفتوح في مكان عام</td></tr></tbody></table>

<h2>4. الهجمات وأنواعها <span class="sl">سلايد 13 و14</span></h2>
<p>السلايد 13 يقول: لما نحلل أي هجمة، نقسمها حسب <b>نوعها</b>، و<b>الخطر</b> اللي تمثله، و<b>الضوابط</b> اللي نستخدمها عشان نخففها.</p>
<p>السلايد 14 جدول مهم جدًا: 4 أنواع هجمات، وكل نوع يكسر حرف من CIA:</p>
<table class="stack"><thead><tr><th>النوع</th><th>التعريف</th><th>يكسر</th><th>أمثلة السلايد</th></tr></thead><tbody>
<tr><td class="en-t">Interception</td><td>طرف غير مصرّح صار يقدر يقرا أو يعرف معلومة (اعتراض)</td><td>Confidentiality</td><td>وصول غير مصرّح لمعلومات مخزنة، التنصت <span class="en-t">sniffing</span>، النسخ غير القانوني</td></tr>
<tr><td class="en-t">Interruption</td><td>المعلومات أو الأنظمة ليس متوفرة للمستخدم الشرعي وقت حاجته (مقاطعة)</td><td>Availability</td><td>هجوم حجب الخدمة <span class="en-t">DoS</span> على موقع، قطع خط الاتصال، تعطيل نظام إدارة الملفات</td></tr>
<tr><td class="en-t">Modification</td><td>مورد تغيّر بطريقة غير مصرّحة (تعديل)</td><td>Integrity</td><td>مهاجم يغير قيمة في قاعدة بيانات من 100 إلى 1000 عشان يحتال</td></tr>
<tr><td class="en-t">Fabrication</td><td>إنشاء كيانات مزيفة (تلفيق)</td><td>Integrity</td><td>مهاجم يضيف سجلات مبيعات مزيفة في قاعدة البيانات عشان يحتال</td></tr></tbody></table>
<div class="box key"><b>فخ الاختبار</b>Modification و Fabrication الاثنين يكسرون <b>Integrity</b>. الفرق: Modification يغيّر شي موجود، و Fabrication يضيف شي جديد مزيف.</div>
<div class="box ex"><b>طريقة حفظ من عندي</b>Interception = "اعترض" يعني شاف (C). Interruption = "قاطع" يعني وقّف الخدمة (A). Modification = عدّل (I). Fabrication = زوّر (I).</div>

<h2>5. كيف نتعامل مع الخطر؟ الضوابط Controls <span class="sl">سلايد 15 و16</span></h2>
<p>عشان نقلل الخطر <span class="en-t">mitigate risk</span> نحط إجراءات اسمها <b>Controls</b>، وتنقسم 3 أنواع:</p>
<table class="stack"><thead><tr><th>النوع</th><th>إيش يحمي</th><th>أمثلة السلايد</th></tr></thead><tbody>
<tr><td><span class="en-t">Physical Controls</span> (مادية)</td><td>البيئة المادية اللي فيها الأنظمة والبيانات</td><td>أقفال، أسوار، حراس أمن</td></tr>
<tr><td><span class="en-t">Logical / Technical Controls</span> (منطقية أو تقنية)</td><td>الأنظمة والشبكات اللي تعالج وتنقل وتخزن البيانات</td><td>جدار حماية Firewall، كلمات مرور، تشفير</td></tr>
<tr><td><span class="en-t">Administrative Controls</span> (إدارية)</td><td>مبنية على قواعد وقوانين وسياسات وإجراءات وإرشادات</td><td>تدريب التوعية الأمنية، سياسات التوظيف، خطط الاستجابة للحوادث</td></tr></tbody></table>
<div class="box sx"><b>سيناريو السلايد 16: حماية المدرسة</b>
<br><b>إدارية:</b> كتيب قوانين المدرسة يقول كل زائر لازم يسجل عند الاستقبال ويلبس بطاقة زائر.
<br><b>تقنية:</b> باسوورد الواي فاي يمنع الناس اللي في الشارع يدخلون على شبكة المدرسة.
<br><b>مادية:</b> البوابة المقفلة تمنع الغرباء يدخلون الملعب مباشرة.</div>
<div class="box key"><b>كيف تفرّقون بسرعة</b>تقدرون تلمسونه؟ مادي. شي داخل الكمبيوتر أو الشبكة؟ تقني. ورقة أو قانون أو تدريب؟ إداري.</div>

<h2>6. دورة إدارة المخاطر Risk Management <span class="sl">سلايد 17</span></h2>
<p>خمس خطوات بالترتيب، وبعد الخامسة نرجع نكرر (لذلك اسمها cycle دورة):</p>
<ol>
<li><b>Identify Assets</b>: اكتبوا قائمة باللي تملكونه وله قيمة (بيانات، برامج، موظفين).</li>
<li><b>Identify Threats</b>: حددوا الأخطار الخارجية اللي ممكن تضرها (هكر، أعطال).</li>
<li><b>Assess Vulnerabilities</b>: دوروا نقاط الضعف الداخلية أو الثغرات في نظامك.</li>
<li><b>Assess Risks</b>: احسبوا الخطر الفعلي. <b>الخطر ما يوجد إلا إذا التقى تهديد مع ثغرة.</b></li>
<li><b>Mitigate Risks</b>: حطوا قواعد أمان أو ضوابط تقنية تمنع الخطر، وبعدين كرروا الدورة.</li></ol>
<div class="box key"><b>جملة ذهبية</b><span class="en-t">A risk only exists if a threat matches a vulnerability.</span> تهديد بدون ثغرة = ما في خطر. ثغرة بدون تهديد = ما في خطر. هذي الجملة بترجع معنا في المحاضرة 6.</div>

<h2>7. الاستجابة للحوادث Incident Response <span class="sl">سلايد 18 و19</span></h2>
<p>لو إدارة المخاطر فشلت وصار حادث، نحتاج خطة نرد فيها. 6 مراحل بالترتيب:</p>
<table class="stack"><thead><tr><th>المرحلة</th><th>معناها من السلايد</th></tr></thead><tbody>
<tr><td>1. Preparation (الاستعداد)</td><td>تجهيز السياسات والإجراءات اللي تنظم الاستجابة، وعمل التدريب</td></tr>
<tr><td>2. Detection and Analysis (الاكتشاف والتحليل)</td><td>هنا يبدأ الأكشن: نكتشف الحادث ونحلله</td></tr>
<tr><td>3. Containment (الاحتواء)</td><td>نتأكد إن الوضع ما يسبب ضرر أكثر من اللي صار</td></tr>
<tr><td>4. Eradication (الاستئصال)</td><td>نحاول نشيل آثار المشكلة من بيئتنا</td></tr>
<tr><td>5. Recovery (التعافي)</td><td>نرجع لوضع أحسن من اللي كنا فيه قبل الحادث</td></tr>
<tr><td>6. Post incident activity (ما بعد الحادث)</td><td>نحدد إيش صار بالضبط، وليش صار، وإيش نسوي عشان ما يتكرر</td></tr></tbody></table>
<div class="box sx"><b>سيناريو السلايد 19: بطاقة الصراف الضايعة</b>
<br>1. <b>Preparation:</b> تحفظون رقم PIN وتحفظون رقم البنك في جهات الاتصال احتياط.
<br>2. <b>Detection & Analysis:</b> في البقالة تكتشفون إن البطاقة ليس في جيبك، وتشوفون في تطبيق البنك عملية 5 دولار ما سويتوها.
<br>3. <b>Containment:</b> تضغطون "Freeze Card" في التطبيق، فتنقفل البطاقة فورًا ومحد يقدر يستخدمها.
<br>4. <b>Eradication:</b> تتصلون بالبنك، تبلّغون إنها مسروقة، ويلغونها نهائيًا.
<br>5. <b>Recovery:</b> البنك يرسل لك بطاقة جديدة برقم جديد، تفعّلونها وفلوسك بأمان.
<br>6. <b>Post-Incident:</b> تفكرون ليش ضاعت، وتكتشفون إن جيب المحفظة مفتوح، فتشترون محفظة بسحاب.</div>
<div class="box key"><b>لا تخلطون بين Containment و Eradication</b>الاحتواء = "وقّف النزيف" (تجميد البطاقة). الاستئصال = "شيل السبب" (إلغاء البطاقة نهائيًا).</div>

<h2>8. الدفاع في العمق Defense in Depth <span class="sl">سلايد 20</span></h2>
<p>الفكرة: نبني <b>طبقات حماية متعددة</b> حول أغلى شي عندنا وهو البيانات. لو الهكر كسر طبقة، الطبقة اللي بعدها توقفه. الطبقات من برا لداخل:</p>
<table class="stack"><thead><tr><th>الطبقة</th><th>إيش فيها</th></tr></thead><tbody>
<tr><td>1. Network Layers (External, Perimeter, Internal)</td><td>دفاعات تواجه العالم: VPN، Firewall، IDS/IPS، تفلتر الترافيك وتمنع الأشرار قبل لا يدخلون</td></tr>
<tr><td>2. Host Layer</td><td>حماية كل جهاز بحاله (لابتوب أو سيرفر): Antivirus، المصادقة Authentication، تشفير الباسوورد بالـ Hashing</td></tr>
<tr><td>3. Application Layer</td><td>حماية على مستوى البرنامج: التحقق من المدخلات Validation، وفلترة المحتوى Content Filtering عشان يمنع كود الاستغلال ينفذ</td></tr>
<tr><td>4. Data Layer</td><td>آخر خط دفاع يحمي المعلومة نفسها: التشفير Encryption، التحكم في الوصول Access Controls، النسخ الاحتياطي Backups</td></tr></tbody></table>
<div class="box ex"><b>تشبيه من عندي</b>مثل قلعة: سور برا (الشبكة)، بعدين باب القلعة (الجهاز)، بعدين باب الغرفة (التطبيق)، وأخيرًا الخزنة (البيانات).</div>

<h2>9. الطبقة الأخيرة: القوانين والأنظمة <span class="sl">سلايد 21</span></h2>
<p>كمختصة أمن معلومات، لازم تفهمون دور القوانين والأنظمة <span class="en-t">laws and regulations</span>. المؤسسات لازم تحمي البيانات السرية عشان <b>تلتزم</b> بهذي القوانين. 🔸 (السلايد قصير هنا، والتفاصيل عن قوانين معينة مثل PCI-DSS و HIPAA تجي في المحاضرة 7.)</p>

<div class="box warn"><b>أهم شي للاختبار من هالمحاضرة</b><ul><li>تعريف أمن المعلومات والكلمات الست.</li><li>CIA مع أمثلة السيناريوهات، وتعرفون أي حرف انكسر.</li><li>جدول الهجمات الأربع وأي حرف تكسر.</li><li>الفرق بين Threat و Threat Agent و Vulnerability و Risk.</li><li>أنواع الضوابط الثلاثة مع أمثلة.</li><li>ترتيب خطوات إدارة المخاطر الخمس، وترتيب مراحل الاستجابة الست.</li><li>طبقات Defense in Depth الأربع.</li></ul>🔸 هذا ترشيحي من وزن المحتوى في السلايدات، ليس من الدكتورة.</div>
`,
defs:[
['Information Security','حماية المعلومات والأنظمة من الوصول أو الاستخدام أو الكشف أو التعطيل أو التعديل أو الإتلاف غير المصرّح','4'],
['Asset','أي شي له قيمة للمؤسسة ويحتاج حماية: بيانات، أجهزة، سمعة','4، 10'],
['CIA Triad','مثلث السرية والسلامة والتوفر، نموذج نفكر من خلاله في أي مفهوم أمني','5'],
['Confidentiality','السرية: ما يوصل للمعلومة أو يقراها إلا المصرّح لهم','6'],
['Integrity','السلامة: منع تغيير البيانات بطريقة غير مصرّحة أو غير مرغوبة','8'],
['Availability','التوفر: المصرّح لهم يقدرون يوصلون للأنظمة والبيانات وقت ما يحتاجونها','9'],
['Threat','أي حدث محتمل ممكن يسبب خسارة أو ضرر لأصل','10'],
['Threat Agent','الجهة اللي تنفذ التهديد فعليًا: هكر، برنامج خبيث، كارثة طبيعية','10'],
['Vulnerability','ثغرة أو نقطة ضعف في نظام أو إجراء أو ضابط تخليه مكشوف للهجوم','10'],
['Exploiting','استغلال الثغرة عشان تخترق الأمن أو تسبب ضرر','10'],
['Risk','احتمالية إن عميل التهديد ينجح يستغل ثغرة وتصير خسارة','10'],
['Interception','هجمة: طرف غير مصرّح يقدر يقرا أو يعرف معلومة. تكسر السرية','14'],
['Interruption','هجمة: المعلومات أو الأنظمة ليس متوفرة للمستخدم الشرعي. تكسر التوفر','14'],
['Modification','هجمة: مورد تغيّر بطريقة غير مصرّحة. تكسر السلامة','14'],
['Fabrication','هجمة: إنشاء كيانات مزيفة مثل سجلات مبيعات وهمية. تكسر السلامة','14'],
['Sniffing','التنصت على الترافيك، مثال على Interception','14'],
['Controls','إجراءات نحطها عشان نقلل الخطر، وهي 3 أنواع: مادية وتقنية وإدارية','15'],
['Physical Controls','ضوابط مادية تحمي المكان: أقفال، أسوار، حراس','15'],
['Logical (Technical) Controls','ضوابط تقنية تحمي الأنظمة والشبكات: Firewall، كلمات مرور، تشفير','15'],
['Administrative Controls','ضوابط إدارية مبنية على قوانين وسياسات: تدريب توعية، سياسات توظيف، خطط استجابة','15'],
['Risk Management Cycle','تحديد الأصول، تحديد التهديدات، تقييم الثغرات، تقييم المخاطر، تخفيف المخاطر، ثم التكرار','17'],
['Incident Response','خطة الرد على الحادث لما تفشل إدارة المخاطر: 6 مراحل','18'],
['Preparation','مرحلة 1: تجهيز السياسات والإجراءات والتدريب','18'],
['Detection and Analysis','مرحلة 2: اكتشاف الحادث وتحليله','18'],
['Containment','مرحلة 3: منع الضرر من إنه يزيد','18'],
['Eradication','مرحلة 4: إزالة آثار المشكلة من البيئة','18'],
['Recovery','مرحلة 5: الرجوع لوضع أحسن من قبل الحادث','18'],
['Post incident activity','مرحلة 6: إيش صار وليش وكيف نمنع تكراره','18'],
['Defense in Depth','طبقات حماية متعددة حول البيانات، لو انكسرت طبقة توقفه اللي بعدها','20'],
['Data Layer','آخر طبقة: تشفير، تحكم في الوصول، نسخ احتياطي','20'],
['Laws and Regulations','القوانين اللي تلزم المؤسسات بحماية البيانات السرية','21']],
quiz:[
['طالب دخل نظام الدرجات وتفرّج على درجات زملائه بدون ما يغير شي. أي جزء من CIA انكسر؟',['Confidentiality','Integrity','Availability','Non-repudiation'],0,'هو شاف بس وما غيّر، فهذا كشف لمعلومة سرية. سلايد 8 يقول نفس الكلام في سؤال السيناريو.'],
['مهاجم غيّر مبلغ في قاعدة البيانات من 100 إلى 1000. نوع الهجمة؟',['Interception','Interruption','Modification','Fabrication'],2,'تغيير شي موجود = Modification، ويكسر Integrity (سلايد 14).'],
['مهاجم أضاف سجلات مبيعات وهمية. نوع الهجمة؟',['Modification','Fabrication','Interception','Interruption'],1,'إنشاء كيانات مزيفة جديدة = Fabrication، ويكسر Integrity (سلايد 14).'],
['هجوم DoS على موقع يكسر أي جزء؟',['Confidentiality','Integrity','Availability','Authentication'],2,'DoS مثال على Interruption، والمقاطعة تكسر التوفر (سلايد 14).'],
['"الهكر المجرم اللي يبي فلوس" في سيناريو البنك هو:',['Threat','Threat Agent','Vulnerability','Risk'],1,'الجهة اللي تنفذ التهديد = Threat Agent (سلايد 10 و11).'],
['"تحديث أمني ناسينه على السيرفر" يعتبر:',['Asset','Threat','Vulnerability','Exploit'],2,'نقطة ضعف في النظام = Vulnerability (سلايد 11).'],
['أي واحد من هذي يعتبر Administrative Control؟',['قفل الباب','جدار الحماية Firewall','تدريب التوعية الأمنية','التشفير'],2,'الإداري مبني على سياسات وتدريب. القفل مادي، والـ Firewall والتشفير تقنية (سلايد 15).'],
['متى يوجد خطر Risk حسب دورة إدارة المخاطر؟',['لما يكون في تهديد بس','لما تكون في ثغرة بس','لما يلتقي تهديد مع ثغرة','دايمًا موجود'],2,'السلايد 17: A risk only exists if a threat matches a vulnerability.'],
['ضغطتوا "Freeze Card" في تطبيق البنك بعد ما ضاعت البطاقة. أي مرحلة؟',['Detection','Containment','Eradication','Recovery'],1,'تجميد البطاقة يمنع الضرر يزيد = Containment. الإلغاء النهائي هو Eradication (سلايد 19).'],
['إيش أول مرحلة في Incident Response؟',['Detection and Analysis','Containment','Preparation','Recovery'],2,'الترتيب: Preparation ثم Detection ثم Containment ثم Eradication ثم Recovery ثم Post incident (سلايد 18).'],
['في Defense in Depth، التشفير والنسخ الاحتياطي من أي طبقة؟',['Network','Host','Application','Data'],3,'طبقة البيانات هي آخر خط دفاع: Encryption و Access Controls و Backups (سلايد 20).'],
['حذف موظف قاعدة بيانات بالغلط وآخر Backup عمره 6 شهور. أي جزء تأثر أكثر؟',['Confidentiality','Integrity','Availability','لا شي'],2,'البيانات ما عادت متوفرة للمستخدمين = Availability (سلايد 9).']],
sum:`<h3>Lecture 1: What is Information Security?</h3><ul>
<li><b>Information security</b> = protecting information and information systems from unauthorized access, use, disclosure, disruption, modification, or destruction (protecting our assets).</li>
<li><b>CIA triad</b>: Confidentiality (only authorized people can see), Integrity (no unauthorized changes), Availability (authorized users can access when needed).</li>
<li>Confidentiality is compromised by physical loss, human error, direct observation, malicious attack.</li>
<li><b>Terms</b>: Asset, Threat (potential harmful event), Threat Agent (who carries it out), Vulnerability (weakness), Exploiting (using the weakness), Risk (likelihood of successful exploitation causing loss).</li>
<li><b>Attack types</b>: Interception → C; Interruption → A; Modification → I; Fabrication → I.</li>
<li><b>Controls</b>: Physical (locks, guards), Logical/Technical (firewalls, passwords, encryption), Administrative (policies, training).</li>
<li><b>Risk management cycle</b>: identify assets → identify threats → assess vulnerabilities → assess risks → mitigate → repeat. A risk exists only when a threat matches a vulnerability.</li>
<li><b>Incident response</b>: Preparation → Detection & Analysis → Containment → Eradication → Recovery → Post-incident activity.</li>
<li><b>Defense in depth</b>: Network → Host → Application → Data layers.</li>
<li>Laws and regulations require organizations to protect confidential data.</li></ul>`});
