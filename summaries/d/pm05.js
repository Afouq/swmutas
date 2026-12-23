reg('pm',{id:'c5',t:'Topic 5: Project Time Management',en:'Topic 5: Project Time / Schedule Management',
src:'المصدر: سلايدات Topic 5 (30 سلايد). جداول النشاط في السلايدات 22 و23 والأمثلة المرسومة في 14 و26 و27 صور، فما قدرنا نقرأها. حلينا النشاطين 1 و2 (سلايد 28 و29) بالكامل.',
body:`
<div class="box key"><b>خريطة الموضوع</b>العمليات الست ← Defining activities و milestones ← Dependencies (mandatory / discretionary / external) ← Network diagrams (AOA و AON) ← Duration ← Gantt و CPM و PERT ← Forward pass و Backward pass و Float ← تمارين محلولة.<br><b>أهم شي للامتحان: الحسابات</b> (PERT، المسارات، الـ critical path، ES/EF/LS/LF، الـ float).</div>

<h1>1. Project Time Management</h1>
<p>العمليات اللازمة عشان المشروع يخلص في وقته <span class="sl">سلايد 4</span>. مهمة لأنها تأثر مباشرة على الجودة والـ scope والتكلفة <span class="sl">سلايد 5</span>.</p>
<h2>العمليات الست (سلايد 6 و7 يقولون ست، بس يعدون سبع)</h2>
<ol><li><b>Plan schedule management</b>: السياسات والإجراءات للجدول. المخرج: schedule management plan.</li><li><b>Define activities</b>: الأنشطة المحددة اللي تنتج الـ deliverables.</li><li><b>Sequence activities</b>: العلاقات بين الأنشطة.</li><li><b>Estimate activity resources</b>: كم ناس وأجهزة ومواد.</li><li><b>Estimate activity durations</b>: كم فترة عمل لكل نشاط.</li><li><b>Develop schedule</b>: نحلل كل اللي فوق ونطلع الجدول.</li><li><b>Control schedule</b>: نتحكم في تغييرات الجدول.</li></ol>
<div class="box warn"><b>خطأ في السلايدات</b>العنوان يقول "Six main processes" بس القائمة فيها 7 عمليات. احفظوا السبع.</div>

<h1>2. تعريف الأنشطة وترتيبها</h1>
<h2>Defining Activities <span class="sl">سلايد 9 و10</span></h2>
<ul>
<li><b>Activity / task</b>: جزء من الشغل في الـ WBS له مدة وتكلفة وموارد متوقعة.</li>
<li><b>Activity list</b>: جدول فيه اسم النشاط ورقمه ووصف مختصر.</li>
<li><b>Activity attributes</b>: معلومات الجدول لكل نشاط: predecessors، successors، العلاقات، leads و lags، الموارد، القيود.</li>
<li><b>Milestone</b>: حدث مهم <b>مدته صفر</b> عادة، علامة تساعد نحدد الأنشطة.</li>
</ul>
<h2>Dependencies <span class="sl">سلايد 11</span></h2>
<table class="stack"><thead><tr><th>النوع</th><th>المعنى</th><th>مثال</th></tr></thead><tbody>
<tr><td><b>Mandatory</b> (hard logic)</td><td>من طبيعة الشغل نفسه</td><td>ما نقدر نختبر الكود قبل ما ينكتب</td></tr>
<tr><td><b>Discretionary</b> (soft logic)</td><td>يحددها الفريق، ونستخدمها بحذر لأنها تحد خيارات الجدول</td><td>الفريق يفضل يخلص التصميم كامل قبل البرمجة</td></tr>
<tr><td><b>External</b></td><td>علاقة بين نشاط في المشروع ونشاط برا المشروع</td><td>انتظار وصول hardware من المورد</td></tr></tbody></table>
<h2>Network Diagrams <span class="sl">سلايد 12 إلى 14</span></h2>
<table class="stack"><thead><tr><th>ADM = AOA (Activity On Arrow)</th><th>PDM = AON (Activity On Node)</th></tr></thead><tbody>
<tr><td>النشاط على السهم، والدواير بداية ونهاية</td><td>النشاط داخل صندوق (node)</td></tr>
<tr><td>بس finish-to-start</td><td>أربع علاقات: FS، SS، FF، SF</td></tr>
<tr><td>ممكن يحتاج <b>dummy activities</b> (خط متقطع)</td><td>ما يحتاج dummy</td></tr>
<tr><td>ممكن يستخدم أكثر من تقدير للمدة</td><td>مدة وحدة بس، ونقدر نكتب معلومات زيادة على الـ node</td></tr></tbody></table>
<h2>Duration <span class="sl">سلايد 15</span></h2>
<p>الـ <b>duration</b> = وقت الشغل الفعلي + الوقت المنقضي (elapsed time). مثال: الشغل 5 أيام عمل، بس التقدير أسبوعين عشان نجيب معلومات من برا.</p>

<h1>3. أدوات تطوير الجدول <span class="sl">سلايد 16 إلى 21</span></h1>
<ul>
<li><b>Gantt chart</b>: الأنشطة مع تواريخ البداية والنهاية كأشرطة أفقية (bar chart).</li>
<li><b>Critical path analysis (CPM)</b>: يتوقع مدة المشروع الكلية.</li>
<li><b>Critical chain scheduling</b>: يركز على الموارد المحدودة.</li>
<li><b>PERT</b>: يأخذ في الحسبان مخاطر الجدول (uncertainty).</li>
</ul>
<h2>PERT <span class="sl">سلايد 18</span></h2>
<div class="box key"><b>القانون</b>PERT weighted average = (Optimistic + 4 × Most likely + Pessimistic) ÷ 6</div>
<div class="box ex"><b>مثال السلايد</b>Optimistic = 8، Most likely = 10، Pessimistic = 24.<br>(8 + 4×10 + 24) ÷ 6 = (8 + 40 + 24) ÷ 6 = 72 ÷ 6 = <b>12 workdays</b>.<br>لاحظوا: النتيجة انسحبت شوي ناحية الـ pessimistic، بس تبقى قريبة من الـ most likely لأن وزنه 4.</div>
<div class="box ex"><b>تمرين زيادة</b>O = 4، M = 6، P = 14 ← (4 + 24 + 14) ÷ 6 = 42 ÷ 6 = <b>7 أيام</b>.</div>
<h2>Critical Path <span class="sl">سلايد 20 و21</span></h2>
<p>الـ <b>critical path</b> = سلسلة الأنشطة اللي تحدد أبكر وقت يخلص فيه المشروع. هو <b>أطول مسار</b> في الشبكة وله <b>أقل float</b> (عادة صفر).</p>
<p>الـ <b>Slack / Float</b> = الوقت اللي نقدر نأخر فيه النشاط بدون ما نأخر اللي بعده أو نهاية المشروع.</p>
<p><b>الطريقة</b>: نكتب كل المسارات من البداية للنهاية، نجمع مدد كل مسار، والأطول هو الـ critical.</p>

<h1>4. Forward Pass و Backward Pass <span class="sl">سلايد 24 و25</span></h1>
<table class="stack"><thead><tr><th>Forward pass (ES و EF)</th><th>Backward pass (LS و LF)</th></tr></thead><tbody>
<tr><td>1. ES لأول نشاط = 0</td><td>1. LF لآخر نشاط = EF حقه</td></tr>
<tr><td>2. EF = ES + Duration</td><td>2. LS = LF − Duration</td></tr>
<tr><td>3. لو له predecessor واحد: ES = EF حقه</td><td>3. لو له successor واحد: LF = LS حقه</td></tr>
<tr><td>4. لو أكثر من واحد: ES = <b>Max</b> (EF)</td><td>4. لو أكثر من واحد: LF = <b>Min</b> (LS)</td></tr></tbody></table>
<div class="box key"><b>الـ Float</b>Total Float = LS − ES = LF − EF. النشاط اللي الـ float حقه صفر يكون على الـ critical path.</div>

<h2>تمرين 1 محلول <span class="sl">سلايد 28</span></h2>
<p>A(5)، B بعد A (7)، C بعد A (6)، D بعد B,C (5)، E بعد C (10)، F بعد D,E (15)، G بعد E (8)، H بعد F,G (8).</p>
<table class="stack"><thead><tr><th>Activity</th><th>Dur</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>Float</th></tr></thead><tbody>
<tr><td>A</td><td>5</td><td>0</td><td>5</td><td>0</td><td>5</td><td><b>0</b></td></tr>
<tr><td>B</td><td>7</td><td>5</td><td>12</td><td>9</td><td>16</td><td>4</td></tr>
<tr><td>C</td><td>6</td><td>5</td><td>11</td><td>5</td><td>11</td><td><b>0</b></td></tr>
<tr><td>D</td><td>5</td><td>12</td><td>17</td><td>16</td><td>21</td><td>4</td></tr>
<tr><td>E</td><td>10</td><td>11</td><td>21</td><td>11</td><td>21</td><td><b>0</b></td></tr>
<tr><td>F</td><td>15</td><td>21</td><td>36</td><td>21</td><td>36</td><td><b>0</b></td></tr>
<tr><td>G</td><td>8</td><td>21</td><td>29</td><td>28</td><td>36</td><td>7</td></tr>
<tr><td>H</td><td>8</td><td>36</td><td>44</td><td>36</td><td>44</td><td><b>0</b></td></tr></tbody></table>
<p><b>شرح خطوات مهمة</b>: D عنده predecessors اثنين (B ينتهي 12، C ينتهي 11) فـ ES = Max(12, 11) = 12. وفي الـ backward، C عنده successors اثنين (D يبدأ متأخر 16، E يبدأ متأخر 11) فـ LF = Min(16, 11) = 11.</p>
<p><b>المسارات</b>: A-B-D-F-H = 40 · A-C-D-F-H = 39 · <b>A-C-E-F-H = 44</b> · A-C-E-G-H = 37.</p>
<div class="box key"><b>الجواب</b>الـ critical path = <b>A-C-E-F-H</b> ومدته <b>44 يومًا</b>، وهو أقصر وقت ممكن نخلص فيه المشروع.</div>

<h2>تمرين 2 محلول <span class="sl">سلايد 29</span></h2>
<p>A(5)، B←A(7)، C←B(6)، D←A(5)، E←D(10)، F←B(15)، G←B(8)، H←G(8)، I←C(4)، J←G(4)، K←J,F,H(5)، L←K,E,I(3).</p>
<table class="stack"><thead><tr><th>Act</th><th>Dur</th><th>ES</th><th>EF</th><th>LS</th><th>LF</th><th>TF</th></tr></thead><tbody>
<tr><td>A</td><td>5</td><td>0</td><td>5</td><td>0</td><td>5</td><td>0</td></tr>
<tr><td>B</td><td>7</td><td>5</td><td>12</td><td>5</td><td>12</td><td>0</td></tr>
<tr><td>C</td><td>6</td><td>12</td><td>18</td><td>23</td><td>29</td><td>11</td></tr>
<tr><td>D</td><td>5</td><td>5</td><td>10</td><td>18</td><td>23</td><td>13</td></tr>
<tr><td>E</td><td>10</td><td>10</td><td>20</td><td>23</td><td>33</td><td>13</td></tr>
<tr><td>F</td><td>15</td><td>12</td><td>27</td><td>13</td><td>28</td><td>1</td></tr>
<tr><td>G</td><td>8</td><td>12</td><td>20</td><td>12</td><td>20</td><td>0</td></tr>
<tr><td>H</td><td>8</td><td>20</td><td>28</td><td>20</td><td>28</td><td>0</td></tr>
<tr><td>I</td><td>4</td><td>18</td><td>22</td><td>29</td><td>33</td><td>11</td></tr>
<tr><td>J</td><td>4</td><td>20</td><td>24</td><td>24</td><td>28</td><td>4</td></tr>
<tr><td>K</td><td>5</td><td>28</td><td>33</td><td>28</td><td>33</td><td>0</td></tr>
<tr><td>L</td><td>3</td><td>33</td><td>36</td><td>33</td><td>36</td><td>0</td></tr></tbody></table>
<p><b>المسارات</b>: A-B-C-I-L = 25 · A-B-F-K-L = 35 · <b>A-B-G-H-K-L = 36</b> · A-B-G-J-K-L = 32 · A-D-E-L = 23.</p>
<div class="box key"><b>الجواب</b>Critical path = <b>A-B-G-H-K-L</b> = <b>36 يومًا</b>.<br>جدول الـ Total Float المطلوب: I = 11، J = 4، F = 1، C = 11، E = 13، D = 13.</div>
<div class="box warn"><b>أخطاء شائعة</b>1) في الـ forward خذوا <b>الأكبر</b>، وفي الـ backward خذوا <b>الأصغر</b>. 2) آخر نشاط LF = EF حقه. 3) تأكدوا إن كل نشاط على الـ critical path الـ float حقه صفر، ولو لا فراجعوا الحساب.</div>
`,
defs:[
['Project time management','The processes required to ensure timely completion of a project.','سلايد 4'],
['Activity','An element of work on the WBS with expected duration, cost and resources.','سلايد 9'],
['Activity list','A table of activities: name, identifier and brief description.','سلايد 9'],
['Milestone','A significant event that normally has no duration.','سلايد 10'],
['Mandatory dependency','Hard logic: inherent in the nature of the work (test after code).','سلايد 11'],
['Discretionary dependency','Soft logic: defined by the project team; use with care.','سلايد 11'],
['External dependency','Relationship between project and non-project activities.','سلايد 11'],
['AOA / ADM','Activity on arrow; finish-to-start only; may need dummy activities.','سلايد 12'],
['AON / PDM','Activity on node; supports FS, SS, FF, SF relationships.','سلايد 13'],
['Gantt chart','Bar chart listing activities with start and finish dates in calendar form.','سلايد 19'],
['PERT','Weighted average duration = (O + 4M + P) / 6.','سلايد 18'],
['Critical path','The longest path through the network; determines the earliest completion time; least float.','سلايد 20'],
['Slack / Float','Time an activity can be delayed without delaying the next activity or the project finish.','سلايد 20'],
['Forward pass','Moving forward to find ES and EF (ES = max EF of predecessors).','سلايد 25'],
['Backward pass','Moving backward to find LS and LF (LF = min LS of successors).','سلايد 25']],
quiz:[
['O = 8, M = 10, P = 24. The PERT estimate is:',['10','12','14','16'],1,'(8 + 40 + 24)/6 = 12.'],
['O = 2, M = 5, P = 14. The PERT estimate is:',['5','6','7','8'],1,'(2 + 20 + 14)/6 = 36/6 = 6.'],
['"You cannot test code until it is written" is a:',['Discretionary dependency','External dependency','Mandatory dependency','Lag'],2,'سلايد 11: hard logic.'],
['Which network method may need dummy activities?',['AON','PDM','AOA / ADM','Gantt'],2,'سلايد 12.'],
['The critical path is the:',['Shortest path','Longest path with the least float','Path with most activities','Path with the most resources'],1,'سلايد 20.'],
['In the forward pass, if an activity has several predecessors, ES equals:',['Min of their EF','Max of their EF','Sum of their EF','Average of their EF'],1,'سلايد 25.'],
['In the backward pass, if an activity has several successors, LF equals:',['Max of their LS','Min of their LS','Sum of their LS','Their EF'],1,'سلايد 25.'],
['An activity has ES = 12 and LS = 16. Its total float is:',['4','12','16','28'],0,'Float = LS − ES = 4.'],
['In Activity 1 (slide 28), the critical path duration is:',['40','39','44','37'],2,'A-C-E-F-H = 5+6+10+15+8 = 44.'],
['A milestone normally has a duration of:',['One day','One week','Zero','Same as the project'],2,'سلايد 10.'],
['In Activity 2 (slide 29), what is the total float of activity F?',['0','1','4','11'],1,'LS 13 − ES 12 = 1.']],
recall:[
['اكتبوا قانون PERT وحلوا O=8، M=10، P=24.','(O + 4M + P)/6 = (8+40+24)/6 = 12.'],
['إيش الفرق بين mandatory و discretionary و external dependency؟','Mandatory من طبيعة الشغل، discretionary يحددها الفريق، external مع نشاط برا المشروع.'],
['قارنوا بين AOA و AON.','AOA: النشاط على السهم، FS بس، ممكن dummy. AON: النشاط في صندوق، 4 علاقات، بدون dummy.'],
['اكتبوا قواعد الـ forward pass.','ES أول نشاط = 0، EF = ES + D، predecessor واحد: ES = EF حقه، أكثر من واحد: Max.'],
['اكتبوا قواعد الـ backward pass.','LF آخر نشاط = EF حقه، LS = LF − D، successor واحد: LF = LS حقه، أكثر من واحد: Min.'],
['كيف نحسب الـ float وكيف نعرف الـ critical path؟','Float = LS − ES. الـ critical path هو أطول مسار، وأنشطته الـ float حقها صفر.']],
sum:`<h3>Topic 5: Project Time Management</h3><ul>
<li>Processes: plan schedule management, define activities, sequence activities, estimate resources, estimate durations, develop schedule, control schedule.</li>
<li>Milestones have zero duration. Dependencies are mandatory (hard logic), discretionary (soft logic) or external.</li>
<li>AOA/ADM puts activities on arrows (FS only, dummies); AON/PDM puts them on nodes (FS, SS, FF, SF).</li>
<li>Tools: Gantt chart, critical path method, critical chain scheduling, PERT = (O + 4M + P)/6.</li>
<li>The critical path is the longest path with the least float; float = LS − ES.</li>
<li>Forward pass: ES first = 0, EF = ES + D, ES = max EF of predecessors. Backward pass: LF last = EF, LS = LF − D, LF = min LS of successors.</li>
<li>Activity 1 critical path A-C-E-F-H = 44; Activity 2 critical path A-B-G-H-K-L = 36.</li></ul>`});
