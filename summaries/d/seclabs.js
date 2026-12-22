reg('sec',{id:'labs',t:'اللابات 1 إلى 11',en:'Labs 1–11',
src:'المصدر: lab_manual Part I (Labs 1 إلى 7) و Lab_Manual part2 (Labs 8 إلى 11). أجوبة أسئلة "Checking your understanding" من عندي 🔸 مأخوذة من شرح اللاب نفسه، إلا Lab 4 أجوبته موجودة في الملف. صور الخطوات ما تنقرا، ومثال Route الثاني و جدول مكونات الشهادة في Lab 7 صور ما وصلني نصها.',
body:`
<div class="box key"><b>خريطة اللابات</b>
1 حماية ملف Word · 2 أمن ويندوز (Startup ومستخدم محلي) · 3 أمن حساب Google · 4 صلاحيات NTFS · 5 Event Viewer · 6 التشفير المتماثل الكلاسيكي · 7 SSL/TLS والشهادات · 8 وقت كسر الباسوورد · 9 اكتشاف التصيد · 10 الجدار الناري · 11 Local Security Policy والنسخ الاحتياطي.</div>

<h2>Lab 1: أمن الملفات File Security</h2>
<h3>النشاط 1: تشفير ملف Word بباسوورد</h3>
<p>Word يشفر الملف بـ <b>AES</b> على مستوى الملف.</p>
<ol><li>File ← <b>Info</b> ← <b>Protect Document</b> ← <b>Encrypt with Password</b>.</li><li>اكتبوا الباسوورد ← OK ← أعيدوه ← OK.</li><li>احفظوا (Ctrl + S).</li></ol>
<div class="box warn"><b>تحذير اللاب</b>الباسوورد <b>حساس لحالة الأحرف case-sensitive</b>. ولو نسيتوه <b>ما ينسترجع</b> والملف يضيع للأبد.</div>
<p><b>إزالة الباسوورد:</b> افتحوا الملف بالباسوورد الحالي ← نفس المسار Encrypt with Password ← امسحوا النقاط في المربع ← OK ← احفظوا.</p>
<h3>النشاط 2: تقييد التعديل Restrict Editing</h3>
<ol><li><b>Review</b> ← <b>Restrict Editing</b> (أو File ← Info ← Protect Document ← Restrict Editing).</li><li>تحت Editing restrictions: علموا <b>Allow only this type of editing</b>.</li><li>اختاروا <b>No changes (Read only)</b>.</li><li>تحت Exceptions: علموا <b>Everyone</b>.</li><li><b>Yes, Start Enforcing Protection</b> ← باسوورد (اختياري) ← OK.</li></ol>
<p><b>الإزالة:</b> Review ← Restrict Editing ← <b>Stop Protection</b> ← الباسوورد.</p>
<div class="box ex"><b>أسئلة Lab 1 وأجوبتها 🔸</b>
1. حفظ بـ Secret123 وكتب secret123، يفتح؟ <b>لا</b>، لأن الباسوورد case-sensitive و S غير s.<br>
2. أول خطوة إلزامية قبل إزالة الباسوورد؟ <b>تفتحون الملف بالباسوورد الحالي</b>.<br>
3. ليش Read only بدل التشفير؟ لأنه يخلي الكل <b>يقرا</b> الملف بس <b>ما يعدل</b> (مثل قوالب وعقود ونماذج)، أما التشفير يمنع حتى القراءة.<br>
4. التشفير بالباسوورد يحمي أي ركن من CIA؟ <b>Confidentiality</b>، لأن ما أحد يقدر يقرا المحتوى بدون الباسوورد.<br>
5. Read only أو Tracked changes يحمي؟ <b>Integrity</b>، لأنه يمنع التعديل غير المصرح.</div>

<h2>Lab 2: أمن ويندوز</h2>
<h3>النشاط 1: برامج بدء التشغيل Startup apps</h3>
<p>ليش؟ الـ Malware كثير يعدل إعدادات البدء عشان يشتغل كل ما شغلتوا الجهاز. تنظيف القائمة يحمي ويسرّع التشغيل.</p>
<ol><li><b>Ctrl + Shift + Esc</b> يفتح Task Manager.</li><li>تبويب <b>Startup apps</b>.</li><li>أي برنامج ما تعرفونه أو ما تستخدمونه يوميًا: كليك يمين ← <b>Disable</b>.</li></ol>
<h3>النشاط 2: إنشاء مستخدم محلي</h3>
<ol><li>اكتبوا <code>control</code> ← Enter (Control Panel)، و View by: أيقونات.</li><li><b>User Accounts</b> ← <b>Manage another account</b> ← <b>Add a new user in PC settings</b>.</li><li><b>Add account</b> جنب Add other user.</li><li><b>I don't have this person's sign-in information</b>.</li><li><b>Add a user without a Microsoft account</b>.</li></ol>
<div class="box ex"><b>أسئلة Lab 2 وأجوبتها 🔸</b>
1. ليش الـ Malware يعدل قائمة Startup؟ عشان <b>يشتغل تلقائيًا كل مرة</b> يشتغل الجهاز ويبقى موجود.<br>
2. برنامج غريب في Startup، شنو تسوون؟ كليك يمين ← <b>Disable</b>.<br>
3. شنو تختارون عشان ما تربطون الحساب بإيميل مايكروسوفت؟ <b>Add a user without a Microsoft account</b>.<br>
4. كيف الحساب المحلي المنفصل يخدم الخصوصية؟ كل مستخدم <b>ملفاته ونشاطه معزولة</b> عن غيره على الجهاز المشترك.</div>

<h2>Lab 3: أمن حساب Google</h2>
<ol><li>ادخلوا حساب Google ← تبويب <b>Security</b> على اليسار.</li><li><b>Your devices</b> ← <b>Manage all devices</b> ← أي جهاز ما تعرفونه أو جوال قديم: اضغطوه ← <b>Sign out</b>.</li><li><b>2-Step Verification</b> تحت "Signing in to Google" ← Get started ← رقم الجوال ← استلام الكود <b>برسالة نصية أو مكالمة</b> ← أدخلوا الكود.</li></ol>
<div class="box ex"><b>أسئلة Lab 3 وأجوبتها 🔸</b>
1. أي تبويب مركز لمراجعة الأجهزة و MFA؟ <b>Security</b>.<br>
2. هدف 2-Step Verification؟ <b>طبقة حماية إضافية</b> لو انسرق الباسوورد.<br>
3. طريقتين لإرسال الكود؟ <b>Text message</b> و <b>Phone call</b>.<br>
4. MFA = <b>Multi-Factor Authentication</b>. الباسوورد لحاله <b>نقطة فشل وحيدة</b>: لو انسرق، الحساب كله راح. (ربط: المحاضرة 2 و8)</div>

<h2>Lab 4: صلاحيات NTFS</h2>
<p>صلاحيات NTFS تحدد مين يقدر يوصل أو يعدل أو يحذف الملفات والمجلدات. وفيها <b>الوراثة inheritance</b>: الملفات والمجلدات الفرعية تاخذ صلاحيات المجلد الأب (مفعلة افتراضيًا).</p>
<table class="stack"><thead><tr><th>الخطوة</th><th>شنو تسوون</th><th>المعنى</th></tr></thead><tbody>
<tr><td>1</td><td>كليك يمين ← <b>Properties</b></td><td>يفتح الخصائص</td></tr>
<tr><td>2</td><td>تبويب <b>Security</b> ← <b>Advanced</b></td><td>يعرض <b>ACL</b></td></tr>
<tr><td>3</td><td><b>Add</b></td><td>إدخال صلاحية جديد</td></tr>
<tr><td>4</td><td><b>Select a Principal</b> ← اسم المستخدم ← <b>Check Names</b></td><td>يتأكد إن الحساب موجود</td></tr>
<tr><td>5</td><td>OK</td><td>تأكيد الاسم</td></tr>
<tr><td>6</td><td>Type: <b>Allow</b> أو <b>Deny</b></td><td>منح أو منع</td></tr>
<tr><td>7</td><td><b>Applies to</b></td><td>نطاق القاعدة (المجلد بس أو الفرعية والملفات)</td></tr>
<tr><td>8</td><td>الصلاحيات: <b>Read، Write، Modify، Full Control</b> ← OK</td><td>حفظ القاعدة</td></tr>
<tr><td>9</td><td>يطلع المستخدم الجديد في القائمة</td><td>القاعدة فعالة</td></tr>
<tr><td>10</td><td>إزالة الصلاحيات الموروثة (الخيار الثاني)</td><td>تبنون صلاحيات خاصة من الصفر</td></tr></tbody></table>
<div class="box ex"><b>أسئلة Lab 4 (الأجوبة من الملف)</b>
1. شنو يطلع لما تفتحون Advanced؟ <b>ACL</b>: كل المستخدمين والمجموعات اللي عندهم صلاحيات على الملف.<br>
2. ليش Check Names؟ يقارن الاسم بقاعدة الجهاز أو <b>Active Directory</b> عشان يتأكد إن الحساب موجود.<br>
3. الفرق بين Allow و Deny؟ Allow يمنح، Deny يمنع تمامًا و<b>يغلب على أي Allow</b>.<br>
4. Applies to يتحكم في شنو؟ <b>نطاق الوراثة</b>: المجلد بس أو ينزل للمجلدات والملفات الفرعية.<br>
5. لو أزلتوا الصلاحيات الموروثة؟ تنمسح كل صلاحيات الأب المنسوخة، وتبنون قيود مستقلة من الصفر.</div>

<h2>Lab 5: Windows Event Viewer</h2>
<p>أداة مراقبة لحل المشاكل و<b>تدقيق سجلات الأمن</b>. (ربط: المحاضرة 4)</p>
<table class="stack"><thead><tr><th>نوع الحدث</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Information</b></td><td>تطبيق أو خدمة أو تعريف خلص عملية بنجاح</td></tr>
<tr><td><b>Warning</b></td><td>شي مهم بس ليس خطير بعد (مثل مساحة القرص قليلة)</td></tr>
<tr><td><b>Error</b></td><td>مشكلة خطيرة: فقدان وظيفة أو احتمال فقدان بيانات</td></tr>
<tr><td><b>Success Audit</b></td><td>حدث أمني مدقق نجح (مستخدم دخل بنجاح)</td></tr>
<tr><td><b>Failure Audit</b></td><td>حدث أمني مدقق فشل (محاولة دخول فاشلة)</td></tr></tbody></table>
<ol><li>ابحثوا <b>Event Viewer</b> وافتحوه.</li><li><b>Windows Logs</b> ← <b>Application</b>. اختاروا حدث: تبويب <b>General</b> للأساسي و<b>Details</b> للتفاصيل.</li><li><b>Filter Current Log…</b> من Actions على اليمين.</li><li>اختاروا المستويات المطلوبة، وفترة (آخر ساعة، أسبوع…) أو Custom range.</li><li>كليك يمين على السجل ← <b>Find</b> ← كلمة ← Find Next.</li></ol>

<h2>Lab 6: التشفير المتماثل الكلاسيكي</h2>
<table class="stack"><thead><tr><th>الفرع</th><th>الفكرة</th><th>الأمثلة</th></tr></thead><tbody>
<tr><td><b>Substitution</b> استبدال</td><td>نبدل الحروف بحروف ثانية</td><td>Caesar، Vigenère</td></tr>
<tr><td><b>Transposition</b> تبديل مواقع</td><td>نخربط ترتيب نفس الحروف</td><td>Rail Fence، Route</td></tr></tbody></table>
<div class="box key"><b>جدول الأرقام (احفظوه)</b>A=0 B=1 C=2 D=3 E=4 F=5 G=6 H=7 I=8 J=9 K=10 L=11 M=12 N=13 O=14 P=15 Q=16 R=17 S=18 T=19 U=20 V=21 W=22 X=23 Y=24 Z=25</div>
<h3>1) Caesar Cipher</h3>
<p><b>Monoalphabetic</b>: كل حرف يتحرك عدد ثابت K (من 1 إلى 25).</p>
<p>التشفير: <code>E(x) = (x + K) mod 26</code> · فك التشفير: <code>D(c) = (c − K) mod 26</code></p>
<div class="box sx"><b>المثال المحلول: SECRET و K=3</b>
<table class="stack"><thead><tr><th>الحرف</th><th>x</th><th>x+3</th><th>mod 26</th><th>الناتج</th></tr></thead><tbody>
<tr><td>S</td><td>18</td><td>21</td><td>21</td><td>V</td></tr><tr><td>E</td><td>4</td><td>7</td><td>7</td><td>H</td></tr><tr><td>C</td><td>2</td><td>5</td><td>5</td><td>F</td></tr><tr><td>R</td><td>17</td><td>20</td><td>20</td><td>U</td></tr><tr><td>E</td><td>4</td><td>7</td><td>7</td><td>H</td></tr><tr><td>T</td><td>19</td><td>22</td><td>22</td><td>W</td></tr></tbody></table>
النتيجة: <b>VHFUHW</b></div>
<div class="box sx"><b>سؤال اللاب: CRYPTO و K=7</b>
C(2)+7=9 J · R(17)+7=24 Y · Y(24)+7=31−26=5 F · P(15)+7=22 W · T(19)+7=26−26=0 A · O(14)+7=21 V<br>النتيجة: <b>JYFWAV</b></div>
<div class="box ex"><b>انتبهوا</b>لما المجموع يصير 26 أو أكثر، اطرحوا 26 (هذا معنى mod 26).</div>

<h3>2) Vigenère Cipher</h3>
<p><b>Polyalphabetic</b>: كلمة مفتاح، كل حرف فيها يحدد مقدار الإزاحة للحرف المقابل.</p>
<ol><li>اختاروا كلمة مفتاح.</li><li>كرروها لين تصير بطول النص.</li><li>اجمعوا قيمة حرف النص + قيمة حرف المفتاح.</li></ol>
<p><code>E(i) = (Pi + Ki) mod 26</code> · <code>D(i) = (Ci − Ki) mod 26</code></p>
<div class="box sx"><b>المثال المحلول: SECRET و المفتاح WORD ← WORDWO</b>
<table class="stack"><thead><tr><th>P</th><th>K</th><th>P</th><th>K</th><th>المجموع</th><th>mod 26</th><th>C</th></tr></thead><tbody>
<tr><td>S</td><td>W</td><td>18</td><td>22</td><td>40</td><td>14</td><td>O</td></tr><tr><td>E</td><td>O</td><td>4</td><td>14</td><td>18</td><td>18</td><td>S</td></tr><tr><td>C</td><td>R</td><td>2</td><td>17</td><td>19</td><td>19</td><td>T</td></tr><tr><td>R</td><td>D</td><td>17</td><td>3</td><td>20</td><td>20</td><td>U</td></tr><tr><td>E</td><td>W</td><td>4</td><td>22</td><td>26</td><td>0</td><td>A</td></tr><tr><td>T</td><td>O</td><td>19</td><td>14</td><td>33</td><td>7</td><td>H</td></tr></tbody></table>
النتيجة: <b>OSTUAH</b></div>
<div class="box ex"><b>الفرق 🔸</b>Caesar: نفس الحرف دايمًا يصير نفس الحرف (E دايمًا H). Vigenère: نفس الحرف ممكن يصير حروف مختلفة (E الأولى صارت S، والثانية A).</div>

<h3>3) Rail Fence Cipher (Zig-zag)</h3>
<ol><li>حددوا العمق (عدد الصفوف).</li><li>اكتبوا الحروف قطري نازل وطالع (زقزاق).</li><li>اقروا كل صف من فوق لتحت.</li><li>فك التشفير: ارسموا الشكل، عبوا الصفوف بالترتيب، واقروا مسار الزقزاق.</li></ol>
<div class="box sx"><b>سؤال اللاب: CIPHERTEXT و العمق 3</b>
<pre style="direction:ltr;text-align:left">C . . . E . . . X .
. I . H . R . E . T
. . P . . . T . . .</pre>
الصف 1: CEX · الصف 2: IHRET · الصف 3: PT<br>النتيجة: <b>CEXIHRETPT</b></div>

<h3>4) Route Cipher</h3>
<ol><li>اختاروا حجم الشبكة (مثل 3 أعمدة × 4 صفوف) ومسار (مثل حلزوني للداخل مع عقارب الساعة من أعلى اليسار).</li><li>اكتبوا النص <b>أفقي صف صف</b>، والفراغات في الآخر عبوها بـ <b>X</b>.</li><li>اقروا حسب المسار.</li><li>فك التشفير: اعكسوا المسار ثم اقروا أفقي.</li></ol>
<div class="box sx"><b>المثال: HIDETHEGOLD، 3 أعمدة × 4 صفوف، حلزوني مع عقارب الساعة</b>
<table class="stack"><tbody><tr><td>H</td><td>I</td><td>D</td></tr><tr><td>E</td><td>T</td><td>H</td></tr><tr><td>E</td><td>G</td><td>O</td></tr><tr><td>L</td><td>D</td><td>X</td></tr></tbody></table>
المسار: الصف الأول يمين ← HID، العمود الأيمن تحت ← HOX، الصف الأخير يسار ← DL، العمود الأيسر فوق ← EE، الوسط ← TG.<br>النتيجة: <b>HIDHOXDLEETG</b></div>

<h2>Lab 7: SSL / TLS</h2>
<p>SSL بروتوكول يسوي <b>نفق مشفر آمن</b> بين المتصفح والسيرفر. تطور لـ <b>TLS</b> بس الناس بعدهم يقولون SSL. بدونه البيانات تمشي <b>plaintext</b> وأي أحد على نفس الشبكة أو Wi-Fi العام يقدر يلقطها. (ربط: المحاضرة 5)</p>
<table class="stack"><thead><tr><th>الركيزة</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Encryption</b> (Privacy)</td><td>يخلي البيانات غير مقروءة (باسووردات، session tokens، بطاقات)</td></tr>
<tr><td><b>Authentication</b> (Identity)</td><td>يتأكد إن الموقع حقيقي وموثق من جهة موثوقة، ضد المواقع المزيفة</td></tr>
<tr><td><b>Data Integrity</b></td><td>البيانات ما تنعدل في الطريق</td></tr></tbody></table>
<h3>المصافحة Handshake</h3>
<ol><li>المتصفح: "هلا، خلنا نتكلم بأمان".</li><li>السيرفر: "هذي <b>شهادة SSL</b> حقتي" (فيها <b>المفتاح العام</b>).</li><li>المتصفح يتحقق من الشهادة مع جهة موثوقة، ويسوي <b>Session Key</b> فريد يرسله مشفر (السيرفر بس يقدر يقراه).</li><li>السيرفر: "تمام، نبدأ الجلسة الآمنة". ← 🔒 النفق جاهز.</li></ol>
<h3>الشهادة الرقمية</h3>
<p>مثل <b>بطاقة هوية إلكترونية</b> للموقع. كيف تفتحونها:</p>
<ol><li>اضغطوا <b>القفل</b> في شريط العنوان (موقع https).</li><li><b>Connection is secure</b> (أو Details).</li><li><b>Certificate is valid</b> (أو View Certificate) ← Certificate Viewer فيه تبويب <b>General</b> و <b>Details</b>.</li><li>لتنزيل نسخة: <b>Export</b>.</li></ol>

<h2>Lab 8: وقت كسر الباسوورد</h2>
<div class="box key"><b>الفكرة الأساسية</b>طول الباسوورد والـ entropy أهم بكثير من استبدال الحروف المعقد.</div>
<table class="stack"><thead><tr><th>النوع</th><th>مثال اللاب</th></tr></thead><tbody>
<tr><td>Weak</td><td><code>football123</code></td></tr><tr><td>Leetspeak</td><td><code>P@ssw0rd!</code></td></tr><tr><td>Long passphrase</td><td><code>appleroutinetrainwindow</code></td></tr><tr><td>Ultimate mix</td><td><code>Tr4in!W1nd0w#2026</code></td></tr></tbody></table>
<p>الخطوات: تجربون الأربعة في أداة security.org وتسجلون وقت الكسر، وبعدين تبحثون عن Weak و Leetspeak في Have I Been Pwned.</p>
<div class="box warn">لو الباسوورد موجود في قوائم التسريبات، وقت كسره الحقيقي <b>0 ثانية</b>، لأن المهاجمين يجربون هالقوائم أول.</div>
<div class="box ex"><b>أسئلة Lab 8 وأجوبتها 🔸</b>
1. Leetspeak ضد Passphrase: الـ <b>Passphrase أقوى</b> لأنه أطول، والطول يرفع عدد الاحتمالات أكثر من استبدال حروف معروفة للمهاجمين.<br>
2. ليش باسوورد يحتاج "1000 سنة" غير آمن لو طلع في Have I Been Pwned؟ لأن المهاجم ما يجرب كل الاحتمالات، يجرب <b>القوائم المسربة أول</b>، فينكسر فورًا (Dictionary attack).</div>

<h2>Lab 9: اكتشاف إيميلات التصيد</h2>
<p>لكل إيميل افحصوا 4 أشياء:</p>
<ol><li><b>المرسل</b>: الاسم الظاهر ضد الإيميل الحقيقي. الدومين صحيح أو فيه غلط مقصود؟</li><li><b>الرابط</b>: مرري الماوس (لا تضغطون!) وشوفوا الوجهة الحقيقية.</li><li><b>المحفز النفسي</b>: <b>Urgency</b> استعجال، <b>Fear</b> خوف، <b>Greed</b> طمع، <b>Authority</b> سلطة.</li><li><b>الحكم</b>: شرعي أو تصيد.</li></ol>
<table class="stack"><thead><tr><th>الإيميل</th><th>الحكم</th><th>السبب</th></tr></thead><tbody>
<tr><td>1. "IT Security Alert" من micros0ft-login-update.com: محاولة دخول مشبوهة، غيّر الباسوورد خلال ساعتين</td><td>❌ تصيد</td><td><b>Typosquatting</b> (micros0ft بصفر)، الرابط لدومين غريب login-microsoft-verify-portal.net، <b>خوف + استعجال</b></td></tr>
<tr><td>2. Netflix من account.netflix.com: فاتورة اشتراك شهري</td><td>✅ شرعي</td><td>الدومين netflix.com صحيح، الرابط netflix.com/youraccount، أسلوب عادي بدون ضغط</td></tr>
<tr><td>3. "المدير التنفيذي" من gmail.com: اشتري 5 بطاقات Apple بـ $100 وأرسل الأكواد خلال 30 دقيقة ولا تقول لأحد</td><td>❌ <b>Spear phishing / CEO fraud</b></td><td>دومين مجاني gmail بدل الشركة، المدير ما يطلب بطاقات هدايا من متدرب، <b>سلطة + استعجال + سرية</b></td></tr></tbody></table>

<h2>Lab 10: الجدار الناري</h2>
<p>الجدار الناري يراقب ويفلتر المرور الداخل والطالع حسب سياسات أمنية. ويندوز يقسم الشبكات لثلاث ملفات: <b>Domain</b>، <b>Private</b>، <b>Public</b>.</p>
<h3>Windows Firewall</h3>
<ol><li>ابحثوا <b>Windows Security</b> ← <b>Firewall & network protection</b> ← شوفوا "Firewall is on/off" لكل ملف.</li><li>منع تطبيق: <b>Allow an app or feature through Firewall</b> ← <b>Change settings</b> (تحتاج admin) ← شيلوا علامة <b>Private</b> و<b>Public</b> عن التطبيق (مثل Chrome) ← جربوا، الاتصال ينمنع ← رجعوا العلامات.</li></ol>
<h3>Cisco Packet Tracer</h3>
<table class="stack"><thead><tr><th>الإجراء</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Accept</b></td><td>يسمح بالمرور</td></tr><tr><td><b>Reject</b></td><td>يمنع <b>ويرد</b> برسالة خطأ</td></tr><tr><td><b>Drop</b></td><td>يمنع <b>بدون رد</b></td></tr></tbody></table>
<ol><li>سووا الشبكة (topology).</li><li>Server0 ← Desktop ← <b>Firewall IPv4</b> ← شغلوا الخدمة.</li><li><b>Deny ICMP</b>، Remote IP <code>0.0.0.0</code>، Wildcard <code>255.255.255.255</code> ← Add.</li><li><b>Allow IP</b> بنفس القيم ← Add.</li><li>من PC2: <code>ping</code> لعنوان السيرفر ← <b>ما في رد</b> (ICMP ممنوع).</li><li>من PC2 ← Web Browser ← IP السيرفر ← <b>الموقع يفتح</b> (IP مسموح).</li></ol>
<div class="box ex"><b>ليش؟ 🔸</b>الـ ping يستخدم بروتوكول ICMP اللي منعناه، أما تصفح الويب يمشي على IP اللي سمحنا فيه.</div>

<h2>Lab 11: Local Security Policy والنسخ الاحتياطي</h2>
<h3>الجزء 1: سياسة الباسوورد</h3>
<ol><li>ابحثوا <b>local security policy</b>.</li><li><b>Account Policies</b> ← <b>Password Policy</b>.</li><li><b>Minimum password length</b>: من 0 إلى <b>12</b> ← Apply ← OK.</li><li><b>Password must meet complexity requirements</b>: <b>Enabled</b>.</li></ol>
<h3>الجزء 2: قفل الحساب Account Lockout</h3>
<ol><li>Account Policies ← <b>Account Lockout Policy</b>.</li><li><b>Account lockout threshold</b>: <b>3</b> محاولات فاشلة ← Apply ← OK للمدد الافتراضية.</li></ol>
<div class="box ex"><b>ربط 🔸</b>هذا يمنع هجوم Brute force (المحاضرة 2).</div>
<h3>النسخ الاحتياطي Windows Backup</h3>
<table class="stack"><thead><tr><th></th><th>File History</th><th>System Image</th></tr></thead><tbody>
<tr><td>شنو</td><td>حماية مستمرة لملفات المستخدم (Documents، Desktop، Downloads…)</td><td>نسخة <b>طبق الأصل block-by-block</b> للقرص كامل: ويندوز، الإعدادات، البرامج، الملفات</td></tr>
<tr><td>كل كم</td><td><b>كل ساعة</b> افتراضيًا</td><td>لما تسوونها</td></tr>
<tr><td>الهدف</td><td>حماية البيانات الشخصية</td><td>التعافي من الكوارث (bare-metal)</td></tr></tbody></table>
<p><b>File History:</b> وصّلوا هارد خارجي ← Settings ← Update & Security ← <b>Backup</b> ← <b>Add a drive</b> ← فعلي <b>Automatically back up my files</b> ← More options للتكرار (من 15 دقيقة لين يومي) ومدة الاحتفاظ.</p>
<p><b>System Image:</b> Control Panel ← System and Security ← <b>Backup and Restore (Windows 7)</b> ← <b>Create a system image</b> ← الوجهة (هارد خارجي، DVD، شبكة) ← الأقراص (System Reserved و C: مختارة افتراضيًا) ← <b>Start backup</b>.</p>
`,
defs:[
['Encrypt with Password','تشفير ملف Word بـ AES من File > Info > Protect Document','Lab 1'],
['Restrict Editing','تقييد التعديل، مثل No changes (Read only)','Lab 1'],
['Startup apps','برامج تشتغل مع بدء الجهاز، يعدلها الـ Malware','Lab 2'],
['Local account','مستخدم بدون حساب Microsoft، يعزل ملفات كل مستخدم','Lab 2'],
['2-Step Verification','MFA في Google بكود برسالة أو مكالمة','Lab 3'],
['NTFS permissions','صلاحيات الملفات: Read، Write، Modify، Full Control','Lab 4'],
['Inheritance','الملفات الفرعية تاخذ صلاحيات الأب','Lab 4'],
['Deny overrides Allow','المنع يغلب على السماح','Lab 4'],
['Success / Failure Audit','حدث أمني مدقق نجح / فشل','Lab 5'],
['Substitution cipher','استبدال الحروف بحروف ثانية (Caesar، Vigenère)','Lab 6'],
['Transposition cipher','تغيير ترتيب الحروف (Rail Fence، Route)','Lab 6'],
['Caesar','E(x)=(x+K) mod 26، monoalphabetic','Lab 6'],
['Vigenère','E=(P+K) mod 26 بكلمة مفتاح مكررة، polyalphabetic','Lab 6'],
['Rail Fence','كتابة زقزاق على صفوف وقراءة صف صف','Lab 6'],
['Route cipher','كتابة في شبكة وقراءة بمسار مثل الحلزوني، والفراغ X','Lab 6'],
['SSL / TLS','نفق مشفر بين المتصفح والسيرفر: تشفير، مصادقة، سلامة','Lab 7'],
['Session key','مفتاح فريد للجلسة يرسله المتصفح مشفر','Lab 7'],
['Passphrase','كلمات عشوائية طويلة، أقوى من leetspeak','Lab 8'],
['Typosquatting','دومين بغلط مقصود مثل micros0ft','Lab 9'],
['CEO fraud','Spear phishing ينتحل المدير التنفيذي','Lab 9'],
['Accept / Reject / Drop','يسمح / يمنع ويرد / يمنع بدون رد','Lab 10'],
['Account lockout threshold','عدد المحاولات الفاشلة قبل قفل الحساب (3 في اللاب)','Lab 11'],
['File History / System Image','نسخ ملفات المستخدم كل ساعة / نسخة طبق الأصل للقرص','Lab 11']],
quiz:[
['حفظتوا الملف بـ Secret123 وكتبتوا secret123:',['يفتح','ما يفتح لأن الباسوورد case-sensitive','يفتح للقراءة','ينحذف'],1,'Lab 1.'],
['Restrict Editing بـ Read only يحمي أي ركن؟',['Confidentiality','Integrity','Availability','Nonrepudiation'],1,'يمنع التعديل.'],
['اختصار فتح Task Manager:',['Ctrl+Alt+T','Ctrl+Shift+Esc','Win+R','Alt+F4'],1,'Lab 2.'],
['في NTFS لو مستخدم عنده Allow و Deny لنفس الصلاحية:',['Allow يغلب','Deny يغلب','الاثنين يلغون بعض','حسب الوقت'],1,'Lab 4.'],
['محاولة دخول فاشلة تطلع في Event Viewer كـ:',['Warning','Error','Failure Audit','Information'],2,'Lab 5.'],
['Caesar: الحرف X و K=5:',['B','C','D','A'],1,'X=23، 23+5=28، 28−26=2 = C.'],
['Caesar: فك تشفير KHOOR و K=3:',['HELLO','WORLD','HAPPY','JOLLY'],0,'كل حرف ناقص 3.'],
['Vigenère: P=E(4) و K=D(3):',['G','H','I','F'],1,'4+3=7 = H.'],
['Rail Fence من فرع:',['Substitution','Transposition','Asymmetric','Hashing'],1,'Lab 6.'],
['في Route cipher الفراغات نعبيها بـ:',['Z','0','X','A'],2,'Lab 6.'],
['أي ركيزة من SSL تمنع المواقع المزيفة؟',['Encryption','Authentication','Integrity','Availability'],1,'Lab 7.'],
['باسوورد موجود في Have I Been Pwned وقت كسره الحقيقي:',['1000 سنة','يوم','0 ثانية','ساعة'],2,'Lab 8.'],
['إيميل من "المدير" على gmail يطلب بطاقات هدايا بسرعة وبسرية:',['شرعي','CEO fraud','Pretexting بالتلفون','DoS'],1,'Lab 9.'],
['Reject ضد Drop:',['Reject يمنع ويرد، Drop يمنع بدون رد','العكس','نفس الشي','الاثنين يسمحون'],0,'Lab 10.'],
['في Packet Tracer منعنا ICMP وسمحنا IP. النتيجة:',['ping يشتغل والويب لا','ping ما يرد والويب يفتح','الاثنين ممنوعين','الاثنين يشتغلون'],1,'Lab 10.'],
['قيمة Minimum password length في Lab 11:',['8','10','12','14'],2,'Lab 11.'],
['نسخة block-by-block للقرص كامل:',['File History','System Image','Differential','Copy'],1,'Lab 11.']],
sum:`<h3>Labs 1–11</h3><ul>
<li>Lab 1: Word Encrypt with Password (AES, case-sensitive, unrecoverable) → confidentiality; Restrict Editing (No changes/Read only, Everyone, Start Enforcing Protection) → integrity.</li>
<li>Lab 2: Task Manager (Ctrl+Shift+Esc) → Startup apps → Disable; create a local user without a Microsoft account for isolation.</li>
<li>Lab 3: Google Security tab: sign out unknown devices; enable 2-Step Verification (text or call). MFA removes the password as a single point of failure.</li>
<li>Lab 4: NTFS: Properties → Security → Advanced (ACL) → Add → Select a Principal → Check Names → Allow/Deny → Applies to → Read/Write/Modify/Full Control; Deny overrides Allow; inheritance can be removed.</li>
<li>Lab 5: Event Viewer types: Information, Warning, Error, Success Audit, Failure Audit; Windows Logs → Application; Filter Current Log; Find.</li>
<li>Lab 6: Substitution (Caesar E=(x+K) mod 26: SECRET,3 → VHFUHW; CRYPTO,7 → JYFWAV; Vigenère E=(P+K) mod 26: SECRET/WORD → OSTUAH) and transposition (Rail Fence CIPHERTEXT depth 3 → CEXIHRETPT; Route HIDETHEGOLD 3×4 spiral → HIDHOXDLEETG).</li>
<li>Lab 7: SSL/TLS gives encryption, authentication, integrity; 4-step handshake with certificate and session key; view certificates via the padlock.</li>
<li>Lab 8: Length beats substitutions; breached passwords crack in 0 seconds. Lab 9: check sender, hover links, psychological triggers; typosquatting and CEO fraud.</li>
<li>Lab 10: Windows Firewall profiles (Domain, Private, Public), allow/block apps; Packet Tracer accept/reject/drop, deny ICMP + allow IP → ping fails, web works.</li>
<li>Lab 11: Local Security Policy: min length 12, complexity enabled, lockout threshold 3; File History (hourly user files) vs System Image (full block-by-block copy).</li></ul>`});
