reg('os',{id:'c5',t:'Chapter 5: Deadlock',en:'Chapter 5: Deadlock',
src:'المصدر: سلايدات Chapter 5 - Deadlock (30 سلايد). رسومات الـ RAG وجداول Banker\'s قريتها من الصور ووصفتها بالكلام، وكل الأرقام تأكدت منها بسكربت Python.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2</span>
3 أجزاء: <b>5.1</b> مقدمة: تعريف الـ deadlock والـ System Model ← <b>5.2</b> Deadlock Characterization (الشروط الأربعة) ← <b>5.3</b> طرق التعامل مع الـ deadlock: Prevention، Detection و Recovery (مع Resource-Allocation Graph)، Avoidance (مع Banker's Algorithm)، و Ignore.<br>
<b>إيش لازم تطلعون فيه من الفصل؟</b> تعرفون تعرّفون الـ deadlock وشروطه الأربعة، تفرقون بين الطرق الأربع، <b>ترسمون RAG وتقرونه</b> وتحكمون فيه deadlock أو لا، و<b>تحلون Banker's Algorithm</b> كامل (Need matrix ثم safe sequence). الجزئين الأخيرين هم اللي يجيبون الدرجات في الامتحان، فحلوهم بأيديكم.</div>

<h1>الجزء 5.1: مقدمة عن الـ Deadlock</h1>
<h2>1. تعريف الـ Deadlock <span class="sl">سلايد 3</span></h2>
<p><b>Deadlock</b> (الجمود أو الاختناق) = حالة في نظام الكمبيوتر تكون فيها process <b>تنتظر resource ماسكته process ثانية</b>، والنتيجة إن <b>ولا وحدة</b> من الـ processes تقدر تكمل.</p>
<ul><li>يصير الـ deadlock <b>أثناء تنفيذ الـ processes</b>، تحديدا لما اثنين أو أكثر يشتغلون <b>بنفس الوقت (concurrently)</b> ويتنافسون على resources مشتركة مثل memory، files، printers.</li>
<li>سببه <b>سوء إدارة الـ resources</b> (poor resource management) أو الطريقة اللي الـ processes تطلب فيها الـ resources وتمسكها.</li></ul>
<div class="box ex"><b>مثال من الحياة 🔸</b>تخيلوا شارع ضيق في وادي ما يمر فيه إلا سيارة وحدة، ودخلت سيارتين من الطرفين ووقفوا وجه لوجه. كل سيارة "ماسكة" نص الشارع وتنتظر الثانية ترجع. لو ولا وحدة رضت ترجع، بيظلون واقفين للأبد. هذا بالضبط الـ deadlock: كل واحد ماسك شي ويستنى شي عند الثاني.</div>

<h2>2. الـ System Model: الموارد وأنواعها <span class="sl">سلايد 4</span></h2>
<ul><li>النظام فيه <b>عدد محدود (finite)</b> من الـ resources، تتوزع على processes تتنافس عليها.</li>
<li>الـ resources تنقسم <b>types</b>، وكل type فيه <b>instances متطابقة (identical)</b>. أمثلة: CPU، memory، files، I/O devices.</li>
<li>إذا الـ instances متطابقة، <b>أي instance</b> من الـ type يكفي يلبي الطلب.</li>
<li>إذا الـ instances تختلف في المكان أو الوظيفة (مثلا printers في طوابق مختلفة)، لازم نعرّفها كـ <b>resource types منفصلة</b>.</li></ul>
<div class="box ex"><b>مثال 🔸</b>عندكم 3 printers نفس الموديل في نفس المختبر = resource type واحد فيه 3 instances، أي وحدة تطبع لكم. بس لو printer في الطابق الأول وواحد في الطابق الثالث، الطالب اللي في الطابق الأول ما يبي يطبع فوق، فنعتبرهم types مختلفة.</div>

<h2>3. كيف الـ process تستخدم الـ resource: Request ← Use ← Release <span class="sl">سلايد 5</span></h2>
<p>في التشغيل العادي، لازم الـ process <b>تطلب</b> الـ resource قبل ما تستخدمه، و<b>تفكه</b> لما تخلص:</p>
<table class="stack"><thead><tr><th>الخطوة</th><th>إيش يصير</th><th>أمثلة</th></tr></thead><tbody>
<tr><td><b>1. Request</b></td><td>الـ process تطلب الـ resource. إذا الطلب ما ينعطى فورا، لازم <b>تنتظر</b> لين يتوفر.</td><td>functions مثل <code>open()</code>، <code>malloc()</code>، <code>new()</code>، <code>request()</code></td></tr>
<tr><td><b>2. Use</b></td><td>الـ process تستخدم الـ resource.</td><td>تطبع على printer، أو تقرا من file</td></tr>
<tr><td><b>3. Release</b></td><td>الـ process تفك الـ resource عشان تستخدمه processes ثانية.</td><td>مثل <code>close()</code> أو <code>free()</code></td></tr></tbody></table>
<div class="box ex"><b>مثال 🔸</b>كتاب في مكتبة الجامعة: تطلبونه (Request)، إذا مستعار تنتظرون، تقرونه (Use)، وترجعونه (Release) عشان غيركم يستعيره. الـ deadlock يصير لما الكل ماسك كتاب وينتظر كتاب عند غيره وما حد يرجع شي.</div>

<h1>الجزء 5.2: Deadlock Characterization</h1>
<h2>4. الشروط الأربعة للـ Deadlock <span class="sl">سلايد 6</span></h2>
<p>الـ deadlock ممكن يصير إذا تحققت الشروط الأربعة هذي <b>كلها بنفس الوقت (simultaneously)</b>:</p>
<table class="stack"><thead><tr><th>#</th><th>الشرط</th><th>المعنى</th></tr></thead><tbody>
<tr><td>1</td><td><b>Mutual Exclusion</b></td><td>process وحدة بس تقدر تستخدم الـ resource في نفس الوقت، يعني الـ resources <b>non-sharable</b> (ما تنشارك).</td></tr>
<tr><td>2</td><td><b>Hold and Wait</b></td><td>process ماسكة resource واحد على الأقل، و<b>تنتظر</b> resources زيادة ماسكتها processes ثانية.</td></tr>
<tr><td>3</td><td><b>No Preemption</b></td><td>ما نقدر <b>ناخذ الـ resource بالغصب</b> من الـ process، لازم هي تفكه بإرادتها (voluntarily).</td></tr>
<tr><td>4</td><td><b>Circular Wait</b></td><td>فيه <b>سلسلة دائرية</b> من الـ processes، كل وحدة تنتظر resource ماسكته اللي بعدها في السلسلة (P1 تنتظر P2، و P2 تنتظر P3، ... و Pn تنتظر P1).</td></tr></tbody></table>
<div class="box ex"><b>نطبق على مثال 🔸</b>طالبين في المختبر: الأول ماسك اللابتوب ويبي الشاحن، والثاني ماسك الشاحن ويبي اللابتوب.<br>
• <b>Mutual Exclusion</b>: الشاحن ما يشتغل لاثنين بنفس الوقت.<br>
• <b>Hold and Wait</b>: كل واحد ماسك شي ويستنى شي ثاني.<br>
• <b>No Preemption</b>: ما حد يقدر يسحب الشي من يد الثاني بالغصب.<br>
• <b>Circular Wait</b>: الأول ينتظر الثاني، والثاني ينتظر الأول = دائرة.<br>
الأربعة تحققت، فصار deadlock.</div>
<div class="box warn"><b>نقطة امتحان مهمة</b>لازم <b>الأربعة كلهم</b> يتحققون مع بعض. لو كسرنا <b>شرط واحد بس</b>، الـ deadlock ما يقدر يصير. هذي هي فكرة الـ Prevention اللي بعدها. حفظ الترتيب: <b>M-H-N-C</b> (Mutual exclusion, Hold and wait, No preemption, Circular wait).</div>

<h1>الجزء 5.3: طرق التعامل مع الـ Deadlock</h1>
<h2>5. الطرق الأربع <span class="sl">سلايد 7</span></h2>
<table class="stack"><thead><tr><th>#</th><th>الطريقة</th><th>الفكرة</th></tr></thead><tbody>
<tr><td>1</td><td><b>Deadlock Prevention</b></td><td>الـ deadlock يحتاج الشروط الأربعة. نتأكد إن <b>شرط واحد على الأقل ما يتحقق</b>، فيستحيل يصير deadlock.</td></tr>
<tr><td>2</td><td><b>Deadlock Detection &amp; Recovery</b></td><td>نخلي النظام <b>يدخل</b> في deadlock، بعدين <b>نكتشفه</b> و<b>نتعافى</b> منه.</td></tr>
<tr><td>3</td><td><b>Deadlock Avoidance</b></td><td>كل process <b>تعلن مقدما</b> أقصى احتياجها من الـ resources، والنظام يوزع بأمان عشان ما يصير deadlock أبدا.</td></tr>
<tr><td>4</td><td><b>Ignore deadlock</b></td><td>نتظاهر إن الـ deadlock ما يصير أبدا (هذا اللي تسويه أغلب أنظمة التشغيل مثل Windows و Linux لأنه نادر وحله مكلف).</td></tr></tbody></table>
<div class="box ex"><b>مثال الشارع الضيق مرة ثانية 🔸</b><b>Prevention</b> = نخلي الشارع اتجاه واحد بس (نكسر شرط). <b>Avoidance</b> = شرطي على مدخل الشارع ما يخلي سيارة تدخل إلا إذا متأكد إن الطريق بيخلص بأمان. <b>Detection &amp; Recovery</b> = نخلي السيارات تدخل، ولما يعلقون نجيب ونش يسحب وحدة. <b>Ignore</b> = نقول "نادر يصير" وما نسوي شي.</div>
<div class="box warn"><b>انتبهوا لترقيم السلايدات</b>سلايد 2 يكتب 5.3.2 = Avoidance و 5.3.3 = Detection، بس السلايدات نفسها تكتب 5.3.2 = Detection and Recovery و 5.3.3 = Avoidance، وسلايدات الـ RAG مكتوب عليها 3.5.2.1 (غلط مطبعي، المقصود جزء من 5.3). المحتوى ما يتأثر، بس لا تلخبطكم الأرقام.</div>

<h2>6. Deadlock Prevention: نكسر شرط من الأربعة <span class="sl">سلايد 8 إلى 10</span></h2>
<p>الشروط الأربعة لازم تتحقق مع بعض. لو قدرنا نخلي <b>أي واحد منها false</b>، نمنع الـ deadlock.</p>
<table class="stack"><thead><tr><th>الشرط</th><th>كيف نكسره</th><th>مثال السلايد</th></tr></thead><tbody>
<tr><td><b>1. Mutual Exclusion</b> <span class="sl">8</span></td><td><b>ما نقدر نمنعه بالكامل</b> لأن بعض الـ resources طبيعتها non-sharable. بس نقلل الـ deadlock بإننا نخلي الـ resources sharable إذا ممكن وندير الوصول بكفاءة.</td><td>الـ printer ما ينشارك بين processes بنفس الوقت، بينما <b>read-only file</b> تقدر processes كثيرة تقراه مع بعض بدون deadlock.</td></tr>
<tr><td><b>2. Hold and Wait</b> <span class="sl">9</span></td><td>نتأكد إن الـ process <b>ما تطلب resource إلا وهي ما ماسكة شي</b>، أو <b>تطلب كل اللي تحتاجه قبل ما تبدأ</b> التنفيذ.</td><td>process تنسخ بيانات من DVD، ترتبها على disk، وبعدين تطبعها. يا <b>تطلب الثلاثة (DVD drive و disk و printer) مرة وحدة</b> قبل ما تبدأ، يا <b>تفك الـ DVD والـ disk</b> قبل ما تطلب الـ printer. كذا ما تمسك شي وهي تنتظر.</td></tr>
<tr><td><b>3. No Preemption</b> <span class="sl">10</span></td><td>نخلي الـ OS <b>ياخذ الـ resources بالغصب</b> من الـ process إذا طلبت resource ثاني ما يقدر ينعطى لها فورا.</td><td>process ماسكة <b>CPU registers</b> وطلبت memory زيادة ليس متوفرة. الـ OS يسوي preempt للـ registers (يحفظ حالتها ويفكها)، ويخلي الـ process تنتظر، ويرجع يشغلها لما القديم والجديد يتوفرون.</td></tr>
<tr><td><b>4. Circular Wait</b> <span class="sl">10</span></td><td>نعطي كل resource type <b>رقم ترتيب ثابت</b>، ونجبر كل process تطلب الـ resources <b>بترتيب تصاعدي (increasing order)</b> بس.</td><td>الترتيب: Tape Drive (1) ← Disk Drive (5) ← Printer (12). الـ process تقدر تطلب disk بعدين printer (5 ثم 12 تصاعدي)، بس <b>ممنوع</b> تطلب tape drive (1) وهي ماسكة printer (12). كذا ما تتكون دائرة.</td></tr></tbody></table>
<div class="box warn"><b>ملاحظات السلايد 10 المهمة</b>• الـ preemption ينفع بس للـ resources اللي <b>نقدر نحفظ حالتها</b> (مثل CPU registers والـ memory)، و<b>ما ينفع للـ printer</b>: ما تقدرون توقفون طباعة في نصها وتعطون الـ printer لغيركم وترجعون تكملون.<br>
• الأرقام جنب الـ resources (1، 5، 12) ليس كميات، هي <b>رقم ترتيب فريد (priority number)</b> لكل resource type عشان الـ OS يفرض ترتيب الطلب.</div>
<div class="box ex"><b>ليش الترتيب التصاعدي يمنع الدائرة؟ 🔸</b>عشان تصير دائرة، لازم process وحدة على الأقل تكون ماسكة resource رقمه كبير وتطلب resource رقمه أصغر (ترجع للورا). والقاعدة تمنع هذا بالضبط. مثل طابور ما فيه أحد يرجع للخلف، فما يقدر يتكون "لف".</div>

<h2>7. Deadlock Detection and Recovery <span class="sl">سلايد 11</span></h2>
<p><b>Deadlock detection</b>: النظام <b>يسمح</b> بالدخول في deadlock، ويشغل بشكل دوري (periodically) <b>detection algorithm</b> (مثل <b>Resource-Allocation Graph RAG</b>) عشان يعرف إذا صار deadlock.</p>
<p><b>Deadlock recovery</b>: يحل الـ deadlock اللي انكشف بإجراءات تصحيحية:</p>
<table class="stack"><thead><tr><th>الطريقة</th><th>كيف</th></tr></thead><tbody>
<tr><td><b>Process Termination</b></td><td>يا <b>نوقف (abort) كل الـ processes</b> العالقة في الـ deadlock، يا <b>نوقفهم واحد واحد</b> لين ينحل الـ deadlock.</td></tr>
<tr><td><b>Resource Preemption</b></td><td>ناخذ resources من processes ونرجعهم (<b>roll back</b>) لـ safe state. لازم ننتبه نقلل التكلفة (cost) ونتجنب الـ <b>starvation</b> (إن نفس الـ process كل مرة هي الضحية فما تخلص أبدا).</td></tr></tbody></table>
<div class="box ex"><b>مثال 🔸</b>Process Termination = في الشارع الضيق نسحب السيارتين بالونش (abort all) أو نسحب وحدة ونشوف إذا انحلت (one by one). Resource Preemption = نرجّع سيارة لورا لأول الشارع (rollback) عشان الثانية تمر. ولو كل مرة نرجع نفس السيارة، صاحبها ما بيوصل أبدا = starvation.</div>

<h2>8. الـ Resource-Allocation Graph (RAG) <span class="sl">سلايد 12 و13</span></h2>
<p><b>RAG</b> = <b>directed graph</b> (رسم بياني بأسهم) يوضح كيف الـ processes تطلب الـ resources وتمسكها، عشان نكتشف الـ deadlock.</p>
<table class="stack"><thead><tr><th>المكون</th><th>الرسم</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Process vertices (P)</b></td><td>دائرة ○ مكتوب فيها P1، P2...</td><td>تمثل الـ processes في النظام</td></tr>
<tr><td><b>Resource-type vertices (R)</b></td><td>مستطيل ▭ وداخله نقاط •</td><td>تمثل resource types، <b>وكل نقطة = instance</b> (ممكن instance واحد أو أكثر)</td></tr>
<tr><td><b>Request edge</b> (Pi ← Rj بالكتابة <b>Pi → Rj</b>)</td><td>سهم <b>من الـ process إلى المستطيل</b></td><td>الـ process Pi <b>طلبت</b> instance من Rj (وتنتظره)</td></tr>
<tr><td><b>Assignment edge</b> (<b>Rj → Pi</b>)</td><td>سهم <b>من النقطة اللي داخل المستطيل إلى الـ process</b></td><td>instance من Rj <b>انعطى (allocated)</b> لـ Pi</td></tr></tbody></table>
<div class="box key"><b>قاعدة الدائرة (cycle) في الـ RAG 🔸 أهم شي في الجزء</b>• إذا الـ graph <b>ما فيه cycle</b> ← <b>ما فيه deadlock</b> أكيد.<br>
• إذا فيه cycle و<b>كل resource type فيه instance واحد بس</b> ← الـ cycle <b>يعني deadlock أكيد</b>.<br>
• إذا فيه cycle وفيه resources لها <b>أكثر من instance</b> ← الـ cycle يعني <b>احتمال deadlock</b> (possibility)، بس <b>ليس أكيد</b>. لازم نتتبع ونشوف.</div>
<div class="box ex"><b>حيلة لحفظ اتجاه الأسهم 🔸</b>السهم دايما يروح "للي يبي يوصل له الشي": الـ process <b>تبي</b> الـ resource ← السهم رايح للـ resource (request). الـ resource <b>عند</b> الـ process ← السهم رايح للـ process (assignment).</div>

<h2>9. RAG مثال 1: بدون deadlock <span class="sl">سلايد 13 و14</span></h2>
<p><b>الـ Instances</b>: R1 = 1، R2 = 2، R3 = 1، R4 = 3.<br><b>الحالة</b>: P1 ماسكة instance من R2 وتنتظر R1. P2 ماسكة R1 و instance من R2 وتنتظر R3. P3 ماسكة R3.</p>
<div class="box img"><b>صورة سلايد 14 (RAG بدون deadlock)</b>فوق مستطيلين R1 (نقطة وحدة) و R3 (نقطة وحدة)، وفي النص ثلاث دوائر P1 و P2 و P3، وتحت R2 (نقطتين) و R4 (ثلاث نقاط وما له ولا سهم).<br>الأسهم: P1 → R1 (طلب)، R1 → P2 (إسناد)، P2 → R3 (طلب)، R3 → P3 (إسناد)، ومن نقطتين R2 سهم لـ P1 وسهم لـ P2 (إسناد).</div>
<div class="box sx"><b>سلايد 14: ليش ما فيه deadlock؟</b>نتتبع الأسهم: P1 → R1 → P2 → R3 → P3، و P3 <b>ما تطلب شي</b> (ما يطلع منها ولا سهم طلب). يعني السلسلة تنتهي عند P3، <b>ما فيه cycle</b>.<br>
التتبع: 1) P3 عندها كل اللي تحتاجه، تخلص وتفك R3. 2) R3 يروح لـ P2، فـ P2 تخلص وتفك R1 والـ instance حقها من R2. 3) R1 يروح لـ P1، فتخلص. ترتيب الإنهاء: <b>P3 ← P2 ← P1</b>. كلهم خلصوا = ما فيه deadlock.</div>

