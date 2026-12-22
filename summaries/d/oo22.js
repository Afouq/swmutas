reg('oo',{id:'c22',t:'Chapter 2.2: Use Case and Activity Diagrams',en:'Chapter 2.2: UML Use Case and Activity Diagrams',
src:'المصدر: ملف Chapter 2.2. الرسومات والحلول (Hotel و ATM و Library و Bookstore و Customer Sales) صور، فكتبنا الحلول بالخطوات. الأهداف تذكر use case descriptions، بس السلايدات ما تشرحها.',
body:`
<div class="box key"><b>خريطة الفصل</b><b>Use case:</b> ليش نستخدمه ← العناصر (subject، actor، use case، association) ← أنواع العلاقات الخمسة (generalization للـ actor والـ use case، include، extend، association) ← أمثلة.<br><b>Activity:</b> العقد (initial، final، decision، merge، fork، join) ← swimlanes ← edges ← أمثلة محلولة.</div>

<h1>Part 1: Use Case Diagram</h1>
<p>نحول المتطلبات لـ functional models <b>منطقية</b> (ما تهتم هل التنفيذ يدوي أو بالكمبيوتر). الـ use case يوضح كيف النظام يتعامل مع بيئته.</p>
<h2>ليش نستخدمه؟</h2>
<ul><li>نحدد الوظائف وكيف الأدوار تتعامل معها (الهدف الأساسي).</li><li>صورة عامة للنظام بدون تفاصيله الداخلية.</li><li>نحدد العوامل الداخلية والخارجية.</li><li>يجاوب: <b>النظام لمنو؟</b> (actors) و<b>إيش لازم يسوي؟</b> (use cases). كل الـ use cases مع بعض = متطلبات النظام.</li></ul>

<h2>العناصر</h2>
<table class="stack"><tr><th>العنصر</th><th>الشرح</th><th>الرسم</th></tr>
<tr><td><b>Subject / system boundary</b></td><td>النظام اللي نصممه، ونطاقه</td><td>مستطيل واسمه فوق، الـ use cases داخله والـ actors برا</td></tr>
<tr><td><b>Actor</b></td><td><b>دور</b> ليس شخص محدد: شخص أو منظمة أو نظام خارجي</td><td>stick man واسمه تحته أو فوقه</td></tr>
<tr><td><b>Use case</b></td><td>عملية رئيسية تفيد المستخدم، اسمها <b>فعل + اسم</b> (Withdraw Cash، Place Order)</td><td>بيضاوي (oval)</td></tr>
<tr><td><b>Association</b></td><td>الـ actor والـ use case يتواصلون</td><td>خط متصل</td></tr></table>
<ul><li><b>Primary actor</b>: يبدأ الـ use case ويستفيد مباشرة، عادة <b>يسار</b> النظام.</li><li><b>Secondary actor</b>: يساعد، عادة <b>يمين</b> النظام.</li><li>اسم الـ actor الـ abstract يتكتب <i>مائل</i>، وكل actor لازم له اسم.</li></ul>
<div class="box warn"><b>إيش ليس use case؟</b>السلوك الداخلي للنظام. مثلاً في الكاميرا: Open Shutter و Close Shutter و Flash ليس use cases، لأنها ليس هدف للمستخدم. الهدف "Take Photo".</div>

<h2>خطوات تحديد الـ use cases</h2>
<ol><li>نراجع المتطلبات.</li><li>نحدد حدود النظام.</li><li>نحدد الـ primary actors وأهدافهم.</li><li>نحدد العمليات والـ use cases الرئيسية.</li><li>نراجع: نقسم أو ندمج، ونضيف الناقص.</li></ol>

<h2>أنواع العلاقات الخمسة</h2>
<table class="stack"><tr><th>العلاقة</th><th>المعنى</th><th>الرسم والاتجاه</th><th>مثال</th></tr>
<tr><td><b>Actor generalization</b></td><td>actor يورث أدوار actor ثاني وعنده use cases خاصة</td><td>خط متصل بمثلث كبير للأب</td><td>Web Client ← Administrator، Editor، Customer</td></tr>
<tr><td><b>Use case generalization</b></td><td>use case ابن يورث ويقدر يغير سلوك الأب</td><td>نفس الرسم</td><td>Web User Authentication ← Login، Remember Me، Single Sign-On</td></tr>
<tr><td><b>&lt;&lt;include&gt;&gt;</b></td><td>سلوك <b>إجباري</b> يدخل في الـ base (مثل subroutine)</td><td>خط متقطع من الـ <b>base</b> إلى الـ <b>included</b></td><td>Deposit Funds و Withdraw Cash يشملون Customer Authentication</td></tr>
<tr><td><b>&lt;&lt;extend&gt;&gt;</b></td><td>سلوك <b>اختياري</b> ينضاف للـ base</td><td>خط متقطع من الـ <b>extending</b> إلى الـ <b>base</b></td><td>Get Help On Registration يمدد Registration</td></tr>
<tr><td><b>Association</b></td><td>actor مع use case</td><td>خط متصل</td><td>Customer مع Manage Account</td></tr></table>
<div class="box key"><b>اتجاه السهم (أكثر غلطة)</b><b>include</b>: السهم يطلع من الأساسي ويروح للمشمول (الأساسي "يحتاج" الثاني).<br><b>extend</b>: السهم يطلع من الإضافي ويروح للأساسي (الإضافي "يضيف على" الأساسي).<br>نستخدم include لما في سلوك مشترك بين use cases، أو نبي نقسم use case كبير.</div>
<p>قواعد الـ association: كل actor لازم مربوط بـ use case واحد على الأقل، والـ actor يربط بأكثر من use case، والـ use case ممكن له أكثر من actor.</p>

<div class="box ex"><b>مثال الفندق محلول</b>Subject: Hotel System.<br>Actors: <code>Customer</code> (abstract) ← <code>Tour Group Customer</code> و <code>Individual Customer</code> (generalization)، و <code>Booking Clerk</code>، و <code>Receptionist</code>.<br>Use cases: Book Room، Cancel Booking (Customer و Booking Clerk)، Check In، Check Out (Customer و Receptionist).</div>

<h1>Part 2: Activity Diagram</h1>
<p>يرسم <b>العمليات</b> وكيف الشغل يمشي، وحركة البيانات بين الأنشطة. نطلعه من الـ use cases.</p>
<p><b>Activity</b>: سلوك له parameters يتمثل كتدفق أفعال منظم. يرسم مستطيل بزوايا دائرية، وممكن له «precondition» و «postcondition».</p>

<h2>العقد (Nodes)</h2>
<table class="stack"><tr><th>العقدة</th><th>الشغل</th><th>الرسم</th></tr>
<tr><td><b>Initial</b></td><td>بداية التدفق (ممكن أكثر من وحدة)</td><td>دائرة صغيرة معباية</td></tr>
<tr><td><b>Flow final</b></td><td>تنهي <b>تدفق واحد</b> بس</td><td>دائرة فيها X</td></tr>
<tr><td><b>Activity final</b></td><td>توقف <b>كل</b> التدفقات (جديدة في UML 2.0)</td><td>دائرة معباية داخل دائرة (bull's eye)</td></tr>
<tr><td><b>Decision</b></td><td>داخل واحد وطلع واحد من أكثر من خيار حسب الشرط [guard]، و "else" لخط واحد بس</td><td>معين</td></tr>
<tr><td><b>Merge</b></td><td>يجمع بدائل في خط واحد، <b>ما يزامن</b></td><td>معين، داخل أكثر من خط وطالع واحد</td></tr>
<tr><td><b>Fork</b></td><td>يقسم لتدفقات <b>متوازية</b></td><td>خط عريض، داخل واحد وطالع أكثر</td></tr>
<tr><td><b>Join</b></td><td>يزامن التدفقات المتوازية</td><td>خط عريض، داخل أكثر وطالع واحد</td></tr></table>
<div class="box key"><b>لا تخلطون</b>Decision و Merge = <b>بدائل</b> (يا هذا يا هذا) ورسمتهم معين.<br>Fork و Join = <b>توازي</b> (الاثنين مع بعض) ورسمتهم خط عريض.</div>

<h2>Swimlanes و Edges</h2>
<ul><li><b>Activity partition / swimlane</b>: يجمع الأفعال حسب منو يسويها (قسم أو شخص)، أفقي أو عمودي.</li><li><b>Activity edge</b>: سهم بين العقد، فيه control flow و object flow، وممكن له اسم.</li></ul>

<h2>أمثلة محلولة (الرسومات صور، فهذي الخطوات)</h2>
<div class="box ex"><b>ATM سحب فلوس</b>Initial ← Enter Access Code ← Verify ← Decision:<br>[incorrect] ← Handle Incorrect Code ← Decision: [not resolved] ← Activity Final، [resolved] ← Merge<br>[correct] ← Merge ← Ask Amount ← <b>Fork</b>: (Prepare to Print Receipt) و (Check Amount Available ← Decision: [available] Dispense Cash، [not] ...) ← <b>Join</b> ← Finish Transaction ← Print Receipt ← Final.</div>
<div class="box ex"><b>المكتبة</b>Swimlanes: Member و Librarian.<br>Member: Decision [borrow] Find Book on Shelf ← Wait in Queue، [return] Wait in Queue ← Merge.<br>Librarian: Decision [borrow] Record Borrowing، [return] <b>Fork</b> ← Record Return و Put Book Back ← <b>Join</b> ← Merge ← Process Next Member.</div>
<div class="box ex"><b>Customer Sales</b>Swimlanes: Customer و Sales و Stockroom.<br>Customer: Request Service ← Sales: Take Order ← Stockroom: Fill Order ← Sales: Deliver Order ← Customer: Collect Order. ودفع العميل (Pay) يمشي بالتوازي بعد الطلب.</div>
`,
defs:[
['Use case diagram','يوضح منو يتعامل مع النظام وإيش يسوي','Ch2.2'],
['Subject','النظام اللي نصممه، مستطيل والـ use cases داخله','Ch2.2'],
['Actor','دور يلعبه شخص أو منظمة أو نظام خارجي','Ch2.2'],
['Primary actor','يبدأ الـ use case ويستفيد مباشرة، يسار النظام','Ch2.2'],
['Secondary actor','يساعد الـ primary، يمين النظام','Ch2.2'],
['Use case','عملية رئيسية تفيد الـ actor، اسمها فعل + اسم','Ch2.2'],
['Include','سلوك إجباري، السهم من الـ base للـ included','Ch2.2'],
['Extend','سلوك اختياري، السهم من الـ extending للـ base','Ch2.2'],
['Actor generalization','actor يورث أدوار actor ثاني','Ch2.2'],
['Activity diagram','يرسم تدفق العمليات وحركة البيانات','Ch2.2'],
['Initial node','بداية التدفق، دائرة معباية','Ch2.2'],
['Flow final node','ينهي تدفق واحد، دائرة فيها X','Ch2.2'],
['Activity final node','يوقف كل التدفقات، bull eye','Ch2.2'],
['Decision node','يختار خط واحد حسب الشرط، معين','Ch2.2'],
['Merge node','يجمع بدائل بدون مزامنة، معين','Ch2.2'],
['Fork node','يقسم لتدفقات متوازية، خط عريض','Ch2.2'],
['Join node','يزامن التدفقات المتوازية، خط عريض','Ch2.2'],
['Swimlane','قسم يجمع الأفعال حسب منو يسويها','Ch2.2']],
quiz:[
['An actor represents:',['A specific person','A role','A use case','A class'],1,'دور ليس شخص محدد.'],
['Use case names follow the pattern:',['Noun only','Verb + noun','Adjective + noun','Noun + verb'],1,'مثل Withdraw Cash.'],
['Primary actors are usually drawn on the:',['Right','Left','Top','Inside the boundary'],1,'والـ secondary على اليمين.'],
['Optional behavior added to a base use case uses:',['include','extend','generalization','association'],1,'include للإجباري.'],
['In an include relationship, the dashed arrow points:',['From included to base','From base to included','Both ways','No arrow'],1,'الأساسي يحتاج المشمول.'],
['Open Shutter in a camera system is:',['A good use case','An internal behavior, not a use case','An actor','A subject'],1,'ليس هدف للمستخدم.'],
['Which node stops ALL flows in an activity?',['Flow final','Activity final','Merge','Join'],1,'الـ flow final يوقف تدفق واحد.'],
['Which node splits a flow into concurrent flows?',['Decision','Merge','Fork','Join'],2,'والـ join يجمعها.'],
['Merge should NOT be used to:',['Bring alternate flows together','Synchronize concurrent flows','Accept a single outgoing flow','Combine with a decision'],1,'المزامنة للـ join.'],
['Swimlanes group actions by:',['Time','Who performs them','Data type','Use case'],1,'قسم أو شخص.'],
['Deposit Funds and Withdraw Cash both use Customer Authentication. The relationship is:',['extend','include','generalization','association'],1,'سلوك مشترك وإجباري.']],
recall:[
['إيش السؤالين اللي يجاوبهم الـ use case diagram؟','النظام لمنو (actors) وإيش لازم يسوي (use cases).'],
['عددوا أنواع العلاقات الخمسة في الـ use case diagram.','Actor generalization، use case generalization، include، extend، association.'],
['إيش الفرق بين include و extend من ناحية المعنى والسهم؟','include إجباري والسهم من الأساسي للمشمول. extend اختياري والسهم من الإضافي للأساسي.'],
['إيش الفرق بين flow final و activity final؟','flow final ينهي تدفق واحد (دائرة فيها X)، و activity final يوقف كل التدفقات (bull eye).'],
['إيش الفرق بين decision/merge و fork/join؟','decision و merge للبدائل ورسمتهم معين. fork و join للتوازي ورسمتهم خط عريض.'],
['ارسموا بالكلام use case diagram للفندق.','Customer (abstract) ← Tour Group و Individual. الـ use cases: Book، Cancel مع Booking Clerk، و Check In، Check Out مع Receptionist.'],
['ليش Open Shutter ليس use case؟','لأنه سلوك داخلي للنظام ليس هدف يبيه المستخدم.']],
sum:`<h3>Chapter 2.2 in English</h3><ul>
<li>Use case diagram answers who the system is for (actors) and what it must do (use cases). Elements: subject boundary, actors (roles; primary left, secondary right), use cases (verb + noun ovals), associations.</li>
<li>Relationships: actor generalization, use case generalization, include (mandatory, base → included), extend (optional, extending → base), association.</li>
<li>Internal behaviors are not use cases.</li>
<li>Activity diagram nodes: initial (filled circle), flow final (circle with X), activity final (bull's eye, stops all flows), decision/merge (diamond, alternatives), fork/join (bar, concurrency).</li>
<li>Swimlanes group actions by who performs them; edges carry control or object flow.</li></ul>`});
