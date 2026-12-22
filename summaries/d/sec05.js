reg('sec',{id:'l05',t:'المحاضرة 5: التشفير',en:'Lecture 5: Cryptography',
src:'المصدر: Lecture 05 - Cryptography (21 سلايد). السلايد 13 رسمة فقط بدون نص (Public Key Cryptography)، وشرحت فكرتها من السلايد 12 و14.',
body:`
<div class="box key"><b>خريطة المحاضرة</b> <span class="sl">سلايد 3</span>
مقدمة، مصطلحات التشفير، التشفير المتماثل ضد غير المتماثل، دوال الهاش، التوقيع الرقمي، والشهادات الرقمية.</div>

<h2>1. ليش التشفير مهم؟ <span class="sl">سلايد 4</span></h2>
<p>التشفير <b>Cryptography</b> هو أهم إجراء أمني يخلينا نستخدم التقنية بأمان. هو جزء أساسي من الحوسبة والشبكات والمعاملات اليومية. نعتمد عليه لما نتكلم بالجوال، نشيك الإيميل، نشتري أونلاين، ندفع الضرائب، وغيرها.</p>

<h2>2. المصطلحات الخمسة مع مثال واتساب <span class="sl">سلايد 5 و6</span></h2>
<table class="stack"><thead><tr><th>المصطلح</th><th>المعنى</th><th>مثال واتساب من السلايد</th></tr></thead><tbody>
<tr><td><b>Message</b> (Plaintext)</td><td>النص الأصلي اللي تبون ترسلونه</td><td>تكتبون "Hey, see you at 5 PM!"</td></tr>
<tr><td><b>Encryption</b></td><td>تحويل النص المقروء لكود سري</td><td>أول ما تضغطون إرسال، واتساب يحوله لخليط مثل x89!pQ#z</td></tr>
<tr><td><b>Decryption</b></td><td>إرجاع الكود السري لنص مقروء</td><td>يوصل لجوال صديقتك والتطبيق يرجعه للرسالة الأصلية</td></tr>
<tr><td><b>Cryptanalysis</b></td><td>علم <b>كسر</b> الأكواد السرية</td><td>هكر يعترض x89!pQ#z ويستخدم كمبيوترات قوية يحاول يكسره بدون مفتاح</td></tr>
<tr><td><b>Cryptology</b></td><td>دراسة <b>صنع وكسر</b> الأكواد مع بعض</td><td>مهندسين أمن واتساب اللي يصممون الحماية ويختبرونها ضد أحدث طرق الاختراق</td></tr></tbody></table>
<p>سلايد 6 رسمة بسيطة: المصدر يشفر <b>Plaintext</b> ← يصير <b>Ciphertext</b> ← الوجهة تفك التشفير ← يرجع <b>Plaintext</b>.</p>
<div class="box key"><b>معادلة الحفظ</b>Cryptology = Cryptography (الصنع) + Cryptanalysis (الكسر). 🔸 Cryptography مذكورة في السلايد كعنوان المحاضرة، والمعادلة ترتيب من عندي.</div>

<h2>3. التشفير يحقق أربع أهداف <span class="sl">سلايد 7</span></h2>
<table class="stack"><thead><tr><th>الهدف</th><th>نحققه بـ</th><th>كيف</th></tr></thead><tbody>
<tr><td>Confidentiality</td><td><b>Encryption</b></td><td>يخلط البيانات عشان تنخفي عن العيون غير المصرّحة</td></tr>
<tr><td>Authenticity (الأصالة)</td><td><b>Digital signatures</b></td><td>تثبت مين بالضبط أرسل الرسالة</td></tr>
<tr><td>Integrity</td><td><b>Hash functions</b></td><td>تعطي بصمة رقمية تتأكد إن البيانات ما تغيرت</td></tr>
<tr><td>Non-Repudiation</td><td><b>Digital signatures</b></td><td>تربط المرسل قانونيًا برسالته فما يقدر ينكر</td></tr></tbody></table>
<div class="box warn"><b>سؤال محتمل جدًا</b>التوقيع الرقمي يحقق هدفين: Authenticity و Non-Repudiation. الهاش يحقق Integrity. التشفير العادي يحقق Confidentiality.</div>

<h2>4. تشفير الملفات الشخصية <span class="sl">سلايد 8</span></h2>
<ul><li>التشفير جزء مهم من استراتيجية حماية الملفات والمعلومات.</li>
<li>يحوّل البيانات (plaintext) إلى ciphertext.</li>
<li>الـ ciphertext ما ينفع لا للناس ولا للأجهزة لين ينفك تشفيره.</li>
<li>فك التشفير يحتاج <b>مفتاح</b> ما يملكه إلا المصرّح لهم.</li>
<li>يضمن إن المستلمين المصرّح لهم بس يقدرون يفكون المحتوى: ملفات، إيميلات، مواعيد التقويم، وغيرها.</li>
<li>ممكن يكون عندكم <b>أكثر من طبقة تشفير</b> بنفس الوقت.</li></ul>
<div class="box ex"><b>ربط من عندي</b>Lab 1 (حماية ملف Word بباسوورد) هو تطبيق لهذا السلايد: Word يشفر الملف بـ AES.</div>

<h2>5. نوعين أساسيين للتشفير <span class="sl">سلايد 9</span></h2>
<table class="stack"><thead><tr><th></th><th>Symmetric (متماثل)</th><th>Asymmetric (غير متماثل)</th></tr></thead><tbody>
<tr><td>اسمه الثاني</td><td>Private key encryption</td><td>Public key encryption</td></tr>
<tr><td>عدد المفاتيح</td><td>مفتاح <b>واحد</b> للتشفير والفك، ولازم يكون سري</td><td>مفتاحين <b>مختلفين</b>: واحد عام public وواحد خاص private</td></tr>
<tr><td>السرعة</td><td>غالبًا <b>أسرع بكثير</b></td><td>أبطأ</td></tr>
<tr><td>المشكلة</td><td><b>تبادل المفتاح key exchange</b>: كيف توصلون المفتاح للطرف الثاني بأمان؟</td><td>🔸 تحل مشكلة تبادل المفتاح لأن المفتاح العام ممكن ينشر للكل</td></tr></tbody></table>

<h2>6. التشفير المتماثل Symmetric <span class="sl">سلايد 10 و11</span></h2>
<p>اسمه الثاني private key cryptography. يستخدم <b>مفتاح واحد</b> لتشفير الـ plaintext وفك الـ ciphertext. المفتاح لازم ينتقل بين المرسل والمستقبل، وهالعملية اسمها <b>key exchange</b>.</p>
<h3>خوارزميات المتماثل <span class="sl">سلايد 11</span></h3>
<table class="stack"><thead><tr><th>الخوارزمية</th><th>التفاصيل</th></tr></thead><tbody>
<tr><td><b>DES</b></td><td>block cipher (يشفر البيانات على شكل كتل) متماثل، مفتاحه <b>56-bit</b></td></tr>
<tr><td><b>3DES</b> (Triple DES)</td><td>DES نفسه بس يشفر كل كتلة <b>3 مرات</b>، كل مرة بمفتاح مختلف</td></tr>
<tr><td><b>AES</b></td><td>البديل لـ DES. ثلاث أنواع: مفتاح <b>128</b> أو <b>192</b> أو <b>256</b> بت، وكلهم طول الكتلة <b>128 بت</b></td></tr></tbody></table>
<div class="box ex"><b>تشبيه من عندي</b>المتماثل مثل خزنة لها مفتاح واحد ونسختين: وحدة معك ووحدة مع صديقتك. المشكلة: كيف توصلون لها النسخة بدون ما أحد يصورها بالطريق؟</div>
<div class="box ex"><b>ربط من عندي</b>Lab 6 (Caesar و Vigenère و Rail Fence و Route) كلها تشفير متماثل قديم: نفس المفتاح يشفر ويفك. مشروحة بالتفصيل في صفحة اللابات.</div>

<h2>7. التشفير غير المتماثل Asymmetric <span class="sl">سلايد 12 إلى 16</span></h2>
<p>يستخدم مفتاحين:</p>
<table class="stack"><thead><tr><th>المفتاح</th><th>مين يعرفه</th><th>يستخدم لـ</th></tr></thead><tbody>
<tr><td><b>Public key</b></td><td>أي أحد</td><td><b>تشفير</b> الرسائل، و<b>التحقق</b> من التوقيعات</td></tr>
<tr><td><b>Private key</b></td><td>المستقبل (صاحبه) بس</td><td><b>فك</b> الرسائل، و<b>إنشاء</b> التوقيعات</td></tr></tbody></table>
<div class="box sx"><b>مثال السلايد 14: صندوق بريد بوب</b>
<br><b>1. إرسال رسالة سرية:</b> المفتاح العام = فتحة صندوق البريد: أي أحد يقدر يرمي رسالة فيها، بس ما أحد يقدر يطلعها. المفتاح الخاص = مفتاح الصندوق: بوب بس يقدر يفتحه ويقرا.
<br><b>2. توقيع رسالة:</b> المفتاح الخاص = توقيع بوب على الشيك اللي محد يقدر يقلده. المفتاح العام = بطاقة هوية بوب اللي الموظف في البنك يقارن فيها التوقيع.</div>
<div class="box sx"><b>سيناريو السلايد 15: خالد وفاطمة (مهم جدًا)</b>
كل واحد عنده مفتاح عام وخاص.
<br><b>س1:</b> خالد يبي يرسل رسالة سرية لفاطمة بحيث فاطمة بس تقراها. بأي مفتاح يشفر؟ <b>المفتاح العام لفاطمة</b>. أي أحد يقدر يشفر بالمفتاح العام للمستلم، وبس صاحب المفتاح الخاص المطابق يقدر يفك.
<br><b>س2:</b> فاطمة استلمت الرسالة. بأي مفتاح تفك؟ <b>المفتاح الخاص لفاطمة</b>. لأنه مرتبط رياضيًا بالعام، وبس هو يعكس التشفير.
<br><b>س3:</b> خالد يبي يوقّع الرسالة عشان فاطمة تتأكد إنها منه وما تغيرت. بأي مفتاح يوقع؟ <b>المفتاح الخاص لخالد</b>. التوقيع ينعمل بتشفير هاش الرسالة بمفتاح المرسل الخاص، ولأن خالد بس يملكه، يثبت الأصالة.</div>
<table><thead><tr><th>الهدف</th><th>المفتاح المستخدم</th></tr></thead><tbody>
<tr><td>تشفير رسالة سرية</td><td>عام المستلم</td></tr><tr><td>فك الرسالة</td><td>خاص المستلم</td></tr><tr><td>إنشاء توقيع</td><td>خاص المرسل</td></tr><tr><td>التحقق من التوقيع</td><td>عام المرسل</td></tr></tbody></table>
<div class="box ex"><b>قاعدة حفظ من عندي</b>سرية؟ استخدموا مفاتيح <b>المستلم</b>. توقيع؟ استخدموا مفاتيح <b>المرسل</b>. والخاص دايمًا عند صاحبه ما يطلع.</div>
<h3>خوارزمية RSA <span class="sl">سلايد 16</span></h3>
<p>RSA اسمها من مخترعيها Ron <b>R</b>ivest و Adi <b>S</b>hamir و Leonard <b>A</b>dleman. خوارزمية غير متماثلة مستخدمة في كل العالم، ومستخدمة في بروتوكول <b>SSL</b> (Secure Sockets Layer) اللي يحمي معاملات مثل ترافيك الويب والإيميل.</p>

<h2>8. دوال الهاش Hash functions <span class="sl">سلايد 17 و18</span></h2>
<ul><li>نوع ثالث من التشفير بجانب المتماثل وغير المتماثل، نسميه <b>keyless cryptography</b> (تشفير بدون مفتاح).</li>
<li>اسمها الثاني <b>message digests</b>.</li>
<li>تنتج قيمة هاش <b>شبه فريدة</b> و<b>بطول ثابت</b>.</li>
<li>أي تغيير بسيط في الرسالة يغير الهاش.</li></ul>
<h3>كيف نتحقق من السلامة؟</h3>
<ol><li>المرسل يرسل الهاش مع الرسالة.</li><li>المستقبل يسوي هاش للرسالة من جديد بنفس الخوارزمية.</li><li>يقارن الهاشين.</li><li>لو تطابقوا: الرسالة ما تغيرت. لو اختلفوا: الرسالة تعدلت.</li></ol>
<p>أمثلة السلايد: <b>MD5</b>، <b>SHA-3</b>، <b>RACE</b>. وسلايد 18 يعطي موقع حاسبة هاش أونلاين تجربون فيه.</p>
<div class="box ex"><b>جربوا بنفسك (من عندي)</b>لو سويتوا هاش لكلمة "hello" وبعدين لـ "Hello"، بتطلع لك نتيجتين مختلفتين تمامًا مع إن الفرق حرف واحد. وطول الناتج نفسه للكلمة ولكتاب كامل.</div>
<div class="box key"><b>الفرق بين الهاش والتشفير</b>🔸 التشفير يرجع (تقدرون تفكونه بالمفتاح). الهاش اتجاه واحد وما فيه مفتاح، الهدف منه ليس إخفاء المعلومة بل التأكد إنها ما تغيرت.</div>

<h2>9. التوقيع الرقمي Digital signatures <span class="sl">سلايد 19</span></h2>
<p>أحلى مثال على استخدام الهاش. التوقيع الرقمي يخلينا:</p>
<ul><li>نكتشف أي تغيير في محتوى الرسالة (Integrity).</li><li>نتأكد إن الرسالة جات فعلًا من المرسل المتوقع (Authenticity).</li><li>نمنع المرسل من إنكار إنه أرسلها: <b>nonrepudiation</b>.</li></ul>
<h3>خطوات إنشاء التوقيع (احفظوها بالترتيب)</h3>
<ol><li>المرسل يسوي <b>هاش</b> للرسالة.</li><li>يشفر الهاش بـ <b>مفتاحه الخاص</b>.</li><li>يرسل التوقيع مع الرسالة، غالبًا ملزوق في آخرها.</li></ol>
<div class="box ex"><b>من الطرف الثاني (توضيح من عندي)</b>المستقبل يفك التوقيع بالمفتاح العام للمرسل فيطلع الهاش الأصلي، ويسوي هاش جديد للرسالة، ويقارن. لو تطابقوا: الرسالة سليمة ومن المرسل فعلًا.</div>

<h2>10. الشهادات الرقمية Certificates <span class="sl">سلايد 20</span></h2>
<ul><li>طريقة نكبّر فيها استخدام التوقيع على نطاق واسع.</li>
<li>تربط <b>المفتاح العام</b> بشخص معين، وتستخدم كهوية إلكترونية له.</li>
<li>تتكون من: المفتاح العام + معلومات تعريفية (اسم، عنوان)، وكلها <b>موقعة من جهة إصدار الشهادات CA</b> (Certificate Authority).</li></ul>
<div class="box ex"><b>ربط من عندي</b>القفل اللي تشوفونه جنب رابط أي موقع https هو شهادة رقمية. Lab 7 (SSL/TLS) يعلمك تفتحونها وتقرون معلوماتها. والشهادات هي اللي نستخدمها في Mutual Authentication (المحاضرة 2).</div>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: المصطلحات الخمسة، جدول الأهداف الأربعة وإيش يحققها، الفرق بين symmetric و asymmetric، DES و 3DES و AES بأرقامها، سيناريو خالد وفاطمة، RSA، خصائص الهاش وكيف نتحقق، خطوات التوقيع الرقمي، تعريف الشهادة و CA.</div>
`,
defs:[
['Cryptography','علم التشفير، أهم إجراء أمني لاستخدام التقنية بأمان','4'],
['Plaintext','النص الأصلي المقروء','6، 8'],
['Ciphertext','النص المشفر اللي ما ينقرا بدون فك','6، 8'],
['Encryption','تحويل النص المقروء لكود سري. يحقق Confidentiality','5، 7'],
['Decryption','إرجاع الكود السري لنص مقروء، يحتاج مفتاح','5، 8'],
['Cryptanalysis','علم كسر الأكواد السرية بدون المفتاح','5'],
['Cryptology','دراسة صنع وكسر الأكواد مع بعض','5'],
['Authenticity','إثبات مين أرسل الرسالة، تتحقق بالتوقيع الرقمي','7'],
['Non-Repudiation','المرسل ما يقدر ينكر رسالته، يتحقق بالتوقيع الرقمي','7، 19'],
['Symmetric cryptography','مفتاح واحد للتشفير والفك. اسمها private key. أسرع، ومشكلتها key exchange','9، 10'],
['Asymmetric cryptography','مفتاحين: عام وخاص. اسمها public key','9، 12'],
['Key exchange','نقل المفتاح بين المرسل والمستقبل، مشكلة التشفير المتماثل','9، 10'],
['DES','خوارزمية متماثلة block cipher بمفتاح 56 بت','11'],
['3DES','DES يشفر كل كتلة 3 مرات بثلاث مفاتيح مختلفة','11'],
['AES','بديل DES، مفاتيح 128 أو 192 أو 256 بت، والكتلة 128 بت','11'],
['Block cipher','خوارزمية تشفر البيانات على شكل كتل','11'],
['Public key','مفتاح عام يعرفه الكل: يشفر الرسائل ويتحقق من التوقيعات','12'],
['Private key','مفتاح خاص عند صاحبه بس: يفك الرسائل وينشئ التوقيعات','12'],
['RSA','خوارزمية غير متماثلة من Rivest و Shamir و Adleman، مستخدمة في SSL','16'],
['SSL','بروتوكول Secure Sockets Layer يحمي ترافيك الويب والإيميل','16'],
['Hash function','تشفير بدون مفتاح، ينتج قيمة بطول ثابت شبه فريدة، أي تغيير يغيرها. يحقق Integrity','17'],
['Message digest','اسم ثاني لدالة الهاش','17'],
['Keyless cryptography','وصف للهاش: نوع ثالث من التشفير بدون مفتاح','17'],
['MD5 / SHA-3 / RACE','أمثلة دوال هاش من السلايد','17'],
['Digital signature','هاش للرسالة مشفر بالمفتاح الخاص للمرسل. يحقق Integrity و Authenticity و Nonrepudiation','19'],
['Certificate','تربط المفتاح العام بشخص، وتحتوي معلومات تعريفية وموقعة من CA','20'],
['CA (Certificate Authority)','الجهة اللي توقع وتصدر الشهادات الرقمية','20']],
quiz:[
['هكر يحاول يكسر رسالة مشفرة بدون المفتاح. هذا:',['Cryptology','Cryptanalysis','Decryption','Encryption'],1,'علم كسر الأكواد = Cryptanalysis (سلايد 5).'],
['أي أداة تحقق Integrity؟',['Encryption','Hash functions','Public key','CA'],1,'سلايد 7.'],
['التوقيع الرقمي يحقق:',['Confidentiality فقط','Authenticity و Non-Repudiation','Availability','Key exchange'],1,'سلايد 7 و19.'],
['المشكلة الأساسية في التشفير المتماثل:',['بطيء','Key exchange','ما فيه مفتاح','يحتاج CA'],1,'سلايد 9 و10.'],
['طول مفتاح DES:',['56 بت','128 بت','256 بت','192 بت'],0,'سلايد 11.'],
['خالد يبي يرسل رسالة سرية لفاطمة. يشفر بـ:',['عام خالد','خاص خالد','عام فاطمة','خاص فاطمة'],2,'سلايد 15: مفتاح المستلم العام.'],
['خالد يبي يوقّع رسالته. يستخدم:',['عام خالد','خاص خالد','عام فاطمة','خاص فاطمة'],1,'سلايد 15: التوقيع بمفتاح المرسل الخاص.'],
['RSA نوعها:',['Symmetric','Asymmetric','Hash','Block cipher متماثل'],1,'سلايد 16.'],
['أي وصف للهاش خطأ؟',['طول ثابت','أي تغيير يغيره','يحتاج مفتاح خاص عشان ينعمل','اسمه message digest'],2,'الهاش keyless (سلايد 17).'],
['أول خطوة في إنشاء التوقيع الرقمي:',['تشفير الرسالة بالمفتاح العام','عمل هاش للرسالة','إرسال الشهادة','طلب CA'],1,'سلايد 19: hash ثم تشفير الهاش بالخاص ثم الإرسال.'],
['الشهادة الرقمية تربط:',['الباسوورد بالمستخدم','المفتاح العام بشخص معين','الهاش بالرسالة','الـ IP بالـ MAC'],1,'سلايد 20.'],
['AES طول الكتلة فيه:',['56','64','128','256'],2,'سلايد 11: كل الأنواع block length 128 بت.']],
sum:`<h3>Lecture 5: Cryptography</h3><ul>
<li>Cryptography is the chief security measure behind phones, email, online shopping, etc.</li>
<li>Terms: plaintext, encryption, ciphertext, decryption, cryptanalysis (breaking codes), cryptology (making and breaking).</li>
<li>Goals: Confidentiality → encryption; Authenticity → digital signatures; Integrity → hash functions; Non-repudiation → digital signatures.</li>
<li><b>Symmetric</b> (private key): one shared key; faster; key exchange problem. Algorithms: DES (56-bit), 3DES (DES three times, different keys), AES (128/192/256-bit keys, 128-bit block).</li>
<li><b>Asymmetric</b> (public key): public key encrypts and verifies; private key decrypts and signs. Send secret → recipient's public key; read → recipient's private key; sign → sender's private key. RSA is used in SSL.</li>
<li><b>Hash functions</b>: keyless, fixed-length, any change alters the hash; receiver re-hashes and compares. Examples: MD5, SHA-3, RACE.</li>
<li><b>Digital signature</b>: hash the message → encrypt hash with sender's private key → append to message. Gives integrity, authenticity, nonrepudiation.</li>
<li><b>Certificates</b>: link a public key to an identity; signed by a Certificate Authority (CA).</li></ul>`});