<h2>10. RAG مثال 2: فيه deadlock <span class="sl">سلايد 15</span></h2>
<p>نفس مثال 1 بالضبط، بس أضفنا سهم طلب جديد: <b>P3 تطلب instance من R2</b>.</p>
<div class="box img"><b>صورة سلايد 15 (RAG مع deadlock)</b>نفس رسمة مثال 1، وزيادة عليها سهم من <b>P3 إلى R2</b>. الـ R2 النقطتين حقه معطاة لـ P1 و P2.</div>
<div class="box warn"><b>نقص في نص سلايد 15</b>النص المكتوب في السلايد ينسخ حالة مثال 1 وينسى أهم شي: <b>P3 is waiting for an instance of R2</b>. هذا السهم موجود في الرسمة وهو سبب الـ deadlock. بدونه الحالة نفس مثال 1 وما فيها deadlock.</div>
<div class="box sx"><b>سلايد 15: التحليل</b>فيه <b>cycle-ين</b>:<br>
1) P1 → R1 → P2 → R3 → P3 → R2 → P1<br>
2) P2 → R3 → P3 → R2 → P2<br>
ليش deadlock مع إن R2 له instance-ين؟ لأن الاثنين ماسكينهم P1 و P2، والاثنين <b>ينتظرون</b>: P1 تنتظر R1 (عند P2)، P2 تنتظر R3 (عند P3)، P3 تنتظر R2 (عند P1 و P2). ما فيه ولا process تقدر تخلص وتفك شي. النتيجة: <b>P1 و P2 و P3 كلهم في deadlock</b>.</div>

