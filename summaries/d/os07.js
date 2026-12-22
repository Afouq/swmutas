reg('os',{id:'c7',t:'Chapter 7: Storage Management',en:'Chapter 7: Storage Management',
src:'المصدر: سلايدات Chapter 7 (31 سلايد) من ملف Chapter 7 - Storage Management V2.1. الرسومات (الهارد ديسك، رسومات حركة الـ head، شجرة المجلدات، شاشات الـ terminal) قريتها من الصور ووصفتها بالكلام، وكل أرقام الـ disk scheduling تأكدت منها ببرنامج Python. صححت خطأ حسابي في سلايد 12 (SSTF المجموع الصحيح 236 ليس 245).',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2</span>
3 أجزاء: <b>7.1</b> Mass-Storage Structure (تركيب الـ magnetic disk، الـ disk scheduling بأربع خوارزميات FCFS و SSTF و SCAN و C-SCAN، والـ disk formatting) ← <b>7.2</b> File-System Interface (الـ file وصفاته attributes، الـ file operations، أنواع الملفات، والـ directory structure) ← <b>7.3</b> أوامر Linux لإدارة التخزين (mkdir, cd, rmdir, cat, rm, cp, mv, wc, head, tail).<br>
<b>Outcomes</b>: بعد الفصل لازم تقدرون: تشرحون أجزاء الـ hard disk (platter, track, sector, cylinder)، <b>تحلون مسائل disk scheduling وتحسبون total head movement</b>، تعرفون الـ file attributes والـ file operations، وتكتبون أوامر Linux تسوي مجلدات وملفات.<br>
أهم شي للامتحان في هذا الفصل هو <b>مسائل الـ disk scheduling</b>: سؤال حسابي شبه أكيد. حلوا كل مثال بيدكم قبل لا تشوفون الحل.</div>

<h1>الجزء 7.1: Mass-Storage Structure</h1>
<h2>1. الـ Magnetic Disks <span class="sl">سلايد 3</span></h2>
<ul><li><b>Magnetic disks</b> (الهارد ديسك العادي HDD) توفر <b>أغلب الـ secondary storage</b> في الكمبيوترات الحديثة.</li>
<li>الديسك فيه مجموعة <b>platters</b> (أقراص). كل <b>disk platter</b> شكله دائري مسطح مثل الـ CD.</li>
<li>الـ <b>two surfaces</b> (الوجهين) لكل platter مغطاة بمادة مغناطيسية.</li>
<li>الـ platters مركبة على محور يدور اسمه <b>spindle</b>، ولكل <b>surface</b> فيه <b>head</b> خاص فيه.</li>
<li>المعلومات تنحفظ بتسجيلها <b>مغناطيسيا</b> على الـ platters.</li></ul>
<div class="box ex"><b>مثال من الحياة 🔸</b>تخيلوا كومة صحون CD مركبة على عمود واحد يدور بسرعة، وعلى كل وجه من كل صحن فيه "قلم" صغير يقرا ويكتب. هذا بالضبط الـ hard disk: الصحون = platters، العمود = spindle، القلم = read-write head.</div>

<h2>2. Moving-head Disk Mechanism <span class="sl">سلايد 4</span></h2>
<div class="box img"><b>صورة سلايد 4 (رسمة الهارد ديسك من الداخل)</b>في النص عمود عمودي اسمه <b>spindle</b>، ومركب عليه 3 <b>platters</b> فوق بعض، وتحته سهم دائري مكتوب عليه <b>rotation</b> (الديسك يدور). على كل platter دائرة مرسومة اسمها <b>track t</b>، وجزء صغير ملون من الـ track اسمه <b>sector s</b>. خط منقط عمودي يمر بنفس الـ track في كل الـ platters ومكتوب عليه <b>cylinder c</b>. على اليمين عمود كبير اسمه <b>arm assembly</b> طالع منه أذرع (<b>arm</b>)، وفي طرف كل ذراع مربع صغير أسود هو الـ <b>read-write head</b>. كل الأذرع تتحرك مع بعض كوحدة وحدة.</div>

<h2>3. Disk Mechanism: الـ surface والـ track والـ cylinder والـ sector <span class="sl">سلايد 5</span></h2>
<table class="stack"><thead><tr><th>المصطلح</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Platter</b></td><td>القرص الواحد. الـ platter الواحد له <b>وجهين (two surfaces)</b>.</td></tr>
<tr><td><b>Track</b></td><td>كل surface مقسم لدوائر متحدة المركز (concentric circles)، كل دائرة اسمها track.</td></tr>
<tr><td><b>Cylinder</b></td><td>كل الـ tracks اللي <b>لها نفس نصف القطر (same radius)</b> في كل الـ platters مع بعض تشكل cylinder.</td></tr>
<tr><td><b>Sector</b></td><td>كل track مقسم لأجزاء اسمها sectors. الـ sector هو <b>أصغر جزء ينعنون (smallest addressable part)</b> في الديسك.</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>تخيلوا عمارة مواقف سيارات دائرية من عدة طوابق. كل طابق = surface. الحلقات الدائرية في الطابق = tracks. لو أخذتوا نفس الحلقة (نفس البعد عن النص) في كل الطوابق، يطلع لكم "أسطوانة" = cylinder. وكل موقف سيارة واحد في الحلقة = sector.</div>

<h2>4. Addressing: كيف نوصل لمكان معين في الديسك <span class="sl">سلايد 6</span></h2>
<p>المعلومة في الديسك لها <b>multi-part address</b> (عنوان من عدة أجزاء) فيه:</p>
<ul><li><b>Drive number</b> (رقم الديسك)</li><li><b>Cylinder number</b></li><li><b>Surface number</b> (يعني أي head)</li><li><b>Sector number</b></li></ul>
<p>الـ <b>heads كلها تتحرك مع بعض</b>، فهي دايما واقفة على cylinder واحد. عشان نوصل لـ sector معين:</p>
<ol><li>نحرك الـ heads للـ <b>cylinder</b> الصح (هذا الـ seek).</li><li>نشغل الـ <b>head</b> الصح (حسب رقم الـ surface).</li><li>ننتظر لين الـ <b>sector</b> المطلوب يلف ويجي تحت الـ head (هذا الـ rotational latency).</li></ol>

<h2>5. Access Time: الـ Seek Time والـ Rotational Latency <span class="sl">سلايد 7</span></h2>
<p>من مسؤوليات الـ OS إنه يستخدم الهاردوير <b>بكفاءة</b>. بالنسبة للديسك، يعني: <b>fast access time</b> و <b>large disk bandwidth</b>.</p>
<p>الـ <b>access time</b> في الـ magnetic disk له جزئين رئيسيين:</p>
<table class="stack"><thead><tr><th>الجزء</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Seek Time</b></td><td>الوقت اللي ياخذه الـ <b>disk arm</b> عشان يحرك الـ heads للـ <b>cylinder</b> اللي فيه الـ sector المطلوب.</td></tr>
<tr><td><b>Rotational Latency</b></td><td>الوقت الزيادة اللي ينتظره الديسك لين <b>يلف</b> ويجيب الـ sector المطلوب تحت الـ head.</td></tr></tbody></table>
<div class="box ex"><b>من الكتاب 📘</b>الـ <b>disk bandwidth</b> = مجموع البايتات المنقولة ÷ الوقت الكلي من أول طلب لين ما يخلص آخر نقل. لما نقلل حركة الـ head (seek)، يقل الوقت فيزيد الـ bandwidth.</div>
<div class="box ex"><b>مثال من الحياة 🔸</b>جهاز الأسطوانات القديم (gramophone): تحريك الإبرة للأغنية الصح = seek time. وبعد ما تحطون الإبرة، تنتظرون الأسطوانة تلف لين توصل بداية الأغنية = rotational latency.</div>

<h2>6. فكرة الـ Disk Scheduling <span class="sl">سلايد 8</span></h2>
<p>تخيلوا فيه <b>queue</b> (طابور) من <b>I/O requests</b> لنفس الديسك، كل طلب يبي cylinder معين. لو رتبنا الطلبات بطرق مختلفة (scheduling algorithms مختلفة)، يطلع لنا <b>head seek time مختلف</b>. هدفنا نقلل حركة الـ head.</p>
<p>الخوارزميات اللي في السلايدات:</p>
<ul><li>First Come-First Serve (<b>FCFS</b>)</li><li>Shortest Seek-Time First (<b>SSTF</b>)</li><li><b>SCAN</b></li><li><b>C-SCAN</b></li></ul>
<p>معايير التقييم (Criteria): <b>Seek time</b> (كم تتحرك الـ head)، و<b>Fairness</b> (وخصوصا هل فيه <b>starvation</b>، يعني طلب ينتظر للأبد).</p>
<div class="box key"><b>المثال الموحد في كل السلايدات 🔸</b>
<b>Request queue</b> (بترتيب الوصول): <b>98, 183, 37, 122, 14, 124, 65, 67</b><br>
<b>Initial head position</b>: <b>53</b><br>
الديسك فيه cylinders من <b>0 إلى 199</b> (واضح من الرسمة فوق كل مثال).<br>
<b>Head movement</b> لكل خطوة = |المكان الجديد − المكان الحالي| (نستخدم <b>absolute value</b> عشان الرقم ما يطلع سالب). والـ <b>Total head movement</b> = مجموع كل الخطوات، ووحدته <b>cylinders</b>.</div>
<div class="box warn"><b>ملاحظة على السلايدات 12 و14 و16</b>تحت العنوان مكتوب "Disk Head Movement (<b>FCFS Order</b>)" في أمثلة SSTF و SCAN و C-SCAN. هذا نسخ ولصق من سلايد FCFS. الترتيب في كل مثال هو ترتيب الخوارزمية نفسها، ليس FCFS.</div>

<h2>7. FCFS: First Come First Serve <span class="sl">سلايد 9</span></h2>
<p><b>كيف تشتغل</b>: أبسط خوارزمية. الطلبات تنخدم <b>بنفس ترتيب وصولها</b>. هي عادلة بطبيعتها (intrinsically fair) لأن الطلبات تنخدم بالتسلسل.</p>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>سهلة الفهم والتطبيق<br><b>Fair</b>: بترتيب الوصول<br><b>No starvation</b>: كل طلب بيوصله الدور أكيد</td><td>ما تعطي خدمة سريعة<br>ممكن تسبب حركة head كبيرة وما لها داعي<br><b>High total seek time</b><br>أداؤها سيئ لما الطلبات متفرقة (مثلا تنط من cylinder عالي لواحد واطي وترجع)</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>سواق باص مدرسة ياخذ الطلاب بترتيب اتصالهم: الأول في الخوض، الثاني في السيب، الثالث رجعة للخوض! عادل بس يضيع وايد بترول.</div>
<div class="box sx"><b>سلايد 10: FCFS Example 1</b>
الترتيب نفسه ترتيب الطابور: 53 ← 98 ← 183 ← 37 ← 122 ← 14 ← 124 ← 65 ← 67
<table class="stack"><thead><tr><th>Step</th><th>From</th><th>To</th><th>Head Movement</th></tr></thead><tbody>
<tr><td>1</td><td>53</td><td>98</td><td>|98−53| = 45</td></tr>
<tr><td>2</td><td>98</td><td>183</td><td>|183−98| = 85</td></tr>
<tr><td>3</td><td>183</td><td>37</td><td>|37−183| = 146</td></tr>
<tr><td>4</td><td>37</td><td>122</td><td>|122−37| = 85</td></tr>
<tr><td>5</td><td>122</td><td>14</td><td>|14−122| = 108</td></tr>
<tr><td>6</td><td>14</td><td>124</td><td>|124−14| = 110</td></tr>
<tr><td>7</td><td>124</td><td>65</td><td>|65−124| = 59</td></tr>
<tr><td>8</td><td>65</td><td>67</td><td>|67−65| = 2</td></tr>
<tr><td colspan="3"><b>Total Head Movement</b></td><td><b>640 cylinders</b></td></tr></tbody></table>
التحقق: 45+85+146+85+108+110+59+2 = <b>640</b> ✔</div>
<div class="box img"><b>صورة سلايد 10 (رسمة حركة الـ head)</b>فوق خط أرقام: 0, 14, 37, 53, 65, 67, 98, 122, 124, 183, 199. وتحته خط متعرج ينزل لتحت مع الوقت: يبدأ من 53، يروح يمين لـ 98 ثم 183، يرجع يسار بعيد لـ 37، يمين لـ 122، يسار لـ 14، يمين لـ 124، يسار لـ 65 ثم 67. شكله "زقزاق" كبير، وهذا اللي يوضح ليش FCFS فيها حركة وايد.</div>

<h2>8. SSTF: Shortest Seek-Time First <span class="sl">سلايد 11</span></h2>
<p><b>كيف تشتغل</b>: تختار الطلب <b>الأقرب لمكان الـ head الحالي</b>. لأن الـ seek time يزيد مع المسافة، SSTF تقلل حركة الـ head في كل خطوة. فكرتها تشبه <b>SJF (Shortest Job First)</b> في CPU scheduling.</p>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>أداء أحسن من FCFS<br>Seek time أقل<br>تخدم الطلبات القريبة بكفاءة</td><td>ممكن تسبب <b>starvation</b><br>الطلبات البعيدة عن الـ head ممكن تنتظر للأبد (wait indefinitely)<br>الـ starvation يزيد احتمالها كل ما كبر الطابور</td></tr></tbody></table>
<div class="box sx"><b>سلايد 12: SSTF Example 1 (كيف نختار في كل خطوة)</b>
<ul><li>من <b>53</b>: المسافات: 65←12، 67←14، 37←16، 14←39، 98←45، 122←69، 124←71، 183←130. الأقرب <b>65</b>.</li>
<li>من <b>65</b>: الأقرب <b>67</b> (مسافة 2).</li>
<li>من <b>67</b>: 37←30 و 98←31. الأقرب <b>37</b> (بفرق واحد بس!).</li>
<li>من <b>37</b>: 14←23 و 98←61. نروح <b>14</b>.</li>
<li>من <b>14</b>: ما بقى شي يسار، فنروح <b>98</b> ثم <b>122</b> ثم <b>124</b> ثم <b>183</b>.</li></ul>
<table class="stack"><thead><tr><th>Step</th><th>From</th><th>To</th><th>Head Movement</th></tr></thead><tbody>
<tr><td>1</td><td>53</td><td>65</td><td>|65−53| = 12</td></tr>
<tr><td>2</td><td>65</td><td>67</td><td>|67−65| = 2</td></tr>
<tr><td>3</td><td>67</td><td>37</td><td>|37−67| = <b>30</b></td></tr>
<tr><td>4</td><td>37</td><td>14</td><td>|14−37| = 23</td></tr>
<tr><td>5</td><td>14</td><td>98</td><td>|98−14| = 84</td></tr>
<tr><td>6</td><td>98</td><td>122</td><td>|122−98| = 24</td></tr>
<tr><td>7</td><td>122</td><td>124</td><td>|124−122| = 2</td></tr>
<tr><td>8</td><td>124</td><td>183</td><td>|183−124| = 59</td></tr>
<tr><td colspan="3"><b>Total Head Movement</b></td><td><b>236 cylinders</b></td></tr></tbody></table>
التحقق: 12+2+30+23+84+24+2+59 = <b>236</b> ✔</div>
<div class="box warn"><b>خطأ حسابي في سلايد 12 ⚠️</b>السلايد كاتب |37−67| = <b>39</b> والمجموع <b>245 cylinders</b>. الصحيح: 67−37 = <b>30</b>، والمجموع الصحيح <b>236 cylinders</b> (وهذا نفس الرقم اللي في كتاب Silberschatz). ودليل ثاني إن 39 غلط: لو المسافة لـ 37 كانت 39، كان 98 (مسافة 31) أقرب، و SSTF كانت بتروح لـ 98 ليس 37. في الامتحان اكتبوا <b>236</b>.</div>
<div class="box img"><b>صورة سلايد 12</b>نفس خط الأرقام 0 إلى 199. الخط يبدأ من 53، يروح شوي يمين لـ 65 و 67، يرجع يسار لـ 37 ثم 14، وبعدين يروح يمين مرة وحدة طويلة لـ 98 و 122 و 124 و 183. أقل تعرج بوايد من FCFS.</div>
<div class="box warn"><b>نصيحة 🔸</b>لو فيه تعادل (طلبين على نفس المسافة)، السلايدات ما حددت قاعدة. اكتبوا الافتراض اللي اخترتوه (مثلا نكمل بنفس اتجاه الحركة) عشان المصحح يفهم حلكم.</div>

<h2>9. SCAN (Elevator Algorithm) <span class="sl">سلايد 13</span></h2>
<p><b>كيف تشتغل</b>: الـ head يخدم الطلبات وهو يمشي <b>في اتجاه واحد</b>. لما يوصل <b>طرف الديسك (end of the disk)</b> يعكس الاتجاه. الطلبات تنخدم لما الـ head يمر فوق الـ cylinders حقها. الذراع يروح ويجي مثل <b>المصعد (elevator)</b>.</p>
<p><b>ليش اسمها Elevator Algorithm؟</b> المصعد يخدم الطلبات وهو طالع، يوصل آخر شي، ينزل ويخدم الباقي. كذا يغطي كل الـ cylinders بشكل منظم.</p>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>أحسن من FCFS<br>Starvation أقل من SSTF<br>Waiting time أكثر انتظام (more uniform)<br>كفؤة للطوابير الكبيرة</td><td>الطلبات اللي عند طرف الديسك ممكن تنتظر أطول<br>الـ head <b>دايما يروح لطرف الديسك</b> حتى لو ما فيه طلبات هناك<br>ليس دايما أقل حركة ممكنة</td></tr></tbody></table>
<div class="box sx"><b>سلايد 14: SCAN Example 1 (الاتجاه الأول نحو 0، يعني يسار/نازل)</b>
الطلبات الأصغر من 53 (بالترتيب النازل): 37، 14. بعدين نكمل لين <b>0</b> (طرف الديسك)، ونرجع نخدم الأكبر من 53 بالترتيب الطالع: 65، 67، 98، 122، 124، 183.
<table class="stack"><thead><tr><th>Step</th><th>From</th><th>To</th><th>Head Movement</th></tr></thead><tbody>
<tr><td>1</td><td>53</td><td>37</td><td>|37−53| = 16</td></tr>
<tr><td>2</td><td>37</td><td>14</td><td>|14−37| = 23</td></tr>
<tr><td>3</td><td>14</td><td>0</td><td>|0−14| = 14</td></tr>
<tr><td>4</td><td>0</td><td>65</td><td>|65−0| = 65</td></tr>
<tr><td>5</td><td>65</td><td>67</td><td>|67−65| = 2</td></tr>
<tr><td>6</td><td>67</td><td>98</td><td>|98−67| = 31</td></tr>
<tr><td>7</td><td>98</td><td>122</td><td>|122−98| = 24</td></tr>
<tr><td>8</td><td>122</td><td>124</td><td>|124−122| = 2</td></tr>
<tr><td>9</td><td>124</td><td>183</td><td>|183−124| = 59</td></tr>
<tr><td colspan="3"><b>Total Head Movement</b></td><td><b>236 cylinders</b></td></tr></tbody></table>
التحقق: 16+23+14+65+2+31+24+2+59 = <b>236</b> ✔. وبطريقة مختصرة: (53−0) + (183−0) = 53 + 183 = <b>236</b>.</div>
<div class="box img"><b>صورة سلايد 14</b>الخط يبدأ من 53 ويمشي يسار لـ 37 ثم 14 ثم يلمس <b>0</b> (طرف الديسك)، وبعدين يرجع يمين بخط واحد طويل يمر على 65، 67، 98، 122، 124 ويوقف عند 183. شكل حرف V مايل.</div>
<div class="box sx"><b>تمرين زيادة (ليس في السلايدات): نفس المثال بس الاتجاه نحو 199 (يمين/طالع)</b>
53 ← 65 ← 67 ← 98 ← 122 ← 124 ← 183 ← <b>199</b> ← 37 ← 14<br>
الحركة: 12 + 2 + 31 + 24 + 2 + 59 + 16 + 162 + 23 = <b>331 cylinders</b>.<br>
المختصر: (199−53) + (199−14) = 146 + 185 = <b>331</b>. شوفوا كيف الاتجاه الأول يغير الجواب، فلازم تقرون الاتجاه في السؤال زين.</div>

<h2>10. C-SCAN (Circular SCAN) <span class="sl">سلايد 15</span></h2>
<p><b>C-SCAN</b> نسخة معدلة (variant) من SCAN، مصممة تعطي <b>waiting time أكثر انتظام</b>. الـ head يخدم الطلبات وهو ماشي في <b>اتجاه واحد بس</b>.</p>
<ul><li>الـ head يمشي من طرف الديسك للطرف الثاني ويخدم الطلبات في الطريق.</li>
<li>لما يوصل الطرف: <b>يرجع فورا لبداية الديسك</b>، و<b>ما يخدم أي طلب وهو راجع</b>.</li>
<li>الـ cylinders تنعامل كأنها <b>circular list</b> (قائمة دائرية): بعد آخر cylinder يجي أول cylinder.</li></ul>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>Uniform wait time<br>أعدل من SCAN<br>مناسبة للضغط العالي على الديسك (heavy loads)</td><td>Overhead زيادة بسبب <b>return jump</b> (الرجعة)<br>في بعض الحالات total movement أكثر من SCAN</td></tr></tbody></table>
<div class="box sx"><b>سلايد 16: C-SCAN Example 1 (الاتجاه نحو الأرقام الأعلى، يمين/طالع)</b>
نخدم الأكبر من 53 بالترتيب الطالع: 65، 67، 98، 122، 124، 183، نكمل لين <b>199</b>، ننط لـ <b>0</b>، وبعدين نكمل طالع: 14، 37.
<table class="stack"><thead><tr><th>Step</th><th>From</th><th>To</th><th>Head Movement</th></tr></thead><tbody>
<tr><td>1</td><td>53</td><td>65</td><td>|65−53| = 12</td></tr>
<tr><td>2</td><td>65</td><td>67</td><td>|67−65| = 2</td></tr>
<tr><td>3</td><td>67</td><td>98</td><td>|98−67| = 31</td></tr>
<tr><td>4</td><td>98</td><td>122</td><td>|122−98| = 24</td></tr>
<tr><td>5</td><td>122</td><td>124</td><td>|124−122| = 2</td></tr>
<tr><td>6</td><td>124</td><td>183</td><td>|183−124| = 59</td></tr>
<tr><td>7</td><td>183</td><td>199</td><td>|199−183| = 16</td></tr>
<tr><td>8</td><td>199</td><td>0</td><td>|0−199| = 199 (الرجعة)</td></tr>
<tr><td>9</td><td>0</td><td>14</td><td>|14−0| = 14</td></tr>
<tr><td>10</td><td>14</td><td>37</td><td>|37−14| = 23</td></tr>
<tr><td colspan="3"><b>Total Head Movement</b></td><td><b>382 cylinders</b></td></tr></tbody></table>
التحقق: 12+2+31+24+2+59+16+199+14+23 = <b>382</b> ✔. المختصر: (199−53) + 199 + (37−0) = 146 + 199 + 37 = <b>382</b>.</div>
<div class="box img"><b>صورة سلايد 16</b>الخط يبدأ من 53 ويمشي يمين على 65، 67، 98، 122، 124، 183 لين يلمس <b>199</b>، بعدين فيه خط أفقي طويل يرجع لـ <b>0</b> (هذي الرجعة بدون خدمة)، ومن 0 يكمل يمين لـ 14 ثم 37.</div>
<div class="box warn"><b>انتبهوا: هل نحسب الرجعة؟ 🔸</b>السلايدات <b>تحسب</b> الرجعة 199 ← 0 (199 cylinder) ضمن المجموع، فالجواب 382. بعض الكتب ما تحسبها، وساعتها الجواب 382 − 199 = <b>183</b>. في امتحانكم امشوا على طريقة السلايدات (382) إلا إذا السؤال قال غير كذا.</div>

<h2>11. زيادة من الكتاب: LOOK و C-LOOK <span class="sl">ليس في السلايدات</span></h2>
<p>السلايدات ما فيها إلا 4 خوارزميات، بس كتاب Silberschatz (المرجع في سلايد 31) يذكر نسختين محسنتين. حطيناهم عشان لو جاكم سؤال عنهم:</p>
<ul><li><b>LOOK</b>: مثل SCAN، بس الـ head <b>ما يروح لطرف الديسك</b>. يوصل <b>آخر طلب</b> في الاتجاه ويرجع على طول.</li>
<li><b>C-LOOK</b>: مثل C-SCAN، بس يوصل آخر طلب في الاتجاه، ويرجع <b>لأول (أصغر) طلب</b> ليس لـ 0.</li></ul>
<div class="box sx"><b>LOOK على نفس المثال (الاتجاه نحو 0)</b>
53 ← 37 ← 14 ← 65 ← 67 ← 98 ← 122 ← 124 ← 183<br>
الحركة: 16 + 23 + 51 + 2 + 31 + 24 + 2 + 59 = <b>208 cylinders</b>.<br>
المختصر: (53−14) + (183−14) = 39 + 169 = <b>208</b>. أقل من SCAN (236) لأننا ما رحنا لـ 0 على الفاضي.</div>
<div class="box sx"><b>C-LOOK على نفس المثال (الاتجاه نحو الأعلى)</b>
53 ← 65 ← 67 ← 98 ← 122 ← 124 ← 183 ← (رجعة) 14 ← 37<br>
الحركة: 12 + 2 + 31 + 24 + 2 + 59 + 169 + 23 = <b>322 cylinders</b> (مع حساب الرجعة 183 ← 14 = 169).<br>
المختصر: (183−53) + (183−14) + (37−14) = 130 + 169 + 23 = <b>322</b>.</div>

<h2>12. مقارنة الخوارزميات <span class="sl">سلايد 17</span></h2>
<table class="stack"><thead><tr><th>Algorithm</th><th>Basic Idea</th><th>Head Movement Pattern</th><th>Performance</th><th>Fairness / Starvation</th><th>Key Advantage</th><th>Key Disadvantage</th></tr></thead><tbody>
<tr><td><b>FCFS</b></td><td>بترتيب الوصول</td><td>No fixed direction</td><td>Poor</td><td>Fair, no starvation</td><td>Simple and easy to implement</td><td>Very high seek time</td></tr>
<tr><td><b>SSTF</b></td><td>الأقرب للـ head</td><td>Variable</td><td>Better than FCFS</td><td>Starvation possible</td><td>Low average seek time</td><td>الطلبات البعيدة ممكن تنتظر للأبد</td></tr>
<tr><td><b>SCAN (Elevator)</b></td><td>اتجاه واحد، يعكس عند طرف الديسك</td><td>Bidirectional (to ends)</td><td>Good</td><td>Low starvation</td><td>Balanced performance</td><td>حركة ما لها داعي لأطراف الديسك</td></tr>
<tr><td><b>C-SCAN</b></td><td>اتجاه واحد، ينط للبداية</td><td>Unidirectional (circular)</td><td>Very good</td><td>More uniform</td><td>Uniform waiting time</td><td>Overhead بسبب return jump</td></tr></tbody></table>
<div class="box key"><b>نتائج المثال الموحد (queue 98, 183, 37, 122, 14, 124, 65, 67، head 53، disk 0 إلى 199)</b>
<table class="stack"><thead><tr><th>الخوارزمية</th><th>الاتجاه</th><th>Total head movement</th></tr></thead><tbody>
<tr><td>FCFS</td><td>-</td><td>640</td></tr>
<tr><td>SSTF</td><td>-</td><td>236 (السلايد غلط: 245)</td></tr>
<tr><td>SCAN</td><td>نحو 0</td><td>236</td></tr>
<tr><td>SCAN (تمرين زيادة)</td><td>نحو 199</td><td>331</td></tr>
<tr><td>C-SCAN</td><td>نحو 199، مع الرجعة</td><td>382 (بدون الرجعة 183)</td></tr>
<tr><td>LOOK (زيادة)</td><td>نحو 0</td><td>208</td></tr>
<tr><td>C-LOOK (زيادة)</td><td>نحو الأعلى، مع الرجعة</td><td>322</td></tr></tbody></table>
كل الأرقام تأكدنا منها ببرنامج Python صغير.</div>
<div class="box warn"><b>خطوات الحل في الامتحان 🔸</b>1) اكتبوا مكان البداية والاتجاه وحدود الديسك (0 و آخر cylinder). 2) لـ SCAN و C-SCAN و LOOK: قسموا الطلبات لقسمين (أصغر من الـ head وأكبر منه) ورتبوهم. 3) سووا جدول From / To / Movement. 4) اجمعوا، وتأكدوا بالطريقة المختصرة. 5) لا تنسون الوحدة: <b>cylinders</b>.</div>

