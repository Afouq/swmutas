reg('ca',{id:'c4',t:'Chapter 4: Antiderivatives and Integration',en:'Chapter 4: Antiderivatives and Integration',
src:'المصدر: سلايدات المادة، Chapter 4. كل التكاملات في السلايدات صور وما وصلت كنص، فالأمثلة هنا مكتوبة على نفس المواضيع ومحلولة.',
body:`
<div class="box key"><b>خريطة الفصل</b>4.1 Antiderivatives وقواعدها و Initial Value Problems ← 4.2 Definite integral وخصائصه و Fundamental Theorem ← 4.3 Substitution ← 4.4 By parts.<br>التكامل = عكس الاشتقاق. تأكدوا من أي جواب بإنكم تشتقونه وترجعون للسؤال.</div>

<h2>4.1 Antiderivatives <span class="sl">4.1</span></h2>
<p>F هي antiderivative لـ f إذا <b>F′(x) = f(x)</b>. والـ indefinite integral هو كل العائلة: <code>∫ f(x) dx = F(x) + C</code>. لا تنسون <b>+ C</b>.</p>
<table class="stack"><tr><th>الدالة</th><th>التكامل</th></tr>
<tr><td>k (ثابت)</td><td>kx + C</td></tr>
<tr><td>x<sup>n</sup> (n ≠ −1)</td><td>x<sup>n+1</sup>/(n + 1) + C</td></tr>
<tr><td>1/x</td><td>ln|x| + C</td></tr>
<tr><td>eˣ / aˣ</td><td>eˣ + C / aˣ/ln a + C</td></tr>
<tr><td>cos x / sin x</td><td>sin x + C / −cos x + C</td></tr>
<tr><td>sec² x / csc² x</td><td>tan x + C / −cot x + C</td></tr>
<tr><td>sec x tan x / csc x cot x</td><td>sec x + C / −csc x + C</td></tr>
<tr><td>1/(1 + x²)</td><td>tan<sup>−1</sup> x + C</td></tr>
<tr><td>1/√(1 − x²)</td><td>sin<sup>−1</sup> x + C</td></tr></table>
<p><b>الخصائص</b>: <code>∫ k·f = k ∫ f</code> و <code>∫ (f ± g) = ∫ f ± ∫ g</code>. ما فيه قاعدة ضرب أو قسمة مباشرة.</p>
<div class="box ex"><b>أمثلة</b>
1) <code>∫ (3x² + 4x − 5) dx</code> = <b>x³ + 2x² − 5x + C</b><br>
2) <code>∫ (√x + 2/x) dx</code> = ∫ x<sup>1/2</sup> + 2·(1/x) = <b>(2/3)x<sup>3/2</sup> + 2 ln|x| + C</b><br>
3) <code>∫ (eˣ − 3 sin x) dx</code> = <b>eˣ + 3 cos x + C</b><br>
4) <code>∫ (x³ + 1)/x² dx</code> = ∫ (x + x<sup>−2</sup>) dx = <b>x²/2 − 1/x + C</b> (قسمنا قبل التكامل)</div>

<h3>Initial Value Problems (IVP)</h3>
<p>تكاملون، بعدين تعوضون الشرط المعطى عشان تلقون C.</p>
<div class="box ex"><b>مثال 1</b>f′(x) = 6x² − 2، و f(1) = 5.<br>f(x) = 2x³ − 2x + C ← 2 − 2 + C = 5 ← C = 5 ← <b>f(x) = 2x³ − 2x + 5</b>.</div>
<div class="box ex"><b>مثال 2</b>dy/dx = cos x، و y(0) = 3 ← y = sin x + C ← 0 + C = 3 ← <b>y = sin x + 3</b>.</div>

<h2>4.2 Definite integral <span class="sl">4.2</span></h2>
<p><code>∫<sub>a</sub><sup>b</sup> f(x) dx</code> = رقم (مساحة بإشارة تحت المنحنى بين a و b)، ما فيه + C.</p>
<table class="stack"><tr><th>الخاصية</th><th>النص</th></tr>
<tr><td>نفس الحدين</td><td>∫<sub>a</sub><sup>a</sup> f = 0</td></tr>
<tr><td>عكس الحدود</td><td>∫<sub>a</sub><sup>b</sup> f = −∫<sub>b</sub><sup>a</sup> f</td></tr>
<tr><td>ثابت</td><td>∫ k·f = k ∫ f</td></tr>
<tr><td>جمع وطرح</td><td>∫ (f ± g) = ∫ f ± ∫ g</td></tr>
<tr><td>تقسيم الفترة</td><td>∫<sub>a</sub><sup>b</sup> f + ∫<sub>b</sub><sup>c</sup> f = ∫<sub>a</sub><sup>c</sup> f</td></tr></table>
<h3>Fundamental Theorem of Calculus</h3>
<ul><li><b>الجزء 1</b>: <code>d/dx ∫<sub>a</sub><sup>x</sup> f(t) dt = f(x)</code>.</li>
<li><b>الجزء 2</b>: لو F′ = f: <code>∫<sub>a</sub><sup>b</sup> f(x) dx = F(b) − F(a)</code>.</li></ul>
<div class="box ex"><b>أمثلة</b>
1) <code>∫<sub>0</sub><sup>2</sup> (3x² + 1) dx</code> = [x³ + x]<sub>0</sub><sup>2</sup> = (8 + 2) − 0 = <b>10</b><br>
2) <code>∫<sub>0</sub><sup>π</sup> sin x dx</code> = [−cos x]<sub>0</sub><sup>π</sup> = −cos π + cos 0 = 1 + 1 = <b>2</b><br>
3) <code>∫<sub>1</sub><sup>e</sup> (1/x) dx</code> = [ln x]<sub>1</sub><sup>e</sup> = 1 − 0 = <b>1</b><br>
4) لو ∫<sub>0</sub><sup>3</sup> f = 7 و ∫<sub>0</sub><sup>5</sup> f = 10 ← ∫<sub>3</sub><sup>5</sup> f = 10 − 7 = <b>3</b>، و ∫<sub>5</sub><sup>0</sup> f = <b>−10</b>.</div>

<h2>4.3 Integration by substitution <span class="sl">4.3</span></h2>
<p>لما تشوفون دالة داخل دالة ومشتقة الداخل موجودة (أو تقريبًا موجودة بضرب ثابت): خلوا <b>u = الداخل</b>، احسبوا du، حولوا كل شي لـ u، كاملوا، رجعوا x.</p>
<div class="box ex"><b>أمثلة</b>
1) <code>∫ 2x(x² + 1)⁵ dx</code>: u = x² + 1، du = 2x dx ← ∫ u⁵ du = u⁶/6 ← <b>(x² + 1)⁶/6 + C</b><br>
2) <code>∫ cos(3x) dx</code>: u = 3x، du = 3 dx ← (1/3)∫ cos u du ← <b>sin(3x)/3 + C</b><br>
3) <code>∫ x e<sup>x²</sup> dx</code>: u = x²، du = 2x dx ← (1/2)∫ eᵘ du ← <b>e<sup>x²</sup>/2 + C</b><br>
4) <code>∫ 3x²/(x³ + 4) dx</code>: u = x³ + 4 ← ∫ du/u ← <b>ln|x³ + 4| + C</b></div>
<div class="box ex"><b>Substitution مع حدود</b><code>∫<sub>0</sub><sup>1</sup> 2x(x² + 1)³ dx</code>: u = x² + 1. لما x = 0 ← u = 1، لما x = 1 ← u = 2.<br>∫<sub>1</sub><sup>2</sup> u³ du = [u⁴/4]<sub>1</sub><sup>2</sup> = (16 − 1)/4 = <b>15/4</b>. (غيروا الحدود لـ u أو رجعوا لـ x، لا تخلطون.)</div>

<h2>4.4 Integration by parts <span class="sl">4.4</span></h2>
<pre><code>∫ u dv = u·v − ∫ v du</code></pre>
<p>نستخدمها مع ضرب نوعين مختلفين (x في eˣ، x في cos x، ln x). اختاروا u بالترتيب <b>LIATE</b>: Log، Inverse trig، Algebraic (x)، Trig، Exponential. اللي يجي أول يكون u.</p>
<div class="box ex"><b>أمثلة</b>
1) <code>∫ x eˣ dx</code>: u = x، dv = eˣ dx ← du = dx، v = eˣ ← x eˣ − ∫ eˣ dx = <b>x eˣ − eˣ + C</b><br>
2) <code>∫ x cos x dx</code>: u = x، v = sin x ← x sin x − ∫ sin x dx = <b>x sin x + cos x + C</b><br>
3) <code>∫ ln x dx</code>: u = ln x، dv = dx ← du = dx/x، v = x ← x ln x − ∫ 1 dx = <b>x ln x − x + C</b><br>
4) <code>∫<sub>0</sub><sup>1</sup> x eˣ dx</code> = [x eˣ − eˣ]<sub>0</sub><sup>1</sup> = (e − e) − (0 − 1) = <b>1</b></div>
<div class="box warn"><b>ملاحظة على السلايد</b>عنوان "Integration by Substituion" الصح Substitution.</div>
`,
defs:[
['Antiderivative','F is an antiderivative of f if F′(x) = f(x).','4.1'],
['Indefinite integral','∫ f(x) dx = F(x) + C, the family of all antiderivatives.','4.1'],
['Power rule (integration)','∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, n ≠ −1.','4.1'],
['Initial value problem','Find f from f′ and a given value such as f(1) = 5 to determine C.','4.1'],
['Definite integral','∫ₐᵇ f(x) dx, a number giving the signed area between a and b.','4.2'],
['FTC part 1','d/dx ∫ₐˣ f(t) dt = f(x).','4.2'],
['FTC part 2','∫ₐᵇ f(x) dx = F(b) − F(a).','4.2'],
['Substitution','Let u = inner function, replace du, integrate in u, then substitute back.','4.3'],
['Integration by parts','∫ u dv = uv − ∫ v du.','4.4'],
['LIATE','Order for choosing u: Log, Inverse trig, Algebraic, Trig, Exponential.','4.4']],
quiz:[
['∫ (3x² + 4x − 5) dx =',['6x + 4 + C','x³ + 2x² − 5x + C','x³ + 4x² − 5x + C','3x³ + 2x² + C'],1,'power rule.'],
['∫ (1/x) dx =',['x⁰ + C','ln|x| + C','−1/x² + C','eˣ + C'],1,'ln.'],
['∫ sin x dx =',['cos x + C','−cos x + C','−sin x + C','sec² x + C'],1,'سالب.'],
['∫ sec² x dx =',['tan x + C','sec x + C','−cot x + C','sin x + C'],0,'tan.'],
['∫ 1/(1 + x²) dx =',['ln(1 + x²) + C','tan⁻¹ x + C','sin⁻¹ x + C','1/x + C'],1,'arctan.'],
['f′(x) = 6x² − 2 and f(1) = 5. Then f(x) =',['2x³ − 2x + 5','2x³ − 2x','6x³ − 2x + 5','2x³ − 2x + 3'],0,'C = 5.'],
['∫₀² (3x² + 1) dx =',['8','10','12','6'],1,'[x³ + x].'],
['∫₀^π sin x dx =',['0','1','2','π'],2,'1 + 1.'],
['∫₁^e (1/x) dx =',['e','1','0','e − 1'],1,'ln e − ln 1.'],
['∫ₐᵃ f(x) dx =',['f(a)','0','1','undefined'],1,'نفس الحدين.'],
['∫ₐᵇ f = 4. Then ∫ᵦᵃ f =',['4','−4','0','1/4'],1,'عكس الحدود.'],
['d/dx ∫₀ˣ t² dt =',['x³/3','x²','2x','0'],1,'FTC 1.'],
['∫ 2x(x² + 1)⁵ dx =',['(x² + 1)⁶/6 + C','(x² + 1)⁶ + C','2x(x² + 1)⁶/6 + C','(x² + 1)⁵ + C'],0,'u = x² + 1.'],
['∫ cos(3x) dx =',['sin(3x) + C','3 sin(3x) + C','sin(3x)/3 + C','−sin(3x)/3 + C'],2,'÷ 3.'],
['∫₀¹ 2x(x² + 1)³ dx =',['15/4','4','1/4','2'],0,'u من 1 إلى 2.'],
['Integration by parts formula:',['∫u dv = uv + ∫v du','∫u dv = uv − ∫v du','∫u dv = u′v − uv′','∫u dv = v du'],1,'uv − ∫v du.'],
['In ∫ x eˣ dx, choose u =',['eˣ','x','x eˣ','dx'],1,'LIATE: Algebraic قبل Exponential.'],
['∫ x eˣ dx =',['x eˣ + C','x eˣ − eˣ + C','eˣ + C','x² eˣ/2 + C'],1,'by parts.'],
['∫ ln x dx =',['1/x + C','x ln x − x + C','x ln x + C','ln x/x + C'],1,'u = ln x.'],
['∫ x cos x dx =',['x sin x + cos x + C','x sin x − cos x + C','sin x + C','−x sin x + C'],0,'by parts.']],
recall:[
['وش هي antiderivative؟','F اللي مشتقتها f.'],
['قاعدة الـ power في التكامل؟','xⁿ⁺¹/(n + 1) + C، و n ≠ −1.'],
['تكامل 1/x و eˣ و cos x و sin x؟','ln|x|، eˣ، sin x، −cos x.'],
['كيف تحلون IVP؟','تكاملون ثم تعوضون الشرط وتلقون C.'],
['FTC الجزئين؟','مشتقة ∫ من a لين x = f(x)، و ∫ من a لين b = F(b) − F(a).'],
['خصائص الـ definite integral؟','نفس الحدين صفر، عكس الحدود يعكس الإشارة، ثابت يطلع، جمع، تقسيم فترة.'],
['خطوات الـ substitution؟','u = الداخل، du، نحول، نكامل، نرجع x (أو نغير الحدود).'],
['قانون by parts وكيف تختارون u؟','uv − ∫v du، و u حسب LIATE.']],
sum:`<ul>
<li>An antiderivative F satisfies F′ = f; ∫ f dx = F + C. Basic rules: power (n ≠ −1), 1/x → ln|x|, eˣ, aˣ/ln a, trig and inverse trig forms; constants and sums split.</li>
<li>Initial value problems: integrate, then use the given point to find C.</li>
<li>Definite integral ∫ₐᵇ f is a number. Properties: ∫ₐᵃ = 0, reversing limits changes sign, constants factor out, sums split, intervals add.</li>
<li>FTC: d/dx ∫ₐˣ f(t)dt = f(x) and ∫ₐᵇ f = F(b) − F(a).</li>
<li>Substitution: u = inner function, du from its derivative; change limits for definite integrals.</li>
<li>By parts: ∫ u dv = uv − ∫ v du, choose u by LIATE (e.g. ∫ x eˣ = x eˣ − eˣ + C, ∫ ln x = x ln x − x + C).</li></ul>`});
