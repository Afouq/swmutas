reg('sec',{id:'l06',t:'المحاضرة 6: أمن العمليات OPSEC',en:'Lecture 6: Operations Security',
src:'المصدر: Lecture 06 - Operations Security (19 سلايد). السلايد 5 يذكر "as shown in Figure" والرسمة ما فيها نص زيادة. السلايد 18 تكرار للسلايد 17.',
body:`
<div class="box key"><b>خريطة المحاضرة</b> <span class="sl">سلايد 3</span>
مقدمة، عملية أمن العمليات بخطواتها الخمس (تحديد المعلومات الحرجة، تحليل التهديدات، تحليل الثغرات، تقييم المخاطر، تطبيق الإجراءات المضادة)، قوانين Haas الثلاثة، و OPSEC في حياتنا الشخصية.
<br>🔸 هذي المحاضرة مهمة لك عمليًا: إنتو أخذتوا قسم OPSEC Process في الـ Case Study حق واتساب.</div>

<h2>1. يعني إيش OPSEC؟ <span class="sl">سلايد 4</span></h2>
<p>أمن العمليات <b>Operations Security</b>، واسمه في الجيش والحكومة <b>OPSEC</b>، هو بشكل عام <b>عملية process</b> نستخدمها عشان نحمي معلوماتنا.</p>
<p>تكلمنا قبل عن أجزاء منه مثل استخدام التشفير لحماية البيانات، بس هذي الإجراءات <b>جزء صغير بس</b> من عملية OPSEC الكاملة.</p>
<div class="box ex"><b>تبسيط من عندي</b>OPSEC طريقة تفكير منظمة: إيش أغلى شي عندي؟ مين يبيه؟ وين ضعفي؟ هل الخطر حقيقي؟ إيش أسوي؟</div>

<h2>2. خطوات العملية الخمس <span class="sl">سلايد 5</span></h2>
<ol><li><b>Identification of critical information</b>: نحدد إيش عندنا من معلومات تحتاج حماية.</li>
<li><b>Analysis of threats</b>: نحلل التهديدات.</li>
<li><b>Analysis of vulnerabilities</b>: نحلل الثغرات اللي ممكن تأثر عليها.</li>
<li><b>Assessment of risks</b>: نقيّم المخاطر.</li>
<li><b>Application of countermeasures</b>: نطور طرق تخفيف لهذي التهديدات والثغرات.</li></ol>
<p>السلايد يقول: العملية بسيطة نسبيًا، بس فعالة جدًا ومجربة مع الزمن.</p>
<div class="box key"><b>قارنوها بالمحاضرة 1</b>تشبه دورة إدارة المخاطر: Assets ← Threats ← Vulnerabilities ← Risks ← Mitigate. نفس المنطق، بس هنا نبدأ بـ "المعلومات الحرجة" بدل "كل الأصول".</div>

<h2>3. الخطوة 1: تحديد المعلومات الحرجة <span class="sl">سلايد 6</span></h2>
<p>الخطوة الأولى، و<b>غالبًا الأهم</b>. نحدد <b>أهم</b> أصولنا المعلوماتية.</p>
<p>ممكن نضيع وقت كثير نحدد كل معلومة صغيرة ممكن تكون مهمة، بس <b>هذا ليس الهدف</b> في هالخطوة. الهدف: الأشياء الأكثر أهمية وصلة.</p>
<table class="stack"><thead><tr><th>الجهة</th><th>معلومتها الحرجة (من السلايد)</th></tr></thead><tbody>
<tr><td>شركة مشروبات غازية</td><td>الوصفة السرية</td></tr>
<tr><td>شركة برامج</td><td>الكود المصدري source code</td></tr>
<tr><td>عملية عسكرية</td><td>جدول توقيت الهجوم</td></tr></tbody></table>
<p>هذي الأصول اللي تحتاج حماية أكثر شي، وبتضرنا أكثر شي لو انكشفت.</p>

<h2>4. الخطوة 2: تحليل التهديدات <span class="sl">سلايد 7 و8</span></h2>
<p>التهديد: شي عنده <b>القدرة</b> يضرنا. نبدأ من قائمة المعلومات الحرجة من الخطوة 1، ونسأل: إيش الضرر أو الأثر المالي لو انكشفت؟ ومين ممكن يستغل الكشف؟</p>
<div class="box sx"><b>مثال السلايد 8: شركة البرامج والكود المصدري</b>الشركة حددت الكود المصدري لمنتج رئيسي كمعلومة حرجة. التهديدات الأساسية: الانكشاف لـ<b>المهاجمين</b> و<b>المنافسين</b>.
<br><b>المهاجمين:</b> ممكن يعرفون طريقة توليد مفاتيح الترخيص license keys اللي تمنع القرصنة، ويصنعون أداة تولد مفاتيح شرعية، فتخسر الشركة دخل بسبب قرصنة البرامج.
<br><b>المنافس:</b> ممكن ينسخ ميزات ويحطها في برامجه، أو ينسخ أجزاء كبيرة من البرنامج ويبيعه بنفسه.</div>

<h2>5. الخطوة 3: تحليل الثغرات <span class="sl">سلايد 9 و10</span></h2>
<p>الثغرات: نقاط ضعف ممكن تنستخدم ضدنا. نشوف:</p>
<ul><li>كيف تتم العمليات اللي تتعامل مع هالأصول عادةً.</li><li>وين ممكن نهاجم عشان نخترقها (نهاجم المعلومة الحرجة).</li></ul>
<div class="box sx"><b>مثال السلايد 10</b>اكتشفنا إن الضوابط الأمنية على الكود المصدري <b>ليس صارمة</b>: ممكن أحد يوصل له وينسخه أو يحذفه أو يعدله بدون أي تصريح غير اللي يحتاجه للدخول على نظام التشغيل أو المجلدات المشتركة في الشبكة.
<br>هذا ممكن يخلي مهاجم اخترق النظام ينسخ الكود أو يعبث فيه أو يحذفه كامل، أو يخلي الملفات معرضة لتعديل بالغلط وقت صيانة النظام.</div>

<h2>6. الخطوة 4: تقييم المخاطر <span class="sl">سلايد 11 و12</span></h2>
<p>هنا نقرر إيش المشاكل اللي <b>فعلًا</b> لازم نهتم فيها.</p>
<div class="box key"><b>القاعدة نفسها من المحاضرة 1</b>نحتاج <b>تهديد وثغرة متطابقين</b> عشان يكون في خطر.</div>
<p>مثال السلايد 11: لو الكود المصدري عليه متطلبات أمنية صارمة جدًا تخلي تسريبه شبه مستحيل، فالثغرة غير موجودة، وبالتالي الخطر منخفض 🔸 (التكملة من عندي، السلايد يذكر الشرط فقط).</p>
<div class="box sx"><b>مثال السلايد 12: الثلاثي كامل</b>
<br><b>Threat:</b> احتمال إن الكود المصدري ينكشف بطريقة غير مصرحة.
<br><b>Vulnerability:</b> ضوابط ضعيفة على الوصول وإدارة الإعدادات والنسخ للكود، وغياب سياسة توضح كيف ينضبط بالضبط.
<br><b>Risk:</b> هالشيئين المتطابقين ممكن يؤدون لكشف المعلومة الحرجة للمنافسين أو المهاجمين.
<br>(السلايد كاتب "we had a threat in the poor controls" بس في الآخر يسميها Vulnerability، فاعتبروها ثغرة.)</div>

<h2>7. الخطوة 5: تطبيق الإجراءات المضادة <span class="sl">سلايد 13 و14</span></h2>
<p>بعد ما نكتشف المخاطر، نحط إجراءات نخففها، واسمها في OPSEC <b>Countermeasures</b>.</p>
<div class="box key"><b>أهم فكرة في المحاضرة</b>الخطر يحتاج <b>تهديد + ثغرة</b>. فعشان نسوي الحد الأدنى، يكفي نخفف <b>واحد منهم بس</b>: التهديد أو الثغرة. لو كسرنا الزوج، الخطر يروح.</div>
<div class="box sx"><b>مثال السلايد 14</b>التهديد (إن المنافسين أو المهاجمين يبون الكود) ما نقدر نتحكم فيه. بس الثغرة (الضوابط الضعيفة) نقدر نصلحها. لو حطينا إجراءات أقوى على الوصول للكود، وسياسة فيها قواعد لكيفية التعامل معه، نشيل الثغرة بشكل كبير. ولما ينكسر زوج التهديد والثغرة، ما يبقى خطر جدي.</div>

<div class="box sx"><b>سيناريو السلايد 15: الشغل من الكوفي (الخطوات الخمس في مثال واحد)</b>
<br>1. <b>Critical information:</b> الموظف لازم يحمي بيانات دخوله للشركة وبيانات العملاء الحساسة.
<br>2. <b>Threats:</b> مجرمين إلكترونيين أو هكر على نفس الشبكة ممكن يعترضون البيانات غير المشفرة.
<br>3. <b>Vulnerabilities:</b> الموظف انتبه إنه متصل بواي فاي الكوفي المجاني وغير المحمي.
<br>4. <b>Risk:</b> لو انسرقت بيانات دخوله، الهكر يخترقون شبكة الشركة، وتصير تسريبات كبيرة أو خسارة مالية.
<br>5. <b>Countermeasures:</b> شغّل VPN الشركة اللي يشفر كل ترافيك الإنترنت.</div>

<h2>8. قوانين Haas لأمن العمليات <span class="sl">سلايد 16</span></h2>
<p>نظرة مختصرة على OPSEC: قوانين وضعها <b>Kurt Haas</b> لما كان يشتغل في مكتب عمليات نيفادا التابع لوزارة الطاقة الأمريكية (DOE).</p>
<table class="stack"><thead><tr><th>القانون</th><th>المعنى</th><th>يقابل أي خطوة؟</th></tr></thead><tbody>
<tr><td>First law</td><td><b>Know the Threat</b> (اعرف التهديد)</td><td>الخطوة <b>الثانية</b> (تحليل التهديدات)</td></tr>
<tr><td>Second law</td><td><b>Know What to Protect</b> (اعرف إيش تحمي)</td><td>الخطوة <b>الأولى</b> (المعلومات الحرجة)</td></tr>
<tr><td>Third law</td><td><b>Protect the Information</b> (احمِ المعلومة)</td><td>مثال السلايد: تفعيل MFA وأدوات التشفير عشان الهكر ما يوصلون للبيانات اللي حددتوها</td></tr></tbody></table>
<div class="box warn"><b>فخ الاختبار</b>القانون الأول يقابل الخطوة الثانية، والقانون الثاني يقابل الخطوة الأولى. معكوسين!</div>

<h2>9. OPSEC في حياتنا الشخصية <span class="sl">سلايد 17</span></h2>
<p>مفيد جدًا في حياتنا، حتى لو ما نمشي على كل الخطوات رسميًا. مثال: مسافرين إجازة أسابيع والبيت فاضي. نفكر بالمؤشرات اللي تقول إن البيت فاضي ومعرض:</p>
<ul><li>قلنا للكل في فيسبوك إننا مسافرين.</li><li>ننشر في تويتر وإحنا مسافرين عن اللي نسويه.</li><li>ما في صوت من البيت في أوقات العادة نكون فيها.</li><li>الجرايد تتكوم قدام البيت (أو موقفة).</li><li>البريد يتكوم في الصندوق.</li><li>ما في سيارة قدام البيت.</li><li>ما في ناس داخلين وطالعين.</li></ul>
<div class="box ex"><b>من عندي</b>الحل (countermeasures): لا تنشرون سفرك إلا بعد ما ترجعون، اطلبوا من جار ياخذ البريد، خلوا لمبة على مؤقت. هنا كسرتوا "الثغرة" (المؤشرات) لأنك ما تقدرون توقفون "التهديد" (الحرامي).</div>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الخطوات الخمس بالترتيب، أمثلة المعلومات الحرجة، مثال الكود المصدري في كل خطوة، قاعدة "تهديد + ثغرة = خطر" و"يكفي نخفف واحد"، سيناريو الكوفي، قوانين Haas ومقابلاتها.</div>
`,
defs:[
['OPSEC (Operations Security)','عملية نستخدمها لحماية معلوماتنا، اسمها في الجيش والحكومة OPSEC','4'],
['Critical information','أهم المعلومات اللي بتضرنا أكثر شي لو انكشفت، مثل الوصفة السرية أو الكود المصدري','6'],
['Identification of critical information','الخطوة 1 والأهم: تحديد أهم الأصول المعلوماتية','6'],
['Analysis of threats','الخطوة 2: إيش الضرر لو انكشفت المعلومة ومين يستغلها','7'],
['Analysis of vulnerabilities','الخطوة 3: كيف تتم العمليات ووين ممكن نهاجم','9'],
['Assessment of risks','الخطوة 4: نقرر إيش المشاكل الحقيقية. الخطر يحتاج تهديد وثغرة متطابقين','11'],
['Countermeasures','الخطوة 5: إجراءات تخفف الخطر. يكفي نخفف التهديد أو الثغرة','13'],
['Haas Laws','قوانين Kurt Haas: Know the Threat، Know What to Protect، Protect the Information','16'],
['Know the Threat','قانون Haas الأول، يقابل الخطوة الثانية','16'],
['Know What to Protect','قانون Haas الثاني، يقابل الخطوة الأولى','16'],
['Protect the Information','قانون Haas الثالث، مثل تفعيل MFA والتشفير','16'],
['VPN','الإجراء المضاد في سيناريو الكوفي: يشفر كل الترافيك','15']],
quiz:[
['أول وأهم خطوة في OPSEC:',['Analysis of threats','Identification of critical information','Assessment of risks','Countermeasures'],1,'سلايد 6.'],
['الوصفة السرية لشركة مشروبات مثال على:',['Threat','Vulnerability','Critical information','Countermeasure'],2,'سلايد 6.'],
['ضوابط ضعيفة على الوصول للكود المصدري تعتبر:',['Threat','Vulnerability','Risk','Countermeasure'],1,'سلايد 10 و12.'],
['عشان نسوي الحد الأدنى من الإجراءات المضادة يكفي:',['نخفف التهديد والثغرة كلهم','نخفف التهديد أو الثغرة','نحذف المعلومة','نراقب السجلات'],1,'سلايد 13: we need only to mitigate either the threat or the vulnerability.'],
['في سيناريو الكوفي، الواي فاي المجاني غير المحمي هو:',['Critical information','Threat','Vulnerability','Countermeasure'],2,'سلايد 15.'],
['تشغيل VPN في سيناريو الكوفي هو:',['Risk','Countermeasure','Threat','Critical information'],1,'سلايد 15.'],
['قانون Haas الأول "Know the Threat" يقابل:',['الخطوة 1','الخطوة 2','الخطوة 3','الخطوة 5'],1,'سلايد 16.'],
['قانون Haas الثاني:',['Know the Threat','Know What to Protect','Protect the Information','Assess the Risk'],1,'سلايد 16.'],
['تكدس الجرايد قدام البيت وقت السفر يعتبر في OPSEC الشخصي:',['مؤشر إن البيت فاضي ومعرض','Countermeasure','Critical information','Threat agent'],0,'سلايد 17.']],
sum:`<h3>Lecture 6: Operations Security (OPSEC)</h3><ul>
<li>OPSEC is a process used to protect our information; encryption is only a small part of it.</li>
<li><b>Five steps</b>: identify critical information → analyze threats → analyze vulnerabilities → assess risks → apply countermeasures. Simple but time-tested.</li>
<li>Critical information examples: secret recipe, source code, attack timetable.</li>
<li>Source-code example: threats = attackers (license-key generators, piracy) and competitors (copying features); vulnerability = weak access/version controls and no policy; risk = matching threat + vulnerability.</li>
<li>A risk needs a matching threat and vulnerability; a countermeasure needs to mitigate only one of them to break the pair.</li>
<li>Coffee-shop scenario: credentials (critical) → hackers on network (threat) → unsecured public Wi-Fi (vulnerability) → network breach (risk) → VPN (countermeasure).</li>
<li><b>Haas' laws</b>: 1) Know the threat (step 2), 2) Know what to protect (step 1), 3) Protect the information (e.g., MFA, encryption).</li>
<li>Personal OPSEC: indicators an empty house is vulnerable (social media posts, piled mail/newspapers, no car, no noise).</li></ul>`});