<h2>13. Disk Formatting <span class="sl">سلايد 18</span></h2>
<table class="stack"><thead><tr><th>النوع</th><th>مين يسويه</th><th>إيش يسوي</th></tr></thead><tbody>
<tr><td><b>Low-level formatting</b> (physical formatting)</td><td>عادة <b>في المصنع</b></td><td>يقسم الديسك لـ <b>sectors</b>، ويعبي كل sector بـ data structure مبدئي: <b>header</b> و <b>trailer</b> فيهم معلومات يستخدمها الـ disk controller (مثل <b>sector number</b> و <b>ECC: error-correcting code</b>)، و<b>data area</b> (عادة <b>512 bytes</b>).</td></tr>
<tr><td><b>Partitioning</b></td><td>الـ <b>operating system</b></td><td>يقسم الديسك لأجزاء (partitions).</td></tr>
<tr><td><b>Logical formatting</b></td><td>الـ OS</td><td>يسوي <b>file system فاضي</b> على الـ partition.</td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 18 (شكل الـ sector)</b>مستطيل مقسوم 3 خانات: <b>Header (Sector No)</b> | <b>Data (512 bytes)</b> | <b>Trailer (ECC)</b>.</div>
<div class="box ex"><b>مثال من الحياة 🔸</b>دفتر جديد: المصنع يطبع الخطوط والصفحات المرقمة (low-level formatting). أنتم تقسمون الدفتر لمواد بفواصل (partitioning). وبعدين تكتبون فهرس فاضي في أول كل قسم (logical formatting = file system).</div>

