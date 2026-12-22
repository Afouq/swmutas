reg('os',{id:'c4',t:'Chapter 4: CPU Scheduling',en:'Chapter 4: CPU Scheduling',
src:'المصدر: سلايدات Chapter 4: CPU Scheduling (43 سلايد). جداول الأسئلة والـ Gantt charts وجداول الحل كانت صور، قريتها من الصور وحسبت كل الأمثلة الـ 11 من جديد وتأكدت من كل رقم ببرنامج صغير.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2 إلى 4</span>
4 أجزاء: <b>4.1</b> مقدمة عن CPU Scheduling ← <b>4.2</b> معايير الجدولة Scheduling Criteria (AT, BT, CT, TAT, WT, Response Time, Throughput) ← <b>4.3</b> أنواع الجدولة: Preemptive و Non-preemptive ← <b>4.4</b> الخوارزميات الخمس: FCFS، SJF، Round Robin، SRTF، Priority (preemptive و non-preemptive) مع <b>11 مثال محلول</b>.<br>
<b>Objectives</b> <span class="sl">سلايد 2</span>: تفهمون فكرة CPU scheduling، تعرفون معايير الجدولة، وتفهمون كيف تشتغل الجدولة عن طريق مسائل حسابية (numerical problems).<br>
<b>Outcomes</b> <span class="sl">سلايد 3</span>: Outcome 1 = تشرحون شو هو نظام التشغيل وكيف يشتغل. Outcome 4 = تحللون كيف نظام التشغيل يدير الذاكرة (هذا مكتوب في السلايد كذا).<br>
هذا الفصل أغلبه <b>حل مسائل</b>: ترسمون Gantt chart وتحسبون CT و TAT و WT والمتوسطات. التعريفات مهمة، بس الدرجات الكبيرة في الحسابات، فحلوا كل مثال بيدكم قبل ما تشوفون الحل.</div>

<h1>الجزء 4.1: مقدمة عن CPU Scheduling</h1>
<h2>1. شو يعني CPU Scheduling؟ <span class="sl">سلايد 5</span></h2>
<p><b>CPU scheduling</b> = عملية يستخدمها نظام التشغيل (OS) عشان يقرر <b>أي task أو process ياخذ الـ CPU في وقت معين</b>. ليش مهمة؟ لأن الـ CPU (النواة الواحدة) يقدر يشتغل على task وحدة بس في نفس اللحظة، وعادة فيه tasks واجد تنتظر.</p>
<ul><li><b>Scheduling</b> = عملية اختيار الـ process اللي يخدمها الـ CPU أول.</li>
<li>في CPU scheduling، أكثر من process تكون محملة في الذاكرة (memory) بنفس الوقت. لما process تضطر تنتظر (مثلا تنتظر I/O)، الـ OS ياخذ منها الـ CPU ويعطيه process ثانية.</li>
<li>الوظيفة الرئيسية: إن كل ما صار الـ CPU فاضي (idle)، يكون الـ OS مختار على الأقل process وحدة من الجاهزين في الطابور (السلايد يسميه ready-to-use line، يعني <b>ready queue</b>).</li></ul>
<p><b>أهداف CPU scheduling:</b></p>
<ul><li><b>Maximize</b> الـ CPU utilization (نخلي الـ CPU شغال أكثر وقت ممكن).</li>
<li><b>Minimize</b> الـ response time والـ waiting time للـ processes.</li></ul>
<div class="box ex"><b>مثال من الحياة 🔸</b>تخيلوا كاشير واحد في سوبرماركت وقدامه طابور زباين. الكاشير = الـ CPU، والزباين = الـ processes، والطابور = الـ ready queue. سؤال الجدولة هو: <b>مين نخدم أول؟</b> اللي وصل أول؟ اللي عنده غرض واحد؟ كبار السن أول؟ كل جواب من هذي هو خوارزمية جدولة مختلفة، وهذا بالضبط اللي بندرسه في الفصل.</div>

<h1>الجزء 4.2: معايير الجدولة CPU Scheduling Criteria</h1>
<h2>2. المعايير والمصطلحات <span class="sl">سلايد 6</span></h2>
<p><b>CPU Scheduling Criteria</b> = المقاييس (parameters) اللي نستخدمها عشان نقيّم ونقارن خوارزميات الجدولة، والهدف نظام <b>efficient</b> و <b>fast</b> و <b>fair</b>.</p>
<ul><li>نبي <b>نكبّر (maximize)</b>: الـ CPU utilization والـ throughput.</li>
<li>نبي <b>نصغّر (minimize)</b>: الـ waiting time، الـ turnaround time، والـ response time.</li></ul>
<table class="stack"><thead><tr><th>المصطلح</th><th>المعنى</th><th>القانون / ملاحظة</th></tr></thead><tbody>
<tr><td><b>Arrival Time (AT)</b></td><td>الوقت اللي توصل فيه الـ process للـ ready queue</td><td>معطى في السؤال</td></tr>
<tr><td><b>Burst Time (BT)</b></td><td>الوقت اللي تحتاجه الـ process على الـ CPU عشان تخلص</td><td>معطى في السؤال</td></tr>
<tr><td><b>Completion Time (CT)</b></td><td>الوقت اللي تخلص فيه الـ process تنفيذها</td><td>نقراه من نهاية آخر مربع لها في الـ Gantt chart (بعض السلايدات تسميه Finish Time)</td></tr>
<tr><td><b>Turnaround Time (TAT)</b></td><td>الفرق بين وقت الانتهاء ووقت الوصول (الوقت الكلي من الوصول للانتهاء)</td><td><b>TAT = CT − AT</b></td></tr>
<tr><td><b>Waiting Time (WT)</b></td><td>المدة اللي قضتها الـ process في الـ ready queue تنتظر (لازم تكون أقل شي)</td><td><b>WT = TAT − BT</b></td></tr>
<tr><td><b>Response Time (RT)</b></td><td>الوقت من لحظة الوصول لين أول استجابة، يعني لين أول مرة تاخذ الـ CPU (لازم يكون أقل شي)</td><td>RT = (أول مرة تبدأ) − AT</td></tr>
<tr><td><b>Throughput</b></td><td>عدد الـ processes اللي تخلص في وحدة الزمن</td><td>كل ما زاد أحسن</td></tr></tbody></table>
<div class="box warn"><b>القانونين الذهبيين للامتحان 🔸</b><b>TAT = CT − AT</b> و <b>WT = TAT − BT</b> (يعني WT = CT − AT − BT). إذا كل الـ processes وصلت عند 0، يصير TAT = CT و WT = CT − BT. وإذا طلع عندكم WT سالب، أكيد فيه غلط في الـ Gantt chart.</div>
<div class="box ex"><b>مثال من الحياة 🔸</b>وصلتوا العيادة الساعة 8:00 (AT)، الدكتور شافكم 10 دقايق (BT)، وطلعتوا الساعة 8:40 (CT). يعني TAT = 40 دقيقة (كل الوقت في العيادة)، و WT = 40 − 10 = 30 دقيقة قعدتوها تنتظرون في الصالة.</div>

<h1>الجزء 4.3: أنواع خوارزميات الجدولة</h1>
<h2>3. Preemptive و Non-preemptive <span class="sl">سلايد 7</span></h2>
<table class="stack"><thead><tr><th>المقارنة</th><th>4.3.1 Preemptive</th><th>4.3.2 Non-preemptive</th></tr></thead><tbody>
<tr><td>الفكرة</td><td>الـ OS يقدر <b>يقاطع</b> الـ process الشغالة ويبدل لغيرها حسب معايير معينة</td><td><b>ما يقاطع</b> الـ process الشغالة؛ الـ CPU يتحول لغيرها بس لما تخلص</td></tr>
<tr><td>متى يتحول الـ CPU</td><td>قبل ما تخلص الـ process (preempt from a running process)</td><td>لما تنتهي (terminated) أو تحتاج I/O وتروح لـ waiting state</td></tr>
<tr><td>مين يقرر</td><td>الـ process <b>ما تترك</b> الـ CPU بإرادتها؛ الـ OS ياخذه منها</td><td>الـ process ماسكة الـ CPU لين تخلص أو تنتظر</td></tr>
<tr><td>أمثلة الفصل</td><td>Round Robin، SRTF، Priority (preemptive)</td><td>FCFS، SJF، Priority (non-preemptive)</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b><b>Non-preemptive</b> = حلاق ما يوقف عن الزبون اللي على الكرسي لين يخلص، حتى لو دخل واحد مستعجل. <b>Preemptive</b> = طوارئ المستشفى: إذا وصلت حالة أخطر، الدكتور يوقف عن الحالة البسيطة ويروح للخطيرة، وبعدين يرجع للأولى.</div>

<h1>الجزء 4.4: خوارزميات الجدولة</h1>
<h2>4. الخوارزميات الخمس <span class="sl">سلايد 8</span></h2>
<table class="stack"><thead><tr><th>الخوارزمية</th><th>النوع</th><th>تختار حسب</th></tr></thead><tbody>
<tr><td><b>First-Come, First-Served (FCFS)</b></td><td>Non-preemptive</td><td>أقدم وصول (AT)</td></tr>
<tr><td><b>Shortest Job Next (SJN) / Shortest Job First (SJF)</b></td><td>Non-preemptive</td><td>أقصر BT</td></tr>
<tr><td><b>Round Robin (RR)</b></td><td>Preemptive</td><td>الدور، كل واحد ياخذ time quantum</td></tr>
<tr><td><b>Shortest Remaining Time First (SRTF)</b></td><td>Preemptive (النسخة preemptive من SJF)</td><td>أقصر وقت متبقي (remaining time)</td></tr>
<tr><td><b>Priority Scheduling</b></td><td>Preemptive <b>أو</b> Non-preemptive</td><td>أعلى أولوية (priority)</td></tr></tbody></table>

<h2>5. طريقة حل أي مسألة جدولة (خطوات ثابتة) 🔸</h2>
<ol><li>اكتبوا جدول الـ processes (AT و BT وإذا فيه priority).</li>
<li>ابدأوا من الزمن 0 (أو من أول AT). عند كل نقطة قرار اسألوا: <b>مين وصل لين الحين؟</b> ومن بين الواصلين مين تختاره الخوارزمية؟</li>
<li>ارسموا الـ <b>Gantt chart</b>: مستطيلات متتالية فيها اسم الـ process، وتحتها الأوقات. إذا ما فيه أحد واصل، الـ CPU يكون <b>idle</b>.</li>
<li>CT = نهاية آخر مربع لكل process.</li>
<li>TAT = CT − AT، و WT = TAT − BT.</li>
<li>المتوسط = المجموع ÷ عدد الـ processes.</li>
<li>تأكدوا: آخر رقم في الـ Gantt chart = أول AT + مجموع كل الـ BT + أي وقت idle.</li></ol>

<h2>6. 4.4.1 First-Come, First-Served (FCFS) <span class="sl">سلايد 9</span></h2>
<p><b>Definition</b>: FCFS أبسط خوارزمية جدولة. الـ process اللي توصل الـ ready queue <b>أول</b> تتنفذ أول. تمشي على مبدأ <b>FIFO (First In, First Out)</b>، مثل طابور شباك التذاكر.</p>
<p><b>How FCFS works:</b></p>
<ul><li>نحافظ على ready queue بترتيب FIFO.</li>
<li>لما توصل process، تنحط في <b>آخر</b> الطابور.</li>
<li>الـ CPU يختار الـ process اللي في <b>أول</b> الطابور.</li>
<li>الـ process المختارة تشتغل لين تخلص (non-preemptive).</li>
<li>بعدها الـ CPU ياخذ اللي بعدها في الطابور.</li></ul>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>سهلة في التطبيق (simple to implement)</td><td><b>Convoy effect</b>: process طويلة وحدة تأخر كل اللي وراها</td></tr>
<tr><td><b>No starvation</b>: كل process بتتنفذ في النهاية</td><td>متوسط waiting time سيء إذا الـ burst times مختلفة واجد</td></tr>
<tr><td>Fair: كل واحد ياخذ فرصته حسب ترتيب الوصول</td><td>Non-preemptive، فما تناسب الـ time-sharing systems</td></tr>
<tr><td>Low overhead في إدارة الـ ready queue</td><td></td></tr></tbody></table>
<div class="box ex"><b>مثال على Convoy effect 🔸</b>في محطة بترول فيها مضخة وحدة، أول سيارة شاحنة كبيرة تعبي 20 دقيقة، ووراها 5 سيارات صغيرة كل وحدة تحتاج دقيقتين بس. في FCFS كلهم ينتظرون الشاحنة. هذا هو الـ convoy effect: "قافلة" ورا واحد بطيء.</div>

<h2>7. تطبيقات FCFS <span class="sl">سلايد 10</span></h2>
<table class="stack"><thead><tr><th>التطبيق</th><th>كيف تنطبق FCFS</th></tr></thead><tbody>
<tr><td><b>Print Queue Management</b></td><td>أكثر من مستخدم يرسلون print jobs لطابعة مشتركة؛ تنطبع بترتيب الوصول بغض النظر عن الحجم أو الاستعجال.</td></tr>
<tr><td><b>Disk Scheduling</b></td><td>إذا Process X طلبت القرص قبل Process Y، تنخدم X أول حتى لو طلب Y أسرع أو أصغر.</td></tr>
<tr><td><b>Process Scheduling in Batch Systems</b></td><td>في الأنظمة القديمة (batch)، jobs انرسلت 9:00 و 9:05 و 9:10 تتنفذ بنفس الترتيب حتى لو الأخيرة أقصر.</td></tr>
<tr><td><b>CPU Scheduling in Simple Systems</b></td><td>في الأنظمة البسيطة أو التعليمية، كل process تخلص قبل ما تبدأ اللي بعدها.</td></tr>
<tr><td><b>Network Packet Handling</b></td><td>الـ routers أو الـ switches ممكن تمرر الـ packets بترتيب الوصول بغض النظر عن الحجم أو الأولوية.</td></tr></tbody></table>

<h2>8. FCFS مثال 1 <span class="sl">سلايد 11 و12</span></h2>
<div class="box sx"><b>سلايد 11: السؤال</b>أوجدوا CT و TAT و WT ومتوسط TAT ومتوسط WT:
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th></tr></thead><tbody><tr><td>P1</td><td>2</td><td>2</td></tr><tr><td>P2</td><td>5</td><td>6</td></tr><tr><td>P3</td><td>0</td><td>4</td></tr><tr><td>P4</td><td>0</td><td>7</td></tr><tr><td>P5</td><td>7</td><td>4</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 12: الحل خطوة بخطوة</b><ul>
<li>عند 0 وصلوا <b>P3 و P4 مع بعض</b> (AT = 0). تعادل، فناخذ الأصغر رقما: <b>P3</b> من 0 إلى 4.</li>
<li>بعدها P4 (وصل 0) من 4 إلى 11.</li>
<li>بعدها P1 (وصل 2) من 11 إلى 13، ثم P2 (وصل 5) من 13 إلى 19، ثم P5 (وصل 7) من 19 إلى 23.</li></ul>
<b>Gantt chart:</b>
<pre><code>|   P3   |      P4      | P1 |     P2     |   P5   |
0        4              11   13           19       23</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>P1</td><td>2</td><td>2</td><td>13</td><td>13 − 2 = 11</td><td>11 − 2 = 9</td></tr>
<tr><td>P2</td><td>5</td><td>6</td><td>19</td><td>19 − 5 = 14</td><td>14 − 6 = 8</td></tr>
<tr><td>P3</td><td>0</td><td>4</td><td>4</td><td>4 − 0 = 4</td><td>4 − 4 = 0</td></tr>
<tr><td>P4</td><td>0</td><td>7</td><td>11</td><td>11 − 0 = 11</td><td>11 − 7 = 4</td></tr>
<tr><td>P5</td><td>7</td><td>4</td><td>23</td><td>23 − 7 = 16</td><td>16 − 4 = 12</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (11+14+4+11+16) / 5 = 56/5 = <b>11.2</b><br><b>Average WT</b> = (9+8+0+4+12) / 5 = 33/5 = <b>6.6</b></p>
نفس أرقام السلايد بالضبط (11.2 و 6.6 ms) ✔.</div>
<div class="box warn"><b>انتبهوا للترتيب 🔸</b>الجدول مكتوب P1, P2, P3... بس هذا ليس ترتيب التنفيذ! في FCFS نرتب حسب <b>AT</b> ليس حسب رقم الـ process. أكثر غلط يصير: يبدون بـ P1 لأنه أول سطر.</div>

<h2>9. FCFS مثال 2 (فيه CPU idle) <span class="sl">سلايد 13 و14</span></h2>
<div class="box sx"><b>سلايد 13: السؤال</b>
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th></tr></thead><tbody><tr><td>P1</td><td>2</td><td>2</td></tr><tr><td>P2</td><td>0</td><td>1</td></tr><tr><td>P3</td><td>2</td><td>3</td></tr><tr><td>P4</td><td>3</td><td>5</td></tr><tr><td>P5</td><td>4</td><td>5</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 14: الحل خطوة بخطوة</b><ul>
<li>عند 0 ما فيه إلا <b>P2</b>: يشتغل من 0 إلى 1.</li>
<li>عند 1 ما فيه أحد واصل (P1 و P3 يوصلون عند 2)، فالـ CPU يكون <b>idle من 1 إلى 2</b>.</li>
<li>عند 2 وصلوا P1 و P3 مع بعض: تعادل، فناخذ P1 (2 إلى 4) ثم P3 (4 إلى 7).</li>
<li>بعدها P4 (وصل 3) من 7 إلى 12، ثم P5 (وصل 4) من 12 إلى 17.</li></ul>
<pre><code>| P2 | idle | P1 |  P3  |    P4    |    P5    |
0    1      2    4      7          12         17</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>P1</td><td>2</td><td>2</td><td>4</td><td>4 − 2 = 2</td><td>2 − 2 = 0</td></tr>
<tr><td>P2</td><td>0</td><td>1</td><td>1</td><td>1 − 0 = 1</td><td>1 − 1 = 0</td></tr>
<tr><td>P3</td><td>2</td><td>3</td><td>7</td><td>7 − 2 = 5</td><td>5 − 3 = 2</td></tr>
<tr><td>P4</td><td>3</td><td>5</td><td>12</td><td>12 − 3 = 9</td><td>9 − 5 = 4</td></tr>
<tr><td>P5</td><td>4</td><td>5</td><td>17</td><td>17 − 4 = 13</td><td>13 − 5 = 8</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (2+1+5+9+13) / 5 = 30/5 = <b>6</b><br><b>Average WT</b> = (0+0+2+4+8) / 5 = 14/5 = <b>2.8</b></p>
نفس أرقام السلايد (6 و 2.8 ms) ✔.</div>
<div class="box img"><b>صورة سلايد 14 (Gantt chart)</b>بعد مربع P2 فيه مربع صغير <b>أسود</b> بين 1 و 2 وفوقه سهم مكتوب <b>Idle CPU</b>. يعني الـ CPU فاضي لأن ما فيه process واصلة. وقت الـ idle <b>ما ينحسب</b> في waiting time حق أحد، بس يأخر الـ CT.</div>

<h2>10. 4.4.2 Shortest Job First (SJF) / Shortest Job Next (SJN) <span class="sl">سلايد 15</span></h2>
<p><b>Definition</b>: SJF خوارزمية جدولة تختار من الـ ready queue الـ process اللي عندها <b>أصغر burst time</b> (execution time).</p>
<p><b>How SJF works:</b></p>
<ul><li>نحتفظ بقائمة كل الـ processes مع الـ burst times حقها.</li>
<li>من بين الـ processes <b>الجاهزة (الواصلة)</b> نختار اللي عندها أقصر CPU burst.</li>
<li>إذا اثنين نفس الـ burst time، نكسر التعادل بالـ arrival time (اللي وصل أول).</li>
<li>ننفذ المختارة (لين تخلص، لأنها non-preemptive).</li>
<li>نكرر لين تخلص كل الـ processes.</li></ul>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>تعطي <b>أقل average waiting time</b></td><td><b>Starvation</b>: الـ processes الطويلة ممكن ما تاخذ الـ CPU أبدا إذا ظلت توصل processes قصيرة. الحل: <b>ageing</b></td></tr>
<tr><td>CPU utilization أحسن مقارنة بـ FCFS (حسب السلايد)</td><td>ما تناسب الـ interactive systems</td></tr>
<tr><td>تناسب الـ batch systems اللي نقدر نتوقع فيها الـ burst times</td><td>التعقيد يزيد في النسخة preemptive بسبب كثرة الـ context switching</td></tr>
<tr><td></td><td>تحتاج نعرف الـ burst time مسبقا، وهذا صعب نتوقعه بدقة</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>في المطبعة اللي جنب الكلية، الموظف يخلص طلبات "ورقة وحدة" قبل طلب "طباعة كتاب 200 صفحة". أغلب الطلاب يطلعون بسرعة (متوسط الانتظار يقل)، بس صاحب الكتاب ممكن ينتظر وايد إذا ظلوا يجون ناس بطلبات صغيرة، وهذا هو الـ starvation.</div>

<h2>11. تطبيقات SJF <span class="sl">سلايد 16</span></h2>
<table class="stack"><thead><tr><th>التطبيق</th><th>كيف تنطبق SJF</th></tr></thead><tbody>
<tr><td><b>File Download Manager</b></td><td>المتصفح يعطي أولوية للملفات الصغيرة قبل الكبيرة؛ التحميلات القصيرة تخلص بسرعة ويقل متوسط الانتظار.</td></tr>
<tr><td><b>Print Queue with Mixed Document Sizes</b></td><td>الطابعة تطبع الأوراق القليلة (ملاحظات صفحة وحدة) قبل التقارير الطويلة (50 صفحة)، فأغلب المستخدمين ياخذون response time أقصر.</td></tr>
<tr><td><b>CPU Scheduling for Processes</b></td><td>الـ OS ينفذ أول الـ process اللي تحتاج أقل CPU time، فيقل متوسط الانتظار للكل.</td></tr>
<tr><td><b>Video Rendering Tasks</b></td><td>برنامج المونتاج يرندر المقاطع القصيرة (30 ثانية) قبل الطويلة (ساعة)، لأن المستخدم يبي preview سريع.</td></tr>
<tr><td><b>Cloud Service Requests</b></td><td>السيرفر السحابي يخلص الطلبات الخفيفة (حسابات بسيطة) قبل الثقيلة (تدريب machine learning model)، فيزيد الـ throughput ويقل الانتظار.</td></tr></tbody></table>

<h2>12. SJF مثال 1 <span class="sl">سلايد 17 و18</span></h2>
<div class="box sx"><b>سلايد 17: السؤال</b>
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th></tr></thead><tbody><tr><td>A</td><td>2</td><td>6</td></tr><tr><td>B</td><td>5</td><td>2</td></tr><tr><td>C</td><td>1</td><td>8</td></tr><tr><td>D</td><td>0</td><td>3</td></tr><tr><td>E</td><td>4</td><td>4</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 18: الحل خطوة بخطوة</b><ul>
<li>عند 0 ما فيه إلا <b>D</b> (BT 3): يشتغل 0 إلى 3.</li>
<li>عند 3 الواصلين: C (BT 8، وصل 1) و A (BT 6، وصل 2). الأقصر <b>A</b>: من 3 إلى 9.</li>
<li>خلال تشغيل A وصل E (عند 4) و B (عند 5) وهم أقصر، بس SJF <b>non-preemptive</b> فـ A يكمل.</li>
<li>عند 9 الواصلين: C (8)، E (4)، B (2). الأقصر <b>B</b>: 9 إلى 11، ثم <b>E</b>: 11 إلى 15، ثم <b>C</b>: 15 إلى 23.</li></ul>
<pre><code>|  D   |     A      | B  |   E    |       C        |
0      3            9    11       15               23</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>2</td><td>6</td><td>9</td><td>9 − 2 = 7</td><td>7 − 6 = 1</td></tr>
<tr><td>B</td><td>5</td><td>2</td><td>11</td><td>11 − 5 = 6</td><td>6 − 2 = 4</td></tr>
<tr><td>C</td><td>1</td><td>8</td><td>23</td><td>23 − 1 = 22</td><td>22 − 8 = 14</td></tr>
<tr><td>D</td><td>0</td><td>3</td><td>3</td><td>3 − 0 = 3</td><td>3 − 3 = 0</td></tr>
<tr><td>E</td><td>4</td><td>4</td><td>15</td><td>15 − 4 = 11</td><td>11 − 4 = 7</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (7+6+22+3+11) / 5 = 49/5 = <b>9.8</b><br><b>Average WT</b> = (1+4+14+0+7) / 5 = 26/5 = <b>5.2</b></p>
نفس أرقام السلايد (9.8 و 5.2) ✔. لاحظوا إن C وصلت بدري (عند 1) بس انتظرت 14 لأنها الأطول: هذا طعم بسيط من الـ starvation.</div>

<h2>13. SJF مثال 2 <span class="sl">سلايد 19 و20</span></h2>
<div class="box sx"><b>سلايد 19: السؤال</b>
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th></tr></thead><tbody><tr><td>A</td><td>3</td><td>6</td></tr><tr><td>B</td><td>0</td><td>3</td></tr><tr><td>C</td><td>2</td><td>2</td></tr><tr><td>D</td><td>1</td><td>5</td></tr><tr><td>E</td><td>4</td><td>4</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 20: الحل خطوة بخطوة</b><ul>
<li>عند 0 ما فيه إلا <b>B</b>: 0 إلى 3.</li>
<li>عند 3 الواصلين: D (5)، C (2)، A (6). الأقصر <b>C</b>: 3 إلى 5.</li>
<li>عند 5 الواصلين: D (5)، A (6)، E (4، وصل 4). الأقصر <b>E</b>: 5 إلى 9.</li>
<li>عند 9: D (5) و A (6). <b>D</b>: 9 إلى 14، ثم <b>A</b>: 14 إلى 20.</li></ul>
<pre><code>|  B   | C  |   E    |    D     |     A      |
0      3    5        9          14           20</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>3</td><td>6</td><td>20</td><td>20 − 3 = 17</td><td>17 − 6 = 11</td></tr>
<tr><td>B</td><td>0</td><td>3</td><td>3</td><td>3 − 0 = 3</td><td>3 − 3 = 0</td></tr>
<tr><td>C</td><td>2</td><td>2</td><td>5</td><td>5 − 2 = 3</td><td>3 − 2 = 1</td></tr>
<tr><td>D</td><td>1</td><td>5</td><td>14</td><td>14 − 1 = 13</td><td>13 − 5 = 8</td></tr>
<tr><td>E</td><td>4</td><td>4</td><td>9</td><td>9 − 4 = 5</td><td>5 − 4 = 1</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (17+3+3+13+5) / 5 = 41/5 = <b>8.2</b><br><b>Average WT</b> = (11+0+1+8+1) / 5 = 21/5 = <b>4.2</b></p>
نفس أرقام السلايد (8.2 و 4.2) ✔.</div>

<h2>14. 4.4.3 Round Robin (RR) <span class="sl">سلايد 21</span></h2>
<p><b>Definition</b>: كل process تاخذ شريحة وقت ثابتة اسمها <b>time quantum (q)</b> أو time slice، والـ processes تتنفذ بشكل دوري (cyclic order)، كأنهم ياخذون أدوار.</p>
<ul><li>إذا الـ process ما خلصت خلال الـ quantum، تنقطع (<b>preempted</b>) وترجع <b>آخر</b> الـ ready queue، والـ CPU يروح للي بعدها.</li>
<li>الـ processes محفوظة في <b>circular queue</b> وتنجدول بترتيب FCFS.</li></ul>
<p><b>How RR works:</b></p>
<ol><li>نحط كل الـ processes في الـ ready queue بترتيب الوصول.</li>
<li>نعطي الـ CPU لأول process لمدة تساوي الـ time quantum (q).</li>
<li>إذا خلصت داخل الـ quantum، تطلع من الطابور (وتترك الـ CPU فورا، ما تكمل الـ quantum).</li>
<li>إذا ما خلصت، ترجع آخر الطابور مع الـ remaining burst time حقها.</li>
<li>نكرر لين يخلص الكل.</li></ol>
<p><b>Key features:</b> <b>Fairness</b> (كل process تاخذ نفس الوقت)، <b>Responsiveness</b> (مثالية للـ time-sharing systems والتطبيقات التفاعلية)، <b>Preemption</b> (تمنع أي process تحتكر الـ CPU)، <b>Simplicity</b> (سهلة). RR فعالة جدا في البيئات اللي يكون فيها <b>quick response time</b> و <b>fairness</b> مهمين، مثل multi-user systems و real-time applications.</p>

<h2>15. مزايا وعيوب RR واختيار الـ quantum <span class="sl">سلايد 22</span></h2>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td><b>Fairness</b>: كل process تاخذ حصة متساوية من الـ CPU</td><td><b>High context switching overhead</b> إذا الـ quantum صغير واجد</td></tr>
<tr><td><b>Preemptive</b>: ما فيه process تحتكر الـ CPU</td><td><b>Poor throughput</b> للـ CPU-bound processes</td></tr>
<tr><td><b>Good response time</b>: تناسب الأنظمة التفاعلية</td><td><b>Long waiting time</b> إذا الـ quantum كبير واجد</td></tr>
<tr><td><b>No starvation</b>: الكل ياخذ الـ CPU بشكل دوري</td><td>اختيار الـ quantum الصح حساس</td></tr></tbody></table>
<div class="box key"><b>قاعدة الـ quantum (سؤال مضمون) 🔸</b><b>Too small</b> ← context switching زايد (الـ CPU يضيع وقته في التبديل). <b>Too large</b> ← RR تتصرف مثل <b>FCFS</b>.</div>
<div class="box ex"><b>مثال من الحياة 🔸</b>جهاز بلايستيشن واحد و5 أخوان. الأم تقول: "كل واحد 10 دقايق وبعدين يعطي اللي بعده، واللي ما خلص يرجع آخر الدور". هذا Round Robin. لو الدور دقيقة وحدة، بيضيع الوقت في تبديل اليد (context switch). ولو الدور 3 ساعات، صارت FCFS والأخير ينتظر للمغرب.</div>

<h2>16. تطبيقات Round Robin <span class="sl">سلايد 23</span></h2>
<table class="stack"><thead><tr><th>التطبيق</th><th>كيف تنطبق RR</th></tr></thead><tbody>
<tr><td><b>Time-Sharing in Multi-User Systems</b></td><td>سيرفر الجامعة عليه حسابات طلاب واجد؛ كل process تاخذ time slice ثابت (مثلا 50 ms) وبعدين يتحول الـ CPU للي بعده، فما في طالب يحتكر الـ CPU.</td></tr>
<tr><td><b>Web Server Handling Multiple Requests</b></td><td>كل HTTP request يتعالج شوي ثم ينتقل للي بعده، فالطلبات الطويلة ما تسد على السريعة.</td></tr>
<tr><td><b>CPU Scheduling in a Multitasking System</b></td><td>المتصفح ومشغل الموسيقى ومحرر النصوص كل واحد ياخذ quantum (مثلا 100 ms) بالدور، فيظل الجهاز سريع الاستجابة.</td></tr>
<tr><td><b>Task Scheduling in Operating Systems</b></td><td>مهام الخلفية (تحديث برامج، sync ملفات، فحص إيميل) كل وحدة تاخذ slot صغير متساوي بالدور.</td></tr>
<tr><td><b>Network Packet Scheduling</b></td><td>الـ router يرسل عدد ثابت من الـ packets من كل data flow (فيديو، تصفح، إيميل) بالدور، فكل مستخدم ياخذ <b>equal bandwidth</b> وما فيه starvation.</td></tr></tbody></table>

<h2>17. RR مثال 1 (q = 5) <span class="sl">سلايد 24 و25</span></h2>
<div class="box sx"><b>سلايد 24: السؤال</b>خمس processes كلهم وصلوا عند 0، و <b>time quantum = 5</b>:
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th></tr></thead><tbody><tr><td>A</td><td>0</td><td>10</td></tr><tr><td>B</td><td>0</td><td>7</td></tr><tr><td>C</td><td>0</td><td>3</td></tr><tr><td>D</td><td>0</td><td>8</td></tr><tr><td>E</td><td>0</td><td>5</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 25: الحل خطوة بخطوة</b>الطابور يبدأ: A B C D E.<ul>
<li><b>A</b> 0 إلى 5 (باقي له 10 − 5 = 5) ← يرجع آخر الطابور.</li>
<li><b>B</b> 5 إلى 10 (باقي 7 − 5 = 2) ← آخر الطابور.</li>
<li><b>C</b> 10 إلى 13: يحتاج 3 بس (أقل من 5)، يخلص ويترك الـ CPU عند 13 ✔.</li>
<li><b>D</b> 13 إلى 18 (باقي 8 − 5 = 3) ← آخر الطابور.</li>
<li><b>E</b> 18 إلى 23: يحتاج 5 بالضبط، يخلص ✔.</li>
<li>الطابور الحين: A(5) B(2) D(3). <b>A</b> 23 إلى 28 ✔، <b>B</b> 28 إلى 30 ✔، <b>D</b> 30 إلى 33 ✔.</li></ul>
<pre><code>|    A     |    B     |  C   |    D     |    E     |    A     | B  |  D   |
0          5          10     13         18         23         28   30     33</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>0</td><td>10</td><td>28</td><td>28 − 0 = 28</td><td>28 − 10 = 18</td></tr>
<tr><td>B</td><td>0</td><td>7</td><td>30</td><td>30 − 0 = 30</td><td>30 − 7 = 23</td></tr>
<tr><td>C</td><td>0</td><td>3</td><td>13</td><td>13 − 0 = 13</td><td>13 − 3 = 10</td></tr>
<tr><td>D</td><td>0</td><td>8</td><td>33</td><td>33 − 0 = 33</td><td>33 − 8 = 25</td></tr>
<tr><td>E</td><td>0</td><td>5</td><td>23</td><td>23 − 0 = 23</td><td>23 − 5 = 18</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (28+30+13+33+23) / 5 = 127/5 = <b>25.4</b><br><b>Average WT</b> = (18+23+10+25+18) / 5 = 94/5 = <b>18.8</b></p>
نفس أرقام السلايد (25.4 و 18.8) ✔.</div>
<div class="box warn"><b>قراءة جدول سلايد 25 و36 🔸</b>في الجدول مكتوب مثلا "28-10-18" و "127/5-25.4". العلامة الثانية المقصود فيها <b>=</b> (الخط حولها لشرطة). يعني 28 − 10 = 18 و 127/5 = 25.4. الأرقام نفسها صحيحة.</div>
<div class="box ex"><b>إضافة مني: Response Time في نفس المثال 🔸</b>الـ RT = أول مرة تاخذ الـ CPU − AT: A = 0، B = 5، C = 10، D = 13، E = 18، المتوسط = 46/5 = <b>9.2</b>. لو طبقنا على نفس البيانات بـ FCFS (A ثم B ثم C ثم D ثم E): الـ Average WT = 75/5 = <b>15</b> (أقل من RR اللي طلع 18.8)، بس الـ Average RT = 75/5 = <b>15</b> (أعلى من 9.2). والـ SJF على نفس البيانات تعطي Average WT = 49/5 = <b>9.8</b>. الخلاصة: <b>RR تحسن الـ response time</b> (كل واحد يبدأ بسرعة) بس ممكن تزيد الـ waiting time. وفي الخوارزميات non-preemptive (كل process تشتغل مرة وحدة) يكون RT = WT.</div>

<h2>18. 4.4.4 Shortest Remaining Time First (SRTF) <span class="sl">سلايد 26</span></h2>
<p><b>Definition</b>: SRTF هي <b>النسخة preemptive من SJF</b>.</p>
<ul><li>في أي لحظة، نختار الـ process اللي عندها <b>أصغر remaining burst time</b> (الوقت المتبقي).</li>
<li>إذا وصلت process جديدة وقتها أقصر من المتبقي للشغالة، الـ CPU ينقطع (preempt) ويروح للجديدة.</li>
<li>SRTF دايما تختار الـ process صاحبة أقل remaining CPU burst من بين الجاهزين.</li>
<li>كذا المهام القصيرة تتنفذ بدري ويقل متوسط الانتظار، ونظريا هي <b>أفضل (most optimal) خوارزمية preemptive</b> إذا الـ burst times معروفة.</li></ul>
<p><b>How SRTF works:</b> الـ processes تدخل الـ ready queue مع AT و BT. كل ما وصلت process جديدة أو خلصت الشغالة، نقارن الـ burst time حق الجديدة مع الـ <b>remaining</b> burst time حق الشغالة. إذا الجديدة أقصر، نقاطع الحالية. ونكمل لين يخلص الكل.</p>

<h2>19. مزايا وعيوب SRTF <span class="sl">سلايد 27</span></h2>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>تقلل متوسط waiting و turnaround time (optimal إذا الـ burst times معروفة)</td><td><b>High context switching overhead</b>: preemptions واجد كل ما وصلت process أقصر</td></tr>
<tr><td>فعالة للأنظمة اللي حملها متوقع (predictable workloads)</td><td>تحتاج معرفة أو توقع دقيق للـ burst times، وهذا صعب في الواقع</td></tr>
<tr><td>الـ processes القصيرة تاخذ response time سريع</td><td><b>Starvation</b> (indefinite postponement) للطويلة إذا ظلت توصل قصيرة</td></tr>
<tr><td></td><td>تطبيقها معقد مقارنة بـ SJF أو FCFS</td></tr></tbody></table>

<h2>20. SRTF مثال 1 <span class="sl">سلايد 28 و29</span></h2>
<div class="box sx"><b>سلايد 28: السؤال</b>(نفس بيانات SJF مثال 1، بس الأعمدة في السلايد مرتبة Burst ثم Arrival، انتبهوا!)
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th></tr></thead><tbody><tr><td>A</td><td>2</td><td>6</td></tr><tr><td>B</td><td>5</td><td>2</td></tr><tr><td>C</td><td>1</td><td>8</td></tr><tr><td>D</td><td>0</td><td>3</td></tr><tr><td>E</td><td>4</td><td>4</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 29: الحل خطوة بخطوة</b> (نقارن عند كل وصول)<ul>
<li>0: بس <b>D</b> (3). عند 1 وصل C (8) والمتبقي لـ D = 2، أقصر فيكمل D. عند 2 وصل A (6) والمتبقي لـ D = 1، يكمل. D يخلص عند <b>3</b>.</li>
<li>3: الجاهزين C (8) و A (6) ← <b>A</b> يبدأ.</li>
<li>4: وصل E (4). المتبقي لـ A = 6 − 1 = 5. بما إن 4 &lt; 5 ← <b>preempt</b>، E يبدأ.</li>
<li>5: وصل B (2). المتبقي لـ E = 3. بما إن 2 &lt; 3 ← preempt، <b>B</b> من 5 إلى 7 ويخلص.</li>
<li>7: الجاهزين E (3)، A (5)، C (8) ← <b>E</b> من 7 إلى 10، ثم <b>A</b> من 10 إلى 15، ثم <b>C</b> من 15 إلى 23.</li></ul>
<pre><code>|  D   | A | E | B  |  E   |    A     |       C        |
0      3   4   5    7      10         15               23</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>2</td><td>6</td><td>15</td><td>15 − 2 = 13</td><td>13 − 6 = 7</td></tr>
<tr><td>B</td><td>5</td><td>2</td><td>7</td><td>7 − 5 = 2</td><td>2 − 2 = 0</td></tr>
<tr><td>C</td><td>1</td><td>8</td><td>23</td><td>23 − 1 = 22</td><td>22 − 8 = 14</td></tr>
<tr><td>D</td><td>0</td><td>3</td><td>3</td><td>3 − 0 = 3</td><td>3 − 3 = 0</td></tr>
<tr><td>E</td><td>4</td><td>4</td><td>10</td><td>10 − 4 = 6</td><td>6 − 4 = 2</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (13+2+22+3+6) / 5 = 46/5 = <b>9.2</b><br><b>Average WT</b> = (7+0+14+0+2) / 5 = 23/5 = <b>4.6</b></p>
نفس أرقام السلايد (9.2 و 4.6) ✔.</div>
<div class="box key"><b>مقارنة على نفس البيانات (سلايد 17 = سلايد 28) 🔸</b><table class="stack"><thead><tr><th>الخوارزمية</th><th>Average TAT</th><th>Average WT</th></tr></thead><tbody>
<tr><td>FCFS (حسبتها أنا للمقارنة)</td><td>63/5 = 12.6</td><td>40/5 = 8</td></tr>
<tr><td>SJF (سلايد 18)</td><td>49/5 = 9.8</td><td>26/5 = 5.2</td></tr>
<tr><td>SRTF (سلايد 29)</td><td>46/5 = 9.2</td><td>23/5 = 4.6</td></tr></tbody></table>
هذا يثبت كلام السلايدات: SJF أحسن من FCFS، و SRTF (لأنها preemptive) أحسن من SJF في متوسط الانتظار.</div>

<h2>21. SRTF مثال 2 <span class="sl">سلايد 30 و31</span></h2>
<div class="box sx"><b>سلايد 30: السؤال</b>
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th></tr></thead><tbody><tr><td>A</td><td>0</td><td>6</td></tr><tr><td>B</td><td>1</td><td>3</td></tr><tr><td>C</td><td>2</td><td>1</td></tr><tr><td>D</td><td>3</td><td>4</td></tr><tr><td>E</td><td>4</td><td>3</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 31: الحل خطوة بخطوة</b><ul>
<li>0: <b>A</b> يبدأ (6).</li>
<li>1: وصل B (3)، المتبقي لـ A = 5 ← B أقصر، <b>preempt</b>، B يبدأ.</li>
<li>2: وصل C (1)، المتبقي لـ B = 2 ← C أقصر، <b>C</b> من 2 إلى 3 ويخلص.</li>
<li>3: وصل D (4). الجاهزين: B (2)، D (4)، A (5) ← <b>B</b> من 3.</li>
<li>4: وصل E (3)، المتبقي لـ B = 1 ← B يكمل لين 5.</li>
<li>5: الجاهزين E (3)، D (4)، A (5) ← <b>E</b> 5 إلى 8، <b>D</b> 8 إلى 12، <b>A</b> 12 إلى 17.</li></ul>
<pre><code>| A | B | C | B  |  E   |   D    |    A     |
0   1   2   3    5      8        12         17</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>0</td><td>6</td><td>17</td><td>17 − 0 = 17</td><td>17 − 6 = 11</td></tr>
<tr><td>B</td><td>1</td><td>3</td><td>5</td><td>5 − 1 = 4</td><td>4 − 3 = 1</td></tr>
<tr><td>C</td><td>2</td><td>1</td><td>3</td><td>3 − 2 = 1</td><td>1 − 1 = 0</td></tr>
<tr><td>D</td><td>3</td><td>4</td><td>12</td><td>12 − 3 = 9</td><td>9 − 4 = 5</td></tr>
<tr><td>E</td><td>4</td><td>3</td><td>8</td><td>8 − 4 = 4</td><td>4 − 3 = 1</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (17+4+1+9+4) / 5 = 35/5 = <b>7</b><br><b>Average WT</b> = (11+1+0+5+1) / 5 = 18/5 = <b>3.6</b></p>
نفس أرقام السلايد (7 و 3.6) ✔. للمقارنة: لو طبقنا على نفس البيانات بـ SJF (non-preemptive) يطلع Average WT = 26/5 = 5.2.</div>
<div class="box warn"><b>أخطاء شائعة في SRTF 🔸</b>1) تقارنون الجديدة مع الـ BT <b>الأصلي</b> للشغالة بدل المتبقي (remaining). 2) تنسون إن الـ CT هو نهاية <b>آخر</b> قطعة للـ process (A في المثال ما خلصت إلا عند 17). 3) WT ما تنحسب من أول تشغيل، استخدموا القانون: WT = CT − AT − BT.</div>

