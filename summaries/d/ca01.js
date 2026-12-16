reg('ca',{id:'c1',t:'Chapter 1: Limits and Continuity',en:'Chapter 1: Limits and Continuity',
src:'المصدر: سلايدات المادة، Chapter 1. أغلب المعادلات في السلايدات صور وما وصلت كنص، فالأمثلة هنا مكتوبة على نفس المواضيع ومحلولة خطوة خطوة، مب منقولة من السلايدات.',
body:`
<div class="box key"><b>خريطة الفصل</b>1.1 معنى الـ limit و one-sided و قراءة الـ limit من الرسم أو الجدول ← 1.2 قوانين الـ limits و direct substitution والحالات 0/0 ← 1.3 الاستمرارية (continuity) وإيجاد k أو a و b ← limits at infinity ← الـ asymptotes الأفقية والعمودية.<br>توزيع الدرجات حسب السلايد: Quizzes 15، Midterm 20، Worksheet و SCL 10، Self study 5، <b>Final 50</b>.</div>

<h2>1.1 الـ Limit <span class="sl">1.1</span></h2>
<p><code>lim<sub>x→a</sub> f(x) = L</code> يعني: لما x تقرب من a (من غير ما تساويها)، قيمة f(x) تقرب من L. يهمنا <b>اللي يصير قريب من a</b>، مب قيمة f(a) نفسها.</p>
<ul><li><b>Right-hand limit</b> <code>x→a<sup>+</sup></code>: نقرب من اليمين (أرقام أكبر من a).</li>
<li><b>Left-hand limit</b> <code>x→a<sup>−</sup></code>: نقرب من اليسار (أرقام أصغر).</li>
<li>الـ limit موجود <b>بس إذا</b> اليمين = اليسار. لو اختلفوا نقول <b>DNE</b> (does not exist).</li></ul>
<div class="box ex"><b>مثال (دالة مقسومة)</b><code>f(x) = x + 1</code> لما x &lt; 1، و <code>f(x) = 3x</code> لما x ≥ 1.<br>من اليسار: 1 + 1 = 2. من اليمين: 3(1) = 3.<br>2 ≠ 3، إذن <code>lim<sub>x→1</sub> f(x)</code> = <b>DNE</b>، مع إن f(1) = 3 موجودة.</div>
<p><b>من الرسم</b>: تتبعون المنحنى من اليمين ومن اليسار لين نقطة x = a وتشوفون وين توصل الـ y. النقطة المعبأة هي قيمة f(a)، والدائرة الفاضية ما تحسب كقيمة بس الـ limit ممكن يكون عندها.</p>
<p><b>من الجدول (numerical)</b>: تعوضون أرقام قريبة جدًا من a من الجهتين (مثل 1.9، 1.99، 1.999 و 2.1، 2.01، 2.001) وتشوفون القيم وين رايحة.</p>

<h2>1.2 قوانين الـ Limits <span class="sl">1.2</span></h2>
<p>لو <code>lim f = L</code> و <code>lim g = M</code>:</p>
<table class="stack"><tr><th>القانون</th><th>النتيجة</th></tr>
<tr><td>Sum و Difference</td><td>lim (f ± g) = L ± M</td></tr>
<tr><td>Constant multiple</td><td>lim (c·f) = c·L</td></tr>
<tr><td>Product</td><td>lim (f·g) = L·M</td></tr>
<tr><td>Quotient</td><td>lim (f/g) = L/M بشرط M ≠ 0</td></tr>
<tr><td>Power</td><td>lim f<sup>n</sup> = L<sup>n</sup></td></tr>
<tr><td>Root</td><td>lim <sup>n</sup>√f = <sup>n</sup>√L</td></tr></table>
<p><b>Direct substitution</b>: الـ polynomials والـ rational functions (لو المقام مب صفر) نعوض فيها مباشرة.</p>
<div class="box ex"><b>أمثلة محلولة</b>
1) <code>lim<sub>x→3</sub> (2x² − x + 1)</code> = 2(9) − 3 + 1 = <b>16</b>.<br>
2) <code>lim<sub>x→2</sub> (x² − 4)/(x − 2)</code>: التعويض يعطي 0/0، فنحلل: (x−2)(x+2)/(x−2) = x + 2 ← نعوض: <b>4</b>.<br>
3) <code>lim<sub>x→0</sub> (√(x+4) − 2)/x</code>: 0/0، نضرب في المرافق (√(x+4) + 2):<br>= x / (x(√(x+4) + 2)) = 1/(√(x+4) + 2) ← نعوض 0: 1/(2+2) = <b>1/4</b>.</div>
<div class="box warn"><b>انتبهوا</b>0/0 مب جواب. يعني لازم تبسطون: تحليل (factor)، أو مرافق (conjugate)، أو توحيد مقامات. أما رقم/0 (مثل 5/0) فالجواب ∞ أو −∞ أو DNE حسب الإشارة من الجهتين.</div>

<h2>1.3 الاستمرارية (Continuity) <span class="sl">1.3</span></h2>
<p>الدالة <b>continuous عند x = a</b> إذا تحققت الثلاث شروط:</p>
<ol><li>f(a) موجودة (معرفة).</li><li><code>lim<sub>x→a</sub> f(x)</code> موجود (اليمين = اليسار).</li><li>الـ limit = f(a).</li></ol>
<p>أي شرط ما تحقق ← الدالة <b>discontinuous</b> عند a. الـ polynomials و rational functions (داخل مجالها) و trig functions كلها continuous في مجالها.</p>
<div class="box ex"><b>إيجاد k</b><code>f(x) = kx + 1</code> لما x &lt; 2، و <code>f(x) = x² − k</code> لما x ≥ 2. نبيها continuous عند 2.<br>اليسار: 2k + 1. اليمين و f(2): 4 − k.<br>نساويهم: 2k + 1 = 4 − k ← 3k = 3 ← <b>k = 1</b>.<br>تحقق: اليسار 3، اليمين 3. ✓</div>
<div class="box ex"><b>إيجاد a و b</b>(نقطتين = معادلتين)<br><code>f(x) = x²</code> لما x &lt; 1، و <code>ax + b</code> لما 1 ≤ x ≤ 3، و <code>x + 5</code> لما x &gt; 3.<br>عند 1: 1 = a + b.<br>عند 3: 3a + b = 8.<br>نطرح: 2a = 7 ← <b>a = 3.5</b>، و <b>b = −2.5</b>.</div>

<h2>1.4 Limits at infinity <span class="sl">1.4</span></h2>
<p>لما x→∞ في كسر polynomials، اقسموا على أعلى أس في <b>المقام</b>، أو قارنوا الدرجات مباشرة:</p>
<table class="stack"><tr><th>الحالة</th><th>درجة البسط n ودرجة المقام m</th><th>النتيجة (والـ horizontal asymptote)</th></tr>
<tr><td>1</td><td>n &lt; m</td><td>الـ limit = 0، HA: y = 0</td></tr>
<tr><td>2</td><td>n = m</td><td>نسبة المعاملات الأولى (leading coefficients)، HA: y = a/b</td></tr>
<tr><td>3</td><td>n &gt; m</td><td>∞ أو −∞، <b>ما فيه HA</b></td></tr></table>
<div class="box ex"><b>أمثلة</b>
<code>lim<sub>x→∞</sub> (3x² + 2)/(5x² − x)</code> = <b>3/5</b> (نفس الدرجة).<br>
<code>lim<sub>x→∞</sub> (2x + 1)/(x² + 3)</code> = <b>0</b> (المقام أعلى).<br>
<code>lim<sub>x→∞</sub> x³/(x + 1)</code> = <b>∞</b> (البسط أعلى).</div>

<h2>1.5 Asymptotes <span class="sl">1.5</span></h2>
<ul><li><b>Vertical asymptote (VA)</b>: عند قيمة x تخلي <b>المقام بس</b> = 0 (والبسط مب صفر). لو البسط والمقام صفر مع بعض، غالبًا تكون فتحة (hole) مب asymptote.</li>
<li><b>Horizontal asymptote (HA)</b>: من الجدول فوق.</li></ul>
<div class="box ex"><b>مثال</b><code>f(x) = (2x + 1)/(x − 3)</code><br>VA: x − 3 = 0 ← <b>x = 3</b>.<br>HA: نفس الدرجة ← 2/1 ← <b>y = 2</b>.</div>
<div class="box ex"><b>مثال فيه hole</b><code>f(x) = (x² − 1)/(x − 1)</code> = x + 1 لما x ≠ 1. عند x = 1 البسط والمقام صفر، فهذي hole عند (1، 2) مب VA.</div>
<div class="box warn"><b>ملاحظة على السلايد</b>السلايد يعرف الـ asymptote إنه خط الدالة "ما تلمسه أبدًا". هذا صحيح للعمودي، بس الـ <b>horizontal asymptote ممكن الدالة تقطعه</b>. مثال: <code>x/(x² + 1)</code> عندها HA y = 0 وتمر بالصفر عند x = 0.</div>
`,
defs:[
['Limit','The value f(x) approaches as x approaches a, not necessarily f(a).','1.1'],
['One-sided limit','Limit from the right (x→a⁺) or from the left (x→a⁻).','1.1'],
['DNE','Does not exist: the left and right limits differ (or the function grows without bound).','1.1'],
['Limit laws','Sum, difference, constant multiple, product, quotient (M ≠ 0), power and root laws.','1.2'],
['Direct substitution','Plugging a into polynomials and rational functions (nonzero denominator) to get the limit.','1.2'],
['Indeterminate form 0/0','Means simplify first: factor, use the conjugate or combine fractions.','1.2'],
['Continuity at a','f(a) defined, lim f(x) exists, and lim f(x) = f(a).','1.3'],
['Limit at infinity','Behaviour of f(x) as x → ∞ or x → −∞.','1.4'],
['Vertical asymptote','x = a where only the denominator is zero; f(x) → ±∞.','1.5'],
['Horizontal asymptote','y = L where L = lim f(x) as x → ±∞.','1.5'],
['Hole','A removable discontinuity where numerator and denominator are both zero.','1.5']],
quiz:[
['lim x→3 (2x² − x + 1) =',['14','16','18','10'],1,'18 − 3 + 1 = 16.'],
['lim x→2 (x² − 4)/(x − 2) =',['0','2','4','DNE'],2,'تحليل ثم x + 2.'],
['lim x→0 (√(x+4) − 2)/x =',['1/2','1/4','0','2'],1,'المرافق ثم 1/(2+2).'],
['If the left limit is 2 and the right limit is 3 at x = 1, then the limit is:',['2','3','2.5','DNE'],3,'لازم يتساوون.'],
['Substitution gives 0/0. This means:',['The limit is 0','The limit does not exist','Simplify first','The limit is 1'],2,'صيغة غير محددة.'],
['Which is NOT a condition for continuity at a?',['f(a) is defined','lim f(x) exists','lim f(x) = f(a)','f′(a) = 0'],3,'المشتقة مب شرط.'],
['f(x)=kx+1 (x<2), x²−k (x≥2) is continuous at 2 when k =',['0','1','2','3'],1,'2k + 1 = 4 − k.'],
['lim x→∞ (3x² + 2)/(5x² − x) =',['0','3/5','∞','5/3'],1,'نفس الدرجة.'],
['lim x→∞ (2x + 1)/(x² + 3) =',['2','0','∞','1/3'],1,'المقام أعلى.'],
['If the numerator degree is greater than the denominator degree, the HA is:',['y = 0','ratio of leading coefficients','no horizontal asymptote','y = 1'],2,'ما فيه HA.'],
['Vertical asymptote of (2x + 1)/(x − 3):',['x = −1/2','x = 3','y = 2','x = 2'],1,'المقام صفر.'],
['Horizontal asymptote of (2x + 1)/(x − 3):',['y = 0','y = 2','y = 3','none'],1,'2/1.'],
['(x² − 1)/(x − 1) at x = 1 has:',['A vertical asymptote','A hole','A horizontal asymptote','No problem'],1,'البسط والمقام صفر.'],
['Can a function cross its horizontal asymptote?',['Never','Yes, e.g. x/(x²+1) crosses y = 0','Only at infinity','Only polynomials'],1,'ممكن تقطعه.'],
['x → a⁻ means approaching a from:',['The right','The left','Above','Infinity'],1,'اليسار.'],
['f(x)=x² (x<1), ax+b (1≤x≤3), x+5 (x>3) is continuous everywhere when a =',['2.5','3.5','−2.5','1'],1,'a + b = 1 و 3a + b = 8.']],
recall:[
['وش معنى lim x→a f(x) = L؟','لما x تقرب من a، f(x) تقرب من L.'],
['متى الـ limit يكون DNE؟','لما اليمين واليسار مختلفين.'],
['وش تسوون لما التعويض يعطي 0/0؟','تبسطون: تحليل أو مرافق أو توحيد مقامات.'],
['شروط الاستمرارية الثلاثة؟','f(a) معرفة، الـ limit موجود، والـ limit = f(a).'],
['كيف تلقون k اللي تخلي الدالة continuous؟','تساوون قيمة اليسار باليمين عند النقطة وتحلون.'],
['حالات الـ HA الثلاث؟','البسط أقل: y = 0. متساوية: نسبة المعاملات. البسط أعلى: ما فيه.'],
['وين يكون الـ VA؟','عند صفر المقام بس، والبسط مب صفر.'],
['الفرق بين hole و VA؟','Hole لما البسط والمقام صفر مع بعض، VA لما المقام بس صفر.']],
sum:`<ul>
<li>A limit describes what f(x) approaches as x → a. One-sided limits must agree for the limit to exist; otherwise DNE. Read limits from graphs and tables from both sides.</li>
<li>Limit laws: sum, difference, constant multiple, product, quotient (denominator limit ≠ 0), power, root. Use direct substitution for polynomials and rational functions.</li>
<li>0/0 is indeterminate: factor, use the conjugate or simplify.</li>
<li>Continuity at a: f(a) defined, limit exists, limit equals f(a). To find k (or a and b), set left and right values equal at each joining point.</li>
<li>Limits at infinity of rational functions: lower degree on top → 0; equal degrees → ratio of leading coefficients; higher on top → ±∞ (no HA).</li>
<li>Vertical asymptotes come from zeros of the denominator only; common zeros give holes. A function may cross a horizontal asymptote.</li></ul>`});