<h2>11. RAG مثال 3: فيه cycle بس ما فيه deadlock <span class="sl">سلايد 16</span></h2>
<p><b>الـ Instances</b>: R1 = 2، R2 = 2.<br><b>الحالة</b>: P1 ماسكة R2 وتنتظر R1. P2 ماسكة R1. P3 ماسكة R1 وتنتظر R2. P4 ماسكة R2.</p>
<div class="box img"><b>صورة سلايد 16</b>على اليسار P1، في النص R1 فوق (نقطتين) و R2 تحت (نقطتين)، وعلى اليمين P2 و P3 و P4. الأسهم: P1 → R1، R1 → P2، R1 → P3، P3 → R2، R2 → P1، R2 → P4.</div>
<div class="box sx"><b>سلايد 16: التحليل</b>فيه cycle: <b>P1 → R1 → P3 → R2 → P1</b>.<br>
بس R1 و R2 كل واحد له instance-ين، والـ instance الثاني عند process <b>ما تنتظر شي</b>: P2 (ماسكة R1) و P4 (ماسكة R2).<br>
التتبع: 1) P2 تخلص وتفك R1 ← ينعطى لـ P1، فـ P1 تخلص وتفك R2 و R1. 2) P4 تخلص وتفك R2 ← ينعطى لـ P3، فتخلص. (أو أي ترتيب ثاني، المهم الكل يخلص.) يعني <b>cycle بدون deadlock</b>، وهذا بالضبط معنى "multiple instances: cycle = possibility, not necessarily".</div>

