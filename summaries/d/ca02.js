reg('ca',{id:'c2',t:'Chapter 2: Derivatives',en:'Chapter 2: Derivatives',
src:'المصدر: سلايدات المادة، Chapter 2. المعادلات والأمثلة في السلايدات صور وما وصلت كنص، فالأمثلة هنا مكتوبة على نفس المواضيع ومحلولة. 2.6 (Parametric) حسب السلايد Self Study.',
body:`
<div class="box key"><b>خريطة الفصل</b>2.1 تعريف المشتقة بالـ limit وميل الـ tangent ← 2.2 قواعد الاشتقاق ← 2.3 السرعة والتسارع ← 2.4 Chain rule ← 2.5 Implicit ← 2.6 Parametric (self study).</div>

<h2>2.1 تعريف المشتقة <span class="sl">2.1</span></h2>
<pre><code>f′(x) = lim (h→0) [ f(x + h) − f(x) ] / h</code></pre>
<p>المشتقة = <b>ميل الـ tangent line</b> على المنحنى عند النقطة، ويعني بعد <b>معدل التغير اللحظي</b>.</p>
<div class="box ex"><b>مثال بالتعريف</b>f(x) = x²<br>f(x+h) − f(x) = x² + 2xh + h² − x² = 2xh + h²<br>نقسم على h: 2x + h ← h→0: <b>f′(x) = 2x</b>.<br>f′(3) = 6.</div>
<div class="box ex"><b>معادلة الـ tangent</b>على y = x² عند x = 3: النقطة (3، 9)، الميل 6.<br>y − 9 = 6(x − 3) ← <b>y = 6x − 9</b>.</div>

<h2>2.2 قواعد الاشتقاق <span class="sl">2.2</span></h2>
<table class="stack"><tr><th>الدالة</th><th>المشتقة</th></tr>
<tr><td>c (ثابت)</td><td>0</td></tr>
<tr><td>x<sup>n</sup> (Power rule)</td><td>n·x<sup>n−1</sup></td></tr>
<tr><td>c·f</td><td>c·f′</td></tr>
<tr><td>f ± g</td><td>f′ ± g′</td></tr>
<tr><td>sin x / cos x / tan x</td><td>cos x / −sin x / sec² x</td></tr>
<tr><td>csc x / sec x / cot x</td><td>−csc x cot x / sec x tan x / −csc² x</td></tr>
<tr><td>e<sup>x</sup> / a<sup>x</sup></td><td>e<sup>x</sup> / a<sup>x</sup> ln a</td></tr>
<tr><td>ln x / log<sub>a</sub> x</td><td>1/x / 1/(x ln a)</td></tr>
<tr><td>sin<sup>−1</sup> x / cos<sup>−1</sup> x</td><td>1/√(1 − x²) / −1/√(1 − x²)</td></tr>
<tr><td>tan<sup>−1</sup> x</td><td>1/(1 + x²)</td></tr>
<tr><td>Product: f·g</td><td>f′g + fg′</td></tr>
<tr><td>Quotient: f/g</td><td>(f′g − fg′)/g²</td></tr></table>
<div class="box ex"><b>أمثلة</b>
1) <code>y = 3x⁴ − 5x + 7</code> ← y′ = 12x³ − 5.<br>
2) <code>y = √x + 1/x²</code> = x<sup>1/2</sup> + x<sup>−2</sup> ← y′ = 1/(2√x) − 2/x³.<br>
3) Product: <code>y = x² sin x</code> ← y′ = 2x sin x + x² cos x.<br>
4) Quotient: <code>y = (x + 1)/(x − 1)</code> ← y′ = [(1)(x − 1) − (x + 1)(1)]/(x − 1)² = <b>−2/(x − 1)²</b>.<br>
5) <code>y = eˣ ln x</code> ← y′ = eˣ ln x + eˣ/x.</div>
<div class="box warn"><b>حيلة</b>حولوا الجذور والكسور لأسس قبل ما تشتقون: √x = x<sup>1/2</sup>، و 1/x³ = x<sup>−3</sup>. وفي الـ quotient احفظوها "تحت في مشتقة فوق ناقص فوق في مشتقة تحت، على تحت تربيع".</div>
<div class="box warn"><b>ملاحظة على السلايد</b>عنوان "Sum an difference rules" المقصود Sum <b>and</b> difference.</div>

<h2>2.3 المشتقة كمعدل تغير <span class="sl">2.3</span></h2>
<p>لو s(t) الموقع: <b>v(t) = s′(t)</b> السرعة، <b>speed = |v(t)|</b>، <b>a(t) = v′(t) = s″(t)</b> التسارع.</p>
<table class="stack"><tr><th>الحالة</th><th>الشرط</th></tr>
<tr><td>يتحرك يمين (forward)</td><td>v &gt; 0</td></tr>
<tr><td>يتحرك يسار (backward)</td><td>v &lt; 0</td></tr>
<tr><td>واقف أو يغير اتجاهه</td><td>v = 0</td></tr>
<tr><td><b>Speeding up</b></td><td>v و a نفس الإشارة</td></tr>
<tr><td><b>Slowing down</b></td><td>v و a إشارات مختلفة</td></tr>
<tr><td>سرعة ثابتة</td><td>a = 0</td></tr></table>
<div class="box ex"><b>مثال</b><code>s(t) = t³ − 6t² + 9t</code><br>v = 3t² − 12t + 9 = 3(t − 1)(t − 3) ← يوقف عند t = 1 و t = 3.<br>a = 6t − 12 ← a = 0 عند t = 2.<br>عند t = 1.5: v = −2.25 و a = −3 ← نفس الإشارة ← <b>speeding up</b>.<br>عند t = 2.5: v = −2.25 و a = 3 ← مختلفة ← <b>slowing down</b>.<br>عند t = 2: speed = |v(2)| = |−3| = 3.</div>

<h2>2.4 Chain rule <span class="sl">2.4</span></h2>
<pre><code>d/dx f(g(x)) = f′(g(x)) · g′(x)     ← مشتقة البرا × مشتقة الداخل</code></pre>
<div class="box ex"><b>أمثلة</b>
<code>(3x² + 1)⁵</code> ← 5(3x² + 1)⁴ · 6x = <b>30x(3x² + 1)⁴</b><br>
<code>sin(x²)</code> ← cos(x²) · 2x<br>
<code>e<sup>3x</sup></code> ← 3e<sup>3x</sup><br>
<code>ln(x² + 1)</code> ← 2x/(x² + 1)<br>
<code>√(5x − 2)</code> ← 5/(2√(5x − 2))</div>

<h2>2.5 Implicit differentiation <span class="sl">2.5</span></h2>
<p><b>Explicit</b>: y لحالها (y = x² + 1). <b>Implicit</b>: x و y مخلوطين (x² + y² = 25). نشتق الطرفين بالنسبة لـ x، وكل ما نشتق شي فيه y نضرب في <b>dy/dx</b>، بعدين نجمع dy/dx في طرف.</p>
<div class="box ex"><b>مثال 1</b>x² + y² = 25 ← 2x + 2y·y′ = 0 ← <b>y′ = −x/y</b>. عند (3، 4): الميل = −3/4.</div>
<div class="box ex"><b>مثال 2</b>x² + xy + y³ = 7 ← 2x + (y + x y′) + 3y² y′ = 0 ← y′(x + 3y²) = −2x − y ← <b>y′ = −(2x + y)/(x + 3y²)</b>.<br>(xy يبيله product rule.)</div>

<h2>2.6 Parametric differentiation (self study) <span class="sl">2.6</span></h2>
<pre><code>dy/dx = (dy/dt) / (dx/dt)</code></pre>
<div class="box ex"><b>مثال</b>x = t²، y = t³ ← dy/dx = 3t²/(2t) = <b>3t/2</b>. عند t = 2: الميل 3.</div>
`,
defs:[
['Derivative (definition)','f′(x) = lim h→0 [f(x+h) − f(x)]/h.','2.1'],
['Tangent line','Line touching the curve with slope f′(a): y − f(a) = f′(a)(x − a).','2.1'],
['Power rule','d/dx xⁿ = n·xⁿ⁻¹.','2.2'],
['Product rule','(fg)′ = f′g + fg′.','2.2'],
['Quotient rule','(f/g)′ = (f′g − fg′)/g².','2.2'],
['Velocity','v(t) = s′(t).','2.3'],
['Speed','|v(t)|.','2.3'],
['Acceleration','a(t) = v′(t) = s″(t).','2.3'],
['Speeding up','Velocity and acceleration have the same sign.','2.3'],
['Chain rule','d/dx f(g(x)) = f′(g(x))·g′(x).','2.4'],
['Implicit differentiation','Differentiate both sides w.r.t. x, multiplying y-terms by dy/dx, then solve for dy/dx.','2.5'],
['Parametric derivative','dy/dx = (dy/dt)/(dx/dt).','2.6']],
quiz:[
['Using the definition, the derivative of x² is:',['x','2x','x²','2'],1,'2x + h ثم h→0.'],
['Tangent line to y = x² at x = 3:',['y = 6x − 9','y = 6x + 9','y = 3x','y = 2x + 3'],0,'الميل 6 والنقطة (3،9).'],
['d/dx (3x⁴ − 5x + 7) =',['12x³ − 5','12x⁴ − 5','3x³ − 5','12x³ + 7'],0,'power rule.'],
['d/dx √x =',['√x/2','1/(2√x)','2√x','1/√x'],1,'x^(1/2).'],
['d/dx cos x =',['sin x','−sin x','−cos x','sec² x'],1,'سالب.'],
['d/dx tan x =',['sec² x','sec x tan x','−csc² x','cos² x'],0,'sec².'],
['d/dx ln x =',['x','1/x','eˣ','ln x/x'],1,'1/x.'],
['d/dx tan⁻¹ x =',['1/(1 + x²)','1/√(1 − x²)','sec² x','−1/(1 + x²)'],0,'arctan.'],
['d/dx (x² sin x) =',['2x cos x','2x sin x + x² cos x','x² cos x','2x sin x − x² cos x'],1,'product rule.'],
['d/dx (x + 1)/(x − 1) =',['2/(x − 1)²','−2/(x − 1)²','1','0'],1,'quotient rule.'],
['If s(t) is position, acceleration is:',['s′(t)','s″(t)','|s′(t)|','∫s'],1,'المشتقة الثانية.'],
['The object speeds up when:',['v > 0','a > 0','v and a have the same sign','v = 0'],2,'نفس الإشارة.'],
['For s = t³ − 6t² + 9t, the object is at rest at t =',['0 and 2','1 and 3','2 only','3 only'],1,'v = 3(t−1)(t−3).'],
['d/dx (3x² + 1)⁵ =',['5(3x² + 1)⁴','30x(3x² + 1)⁴','6x(3x² + 1)⁵','15x(3x² + 1)⁴'],1,'chain rule.'],
['d/dx e^(3x) =',['e^(3x)','3e^(3x)','3x e^(3x)','e^(3x)/3'],1,'× 3.'],
['d/dx sin(x²) =',['cos(x²)','2x cos(x²)','2x sin(x²)','−2x cos(x²)'],1,'× 2x.'],
['For x² + y² = 25, dy/dx =',['−x/y','x/y','−y/x','2x'],0,'implicit.'],
['Slope of x² + y² = 25 at (3,4):',['3/4','−3/4','4/3','−4/3'],1,'−3/4.'],
['If x = t², y = t³, then dy/dx =',['3t/2','2t/3','3t²','t'],0,'3t²/2t.']],
recall:[
['تعريف المشتقة بالـ limit؟','lim h→0 [f(x+h) − f(x)]/h.'],
['وش تعني المشتقة على الرسم؟','ميل الـ tangent عند النقطة.'],
['قاعدة الـ product والـ quotient؟','f′g + fg′، و (f′g − fg′)/g².'],
['مشتقات sin و cos و tan؟','cos، −sin، sec².'],
['مشتقة eˣ و ln x و aˣ؟','eˣ، 1/x، aˣ ln a.'],
['v و a و speed من s(t)؟','v = s′، a = s″، speed = |v|.'],
['متى الجسم speeding up؟','لما v و a نفس الإشارة.'],
['Chain rule بكلمات؟','مشتقة البرا (والداخل كما هو) × مشتقة الداخل.'],
['خطوات الـ implicit؟','نشتق الطرفين، نضرب أي y في dy/dx، نجمع dy/dx ونحل.'],
['المشتقة البارامترية؟','(dy/dt)/(dx/dt).']],
sum:`<ul>
<li>f′(x) = lim h→0 [f(x+h) − f(x)]/h; it is the slope of the tangent line and the instantaneous rate of change. Tangent: y − f(a) = f′(a)(x − a).</li>
<li>Rules: constant, power, constant multiple, sum/difference, trig (sin→cos, cos→−sin, tan→sec²), eˣ, aˣ ln a, ln x → 1/x, inverse trig, product and quotient.</li>
<li>Motion: v = s′, speed = |v|, a = v′ = s″. v > 0 moves right, v < 0 left, v = 0 at rest. Same signs of v and a → speeding up; opposite → slowing down.</li>
<li>Chain rule: derivative of the outside times derivative of the inside.</li>
<li>Implicit differentiation: differentiate both sides, attach dy/dx to y-terms, solve.</li>
<li>Parametric: dy/dx = (dy/dt)/(dx/dt).</li></ul>`});