<h2>22. 4.4.5 Priority Scheduling <span class="sl">سلايد 32</span></h2>
<p><b>Definition</b>: كل process ياخذ <b>priority</b>، والـ CPU يروح للـ process صاحبة <b>أعلى أولوية</b>. إذا اثنين نفس الأولوية، نجدولهم حسب الـ arrival time (FCFS).</p>
<p>الـ OS يعطي كل process رقم أولوية، والرقم ممكن يكون:</p>
<ul><li><b>Low number = high priority</b>: الرقم 1 أعلى أولوية (على مقياس 1 إلى 10).</li>
<li><b>High number = high priority</b>: الرقم 10 أعلى أولوية.</li></ul>
<div class="box warn"><b>تصحيح في سلايد 32</b>السلايد كاتب "High number <b>low</b> priority – 10 is highest priority" وهذا متناقض. المقصود: <b>High number high priority</b>، يعني الرقم الأكبر هو الأعلى أولوية. لهذا كل سؤال في الامتحان لازم يحدد (مثل سلايد 35 "Lowest Number as the Highest Priority"، وسلايد 37 "Highest Number as the Highest Priority"). اقرأوا هالسطر في السؤال قبل أي شي.</div>
<div class="box img"><b>صورة سلايد 32 (على أي أساس تتحدد الأولوية)</b>سهم من جملة "The priority of a process is decided on the basis of" لمربع فيه 4 أسطر: <b>Size of the process</b>، <b>Type of the process</b>، <b>Nature of the process</b>، و <b>Resource requirements of the process</b>.</div>
<p><b>How it works:</b></p>
<ul><li>كل process تاخذ رقم أولوية.</li>
<li>الـ scheduler يختار من الـ ready queue الأعلى أولوية.</li>
<li><b>Non-preemptive mode</b>: الـ process الشغالة تكمل لين تخلص.</li>
<li><b>Preemptive mode</b>: إذا وصلت process أعلى أولوية، الـ CPU يتحول لها، والمقطوعة ترجع الـ ready queue.</li>
<li>الـ scheduler يعيد تقييم الطابور بعد كل تنفيذ أو وصول.</li></ul>

