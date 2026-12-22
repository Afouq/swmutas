reg('sec',{id:'l04',t:'المحاضرة 4: التدقيق والمساءلة',en:'Lecture 4: Auditing and Accountability',
src:'المصدر: Lecture 04 - Auditing and Accountability.ppt (20 سلايد). السلايد 7 (Nonrepudiation) والسلايد 11 (IDS) صور، قرأت نصها من الصورة.',
body:`
<div class="box key"><b>خريطة المحاضرة</b> <span class="sl">سلايد 3</span>
المساءلة Accountability، فوائدها الأمنية الأربع، كيف نحققها، التدقيق Auditing وإيش ندقق، والسجلات Logging.</div>

<h2>1. المقدمة: وين وصلنا؟ <span class="sl">سلايد 4</span></h2>
<p>في المحاضرات اللي قبل خلصنا ثلاث مراحل: <b>Identification</b> و<b>Authentication</b> و<b>Authorization</b>. الحين نحتاج خطوة رابعة:</p>
<ul><li>نتتبع الأنشطة اللي صارت.</li><li>نتأكد إن الناس يتصرفون حسب القواعد: الأمنية، وقواعد العمل، والأخلاقيات.</li></ul>
<div class="box ex"><b>ترتيب من عندي يربط المحاضرات</b>مين إنت؟ (Identification) ← أثبت (Authentication) ← إيش مسموح لك؟ (Authorization) ← إيش سويت؟ (Accountability). بعض الكتب تسميها AAA أو IAAA 🔸.</div>

<h2>2. المساءلة Accountability <span class="sl">سلايد 5</span></h2>
<p>المساءلة تعتمد على وجود Identification و Authentication و Access Control، عشان نعرف:</p>
<ul><li><b>مين</b> مرتبط بعملية معينة.</li><li><b>أي صلاحيات</b> استخدم عشان يسويها.</li></ul>
<p>ومع المراقبة والتسجيل الصح، نقدر نعرف تفاصيل أي موقف بسرعة.</p>
<div class="box key"><b>الفكرة</b>المساءلة = نقدر نربط كل فعل بشخص محدد ونحاسبه عليه. وما تصير بدون الثلاث خطوات اللي قبلها، لأن لو ما نعرف مين دخل، ما نقدر نحاسب أحد.</div>

<h2>3. فوائد المساءلة الأمنية <span class="sl">سلايد 6</span></h2>
<p>تطبيق المساءلة يجيب معه ميزات أمنية مفيدة. ونطبق المراقبة والتسجيل على أنظمتنا وشبكاتنا عشان نحافظ على وضع أمني أعلى. أربع فوائد احفظوها:</p>
<ol><li><b>Nonrepudiation</b> (عدم الإنكار)</li><li><b>Deterrence</b> (الردع)</li><li><b>Intrusion detection and prevention</b> (كشف ومنع الاختراق)</li><li><b>Admissibility of records</b> (قبول السجلات كدليل)</li></ol>

<h3>الفائدة 1: عدم الإنكار Nonrepudiation <span class="sl">سلايد 7 (صورة)</span></h3>
<div class="box sx"><b>التعريف</b>حالة يكون فيها دليل كافي يمنع الشخص إنه ينكر بنجاح إنه قال شي أو سوى فعل.</div>
<p>نحققه بثلاث طرق:</p>
<table class="stack"><thead><tr><th>الطريقة</th><th>الشرح</th></tr></thead><tbody>
<tr><td>System or network logs</td><td>سجلات تلتقط الترافيك وتدفق البيانات والأحداث من أجهزة الشبكة مثل الراوترات والسويتشات والجدران النارية</td></tr>
<tr><td>Digital forensics</td><td>الأدلة الجنائية الرقمية: تحديد وحفظ وتحليل وعرض الأدلة الإلكترونية من الأجهزة مثل الكمبيوتر والجوال عشان تنستخدم في المحكمة</td></tr>
<tr><td>Encryption technologies</td><td>استخدام دوال الهاش hash functions لتوقيع رسالة أو ملف رقميًا</td></tr></tbody></table>
<p><b>دالة الهاش Hash function</b> (من نفس السلايد): خوارزمية تاخذ مدخل بأي حجم (كلمة، ملف، أو هارد كامل) وتحوله لسلسلة حروف بحجم ثابت، تشتغل مثل <b>بصمة رقمية فريدة</b>. (تفاصيلها في المحاضرة 5.)</p>
<div class="box ex"><b>مثال من عندي</b>لو أرسلتوا إيميل من حسابك الجامعي وبعدين قلتوا "ليس أنا"، سجلات السيرفر فيها وقت الإرسال وعنوان جهازك ودخولك بباسووردك. هالأدلة تمنعك تنكرون.</div>

<h3>الفائدة 2: الردع Deterrence <span class="sl">سلايد 8 و9</span></h3>
<p>الردع يهدف إنه يثني المهاجمين المحتملين عن الهجوم، عن طريق دفاعات قوية <b>ظاهرة</b>، أو عواقب شديدة، أو ملاحقة قانونية مضمونة. والمساءلة رادع ممتاز ضد سوء التصرف.</p>
<p>لما المهاجمين يعرفون إن المؤسسة عندها تسجيل قوي، وبروتوكولات هاش ما تتغير <span class="en-t">immutable hashing</span>، وفريق تحقيق رقمي ماهر، يعرفون إن احتمال كشفهم عالي جدًا. <b>اليقين من إنهم بينكشفون ويتحاسبون</b> هو اللي يصنع الردع النفسي.</p>
<div class="box sx"><b>أمثلة السلايد 9</b>
<br>1. نسجل أوقات دخول وخروج الموظفين بالبطاقة، ونقارنها بالأوقات اللي كتبوها في كشف الحضور كل أسبوع، عشان نمنعهم يزورون الكشف ويحتالون على الشركة بأجر ما يستحقونه.
<br>2. على الشبكة نسوي نفس الشي: نراقب الموظفين اللي يتصفحون الإنترنت بدل ما يشتغلون.</div>

<h3>الفائدة 3: كشف ومنع الاختراق <span class="sl">سلايد 10 و11</span></h3>
<p>من أسباب التسجيل والمراقبة إننا نكشف ونمنع الاختراقات، المنطقية (على الأنظمة) والمادية (على المباني). الأدوات نوعين:</p>
<table class="stack"><thead><tr><th>الأداة</th><th>إيش تسوي</th></tr></thead><tbody>
<tr><td><b>IDS</b> Intrusion Detection System</td><td>أداة <b>مراقبة وتنبيه فقط</b>: تخبرنا إن في هجوم أو نشاط غير مرغوب</td></tr>
<tr><td><b>IPS</b> Intrusion Prevention System</td><td>غالبًا تشتغل على معلومات من الـ IDS، و<b>تاخذ إجراء</b> فعلي. مثلًا ترفض الترافيك اللي جاي من مصدر الهجوم</td></tr></tbody></table>
<p>سلايد 11 (صورة) يوضح وظائف IDS: يراقب ترافيك الشبكة، يحلل سجلات النظام، يكتشف النشاط المشبوه، وينبه فرق الأمن. والنتيجة: يحدد الوصول غير المصرّح والتهديدات المحتملة.</p>
<div class="box key"><b>IDS ضد IPS</b>IDS = كاميرا مع جرس إنذار (يشوف ويصيح). IPS = حارس يقفل الباب (يشوف ويتصرف). 🔸 التشبيه من عندي.</div>

<h3>الفائدة 4: قبول السجلات Admissibility of records <span class="sl">سلايد 12</span></h3>
<p>لما نقدم سجلات في قضية قانونية، تنقبل بسهولة أكثر لو طلعت من نظام تتبع <b>منظم وثابت</b>. مثلًا الأدلة الجنائية الرقمية غالبًا ما تنقبل في المحكمة إلا إذا قدمنا <b>سلسلة حيازة</b> موثقة <span class="en-t">chain of custody</span> 🔸 (يعني سجل يوضح مين مسك الدليل ومتى، من لحظة جمعه لين المحكمة، والشرح هذا من عندي).</p>

<div class="box sx"><b>سيناريو السلايد 13: الموظف اللي يبي يبيع قاعدة البيانات</b>
موظف في شركة مالية قرر ينزّل قاعدة بيانات عملاء محظورة عشان يبيعها لمنافس، ويحسب إنه بيسويها بهدوء.
<br><b>الاستجابة:</b> لأن الشركة عندها آليات مساءلة صارمة، سيرفر قاعدة البيانات نبّه فورًا على التصدير الضخم. سجلات الشبكة التقطت حساب المستخدم وعنوان IP والوقت بالضبط. أدوات التحقيق الرقمي أكدت النشاط، ودالة هاش ثبّتت السجلات عشان تثبت إنها ما تعدلت.
<br><b>النتيجة:</b> خلال ساعتين الإدارة واجهت الموظف بدليل ما ينكر وما ينعبث فيه. انفصل وتسلّم للشرطة. ولما شاف باقي الموظفين سرعة الإجراء، راحت أي رغبة عندهم يخترقون الأمن.
<br><b>الأسئلة وأجوبتها:</b>
<br>1. كيف أدت المساءلة لحل سريع؟ السجلات حددت المستخدم و IP والوقت فورًا، والتنبيه جا لحظة التصدير.
<br>2. إيش دورها في الدليل القانوني؟ السجلات مع الهاش تثبت إنها ما تعدلت، فصارت دليل ما ينكر (Nonrepudiation و Admissibility).
<br>3. كيف تعزز النتيجة الردع؟ الموظفين شافوا إن أي مخالفة بتنكشف بسرعة، فخافوا (Deterrence).</div>

<h2>4. كيف نحقق المساءلة؟ <span class="sl">سلايد 14</span></h2>
<p>نحط القواعد، ونتأكد إنها تنطبق. حلو تعطون أحد قاعدة وتطلبون منه يتبعها، بس غالبًا نحتاج خطوات زيادة عشان نتأكد إنه فعلًا يتبعها. وهنا يجي التدقيق.</p>

<h2>5. التدقيق Auditing <span class="sl">سلايد 15 و16</span></h2>
<p>من أهم الطرق التقنية للمساءلة: سجلات دقيقة لـ <b>مين سوى إيش ومتى</b>. والمساءلة تتحقق بشكل كبير عن طريق <b>التدقيق</b>.</p>
<h3>إيش ندقق؟ أمثلة السلايد</h3>
<ul><li><b>كلمات المرور</b>: لأن عندنا سياسة تحدد كيف تنبني وتستخدم. مثلًا نغيرها كل فترة عشان الشخص ما يكون عنده وصول دائم.</li>
<li><b>تراخيص البرامج Software licensing</b>: خصوصًا على أجهزة المؤسسة، نتأكد إن كل البرامج مرخصة صح.</li></ul>
<h3>ليش ندقق؟ <span class="sl">سلايد 16</span></h3>
<ul><li>التدقيق يعطينا <b>البيانات</b> اللي نطبق فيها المساءلة.</li>
<li>لو ما نقدر نقيّم أنشطتنا على فترة زمنية، ما نقدر نطبق المساءلة على نطاق واسع.</li>
<li>في المؤسسات الكبيرة، قدرتنا على التدقيق = قدرتنا على محاسبة أي أحد على أي شي.</li>
<li>ممكن نكون ملزمين بعقود أو أنظمة تفرض علينا تدقيق دوري.</li></ul>

<h2>6. السجلات Logging <span class="sl">سلايد 17 إلى 19</span></h2>
<p>السجلات تعطينا <b>تاريخ</b> الأنشطة اللي صارت. بدونها التدقيق والتحقيق ليس عمليين. وغالبًا تنولد تلقائيًا في أنظمة التشغيل وأجهزة الكمبيوتر والشبكات والاتصالات.</p>
<div class="box key"><b>معلومة مهمة جدًا</b><span class="en-t">Logging is a reactive tool</span>: السجلات أداة <b>بعد الحدث</b>، نشوف فيها اللي صار بعد ما صار. لو نبي نتصرف فورًا لحظة الحدث، نحتاج أداة مثل IDS/IPS.</div>
<h3>إعداداتها وإيش فيها <span class="sl">سلايد 18</span></h3>
<p>ممكن نضبطها تسجل:</p>
<ul><li>الأحداث الحرجة بس.</li><li>أو كل فعل يسويه النظام، وهذا غالبًا بس وقت حل المشاكل troubleshooting.</li></ul>
<p>أحداث نلقاها عادة: أخطاء البرامج، أعطال الهاردوير، دخول وخروج المستخدمين، الوصول للموارد، والمهام اللي تحتاج صلاحيات أعلى.</p>
<h3>مين يقدر يوصل لها؟ <span class="sl">سلايد 19</span></h3>
<ul><li>غالبًا <b>مدراء النظام بس</b> يقدرون يراجعونها.</li>
<li>المستخدمين ما يقدرون <b>يعدلونها</b>، يمكن بس يكتبون فيها.</li>
<li>جمع سجلات بدون مراجعتها <b>شغل ما له فايدة</b>.</li>
<li>المدير لازم يجدول مراجعة دورية عشان يمسك أي شي غريب.</li></ul>
<div class="box ex"><b>ربط من عندي باللابات</b>Lab 5 (Event Viewer) هو تطبيق عملي لهالمحاضرة: تشوفون سجلات ويندوز وأنواعها مثل Success Audit و Failure Audit.</div>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الفوائد الأربع وتعريف كل وحدة، طرق تحقيق Nonrepudiation الثلاث، الفرق بين IDS و IPS، إن الـ Logging أداة reactive، أمثلة التدقيق (passwords و licensing)، ومين يوصل للسجلات.</div>
`,
defs:[
['Accountability','المساءلة: ربط كل فعل بشخص ومحاسبته، وتعتمد على Identification و Authentication و Access Control','5'],
['Nonrepudiation','عدم الإنكار: دليل كافي يمنع الشخص ينكر إنه قال أو سوى شي','7'],
['Digital forensics','تحديد وحفظ وتحليل وعرض الأدلة الإلكترونية عشان تنستخدم في المحكمة','7'],
['Hash function','خوارزمية تحول أي مدخل لسلسلة بحجم ثابت، مثل بصمة رقمية فريدة','7'],
['Deterrence','الردع: إثناء المهاجمين عن طريق دفاعات ظاهرة وعواقب ويقين بالانكشاف','8، 9'],
['IDS (Intrusion Detection System)','نظام كشف اختراق: يراقب وينبه فقط','10، 11'],
['IPS (Intrusion Prevention System)','نظام منع اختراق: ياخذ إجراء مثل رفض الترافيك من مصدر الهجوم','10'],
['Admissibility of records','قبول السجلات كدليل قانوني، أسهل لو طلعت من نظام منظم وثابت','12'],
['Chain of custody','سلسلة حيازة موثقة للدليل، لازمة عشان ينقبل في المحكمة','12'],
['Auditing','التدقيق: سجلات دقيقة لمين سوى إيش ومتى، الطريقة الرئيسية لتحقيق المساءلة','15'],
['Software licensing','من الأشياء اللي ندققها: إن كل البرامج مرخصة','15'],
['Logging','تسجيل تاريخ الأنشطة. أداة reactive (بعد الحدث)','17'],
['Reactive tool','أداة تشوفون فيها اللي صار بعد ما صار، مثل السجلات','17']],
quiz:[
['موظف أرسل إيميل وأنكر، والسجلات أثبتت إنه هو. هذي فائدة:',['Deterrence','Nonrepudiation','Admissibility','IPS'],1,'منع الشخص من الإنكار = Nonrepudiation (سلايد 7).'],
['أي واحد ليس من طرق تحقيق Nonrepudiation في السلايد؟',['System logs','Digital forensics','Hash functions','Firewall rules'],3,'السلايد 7 يذكر logs و forensics و encryption (hash).'],
['مقارنة أوقات البطاقة مع كشف الحضور عشان ما يزور الموظفين. هذا مثال على:',['Deterrence','Nonrepudiation','IDS','Revoke'],0,'سلايد 9 يحطه تحت Deterrence.'],
['أداة تكتشف الهجوم وترفض الترافيك من مصدره:',['IDS','IPS','Log','Hash'],1,'IPS ياخذ إجراء، IDS ينبه بس (سلايد 10).'],
['ليش السجلات تعتبر reactive؟',['لأنها تمنع الهجوم','لأنها تخلينا نشوف اللي صار بعد ما صار','لأنها تشفر البيانات','لأن المستخدمين يعدلونها'],1,'سلايد 17.'],
['مين عادة يقدر يراجع السجلات؟',['كل المستخدمين','مدراء النظام','الزوار','ما أحد'],1,'سلايد 19.'],
['إيش الخطأ في جمع السجلات بدون مراجعتها؟',['ما في خطأ','شغل ما له فايدة','يكسر Integrity','يسبب DoS'],1,'سلايد 19: collecting logs without reviewing them is a fairly futile task.'],
['الأدلة الرقمية ما تنقبل في المحكمة غالبًا بدون:',['Antivirus','Chain of custody موثقة','VPN','RBAC'],1,'سلايد 12.'],
['المساءلة تعتمد على وجود:',['Identification و Authentication و Access Control','Firewall بس','Backups','Encryption بس'],0,'سلايد 5.']],
sum:`<h3>Lecture 4: Auditing and Accountability</h3><ul>
<li>After identification, authentication and authorization we must track activities and ensure people follow the rules.</li>
<li><b>Accountability</b> depends on identification, authentication and access control to know who did a transaction and with what permissions.</li>
<li><b>Benefits</b>: Nonrepudiation (evidence prevents denial; via system/network logs, digital forensics, hash-based signing), Deterrence (certainty of being caught; e.g., badge times vs. time cards), Intrusion detection and prevention (IDS monitors and alerts; IPS takes action), Admissibility of records (regulated tracking, chain of custody).</li>
<li><b>Auditing</b>: accurate records of who did what and when; audit passwords and software licensing. Audit capacity equals ability to hold people accountable; may be required by contracts/regulations.</li>
<li><b>Logging</b>: history of activities; automated; reactive (use IDS/IPS to react immediately). Logs critical events or everything (troubleshooting): software errors, hardware failures, logins/logouts, resource access, privileged tasks.</li>
<li>Logs are reviewed by administrators, not modifiable by users; collecting logs without reviewing them is futile.</li></ul>`});
