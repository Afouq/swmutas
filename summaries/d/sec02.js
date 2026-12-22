reg('sec',{id:'l02',t:'المحاضرة 2: التعريف والمصادقة',en:'Lecture 2: Identification and Authentication',
src:'المصدر: Lecture 02 - Identification and Authentication (14 سلايد). كل السلايدات نص ومقروءة. سلايد 9 يذكر "as shown in Figure" والصورة ما فيها نص.',
body:`
<div class="box key"><b>خريطة المحاضرة</b> <span class="sl">سلايد 2</span>
ثلاث كلمات تتكرر في المادة كلها: <b>Identification</b> ثم <b>Authentication</b> ثم <b>Authorization</b>. وبعدها: المصادقة متعددة العوامل، المصادقة المتبادلة، كلمات المرور، والبصمات الحيوية Biometrics.</div>

<h2>1. ليش نحتاج هذا كله؟ <span class="sl">سلايد 3</span></h2>
<p>لما تكلمون أحد وجهًا لوجه، تعرفونه من شكله وصوته وحركاته. هذي اسمها "إشارات الثقة" <span class="en-t">trust cues</span>. في العالم الرقمي ما في جسم ولا لغة جسد، فنحتاج <b>بروتوكول موثوق</b> نتأكد فيه إن الناس والأنظمة والخدمات هم فعلًا اللي يقولون إنهم هم.</p>
<ul><li><b>Identification</b> = <b>الادعاء</b>: "أنا فلانة".</li><li><b>Authentication</b> = <b>إثبات</b> إن الادعاء صحيح.</li></ul>
<p>مثال السلايد: بطاقات الدفع اللي تطلب رقم PIN. البطاقة تقول من أنتو، والـ PIN يثبت.</p>

<h2>2. التعريف Identification <span class="sl">سلايد 4</span></h2>
<p>الادعاء ممكن يكون:</p>
<ul><li>من نكون كأشخاص: الاسم الكامل، اسم مختصر، صورنا، الألقاب، أرقام الحسابات، أسماء المستخدم، البطاقات الشخصية.</li>
<li>من يقول جهاز الكمبيوتر إنه هو على الشبكة.</li>
<li>من يقول مرسل الإيميل إنه هو.</li>
<li>أي صلاحية نقول إن عندنا.</li></ul>
<div class="box warn"><b>النقطة الأهم في السلايد</b><span class="en-t">Identification is public and unverified.</span> التعريف <b>علني وغير متحقق منه</b>. أي أحد أو أي جهاز يقدر يقول "أنا 10.0.0.5" (عنوان IP). ادعاء الهوية لحاله ما يثبت شي.</div>
<div class="box ex"><b>مثال من عندي</b>لو أحد اتصل وقال "أنا من البنك"، هذا Identification بس. ما تصدقونه لين يثبت.</div>

<h2>3. المصادقة Authentication <span class="sl">سلايد 5</span></h2>
<p>التعريف: مجموعة الطرق اللي نستخدمها عشان نثبت إن ادعاء الهوية <b>صحيح</b>. والسلايد ينبه: المصادقة تثبت بس إن الادعاء صحيح، يعني ما تقرر إيش مسموح لك تسوون (هذا شغل Authorization).</p>
<p>عوامل المصادقة <span class="en-t">factors</span> أربعة، وهذي أكثر شي ينسأل عنه:</p>
<table class="stack"><thead><tr><th>العامل</th><th>بالعربي</th><th>أمثلة السلايد</th></tr></thead><tbody>
<tr><td class="en-t">Something you know</td><td>شي تعرفونه</td><td>كلمة المرور، رقم PIN</td></tr>
<tr><td class="en-t">Something you have</td><td>شي تملكونه</td><td>بطاقة ذكية smart card، رمز أمان security token</td></tr>
<tr><td class="en-t">Something you are</td><td>شي إنتو هو (جسمك)</td><td>البصمة، الصوت، شبكية العين retina، قزحية العين iris</td></tr>
<tr><td class="en-t">Where you are</td><td>وين إنتو</td><td>داخل أو برا جدار حماية الشركة، أو قرب مكان الدخول من موقعك في GPS</td></tr></tbody></table>
<div class="box ex"><b>أمثلة من عندي</b>Know: رمز قفل جوالك. Have: الكود اللي يوصلك SMS على جوالك. Are: Face ID. Where: البنك يرفض دخول من دولة ما عمرك رحتوها.</div>

<h2>4. التفويض Authorization <span class="sl">سلايد 6</span></h2>
<p>التعريف: عملية التحقق إن الهوية <b>اللي تمت مصادقتها</b> عندها إذن توصل لمورد معين أو تسوي فعل معين. يعني: "إيش مسموح لك؟"</p>
<div class="box key"><b>قاعدة الترتيب</b><span class="en-t">Authentication must always happen before Authorization.</span> النظام ما يقدر يعطي صلاحيات لهوية ما تحقق منها. الترتيب دايمًا: Identification ← Authentication ← Authorization.</div>

<div class="box sx"><b>سيناريو الصراف الآلي ATM (سلايد 7)، أهم مثال في المحاضرة</b>
<br><b>الخطوة 1 Identification (الادعاء):</b> تدخلون بطاقتك في الصراف. البطاقة تقرأ رقم الحساب. إنتو تقولون للجهاز "أنا صاحبة الحساب 12345". الجهاز يعرف إنك <i>تدّعون</i>، بس ما يثق فيك للحين.
<br><b>الخطوة 2 Authentication (الإثبات):</b> الجهاز يطلب الـ PIN وتكتبينه. هذا "شي تعرفونه". الجهاز يقارنه بحسابك، ولو تطابق يقول: "إيه، إنتو فعلًا صاحبة الحساب".
<br><b>الخطوة 3 Authorization (الإذن):</b> تبون تسحبون 500 دولار وحسابك فيه 200 بس. الجهاز يرفض: "Insufficient Funds". هو يعرف من إنتو بالضبط (تمت المصادقة)، بس ما عندكم <b>صلاحية</b> تسحبون هالمبلغ. لو طلبتوا 50، يشيك على الرصيد ويوافق ويعطيك الفلوس.</div>
<table class="stack"><thead><tr><th>المفهوم</th><th>السؤال اللي يجاوب عليه</th><th>في الصراف</th></tr></thead><tbody>
<tr><td>Identification</td><td>من تقول إنك؟</td><td>إدخال البطاقة</td></tr>
<tr><td>Authentication</td><td>أثبتوا إنك إنتو</td><td>كتابة الـ PIN</td></tr>
<tr><td>Authorization</td><td>إيش مسموح لك؟</td><td>يسمح بسحب 50 ويرفض 500</td></tr></tbody></table>

<h2>5. المصادقة متعددة العوامل Multifactor Authentication <span class="sl">سلايد 8</span></h2>
<p>تستخدم <b>أكثر من عامل</b> للتحقق من الهوية، وهذا يرفع الأمان بشكل كبير. السبب: لو عامل واحد انكشف، ما يكفي المهاجم عشان يدخل.</p>
<div class="box sx"><b>مثال السلايد: سارة وغرفة السيرفرات</b>مبنى عالي الأمان يطلب الثلاث عوامل:
<br>عامل 1 <b>Something You Have (Possession)</b>: تمرر بطاقة الموظف على البوابة.
<br>عامل 2 <b>Something You Know (Knowledge)</b>: تكتب PIN من 6 أرقام.
<br>عامل 3 <b>Something You Are (Inherence / Biology)</b>: تحط يدها على جهاز البصمة.</div>
<div class="box warn"><b>فخ</b>🔸 باسوورد + سؤال أمان = عاملين من نفس النوع (الاثنين Know)، فهذي ليس Multifactor حقيقية. المتعدد لازم يكون من <b>أنواع مختلفة</b>. (هذا استنتاج من تعريف السلايد إنه "more than one factor".)</div>

<h2>6. المصادقة المتبادلة Mutual Authentication <span class="sl">سلايد 9</span></h2>
<p>الطرفين يصادقون بعض: ليس بس العميل <span class="en-t">client</span> يثبت نفسه للسيرفر، السيرفر بعد يثبت نفسه للعميل. وغالبًا تتم باستخدام <b>الشهادات الرقمية</b> <span class="en-t">digital certificates</span> (تشوفونها في المحاضرة 5).</p>
<p><b>إذا ما سوينا مصادقة متبادلة؟</b> نصير معرّضين لهجمات انتحال الشخصية <span class="en-t">impersonation</span>، واسمها المشهور <b>Man-in-the-Middle (MitM)</b>. المهاجم يدخل بين العميل والسيرفر: يتظاهر إنه السيرفر قدام العميل، ويتظاهر إنه العميل قدام السيرفر.</p>
<div class="box ex"><b>مثال من عندي</b>كأنك ترسلون رسالة لصديقتك عن طريق شخص بالنص، وهو يفتحها ويقراها ويعدلها ويوصلها، وكل وحدة فيكم تحسب إنها تكلم الثانية مباشرة.</div>

<h2>7. كلمات المرور Passwords <span class="sl">سلايد 10</span></h2>
<ul><li>من عامل <b>Something You Know</b>.</li>
<li><b>الباسوورد الجيد:</b> خليط من حروف كبيرة وصغيرة وأرقام ورموز مثل علامات الترقيم.</li>
<li><b>هجمة كسر كلمات المرور Password Cracking:</b> أشهرها <b>Brute force</b>: تجربة كل تركيبة حروف ممكنة بالترتيب لين تخلص كلها.</li></ul>
<div class="box ex"><b>ربط من عندي</b>كل ما الباسوورد أطول وفيه أنواع أكثر، عدد التركيبات يكبر، فالـ Brute force ياخذ وقت أطول بكثير. هذا اللي بتجربينه في Lab 8 (محاكاة وقت الكسر).</div>

<h2>8. البصمات الحيوية Biometrics <span class="sl">سلايد 11 إلى 13</span></h2>
<p>التعريف: طرق آلية للتعرف على الشخص بناءً على خصائص <b>جسدية</b> <span class="en-t">physiological</span> (مثل البصمة) أو <b>سلوكية</b> <span class="en-t">behavioral</span> 🔸 (مثل طريقة المشي أو الكتابة، والأمثلة السلوكية من عندي).</p>
<h3>طريقتين للاستخدام <span class="sl">سلايد 11</span></h3>
<table class="stack"><thead><tr><th>الاستخدام</th><th>الشرح</th></tr></thead><tbody>
<tr><td>Verification (التحقق)</td><td>الشخص يدّعي هوية، والبصمة تتحقق من ادعائه. مقارنة واحد لواحد.</td></tr>
<tr><td>Identification (التعريف)</td><td>نعكس العملية: تعطون بصمتك والنظام يدور في قاعدة البيانات <b>كلها</b> عشان يعرف من إنتو، بدون ما تدّعون شي.</td></tr></tbody></table>
<h3>كيف يشتغل النظام؟ أربع خطوات <span class="sl">سلايد 12</span></h3>
<ol><li><b>Acquire biometric sample</b>: أخذ العينة بجهاز استشعار مثل ماسح البصمة أو كاميرا فيديو.</li>
<li><b>Feature extraction</b>: استخراج الخصائص المميزة من العينة الخام وتحويلها لسجل معرّف <span class="en-t">biometric identifier record</span>.</li>
<li><b>Matching</b>: مقارنة العينة بالمعرّفات في قاعدة البيانات.</li>
<li><b>Decision</b>: القرار: تطابق أو لا.</li></ol>
<h3>قياس الأداء <span class="sl">سلايد 13</span></h3>
<table class="stack"><thead><tr><th>المقياس</th><th>معناه</th><th>اسمه الثاني</th></tr></thead><tbody>
<tr><td><b>FAR</b> False Acceptance Rate</td><td>قبلنا شخص كان المفروض نرفضه</td><td>False positive</td></tr>
<tr><td><b>FRR</b> False Rejection Rate</td><td>رفضنا مستخدم شرعي كان المفروض نقبله</td><td>False negative</td></tr>
<tr><td><b>EER</b> Equal Error Rate</td><td>نقطة التوازن بين نوعين الخطأ، وهي الهدف</td><td></td></tr></tbody></table>
<div class="box ex"><b>طريقة حفظ من عندي</b>FAR = "Accept" غلط = دخّل حرامي (أخطر أمنيًا). FRR = "Reject" غلط = طرد صاحب الحق (مزعج). لو شددتوا الجهاز، FAR ينزل و FRR يرتفع، والعكس. EER هي النقطة اللي يتساوون فيها.</div>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الفرق بين الثلاث A's مع سيناريو الصراف، العوامل الأربعة وأمثلتها، تعريف Multifactor و Mutual و MitM، Brute force، خطوات البيومترك الأربع، و FAR / FRR / EER.</div>
`,
defs:[
['Identification','الادعاء بالهوية: "أنا فلان". علني وغير متحقق منه','3، 4'],
['Authentication','مجموعة طرق لإثبات إن ادعاء الهوية صحيح','3، 5'],
['Authorization','التحقق إن الهوية المصادَق عليها عندها إذن لمورد أو فعل معين. يجي دايمًا بعد Authentication','6'],
['Something you know','عامل مصادقة: شي تعرفونه مثل الباسوورد والـ PIN','5'],
['Something you have','عامل مصادقة: شي تملكونه مثل البطاقة الذكية أو security token','5'],
['Something you are','عامل مصادقة: صفة جسدية مثل البصمة والصوت والشبكية والقزحية','5'],
['Where you are','عامل مصادقة: الموقع، مثل داخل أو برا Firewall الشركة أو موقع GPS','5'],
['PIN','رقم التعريف الشخصي، مثال على Something you know','3، 7'],
['Multifactor Authentication','استخدام أكثر من عامل مصادقة، فلو انكشف عامل واحد ما يكفي المهاجم','8'],
['Mutual Authentication','الطرفين (العميل والسيرفر) يصادقون بعض، غالبًا بالشهادات الرقمية','9'],
['Man-in-the-Middle (MitM)','المهاجم يدخل بين العميل والسيرفر وينتحل شخصية كل واحد قدام الثاني','9'],
['Impersonation attack','هجمة انتحال شخصية، تصير لما ما نسوي مصادقة متبادلة','9'],
['Brute force','كسر الباسوورد بتجربة كل التركيبات الممكنة بالترتيب','10'],
['Biometrics','طرق آلية للتعرف على الشخص من خصائص جسدية أو سلوكية','11'],
['Feature extraction','خطوة استخراج الخصائص المميزة من العينة وتحويلها لسجل معرّف','12'],
['Matching','خطوة مقارنة العينة بقاعدة البيانات','12'],
['FAR (False Acceptance Rate)','قبول شخص المفروض ينرفض. اسمه false positive','13'],
['FRR (False Rejection Rate)','رفض مستخدم شرعي المفروض ينقبل. اسمه false negative','13'],
['EER (Equal Error Rate)','نقطة التوازن بين FAR و FRR','13']],
quiz:[
['في الصراف، إدخال البطاقة يمثل:',['Identification','Authentication','Authorization','Accountability'],0,'البطاقة تقول "أنا صاحب الحساب 12345"، هذا ادعاء = Identification (سلايد 7).'],
['الصراف رفض سحب 500 لأن الرصيد 200. هذا:',['Identification','Authentication','Authorization','Biometrics'],2,'النظام يعرف من إنتو، بس ما عندكم صلاحية لهالمبلغ = Authorization (سلايد 7).'],
['أي ترتيب صحيح؟',['Authorization ثم Authentication','Authentication ثم Authorization','Authorization ثم Identification','ما يهم الترتيب'],1,'سلايد 6: Authentication must always happen before Authorization.'],
['Security token من أي عامل؟',['Something you know','Something you have','Something you are','Where you are'],1,'Smart card و security token = شي تملكونه (سلايد 5).'],
['بطاقة + PIN + بصمة. هذا مثال على:',['Mutual authentication','Multifactor authentication','Brute force','Biometric identification فقط'],1,'ثلاث عوامل مختلفة = Multifactor، مثال سارة (سلايد 8).'],
['إيش الخطر لو ما سوينا Mutual Authentication؟',['Brute force','Man-in-the-Middle','FRR','Clickjacking'],1,'سلايد 9: بدونها نصير معرّضين لـ impersonation أو MitM.'],
['تجربة كل التركيبات الممكنة للباسوورد اسمها:',['Phishing','Brute force','Sniffing','Fabrication'],1,'سلايد 10.'],
['جهاز البصمة سمح لشخص غريب يدخل. هذا:',['FRR','FAR','EER','Matching'],1,'قبول شخص المفروض ينرفض = FAR = false positive (سلايد 13).'],
['جهاز البصمة رفض الموظف صاحب الحق. هذا:',['FAR','FRR','EER','Feature extraction'],1,'رفض مستخدم شرعي = FRR = false negative (سلايد 13).'],
['النظام ياخذ بصمتك ويدور في كل قاعدة البيانات عشان يعرف من إنتو بدون ما تدّعون. هذا استخدام البيومترك كـ:',['Verification','Identification','Authorization','Mutual authentication'],1,'سلايد 11: نعكس العملية ونستخدمها كطريقة Identification.'],
['أول خطوة في نظام البيومترك:',['Matching','Decision','Acquire biometric sample','Feature extraction'],2,'الترتيب: Acquire ثم Feature extraction ثم Matching ثم Decision (سلايد 12).']],
sum:`<h3>Lecture 2: Identification and Authentication</h3><ul>
<li><b>Identification</b> = the claim of identity (public, unverified). <b>Authentication</b> = proving the claim is true. <b>Authorization</b> = checking what the authenticated identity is allowed to do. Authentication always comes before authorization.</li>
<li>ATM example: insert card (identification) → enter PIN (authentication) → withdrawal allowed/denied by balance (authorization).</li>
<li><b>Four factors</b>: something you know (password, PIN), something you have (smart card, token), something you are (fingerprint, voice, retina, iris), where you are (location, GPS, inside/outside firewall).</li>
<li><b>Multifactor authentication</b>: more than one factor; one compromised factor is not enough.</li>
<li><b>Mutual authentication</b>: client and server authenticate each other (digital certificates). Without it → impersonation / man-in-the-middle attacks.</li>
<li><b>Passwords</b>: mix upper/lower case, numbers, symbols. Brute force tries every combination.</li>
<li><b>Biometrics</b>: physiological or behavioral traits; used for verification or identification. Steps: acquire sample → feature extraction → matching → decision.</li>
<li><b>FAR</b> (false positive), <b>FRR</b> (false negative), <b>EER</b> = balance point.</li></ul>`});