<h1>الجزء 7.2: File System</h1>
<h2>14. الـ File System ومفهوم الـ File <span class="sl">سلايد 19</span></h2>
<ul><li>الكمبيوتر يخزن البيانات على وسائط فيزيائية مختلفة (magnetic disks, tapes, optical disks).</li>
<li>الـ OS يعطي <b>uniform logical view</b> (نظرة منطقية موحدة) للتخزين: يخفي التفاصيل الفيزيائية ويعرف وحدة تخزين منطقية اسمها <b>file</b>.</li>
<li>الـ OS يربط (map) الـ files بأجهزة التخزين الفيزيائية.</li>
<li>أجهزة التخزين <b>non-volatile</b>: البيانات تظل حتى لو انقطعت الكهربا.</li></ul>
<p><b>What is a File?</b></p>
<ul><li>الـ file = <b>named collection of related information</b> (مجموعة معلومات مترابطة لها اسم).</li>
<li>محفوظ في الـ <b>secondary storage</b>.</li>
<li>هو <b>أصغر وحدة للتخزين المنطقي (smallest unit of logical storage)</b>.</li>
<li>البيانات لازم تنحفظ <b>داخل file</b> (ما تقدرون تكتبون على الديسك إلا داخل ملف).</li></ul>
<p><b>محتوى الملف وأنواعه</b>: الملف ممكن يخزن <b>programs</b> (source, object, executable)، أو بيانات رقمية، نص، صور، صوت، records. ممكن يكون <b>free-form</b> (مثل text files) أو <b>rigidly formatted</b> (بتنسيق صارم). ومن الداخل الملف عبارة عن تسلسل من <b>bits, bytes, lines, أو records</b>.</p>
<div class="box warn"><b>انتبهوا 🔸</b>فيه فرق بين "أصغر جزء ينعنون في الديسك" = <b>sector</b> (فيزيائي، سلايد 5)، و"أصغر وحدة للتخزين المنطقي" = <b>file</b> (منطقي، سلايد 19). سؤال خلط مشهور.</div>