<h2>12. Activity 1: ارسموا الـ RAG <span class="sl">سلايد 17 و18</span></h2>
<p>النص: 3 processes (P1، P2، P3) و 3 resources (R1، R2، R3). <b>P2 ماسكة R1 و R2 وتطلب R3</b>. <b>P1 ماسكة R2 وتطلب R1</b>. <b>P3 ماسكة R3 وتطلب R2</b>.</p>
<div class="box sx"><b>خطوات الرسم</b>1) ارسموا 3 دوائر P1 P2 P3، و 3 مستطيلات R1 R2 R3.<br>
2) لاحظوا إن R2 ماسكته P1 <b>و</b> P2 مع بعض، يعني R2 لازم فيه <b>instance-ين</b> (نقطتين). R1 و R3 نقطة وحدة.<br>
3) أسهم الإسناد (من المستطيل للـ process): R1 → P2، R2 → P2، R2 → P1، R3 → P3.<br>
4) أسهم الطلب (من الـ process للمستطيل): P2 → R3، P1 → R1، P3 → R2.</div>
<div class="box img"><b>صورة سلايد 18 (الحل)</b>R1 فوق يسار و R3 فوق يمين، P1 و P2 و P3 في النص، R2 تحت بنقطتين. الأسهم: P1 → R1، R1 → P2، P2 → R3، R3 → P3، P3 → R2، ومن R2 سهمين لـ P1 و P2. تحتها مكتوب: "There is a cycle forming with process P1, P2 and P3. As a result, we can specify that all the processes are in a deadlock situation."</div>
<div class="box sx"><b>ليش deadlock؟ (تحليل كامل)</b>الـ cycles: <b>P1 → R1 → P2 → R3 → P3 → R2 → P1</b> و <b>P2 → R3 → P3 → R2 → P2</b>.<br>
R2 فيه instance-ين، بس الاثنين عند P1 و P2 وهم ينتظرون. ما فيه أي process حرة تقدر تخلص وتفك شي: P1 تنتظر R1 (عند P2)، P2 تنتظر R3 (عند P3)، P3 تنتظر R2 (عند P1 و P2). = <b>deadlock</b>. تأكدت منها بالـ detection algorithm (Python): ولا process تقدر تكمل.</div>

