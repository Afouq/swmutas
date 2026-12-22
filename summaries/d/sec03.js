reg('sec',{id:'l03',t:'المحاضرة 3: التحكم في الوصول',en:'Lecture 3: Authorization and Access Controls',
src:'المصدر: Lecture3 edited (18 سلايد). السلايدات 4 و13 و15 و16 فيها صور، قرأت كلامها من الصورة. سلايد 14 نص.',
body:`
<div class="box key"><b>خريطة المحاضرة</b> <span class="sl">سلايد 2</span>
التفويض والتحكم في الوصول، مبدأ أقل صلاحية، مكونات التحكم في الوصول، وظائفه الأربع، ACL للملفات والشبكات، مشكلة النائب المرتبك Confused Deputy، نماذج التحكم الأربعة (DAC, MAC, RBAC, ABAC)، والنماذج متعددة المستويات (Bell-LaPadula, Biba, Brewer and Nash).</div>

<h2>1. Authorization و Access Control <span class="sl">سلايد 3</span></h2>
<p>في أي نظام آمن لازم نقرر: الكيان (مستخدم، برنامج، جهاز) إيش مسموح له يسوي؟ وهل نعطيه وصول لموارد معينة؟ نحقق هذا بمفهومين مكملين لبعض:</p>
<table class="stack"><thead><tr><th>المفهوم</th><th>التعريف</th><th>تشبيه السلايد</th></tr></thead><tbody>
<tr><td><b>Authorization</b></td><td>تحديد إيش بالضبط المستخدم المصادَق عليه يقدر يسوي</td><td>"المخطط الرئيسي للصلاحيات" master blueprint</td></tr>
<tr><td><b>Access Control</b></td><td>الأدوات والأنظمة اللي تطبق التفويض: تسمح أو ترفض</td><td>"الآلية اللي تشيك على المخطط وتفتح أو تسكر الباب"</td></tr></tbody></table>
<p>التحكم في الوصول ممكن يكون لموارد <b>مادية</b> (باب غرفة) أو <b>منطقية</b> (ملف). والسلايد يذكر <b>ACL</b> = Access Control List: الطريقة اللي الصلاحيات تنسجل وتتطبق فيها.</p>
<div class="box ex"><b>تشبيه من عندي</b>Authorization = قائمة الضيوف في العرس (مين مسموح). Access Control = الحارس عند الباب اللي يشيك على القائمة ويدخّل أو يمنع.</div>

<h2>2. القاعدة الذهبية: مبدأ أقل صلاحية <span class="sl">سلايد 4</span></h2>
<div class="box sx"><b>Principle of Least Privilege</b>نعطي الطرف (شخص، حساب مستخدم، أو عملية process) <b>أقل قدر</b> من الوصول اللي يحتاجه عشان يسوي شغله الضروري، ولا أكثر.</div>
<p>الصورة في السلايد: موظف معه شنطة. في <b>التطبيق الصحيح</b> يوصل لملفات شغله (سهم أخضر) وممنوع من ملفات الموظفين الشخصية (سهم عليه X). في <b>المخالفة</b> يوصل للاثنين، والوصول الثاني عليه علامة تحذير.</p>
<div class="box key"><b>Key Insight</b><span class="en-t">Violation of the principle of least privilege is the heart of many of the security problems we face today.</span> مخالفة هالمبدأ هي قلب كثير من المشاكل الأمنية اليوم.</div>
<div class="box ex"><b>مثال من عندي</b>موظفة الاستقبال في عيادة تحتاج تشوف المواعيد، ما تحتاج تشوف الملفات الطبية. لو أعطيناها الاثنين، خالفنا المبدأ.</div>

<h2>3. مكونات التحكم في الوصول <span class="sl">سلايد 5</span></h2>
<table class="stack"><thead><tr><th>المكوّن</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Subject</b></td><td>الكيان اللي <b>يطلب</b> الوصول: مستخدم، جهاز، أو عملية</td></tr>
<tr><td><b>Object</b></td><td>المورد <b>المطلوب</b>: ملف، قاعدة بيانات، سيرفر</td></tr>
<tr><td><b>Identification</b></td><td>"من إنت؟" يشيك على بيانات الدخول مثل الباسوورد أو البصمة</td></tr>
<tr><td><b>Authentication</b></td><td>التحقق من التعريف قبل إعطاء الوصول</td></tr>
<tr><td><b>Authorization</b></td><td>"إيش مسموح لك؟" النظام يطبق قواعد حسب نموذج التحكم المستخدم</td></tr>
<tr><td><b>Audit</b></td><td>النظام يسجل كل المحاولات للالتزام الأمني والتتبع (تفاصيلها في المحاضرة 4)</td></tr></tbody></table>
<div class="box key"><b>Subject ضد Object</b>Subject = اللي يسوي الفعل (الفاعل). Object = اللي ينعمل عليه الفعل (المفعول به). "سارة فتحت الملف": سارة Subject، الملف Object.</div>

<h2>4. الوظائف الأربع للتحكم في الوصول <span class="sl">سلايد 6</span></h2>
<table class="stack"><thead><tr><th>الوظيفة</th><th>المعنى</th><th>مثال السلايد</th></tr></thead><tbody>
<tr><td><b>Allow</b></td><td>إعطاء الطرف وصول لمورد</td><td>مستخدم يقدر يفتح ملف معين</td></tr>
<tr><td><b>Limit</b></td><td>وصول جزئي لحد معين بس</td><td>تطبيق ويب عنده وصول محدود للنظام اللي تحته</td></tr>
<tr><td><b>Deny</b></td><td>منع صريح من الوصول</td><td>منع محاولة دخول برا ساعات الدوام</td></tr>
<tr><td><b>Revoke</b></td><td>سحب وصول كان معطى قبل</td><td>تعطيل حساب موظف لما ينهى عقده</td></tr></tbody></table>
<div class="box key"><b>Deny ضد Revoke</b>Deny = من الأساس ما تاخذ. Revoke = كان معك وانسحب منك.</div>

<h2>5. قوائم التحكم في الملفات File system ACLs <span class="sl">سلايد 7 و8</span></h2>
<p>في أغلب أنظمة الملفات في ثلاث صلاحيات:</p>
<ul><li><b>Read (r)</b>: تقرون محتوى الملف أو المجلد.</li><li><b>Write (w)</b>: تكتبون فيه.</li><li><b>Execute (x)</b>: تشغّلون الملف (لو كان برنامج).</li></ul>
<p>في أنظمة شبيهة بـ UNIX، كل ملف له ثلاث قوائم: <b>user</b> (صاحب الملف)، <b>group</b> (المجموعة)، <b>other</b> (الباقين). وتنكتب كذا: <code>rwx rwx rwx</code>.</p>
<table><thead><tr><th>الجزء الأول</th><th>الجزء الثاني</th><th>الجزء الثالث</th></tr></thead><tbody><tr><td>user</td><td>group</td><td>other</td></tr></tbody></table>
<p>والشرطة <code>-</code> معناها الصلاحية ليس موجودة.</p>
<div class="box sx"><b>مثال السلايد 8: طارق والملف الخاص</b>طارق يبي ملف المشروع خاص تمامًا: هو بس يقرا ويعدل، وأمل وباقي الموظفين ما لهم أي وصول. أي صيغة؟<br>A) rwx rwx rwx &nbsp; B) rwx --- --- &nbsp; C) r-x r-x r-x &nbsp; D) rwx r-x ---<br><b>الجواب: B</b>. الجزء الأول (طارق) كامل، والجزئين الثاني والثالث فاضيين.</div>
<div class="box ex"><b>تدريب من عندي</b><code>rw- r-- ---</code>: الصاحب يقرا ويكتب، المجموعة تقرا بس، الباقين ولا شي.</div>

<h2>6. قوائم التحكم في الشبكات Network ACLs <span class="sl">سلايد 9</span></h2>
<p>تنظم الأنشطة اللي تصير على الشبكة. الصلاحيات هنا غالبًا <b>ثنائية</b>: <b>allow</b> أو <b>deny</b> بس.</p>
<p>الوصول ينضبط حسب:</p>
<ul><li>عناوين <b>IP</b> (Internet Protocol).</li><li>عناوين <b>MAC</b> (Media Access Control).</li><li>المنافذ <b>Ports</b>.</li></ul>
<p><b>MAC address filtering</b> من أبسط الأشكال. عنوان MAC معرّف فريد لكل كرت شبكة في الجهاز.</p>
<p>الشكل الثاني حسب <b>المنفذ</b>، لأن كل خدمة تستخدم منفذ معين. احفظوا أمثلة السلايد:</p>
<table class="stack"><thead><tr><th>الخدمة</th><th>المنفذ</th><th>الاستخدام</th></tr></thead><tbody>
<tr><td>FTP</td><td>20 و 21</td><td>نقل الملفات</td></tr>
<tr><td>IMAP</td><td>143</td><td>إدارة الإيميل</td></tr>
<tr><td>SSH</td><td>22</td><td>إدارة الاتصال عن بعد بالأنظمة</td></tr></tbody></table>

<h2>7. مشكلة النائب المرتبك Confused Deputy <span class="sl">سلايد 10 إلى 12</span></h2>
<p>نوع هجوم منتشر في الأنظمة اللي تستخدم ACL. يصير لما <b>البرنامج</b> اللي عنده وصول للمورد يكون عنده صلاحية <b>أعلى</b> من المستخدم اللي يتحكم فيه. فالمهاجم يخدع البرنامج (النائب) عشان يستخدم صلاحياته.</p>
<p>أشهر استخدامين (هجمات من جهة العميل client-side):</p>
<h3>أ) Cross-Site Request Forgery (CSRF) <span class="sl">سلايد 11</span></h3>
<p>يستغل صلاحية <b>متصفح</b> المستخدم. المتصفح (هو النائب) مسجل دخول في موقع موثوق مثل البنك. الهجمة تخدع المتصفح يرسل أمر ما يبيه المستخدم لهذاك الموقع.</p>
<div class="box sx"><b>مثال السلايد: طارق والبنك</b>طارق فاتح حسابه في البنك في تبويب، وفي تبويب ثاني دخل موقع ألعاب خبيث. الموقع بدون علمه أطلق طلب مخفي لسيرفر البنك يحول فلوس لحساب المهاجم. ولأن جلسة طارق مع البنك لسا شغالة، البنك نفّذ العملية بثقة.<br><b>الجواب: CSRF.</b> التعليل في السلايد: CSRF يجبر متصفح مستخدم مصادَق عليه يرسل طلب HTTP مزور، مع الكوكيز حق الجلسة، لتطبيق ويب يثق في المستخدم.</div>
<h3>ب) Clickjacking <span class="sl">سلايد 12</span></h3>
<p>اسمه الثاني <span class="en-t">user interface redressing</span>. هجمة خبيثة وفعالة من جهة العميل، تستغل ميزات عرض الصفحات في المتصفحات الحديثة: طبقة <b>مخفية</b> فوق زر تخليك تضغطون شي غير اللي تشوفونه.</p>
<div class="box sx"><b>مثال السلايد: أمل والجائزة</b>موقع يقول لأمل إنها فازت بجائزة ويطلب تضغط زر أخضر "Claim Prize". المهاجم حاط طبقة شفافة فوق الزر مربوطة بزر "Delete Account" في حسابها البنكي. ضغطت عشان الجائزة، وفعّلت الحذف بدون ما تدري.<br><b>الجواب: Clickjacking.</b></div>
<div class="box key"><b>CSRF ضد Clickjacking</b>CSRF: الطلب ينرسل في الخلفية بدون ما تضغطون شي. Clickjacking: إنتو <b>تضغطون</b> بنفسك، بس على شي مخفي.</div>

<h2>8. كيف يقرر النظام مين يدخل؟ نماذج التحكم في الوصول <span class="sl">سلايد 13 و14</span></h2>
<p>سلايد 13 (صورة): عشان نتجاوز قيود القوائم البسيطة ونمنع هجمات مثل Confused Deputy، نستخدم <b>نماذج تحكم رسمية</b> تعطي إطار منظم لإدارة الصلاحيات.</p>
<table class="stack"><thead><tr><th>النموذج</th><th>مين يقرر؟</th><th>مثال الصورة</th></tr></thead><tbody>
<tr><td><b>DAC</b> Discretionary Access Control</td><td><b>صاحب</b> المورد يقرر مين يوصل</td><td>إنتو تتحكمون مين يشوف ملفاتك</td></tr>
<tr><td><b>MAC</b> Mandatory Access Control</td><td><b>سلطة مركزية</b> تقرر حسب تصنيفات أمنية (labels). الصاحب ما يقدر يغير</td><td>التصنيفات العسكرية</td></tr>
<tr><td><b>RBAC</b> Role-Based Access Control</td><td>حسب <b>الوظيفة أو الدور</b> (محاسب، مدير). سلطة تحدد صلاحيات كل دور</td><td>Accountant، Manager</td></tr>
<tr><td><b>ABAC</b> Attribute-Based Access Control</td><td>حسب <b>مجموعة خصائص</b> للمستخدم والمورد والبيئة</td><td>اسمح بس لو المستخدم مدير، على شبكة الشركة، وفي ساعات الدوام</td></tr></tbody></table>
<div class="box warn"><b>انتبهوا: MAC هنا غير MAC address</b>MAC في سلايد 9 = Media Access Control (عنوان كرت الشبكة). MAC هنا = Mandatory Access Control (نموذج تحكم). نفس الاختصار ومعنى مختلف تمامًا.</div>
<div class="box sx"><b>سيناريو السلايد 14: طارق مهندس السحابة في الرياض</b>يسجل دخول، والنماذج الأربعة تشيك عليه بنفس الوقت:
<br><b>RBAC:</b> لأن مسماه الوظيفي "Engineer"، النظام يعطيه تلقائيًا أدوات كتابة ونشر الكود.
<br><b>DAC:</b> سوّى مجلد لمشروع جديد، وكصاحبه اختار يشاركه يدويًا مع زميلته أمل.
<br><b>MAC:</b> حاول يفتح الكود الأساسي للشركة. قسم IT مصنفه "Top Secret"، وطارق تصريحه "Standard Engineer"، فالنظام منعه تمامًا.
<br><b>ABAC:</b> الساعة 11 بالليل حاول يدخل من جواله الشخصي في كوفي. مع إنه مهندس، النظام منعه لأن الوقت والجهاز ما يطابقون القواعد.</div>
<div class="box ex"><b>طريقة حفظ من عندي</b>D = Discretionary = "على كيفي" (الصاحب). M = Mandatory = "إجباري" (الدولة أو الإدارة). R = Role = الوظيفة. A = Attributes = الظروف (وقت، مكان، جهاز).</div>

<h2>9. النماذج متعددة المستويات Multilevel Access Control <span class="sl">سلايد 15 إلى 18</span></h2>
<p>سلايد 15 (صورة): تستخدم لما النماذج البسيطة ما تكفي، خصوصًا في الحكومة والجيش والاستخبارات، حيث المعلومات مصنفة لمستويات حساسية. ثلاث نماذج:</p>
<ol><li><b>Bell-LaPadula</b>: يركز على <b>السرية Confidentiality</b>.</li><li><b>Biba</b>: يركز على <b>السلامة Integrity</b>.</li><li><b>Brewer and Nash (Chinese Wall)</b>: يمنع <b>تضارب المصالح Conflict of Interest</b>.</li></ol>
<h3>Bell-LaPadula ضد Biba <span class="sl">سلايد 16 (صورة)</span></h3>
<table class="stack"><thead><tr><th></th><th>Bell-LaPadula (حماية الأسرار)</th><th>Biba (حماية الثقة)</th></tr></thead><tbody>
<tr><td>الهدف</td><td>منع كشف المعلومات غير المصرّح. السرية هي الأساس</td><td>منع التعديل غير المصرّح أو غير السليم للبيانات. السلامة هي الأساس</td></tr>
<tr><td>القاعدة 1</td><td><b>No Read Up</b>: ما تقرون بيانات في مستوى أعلى منك</td><td><b>No Read Down</b>: صاحب السلامة العالية ما يقرا من مستوى أقل (عشان ما يتلوث)</td></tr>
<tr><td>القاعدة 2</td><td><b>No Write Down</b>: ما تكتبون بيانات في مستوى أقل منك</td><td><b>No Write Up</b>: صاحب السلامة المنخفضة ما يكتب في مستوى أعلى</td></tr>
<tr><td>المستويات في الصورة</td><td>Top Secret / Secret / Unclassified</td><td>High / Medium / Low Integrity</td></tr></tbody></table>
<p>وفي المستويين: القراءة والكتابة في <b>نفس المستوى</b> مسموحة.</p>
<div class="box ex"><b>ليش القواعد كذا؟ تعليل من عندي</b>Bell-LaPadula: لو سمحنا "Write Down"، واحد عنده Secret ممكن ينسخ السر لملف Unclassified ويشوفه الكل، فيتسرب. Biba: لو سمحنا "Read Down"، واحد موثوق ممكن ياخذ معلومة من مصدر ليس موثوق ويبني عليها، فتتلوث بياناته. Biba هو عكس Bell-LaPadula بالضبط.</div>

<h3>Brewer and Nash (Chinese Wall) <span class="sl">سلايد 17</span></h3>
<p>يحدّث الصلاحيات <b>ديناميكيًا</b> حسب أفعالك السابقة. أول ما تفتحون ملف شركة في "فئة تضارب مصالح"، يطلع "جدار" افتراضي يمنعك من كل بيانات منافسيها.</p>
<div class="box sx"><b>مثال السلايد: أمل المستشارة المالية</b>شركتها تدير بيانات شركات سيارات متنافسة، A و B، في نفس فئة التضارب. أول ما فتحت ملف سري لشركة A، النظام منعها فورًا من كل ملفات B. <b>الجواب: Brewer and Nash.</b></div>

<h3>جدول السلايد 18: الثلاثة مع سيناريوهات</h3>
<table class="stack"><thead><tr><th>النموذج</th><th>السيناريو</th><th>الفكرة</th></tr></thead><tbody>
<tr><td>Bell-LaPadula</td><td>علي في منظمة عسكرية وتصريحه Secret. يقرا Secret وأقل، ما يقرا Top Secret، وممنوع ينسخ معلومات Secret لملف Unclassified</td><td>يحمي السرية</td></tr>
<tr><td>Biba</td><td>سارة في مستشفى. قاعدة بيانات المرضى موثقة. بيانات من موقع خارجي غير موثق ما تقدر تحدّث السجلات مباشرة لأنها ممكن تقلل دقتها</td><td>يحمي السلامة</td></tr>
<tr><td>Brewer and Nash</td><td>أحمد مستشار، فتح معلومات سرية لبنك A، فالنظام منعه من بنك B المنافس</td><td>يمنع تضارب المصالح</td></tr></tbody></table>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: مبدأ أقل صلاحية، Subject و Object، الوظائف الأربع، قراءة صيغة rwx، منافذ FTP و SSH و IMAP، CSRF و Clickjacking مع أمثلتها، النماذج الأربعة مع سيناريو طارق، وقواعد Bell-LaPadula و Biba، و Chinese Wall.</div>
`,
defs:[
['Authorization','تحديد إيش بالضبط يقدر يسوي المستخدم المصادَق عليه، "المخطط الرئيسي للصلاحيات"','3'],
['Access Control','الأدوات والأنظمة اللي تسمح أو ترفض الوصول وتطبق التفويض','3'],
['ACL (Access Control List)','قائمة تسجل الصلاحيات وتطبقها','3، 7'],
['Principle of Least Privilege','نعطي الطرف أقل وصول يحتاجه لشغله فقط','4'],
['Subject','الكيان اللي يطلب الوصول: مستخدم أو جهاز أو عملية','5'],
['Object','المورد المطلوب: ملف أو قاعدة بيانات أو سيرفر','5'],
['Audit','تسجيل كل محاولات الوصول للالتزام والتتبع','5'],
['Allow','إعطاء وصول لمورد','6'],
['Limit','وصول جزئي لحد معين','6'],
['Deny','منع صريح من الوصول','6'],
['Revoke','سحب وصول كان معطى قبل، مثل حساب موظف انتهى عقده','6'],
['rwx','Read و Write و Execute، ثلاث مجموعات: user ثم group ثم other','7'],
['Network ACL','قوائم تنظم الشبكة، صلاحياتها غالبًا allow أو deny، حسب IP أو MAC أو Port','9'],
['MAC address filtering','فلترة حسب عنوان كرت الشبكة الفريد','9'],
['FTP','نقل الملفات، منفذ 20 و21','9'],
['IMAP','إدارة الإيميل، منفذ 143','9'],
['SSH','الاتصال عن بعد، منفذ 22','9'],
['Confused deputy problem','برنامج صلاحيته أعلى من المستخدم اللي يتحكم فيه، فينخدع ويستخدم صلاحيته للمهاجم','10'],
['CSRF (Cross-Site Request Forgery)','خداع متصفح مسجل دخول عشان يرسل طلب مزور لموقع يثق فيه','11'],
['Clickjacking','طبقة مخفية فوق زر تخليك تضغطون شي ثاني. اسمه user interface redressing','12'],
['DAC (Discretionary)','صاحب المورد يقرر مين يوصل','13، 14'],
['MAC (Mandatory)','سلطة مركزية تقرر حسب التصنيفات الأمنية، الصاحب ما يقدر يغير','13، 14'],
['RBAC (Role-Based)','الصلاحيات حسب الوظيفة أو الدور','13، 14'],
['ABAC (Attribute-Based)','الصلاحيات حسب خصائص المستخدم والمورد والبيئة مثل الوقت والجهاز','13، 14'],
['Multilevel Access Control','نماذج للجيش والحكومة حيث المعلومات مصنفة مستويات','15'],
['Bell-LaPadula','نموذج يحمي السرية: No Read Up و No Write Down','15، 16، 18'],
['Biba','نموذج يحمي السلامة: No Read Down و No Write Up','15، 16، 18'],
['Brewer and Nash (Chinese Wall)','نموذج يمنع تضارب المصالح، يحدّث الصلاحيات حسب ما فتحت قبل','17، 18']],
quiz:[
['موظف عنده صلاحية على ملفات زملائه الشخصية مع إنه ما يحتاجها. هذا مخالفة لـ:',['Mutual authentication','Principle of least privilege','Brewer and Nash','Biba'],1,'سلايد 4: أقل وصول يحتاجه فقط.'],
['في "سارة فتحت قاعدة البيانات"، قاعدة البيانات هي:',['Subject','Object','Audit','Authorization'],1,'Object = المورد المطلوب، Subject = اللي يطلب (سلايد 5).'],
['تعطيل حساب موظف بعد ما استقال هو:',['Deny','Limit','Revoke','Allow'],2,'سحب وصول كان معطى قبل = Revoke (سلايد 6).'],
['أي صيغة تخلي الملف خاص للصاحب فقط مع كل الصلاحيات؟',['rwx rwx rwx','rwx --- ---','r-x r-x r-x','rwx r-x ---'],1,'مثال طارق، سلايد 8.'],
['SSH يستخدم منفذ:',['21','22','80','143'],1,'سلايد 9: SSH منفذ 22، FTP 20 و21، IMAP 143.'],
['موقع خبيث خلّى متصفحك يحول فلوس من بنكك المفتوح في تبويب ثاني بدون ما تضغطون شي. الهجمة:',['Clickjacking','CSRF','Phishing','MitM'],1,'مثال طارق في سلايد 11.'],
['زر "استلموا جائزتك" وتحته زر مخفي "احذف الحساب". الهجمة:',['CSRF','Clickjacking','DoS','Ransomware'],1,'مثال أمل في سلايد 12.'],
['صاحب المجلد شاركه بنفسه مع زميلته. أي نموذج؟',['MAC','RBAC','DAC','ABAC'],2,'الصاحب يقرر = DAC (سلايد 14).'],
['النظام منع الدخول لأنه الساعة 11 بالليل ومن جهاز شخصي. أي نموذج؟',['ABAC','RBAC','DAC','Bell-LaPadula'],0,'قرار حسب خصائص الوقت والجهاز = ABAC (سلايد 14).'],
['ملف مصنف Top Secret وتصريح الموظف أقل، فانمنع. أي نموذج؟',['DAC','MAC','RBAC','ABAC'],1,'سلطة مركزية وتصنيفات = MAC (سلايد 14).'],
['قاعدة "No Write Down" تتبع:',['Biba','Bell-LaPadula','Brewer and Nash','RBAC'],1,'Bell-LaPadula: No Read Up و No Write Down لحماية السرية (سلايد 16).'],
['نموذج Biba يحمي:',['Confidentiality','Integrity','Availability','Conflict of interest'],1,'سلايد 15 و16.'],
['مستشار فتح ملف بنك A فانمنع من بنك B المنافس. النموذج:',['Bell-LaPadula','Biba','Brewer and Nash','Clark-Wilson'],2,'Chinese Wall، سلايد 17 و18.']],
sum:`<h3>Lecture 3: Access Controls</h3><ul>
<li><b>Authorization</b> decides what an authenticated user can do; <b>access control</b> is the mechanism that enforces it (allow/deny). ACLs record permissions.</li>
<li><b>Principle of least privilege</b>: give only the minimum access needed; its violation is at the heart of many security problems.</li>
<li>Components: Subject (requester), Object (resource), Identification, Authentication, Authorization, Audit.</li>
<li>Four functions: Allow, Limit, Deny, Revoke.</li>
<li><b>File ACLs</b>: read, write, execute; UNIX shows user/group/other as rwx rwx rwx (e.g., rwx --- --- = owner only).</li>
<li><b>Network ACLs</b>: allow/deny by IP, MAC address, port (FTP 20/21, IMAP 143, SSH 22).</li>
<li><b>Confused deputy</b>: software with more privilege than its user is tricked; examples: CSRF (forged request from logged-in browser) and Clickjacking (hidden layer over a button).</li>
<li><b>Models</b>: DAC (owner decides), MAC (central authority, labels), RBAC (job role), ABAC (attributes of user, resource, environment).</li>
<li><b>Multilevel</b>: Bell-LaPadula (confidentiality: no read up, no write down), Biba (integrity: no read down, no write up), Brewer and Nash / Chinese Wall (conflict of interest).</li></ul>`});