<h2>15. File Attributes <span class="sl">سلايد 20</span></h2>
<p>كل ملف توصفه مجموعة <b>attributes</b> (تختلف شوي من OS لثاني):</p>
<table class="stack"><thead><tr><th>Attribute</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Name</b></td><td>اسم رمزي يقراه الإنسان (human-readable)</td></tr>
<tr><td><b>Identifier</b></td><td>رقم داخلي <b>unique</b> يستخدمه النظام (الإنسان ما يشوفه عادة)</td></tr>
<tr><td><b>Type</b></td><td>نوع الملف (إذا النظام يدعم الأنواع)</td></tr>
<tr><td><b>Location</b></td><td><b>pointer</b> لمكان الملف الفيزيائي في الجهاز</td></tr>
<tr><td><b>Size</b></td><td>حجم الملف الحالي (وأحيانا الحد الأقصى)</td></tr>
<tr><td><b>Protection</b></td><td>صلاحيات الوصول: read, write, execute</td></tr>
<tr><td><b>Time &amp; User Info</b></td><td>تفاصيل الإنشاء، التعديل، وآخر وصول</td></tr></tbody></table>
<div class="box ex"><b>مثال 🔸</b>لما تسوون right-click على ملف في ويندوز وتختارون Properties، تشوفون أغلب هذي الـ attributes: الاسم، النوع (.docx)، المكان (Location)، الحجم، تاريخ الإنشاء والتعديل، وفي تبويب Security الصلاحيات.</div>

