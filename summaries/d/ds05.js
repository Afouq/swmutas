reg('ds',{id:'c5',t:'Chapter 5: Data Science Ethics',en:'Chapter 5: Data Science Ethics',
src:'المصدر: كتاب المادة، Chapter 5 (الأقسام 5.2 إلى 5.21). الكتاب يبدأ الفصل من 5.2، ما في قسم 5.1.',
body:`
<div class="box key"><b>خريطة الفصل</b>وش الأخلاقيات (<b>5.2 إلى 5.4</b>) ← personal و sensitive data (<b>5.5</b>) ← privacy و consent و minimization و purpose limitation (<b>5.6</b>) ← قانون عمان (<b>5.7</b>) ← security (<b>5.8</b>) ← bias و fairness (<b>5.9 و 5.10</b>) ← transparency و explainability و accountability و human oversight (<b>5.11 و 5.12</b>) ← الأخلاقيات في كل مراحل المشروع (<b>5.13</b>) ← Responsible AI ورؤية عمان 2040 (<b>5.14 و 5.15</b>) ← إطار الأسئلة التسعة (<b>5.16</b>).<br>هذا الفصل أسئلته <b>تطبيق على حالات</b>: لازم تعرفون أي مبدأ ينطبق وتبررونه.</div>

<h2>5.2 وش هي الأخلاقيات؟ <span class="sl">5.2</span></h2>
<p><b>Ethics</b> = مبادئ تساعدنا نقرر وش الصح والعادل والمسؤول. السؤال الأساسي: <b>نقدر نسويه (CAN)، بس هل لازم نسويه (SHOULD)؟</b></p>
<div class="box ex"><b>مثال</b>لقيتوا تلفون ضايع. تقدرون تفتحون رسايله، بس الأخلاق تقول لا.</div>

<h2>5.3 و 5.4 ليش مهمة، والناس ورا البيانات <span class="sl">5.3</span></h2>
<p>أنظمة البيانات تأثر على قرارات عن الناس: قرض، قبول وظيفة، دعم أكاديمي، علاج. لو البيانات غلط أو فيها bias أو انجمعت بدون إذن أو ما انحمت، الناس يتضررون. الهدف: استخدام <b>fair و transparent و secure و responsible</b> ويحترم الناس.</p>
<div class="box key"><b>تذكروا</b>ورا كل صف في الجدول إنسان له حقوق. رقم الطالب = طالب، والسجل الطبي = مريض.</div>
<div class="box ex"><b>حالة عمانية</b>جامعة تبي تعرف الطلاب اللي يحتاجون دعم من الحضور والدرجات ونشاط الـ LMS. الهدف زين، بس: أي بيانات لازمة فعلًا؟ مين يشوف النتيجة؟ ممكن طالب ينظلم بتصنيف؟ كم مدة نحفظ البيانات؟ <b>الهدف الزين ما يبرر جمع كل شي</b>.</div>

<h2>5.5 Personal data و Sensitive data <span class="sl">5.5</span></h2>
<p><b>Personal data</b> = أي معلومة تحدد شخص مباشرة أو ممكن نربطها بشخص: الاسم، التلفون، الرقم المدني، الإيميل، الموقع. <b>Sensitive</b> = تحتاج حذر أكثر لأن ضررها كبير، مثل الطبية والمالية.</p>
<table class="stack"><tr><th>البيان</th><th>التصنيف</th></tr>
<tr><td>اسم الطالب، رقم التلفون، الموقع الحي</td><td>Personal</td></tr>
<tr><td>السجل الطبي</td><td>Sensitive personal</td></tr>
<tr><td>حرارة اليوم بدون اسم، مبيعات المحل الكلية، كمية المطر</td><td>غالبًا Non-personal</td></tr></table>
<div class="box warn"><b>انتبهوا</b>شيل عمود الاسم <b>ما يكفي</b>. مجموعة حقول (الموقع + العمر + التخصص + الجدول) ممكن تكشف الشخص.</div>

<h2>5.6 Privacy و Consent <span class="sl">5.6</span></h2>
<p><b>Privacy</b> = احترام تحكم الشخص وتوقعاته المعقولة عن معلوماته. <b>Consent</b> = الشخص يوافق وهو فاهم على استخدام معين، وما تكون الموافقة مدفونة في كلام معقد.</p>
<p><b>Data minimization</b> = نجمع بس اللي نحتاجه للغرض. <b>Purpose limitation</b> = البيانات اللي انجمعت لغرض ما نستخدمها لغرض ثاني ما له علاقة.</p>
<div class="box ex"><b>حالة عمانية</b>تطبيق فعالية يطلب الاسم والرقم الجامعي (لازمين للتسجيل)، ويطلب GPS دايم وقائمة الأسماء والمايك (<b>زايدة</b>، ضد الـ minimization). وبيانات بطاقة المكتبة ما تصير بيانات إعلانات (ضد الـ purpose limitation). وتطبيق طقس يطلب قائمة الأسماء؟ ليش؟</div>

<h2>5.7 قانون حماية البيانات في عمان <span class="sl">5.7</span></h2>
<p><b>قانون حماية البيانات الشخصية</b> صدر بالمرسوم السلطاني <b>6/2022</b>، و<b>اللائحة التنفيذية</b> صدرت بالقرار الوزاري <b>34/2024</b> وفيها الإجراءات والضوابط.</p>
<p>المبادئ للطالب: غرض واضح، معالجة قانونية ومسؤولة، حماية البيانات، حقوق أصحاب البيانات، وحذر زيادة لبعض الفئات. وللمشاريع الحقيقية يرجعون للنص الرسمي ليس لملخص الكتاب.</p>

<h2>5.8 Data security <span class="sl">5.8</span></h2>
<p><b>Security</b> = حماية البيانات من الدخول بدون إذن والتسريب والضياع.</p>
<div class="box key"><b>الفرق</b><b>Privacy</b>: هل نجمع ونستخدم البيانات بطريقة مناسبة؟ <b>Security</b>: كيف نحميها؟</div>
<p>الإجراءات: <b>access control</b> (بس المصرح لهم)، <b>encryption</b>، <b>secure storage</b>، <b>backups</b>، و<b>limited sharing</b>.</p>
<div class="box ex"><b>حالة عمانية</b>فريق يحفظ أسماء وأرقام في spreadsheet ويشاركه برابط عام. حتى لو الجمع كان بإذن، الرابط العام مشكلة أمن وخصوصية كبيرة. وكلمة سر وحدة للكل، وإرسال الملف بالإيميل لناس كثير، وعدم حذف النسخ القديمة، كلها نقاط ضعف.</div>

<h2>5.9 Bias <span class="sl">5.9</span></h2>
<p><b>Bias</b> = ميل منتظم يعطي نتائج ظالمة أو مضللة، وممكن يدخل <b>قبل</b> ما نبني أي model.</p>
<table class="stack"><tr><th>النوع</th><th>مثال</th></tr>
<tr><td>Sampling bias</td><td>نسأل طلاب حرم واحد ونعمم على الكل</td></tr>
<tr><td>Historical bias</td><td>قرارات قديمة ظالمة والـ model يتعلمها</td></tr>
<tr><td>Measurement bias</td><td>طريقة القياس تشتغل أحسن لحالات معينة</td></tr>
<tr><td>Label bias</td><td>تصنيفات البشر للتدريب ليس متناسقة</td></tr>
<tr><td>Missing-data bias</td><td>فئة بياناتها ناقصة أكثر من الثانية</td></tr></table>
<div class="box ex"><b>حالة عمانية</b>استبيان النقل انرسل بس لأصحاب السيارات، فطلعت النتيجة "نبي مواقف أكثر". هذا sampling bias: الطلاب اللي يستخدمون الباص أو بدون سيارة ما انسألوا.</div>

<h2>5.10 الـ Fairness ليس بسيطة <span class="sl">5.10</span></h2>
<p>المعاملة المتساوية ما تعني دايمًا فرص متساوية. والـ model ممكن دقته الكلية عالية وضعيف مع فئة صغيرة.</p>
<div class="box warn"><b>انتبهوا</b>لا تحكمون على العدالة برقم <b>accuracy</b> واحد. model دقته 90% كلها بس ضعيف مع تخصص بياناته قليلة؟ لازم نفحص الأداء لكل فئة قبل ما نشغله.</div>

<h2>5.11 Transparency و Explainability و Accountability <span class="sl">5.11</span></h2>
<p><b>Transparency</b> = الوضوح في كيف نستخدم البيانات والأنظمة. <b>Explainability</b> = نقدر نعطي أسباب مفهومة للنتيجة الآلية. <b>Accountability</b> = الناس والمؤسسات يبقون مسؤولين عن الأنظمة.</p>
<div class="box ex"><b>حالة عمانية</b>نظام يرسل "طالب في خطر" بدون سبب. الأحسن: يوضح إنه مبني على الحضور والتقييمات، ويعطي طريقة لتصحيح البيانات الغلط، وموظف يراجع الحالة.</div>

<h2>5.12 Human oversight <span class="sl">5.12</span></h2>
<p>الناس يبقون مشاركين خاصة في القرارات اللي تأثر بقوة. اقتراح فيلم أو أغنية = خطر قليل. قرار طبي أو قرض أو وظيفة = خطر عالي. <b>كل ما زاد الضرر المحتمل، زادت الحاجة للمراجعة البشرية.</b></p>

<h2>5.13 الأخلاقيات في كل مراحل المشروع <span class="sl">5.13</span></h2>
<table class="stack"><tr><th>المرحلة</th><th>السؤال</th></tr>
<tr><td>Business understanding</td><td>الهدف مشروع؟ مين يستفيد ومين يتضرر؟</td></tr>
<tr><td>Data collection</td><td>نحتاج هذي البيانات؟ الناس عارفين؟</td></tr>
<tr><td>Data preparation</td><td>الهويات محمية؟ في فئات ناقصة؟</td></tr>
<tr><td>Exploration</td><td>تفسيرنا ممكن يصور فئة بصورة نمطية؟</td></tr>
<tr><td>Modeling</td><td>الـ model عادل؟ أي أخطاء أهم؟</td></tr>
<tr><td>Interpretation</td><td>نبالغ في اللي يثبته الدليل؟</td></tr>
<tr><td>Communication</td><td>النتائج صادقة ومفهومة وتحمي الخصوصية؟</td></tr>
<tr><td>Deployment</td><td>الأداء يتغير مع الوقت؟ الشكاوي تنراجع؟</td></tr></table>
<p>الأخلاق <b>ليس خانة نعلمها في الآخر</b>، تبدأ قبل جمع البيانات.</p>

<h2>5.14 و 5.15 Responsible AI ورؤية عمان 2040 <span class="sl">5.14</span></h2>
<p>وزارة النقل والاتصالات وتقنية المعلومات نشرت <b>السياسة العامة للاستخدام الآمن والأخلاقي لأنظمة الذكاء الاصطناعي</b>. المبادئ الست: <b>Fairness، Transparency، Accountability، Privacy، Human oversight، Inclusiveness</b>.</p>
<p><b>رؤية عمان 2040</b> تركز على التحول الرقمي والابتكار واقتصاد المعرفة. والتحول الرقمي يحتاج <b>ثقة</b>: الناس يقبلون الخدمات لما يحسون إن بياناتهم محمية والقرارات عادلة.</p>
<div class="box ex"><b>حالة عمانية</b>مدينة ذكية بحساسات وكاميرات للزحمة: الفايدة كبيرة، بس نسأل وش ينجمع، هل يتعرف على الأفراد، مين يوصل للبيانات، كم مدة الحفظ، وهل تنستخدم بس للغرض المعلن.</div>

<h2>5.16 إطار الأسئلة التسعة <span class="sl">5.16</span></h2>
<ol><li><b>Purpose</b>: وش المشكلة؟</li><li><b>Necessity</b>: نحتاج البيانات فعلًا؟</li><li><b>Permission and law</b>: مسموح؟</li><li><b>Privacy and security</b>: كيف نحمي الناس والبيانات؟</li><li><b>Fairness</b>: فئة ممكن تنظلم؟</li><li><b>Transparency</b>: نقدر نشرح النظام؟</li><li><b>Human impact</b>: وش ممكن يغلط ومين يتضرر؟</li><li><b>Accountability</b>: مين يراجع ويصلح؟</li><li><b>Alternatives</b>: في طريقة أأمن؟</li></ol>

<h2>5.17 و 5.18 حالات للتطبيق <span class="sl">5.17</span></h2>
<table class="stack"><tr><th>الحالة</th><th>المشكلة</th><th>الحل</th></tr>
<tr><td>A: موقع الطالب الحي طول اليوم للحضور</td><td>مبالغة وخصوصية</td><td>QR في القاعة أو تحضير المحاضر</td></tr>
<tr><td>B: تطبيق سياحة يطلب الصور وقائمة الأسماء والموقع الدقيق</td><td>ضد minimization</td><td>الاهتمامات والمدينة بس</td></tr>
<tr><td>C: model توظيف متدرب على 10 سنين فيها فئة قليلة</td><td>Historical bias</td><td>فحص الأداء لكل فئة وبيانات أشمل ومراجعة بشرية</td></tr>
<tr><td>D: عدادات مياه لكل بيت</td><td>تكشف متى الناس في البيت</td><td>تجميع على مستوى الحي وتقليل الدقة الزمنية</td></tr>
<tr><td>E: نشر أسماء الطلاب ودرجة الخطر للصف</td><td>خصوصية ووصمة</td><td>كل طالب يشوف نتيجته بس، والمرشد يتواصل</td></tr></table>
<p>دروس من الواقع: أنظمة توظيف فيها bias، بيانات انستخدمت فوق المتوقع، التعرف على الوجه أضعف مع فئات، تقييمات خطر مخفية، وإساءة استخدام بيانات الموقع.</p>

<h2>5.19 خرافة أو حقيقة <span class="sl">5.19</span></h2>
<table class="stack"><tr><th>العبارة</th><th>الحكم</th></tr>
<tr><td>البيانات على النت يقدر أي أحد يستخدمها</td><td>خرافة</td></tr>
<tr><td>شيل الأسماء يخلي البيانات anonymous دايمًا</td><td>خرافة</td></tr>
<tr><td>الـ model الدقيق عادل تلقائيًا</td><td>خرافة</td></tr>
<tr><td>الـ security والـ privacy نفس الشي</td><td>خرافة</td></tr>
<tr><td>الأخلاق نفكر فيها قبل جمع البيانات</td><td>حقيقة</td></tr>
<tr><td>المراجعة البشرية مهمة في القرارات الكبيرة</td><td>حقيقة</td></tr></table>
<div class="box ex"><b>سؤال تقييم</b>هل الـ consent وحده يكفي؟ لا. حتى مع الموافقة لازم minimization وحماية وعدالة وعدم استخدام لغرض ثاني.</div>
`,
defs:[
['Ethics','مبادئ تحدد الصح والعادل والمسؤول.','5.2'],['Personal data','معلومة تحدد شخص أو تنربط فيه.','5.5'],
['Sensitive data','معلومات ضررها كبير لو انساء استخدامها: طبية ومالية.','5.5'],
['Privacy','احترام تحكم الشخص في معلوماته.','5.6'],['Consent','موافقة الشخص وهو فاهم.','5.6'],
['Data minimization','نجمع بس اللازم للغرض.','5.6'],['Purpose limitation','ما نستخدم البيانات لغرض ثاني ما له علاقة.','5.6'],
['Royal Decree 6/2022','قانون حماية البيانات الشخصية في عمان.','5.7'],['Ministerial Decision 34/2024','اللائحة التنفيذية للقانون.','5.7'],
['Data security','حماية البيانات من الدخول والتسريب والضياع.','5.8'],['Access control','بس المصرح لهم يوصلون.','5.8'],['Encryption','تشفير يخلي البيانات ما تنقرا بدون مفتاح.','5.8'],
['Bias','ميل منتظم يعطي نتائج ظالمة.','5.9'],['Sampling bias','العينة ما تمثل الكل.','5.9'],['Historical bias','الـ model يتعلم ظلم القرارات القديمة.','5.9'],
['Fairness','ما في ظلم لفئة، ونفحص الأداء لكل فئة.','5.10'],['Transparency','الوضوح في استخدام البيانات والأنظمة.','5.11'],
['Explainability','أسباب مفهومة للنتيجة الآلية.','5.11'],['Accountability','في أحد مسؤول عن النظام.','5.11'],
['Human oversight','الناس يراجعون القرارات الحساسة.','5.12'],['Inclusiveness','نراعي فئات المستخدمين المختلفة.','5.14'],
['Oman Vision 2040','رؤية التحول الرقمي واقتصاد المعرفة، وتحتاج ثقة.','5.15']],
quiz:[
['The key ethical question is:',['Can we collect it?','Should we collect it?','Is it big?','Is it fast?'],1,'نقدر ما يعني لازم.'],
['Which is usually non-personal data?',['Phone number','Student name','Total rainfall','Exact live location'],2,'ما تحدد شخص.'],
['Removing the Name column always makes data anonymous.',['True','False'],1,'مجموعة حقول ممكن تكشف الشخص.'],
['Collecting only what is needed for the purpose is:',['Purpose limitation','Data minimization','Encryption','Consent'],1,'Minimization.'],
['Using receipt emails later for unrelated marketing breaks:',['Purpose limitation','Accuracy','Backups','Inclusiveness'],0,'غرض ثاني.'],
['Oman\'s Personal Data Protection Law was issued by Royal Decree:',['34/2024','6/2022','2040','6/2024'],1,'واللائحة 34/2024.'],
['Privacy vs security:',['Same thing','Privacy = appropriate use; security = protection','Security = consent','Privacy = backups'],1,'الفرق الأساسي.'],
['Surveying only car owners about transport needs is:',['Historical bias','Label bias','Sampling bias','Measurement bias'],2,'العينة ما تمثل الكل.'],
['A hiring model learns from 10 years of unfair decisions:',['Sampling bias','Historical bias','Missing-data bias','No bias'],1,'يتعلم الماضي.'],
['A model is 94% accurate overall but 65% for one group. Best action:',['Deploy now','Check performance per group before deploying','Delete the group','Report 94% only'],1,'لا تعتمدون على رقم واحد.'],
['Being able to give understandable reasons for an automated result:',['Transparency','Explainability','Security','Minimization'],1,'Explainability.'],
['Human oversight matters most for:',['Song suggestions','Movie recommendations','Loan decisions','Sorting photos'],2,'خطر عالي.'],
['When should ethics be considered?',['After deployment','Only if a complaint happens','From the start, at every stage','Only at modeling'],2,'كل المراحل.'],
['Which is NOT one of the six responsible AI principles listed?',['Fairness','Inclusiveness','Profitability','Human oversight'],2,'الربح ليس مبدأ.'],
['Sharing a spreadsheet of names and phones by public link is mainly a problem of:',['Security and privacy','Freshness','Sampling','Explainability'],0,'رابط عام.'],
['Is consent alone enough to make any data use ethical?',['Yes','No'],1,'نحتاج minimization وحماية وعدالة.']],
recall:[
['وش الفرق بين CAN و SHOULD في الأخلاقيات؟','نقدر تقنيًا ما يعني إنه صح أو مسؤول.'],
['اذكروا مثال personal ومثال non-personal.','رقم التلفون personal، كمية المطر non-personal.'],
['ليش شيل الاسم ما يكفي؟','لأن حقول ثانية مع بعض مثل الموقع والعمر والجدول ممكن تكشف الشخص.'],
['عرفوا minimization و purpose limitation بمثال.','نجمع الاسم والرقم بس لتسجيل فعالية، وبيانات بطاقة المكتبة ما تصير بيانات إعلانات.'],
['وش قانون عمان ولائحته؟','قانون حماية البيانات الشخصية بالمرسوم 6/2022، واللائحة التنفيذية بالقرار الوزاري 34/2024.'],
['الفرق بين privacy و security؟','privacy عن الجمع والاستخدام المناسب، security عن حماية البيانات.'],
['عددوا أنواع الـ bias الخمسة.','Sampling، Historical، Measurement، Label، Missing-data.'],
['ليش الـ accuracy الكلية ممكن تخفي مشكلة عدالة؟','لأن الأداء ممكن يكون ضعيف مع فئة صغيرة بياناتها قليلة.'],
['وش الأسئلة التسعة؟','Purpose، Necessity، Permission and law، Privacy and security، Fairness، Transparency، Human impact، Accountability، Alternatives.'],
['مبادئ Responsible AI الست؟','Fairness، Transparency، Accountability، Privacy، Human oversight، Inclusiveness.']],
sum:`<ul>
<li>Ethics asks not only "can we?" but "should we?". Data science decisions affect real people behind the data.</li>
<li>Personal data identifies or can be linked to a person; sensitive data (medical, financial) needs extra care. Removing names alone may not anonymize data.</li>
<li>Privacy, consent, data minimization (collect only what is needed), purpose limitation (no unrelated reuse).</li>
<li>Oman: Personal Data Protection Law, Royal Decree 6/2022; Executive Regulations, Ministerial Decision 34/2024.</li>
<li>Security protects data: access control, encryption, secure storage, backups, limited sharing. Privacy is about appropriate use; security is about protection.</li>
<li>Bias types: sampling, historical, measurement, label, missing-data. Fairness cannot be judged from one overall accuracy number.</li>
<li>Transparency, explainability, accountability; human oversight grows with potential harm.</li>
<li>Ethics applies at every lifecycle stage. Responsible AI principles: fairness, transparency, accountability, privacy, human oversight, inclusiveness. Vision 2040 needs trust.</li>
<li>Nine-question framework: purpose, necessity, permission/law, privacy/security, fairness, transparency, human impact, accountability, alternatives.</li></ul>`});