<h2>13. Activity 2: اشرحوا الـ RAG <span class="sl">سلايد 19 و20</span></h2>
<div class="box img"><b>صورة سلايد 19</b>R1 (نقطة) و R3 (نقطة) فوق، P1 و P2 و P3 في النص، R2 (نقطتين) و R4 (نقطتين) تحت. الأسهم: P1 → R1، R1 → P2، P2 → R3، R3 → P3، ومن R2 سهمين لـ P1 و P2، ومن R4 سهم لـ P3.</div>
<div class="box sx"><b>سلايد 20: الحل</b>• 3 processes: P = {P1، P2، P3}، و 4 resources: R1 = 1 instance، R2 = 2، R3 = 1، R4 = 2.<br>
• P1 ماسكة R2 وتطلب R1.<br>
• P2 ماسكة R1 و R2 وتطلب R3.<br>
• P3 ماسكة R3 و R4 (وما تطلب شي).<br>
<b>ما فيه cycle</b> ← <b>ما فيه deadlock</b>.<br>
التتبع: P3 تخلص وتفك R3 و R4 ← P2 تاخذ R3 وتخلص وتفك R1 و R2 ← P1 تاخذ R1 وتخلص. الترتيب: <b>P3 ← P2 ← P1</b>.</div>
<div class="box key"><b>طريقة حل أي سؤال RAG في الامتحان 🔸</b>1) اكتبوا عدد الـ instances لكل resource (عدوا النقاط). 2) لكل process: إيش ماسكة (أسهم داخلة لها) وإيش تطلب (أسهم طالعة منها). 3) دوروا على cycle. 4) ما فيه cycle = ما فيه deadlock. فيه cycle وكل resource instance واحد = deadlock. فيه cycle و multiple instances = تتبعوا: دوروا process ما تطلب شي، خلوها تخلص وتفك، وكرروا. لو الكل خلص = ما فيه deadlock، لو علقتوا = deadlock.</div>

<h2>14. Deadlock Avoidance <span class="sl">سلايد 21</span></h2>
<ul><li>الـ Avoidance يحتاج النظام يكون عنده <b>معلومات مسبقة (a priori information)</b> عن كيف الـ processes بتطلب الـ resources.</li>
<li>كل process لازم <b>تعلن الحد الأقصى (maximum)</b> من كل resource type ممكن تحتاجه أثناء التنفيذ.</li>
<li>النظام ياخذ قرار <b>قبل ما يعطي أي طلب</b>، عشان يتأكد إن النظام يظل في <b>safe state</b>.</li>
<li><b>Safe state</b> = فيه <b>safe sequence</b> (ترتيب) تقدر فيه كل الـ processes تخلص باستخدام: الـ resources المتوفرة حاليا + الـ resources اللي تفكها الـ processes اللي خلصت.</li>
<li>إذا الطلب يخلي النظام safe ← <b>ينعطى</b>. إذا يوديه لـ <b>unsafe state</b> ← الـ process <b>تنتظر</b>.</li></ul>
<div class="box img"><b>صورة سلايد 21 (safe / unsafe / deadlock)</b>مستطيل مقسوم بخط مايل: الجزء التحتي رمادي مكتوب عليه <b>safe</b>، والجزء الفوقي أزرق مكتوب عليه <b>unsafe</b>، وداخل منطقة الـ unsafe مربع صغير مكتوب عليه <b>deadlock</b>. المعنى: الـ deadlock <b>جزء من</b> الـ unsafe، والـ safe بعيد عنه تماما.</div>
<div class="box warn"><b>فرق مهم: unsafe ليس نفس deadlock</b>• <b>Safe</b> ← أكيد ما فيه deadlock.<br>• <b>Unsafe</b> ← <b>ممكن</b> يصير deadlock (ليس أكيد). النظام ما يقدر يضمن.<br>• <b>كل deadlock هو unsafe</b>، بس <b>ليس كل unsafe هو deadlock</b>. الـ Avoidance يخلي النظام دايما في الـ safe عشان ما يقرب من المنطقة الخطرة.</div>

<h2>15. Banker's Algorithm <span class="sl">سلايد 22</span></h2>
<p><b>Banker's Algorithm</b> = خوارزمية <b>deadlock-avoidance</b> مصممة للأنظمة اللي فيها <b>multiple resource instances</b>، بس هي <b>أقل كفاءة</b> من طريقة الـ RAG (اللي تنفع لما كل resource له instance واحد).</p>
<ul><li>كل process تعلن <b>مقدما</b> أقصى عدد instances تحتاجه من كل resource type. <b>والـ maximum ما يزيد عن مجموع resources النظام</b>.</li>
<li>لما process تطلب resources، النظام يشيك: إذا عطيناها، النظام يظل safe؟ <b>Safe ← نعطيها. Unsafe ← تنتظر.</b></li></ul>
<table class="stack"><thead><tr><th>الـ Data structure</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Available</b></td><td>عدد الـ instances <b>الفاضية</b> من كل resource type الحين</td></tr>
<tr><td><b>Max</b></td><td>أقصى طلب (maximum demand) لكل process</td></tr>
<tr><td><b>Allocation</b></td><td>الـ resources المعطاة لكل process الحين</td></tr>
<tr><td><b>Need</b></td><td>الباقي اللي كل process تحتاجه عشان تخلص: <b>Need = Max − Allocation</b></td></tr></tbody></table>
<div class="box ex"><b>ليش اسمه Banker's؟ 🔸</b>تخيلوا بنك في مسقط عنده كاش محدود. كل زبون قال من البداية: "أقصى شي بحتاجه 10 آلاف ريال". البنك ما يعطي أي قرض إلا إذا متأكد إنه بعد ما يعطيه، يقدر يكمل لكل الزبائن احتياجهم بترتيب معين (كل واحد يخلص مشروعه ويرجع الفلوس). Available = الكاش في الخزنة، Max = سقف كل زبون، Allocation = اللي أخذه، Need = اللي باقي له.</div>
<div class="box key"><b>خطوات Banker's Algorithm (Safety check) 🔸</b>1) احسبوا <b>Need = Max − Allocation</b> لكل process ولكل resource.<br>
2) Work = Available.<br>
3) دوروا process ما خلصت و<b>Need ≤ Work</b> (لكل الـ resources: A و B و C كلهم، ليس واحد بس).<br>
4) إذا لقيتوا: الـ process تخلص، و<b>New Available = Available + Allocation</b> حقها (ليس + Need!). حطوها في الـ safe sequence.<br>
5) إذا ما لقيتوا: خلوها تنتظر وكملوا للي بعدها، ولما تخلص اللفة ارجعوا للمنتظرين.<br>
6) إذا الكل خلص ← <b>safe</b> والترتيب هو الـ safe sequence. إذا علقتوا وفيه processes ما خلصت ← <b>unsafe</b>.</div>