<h2>23. مزايا وعيوب Priority، والـ Aging <span class="sl">سلايد 33</span></h2>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>تدعم الوضعين preemptive و non-preemptive</td><td><b>Starvation</b>: الـ processes قليلة الأولوية ممكن تتأخر للأبد</td></tr>
<tr><td><b>Flexibility &amp; Customizable</b>: الأولويات تعكس احتياجات العمل أو النظام</td><td><b>Complexity</b>: إدارة الأولويات المتغيرة (dynamic) صعبة</td></tr>
<tr><td>المهام عالية الأولوية تخلص أسرع</td><td><b>Fairness</b>: ممكن تظلم مهام معينة إذا الأولويات ليس متوازنة</td></tr>
<tr><td>أداء أحسن للنظام، وفعالة للمهام الحرجة (time-critical)</td><td></td></tr>
<tr><td>ترتيب تنفيذ متوقع (predictable)</td><td></td></tr></tbody></table>
<p><b>حل الـ Starvation: Aging</b> = تقنية فيها <b>أولوية الـ process المنتظرة تزيد شوي شوي مع الوقت</b>، فحتى الـ low-priority processes بتتنفذ في الأخير.</p>
<p><b>مثال السلايد:</b> في الكمبيوتر، system process مثل <b>keyboard driver</b> أولويته أعلى من download في الخلفية، والـ CPU يفضل المهام التفاعلية عشان استجابة سريعة.</p>
<div class="box ex"><b>مثال من الحياة على Aging 🔸</b>في طابور الخدمات، إذا كل شوي يجي مراجع "مستعجل" يتقدم، المراجع العادي ممكن ما يوصل دوره أبدا (starvation). فالموظف يقرر: كل نص ساعة انتظار تخلي أولويتك ترتفع درجة. بعد كم ساعة يصير المراجع العادي هو الأعلى ويتخدم. هذا هو الـ aging.</div>
<div class="box key"><b>مين عنده Starvation؟ 🔸</b>SJF و SRTF و Priority = <b>فيها starvation</b> (الحل aging). FCFS و Round Robin = <b>ما فيها starvation</b>.</div>

