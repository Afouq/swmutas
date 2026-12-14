reg('sec',{id:'l09',t:'المحاضرة 9: أمن نظام التشغيل والتطبيقات',en:'Lecture 9: OS & Application Security',
src:'المصدر: Lecture 09 - OS and Application Security (25 سلايد). السلايد 5 فيه رسم الطرق الست، وهي نفسها عناوين السلايدات 6 إلى 12.',
body:`
<div class="box key"><b>خريطة المحاضرة</b> <span class="sl">سلايد 3</span>
تقوية نظام التشغيل (Hardening)، الحماية من Malware، الجدران النارية البرمجية، وثغرات تطوير البرمجيات: Buffer overflows، Race conditions، Authentication و Authorization و Cryptographic attacks.</div>

<h2>1. المقدمة <span class="sl">سلايد 4</span></h2>
<ul><li>من أكبر مناطق الضعف: <b>نظام التشغيل</b> اللي يستضيف بياناتنا وتطبيقاتنا (سواء كمبيوتر أو راوتر أو جوال).</li>
<li>لو ما حمينا نظام التشغيل، ما عندنا أساس لوضع أمني قوي.</li>
<li>وبنفس الأهمية: نتأكد إن <b>تطبيقاتنا ما ينساء استخدامها</b>.</li></ul>

<h2>2. تقوية نظام التشغيل OS Hardening <span class="sl">سلايد 5</span></h2>
<p>من أهم أهدافه: <b>تقليل عدد الطرق</b> اللي ممكن يتهاجم منها النظام. ومجموع هالطرق اسمه <b>سطح الهجوم attack surface</b>.</p>
<div class="box ex"><b>تشبيه من عندي</b>البيت اللي فيه 10 أبواب وشبابيك مفتوحة أسهل يندخل من بيت فيه باب واحد. كل برنامج أو خدمة زايدة = باب زيادة.</div>
<p>في <b>6 طرق</b> رئيسية نقلل فيها سطح الهجوم:</p>
<table class="stack"><thead><tr><th>#</th><th>الطريقة</th><th>السلايد</th></tr></thead><tbody>
<tr><td>1</td><td>إزالة البرامج غير الضرورية Remove unnecessary software</td><td>6</td></tr>
<tr><td>2</td><td>إزالة الخدمات غير الضرورية Remove unnecessary services</td><td>7 و8</td></tr>
<tr><td>3</td><td>تغيير الحسابات الافتراضية Alter default accounts</td><td>9</td></tr>
<tr><td>4</td><td>تطبيق مبدأ أقل صلاحية Least privilege</td><td>10</td></tr>
<tr><td>5</td><td>عمل التحديثات Perform updates</td><td>11</td></tr>
<tr><td>6</td><td>تشغيل السجلات والتدقيق Logging & auditing</td><td>12</td></tr></tbody></table>
<div class="box ex"><b>حفظ من عندي</b>"برامج، خدمات، حسابات، صلاحيات، تحديثات، سجلات".</div>

<h3>1) إزالة البرامج غير الضرورية <span class="sl">سلايد 6</span></h3>
<ul><li>انتبهوا وأنتِ تغيرون إعدادات النظام، لأن بعض التغييرات لها آثار غير متوقعة.</li><li>كل برنامج مثبت <b>يزيد</b> سطح الهجوم.</li></ul>
<div class="box sx"><b>مثال السلايد: سيرفر ويب</b>نخلي فيه بس: برنامج سيرفر الويب، والمكتبات أو المفسرات اللي يحتاجها، وأدوات إدارة وصيانة النظام (النسخ الاحتياطي، الوصول عن بعد). ونشيل برامج مثل <b>Microsoft Office</b> أو خدمات مثل <b>FTP</b>. ما في سبب نثبت أي شي ثاني لو الجهاز بيشتغل سيرفر ويب بس.</div>

<h3>2) إزالة الخدمات غير الضرورية <span class="sl">سلايد 7 و8</span></h3>
<p>بنفس الفكرة، نشيل أو نعطل الخدمات غير الأساسية. أنظمة كثيرة تجي وفيها خدمات شغالة عشان مشاركة المعلومات، اكتشاف الأجهزة، مزامنة الوقت، نقل الملفات، وغيرها.</p>
<div class="box sx"><b>مثال السلايد 8: بورتات مفتوحة على جهاز</b>
<table class="stack"><thead><tr><th>Port</th><th>الخدمة</th></tr></thead><tbody>
<tr><td>22</td><td><b>SSH</b>: وصول عن بعد آمن</td></tr>
<tr><td>53</td><td><b>DNS</b>: يحول الأسماء لعناوين IP</td></tr>
<tr><td>80</td><td><b>HTTP</b>: يقدم محتوى الويب</td></tr>
<tr><td>443</td><td><b>HTTPS</b>: صفحات ويب آمنة بـ SSL و/أو TLS</td></tr></tbody></table>
نستخدم هالمعلومات كبداية لإغلاق الخدمات غير المرغوبة.</div>

<h3>3) تغيير الحسابات الافتراضية <span class="sl">سلايد 9</span></h3>
<ul><li>ضعف شائع: حسابات <b>معروفة ومعيارية</b>، مثل حساب <b>guest</b> وحساب <b>administrator</b>.</li><li>أحيانًا بباسوورد افتراضي معروف أو <b>بدون باسوورد</b>.</li><li>لو خليناها على إعداداتها، كأننا فاتحين الباب للمهاجم يدخل ويرتاح.</li></ul>

<h3>4) مبدأ أقل صلاحية <span class="sl">سلايد 10</span></h3>
<ul><li>نعطي أي طرف <b>أقل صلاحية مطلوبة</b> عشان يسوي شغله بس.</li><li>المهام في الأنظمة الحديثة مقسومة: مهام تحتاج صلاحيات admin ومهام ما تحتاج.</li><li>المستخدم العادي يقرا ويكتب الملفات وممكن يشغل برامج، بس في جزء محدد من نظام الملفات.</li><li>لو خلينا المستخدم العادي يشتغل دايمًا بصلاحيات admin، نفتح على نفسنا مشاكل أمنية كثيرة.</li></ul>
<div class="box ex"><b>ربط</b>نفس المبدأ من المحاضرة 3 (Authorization).</div>

<h3>5) التحديثات <span class="sl">سلايد 11</span></h3>
<p>التحديثات المنتظمة وفي وقتها ضرورية. هجمات جديدة تنتشر باستمرار، ولو ما طبقنا <b>الترقيعات الأمنية security patches</b> من الشركة المصنعة، بنصير ضحية بسرعة لهجمات معروفة.</p>

<h3>6) السجلات والتدقيق <span class="sl">سلايد 12</span></h3>
<p>نشغل السجلات عشان يكون عندنا سجل دقيق وكامل للعمليات المهمة. نسجل أحداث مثل:</p>
<ul><li>استخدام صلاحيات admin.</li><li>دخول وخروج المستخدمين.</li><li>محاولات الدخول <b>الفاشلة</b>.</li><li>التغييرات على نظام التشغيل.</li></ul>
<p>وممكن نثبت أدوات مراقبة تنبهنا لمشاكل النظام أو أي شي غريب في السجلات.</p>
<div class="box ex"><b>ربط</b>المحاضرة 4 (Auditing) و Lab 5 (Event Viewer).</div>

<h2>3. الحماية من Malware <span class="sl">سلايد 13 و14</span></h2>
<p>بالبرامج الخبيثة المهاجم يقدر يعطل الأنظمة، يسرق البيانات، يسوي هندسة اجتماعية، يبتز المستخدمين، يجمع معلومات استخباراتية، وغيرها.</p>
<h3>أدوات مكافحة Malware <span class="sl">سلايد 14</span></h3>
<ul><li>تكشف التهديدات <b>بنفس طريقة IDS</b>: إما مطابقة <b>توقيع signature</b> أو كشف نشاط <b>غير طبيعي anomaly</b>.</li>
<li>تعتمد أكثر على <b>التوقيعات</b>. وكشف الشذوذ في مجال الأنتي فايروس اسمه <b>heuristics</b>.</li>
<li>طريقتين للكشف:
<ol><li>كشف وجود Malware أو حركته <b>لحظيًا real time</b>.</li><li><b>فحص scans</b> للملفات والعمليات الموجودة على النظام.</li></ol></li></ul>

<h2>4. الجدران النارية البرمجية Software firewalls <span class="sl">سلايد 15</span></h2>
<ul><li>طبقة حماية إضافية مفيدة للأجهزة على الشبكة (لو مضبوطة صح).</li>
<li>فيها جزء من مميزات الجدار الناري الكبير (appliance)، بس تقدر تسوي <b>packet filtering</b> و<b>stateful packet inspection</b> بشكل مشابه.</li>
<li>من البسيطة المدمجة في <b>Windows</b> و<b>OS X</b>، لين النسخ الكبيرة للشركات مع مراقبة مركزية وقواعد معقدة.</li></ul>

<h2>5. أمن التطبيقات <span class="sl">سلايد 16 و17</span></h2>
<p>غير حماية الشبكة والنظام، لازم نتأكد إن التطبيقات ما ينساء استخدامها. ثغرات التطوير الرئيسية:</p>
<ol><li>Buffer overflows</li><li>Race conditions</li><li>Input validation attacks</li><li>Authentication attacks</li><li>Authorization attacks</li><li>Cryptographic attacks</li></ol>
<div class="box img"><b>ملاحظة</b>Input validation مذكورة في القائمة بس ما لها سلايد شرح. 🔸 معناها العام: البرنامج يقبل مدخلات بدون ما يتحقق منها (مثل SQL injection).</div>

<h3>أ) Buffer overflow (فيضان الذاكرة المؤقتة) <span class="sl">سلايد 18</span></h3>
<p>اسمه الثاني <b>buffer overrun</b>. يصير لما ما نحسب حساب <b>حجم البيانات</b> الداخلة للتطبيق. أغلب لغات البرمجة تطلب نحدد كمية البيانات المتوقعة ونحجز لها مكان.</p>
<div class="box sx"><b>مثال السلايد</b>لو ما حطينا حد للبيانات (اسمه <b>bounds checking</b>)، ممكن يجينا <b>1000 حرف</b> ونحن حاجزين مكان لـ <b>50</b> بس. الـ <b>950</b> الزايدة ممكن تنكتب فوق مناطق ثانية في الذاكرة يستخدمها برنامج ثاني أو نظام التشغيل نفسه.</div>
<div class="box ex"><b>تشبيه من عندي</b>كوب يشيل 50 مل وصبيتوا فيه 1000 مل، الباقي ينكب على الطاولة ويخرب اللي عليها.</div>

<h3>ب) Race condition (حالة السباق) <span class="sl">سلايد 19 إلى 21</span></h3>
<p>تصير لما أكثر من عملية (process) أو thread يتشاركون مورد، والتعامل الصحيح معه يعتمد على <b>ترتيب أو توقيت</b> العمليات. مستخدمين "يتسابقون" على نفس المورد، وتصير نتيجة غلط.</p>
<div class="box sx"><b>مثال السلايد 20: الصراف الآلي</b>سحب عادي: افحص الرصيد ($100) ← اسحب $20 ← حدّث الرصيد ($80).<br>لو اثنين بنفس الوقت:
<table class="stack"><thead><tr><th>#</th><th>الخطوة</th></tr></thead><tbody>
<tr><td>1</td><td>User 1: يفحص الرصيد ($100)</td></tr><tr><td>2</td><td>User 2: يفحص الرصيد ($100)</td></tr><tr><td>3</td><td>User 1: يسحب $20</td></tr><tr><td>4</td><td>User 2: يسحب $30</td></tr><tr><td>5</td><td>User 1: يحدث الرصيد ($80)</td></tr><tr><td>6</td><td>User 2: يحدث الرصيد ($70)</td></tr></tbody></table>
النتيجة المسجلة <b>$70</b> والمفروض <b>$50</b> (100 − 20 − 30). <span class="sl">سلايد 21</span></div>
<ul><li>في الواقع البنوك عندها إجراءات تمنع هذا، بس المثال يوضح الفكرة.</li><li>Race conditions <b>صعب تنكشف</b> في البرامج الموجودة لأنها <b>صعب تتكرر</b>.</li><li>الحل وقت التطوير: نتعامل مع الموارد بحذر ونتجنب الاعتماد على التوقيت.</li></ul>

<h3>ج) Authentication attacks <span class="sl">سلايد 22</span></h3>
<p>نستخدم آليات مصادقة قوية، مثل فرض باسوورد قوي:</p>
<table class="stack"><thead><tr><th>الباسوورد</th><th>الوصف</th><th>وقت الكسر</th></tr></thead><tbody>
<tr><td><code>hellobob</code></td><td>8 حروف، كلها صغيرة</td><td><b>ثواني</b></td></tr>
<tr><td><code>H3lloBob!</code></td><td>8 حروف، كبيرة وصغيرة + رقم + رمز</td><td><b>أكثر من سنتين</b></td></tr></tbody></table>
<p>وكمان التطبيقات <b>ما تستخدم باسووردات مدمجة ما تتغير</b>، اسمها <b>hard-coded passwords</b>.</p>

<h3>د) Authorization attacks <span class="sl">سلايد 23</span></h3>
<p>لما نعطي مستخدم صلاحية لنشاط، نستخدم <b>least privilege</b>، للمستخدمين وللعمليات الداخلية للبرنامج. لو ما انتبهنا، نفتح باب للهجوم.</p>

<h3>هـ) تطبيق التشفير Cryptographic attacks <span class="sl">سلايد 24</span></h3>
<ul><li>التشفير <b>سهل ينطبق بشكل سيء</b>، وهذا يعطي <b>إحساس زائف بالأمان</b> false sense of security.</li><li>أشهر الخوارزميات المستخدمة: <b>AES</b> و<b>RSA</b>.</li><li>مستخدمة لأنها <b>صمدت مع الوقت</b> بدون اختراق جدي.</li></ul>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: تعريف attack surface والطرق الست بالترتيب، مثال سيرفر الويب، البورتات 22 و53 و80 و443، heuristics، طريقتين كشف Malware، مثال Buffer overflow (1000 و50 و950)، مثال Race condition ($70 بدل $50)، hellobob ضد H3lloBob!، hard-coded passwords.</div>
`,
defs:[
['OS hardening','تقوية نظام التشغيل بتقليل طرق الهجوم عليه','5'],
['Attack surface','مجموع الطرق اللي ممكن يتهاجم منها النظام','5'],
['Port 22 / SSH','وصول عن بعد آمن','8'],
['Port 53 / DNS','تحويل الأسماء لعناوين IP','8'],
['Port 80 / HTTP','تقديم محتوى الويب','8'],
['Port 443 / HTTPS','صفحات ويب آمنة بـ SSL/TLS','8'],
['Default accounts','حسابات افتراضية مثل guest و administrator، أحيانًا بدون باسوورد','9'],
['Least privilege','أقل صلاحية مطلوبة لأداء المهمة','10،23'],
['Security patch','ترقيع أمني من الشركة المصنعة','11'],
['Heuristics','اسم كشف الشذوذ في مجال الأنتي فايروس','14'],
['Software firewall','جدار ناري برمجي على الجهاز يسوي packet filtering و stateful inspection','15'],
['Buffer overflow / overrun','بيانات أكبر من المساحة المحجوزة تنكتب فوق الذاكرة','18'],
['Bounds checking','وضع حد لحجم البيانات الداخلة','18'],
['Race condition','أكثر من عملية تتسابق على مورد ويعتمد الصح على الترتيب أو التوقيت','19'],
['Hard-coded password','باسوورد مدمج في التطبيق ما يتغير','22'],
['False sense of security','إحساس زائف بالأمان من تشفير مطبق بشكل سيء','24']],
quiz:[
['مجموع الطرق اللي ممكن يتهاجم منها النظام اسمه:',['Attack vector','Attack surface','Choke point','Payload'],1,'سلايد 5.'],
['جهاز بيشتغل سيرفر ويب فقط. شنو نشيل؟',['برنامج سيرفر الويب','أدوات النسخ الاحتياطي','Microsoft Office و FTP','مكتبات الويب'],2,'سلايد 6.'],
['Port 53 لأي خدمة؟',['SSH','DNS','HTTP','HTTPS'],1,'سلايد 8.'],
['Port 443:',['HTTP','FTP','HTTPS','SSH'],2,'سلايد 8.'],
['كشف الشذوذ في الأنتي فايروس اسمه:',['Signature','Heuristics','Hashing','Bounds checking'],1,'سلايد 14.'],
['حاجزين 50 حرف وجا 1000. كم حرف ينكتب فوق الذاكرة؟',['50','1000','950','1050'],2,'سلايد 18.'],
['منع Buffer overflow يكون بـ:',['Bounds checking','Heuristics','Hashing','Logging'],0,'سلايد 18.'],
['في مثال الصراف (100، سحب 20 و30)، الرصيد المسجل غلط كان:',['$50','$80','$70','$100'],2,'سلايد 20 و21، المفروض $50.'],
['ليش Race conditions صعب تنكشف؟',['لأنها نادرة الكتابة','لأنها صعب تتكرر reproduce','لأنها مشفرة','لأنها في الهاردوير'],1,'سلايد 21.'],
['باسوورد مدمج في التطبيق وما يتغير:',['Default account','Hard-coded password','Passphrase','Token'],1,'سلايد 22.'],
['أي حدث نسجله في logging حسب السلايد؟',['فتح الملفات العادية','محاولات الدخول الفاشلة','تغيير الخلفية','تشغيل الموسيقى'],1,'سلايد 12.']],
sum:`<h3>Lecture 9: OS & Application Security</h3><ul>
<li>The OS hosting our data and apps is a major weakness; apps must also not be misused.</li>
<li><b>OS hardening</b> reduces the <b>attack surface</b> in six ways: remove unnecessary software (web server: drop MS Office, FTP), remove unnecessary services (ports 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS), alter default accounts (guest/admin, default or no password), least privilege, perform updates/patches, turn on logging & auditing (admin use, logins/logouts, failed logins, OS changes).</li>
<li>Anti-malware detects by signature or anomaly (called heuristics), relying more on signatures; detection is real-time or by scans.</li>
<li>Software firewalls: host-based packet filtering and stateful inspection, from built-in Windows/OS X to corporate versions.</li>
<li>Development vulnerabilities: buffer overflows (no bounds checking: 1000 chars into 50 → 950 overwrite memory), race conditions (ATM example records $70 instead of $50; hard to reproduce), input validation, authentication (hellobob seconds vs H3lloBob! 2+ years; no hard-coded passwords), authorization (least privilege), cryptography (easy to implement badly → false sense of security; AES and RSA stood the test of time).</li></ul>`});