<h2>16. Banker's مثال 1 (محلول كامل) <span class="sl">سلايد 23 إلى 25</span></h2>
<p><b>المعطى</b>: 5 processes (P0 إلى P4)، و 3 resource types (A، B، C). <b>Available = (A=2، B=4، C=5)</b>.</p>
<table class="stack"><thead><tr><th>Process</th><th>Allocation (A B C)</th><th>Max (A B C)</th></tr></thead><tbody>
<tr><td>P0</td><td>2 1 0</td><td>5 4 3</td></tr>
<tr><td>P1</td><td>1 1 1</td><td>3 2 2</td></tr>
<tr><td>P2</td><td>3 2 1</td><td>8 5 4</td></tr>
<tr><td>P3</td><td>1 1 0</td><td>4 3 3</td></tr>
<tr><td>P4</td><td>2 1 1</td><td>6 4 2</td></tr></tbody></table>
<p>المطلوب: A) Need matrix. B) تطبيق Banker's. C) هل النظام safe؟ وإذا نعم اكتبوا safe sequence.</p>
<div class="box sx"><b>سلايد 24: A) الـ Need Matrix (Need = Max − Allocation)</b><table class="stack"><thead><tr><th>Process</th><th>الحساب</th><th>Need (A B C)</th></tr></thead><tbody>
<tr><td>P0</td><td>(5−2, 4−1, 3−0)</td><td><b>3 3 3</b></td></tr>
<tr><td>P1</td><td>(3−1, 2−1, 2−1)</td><td><b>2 1 1</b></td></tr>
<tr><td>P2</td><td>(8−3, 5−2, 4−1)</td><td><b>5 3 3</b></td></tr>
<tr><td>P3</td><td>(4−1, 3−1, 3−0)</td><td><b>3 2 3</b></td></tr>
<tr><td>P4</td><td>(6−2, 4−1, 2−1)</td><td><b>4 3 1</b></td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 25: B) تنفيذ الخوارزمية</b>الشرط: الـ process تخلص إذا <b>Need ≤ Available</b>. إذا True: New Available = Available + Allocation حقها. إذا False: تنتظر في الطابور.
<table class="stack"><thead><tr><th>الخطوة</th><th>Process</th><th>Need ≤ Available؟</th><th>النتيجة</th><th>New Available</th></tr></thead><tbody>
<tr><td>1</td><td>P0</td><td>(3,3,3) ≤ (2,4,5)؟ A: 3 &gt; 2</td><td><b>False</b>، تنتظر</td><td>2 4 5</td></tr>
<tr><td>2</td><td>P1</td><td>(2,1,1) ≤ (2,4,5)</td><td><b>True</b>، P1 تخلص</td><td>2+1, 4+1, 5+1 = <b>3 5 6</b></td></tr>
<tr><td>3</td><td>P2</td><td>(5,3,3) ≤ (3,5,6)؟ A: 5 &gt; 3</td><td><b>False</b>، تنتظر</td><td>3 5 6</td></tr>
<tr><td>4</td><td>P3</td><td>(3,2,3) ≤ (3,5,6)</td><td><b>True</b>، P3 تخلص</td><td>3+1, 5+1, 6+0 = <b>4 6 6</b></td></tr>
<tr><td>5</td><td>P4</td><td>(4,3,1) ≤ (4,6,6)</td><td><b>True</b>، P4 تخلص</td><td>4+2, 6+1, 6+1 = <b>6 7 7</b></td></tr>
<tr><td>6</td><td>P0 (رجعنا له)</td><td>(3,3,3) ≤ (6,7,7)</td><td><b>True</b>، P0 تخلص</td><td>6+2, 7+1, 7+0 = <b>8 8 7</b></td></tr>
<tr><td>7</td><td>P2 (رجعنا له)</td><td>(5,3,3) ≤ (8,8,7)</td><td><b>True</b>، P2 تخلص</td><td>8+3, 8+2, 7+1 = <b>11 10 8</b></td></tr></tbody></table>
<b>C) النتيجة</b>: النظام <b>safe</b>، والـ safe sequence = <b>&lt;P1, P3, P4, P0, P2&gt;</b>.</div>
<div class="box img"><b>صورة سلايد 25</b>جدول ملون: الـ Need بالأحمر، عمود New Available بالأخضر، وجنب كل صف كلمة False بالأحمر أو "True, update Available, Px execute" بالأخضر. وعلى اليسار أسهم منحنية زرقا تنزل P0 و P2 لتحت الجدول (يعني رجعنا لهم في الآخر بعد ما انتظروا).</div>
<div class="box warn"><b>طريقة تتأكدون إن حلكم صح ✅</b>آخر Available لازم يساوي <b>مجموع الـ resources الكلي</b> في النظام = Available الأولي + مجموع عمود Allocation:<br>A: 2 + (2+1+3+1+2) = 2 + 9 = <b>11</b>، B: 4 + (1+1+2+1+1) = 4 + 6 = <b>10</b>، C: 5 + (0+1+1+0+1) = 5 + 3 = <b>8</b>. ✔ يطابق (11, 10, 8).<br>
• حسبت كل الترتيبات الممكنة بـ Python: فيه <b>10 safe sequences</b> صحيحة، <b>كلها تبدأ بـ P1</b> (لأنها الوحيدة اللي Need حقها ≤ (2,4,5) في البداية)، مثل &lt;P1, P3, P0, P2, P4&gt;. أي واحد منها صح في الامتحان، بس اكتبوا الجدول عشان يبين شغلكم. الأسهل تمشون بالترتيب مثل السلايد.</div>