<h2>24. تطبيقات Priority Scheduling <span class="sl">سلايد 34</span></h2>
<table class="stack"><thead><tr><th>الموقف</th><th>الأعلى أولوية</th><th>الأقل أولوية</th><th>ليش</th></tr></thead><tbody>
<tr><td>Antivirus Scan vs. File Download</td><td>Antivirus scan</td><td>File download</td><td>الفحص يخص أمن النظام</td></tr>
<tr><td>Operating System Update vs. Media Player</td><td>System update</td><td>Music player</td><td>التحديث مهم لاستقرار النظام، فممكن يبطئ أو يوقف الموسيقى مؤقتا</td></tr>
<tr><td>Printing a Document vs. Sending an Email</td><td>Printing process</td><td>Email sync</td><td>طلب المستخدم المباشر يخلص أول، والـ sync في الخلفية</td></tr>
<tr><td>Video Conference App vs. Background Backup</td><td>Video conferencing (Zoom / Teams)</td><td>Backup process</td><td>الاجتماع يحتاج أداء real-time، والـ backup يقدر ينتظر</td></tr>
<tr><td>Kernel Process vs. User Application</td><td>Kernel process (memory allocation)</td><td>Word processor</td><td>عمليات الـ kernel حرجة لاستقرار الـ OS فتتنفذ دايما أول</td></tr></tbody></table>