<h2>16. File Operations <span class="sl">سلايد 21</span></h2>
<p>الـ OS يعطي <b>system calls</b> لست عمليات أساسية على الملفات:</p>
<table class="stack"><thead><tr><th>Operation</th><th>إيش تسوي</th></tr></thead><tbody>
<tr><td><b>Create</b></td><td>تحجز مساحة للملف وتضيف له <b>directory entry</b></td></tr>
<tr><td><b>Write</b></td><td>تخزن بيانات عند مكان الملف الحالي وتحدث الـ <b>write pointer</b></td></tr>
<tr><td><b>Read</b></td><td>تنقل بيانات من الملف للذاكرة وتحدث الـ <b>read pointer</b></td></tr>
<tr><td><b>Reposition (Seek)</b></td><td>تحرك الـ file pointer لمكان معين، <b>بدون أي I/O</b></td></tr>
<tr><td><b>Delete</b></td><td>تمسح الملف وتحرر مساحته</td></tr>
<tr><td><b>Truncate</b></td><td>تمسح <b>محتوى</b> الملف بس <b>تخلي الـ attributes</b>، والحجم يصير صفر</td></tr></tbody></table>
<div class="box warn"><b>سؤال متوقع 🔸</b>الفرق بين <b>Delete</b> و <b>Truncate</b>: الـ Delete يشيل الملف كله (حتى الـ directory entry)، والـ Truncate يفضي المحتوى بس والملف يظل موجود بنفس الاسم والصلاحيات وحجمه 0. وانتبهوا إن <b>Seek</b> هنا (file seek) غير <b>seek time</b> حق الديسك: file seek ما فيه أي I/O.</div>