<h2>17. Banker's مثال 2 (unsafe) <span class="sl">سلايد 26 إلى 28</span></h2>
<p><b>المعطى</b>: 3 processes (P0، P1، P2)، و 3 resource types. <b>Available = (A=1، B=1، C=1)</b>.</p>
<div class="box sx"><b>سلايد 27: A) الـ Need Matrix</b><table class="stack"><thead><tr><th>Process</th><th>Allocation</th><th>Max</th><th>الحساب</th><th>Need</th></tr></thead><tbody>
<tr><td>P0</td><td>2 1 1</td><td>5 4 3</td><td>(5−2, 4−1, 3−1)</td><td><b>3 3 2</b></td></tr>
<tr><td>P1</td><td>2 1 1</td><td>5 4 3</td><td>(5−2, 4−1, 3−1)</td><td><b>3 3 2</b></td></tr>
<tr><td>P2</td><td>1 2 1</td><td>4 4 3</td><td>(4−1, 4−2, 3−1)</td><td><b>3 2 2</b></td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 28: B) التنفيذ و C) الحكم</b><table class="stack"><thead><tr><th>Process</th><th>Need ≤ Available؟</th><th>النتيجة</th></tr></thead><tbody>
<tr><td>P0</td><td>(3,3,2) ≤ (1,1,1)؟ لا</td><td><b>False</b></td></tr>
<tr><td>P1</td><td>(3,3,2) ≤ (1,1,1)؟ لا</td><td><b>False</b></td></tr>
<tr><td>P2</td><td>(3,2,2) ≤ (1,1,1)؟ لا</td><td><b>False</b></td></tr></tbody></table>
ولا process تقدر تخلص، والـ Available ما بيزيد أبدا لأن ما حد يفك شي. النتيجة: <b>النظام ليس في safe state</b>، وما فيه safe sequence.</div>
<div class="box warn"><b>دقة في كلمة السلايد 28</b>السلايد يكتب "No, the system is not in a safe state, <b>deadlock</b>" (ومكتوبة deadlcok بغلط مطبعي). الأدق علميا: النظام في <b>unsafe state</b>، يعني <b>ممكن</b> يصير deadlock لو كل process طلبت الـ maximum حقها، بس الـ unsafe ليس نفسه deadlock أكيد (شوفوا صورة سلايد 21). في الامتحان اكتبوا: "Not safe (unsafe state): no process has Need ≤ Available, so no safe sequence exists; deadlock may occur."</div>