<h2>25. Priority Non-preemptive مثال 1 (الرقم الأصغر = الأعلى) <span class="sl">سلايد 35 و36</span></h2>
<div class="box sx"><b>سلايد 35: السؤال</b>Non-preemptive، <b>Lowest Number = Highest Priority</b> (يعني 0 هو الأعلى):
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th><th>Priority</th></tr></thead><tbody><tr><td>A</td><td>0</td><td>6</td><td>2</td></tr><tr><td>B</td><td>1</td><td>3</td><td>3</td></tr><tr><td>C</td><td>2</td><td>1</td><td>0</td></tr><tr><td>D</td><td>3</td><td>4</td><td>4</td></tr><tr><td>E</td><td>4</td><td>3</td><td>1</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 36: الحل خطوة بخطوة</b><ul>
<li>0: ما فيه إلا <b>A</b> (priority 2) ← يشتغل 0 إلى 6 كامل. حتى لما وصل C (priority 0، الأعلى) عند 2، ما يقاطع لأنها <b>non-preemptive</b>.</li>
<li>6: الكل واصل: B (3)، C (0)، D (4)، E (1). الترتيب من الأصغر رقما: <b>C</b> 6 إلى 7، <b>E</b> 7 إلى 10، <b>B</b> 10 إلى 13، <b>D</b> 13 إلى 17.</li></ul>
<pre><code>|     A      | C |  E   |  B   |   D    |
0            6   7      10     13       17</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>Priority</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>0</td><td>6</td><td>2</td><td>6</td><td>6 − 0 = 6</td><td>6 − 6 = 0</td></tr>
<tr><td>B</td><td>1</td><td>3</td><td>3</td><td>13</td><td>13 − 1 = 12</td><td>12 − 3 = 9</td></tr>
<tr><td>C</td><td>2</td><td>1</td><td>0</td><td>7</td><td>7 − 2 = 5</td><td>5 − 1 = 4</td></tr>
<tr><td>D</td><td>3</td><td>4</td><td>4</td><td>17</td><td>17 − 3 = 14</td><td>14 − 4 = 10</td></tr>
<tr><td>E</td><td>4</td><td>3</td><td>1</td><td>10</td><td>10 − 4 = 6</td><td>6 − 3 = 3</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (6+12+5+14+6) / 5 = 43/5 = <b>8.6</b><br><b>Average WT</b> = (0+9+4+10+3) / 5 = 26/5 = <b>5.2</b></p>
نفس أرقام السلايد (8.6 و 5.2) ✔.</div>