<h2>17. File Types و File Extensions <span class="sl">سلايد 22 و23</span></h2>
<p>الـ OS ممكن يتعرف على أنواع ملفات مختلفة ويدعمها. لما يعرف نوع الملف يقدر يتعامل معه صح، مثلا <b>يمنع طباعة أو تشغيل ملف بصيغة غلط</b>.</p>
<p>الطريقة المشهورة لمعرفة النوع هي الـ <b>file extension</b>: اسم الملف = <b>Name + Extension</b> بينهم نقطة. أمثلة: <code>resume.doc</code>، <code>Server.java</code>، <code>program.exe</code>. الامتداد يعتبر <b>hint</b> (تلميح) للتطبيقات وأحيانا للـ OS.</p>
<table class="stack"><thead><tr><th>النوع</th><th>Extensions</th></tr></thead><tbody>
<tr><td>Executable files</td><td>.exe, .com, .bat</td></tr>
<tr><td>Source code</td><td>.c, .java, .asm</td></tr>
<tr><td>Object files</td><td>.obj, .o</td></tr>
<tr><td>Text files</td><td>.txt, .doc</td></tr>
<tr><td>Libraries</td><td>.lib, .dll, .so</td></tr>
<tr><td>Archives</td><td>.zip, .tar</td></tr>
<tr><td>Multimedia</td><td>.mp3, .mp4, .avi</td></tr>
<tr><td>Print/View</td><td>.pdf, .jpg</td></tr></tbody></table>
<div class="box key"><b>حفظ 🔸</b>.dll (ويندوز) و .so (لينكس) كلهم <b>libraries</b>. و .obj و .o كلهم <b>object files</b> (ناتج الـ compiler قبل الـ linking). و .bat ملف تنفيذي (batch) في ويندوز.</div>

<h2>18. Directory Structure و الـ Volume <span class="sl">سلايد 24</span></h2>
<ul><li>الـ <b>directory</b> = مجموعة <b>file metadata</b> (معلومات عن الملفات).</li>
<li>يشتغل مثل <b>symbol table</b> يربط: <b>اسم الملف ← الـ attributes والمكان</b>.</li>
<li>عمليات الـ directory: <b>search, create, delete, list, rename, traverse</b>.</li>
<li>يخلي الوصول للملفات منظم وسريع.</li>
<li>الـ <b>volume</b> = وحدة تخزين منطقية فيها <b>file system</b>. ممكن تكون: <b>جزء من ديسك (partition)</b>، أو <b>ديسك كامل</b>، أو <b>عدة ديسكات مع بعض</b> (مثل <b>RAID</b>).</li></ul>
<p><b>العلاقة</b>: <b>Volume</b> ← فيه <b>File System</b> ← فيه <b>Directories</b> ← تدير <b>Files</b>.</p>
<div class="box img"><b>صورة سلايد 24 (A typical file-system organization)</b>على اليسار <b>disk 1</b> مقسوم لـ <b>partition A</b> و <b>partition B</b>، وكل partition فيه مربع <b>directory</b> فوق ومربع <b>files</b> تحت. على اليمين <b>partition C</b> وحدة ممتدة على ديسكين (<b>disk 2</b> و <b>disk 3</b>) وفيها directory واحد وfiles. يعني: ديسك واحد ممكن فيه أكثر من partition، و partition واحد ممكن يمتد على أكثر من ديسك.</div>
<div class="box ex"><b>مثال من الحياة 🔸</b>الـ volume = مكتبة الكلية، الـ file system = نظام الترتيب في المكتبة، الـ directory = الفهرس اللي يقول لكم كل كتاب وين مكانه، والـ files = الكتب نفسها.</div>
<div class="box warn"><b>ملاحظة ترقيم</b>أرقام العناوين في السلايدات مخربطة شوي (سلايد 20 مكتوب 7.2.1 File Attributes بينما سلايد 2 يقول 7.2.2، وسلايدات أنواع الملفات مكتوب عليها 7.2.3). المحتوى نفسه ما يتأثر.</div>

<h1>الجزء 7.3: أوامر Linux لإدارة التخزين</h1>
<h2>19. mkdir و cd <span class="sl">سلايد 25</span></h2>
<pre><code>$ mkdir dir1      # يسوي (create) مجلد اسمه dir1
$ cd dir1         # يدخل المجلد dir1 (change directory)
$ cd .            # يظل في المجلد الحالي (current directory)
$ cd ..           # يطلع للمجلد الأب (parent directory)</code></pre>
<p>الـ syntax: <code>mkdir dirname</code> و <code>cd dirname</code>. لازم <b>مسافة</b> بين <code>cd</code> و <code>..</code>.</p>
<div class="box warn"><b>أخطاء طباعة في سلايد 25</b>مثال mkdir مقطوع "<code>$ mkd</code>"، والمقصود مثلا <code>$ mkdir dir1</code>. ومكتوب "<code>$cd.</code>" لازم يكون <code>cd .</code> بمسافة. وفي آخر السطر كلمة "Mkdir" زايدة ما لها معنى (بقايا نسخ ولصق). نفس الشي في سلايد 26 ("cd") وسلايد 29 ("mkdir").</div>

<h2>20. rmdir و cat لإنشاء ملف <span class="sl">سلايد 26</span></h2>
<pre><code>$ rmdir dir1          # يمسح مجلد (remove directory)
$ cat &gt; fruits.txt    # يسوي ملف جديد ويكتب فيه اللي تكتبونه</code></pre>
<div class="box img"><b>صورة سلايد 26 (terminal)</b>
<pre><code>test@ubuntu:~$ cat &gt; fruits.txt
Mango
Apple
Orange
Banana
^Z
[3]+  Stopped                 cat &gt; fruits.txt</code></pre>
كتبوا 4 فواكه سطر سطر، وبعدين ضغطوا Ctrl+Z (يطلع <code>^Z</code>)، فطلعت رسالة <code>Stopped</code>.</div>
<div class="box warn"><b>Ctrl+Z أو Ctrl+D؟ ⚠️</b>السلايد يقول "Press Ctrl+z to save the file". في الحقيقة <b>Ctrl+Z يوقف البرنامج مؤقتا (suspend)</b>، وعشان كذا الـ terminal كتب <code>Stopped</code>. الأسطر اللي كتبتوها تنحفظ لأن cat يكتب كل سطر بعد Enter، بس البرنامج يظل موقوف في الخلفية. الطريقة الصحيحة لإنهاء الإدخال هي <b>Ctrl+D</b> (نهاية الإدخال EOF). في امتحان المادة إذا سألوا حسب السلايد قولوا Ctrl+Z، وفي اللاب جربوا Ctrl+D. والـ <code>rmdir</code> يمسح المجلد بس إذا كان <b>فاضي</b>.</div>

<h2>21. تمرين: سووا شجرة مجلدات <span class="sl">سلايد 27</span></h2>
<div class="box img"><b>صورة سلايد 27</b>مجلد فوق اسمه <b>IT</b>، طالع منه سهمين لمجلدين: <b>OS</b> (يسار) و <b>Security</b> (يمين). ومن OS سهم لملف اسمه <b>Kali.txt</b>.</div>
<div class="box sx"><b>الحل (من عندنا، السلايد ما فيه حل)</b>
<pre><code>$ mkdir IT
$ cd IT
$ mkdir OS
$ mkdir Security
$ cd OS
$ cat &gt; Kali.txt
(اكتبوا أي محتوى ثم Ctrl+D، أو Ctrl+Z حسب السلايد)
$ cd ..
$ cd ..</code></pre>
طريقة أقصر (زيادة): <code>mkdir -p IT/OS IT/Security</code> ثم <code>cat &gt; IT/OS/Kali.txt</code>. الخيار <code>-p</code> يسوي المجلدات الأب إذا ليس موجودة.</div>

