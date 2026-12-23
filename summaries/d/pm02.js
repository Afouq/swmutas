reg('pm',{id:'c2',t:'Topic 2: Project Management Process',en:'Topic 2: Project Management Process (Technology Context)',
src:'المصدر: سلايدات Topic 2 (36 سلايد). السلايدات 8 و15 و22 و23 و26 و28 و29 و30 و34 رسومات أو جداول صور بدون نص، فما قدرنا نقرأها. شرحنا اللي مكتوب حولها.',
body:`
<div class="box key"><b>خريطة الموضوع</b>Project life cycle و phases ← Product life cycles (SDLC) ← phase exits / kill points ← Adaptive Software Development (XP، Scrum، FDD، DSDM، Agile) ← مقارنة Scrum و Kanban ← شكل الـ iteration والأدوار ← PDCA ← الـ 5 Process Groups ← الـ 10 Knowledge Areas ← Waterfall مقابل Agile.</div>

<h1>1. دورة حياة المشروع والمنتج</h1>
<h2>Project Life Cycle <span class="sl">سلايد 3</span></h2>
<p>الـ <b>project life cycle</b> = مجموعة <b>phases</b> تقسم المشروع لقطع أصغر يسهل إدارتها. يحدد: إيش الشغل في كل phase، إيش الـ <b>deliverables</b> ومتى، مين مشارك، وكيف الإدارة تراقب وتوافق.</p>
<p>الـ <b>Deliverable</b> = منتج أو خدمة تنتج كجزء من المشروع (تقرير تقني، جلسة تدريب، قطعة hardware، أو جزء من الكود).</p>
<h2>Product Life Cycle (SDLC) <span class="sl">سلايد 4</span></h2>
<table class="stack"><thead><tr><th>Model</th><th>الفكرة</th></tr></thead><tbody>
<tr><td><b>Waterfall</b></td><td>مراحل خطية واضحة: analysis ← design ← construction ← testing ← support</td></tr>
<tr><td><b>Spiral</b></td><td>تطوير للـ waterfall، انعمل لمشاريع حكومية كبيرة</td></tr>
<tr><td><b>Incremental build</b></td><td>كل إصدار (release) يضيف قدرات جديدة</td></tr>
<tr><td><b>Prototyping</b></td><td>نبني prototype عشان نوضح متطلبات المستخدم</td></tr>
<tr><td><b>RAD</b></td><td>المطورين يشتغلون على prototype يتطور باستمرار</td></tr></tbody></table>
<h2>Phase exits / Kill points <span class="sl">سلايد 5</span></h2>
<p>مراجعة إدارية في نهاية كل phase تقرر: نكمل؟ نغير الاتجاه؟ ولا نوقف المشروع؟ وتضمن مشاركة الإدارة العليا طول المشروع.</p>

<h1>2. Adaptive Software Development (ASD)</h1>
<p>الـ <b>ASD</b> يفترض إن المتطلبات ما نقدر نحددها بوضوح من البداية، فنشتغل بطريقة مرنة وأقل تنظيما <span class="sl">سلايد 6</span>.</p>
<ul>
<li><b>Extreme Programming (XP)</b>: المبرمجين يشتغلون أزواج (pairs) ويكتبون اختبارات الكود حقهم. الفريق فيه مطورين ومدراء ومستخدمين. إصدارات صغيرة (مثلا كل 3 أسابيع)، فالزبون يتحكم أكثر.</li>
<li><b>Scrum</b>: تكرارات اسمها <b>sprints</b> (عادة 30 يومًا)، واجتماع يومي قصير اسمه <b>stand-up / daily scrum</b>.</li>
<li><b>Feature Driven Development (FDD)</b>: يسلم features ملموسة لها قيمة للعميل بشكل متكرر.</li>
<li><b>DSDM</b>: تطوير سريع وتسليم تكراري ومشاركة نشطة من المستخدم، منظم بس مرن.</li>
<li><b>Agile</b>: تعاون أكثر مع العميل، ما نخاف من التغيير، الناس في المركز، ونسلم برنامج شغال.</li>
</ul>
<p>الـ <b>Sprint</b> = فترة محددة ننجز فيها كمية شغل محددة، وفيها اجتماع يومي يحدّث حالة المهام <span class="sl">سلايد 7</span>.</p>
<h2>Scrum و Kanban و XP <span class="sl">سلايد 9 و10</span></h2>
<table class="stack"><thead><tr><th></th><th>Scrum</th><th>Kanban</th></tr></thead><tbody>
<tr><td>الأدوار</td><td>Product Owner، Scrum Master، Development Team</td><td>ما في أدوار رسمية</td></tr>
<tr><td>الاجتماعات</td><td>Sprint planning، daily scrum، sprint review، retrospective</td><td>ما في اجتماع إجباري</td></tr>
<tr><td>البورد</td><td>يتصفّر بين كل sprint</td><td>مستمر (persistent)</td></tr>
<tr><td>التغيير</td><td>ما نضيف شي وسط الـ sprint، ننتظر الـ sprint الجاي</td><td>نضيف أي وقت لو في سعة</td></tr>
<tr><td>الأولويات</td><td>ثابتة داخل الـ sprint</td><td>ممكن تتغير يوميا</td></tr>
<tr><td>التسليم</td><td>نهاية كل sprint بموافقة الـ product owner</td><td>مستمر (continuous delivery)</td></tr>
<tr><td>يناسب</td><td>مشاريع قصيرة فيها مهام معقدة</td><td>شغل متكرر ومستمر</td></tr></tbody></table>
<p><b>XP</b> يركز على الممارسات الهندسية والعمل الجماعي: إصدارات متكررة، اختبار صارم، تحسين مستمر. <b>Kanban</b> إطار بصري يركز على تدفق الشغل.</p>

<h1>3. شكل الـ Iteration والأدوار</h1>
<h2>الـ Iteration <span class="sl">سلايد 11 و12</span></h2>
<ol>
<li><b>Product Backlog</b>: قائمة كل المطلوب، مرتبة حسب الـ Product Owner.</li>
<li><b>Iteration Planning Meeting</b>: نراجع الـ backlog، نحدد الأهداف، نقدّر، ونلتزم (commit).</li>
<li><b>Iteration Backlog</b>: المهام اللي اخترناها، الفريق يفصّلها.</li>
<li><b>Daily stand-up</b> (كل 24 ساعة): إيش خلصت؟ إيش بسوي؟ إيش العوائق؟</li>
<li><b>Demo</b>: نعرض اللي سويناه.</li>
<li><b>Retrospective</b>: نراجع الطريقة (إيش مشى زين وكيف نتحسن).</li>
</ol>
<p>مدة الـ iteration من أسبوع لشهر، والنتيجة <b>potentially shippable product increment</b>.</p>
<h3>الـ User Story</h3>
<div class="box key"><b>الصيغة</b>"As a &lt;type of user&gt;, I want &lt;feature&gt; so that &lt;business value&gt;"<br>مثال السلايد: As a Student, I want to register my courses so that I can print/view my timetable.<br>القصص الزينة تحقق معايير <b>INVEST</b>.</div>
<h2>الأدوار <span class="sl">سلايد 13 و14</span></h2>
<table class="stack"><thead><tr><th>الدور</th><th>مهامه</th></tr></thead><tbody>
<tr><td><b>Product Owner</b></td><td>يرتب الـ backlog حسب الأولوية، يمثل العميل (proxy for the customer)، يقول إيش مهم وإيش لا</td></tr>
<tr><td><b>Scrum Master</b></td><td>مسؤول عن العملية، يدير الاجتماعات، يشيل العوائق (roadblocks)</td></tr>
<tr><td><b>Team Member</b></td><td>يختار شغله، يسأل، يتعاون، يبلغ عن التقدم والعوائق</td></tr>
<tr><td><b>Stakeholders</b></td><td>ليس مشاركين مباشرة في التطوير (مدراء، مستثمرين، مدققين)</td></tr></tbody></table>
<p>الـ Product Owner يعيد ترتيب الأولويات بعد كل iteration، والمهام اللي تحت في القائمة أقل تفصيل <span class="sl">سلايد 16</span>.</p>
<h2>PDCA في Agile <span class="sl">سلايد 18 و19</span></h2>
<p><b>Iterative development</b> = نقسم الشغل الكبير لقطع صغيرة نكررها ونحسنها، وكل iteration تبني على اللي قبلها.</p>
<ol><li><b>P (Plan)</b>: تخطيط المتطلبات والأهداف.</li><li><b>D (Design)</b>: التحليل والتصميم والتنفيذ (implementation).</li><li><b>C (Check)</b>: اختبار إن الـ deliverable يحقق المتطلبات، ولو لا نرجع.</li><li><b>A (Adjust)</b>: تقييم الـ iteration وتحديث الـ backlog.</li></ol>
<div class="box warn"><b>انتبهوا</b>المعروف عالميا PDCA = Plan, Do, Check, Act. السلايدات كاتبة D = Design و A = Adjust. في الامتحان اكتبوا مثل السلايدات.</div>
<h2>Iteration Planning <span class="sl">سلايد 20 و21</span></h2>
<p>نحدد الـ scope كفريق، نتفق على معنى <b>"done"</b>، ونخطط بقدر ما نقدر نلتزم. الجلسة: نراجع الأهداف ← اللوجستيات (velocity، الإجازات) ← نفهم الـ stories ← نقسمها tasks ← نلتزم. والاتفاق بطريقة <b>fist of five</b> (5 أصابع = موافق تماما، 1 = خلونا نناقش أكثر).</p>

<h1>4. Process Groups و Knowledge Areas</h1>
<h2>الـ 5 Process Groups <span class="sl">سلايد 24</span></h2>
<div class="box key"><b>بالترتيب</b>Initiating ← Planning ← Executing ← Monitoring &amp; Controlling ← Closing</div>
<h2>ليش الـ Life Cycle ليس نفس الـ Process Groups؟ <span class="sl">سلايد 25</span></h2>
<p>الـ <b>life cycle</b> يوصف مراحل المشروع (يبدأ، يتطور، ينتهي). الـ <b>process groups</b> طريقة لتنفيذ أي شغل معقد، فكل <b>phase</b> في الـ life cycle نفسها تمر على الخمس: مثلا phase "Feasibility" لازم تنبدأ، تنخطط، تتنفذ، تنراقب، وتنقفل.</p>
<h2>الـ 10 Knowledge Areas <span class="sl">سلايد 27</span></h2>
<ol><li>Integration</li><li>Scope</li><li>Time</li><li>Cost</li><li>Quality</li><li>Human Resource</li><li>Communications</li><li>Risk</li><li>Procurement</li><li>Stakeholder</li></ol>
<p>الـ knowledge areas = "المحتوى" (إيش ندير)، والـ process groups = "التسلسل" (متى). جدول الربط بينهم في السلايدات 29 و30 صورة.</p>
<div class="box ex"><b>سؤال النشاط (سلايد 35)</b>أي process group فيها أنشطة من كل الـ knowledge areas؟ الجواب المعروف: <b>Planning</b>. (هذا من معرفتنا بـ PMBOK، لأن الجدول في السلايدات صورة.)</div>

<h1>5. منهجية إدارة مشاريع IT</h1>
<p>الـ <b>methodology</b> = مجموعة مبادئ تساعد نحقق هدف المشروع. تقرير Pulse of the Profession 2018: تقريبا <b>71%</b> من المؤسسات تختار Agile <span class="sl">سلايد 31</span>.</p>
<table class="stack"><thead><tr><th>Waterfall</th><th>Agile</th></tr></thead><tbody>
<tr><td>خطي، كل المراحل مصممة من البداية للنهاية</td><td>مبادئ وقيم (Agile Manifesto 2001)</td></tr>
<tr><td>يناسب المشاريع المتكررة لما نعرف النتيجة بالضبط</td><td>مرن، نبدأ بسرعة بدون مواصفات تفصيلية</td></tr>
<tr><td></td><td>نسلم أجزاء مفيدة بسرعة ونعدل الـ scope. أمثلة: Scrum، XP، Kanban</td></tr></tbody></table>
<p>وفي <b>Hybrid</b> تجمع بين الاثنين <span class="sl">سلايد 34</span>.</p>
`,
defs:[
['Project life cycle','A collection of phases that break a project into smaller, manageable pieces.','سلايد 3'],
['Deliverable','A product or service produced as part of a project, e.g. a report or code segment.','سلايد 3'],
['SDLC','Systems development life cycle: a framework describing phases of developing information systems.','سلايد 4'],
['Phase exit / Kill point','Management review at the end of a phase to continue, redirect or terminate the project.','سلايد 5'],
['ASD','Adaptive software development: assumes requirements cannot be clearly expressed early, so uses a flexible approach.','سلايد 6'],
['Sprint','A fixed period (usually up to 30 days) in which a set amount of work is completed.','سلايد 7'],
['Daily stand-up','Short daily meeting: done since last meeting, will do next, obstacles.','سلايد 11'],
['Product backlog','A prioritized list of all desired features, improvements and bug fixes.','سلايد 13'],
['User story','"As a <user>, I want <feature> so that <business value>".','سلايد 12'],
['Product Owner','Prioritizes the backlog and acts as a proxy for the customer.','سلايد 13'],
['Scrum Master','Responsible for the process, facilitates meetings and removes roadblocks.','سلايد 13'],
['Retrospective','Inspect and adapt: review the process of the last iteration.','سلايد 11'],
['Process groups','Initiating, Planning, Executing, Monitoring & Controlling, Closing.','سلايد 24'],
['Knowledge areas','The 10 content areas: integration, scope, time, cost, quality, HR, communications, risk, procurement, stakeholder.','سلايد 27']],
quiz:[
['Management reviews at the end of each phase are called:',['Sprints','Phase exits or kill points','Stand-ups','Retrospectives'],1,'سلايد 5.'],
['Which life cycle model has well-defined, linear stages?',['Spiral','RAD','Waterfall','Prototyping'],2,'سلايد 4.'],
['In XP, developers:',['Work alone','Program in pairs and write tests for their own code','Never meet users','Release once a year'],1,'سلايد 6.'],
['In Scrum, a new item that arrives mid-sprint should:',['Be added immediately','Wait for the next sprint','Replace the sprint goal','Be deleted'],1,'سلايد 10.'],
['Which framework has no formal roles and a persistent board?',['Scrum','Kanban','Waterfall','Spiral'],1,'سلايد 10.'],
['Who prioritizes the product backlog?',['Scrum Master','Team member','Product Owner','External auditor'],2,'سلايد 13.'],
['Who removes roadblocks and facilitates agile meetings?',['Product Owner','Scrum Master','Stakeholder','Sponsor'],1,'سلايد 13.'],
['What is the correct order of the process groups?',['Planning, Initiating, Executing, Closing, Monitoring','Initiating, Planning, Executing, Monitoring & Controlling, Closing','Initiating, Executing, Planning, Closing, Monitoring','Planning, Executing, Initiating, Monitoring, Closing'],1,'سلايد 24.'],
['How many knowledge areas are listed in the slides?',['5','7','9','10'],3,'سلايد 27.'],
['Waterfall works best when:',['Requirements are unclear','The project is repeatable and the result is known','We want to start without specifications','Priorities change daily'],1,'سلايد 32.']],
recall:[
['إيش الفرق بين project life cycle و process groups؟','الـ life cycle يقسم المشروع لـ phases، والـ process groups (الخمسة) تنطبق على كل phase.'],
['عددوا الـ 5 process groups بالترتيب.','Initiating، Planning، Executing، Monitoring & Controlling، Closing.'],
['عددوا الـ 10 knowledge areas.','Integration، Scope، Time، Cost، Quality، HR، Communications، Risk، Procurement، Stakeholder.'],
['اكتبوا صيغة الـ user story.','As a <type of user>, I want <feature> so that <business value>.'],
['إيش الأسئلة الثلاثة في الـ daily stand-up؟','إيش خلصت من آخر اجتماع، إيش بسوي للاجتماع الجاي، وإيش العوائق.'],
['قارنوا بين Scrum و Kanban في الأدوار والتغيير.','Scrum: 3 أدوار، ما نغير وسط الـ sprint. Kanban: ما في أدوار رسمية، ونضيف أي وقت.'],
['إيش مهام الـ Product Owner والـ Scrum Master؟','PO: يرتب الـ backlog ويمثل العميل. SM: مسؤول عن العملية ويدير الاجتماعات ويشيل العوائق.']],
sum:`<h3>Topic 2: Project Management Process</h3><ul>
<li>A project life cycle is a collection of phases; phase exits (kill points) decide whether to continue.</li>
<li>SDLC models: waterfall, spiral, incremental build, prototyping, RAD.</li>
<li>Adaptive software development assumes unclear early requirements: XP, Scrum, FDD, DSDM, Agile.</li>
<li>Scrum uses sprints, three roles (Product Owner, Scrum Master, Team) and fixed priorities per sprint; Kanban has no formal roles and continuous flow.</li>
<li>An iteration: backlog, planning, daily stand-ups, demo, retrospective. User stories follow "As a..., I want... so that...".</li>
<li>Agile iterative PDCA (slides): Plan, Design, Check, Adjust.</li>
<li>Five process groups: initiating, planning, executing, monitoring and controlling, closing; each phase uses them.</li>
<li>Ten knowledge areas from integration to stakeholder management.</li>
<li>Waterfall suits repeatable projects; Agile offers flexibility (about 71% of organizations use it).</li></ul>`});