<h2>26. Priority Non-preemptive مثال 2 (الرقم الأكبر = الأعلى) <span class="sl">سلايد 37 و38</span></h2>
<div class="box sx"><b>سلايد 37: السؤال</b>Non-preemptive، <b>Highest Number = Highest Priority</b> (يعني 5 هو الأعلى):
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th><th>Priority</th></tr></thead><tbody><tr><td>A</td><td>2</td><td>3</td><td>5</td></tr><tr><td>B</td><td>5</td><td>2</td><td>2</td></tr><tr><td>C</td><td>3</td><td>5</td><td>4</td></tr><tr><td>D</td><td>4</td><td>7</td><td>0</td></tr><tr><td>E</td><td>0</td><td>3</td><td>1</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 38: الحل خطوة بخطوة</b><ul>
<li>0: ما فيه إلا <b>E</b> (priority 1) ← 0 إلى 3.</li>
<li>3: الواصلين A (5، وصل 2) و C (4، وصل 3). الأكبر رقما <b>A</b> ← 3 إلى 6.</li>
<li>6: الواصلين C (4)، D (0)، B (2). <b>C</b> 6 إلى 11، ثم <b>B</b> 11 إلى 13، ثم <b>D</b> 13 إلى 20.</li></ul>
<pre><code>|  E   |  A   |    C     | B  |      D       |
0      3      6          11   13             20</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>Priority</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>2</td><td>3</td><td>5</td><td>6</td><td>6 − 2 = 4</td><td>4 − 3 = 1</td></tr>
<tr><td>B</td><td>5</td><td>2</td><td>2</td><td>13</td><td>13 − 5 = 8</td><td>8 − 2 = 6</td></tr>
<tr><td>C</td><td>3</td><td>5</td><td>4</td><td>11</td><td>11 − 3 = 8</td><td>8 − 5 = 3</td></tr>
<tr><td>D</td><td>4</td><td>7</td><td>0</td><td>20</td><td>20 − 4 = 16</td><td>16 − 7 = 9</td></tr>
<tr><td>E</td><td>0</td><td>3</td><td>1</td><td>3</td><td>3 − 0 = 3</td><td>3 − 3 = 0</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (4+8+8+16+3) / 5 = 39/5 = <b>7.8</b><br><b>Average WT</b> = (1+6+3+9+0) / 5 = 19/5 = <b>3.8</b></p>
نفس أرقام السلايد (7.8 و 3.8) ✔.</div>
<div class="box warn"><b>ملاحظتين على سلايد 38</b>1) عمود <b>Job</b> في جدول الحل فاضي في الصورة؛ الصفوف بالترتيب A, B, C, D, E (نفس جدول السؤال). 2) المتوسط مكتوب "4+8+8+16+3/5" بدون أقواس؛ الصح كتابته (4+8+8+16+3)/5 = 39/5 = 7.8. نفس الشي في سلايد 42. القيم النهائية في السلايد صحيحة.</div>