<h2>22. cat لعرض ملف والإضافة عليه وترقيم الأسطر <span class="sl">سلايد 28</span></h2>
<table class="stack"><thead><tr><th>الأمر</th><th>إيش يسوي</th></tr></thead><tbody>
<tr><td><code>cat fruits.txt</code></td><td>يعرض محتوى الملف</td></tr>
<tr><td><code>cat &gt;&gt; fruits.txt</code></td><td><b>يضيف (append)</b> بيانات في آخر الملف بدون ما يمسح القديم</td></tr>
<tr><td><code>cat fruits.txt -b</code></td><td>يعرض الملف مع <b>أرقام الأسطر</b></td></tr></tbody></table>
<div class="box img"><b>صور سلايد 28 (3 شاشات terminal)</b>الأولى: <code>cat fruits.txt</code> يطلع Mango, Apple, Orange, Banana, Grape. الثانية: <code>cat &gt;&gt; fruits.txt</code> كتبوا Grape ثم <code>^Z</code> و <code>[4]+ Stopped</code>. الثالثة: <code>cat fruits.txt -b</code> يطلع 1 Mango، 2 Apple، 3 Orange، 4 Banana، 5 Grape.</div>
<div class="box warn"><b>الفرق بين &gt; و &gt;&gt; (مهم جدا) 🔸</b><code>&gt;</code> يسوي الملف من جديد، ولو الملف موجود <b>يمسح محتواه القديم</b>. <code>&gt;&gt;</code> <b>يضيف</b> في الآخر. ملاحظة ترتيب: الشاشة الأولى في السلايد فيها Grape قبل ما نضيفه في الشاشة الثانية، يعني الصور انأخذت بعد الإضافة.<br>ومعلومة زيادة: <code>-b</code> يرقم الأسطر <b>غير الفاضية</b> بس، و <code>-n</code> يرقم كل الأسطر. والمعتاد نكتب الخيار قبل اسم الملف: <code>cat -b fruits.txt</code> (الطريقتين تشتغل في Linux).</div>

<h2>23. rm و cp <span class="sl">سلايد 29</span></h2>
<pre><code>$ rm file1.txt               # يمسح ملف (remove)
$ cp fruits.txt file1.txt    # ينسخ fruits.txt لملف جديد اسمه file1.txt</code></pre>
<p>الـ syntax: <code>rm filename.txt</code> و <code>cp oldfile newfile</code>. بعد <code>cp</code> يصير عندكم ملفين: الأصلي والنسخة.</p>
<div class="box warn"><b>انتبهوا 🔸</b><code>rm</code> في Linux ما فيه Recycle Bin: الملف يروح نهائيا. و <code>rm</code> للملفات، <code>rmdir</code> للمجلدات الفاضية.</div>

<h2>24. mv و wc و head و tail <span class="sl">سلايد 30</span></h2>
<table class="stack"><thead><tr><th>الأمر</th><th>إيش يسوي</th><th>مثال</th></tr></thead><tbody>
<tr><td><code>mv</code> (rename)</td><td>يغير اسم الملف</td><td><code>mv file1.txt file44.txt</code></td></tr>
<tr><td><code>mv</code> (move)</td><td>ينقل ملف لمجلد ثاني</td><td><code>mv sample.txt dir3/.</code></td></tr>
<tr><td><code>wc</code></td><td>يحسب عدد الأسطر والكلمات والحروف في الملف (word count)</td><td><code>wc filename</code></td></tr>
<tr><td><code>head</code></td><td>يعرض <b>أول 10 أسطر</b></td><td><code>head fruits.txt</code></td></tr>
<tr><td><code>head -5</code></td><td>يعرض أول 5 أسطر</td><td><code>head -5 fruits.txt</code></td></tr>
<tr><td><code>tail</code></td><td>يعرض <b>آخر 10 أسطر</b></td><td><code>tail fruits.txt</code></td></tr>
<tr><td><code>tail -5</code></td><td>يعرض آخر 5 أسطر</td><td><code>tail -5 fruits.txt</code></td></tr></tbody></table>
<div class="box warn"><b>ملاحظات على سلايد 30</b>1) النص يقول "ننقل fruits.txt من dir2 لـ dir3" بس الأمر مكتوب فيه <code>sample.txt</code>. الفكرة وحدة: <code>mv اسم_الملف المجلد/</code>. 2) <code>dir3/.</code> يشتغل إذا dir3 <b>داخل</b> المجلد الحالي. لو dir2 و dir3 جنب بعض (نفس الأب)، الصحيح <code>mv fruits.txt ../dir3/</code>. 3) مكتوب "last five lines of science.txt" والمثال على fruits.txt، يعني نسخ ولصق. 4) <code>wc</code> يطلع 3 أرقام بالترتيب: lines ثم words ثم characters (بالضبط bytes) ثم اسم الملف. مثلا ملف الفواكه (5 أسطر): <code>5 5 32 fruits.txt</code>.</div>
<div class="box ex"><b>مثال 🔸</b><code>mv</code> مثل ما تشيلون الكتاب من رف وتحطونه في رف ثاني (يختفي من المكان الأول)، و <code>cp</code> مثل ما تصورون الكتاب نسخة (يظل الأصل).</div>

