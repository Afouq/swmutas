reg('ca',{id:'c3',t:'Chapter 3: Applications of Derivatives',en:'Chapter 3: Applications of Derivatives',
src:'المصدر: سلايدات المادة، Chapter 3. نصوص مسائل related rates و optimization وصلت وحلولها هنا. باقي المعادلات (الأمثلة على max و min والـ MVT و L′Hospital) صور ما وصلت، فأمثلتها مكتوبة على نفس المواضيع.',
body:`
<div class="box key"><b>خريطة الفصل</b>3.1 Related rates ← 3.2 Max و Min (critical points، increasing و decreasing، first derivative test، absolute extrema، concavity، inflection، second derivative test) ← 3.3 Mean Value Theorem ← 3.4 Optimization ← 3.5 L′Hospital.</div>

<h2>3.1 Related rates <span class="sl">3.1</span></h2>
<p>الخطوات: (1) ارسموا وسموا المتغيرات (2) اكتبوا المعطى والمطلوب كمعدلات d/dt (3) اكتبوا معادلة تربطهم (4) اشتقوا الطرفين بالنسبة لـ t (5) <b>بعد</b> الاشتقاق عوضوا القيم.</p>
<div class="box warn"><b>غلطة مشهورة</b>لا تعوضون القيمة اللحظية (مثل s = 4) قبل الاشتقاق، وإلا تصير ثابت ومشتقته صفر.</div>
<div class="box ex"><b>1) المكعب</b>ضلع المكعب يزيد 12 m/s. كم يزيد الحجم لما الضلع 4 m؟<br>V = s³ ← dV/dt = 3s² · ds/dt = 3(16)(12) = <b>576 m³/s</b>.</div>
<div class="box ex"><b>7) بقعة الزيت</b>نصف القطر يزيد 3 m/s. كم تتغير المساحة لما r = 30 m؟<br>A = πr² ← dA/dt = 2πr · dr/dt = 2π(30)(3) = <b>180π ≈ 565.5 m²/s</b>.</div>
<div class="box ex"><b>8) السلم</b>سلم 10 ft، رأسه ينزل 2 ft/s. كم سرعة أسفله لما يكون 5 ft عن الجدار؟<br>x² + y² = 100. لما x = 5: y = √75 = 5√3.<br>2x·dx/dt + 2y·dy/dt = 0، و dy/dt = −2 (ينزل).<br>dx/dt = −(y/x)·dy/dt = −(5√3/5)(−2) = <b>2√3 ≈ 3.46 ft/s</b> (يبتعد عن الجدار).</div>
<div class="box ex"><b>تمارين إضافية</b>
المربع: ضلعه يزيد 5 cm/s، والضلع 5 cm ← dA/dt = 2s·ds/dt = 2(5)(5) = <b>50 cm²/s</b>.<br>
الخزان الأسطواني: r = 3 m، يتعبى بمعدل 5 ← V = πr²h = 9πh ← dV/dt = 9π·dh/dt ← dh/dt = 5/(9π) ≈ <b>0.177</b> متر لكل وحدة زمن.</div>
<div class="box warn"><b>ملاحظة على السلايد</b>(1) في التمارين الإضافية سؤال المكعب يقول المعدل 12 m/s والضلع "4 cm"، وحدات مخلوطة. لو الضلع 4 m فالجواب 576 m³/s مثل المثال الأول. (2) سؤال الأسطوانة يقول "filled at a rate of 5" بدون وحدة، والمفروض مثل 5 m³/min، فيصير الجواب 5/(9π) ≈ 0.177 m/min.</div>

<h2>3.2 Max و Min <span class="sl">3.2</span></h2>
<p><b>Critical point</b> = قيمة c في المجال عندها <b>f′(c) = 0</b> أو <b>f′(c) غير معرفة</b>.</p>
<ul><li>f′ &gt; 0 على فترة ← الدالة <b>increasing</b>. f′ &lt; 0 ← <b>decreasing</b>.</li>
<li><b>First derivative test</b>: إشارة f′ تتغير من + إلى − ← <b>local max</b>. من − إلى + ← <b>local min</b>. ما تتغير ← لا هذا ولا هذا.</li></ul>
<div class="box ex"><b>مثال كامل</b><code>f(x) = x³ − 3x² − 9x + 5</code><br>
f′ = 3x² − 6x − 9 = 3(x − 3)(x + 1) ← critical points: <b>x = −1</b> و <b>x = 3</b>.<br>
<table class="stack"><tr><th>الفترة</th><th>(−∞، −1)</th><th>(−1، 3)</th><th>(3، ∞)</th></tr>
<tr><td>نقطة اختبار</td><td>−2</td><td>0</td><td>4</td></tr>
<tr><td>إشارة f′</td><td>+</td><td>−</td><td>+</td></tr>
<tr><td>الدالة</td><td>increasing</td><td>decreasing</td><td>increasing</td></tr></table>
local max عند x = −1: f(−1) = <b>10</b>. local min عند x = 3: f(3) = <b>−22</b>.</div>
<div class="box warn"><b>ملاحظة على السلايد</b>أول جدول sign test فيه الفترات (−∞، −1) و (1، 5) و (5، ∞) ونقاط الاختبار −2 و 0 و 0. الصفر مب داخل (1، 5)، والفترات ما تتصل ببعض (وين راحت −1 إلى 1؟). لازم الفترات تغطي الخط كامل بين الـ critical points، ونقطة الاختبار تكون داخل فترتها (مثلًا 3 لـ (1، 5) و 6 لـ (5، ∞)).</div>

<h3>Absolute (global) extrema على فترة مغلقة [a، b]</h3>
<ol><li>لقوا الـ critical points داخل الفترة.</li><li>احسبوا f عندها وعند الطرفين a و b.</li><li>أكبر قيمة = absolute max، أصغر قيمة = absolute min.</li></ol>
<div class="box ex"><b>مثال</b>نفس f على [0، 4]: f(0) = 5، f(3) = −22، f(4) = −15. (−1 برا الفترة.)<br>Absolute max = <b>5</b> عند x = 0، absolute min = <b>−22</b> عند x = 3.</div>

<h3>Concavity و Inflection</h3>
<ul><li>f″ &gt; 0 ← <b>concave up</b> (مثل كوب ∪). f″ &lt; 0 ← <b>concave down</b> (∩).</li>
<li><b>Inflection point</b>: نقطة الدالة فيها continuous وتتغير الـ concavity.</li></ul>
<div class="box ex"><b>مثال</b>f″ = 6x − 6 ← صفر عند x = 1 وتتغير الإشارة ← inflection عند <b>(1، −6)</b>. concave down على (−∞، 1) و up على (1، ∞).</div>

<h3>Second derivative test</h3>
<p>لو f′(c) = 0: f″(c) &gt; 0 ← <b>local min</b>. f″(c) &lt; 0 ← <b>local max</b>. f″(c) = 0 ← <b>الاختبار ما يحكم</b> (inconclusive) ارجعوا للـ first derivative test.</p>
<div class="box ex"><b>على نفس المثال</b>f″(−1) = −12 &lt; 0 ← max ✓. f″(3) = 12 &gt; 0 ← min ✓.</div>

<h2>3.3 Mean Value Theorem <span class="sl">3.3</span></h2>
<p>لو f <b>continuous على [a، b]</b> و <b>differentiable على (a، b)</b>، فيه على الأقل c داخل (a، b) بحيث:</p>
<pre><code>f′(c) = [ f(b) − f(a) ] / (b − a)</code></pre>
<p>يعني فيه نقطة ميل الـ tangent عندها = ميل الخط اللي يوصل الطرفين.</p>
<div class="box ex"><b>مثال</b>f(x) = x² على [1، 3]: (9 − 1)/(3 − 1) = 4. و f′(c) = 2c = 4 ← <b>c = 2</b>، وهي داخل (1، 3) ✓.</div>
<div class="box warn"><b>ملاحظة على السلايد</b>أول سلايد شروط للـ MVT يحط شرط ثالث <b>f(a) = f(b)</b>. هذا شرط <b>Rolle′s theorem</b> (حالة خاصة نتيجتها f′(c) = 0)، مب شرط الـ MVT. الـ MVT يحتاج الشرطين الأولين بس، وهذا اللي في السلايد اللي بعده.</div>

<h2>3.4 Optimization <span class="sl">3.4</span></h2>
<p>الخطوات: المتغيرات ← الدالة اللي نبي نكبرها أو نصغرها ← القيد (constraint) نعوضه عشان تصير بمتغير واحد ← نشتق ونساوي صفر ← نتأكد إنها max أو min (f″ أو الأطراف).</p>
<div class="box ex"><b>حلول مسائل السلايد</b>
1) عددين مجموعهم 15 وحاصل ضربهم أكبر شي: P = x(15 − x)، P′ = 15 − 2x = 0 ← <b>7.5 و 7.5</b>، الضرب 56.25.<br>
2) عدد صحيح موجب يصغر x + 1/x: f′ = 1 − 1/x² = 0 ← <b>x = 1</b>، المجموع 2.<br>
3) عددين صحيحين موجبين مجموعهم 10: S = x² + (10 − x)². S′ = 4x − 20 = 0 ← <b>min عند 5 و 5</b> (50). ما فيه max داخلي، فأكبر قيمة عند الأطراف للأعداد الصحيحة الموجبة: <b>1 و 9</b> (82).<br>
4) x² + 2y = 19 ونبي xy أكبر شي: y = (19 − x²)/2، P = (19x − x³)/2، P′ = (19 − 3x²)/2 = 0 ← x = √(19/3) ≈ <b>2.517</b>، y = 19/3 ≈ <b>6.333</b>، الضرب ≈ 15.94.<br>
5) سياج حول 1600 ft² بأقل مادة: P = 2x + 3200/x، P′ = 2 − 3200/x² = 0 ← x = 40 ← <b>40 × 40</b>، المحيط 160 ft.<br>
6) صندوق من لوح 2 m × 4 m نقص مربعات x من الزوايا: V = x(2 − 2x)(4 − 2x)، V′ = 12x² − 24x + 8 = 0 ← 3x² − 6x + 2 = 0 ← x = 1 − 1/√3 ≈ <b>0.423 m</b> (الحل الثاني أكبر من 1 فما ينفع). الأبعاد ≈ 0.423 × 1.155 × 3.155، والحجم ≈ <b>1.54 m³</b>.<br>
7) 400 ft سياج لأكبر مساحة: A = x(200 − x)، A′ = 200 − 2x = 0 ← <b>100 × 100</b>، المساحة 10000 ft².</div>
<div class="box warn"><b>انتبهوا في 3</b>لو السؤال يقول "positive integers" والدالة ما لها max داخلي، الـ max يكون عند الأطراف المسموحة. المشتقة تعطيكم الـ min بس.</div>

<h2>3.5 L′Hospital′s rule <span class="sl">3.5</span></h2>
<p>لو التعويض يعطي <b>0/0</b> أو <b>∞/∞</b> (indeterminate forms):</p>
<pre><code>lim f(x)/g(x) = lim f′(x)/g′(x)     ← نشتق البسط لحاله والمقام لحاله (مب quotient rule)</code></pre>
<div class="box ex"><b>أمثلة</b>
<code>lim<sub>x→0</sub> sin x / x</code> (0/0) ← cos x / 1 ← <b>1</b><br>
<code>lim<sub>x→0</sub> (eˣ − 1)/x</code> (0/0) ← eˣ/1 ← <b>1</b><br>
<code>lim<sub>x→∞</sub> ln x / x</code> (∞/∞) ← (1/x)/1 ← <b>0</b><br>
<code>lim<sub>x→∞</sub> x²/eˣ</code> (∞/∞) ← 2x/eˣ ← (∞/∞ مرة ثانية) ← 2/eˣ ← <b>0</b></div>
<div class="box warn"><b>ملاحظة على السلايد</b>كلمة "indeterminant" الصح <b>indeterminate</b>، و "aninterval" في second derivative test المقصود "an interval".</div>
`,
defs:[
['Related rates','Problems relating rates of change of connected quantities through an equation differentiated w.r.t. t.','3.1'],
['Critical point','c in the domain where f′(c) = 0 or f′(c) is undefined.','3.2'],
['Increasing / decreasing','f′ > 0 → increasing; f′ < 0 → decreasing.','3.2'],
['First derivative test','f′ changes + to − → local max; − to + → local min.','3.2'],
['Absolute extrema','Largest and smallest values on [a, b], found among critical points and endpoints.','3.2'],
['Concave up / down','f″ > 0 → concave up; f″ < 0 → concave down.','3.2'],
['Inflection point','Point where f is continuous and concavity changes.','3.2'],
['Second derivative test','f′(c) = 0 and f″(c) > 0 → min; f″(c) < 0 → max; f″(c) = 0 → inconclusive.','3.2'],
['Mean Value Theorem','If f is continuous on [a,b] and differentiable on (a,b), some c has f′(c) = (f(b) − f(a))/(b − a).','3.3'],
['Rolle′s theorem','MVT special case with f(a) = f(b), giving f′(c) = 0.','3.3'],
['Optimization','Using derivatives to find the maximum or minimum of a quantity under constraints.','3.4'],
['L′Hospital′s rule','For 0/0 or ∞/∞: lim f/g = lim f′/g′.','3.5']],
quiz:[
['Cube side grows 12 m/s. dV/dt when s = 4 m:',['192 m³/s','576 m³/s','48 m³/s','144 m³/s'],1,'3s²·ds/dt.'],
['Oil spill: dr/dt = 3 m/s, r = 30 m. dA/dt =',['90π','180π','900π','60π'],1,'2πr·dr/dt.'],
['10 ft ladder, top slides down 2 ft/s, bottom 5 ft from wall. Bottom speed:',['2 ft/s','2√3 ≈ 3.46 ft/s','√3 ft/s','4 ft/s'],1,'dx/dt = −(y/x)dy/dt.'],
['In related rates, you substitute the instant values:',['Before differentiating','After differentiating','Never','Only for constants'],1,'بعد الاشتقاق.'],
['A critical point is where:',['f(c) = 0','f′(c) = 0 or f′(c) is undefined','f″(c) = 0 only','f is maximum'],1,'تعريف.'],
['f′ changes from + to − at c, so f has:',['Local min','Local max','Inflection','Nothing'],1,'first derivative test.'],
['For f = x³ − 3x² − 9x + 5, the critical points are:',['x = 1, 3','x = −1, 3','x = −3, 1','x = 0, 3'],1,'3(x−3)(x+1).'],
['Absolute extrema on [a,b] are found at:',['Critical points only','Endpoints only','Critical points and endpoints','Inflection points'],2,'قارنوا الكل.'],
['f″ > 0 on an interval means:',['Concave down','Concave up','Decreasing','Increasing'],1,'∪.'],
['f′(c) = 0 and f″(c) < 0 means:',['Local min','Local max','Inconclusive','Inflection'],1,'second derivative test.'],
['If f′(c) = 0 and f″(c) = 0, the second derivative test is:',['Max','Min','Inconclusive','Inflection for sure'],2,'ما يحكم.'],
['Which condition is NOT needed for the Mean Value Theorem?',['Continuous on [a,b]','Differentiable on (a,b)','f(a) = f(b)','a < b'],2,'هذا شرط Rolle.'],
['MVT for f = x² on [1,3] gives c =',['1.5','2','2.5','3'],1,'2c = 4.'],
['Two numbers sum to 15 with maximum product:',['5 and 10','7.5 and 7.5','1 and 14','6 and 9'],1,'P′ = 15 − 2x.'],
['Rectangle of area 1600 ft² with least perimeter:',['20 × 80','40 × 40','16 × 100','32 × 50'],1,'مربع.'],
['400 ft of fencing, maximum area pen:',['100 × 100','50 × 150','80 × 120','200 × 200'],0,'A = x(200 − x).'],
['Box from a 2 m × 4 m sheet: best cut x ≈',['0.25 m','0.423 m','0.5 m','1.577 m'],1,'1 − 1/√3.'],
['L′Hospital applies to:',['Any limit','0/0 or ∞/∞','Only polynomials','5/0'],1,'indeterminate.'],
['lim x→0 sin x / x =',['0','1','∞','DNE'],1,'cos 0 = 1.'],
['lim x→∞ ln x / x =',['1','0','∞','e'],1,'(1/x)/1.'],
['In L′Hospital you differentiate:',['With the quotient rule','Numerator and denominator separately','Only the numerator','Only the denominator'],1,'كل واحد لحاله.']],
recall:[
['خطوات related rates؟','رسم، معطى ومطلوب، معادلة، اشتقاق بالنسبة لـ t، ثم تعويض.'],
['تعريف الـ critical point؟','f′ = 0 أو غير معرفة.'],
['First derivative test؟','+ إلى − max، − إلى + min.'],
['كيف تلقون absolute extrema على [a، b]؟','قيم f عند الـ critical points داخل الفترة والطرفين، وتختارون الأكبر والأصغر.'],
['Second derivative test؟','f″ > 0 min، f″ < 0 max، صفر ما يحكم.'],
['وش هي inflection point؟','نقطة تتغير عندها الـ concavity.'],
['شروط الـ MVT ونتيجته؟','continuous على [a،b]، differentiable على (a،b)، فيه c ميلها = ميل الوتر.'],
['الفرق بين MVT و Rolle؟','Rolle فيه شرط زيادة f(a) = f(b) ونتيجته f′(c) = 0.'],
['خطوات الـ optimization؟','الدالة، القيد، متغير واحد، اشتقاق = 0، تأكد max أو min.'],
['متى نستخدم L′Hospital؟','لما التعويض يعطي 0/0 أو ∞/∞.']],
sum:`<ul>
<li>Related rates: relate quantities with an equation, differentiate w.r.t. t, then substitute instant values (cube 576 m³/s, oil spill 180π m²/s, ladder 2√3 ft/s).</li>
<li>Critical points: f′ = 0 or undefined. f′ > 0 increasing, f′ < 0 decreasing. First derivative test: + to − max, − to + min.</li>
<li>Absolute extrema on [a, b]: compare f at critical points inside and at the endpoints.</li>
<li>f″ > 0 concave up, f″ < 0 concave down; inflection where concavity changes. Second derivative test: f″(c) > 0 min, < 0 max, = 0 inconclusive.</li>
<li>MVT: continuous on [a, b] and differentiable on (a, b) ⇒ f′(c) = (f(b) − f(a))/(b − a). Adding f(a) = f(b) gives Rolle′s theorem.</li>
<li>Optimization: objective + constraint → one variable → derivative = 0 → check (and check endpoints).</li>
<li>L′Hospital: for 0/0 or ∞/∞, differentiate numerator and denominator separately; repeat if needed.</li></ul>`});
