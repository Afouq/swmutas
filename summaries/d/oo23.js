reg('oo',{id:'c23',t:'Chapter 2.3: Sequence Diagram',en:'Chapter 2.3: UML Sequence Diagram',
src:'المصدر: ملف Chapter 2.3. رسومات الأمثلة (المكتبة الإلكترونية، المكالمة، تسجيل الدخول) صور، فكتبنا الحلول بالخطوات.',
body:`
<div class="box key"><b>خريطة الفصل</b>Behavioral model ← sequence diagram ومحوريه ← lifelines بأنواعها ← execution ← أنواع الرسائل وأسهمها ← خطوات الرسم ← fragments (opt، alt، loop، ref) ← مثالين محلولين.</div>
<div class="box warn"><b>ملاحظات على السلايدات</b><ul>
<li>الأهداف في أول الملف منسوخة من فصل الـ use case (use case descriptions و activity). هذا الفصل عن الـ sequence بس.</li>
<li>سلايد يقول "A system should only have one behavioral model". المقصود طبقة سلوك وحدة للنظام، بس عملياً نرسم أكثر من sequence diagram، واحد لكل سيناريو. احفظوا الجملة لو انسألتوا عنها حرفياً.</li></ul></div>

<h2>Behavioral (Dynamic) Model</h2>
<p>يوصف <b>control structure</b> للنظام: إيش يصير، وكيف الـ objects تتعامل مع بعض عشان النظام يشتغل. يشمل ترتيب العمليات، حالات الـ objects، وتفاعلها. اسمه الثاني <b>Dynamic Modeling</b>.</p>
<p>رسوماته الديناميكية: <b>Sequence</b>، <b>Communication (collaboration)</b>، <b>State machine (statechart)</b>. الـ sequence والـ communication مع بعض اسمهم <b>interaction diagrams</b> لأنهم يبينون التفاعل بالرسائل.</p>

<h2>Sequence Diagram</h2>
<ul><li>يبين أي object يكلم أي object، وأي رسالة تبدأ التواصل.</li><li>البعد المهم فيه هو <b>الوقت</b>، ويوضح <b>سيناريو واحد</b>.</li>
<li><b>المحور الأفقي:</b> مين اللي يشتغل (participants). <b>المحور العمودي:</b> الوقت، كل ما نزلنا تحت تقدم الوقت.</li>
<li>الـ object مستطيل واسمه تحته خط، الرسائل أسهم، والرسم يبدأ عادة بسهم <b>found message</b> ما له مرسل مرسوم.</li></ul>

<h2>Lifeline</h2>
<p>مستطيل فوق (head) وتحته خط عمودي (ممكن متقطع) يمثل عمر الـ participant. الـ lifelines ما تتداخل.</p>
<table class="stack"><tr><th>النوع</th><th>معناه</th><th>مثال</th></tr>
<tr><td><b>Actor</b></td><td>لما الرسم تابع لـ use case</td><td>Customer</td></tr>
<tr><td><b>Entity</b></td><td>بيانات النظام</td><td>Customer entity تدير بيانات العميل</td></tr>
<tr><td><b>Boundary</b></td><td>حد النظام اللي يتعامل معه المستخدم</td><td>شاشات، قوائم، database gateway</td></tr>
<tr><td><b>Control</b></td><td>المدير اللي ينظم التفاعل بين الـ boundary والـ entity (وسيط)</td><td>LoginChecker</td></tr></table>
<div class="box ex"><b>طريقة الحفظ</b>المستخدم يلمس <b>boundary</b>، الـ boundary تسأل <b>control</b>، والـ control يجيب البيانات من <b>entity</b>.</div>

<h2>Execution (Activation)</h2>
<p>مستطيل رفيع على الـ lifeline، يمثل فترة يكون فيها الـ participant: ينفذ سلوك، أو يرسل signal، أو ينتظر رد. له بداية ونهاية (start و finish occurrence). ممكن يكون مستطيل أعرض مكتوب عليه اسم الـ action.</p>
<ul><li><b>Overlapping executions</b> على نفس الـ lifeline = الـ object يرسل رسالة لنفسه (message to self) أو callback.</li><li>لما object يكون ينتظر object ثاني يخلص، الـ activation حقه يبقى مفتوح لأنه على الـ stack.</li></ul>

<h2>الرسائل (Messages)</h2>
<p>الرسالة تحدد نوع التواصل والمرسل والمستقبل. السهم أفقي أو نازل، وممكن المرسل والمستقبل يكونون نفس الـ lifeline.</p>
<table class="stack"><tr><th>الرسالة</th><th>المعنى</th><th>الرسم</th></tr>
<tr><td><b>Synchronous call</b></td><td>يرسل و<b>يوقف وينتظر</b> الرد (استدعاء operation)</td><td>خط متصل ورأس <b>معبّى</b></td></tr>
<tr><td><b>Asynchronous call / signal</b></td><td>يرسل <b>ويكمل</b> بدون انتظار</td><td>خط متصل ورأس <b>مفتوح</b> (stick)</td></tr>
<tr><td><b>Reply (return)</b></td><td>الرد</td><td>خط <b>متقطع</b> ورأس مفتوح</td></tr>
<tr><td><b>Create</b></td><td>ينشئ lifeline جديدة</td><td>متقطع ورأس مفتوح، يأشر على <b>رأس</b> الـ lifeline الجديدة</td></tr>
<tr><td><b>Delete</b> (stop قبل)</td><td>ينهي lifeline</td><td>الـ lifeline تنتهي بـ <b>X</b>، ونكتب «destroy»</td></tr></table>
<div class="box ex"><b>أمثلة السلايدات</b>Web Client يبحث في Online Bookshop <b>وينتظر</b> النتيجة = synchronous. Service يبدأ Task ويكمل معه بالتوازي = asynchronous. Online Bookshop ينشئ Account = create.</div>
<div class="box key"><b>ملاحظة</b>غريب بس شائع: نرسل create لـ object ليس موجود عشان ينشئ نفسه. في الواقع الرسالة تروح للـ runtime environment. و UML 2.3 ما عطت رمز خاص للـ delete، فنستخدم «destroy».</div>

<h2>خطوات رسم Sequence Diagram</h2>
<ol><li>حددوا السياق (السيناريو).</li><li>حددوا الـ objects المشاركة.</li><li>ارسموا lifeline لكل object.</li><li>رتبوا الرسائل من فوق لتحت حسب وقت إرسالها.</li><li>ضيفوا الـ execution على كل lifeline.</li><li>تحققوا من الرسم (validate).</li></ol>

<h2>Sequence Fragments (UML 2.0)</h2>
<p><b>Combined fragment</b> = مستطيل يحيط بجزء من التفاعلات، ونوعه مكتوب في الزاوية الفوق يسار. الأنواع: <b>ref، assert، loop، break، alt، opt، neg</b>.</p>
<table class="stack"><tr><th>Fragment</th><th>يعادل</th></tr>
<tr><td><b>opt [condition]</b></td><td>if بدون else</td></tr>
<tr><td><b>alt [condition]</b></td><td>if / else، والأجزاء يفصل بينها خط أفقي متقطع</td></tr>
<tr><td><b>loop [condition]</b></td><td>تكرار</td></tr>
<tr><td><b>ref</b></td><td>يشير لـ sequence diagram ثاني (لو الرسم كبير)</td></tr></table>
<p>طريقة ثانية للربط: سهم ليس مكتمل مع تعليق.</p>

<h2>مثال محلول 1: مكالمة تلفون</h2>
<p><b>Participants:</b> Caller، Phone، Recipient.</p>
<ol><li>Caller ← Phone: <code>pickUp()</code></li><li>Phone ← Caller: <code>dialTone</code> (رد)</li><li>Caller ← Phone: <code>dial(number)</code></li><li>Phone ← Recipient: <code>ring()</code>، و Phone ← Caller: <code>ringTone</code></li><li>Recipient ← Phone: <code>pickUp()</code> ثم <code>sayHello()</code></li><li>Phone ← Caller: <code>hello</code></li></ol>
<p>(السهم هنا معناه من المرسل للمستقبل. الرسم الأصلي صورة.)</p>

<h2>مثال محلول 2: تسجيل الدخول مع if</h2>
<p><b>Participants:</b> User (actor)، LoginPage (boundary)، LoginChecker (control)، MainPage و LoginFailurePage (boundaries).</p>
<ol><li>User → LoginPage: <code>open()</code></li><li>User → LoginPage: <code>login(name, password)</code></li><li>LoginPage → LoginChecker: <code>verify(name, password)</code>، والرد متقطع: <code>valid / invalid</code></li>
<li>Fragment <b>alt</b>: <code>[valid]</code> LoginPage → MainPage: <code>redirect()</code> ── خط متقطع ── <code>[invalid]</code> LoginPage → LoginFailurePage: <code>redirect()</code></li></ol>
<div class="box key"><b>ليش alt ليس opt؟</b>لأن عندنا فرعين (صح وغلط). لو فرع واحد بس كنا استخدمنا opt.</div>
`,
defs:[
['Behavioral model','وصف control structure للنظام وتفاعل الـ objects. اسمه الثاني dynamic modeling.','Behavioral Model'],
['Interaction diagrams','الـ sequence والـ communication مع بعض.','Behavioral Model'],
['Sequence diagram','يبين تفاعل الـ objects وترتيبه بالوقت لسيناريو واحد.','Sequence Diagram'],
['Lifeline','رأس مستطيل وخط عمودي يمثل عمر الـ participant.','Lifeline'],
['Boundary','حد النظام: شاشات، قوائم، gateways.','Lifeline'],
['Control','مدير ينظم التفاعل بين الـ boundary والـ entity.','Lifeline'],
['Entity','يمثل بيانات النظام.','Lifeline'],
['Execution / activation','مستطيل رفيع على الـ lifeline لفترة التنفيذ أو الانتظار.','Execution'],
['Synchronous message','يرسل وينتظر. رأس معبّى.','Message'],
['Asynchronous message','يرسل ويكمل. رأس مفتوح.','Message'],
['Reply message','خط متقطع ورأس مفتوح.','Message'],
['Create message','متقطع ويأشر على رأس الـ lifeline الجديدة.','Message'],
['Delete message','ينهي lifeline، وتنتهي بـ X و«destroy».','Message'],
['Found message','سهم بداية ما له مرسل مرسوم.','Key Parts'],
['Combined fragment','مستطيل حول جزء من التفاعل، نوعه في الزاوية: ref, assert, loop, break, alt, opt, neg.','Fragments'],
['opt / alt / loop','if، و if-else، والتكرار.','Fragments']],
quiz:[
['In a sequence diagram, the vertical axis represents:',['Objects','Time','Classes','States'],1,'كل ما ننزل يتقدم الوقت.'],
['A message where the sender waits for a response is:',['Asynchronous','Synchronous','Reply','Create'],1,'ورأسه معبّى.'],
['An asynchronous message is drawn with:',['A filled arrowhead','An open (stick) arrowhead on a solid line','A dashed line','An X'],1,'يرسل ويكمل.'],
['A return message is drawn as:',['Solid line, filled head','Dashed line, stick head','Solid line, stick head','Double line'],1,'الرد متقطع.'],
['A create message points to:',['The bottom of the lifeline','The head of the created lifeline','The actor','A fragment'],1,'لأن الـ object يبدأ من هناك.'],
['The end of a destroyed lifeline is marked by:',['A circle','An X','A diamond','A bar'],1,'ونستخدم «destroy».'],
['Which lifeline type represents user interface screens?',['Entity','Control','Boundary','Actor'],2,'حد النظام.'],
['Which lifeline mediates between boundaries and entities?',['Control','Entity','Actor','Boundary'],0,'المدير.'],
['If/else in a sequence diagram uses the fragment:',['opt','loop','alt','ref'],2,'وبين الفرعين خط متقطع.'],
['To point to another sequence diagram we use:',['neg','ref','assert','break'],1,'يختصر الرسم الكبير.'],
['Overlapping executions on the same lifeline usually show:',['An error','A message to self or callback','Deletion','Concurrency between systems'],1,'الـ object يكلم نفسه.'],
['Sequence and communication diagrams together are called:',['Structural diagrams','Interaction diagrams','Activity diagrams','State charts'],1,'كلهم يبينون التفاعل بالرسائل.']],
recall:[
['إيش يوضح الـ sequence diagram وإيش محاوره؟','تفاعل الـ objects بالترتيب لسيناريو واحد. الأفقي مين يشتغل، والعمودي الوقت.'],
['عددوا أنواع الـ lifelines الأربعة ومعنى كل وحدة.','Actor (الرسم تابع لـ use case)، Entity (بيانات)، Boundary (شاشات وقوائم)، Control (مدير يربط الـ boundary بالـ entity).'],
['فرقوا بين synchronous و asynchronous و reply من ناحية المعنى والرسم.','Sync ينتظر ورأسه معبّى. Async يكمل ورأسه مفتوح. Reply خط متقطع ورأس مفتوح.'],
['كيف نرسم create و delete؟','Create متقطع ورأس مفتوح على رأس الـ lifeline الجديدة. Delete تنتهي الـ lifeline بـ X و«destroy».'],
['عددوا خطوات رسم الـ sequence diagram.','السياق، الـ objects، الـ lifelines، الرسائل من فوق لتحت، الـ execution، التحقق.'],
['متى نستخدم opt ومتى alt ومتى loop ومتى ref؟','opt لـ if بفرع واحد، alt لـ if/else، loop للتكرار، ref للإشارة لرسم ثاني.'],
['ارسموا بالكلام سيناريو تسجيل الدخول.','User يفتح LoginPage ويدخل الاسم والباسورد، LoginPage تسأل LoginChecker، وبعدين alt: valid ← MainPage، invalid ← LoginFailurePage.']],
sum:`<h3>Chapter 2.3 in English</h3><ul>
<li>Behavioral (dynamic) models describe the control structure: sequence, communication and state machine diagrams. Sequence + communication = interaction diagrams.</li>
<li>Sequence diagram: objects across (who acts), time down, one scenario. Starts with a found message.</li>
<li>Lifelines: actor, entity (data), boundary (UI, menus, gateways), control (mediator). Execution = thin rectangle; overlapping = message to self or callback.</li>
<li>Messages: synchronous (filled head, waits), asynchronous (open head, continues), reply (dashed), create (dashed to the new lifeline's head), delete (X, «destroy»).</li>
<li>Steps: context, objects, lifelines, messages top to bottom, executions, validate.</li>
<li>Fragments: opt (if), alt (if/else, dashed separator), loop, ref (another diagram), plus assert, break, neg.</li></ul>`});