<h2>25. جدول مراجعة لكل الأوامر <span class="sl">سلايد 25 إلى 30</span></h2>
<table class="stack"><thead><tr><th>الأمر</th><th>الوظيفة</th></tr></thead><tbody>
<tr><td><code>mkdir</code></td><td>إنشاء مجلد</td></tr>
<tr><td><code>cd</code> / <code>cd ..</code></td><td>دخول مجلد / الرجوع للأب</td></tr>
<tr><td><code>rmdir</code></td><td>مسح مجلد (فاضي)</td></tr>
<tr><td><code>cat &gt; f</code></td><td>إنشاء ملف والكتابة فيه</td></tr>
<tr><td><code>cat f</code></td><td>عرض الملف</td></tr>
<tr><td><code>cat &gt;&gt; f</code></td><td>إضافة في آخر الملف</td></tr>
<tr><td><code>cat f -b</code></td><td>عرض مع أرقام الأسطر</td></tr>
<tr><td><code>rm</code></td><td>مسح ملف</td></tr>
<tr><td><code>cp</code></td><td>نسخ ملف</td></tr>
<tr><td><code>mv</code></td><td>إعادة تسمية أو نقل</td></tr>
<tr><td><code>wc</code></td><td>عد الأسطر والكلمات والحروف</td></tr>
<tr><td><code>head</code> / <code>tail</code></td><td>أول / آخر 10 أسطر (أو العدد بعد -)</td></tr></tbody></table>
<p>سلايد 31 فيه المرجع: كتاب <b>Operating System Concepts, 8th Edition</b> (Silberschatz, Galvin, Gagne).</p>
`,
defs:[
['Magnetic disk','The main secondary storage device; made of rotating platters coated with magnetic material.','3'],
['Platter','A flat circular disk inside a hard disk; each platter has two magnetic surfaces.','3, 5'],
['Spindle','The rotating shaft that holds the platters.','3-4'],
['Read-write head','The part at the tip of each arm that reads and writes one surface; all heads move together.','3-4, 6'],
['Track','One of the concentric circles on a platter surface.','5'],
['Cylinder','All tracks with the same radius across all platters.','5'],
['Sector','A part of a track; the smallest addressable part of the disk.','5'],
['Disk address','Drive number, cylinder number, surface number and sector number.','6'],
['Seek time','The time for the disk arm to move the heads to the cylinder containing the desired sector.','7'],
['Rotational latency','The additional time waiting for the disk to rotate the desired sector under the head.','7'],
['Disk bandwidth','Total bytes transferred divided by the total time from the first request to the end of the last transfer.','7 (book)'],
['Disk scheduling','Ordering the queue of disk I/O requests to reduce head movement (seek time).','8'],
['Total head movement','The sum of |next position - current position| over all moves, measured in cylinders.','10'],
['FCFS','First Come First Serve: serves disk requests in arrival order; fair, no starvation, high seek time.','9-10'],
['SSTF','Shortest Seek Time First: serves the request closest to the current head; low seek time but may cause starvation.','11-12'],
['Starvation','A request waiting indefinitely because other requests are always chosen first.','8, 11'],
['SCAN (elevator)','The head moves in one direction serving requests to the end of the disk, then reverses.','13-14'],
['C-SCAN','Circular SCAN: serves in one direction only, then jumps back to the start without serving; uniform wait time.','15-16'],
['LOOK / C-LOOK','Book variants of SCAN / C-SCAN that turn at the last request instead of the disk end.','book'],
['Low-level formatting','Done in the factory; creates sectors with a header, a 512-byte data area and a trailer (ECC).','18'],
['ECC','Error-correcting code stored in a sector trailer and used by the disk controller.','18'],
['Partitioning','Dividing a disk into parts; done by the operating system.','18'],
['Logical formatting','Creating an empty file system on a partition.','18'],
['File','A named collection of related information on secondary storage; the smallest unit of logical storage.','19'],
['File attributes','Name, identifier, type, location, size, protection, and time and user information.','20'],
['Identifier','A unique internal number the system uses for a file.','20'],
['File operations','Create, write, read, reposition (seek), delete and truncate, provided as system calls.','21'],
['Truncate','Erases file contents but keeps its attributes; the size becomes zero.','21'],
['File extension','The part of a file name after the dot that hints at the file type, e.g. .exe, .java.','22-23'],
['Directory','A collection of file metadata acting as a symbol table from file name to attributes and location.','24'],
['Volume','A logical storage unit containing a file system: a partition, a whole disk or several disks (RAID).','24'],
['mkdir / rmdir','Create a directory / remove an empty directory.','25-26'],
['cat','Creates (cat > f), displays (cat f) or appends to (cat >> f) a file.','26, 28'],
['mv','Renames a file or moves it to another directory.','30'],
['wc / head / tail','Count lines, words and characters / show the first 10 lines / show the last 10 lines.','30']],
quiz:[
['The smallest addressable part of a disk is the:',['Track','Cylinder','Sector','Platter'],2,'سلايد 5.'],
['All tracks with the same radius on all platters form a:',['Sector','Cylinder','Spindle','Partition'],1,'سلايد 5.'],
['The time for the disk arm to move the heads to the right cylinder is called:',['Rotational latency','Transfer time','Seek time','Bandwidth'],2,'سلايد 7.'],
['Queue 98, 183, 37, 122, 14, 124, 65, 67, head at 53. Total head movement with FCFS?',['640','236','382','245'],0,'سلايد 10: 45+85+146+85+108+110+59+2.'],
['Same queue, head at 53. The correct total head movement with SSTF is:',['245','236','208','640'],1,'سلايد 12 كاتب 245 بس |37−67| = 30 ليس 39، فالصحيح 236.'],
['With SSTF from head 53, which request is served first?',['37','67','65','98'],2,'سلايد 12: 65 أقرب (مسافة 12).'],
['Which algorithm may cause starvation?',['FCFS','C-SCAN','All of them equally','SSTF'],3,'سلايد 11.'],
['SCAN is also called the:',['Circular algorithm','Elevator algorithm','Greedy algorithm','Round robin algorithm'],1,'سلايد 13.'],
['Same queue, head 53, SCAN towards 0 on a 0-199 disk. Total head movement?',['236','208','331','382'],0,'سلايد 14: 53 + 183 = 236.'],
['In C-SCAN, what happens when the head reaches the end of the disk?',['It reverses and serves requests on the way back','It returns to the beginning without serving requests','It stops','It serves the closest request'],1,'سلايد 15.'],
['Low-level formatting is normally done by:',['The user','The operating system','The file system','The factory'],3,'سلايد 18.'],
['Which operation erases file contents but keeps the file and its attributes?',['Delete','Truncate','Reposition','Write'],1,'سلايد 21.'],
['Which file attribute is a unique internal number used by the system?',['Name','Type','Identifier','Location'],2,'سلايد 20.'],
['Which command appends text to the end of fruits.txt?',['cat &gt; fruits.txt','cat fruits.txt -b','cat &gt;&gt; fruits.txt','wc fruits.txt'],2,'سلايد 28.'],
['Which command shows the last five lines of a file?',['head -5 f','tail -5 f','wc -5 f','cat -5 f'],1,'سلايد 30.']],
sum:`<h3>Chapter 7: Storage Management</h3><ul>
<li>A magnetic disk has platters (two surfaces each) on a spindle; surfaces have tracks, tracks have sectors (smallest addressable unit), and same-radius tracks form a cylinder. Address = drive, cylinder, surface, sector.</li>
<li>Access time = seek time (move arm to cylinder) + rotational latency (wait for the sector). Disk scheduling orders requests to reduce head movement; criteria: seek time and fairness/starvation.</li>
<li>Example queue 98, 183, 37, 122, 14, 124, 65, 67, head 53, disk 0-199: FCFS 640, SSTF 236 (slide says 245, an arithmetic error), SCAN towards 0 236, C-SCAN up 382 including the 199-cylinder return. Book extras: LOOK towards 0 208, C-LOOK up 322.</li>
<li>FCFS is fair with no starvation but slow; SSTF is like SJF and may starve far requests; SCAN (elevator) reverses at disk ends; C-SCAN serves one direction and jumps back for uniform waiting time.</li>
<li>Low-level formatting (factory) makes sectors: header, 512-byte data, trailer with ECC. Partitioning and logical formatting (empty file system) are done by the OS.</li>
<li>A file is a named collection of related information, the smallest unit of logical storage. Attributes: name, identifier, type, location, size, protection, time/user info. Operations: create, write, read, reposition (seek), delete, truncate. Extensions hint at the type.</li>
<li>A directory maps file names to attributes and location. Volume contains a file system, which contains directories, which manage files.</li>
<li>Linux: mkdir, cd, cd .., rmdir, cat &gt; (create), cat (show), cat &gt;&gt; (append), cat -b (numbered), rm, cp, mv (rename/move), wc, head, tail (10 lines, or -N).</li></ul>`});