<h2>27. Priority Preemptive مثال 1 (الرقم الأصغر = الأعلى) <span class="sl">سلايد 39 و40</span></h2>
<div class="box sx"><b>سلايد 39: السؤال</b>Preemptive، <b>Lowest Number = Highest Priority</b>:
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th><th>Priority</th></tr></thead><tbody><tr><td>A</td><td>2</td><td>3</td><td>3</td></tr><tr><td>B</td><td>1</td><td>2</td><td>1</td></tr><tr><td>C</td><td>0</td><td>5</td><td>2</td></tr><tr><td>D</td><td>4</td><td>1</td><td>5</td></tr><tr><td>E</td><td>3</td><td>2</td><td>4</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 40: الحل خطوة بخطوة</b> (نقارن عند كل وصول)<ul>
<li>0: بس <b>C</b> (2) ← يبدأ.</li>
<li>1: وصل B (1) وهو أعلى من C (2) ← <b>preempt</b>، B من 1 إلى 3 (باقي لـ C = 4).</li>
<li>2: وصل A (3)، أقل من B ← B يكمل.</li>
<li>3: B خلص. الجاهزين C (2)، A (3)، E (4) ← <b>C</b> يرجع من 3 إلى 7 (عند 4 وصل D (5) وهو أقل، فـ C يكمل).</li>
<li>7: <b>A</b> (3) 7 إلى 10، ثم <b>E</b> (4) 10 إلى 12، ثم <b>D</b> (5) 12 إلى 13.</li></ul>
<pre><code>| C | B  |   C    |  A   | E  | D |
0   1    3        7      10   12  13</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>Priority</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>2</td><td>3</td><td>3</td><td>10</td><td>10 − 2 = 8</td><td>8 − 3 = 5</td></tr>
<tr><td>B</td><td>1</td><td>2</td><td>1</td><td>3</td><td>3 − 1 = 2</td><td>2 − 2 = 0</td></tr>
<tr><td>C</td><td>0</td><td>5</td><td>2</td><td>7</td><td>7 − 0 = 7</td><td>7 − 5 = 2</td></tr>
<tr><td>D</td><td>4</td><td>1</td><td>5</td><td>13</td><td>13 − 4 = 9</td><td>9 − 1 = 8</td></tr>
<tr><td>E</td><td>3</td><td>2</td><td>4</td><td>12</td><td>12 − 3 = 9</td><td>9 − 2 = 7</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (8+2+7+9+9) / 5 = 35/5 = <b>7</b><br><b>Average WT</b> = (5+0+2+8+7) / 5 = 22/5 = <b>4.4</b></p>
نفس أرقام السلايد (7 و 4.4) ✔.</div>

<h2>28. Priority Preemptive مثال 2 (الرقم الأكبر = الأعلى) <span class="sl">سلايد 41 و42</span></h2>
<div class="box sx"><b>سلايد 41: السؤال</b>Preemptive، <b>Highest Number = Highest Priority</b>:
<table class="stack"><thead><tr><th>Process</th><th>Arrival Time (AT)</th><th>Burst Time (BT)</th><th>Priority</th></tr></thead><tbody><tr><td>A</td><td>0</td><td>5</td><td>3</td></tr><tr><td>B</td><td>2</td><td>2</td><td>0</td></tr><tr><td>C</td><td>3</td><td>1</td><td>4</td></tr><tr><td>D</td><td>5</td><td>4</td><td>1</td></tr><tr><td>E</td><td>6</td><td>3</td><td>2</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 42: الحل خطوة بخطوة</b><ul>
<li>0: <b>A</b> (3) يبدأ. عند 2 وصل B (0) أقل ← A يكمل.</li>
<li>3: وصل C (4) أعلى من A (3) ← <b>preempt</b>، <b>C</b> من 3 إلى 4 ويخلص (باقي لـ A = 2).</li>
<li>4: الجاهزين A (3) و B (0) ← <b>A</b> من 4 إلى 6. عند 5 وصل D (1) أقل من A ← A يكمل ويخلص عند 6.</li>
<li>6: وصل E (2). الجاهزين B (0)، D (1)، E (2) ← <b>E</b> 6 إلى 9، <b>D</b> 9 إلى 13، <b>B</b> 13 إلى 15.</li></ul>
<pre><code>|  A   | C | A  |  E   |   D    | B  |
0      3   4    6      9        13   15</code></pre>
<table class="stack"><thead><tr><th>Process</th><th>AT</th><th>BT</th><th>Priority</th><th>CT</th><th>TAT = CT − AT</th><th>WT = TAT − BT</th></tr></thead><tbody>
<tr><td>A</td><td>0</td><td>5</td><td>3</td><td>6</td><td>6 − 0 = 6</td><td>6 − 5 = 1</td></tr>
<tr><td>B</td><td>2</td><td>2</td><td>0</td><td>15</td><td>15 − 2 = 13</td><td>13 − 2 = 11</td></tr>
<tr><td>C</td><td>3</td><td>1</td><td>4</td><td>4</td><td>4 − 3 = 1</td><td>1 − 1 = 0</td></tr>
<tr><td>D</td><td>5</td><td>4</td><td>1</td><td>13</td><td>13 − 5 = 8</td><td>8 − 4 = 4</td></tr>
<tr><td>E</td><td>6</td><td>3</td><td>2</td><td>9</td><td>9 − 6 = 3</td><td>3 − 3 = 0</td></tr>
</tbody></table>
<p><b>Average TAT</b> = (6+13+1+8+3) / 5 = 31/5 = <b>6.2</b><br><b>Average WT</b> = (1+11+0+4+0) / 5 = 16/5 = <b>3.2</b></p>
نفس أرقام السلايد (6.2 و 3.2) ✔. لاحظوا B: وصل عند 2 بس أولويته 0 (الأقل) فانتظر 11، وهذا مثال واضح على الـ starvation.</div>