<h2>18. الخلاصة والمراجع <span class="sl">سلايد 29 و30</span></h2>
<ul><li>الـ deadlock = <b>حالة انتظار دائمة</b> بين processes.</li>
<li>يصير بسبب <b>التنافس على resources مشتركة ومحدودة</b>.</li>
<li>الشروط الأربعة اللازمة: <b>mutual exclusion، hold and wait، no preemption، circular wait</b>.</li>
<li>نتعامل معه بـ <b>Prevention</b>، <b>Detection &amp; Recovery</b>، <b>Avoidance</b>، أو <b>Ignore</b>.</li>
<li>التوزيع الصحيح للـ resources والجدولة يقللون الـ deadlocks.</li></ul>
<p>المراجع (سلايد 30): Silberschatz, Galvin &amp; Gagne, <i>Operating System Concepts</i> (10th ed., 2022)، و Stallings, <i>Operating Systems: Internals and Design Principles</i> (9th ed., 2018).</p>
<div class="box key"><b>قبل الامتحان: checklist سريع 🔸</b>1) الشروط الأربعة وكيف نكسر كل واحد (مع أمثلة DVD و Tape(1)/Disk(5)/Printer(12)). 2) الفرق بين Prevention و Avoidance و Detection. 3) RAG: اتجاه الأسهم وقاعدة الـ cycle (single vs multiple instances). 4) Banker's: Need = Max − Allocation، Need ≤ Available، New Available = Available + Allocation، وتأكدوا إن آخر Available = المجموع الكلي. 5) Safe ≠ unsafe ≠ deadlock.</div>
`,
defs:[
['Deadlock','A situation where processes wait for resources held by each other, so none of them can proceed.','3'],
['Resource type','A group of identical resource instances (e.g., CPU, memory, files, I/O devices).','4'],
['Resource instance','One identical unit of a resource type; any instance can satisfy a request for that type.','4'],
['Request / Use / Release','The normal sequence a process follows: request a resource (wait if unavailable), use it, then release it.','5'],
['Mutual Exclusion','Only one process can use a resource at a time; the resource is non-sharable.','6'],
['Hold and Wait','A process holds at least one resource while waiting for more resources held by other processes.','6'],
['No Preemption','Resources cannot be forcibly taken from a process; they must be released voluntarily.','6'],
['Circular Wait','A circular chain of processes where each waits for a resource held by the next one.','6'],
['Deadlock Prevention','Making sure at least one of the four necessary conditions can never hold.','7-10'],
['Deadlock Detection and Recovery','Allowing deadlock to happen, detecting it with an algorithm, then recovering from it.','7, 11'],
['Deadlock Avoidance','Using advance (a priori) knowledge of maximum needs to grant only requests that keep the system safe.','7, 21'],
['Ignore deadlock','Pretending deadlocks never occur (used by most general-purpose operating systems).','7'],
['Resource ordering','Giving each resource type a unique number and requesting resources only in increasing order to prevent circular wait.','10'],
['Process Termination','Recovery by aborting all deadlocked processes, or aborting them one by one until the deadlock is gone.','11'],
['Resource Preemption','Recovery by taking resources from processes and rolling them back to a safe state.','11'],
['Rollback','Returning a process to an earlier safe state after its resources are preempted.','11'],
['Starvation','A process waits indefinitely, e.g., because it is always chosen as the victim for preemption.','11'],
['Resource-Allocation Graph (RAG)','A directed graph of process and resource vertices showing which processes hold and request which resources.','12'],
['Request edge','A directed edge Pi to Rj meaning process Pi has requested an instance of resource Rj.','12-13'],
['Assignment edge','A directed edge Rj to Pi meaning an instance of resource Rj is allocated to process Pi.','12-13'],
['Cycle (in a RAG)','A closed path of edges; with single instances it means deadlock, with multiple instances only a possibility.','12'],
['Safe state','A state in which a safe sequence exists so all processes can finish.','21'],
['Safe sequence','An order of processes in which each can get its remaining needs from available plus released resources.','21'],
['Unsafe state','A state with no safe sequence; deadlock may occur but is not certain.','21'],
['Banker\'s Algorithm','A deadlock-avoidance algorithm for multiple resource instances that grants a request only if the system stays safe.','22'],
['Available','A vector of the number of free instances of each resource type.','22'],
['Max','A matrix of the maximum demand of each process for each resource type.','22'],
['Allocation','A matrix of the resources currently allocated to each process.','22'],
['Need','A matrix of the remaining resources each process requires: Need = Max - Allocation.','22'],
['New Available','After a process finishes: current Available + that process\'s Allocation.','25']],
quiz:[
['Which set lists the four necessary conditions for deadlock?',['Mutual exclusion, starvation, preemption, circular wait','Hold and wait, aging, no preemption, rollback','Mutual exclusion, hold and wait, no preemption, circular wait','Mutual exclusion, hold and wait, preemption, linear wait'],2,'سلايد 6. لازم الأربعة يتحققون بنفس الوقت.'],
['A process must request all resources it needs before it starts executing. Which condition does this break?',['Hold and wait','Mutual exclusion','No preemption','Circular wait'],0,'سلايد 9: مثال DVD و disk و printer.'],
['Resources are numbered Tape(1), Disk(5), Printer(12) and must be requested in increasing order. Which condition is prevented?',['Hold and wait','No preemption','Mutual exclusion','Circular wait'],3,'سلايد 10.'],
['Why can mutual exclusion not be fully prevented?',['Because the CPU is always shared','Because some resources, like printers, are non-sharable by nature','Because the OS cannot number resources','Because processes never release resources'],1,'سلايد 8: read-only file ينشارك، الـ printer لا.'],
['In a RAG, an edge from R2 to P1 means:',['P1 is requesting R2','R2 is waiting for P1','P1 has released R2','An instance of R2 is allocated to P1'],3,'سلايد 12: assignment edge.'],
['A RAG has a cycle and every resource type has exactly one instance. What can you conclude?',['There is no deadlock','Deadlock is only possible','There is definitely a deadlock','The graph is invalid'],2,'سلايد 12.'],
['A RAG has a cycle, but some resource types have several instances. What can you conclude?',['Deadlock is possible but not certain','Deadlock is certain','Deadlock is impossible','The system is always safe'],0,'سلايد 12 ومثال سلايد 16.'],
['Which deadlock method requires each process to declare its maximum resource needs in advance?',['Prevention','Avoidance','Detection and recovery','Ignoring deadlock'],1,'سلايد 7 و21.'],
['In Banker\'s Algorithm, Need is calculated as:',['Max + Allocation','Available - Allocation','Allocation - Max','Max - Allocation'],3,'سلايد 22.'],
['When a process finishes in Banker\'s Algorithm, the new Available equals:',['Available + Allocation','Available + Need','Available - Allocation','Max - Need'],0,'سلايد 25.'],
['In slide 23\'s example (Available = 2,4,5), which process is the first that can finish?',['P0','P2','P1','P4'],2,'Need P1 = (2,1,1) وهي الوحيدة اللي ≤ (2,4,5).'],
['What is the safe sequence found on slide 25?',['&lt;P0, P1, P2, P3, P4&gt;','&lt;P1, P3, P4, P0, P2&gt;','&lt;P1, P2, P3, P4, P0&gt;','&lt;P3, P1, P4, P2, P0&gt;'],1,'سلايد 25. آخر Available = (11,10,8).'],
['In slide 26\'s example, Available = (1,1,1) and no Need fits. The system is:',['Safe','Safe after P2 finishes','Not using Banker\'s','In an unsafe state'],3,'سلايد 28. unsafe يعني deadlock ممكن، ليس أكيد.'],
['Which recovery action rolls processes back to a safe state?',['Resource preemption','Process termination','Resource ordering','Mutual exclusion'],0,'سلايد 11. لازم نتجنب الـ starvation.'],
['Which statement about safe and unsafe states is correct?',['Every unsafe state is a deadlock','A safe state may contain a deadlock','Every deadlock is an unsafe state','Safe and unsafe mean the same'],2,'صورة سلايد 21: الـ deadlock داخل منطقة الـ unsafe.']],
sum:`<h3>Chapter 5: Deadlock</h3><ul>
<li>A deadlock is a permanent waiting state where concurrent processes each hold a resource and wait for one held by another. Processes use resources in the order request, use, release; resources are grouped into types with identical instances.</li>
<li>Deadlock needs all four conditions at once: mutual exclusion, hold and wait, no preemption, circular wait.</li>
<li>Four handling methods: prevention (break one condition), detection and recovery, avoidance (a priori maximum needs, stay in a safe state), and ignoring deadlock.</li>
<li>Prevention: share resources where possible; request all resources at once or only when holding none; let the OS preempt resources whose state can be saved; request resource types only in increasing order (e.g., Tape 1, Disk 5, Printer 12).</li>
<li>Recovery: terminate all deadlocked processes or one at a time, or preempt resources and roll processes back while avoiding starvation.</li>
<li>A resource-allocation graph has request edges (P to R) and assignment edges (R to P). No cycle means no deadlock; a cycle with single-instance resources means deadlock; with multiple instances it only means deadlock is possible.</li>
<li>Banker's Algorithm uses Available, Max, Allocation and Need = Max - Allocation. A process can finish when Need is at most Available, then Available grows by its Allocation. Example 1 is safe with sequence P1, P3, P4, P0, P2 (final Available 11,10,8); Example 2 is unsafe because no Need fits Available (1,1,1).</li></ul>`});
