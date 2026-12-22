reg('oo',{id:'c24',t:'Chapter 2.4: State Machine Diagram and CRC Card',en:'Chapter 2.4: UML State Machine Diagram and CRC Card',
src:'المصدر: ملف Chapter 2.4. رسمة الـ general format ورسمة المكتبة صور. حل آلة القهوة ما موجود في الملف، فكتبناه بالخطوات.',
body:`
<div class="box key"><b>خريطة الفصل</b>State ← initial و final ← actions و activities ← events الأربعة ← transition و transition string ← self-transition، fork/join، decision ← خطوات الرسم ← أمثلة (ATM، آلة القهوة، المكتبة) ← OO analysis وطرق تحديد الـ objects ← CRC card.</div>
<div class="box warn"><b>ملاحظة على السلايدات</b>سلايد الـ Actions يعطي entry و exit كمثال على actions مربوطة بالـ transitions. الأدق إن <code>entry/</code> و <code>exit/</code> نكتبها <b>داخل الـ state</b>: تتنفذ لما ندخل الحالة أو نطلع منها. الفكرة الصح إنها actions <b>ذرية ما تنقطع</b>.</div>

<h1>Part 1: State Machine Diagram</h1>
<h2>State</h2>
<p>مجموعة قيم توصف الـ object في لحظة معينة: نقطة في حياته يحقق فيها شرط، أو يسوي action، أو ينتظر حدث. رسمتها <b>مستطيل بزوايا دائرية</b> واسمها داخلها.</p>
<p>للـ state: اسم، actions، <b>internal transitions</b> (ما تغير الحالة)، و<b>sub-states</b> (حالات داخلية متداخلة أو متوازية).</p>
<table class="stack"><tr><th>الرمز</th><th>الرسم</th><th>ملاحظة</th></tr>
<tr><td><b>Initial state</b></td><td>دائرة معبّاة</td><td>initial pseudo-state، والسهم منها يوصل لأول حالة حقيقية</td></tr>
<tr><td><b>Final state</b></td><td>دائرتين متداخلتين (bull's eye)</td><td>الـ closed loop state machine ما لها final، والـ object يعيش لين يطفى النظام كله</td></tr></table>

<h2>Action ضد Activity</h2>
<table class="stack"><tr><th></th><th>Action</th><th>Activity</th></tr>
<tr><td>مربوط بـ</td><td>transition</td><td>state</td></tr>
<tr><td>طبيعته</td><td><b>atomic</b>، ما ينقطع</td><td>مستمر (non-atomic)، يكمل لين يخلص أو يستمر</td></tr>
<tr><td>أمثلة</td><td>استدعاء operation، إنشاء أو حذف object، إرسال signal</td><td>ينقطع لما يجي event يطلعنا من الحالة</td></tr></table>

<h2>Events الأربعة</h2>
<p>الـ event = حدث مهم يقدر يشغل transition. يظهر على السهم بين الحالات أو داخل الحالة.</p>
<table class="stack"><tr><th>النوع</th><th>متى يصير</th><th>مثال</th></tr>
<tr><td><b>Signal event</b></td><td>وصول رسالة أو signal <b>asynchronous</b></td><td>إشارة من جهاز</td></tr>
<tr><td><b>Call event</b></td><td>وصول استدعاء operation</td><td><code>returned()</code></td></tr>
<tr><td><b>Time event</b></td><td>بعد ما يمر وقت معين، من دخول الحالة إذا ما حددنا بداية</td><td><code>after(2 seconds)</code></td></tr>
<tr><td><b>Change event</b></td><td>لما شرط يصير true والـ object في الحالة المطلوبة</td><td><code>when(date = 27 October 2019)</code></td></tr></table>

<h2>Transition</h2>
<p>علاقة بين حالتين: لما تتحقق events وشروط معينة، الـ object يسوي actions وينتقل للحالة الثانية. مكوناته: <b>source state، event trigger، action، target state</b>.</p>
<div class="box key"><b>Transition string</b><code>event-signature [guard condition] / action-expression</code><br>مثال: <code>insertCoin(amount) [amount &lt; price] / returnCoins()</code></div>
<ul><li>على الـ state chart فيه نوع سهم واحد بس، فالفرق بين call و signal نعرفه من رسم ثاني مثل الـ interaction diagram.</li>
<li>لو الـ event صار و<b>الـ guard صح</b> ← ينتقل (fired). لو الـ guard غلط ← الـ event ينرمى. الـ guard ينفحص <b>مرة وحدة</b> وقت الـ event.</li>
<li>بدون guard ← كل trigger يسبب انتقال.</li>
<li><b>Unlabeled transition</b>: ما فيه event ولا guard، ينتقل فوراً، وممكن يكون فيه action.</li>
<li>الـ change event كأن الشرط ينفحص <b>باستمرار</b>، عكس الـ guard.</li></ul>
<table class="stack"><tr><th>الرمز</th><th>المعنى</th></tr>
<tr><td><b>Self-transition</b></td><td>المصدر والهدف نفس الحالة (سهم يرجع لنفس الحالة)</td></tr>
<tr><td><b>Fork</b></td><td>transition واحد ينقسم لعدة transitions متوازية</td></tr>
<tr><td><b>Join</b></td><td>المتوازية ترجع وحدة</td></tr>
<tr><td><b>Decision</b></td><td>معين فيه شرط، والمسار حسب نتيجة الـ guard</td></tr></table>

<h2>خطوات بناء behavioral state machine</h2>
<ol><li>حددوا السياق (أي object).</li><li>حددوا الحالات initial و final و stable.</li><li>رتبوا مرور الـ object على الحالات.</li><li>حددوا الـ events والـ actions والـ guards على الانتقالات.</li><li>تحققوا من الرسم.</li></ol>
<p>نستخدمه للـ objects اللي يختلف تصرفها حسب حالتها.</p>

<h2>مثال محلول 1: ATM والـ PIN</h2>
<ol><li>Initial ← <b>Input PIN</b></li><li>Input PIN ← <b>Menu Selection</b>: <code>[Correct PIN inputted]</code></li><li>Self-transition على Input PIN: <code>[Incorrect PIN, Input_Try &lt; 3]</code></li><li>Input PIN ← <b>Capture Card</b>: <code>[Input_Try = 3]</code></li></ol>

<h2>مثال محلول 2: آلة القهوة</h2>
<ol><li>Initial ← <b>Waiting for Selection</b></li><li>Waiting for Selection ← <b>Displaying Price</b>: <code>selectItem()</code></li><li>Displaying Price ← <b>Waiting for Coins</b></li>
<li>Waiting for Coins ← Decision على المبلغ:<br><code>[amount &lt; price] / returnCoins()</code> ← يرجع <b>Waiting for Selection</b><br><code>[amount = price]</code> ← <b>Dispensing Product</b></li>
<li>Dispensing Product ← <b>Waiting for Selection</b> (closed loop، فما فيه final state).</li></ol>

<h2>مثال 3: كتاب في المكتبة</h2>
<p>حالتين: <b>On loan</b> و <b>On the shelf</b>. Initial ← On the shelf. <code>borrowed()</code> من الرف للإعارة، و <code>returned()</code> من الإعارة للرف.</p>

<h1>Part 2: Object Oriented Analysis</h1>
<ul><li>يسهل الانتقال للتصميم والبرمجة الكائنية.</li><li>بعض المستخدمين يحسون الـ object models ليس طبيعية، ويفضلون نظرة وظيفية، فنكملها بـ activity أو data-flow models.</li>
<li>نمثل كيانات العالم الحقيقي بـ <b>classes</b>، وما نحط تفاصيل الـ objects الفردية.</li>
<li>أنواع الـ object models: كيف الـ classes مرتبطة، كيف الـ objects تتجمع (aggregation)، وكيف تتفاعل.</li></ul>
<h2>طرق تحديد الـ objects</h2>
<table class="stack"><tr><th>الطريقة</th><th>الفكرة</th></tr>
<tr><td><b>Grammatical analysis</b></td><td>من وصف النظام: الأسماء (nouns) = objects و attributes، والأفعال (verbs) = operations</td></tr>
<tr><td><b>Tangible entities</b></td><td>أشياء (aircraft)، أدوار (manager)، أحداث (request)، تفاعلات (meetings)، أماكن (offices)، وحدات (companies)</td></tr>
<tr><td><b>Behavioral approach</b></td><td>نفهم سلوك النظام، نوزعه، ونعرف مين يبدأه ويشارك فيه. المشاركين المهمين = objects</td></tr>
<tr><td><b>Scenario-based</b></td><td>نحلل كل سيناريو ونطلع منه الـ objects والـ attributes والـ operations. الـ CRC cards تدعم هالطريقة</td></tr></table>

<h2>CRC Card</h2>
<p><b>Class-Responsibility-Collaborator</b>: تقنية تحليل بسيطة وقوية، تجمع المستخدمين والمحللين والمطورين على فهم واحد. كل كرت فيه ثلاث أقسام:</p>
<ol><li><b>Class:</b> مجموعة objects متشابهة.</li><li><b>Responsibility:</b> أي شي الـ class <b>يعرفه أو يسويه</b>.</li><li><b>Collaborator:</b> class ثاني نستخدمه عشان نجيب معلومات أو نسوي actions.</li></ol>
<div class="box ex"><b>مثال: Adviser</b><table class="stack"><tr><th>Responsibilities</th><th>Collaborators</th></tr><tr><td>Check the status of the student<br>Approve courses<br>Save courses<br>Update the advisee file</td><td>Course<br>Student<br>Advisee-File</td></tr></table>
من السيناريو: المرشد يشوف حالة الطالب (probation أقل من خمس مواد، regular خمس مواد)، يوافق ويحفظ ويحدث ملف الطالب.</div>
`,
defs:[
['State','قيم توصف الـ object في لحظة. مستطيل بزوايا دائرية.','State'],
['Initial pseudo-state','دائرة معبّاة، والسهم منها لأول حالة حقيقية.','Initial and Final'],
['Final state','دائرتين متداخلتين. الـ closed loop ما لها final.','Initial and Final'],
['Action','عملية atomic ما تنقطع، مربوطة بالـ transition.','Actions'],
['Activity','عملية مستمرة مربوطة بالـ state، تنقطع بـ event.','Actions'],
['Signal event','وصول رسالة asynchronous.','Events'],
['Call event','وصول استدعاء operation.','Events'],
['Time event','بعد وقت محدد، مثل after(2 seconds).','Events'],
['Change event','لما شرط يصير true، مثل when(...).','Events'],
['Transition string','event [guard] / action.','Transition'],
['Guard condition','شرط ينفحص مرة وحدة وقت الـ event.','Transition'],
['Unlabeled transition','بدون event ولا guard، ينتقل فوراً.','Transition'],
['Self-transition','المصدر والهدف نفس الحالة.','Self-Transition'],
['Fork / Join','تقسيم لمسارات متوازية، وتجميعها.','Synchronization'],
['CRC card','Class، Responsibility (يعرف أو يسوي)، Collaborator.','CRC Card'],
['Grammatical analysis','الأسماء objects والأفعال operations.','Object identification']],
quiz:[
['A state is drawn as:',['An oval','A rounded rectangle','A diamond','A bar'],1,'والـ use case بيضاوي.'],
['The final state is drawn as:',['A filled circle','Concentric circles (bull\'s eye)','A circle with X','A diamond'],1,'الدائرة المعبّاة للبداية.'],
['Which is atomic and not interruptible?',['Activity','Action','State','Sub-state'],1,'الـ activity مستمر.'],
['after(2 seconds) is a:',['Signal event','Call event','Time event','Change event'],2,'من دخول الحالة.'],
['when(date = 27 October 2019) is a:',['Change event','Time event','Call event','Signal event'],0,'يصير لما الشرط يتحقق.'],
['Arrival of an asynchronous signal is a:',['Call event','Signal event','Time event','Change event'],1,'والـ call لاستدعاء operation.'],
['The transition string format is:',['action [guard] / event','event [guard] / action','[guard] event / state','state / event'],1,'الحدث ثم الشرط ثم الـ action.'],
['If the event occurs but the guard is false:',['The transition fires anyway','The event is discarded','The guard is checked again later','The machine stops'],1,'الـ guard ينفحص مرة وحدة.'],
['A transition whose source and target are the same state is:',['Fork','Self-transition','Join','Unlabeled'],1,'سهم يرجع لنفس الحالة.'],
['In the ATM example, after three wrong PINs the next state is:',['Menu Selection','Input PIN','Capture Card','Final'],2,'Input_Try = 3.'],
['In a CRC card, "a class used to get information for the class at hand" is a:',['Responsibility','Collaborator','Attribute','State'],1,'الكلاس المتعاون.'],
['In grammatical analysis, verbs become:',['Objects','Attributes','Operations','Actors'],2,'والأسماء objects.'],
['A closed loop state machine:',['Has two final states','Has no final state','Has no initial state','Has no transitions'],1,'الـ object يعيش لين النظام يطفى.']],
recall:[
['عرفوا الـ state ورسمتها، وإيش اللي فيها.','مجموعة قيم توصف الـ object بلحظة. مستطيل بزوايا دائرية. فيها اسم، actions، internal transitions، sub-states.'],
['فرقوا بين action و activity.','Action ذري ما ينقطع ومربوط بالـ transition. Activity مستمر ومربوط بالـ state، وينقطع بـ event.'],
['عددوا أنواع الـ events الأربعة مع مثال لكل واحد.','Signal (رسالة async)، Call (استدعاء operation)، Time (after 2 seconds)، Change (when date = ...).'],
['اكتبوا صيغة الـ transition string واشرحوا متى ينتقل.','event [guard] / action. ينتقل لو صار الـ event والـ guard صح. لو غلط ينرمى الـ event.'],
['عددوا خطوات بناء الـ state machine.','السياق، الحالات initial و final و stable، ترتيبها، الـ events والـ actions والـ guards، التحقق.'],
['ارسموا بالكلام state machine للـ ATM PIN.','Input PIN ← Menu Selection [Correct]، self-transition [Incorrect, Try &lt; 3]، Capture Card [Try = 3].'],
['إيش أقسام الـ CRC card؟ وطلعوا كرت الـ Adviser.','Class، Responsibilities، Collaborators. Adviser: check status، approve، save، update file. Collaborators: Course، Student، Advisee-File.'],
['عددوا الطرق الأربع لتحديد الـ objects.','Grammatical analysis، tangible entities، behavioral approach، scenario-based (مع CRC).']],
sum:`<h3>Chapter 2.4 in English</h3><ul>
<li>State: values describing an object at a point in time; rounded rectangle; has name, actions, internal transitions, sub-states. Initial = filled circle; final = bull's eye; closed loop machines have no final state.</li>
<li>Action: atomic, on transitions. Activity: ongoing, in states, interrupted by an event.</li>
<li>Events: signal (async message), call (operation call), time (after(...)), change (when(...)).</li>
<li>Transition: source, event, action, target. String: event [guard] / action. Guard checked once; false guard discards the event. Unlabeled transitions fire immediately. Self-transition, fork, join, decision.</li>
<li>Steps: context, initial/final/stable states, order, events/actions/guards, validate.</li>
<li>OO analysis: model real-world entities as classes. Object identification: grammatical analysis (nouns/verbs), tangible entities, behavioral approach, scenario-based with CRC cards.</li>
<li>CRC card: Class, Responsibilities (knows or does), Collaborators.</li></ul>`});