<h2>29. مقارنة نهائية بين الخوارزميات 🔸</h2>
<table class="stack"><thead><tr><th>الخوارزمية</th><th>Preemptive؟</th><th>Starvation؟</th><th>أهم ميزة</th><th>أهم عيب</th></tr></thead><tbody>
<tr><td>FCFS</td><td>لا</td><td>لا</td><td>أبسط وحدة، fair حسب الوصول</td><td>Convoy effect</td></tr>
<tr><td>SJF / SJN</td><td>لا</td><td>نعم</td><td>أقل average waiting time (non-preemptive)</td><td>لازم نعرف الـ BT مسبقا</td></tr>
<tr><td>Round Robin</td><td>نعم</td><td>لا</td><td>Fairness و response time ممتاز</td><td>الـ quantum: صغير = context switching، كبير = FCFS</td></tr>
<tr><td>SRTF</td><td>نعم</td><td>نعم</td><td>الأفضل (optimal) في متوسط الانتظار</td><td>context switching واجد</td></tr>
<tr><td>Priority</td><td>الاثنين</td><td>نعم (الحل aging)</td><td>المهام المهمة تخلص أول</td><td>ظلم للأولويات القليلة</td></tr></tbody></table>
<div class="box key"><b>Checklist قبل ما تسلمون أي سؤال جدولة 🔸</b>1) قريتوا نوع الخوارزمية (preemptive ولا لا)؟ 2) في Priority: الرقم الأصغر ولا الأكبر هو الأعلى؟ 3) في RR: كم الـ quantum؟ 4) ما بدأتوا أي process قبل الـ AT حقها؟ 5) فيه idle؟ 6) TAT = CT − AT و WT = TAT − BT لكل صف. 7) ما فيه WT سالب، والمتوسط = المجموع ÷ العدد.</div>

<h2>30. المراجع <span class="sl">سلايد 43</span></h2>
<ul><li>Operating System Concepts، Avi Silberschatz و Greg Gagne و Peter Baer Galvin.</li>
<li>Operating System Concepts، الطبعة العاشرة (10th Edition)، Silberschatz.</li></ul>
`,
defs:[
['CPU scheduling','The OS process of deciding which process in the ready queue gets the CPU at a particular time.','5'],
['Ready queue','The queue of processes in memory that are ready and waiting for the CPU.','5'],
['CPU utilization','How busy the CPU is kept; scheduling aims to maximize it.','5, 6'],
['Scheduling criteria','Parameters used to evaluate and compare scheduling algorithms (utilization, throughput, waiting, turnaround and response time).','6'],
['Arrival Time (AT)','The time at which the process arrives in the ready queue.','6'],
['Burst Time (BT)','The CPU time a process needs to complete its execution.','6'],
['Completion Time (CT)','The time at which the process completes its execution (also called finish time).','6'],
['Turnaround Time (TAT)','Total time from arrival to completion: TAT = CT - AT.','6'],
['Waiting Time (WT)','Time spent waiting in the ready queue: WT = TAT - BT. Should be minimum.','6'],
['Response Time','Time from submission until the process produces its first response (first gets the CPU). Should be minimum.','6'],
['Throughput','The number of processes completed per unit time.','6'],
['Preemptive scheduling','The OS can interrupt a running process and switch the CPU to another before it completes.','7'],
['Non-preemptive scheduling','A running process keeps the CPU until it terminates or switches to the waiting state (e.g. for I/O).','7'],
['Gantt chart','A timeline of blocks showing which process runs on the CPU in each time interval.','12'],
['Idle CPU','A period in which no process is ready, so the CPU does nothing.','14'],
['FCFS','First-Come, First-Served: non-preemptive; the process that arrives first runs first (FIFO).','9'],
['FIFO','First In, First Out: the queue principle used by FCFS.','9'],
['Convoy effect','In FCFS, one long process delays all the shorter processes queued behind it.','9'],
['Starvation','A process waits indefinitely because others (shorter or higher priority) keep being chosen; also called indefinite postponement.','15, 27, 33'],
['SJF / SJN','Shortest Job First / Next: non-preemptive; picks the ready process with the smallest burst time. Gives minimum average waiting time.','15'],
['Round Robin (RR)','Preemptive; each process runs for at most one time quantum in cyclic FCFS order, then goes to the end of the ready queue.','21'],
['Time quantum','The fixed time slice each process gets in Round Robin. Too small: excessive context switching; too large: behaves like FCFS.','21, 22'],
['Circular queue','The queue structure RR uses: preempted processes rejoin at the tail.','21'],
['Context switching','Switching the CPU from one process to another; frequent switching adds overhead.','22, 27'],
['SRTF','Shortest Remaining Time First: the preemptive version of SJF; always runs the ready process with the smallest remaining burst time.','26'],
['Remaining burst time','The CPU time a partly executed process still needs to finish.','26'],
['Priority scheduling','The CPU is allocated to the highest-priority process; ties are broken by arrival time. Can be preemptive or non-preemptive.','32'],
['Priority number','A number given by the OS to each process; depending on the system the lowest or the highest number means the highest priority.','32'],
['Aging','Gradually increasing the priority of processes that wait a long time, so they eventually run; the fix for starvation.','33']],
quiz:[
['Which formula gives the turnaround time of a process?',['TAT = CT - BT','TAT = CT - AT','TAT = WT - BT','TAT = AT + BT'],1,'سلايد 6: TAT = CT − AT.'],
['In a non-preemptive algorithm, when is the CPU taken from the running process?',['When a higher-priority process arrives','When its time quantum expires','Only when it terminates or waits for I/O','Whenever a shorter job arrives'],2,'سلايد 7.'],
['Which algorithm is the preemptive version of SJF?',['FCFS','Round Robin','Priority','SRTF'],3,'سلايد 8 و26.'],
['A long process at the head of the queue delays many short processes. This is called:',['Convoy effect','Aging','Thrashing','Starvation'],0,'سلايد 9: من عيوب FCFS.'],
['Under FCFS, P1 (AT 0, BT 5), P2 (AT 1, BT 3) and P3 (AT 2, BT 8) run. What is the waiting time of P3?',['8','6','5','2'],1,'P1 0-5، P2 5-8، P3 يبدأ 8: WT = 8 − 2 = 6.'],
['Which algorithm gives the minimum average waiting time among the non-preemptive algorithms?',['FCFS','Round Robin','SJF','Priority'],2,'سلايد 15.'],
['In SJF Example 1 (slide 18), why does A run before B even though B is shorter?',['A has a higher priority','B had not arrived yet when the CPU became free at 3','A has a smaller arrival time than B','B was preempted by A'],1,'سلايد 18: عند 3 ما فيه إلا C و A.'],
['If the RR time quantum is made very large, RR behaves like:',['SJF','SRTF','FCFS','Priority'],2,'سلايد 22.'],
['In RR with q = 5, five processes all arrive at 0 with bursts A10, B7, C3, D8, E5. When does C complete?',['15','13','10','3'],1,'سلايد 25: A 0-5، B 5-10، C 10-13.'],
['In SRTF Example 1 (slide 29), what happens at time 4 when E (BT 4) arrives?',['E waits because A started first','A is preempted because E (4) is shorter than A remaining (5)','D is preempted','The CPU becomes idle'],1,'سلايد 29.'],
['Which technique solves starvation in priority scheduling?',['Aging','Context switching','Convoy','Paging'],0,'سلايد 33.'],
['Which of these algorithms does NOT suffer from starvation?',['SJF','SRTF','Priority','Round Robin'],3,'سلايد 22: No starvation.'],
['In the preemptive priority example on slide 42 (highest number = highest priority), what is the average waiting time?',['4.4','3.8','3.2','6.2'],2,'سلايد 42: 16/5 = 3.2.'],
['A video call app and a background backup run together. Under priority scheduling, which gets the higher priority?',['The background backup','The video conferencing app','Both get equal priority','The one that arrived first'],1,'سلايد 34.']],
sum:`<h3>Chapter 4: CPU Scheduling</h3><ul>
<li>CPU scheduling is how the OS chooses which ready process gets the CPU next. Goals: maximize CPU utilization and throughput; minimize waiting, turnaround and response time.</li>
<li>Key terms: Arrival Time (AT), Burst Time (BT), Completion Time (CT), Turnaround Time TAT = CT - AT, Waiting Time WT = TAT - BT, Response Time (first run - AT), Throughput.</li>
<li>Preemptive scheduling can take the CPU from a running process (RR, SRTF, preemptive Priority); non-preemptive keeps it until the process finishes or waits for I/O (FCFS, SJF, non-preemptive Priority).</li>
<li>FCFS runs processes in arrival order (FIFO): simple, no starvation, but suffers from the convoy effect. SJF picks the shortest burst: minimum average waiting time, but needs known burst times and can starve long jobs.</li>
<li>Round Robin gives each process a time quantum in cyclic order: fair, good response, no starvation. Too small a quantum causes context-switch overhead; too large makes it FCFS.</li>
<li>SRTF is preemptive SJF using the smallest remaining time; it is optimal for average waiting time but has high context switching and starvation.</li>
<li>Priority scheduling runs the highest-priority process (lowest or highest number, as the question states); ties use arrival time. Starvation is fixed by aging.</li>
<li>To solve a problem: draw the Gantt chart by checking who has arrived at each decision point, read CT, compute TAT and WT per process, then average. All 11 slide examples were re-checked and are correct.</li></ul>`});
