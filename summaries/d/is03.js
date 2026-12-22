reg('is',{id:'c3',t:'الفصل 3: فهم البيانات (الأنظمة العددية والبوابات المنطقية)',en:'Chapter 3: Understanding Data',
src:'المصدر: سلايدات Chapter 3 (95 سلايد). كل الأمثلة والتمارين حسبتها وتأكدت منها ببايثون. رسومات البوابات قريتها من الصور.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2 و4</span>
الأنظمة العددية (Decimal, Binary, Octal, Hex) ← التحويل بين كل نظامين ← الجمع الثنائي ← البوابات المنطقية (AND, OR, NOT, NAND, NOR, XOR, XNOR) ← رسم الدوائر، كتابة التعبير من الرسمة، جدول الحقيقة ← Logisim.<br>هذا الفصل <b>حسابي</b>: الطريقة الوحيدة تفهمونه إنك تحلون بيدك. كل تمرين في السلايدات حله هنا.</div>

<h1>الجزء 1: الأنظمة العددية</h1>
<h2>1. شنو النظام العددي؟ <span class="sl">سلايد 5</span></h2>
<p><b>Number system</b> = طريقة كتابة للتعبير عن الأرقام برموز بشكل ثابت. قيمة أي رقم تعتمد على 3 أشياء: <b>الرقم نفسه</b>، <b>مكانه</b>، و<b>الأساس (base / radix)</b>. لو الأساس r، فيه <b>r رموز</b>.</p>
<div class="box sx"><b>سلايد 5</b>815 بالعشري: 8×10² + 1×10¹ + 5×10⁰.</div>
<table class="stack"><thead><tr><th>النظام</th><th>الأساس</th><th>الرموز</th><th>قيم الخانات (من اليمين)</th></tr></thead><tbody>
<tr><td><b>Decimal</b> <span class="sl">6</span></td><td>10</td><td>0–9</td><td>1، 10، 100، 1000 (ones, tens, hundreds)</td></tr>
<tr><td><b>Binary</b> <span class="sl">7 و8</span></td><td>2</td><td>0 و 1</td><td>1، 2، 4، 8، 16، 32، 64، 128، 256، 512، 1024</td></tr>
<tr><td><b>Octal</b> <span class="sl">9</span></td><td>8</td><td>0–7</td><td>1، 8، 64، 512، 4096، 32768</td></tr>
<tr><td><b>Hexadecimal</b> <span class="sl">11</span></td><td>16</td><td>0–9 و A=10، B=11، C=12، D=13، E=14، F=15</td><td>1، 16، 256، 4096</td></tr></tbody></table>
<p><b>Binary</b> <span class="sl">7</span>: الكمبيوتر يمثل البيانات بوجود أو عدم وجود إشارة. <b>ON = 1</b> و <b>OFF = 0</b>. الرمز 0 أو 1 اسمه <b>bit</b> اختصار <b>binary digit</b>. كل خانة <b>ضعف</b> اللي قبلها.</p>
<table class="stack"><thead><tr><th>Decimal</th><th>Binary (4 bits)</th><th>Octal</th><th>Hex</th></tr></thead><tbody>
<tr><td>0</td><td>0000</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0001</td><td>1</td><td>1</td></tr><tr><td>2</td><td>0010</td><td>2</td><td>2</td></tr><tr><td>3</td><td>0011</td><td>3</td><td>3</td></tr><tr><td>4</td><td>0100</td><td>4</td><td>4</td></tr><tr><td>5</td><td>0101</td><td>5</td><td>5</td></tr><tr><td>6</td><td>0110</td><td>6</td><td>6</td></tr><tr><td>7</td><td>0111</td><td>7</td><td>7</td></tr><tr><td>8</td><td>1000</td><td>10</td><td>8</td></tr><tr><td>9</td><td>1001</td><td>11</td><td>9</td></tr><tr><td>10</td><td>1010</td><td>12</td><td>A</td></tr><tr><td>11</td><td>1011</td><td>13</td><td>B</td></tr><tr><td>12</td><td>1100</td><td>14</td><td>C</td></tr><tr><td>13</td><td>1101</td><td>15</td><td>D</td></tr><tr><td>14</td><td>1110</td><td>16</td><td>E</td></tr><tr><td>15</td><td>1111</td><td>17</td><td>F</td></tr></tbody></table>
<div class="box ex"><b>سر الحفظ</b>لكل 3 bits استخدموا <b>4-2-1</b> (للـ octal)، ولكل 4 bits استخدموا <b>8-4-2-1</b> (للـ hex). مثال: 101 = 4+0+1 = 5. و 1101 = 8+4+0+1 = 13 = D.</div>

<h1>الجزء 2: التحويلات</h1>
<div class="box key"><b>القاعدة الذهبية: 3 طرق بس</b>
<b>1) من Decimal لأي نظام</b>: قسمة متكررة على الأساس، والباقي نقراه <b>من تحت لفوق</b>.<br>
<b>2) من أي نظام لـ Decimal</b>: كل رقم × قيمة خانته، ونجمع.<br>
<b>3) بين Binary و Octal و Hex</b>: عبر الـ binary بالمجموعات: 3 bits للـ octal، 4 bits للـ hex.</div>

<h2>2. من Decimal إلى Binary و Octal و Hex <span class="sl">سلايد 13 إلى 22</span></h2>
<p>الطريقة اسمها <b>double dabble</b> أو <b>repeated-division</b>: نقسم على الأساس (2 أو 8 أو 16)، نكتب الباقي، ونكمل لين الناتج يصير <b>صفر</b>، ثم نقرأ البواقي <b>بالعكس (من تحت لفوق)</b>. آخر باقي هو <b>MSB</b> (Most Significant Bit) <span class="sl">19</span>.</p>
<p>تلميحة <span class="sl">14</span>: في القسمة على 2، العدد <b>الفردي</b> باقيه 1، و<b>الزوجي</b> باقيه 0.</p>
<div class="box sx"><b>75 ← Binary (سلايد 14)</b>
<pre><code>75 ÷ 2 = 37  باقي 1
37 ÷ 2 = 18  باقي 1
18 ÷ 2 = 9   باقي 0
 9 ÷ 2 = 4   باقي 1
 4 ÷ 2 = 2   باقي 0
 2 ÷ 2 = 1   باقي 0
 1 ÷ 2 = 0   باقي 1   ← نقرأ من هنا لفوق</code></pre>
75₁₀ = <b>1001011₂</b></div>
<div class="box sx"><b>305 و 1839 ← Octal (سلايد 16 و17)</b>
<pre><code>305 ÷ 8 = 38 باقي 1      1839 ÷ 8 = 229 باقي 7
 38 ÷ 8 = 4  باقي 6       229 ÷ 8 = 28  باقي 5
  4 ÷ 8 = 0  باقي 4        28 ÷ 8 = 3   باقي 4
                             3 ÷ 8 = 0   باقي 3</code></pre>
305₁₀ = <b>461₈</b>، و 1839₁₀ = <b>3457₈</b>. الباقي = العدد − (الناتج × 8)، مثل 305 − 38×8 = 1.</div>
<div class="box sx"><b>968 و 4875 ← Hex (سلايد 20 و21)</b>
<pre><code>968 ÷ 16 = 60 باقي 8      4875 ÷ 16 = 304 باقي 11 = B
 60 ÷ 16 = 3  باقي 12 = C   304 ÷ 16 = 19  باقي 0
  3 ÷ 16 = 0  باقي 3         19 ÷ 16 = 1   باقي 3
                              1 ÷ 16 = 0   باقي 1</code></pre>
968₁₀ = <b>3C8₁₆</b>، و 4875₁₀ = <b>130B₁₆</b>. انتبهوا: باقي 10 إلى 15 نكتبه حرف.</div>
<div class="box sx"><b>حل التمارين 🔸 (سلايد 15 و18 و22)</b>
344₁₀ = <b>101011000₂</b> (البواقي: 0,0,0,1,1,0,1,0,1 من فوق لتحت).<br>
859₁₀ = <b>1533₈</b> (859÷8=107 باقي 3، 107÷8=13 باقي 3، 13÷8=1 باقي 5، 1÷8=0 باقي 1).<br>
2743₁₀ = <b>AB7₁₆</b> (2743÷16=171 باقي 7، 171÷16=10 باقي 11=B، 10÷16=0 باقي 10=A).</div>

<h2>3. من Binary و Octal و Hex إلى Decimal <span class="sl">سلايد 23 إلى 27، 35 إلى 38، 47 إلى 50</span></h2>
<p>نكتب قيمة كل خانة (أساس<sup>مكان</sup> يبدأ من 0 على اليمين)، نضرب كل رقم في قيمة خانته، ونجمع. السلايد يقولها: وزن الخانة n من اليمين = الرقم × أساس<sup>n−1</sup>.</p>
<table class="stack"><thead><tr><th>المثال</th><th>الحل</th><th>الناتج</th></tr></thead><tbody>
<tr><td>1010₂ <span class="sl">24</span></td><td>8 + 0 + 2 + 0</td><td><b>10</b></td></tr>
<tr><td>110011₂ <span class="sl">25</span></td><td>32+16+0+0+2+1</td><td><b>51</b></td></tr>
<tr><td>101110110₂ <span class="sl">26</span></td><td>256+0+64+32+16+0+4+2+0</td><td><b>374</b></td></tr>
<tr><td>536₈ <span class="sl">36</span></td><td>5×64 + 3×8 + 6×1 = 320+24+6</td><td><b>350</b></td></tr>
<tr><td>4705₈ <span class="sl">37</span></td><td>4×512 + 7×64 + 0×8 + 5 = 2048+448+0+5</td><td><b>2501</b></td></tr>
<tr><td>3F3₁₆ <span class="sl">48</span></td><td>3×256 + 15×16 + 3 = 768+240+3</td><td><b>1011</b></td></tr>
<tr><td>2AB6₁₆ <span class="sl">49</span></td><td>2×4096 + 10×256 + 11×16 + 6 = 8192+2560+176+6</td><td><b>10934</b></td></tr></tbody></table>
<div class="box warn"><b>غلطة مطبعية في سلايد 24</b>الصف الأخير مكتوب "(2*1) | (1*0)" والصحيح (1×2) و (0×1). الناتج 10 صحيح.</div>
<div class="box sx"><b>حل التمارين 🔸</b>
110101101₂ = 256+128+0+32+0+8+4+0+1 = <b>429</b> <span class="sl">27</span><br>
2667₈ = 2×512 + 6×64 + 6×8 + 7 = 1024+384+48+7 = <b>1463</b> <span class="sl">38</span><br>
D84₁₆ = 13×256 + 8×16 + 4 = 3328+128+4 = <b>3460</b> <span class="sl">50</span></div>

<h2>4. من Binary إلى Octal و Hex <span class="sl">سلايد 28 إلى 34</span></h2>
<p><b>Octal</b>: نقسم من <b>اليمين لليسار</b> مجموعات من <b>3</b>، ونضيف أصفار على اليسار لو المجموعة الأخيرة ناقصة، وكل مجموعة تصير رقم (4-2-1).<br><b>Hex</b>: نفس الشي بمجموعات من <b>4</b> (8-4-2-1).</p>
<table class="stack"><thead><tr><th>المثال</th><th>المجموعات</th><th>الناتج</th></tr></thead><tbody>
<tr><td>1110011₂ ← octal <span class="sl">29</span></td><td>001-110-011</td><td><b>163₈</b></td></tr>
<tr><td>11010101111₂ ← octal <span class="sl">29</span></td><td>011-010-101-111</td><td><b>3257₈</b></td></tr>
<tr><td>1011011₂ ← hex <span class="sl">32</span></td><td>0101-1011</td><td><b>5B₁₆</b></td></tr>
<tr><td>11010011111₂ ← hex <span class="sl">33</span></td><td>0110-1001-1111</td><td><b>69F₁₆</b></td></tr></tbody></table>
<div class="box sx"><b>حل التمارين 🔸</b>11001100110₂ = 011-001-100-110 = <b>3146₈</b> <span class="sl">30</span><br>10110101011100₂ = 0010-1101-0101-1100 = <b>2D5C₁₆</b> <span class="sl">34</span></div>

<h2>5. من Octal و Hex إلى Binary <span class="sl">سلايد 39 إلى 41، 51 إلى 53</span></h2>
<p>كل رقم octal ← <b>3 bits</b>. كل رقم hex ← <b>4 bits</b>. ثم نلصقها.</p>
<table class="stack"><tbody>
<tr><td>473₈ <span class="sl">40</span></td><td>100-111-011</td><td><b>100111011₂</b></td></tr>
<tr><td>625₈ <span class="sl">40</span></td><td>110-010-101</td><td><b>110010101₂</b></td></tr>
<tr><td>6A9₁₆ <span class="sl">52</span></td><td>0110-1010-1001</td><td><b>011010101001₂</b></td></tr>
<tr><td>3CE8₁₆ <span class="sl">52</span></td><td>0011-1100-1110-1000</td><td><b>0011110011101000₂</b></td></tr></tbody></table>
<div class="box sx"><b>حل التمارين 🔸</b>5167₈ = 101-001-110-111 = <b>101001110111₂</b> <span class="sl">41</span><br>6EC3₁₆ = 0110-1110-1100-0011 = <b>0110111011000011₂</b> <span class="sl">53</span></div>
<div class="box warn"><b>غلطة في سلايد 51</b>مكتوب "Convert each <b>octal</b> digit to a 4-digit binary" والمقصود <b>hexadecimal</b>.</div>

<h2>6. بين Octal و Hex <span class="sl">سلايد 42 إلى 46، 54 إلى 58</span></h2>
<p>ما فيه طريق مباشر: نمر <b>عبر الـ binary</b>. Octal ← (3 bits لكل رقم) ← نعيد التجميع 4 ← Hex. والعكس: Hex ← (4 bits) ← نعيد التجميع 3 ← Octal.</p>
<div class="box sx"><b>أمثلة السلايدات</b>
673₈ = 110 111 011 = 1 1011 1011 = 0001-1011-1011 = <b>1BB₁₆</b> <span class="sl">44</span><br>
3504₈ = 011 101 000 100 = 0111-0100-0100 = <b>744₁₆</b> <span class="sl">45</span><br>
3DE₁₆ = 0011 1101 1110 = 001-111-011-110 = <b>1736₈</b> <span class="sl">56</span><br>
85A₁₆ = 1000 0101 1010 = 100-001-011-010 = <b>4132₈</b> <span class="sl">57</span></div>
<div class="box sx"><b>حل التمارين 🔸</b>
35204₈ = 011 101 010 000 100 = 011101010000100 ← نجمّع 4 من اليمين: 0011-1010-1000-0100 = <b>3A84₁₆</b> <span class="sl">46</span><br>
B9C₁₆ = 1011 1001 1100 = 101-110-011-100 = <b>5634₈</b> <span class="sl">58</span></div>

<h1>الجزء 3: الجمع الثنائي <span class="sl">سلايد 59 إلى 61</span></h1>
<table class="stack"><thead><tr><th>X</th><th>Y</th><th>X+Y</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td><b>0 والـ carry 1</b> (يعني 10 = 2)</td></tr></tbody></table>
<p>🔸 وإذا صار عندكم 1+1+1 (مع carry): الناتج <b>1 والـ carry 1</b> (يعني 11 = 3).</p>
<div class="box sx"><b>سلايد 60</b>
<pre><code>  1111        ← carry
   101101          (45)
 + 001111          (15)
 --------
   111100          (60)

 1111111       ← carry
   1111011         (123)
 + 1010110          (86)
 ---------
  11010001         (209)</code></pre>
🔸 تأكدوا دائمًا بالتحويل للعشري: 45+15=60 ✓، 123+86=209 ✓.</div>
<div class="box sx"><b>حل التمرين 🔸 (سلايد 61)</b>
<pre><code>   11010101        (213)
 + 11100011        (227)
 ----------
  110111000        (440)</code></pre></div>

<h1>الجزء 4: التصميم المنطقي</h1>
<h2>7. المقدمة <span class="sl">سلايد 62 و63</span></h2>
<p>الدوائر المنطقية <b>أساس الكمبيوتر الرقمي</b>، و Boolean logic أساس الحسابات. المتغيرات الثنائية (A, B, X, Y...) لها قيمتين بس: <b>1 و 0</b>. العمليات الأساسية <b>ثلاث</b>: <b>AND، OR، NOT</b>.</p>
<p><b>Logic gates</b> = دوائر إلكترونية تاخذ إشارة دخل أو أكثر وتطلع إشارة خرج وحدة. نمثلها بـ 3 طرق: <b>Graphical symbols</b>، <b>Algebraic notation</b>، <b>Truth table</b>.</p>
<h2>8. البوابات <span class="sl">سلايد 64 إلى 77</span></h2>
<table class="stack"><thead><tr><th>البوابة</th><th>الكتابة</th><th>تطلع 1 لما</th><th>00</th><th>01</th><th>10</th><th>11</th><th>النوع</th></tr></thead><tbody>
<tr><td><b>AND</b></td><td>F = X·Y أو XY</td><td><b>الاثنين</b> 1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>Basic</td></tr>
<tr><td><b>OR</b></td><td>F = X+Y</td><td><b>واحد على الأقل</b> 1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>Basic</td></tr>
<tr><td><b>NOT</b></td><td>F = X' أو خط فوق</td><td>يعكس (0←1، 1←0)</td><td colspan="4">دخل واحد</td><td>Basic</td></tr>
<tr><td><b>NAND</b></td><td>F = (XY)'</td><td>عكس AND: <b>ليس الاثنين</b> 1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>Universal</td></tr>
<tr><td><b>NOR</b></td><td>F = (X+Y)'</td><td>عكس OR: <b>الاثنين 0</b></td><td>1</td><td>0</td><td>0</td><td>0</td><td>Universal</td></tr>
<tr><td><b>XOR</b></td><td>F = X⊕Y = X'Y + XY'</td><td>المدخلات <b>مختلفة</b></td><td>0</td><td>1</td><td>1</td><td>0</td><td>Combinational</td></tr>
<tr><td><b>XNOR</b></td><td>F = (X⊕Y)' = XY + X'Y'</td><td>المدخلات <b>متشابهة</b></td><td>1</td><td>0</td><td>0</td><td>1</td><td>Combinational</td></tr></tbody></table>
<div class="box img"><b>الأشكال (سلايد 64 إلى 66)</b>
<b>AND</b>: شكل حرف D (ظهر مستقيم وقدّام مدوّر). <b>OR</b>: شكل درع/صاروخ (ظهر مقوس وقدام مدبب). <b>NOT</b>: مثلث وبعده دائرة صغيرة. <b>NAND</b> = AND + دائرة صغيرة عند الخرج. <b>NOR</b> = OR + دائرة. <b>XOR</b> = OR + خط مقوس زيادة ورا. <b>XNOR</b> = XOR + دائرة.<br><b>القاعدة</b>: الدائرة الصغيرة (bubble) = NOT.</div>
<div class="box key"><b>Universal gates</b> <span class="sl">70 و72</span><b>NAND</b> (NOT-AND) و <b>NOR</b> (NOT-OR) اسمها universal لأننا نقدر نبني منها <b>AND و OR و NOT</b> كلها.</div>
<div class="box warn"><b>OR ضد XOR</b> <span class="sl">74</span>A OR B = A أو B <b>أو الاثنين</b>. A XOR B = A أو B <b>بس ليس الاثنين</b>. وملاحظة سلايد 66: في المنطق 1 OR 1 = 1، لكن في الجمع الثنائي 1+1 = 10.</div>

<h2>9. رسم الدائرة من التعبير <span class="sl">سلايد 78 إلى 80</span></h2>
<p>نمشي بترتيب العمليات: <b>الأقواس أول</b>، ثم <b>الضرب (AND)</b> قبل <b>الجمع (OR)</b>. 🔸 والـ ' (NOT) على متغير واحد تنحط قبل البوابة كمثلث.</p>
<div class="box img"><b>سلايد 78: F = (XY + (X+Y)')(X'⊕Y)</b>
بوابة AND لـ XY. بوابة NOR لـ (X+Y)'. بوابة OR تجمعهم. NOT على X، ثم XOR مع Y. وآخر شي AND يجمع الـ OR مع الـ XOR ← F.</div>
<div class="box img"><b>سلايد 79: F = [((X'+Y)(XY)') + ((X⊕Y) + (X'Y'))]</b>
OR لـ (X'+Y) ، NAND لـ (XY)'، ثم AND بينهم. XOR لـ X⊕Y، و AND لـ X'Y' (بعد NOT على الاثنين)، ثم OR بينهم. وآخر OR يجمع الجزئين.</div>
<div class="box sx"><b>خطوات حل تمرين سلايد 80 🔸</b>F = [((A'B)'⊕(A+B')') ((A'+B) + (A⊕B')')]
<ol><li>NOT على A، ثم <b>NAND</b>(A', B) ← (A'B)'.</li>
<li>NOT على B، ثم <b>NOR</b>(A, B') ← (A+B')'.</li>
<li><b>XOR</b> بين نتيجة 1 و 2.</li>
<li><b>OR</b>(A', B) ← (A'+B).</li>
<li><b>XNOR</b>(A, B') ← (A⊕B')'.</li>
<li><b>OR</b> بين 4 و 5.</li>
<li><b>AND</b> بين 3 و 6 ← F.</li></ol></div>

<h2>10. كتابة التعبير من الدائرة <span class="sl">سلايد 81 إلى 83</span></h2>
<p>نكتب عند خرج كل بوابة التعبير حق مدخلاتها، ونكمل لين آخر بوابة.</p>
<div class="box sx"><b>أمثلة</b>
سلايد 81: AND(X, Y') و NOR(X, Y') ثم XOR ← <b>F = (XY' ⊕ (X+Y')')</b><br>
سلايد 82: <b>F = [(A+B)' ⊕ (A'B')]' [(A+B)(A'⊕B')']</b><br>
سلايد 83 (سؤال، حل 🔸 من الرسمة): XOR(X', Y)، OR(X, Y')، AND بينهم. NAND(X', Y)، NOR(X, Y')، AND بينهم. OR في الآخر ←<br><b>F = [(X'⊕Y)(X+Y')] + [(X'Y)'(X+Y')']</b> (وهو نفس تمرين سلايد 91).</div>

<h2>11. جدول الحقيقة <span class="sl">سلايد 84 إلى 91</span></h2>
<p><b>Truth table</b> يوضح خرج البوابات لكل احتمالات المدخلات. مع متغيرين: <b>4 صفوف</b> (00، 01، 10، 11). 🔸 مع n متغير: 2ⁿ صف.<br>الطريقة: عمود لكل جزء صغير (X', Y'، ثم الأقواس الداخلية...)، ونبني لين F.</p>
<div class="box sx"><b>سلايد 86: F = XY' ⊕ (X+Y')'</b>
<table class="stack"><thead><tr><th>X</th><th>Y</th><th>X'</th><th>Y'</th><th>XY'</th><th>(X+Y')'</th><th>F</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 88: F = [(X'+Y)'(X'Y)] + (X⊕Y')</b>
<table class="stack"><thead><tr><th>X</th><th>Y</th><th>X'</th><th>Y'</th><th>(X'+Y)'</th><th>X'Y</th><th>[..][..]</th><th>X⊕Y'</th><th>F</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 90: F = [(A+B)' ⊕ (A'B')]' [(A+B)(A'⊕B')']</b>
<table class="stack"><thead><tr><th>A</th><th>B</th><th>(A+B)'</th><th>A'B'</th><th>[..⊕..]'</th><th>A+B</th><th>(A'⊕B')'</th><th>[(A+B)(..)']</th><th>F</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td></tr></tbody></table></div>
<div class="box sx"><b>حل تمرين سلايد 91 🔸: F = [(X'⊕Y)(X+Y')] + [(X'Y)'(X+Y')']</b>
<table class="stack"><thead><tr><th>X</th><th>Y</th><th>X'</th><th>Y'</th><th>X'⊕Y</th><th>X+Y'</th><th>(X'⊕Y)(X+Y')</th><th>(X'Y)'</th><th>(X+Y')'</th><th>[(X'Y)'(X+Y')']</th><th>F</th></tr></thead><tbody>
<tr><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
<tr><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>1</td></tr></tbody></table></div>

<h2>12. Logisim <span class="sl">سلايد 92 إلى 94</span></h2>
<p>أداة تصميم دوائر رقمية للتعليم، صممها <b>Carl Burch</b> من <b>Hendrix University</b>.</p>
<table class="stack"><tbody>
<tr><td><b>Toolbar</b></td><td>اختصارات. <b>Poke tool</b> (شكل يد) يغير قيم الـ input pins. <b>Input pin</b> (دائرة خضراء داخل مربع) يرسل إشارة، يبدأ 1-bit. <b>Output pin</b> (دائرة خضراء داخل دائرة) يعرض الخرج، ويتغير مباشرة لو Simulate > Simulate enabled</td></tr>
<tr><td><b>Explorer Pane</b></td><td>قائمة الأسلاك والبوابات والـ multiplexers المتاحة</td></tr>
<tr><td><b>Attribute Table</b></td><td>خصائص المكون، مثل عدد مدخلات البوابة</td></tr>
<tr><td><b>Canvas</b></td><td>مساحة رسم ومحاكاة الدائرة</td></tr></tbody></table>
`,
defs:[
['Number system','طريقة كتابة الأرقام برموز؛ القيمة حسب الرقم والمكان والأساس','5'],
['Base / Radix','عدد الرموز في النظام','5'],
['Decimal','أساس 10: 0 إلى 9','6'],
['Binary','أساس 2: 0 و 1؛ ON=1 و OFF=0','7'],
['Bit','binary digit: صفر أو واحد','7'],
['Octal','أساس 8: 0 إلى 7؛ 3 bits لكل رقم','9'],
['Hexadecimal','أساس 16: 0-9 و A-F؛ 4 bits لكل رقم','11'],
['Double dabble','قسمة متكررة على الأساس وقراءة البواقي من تحت لفوق','13'],
['MSB','Most Significant Bit: آخر باقي في القسمة','19'],
['4-2-1 method','قيم 3 bits للتحويل مع octal','28'],
['8-4-2-1 method','قيم 4 bits للتحويل مع hex','31'],
['Carry','الواحد المنقول لما 1+1 = 10','59'],
['Logic gate','دائرة إلكترونية تحول إشارات الدخل لخرج واحد','63'],
['AND','F = XY؛ 1 بس لما الاثنين 1','67'],
['OR','F = X+Y؛ 1 لما واحد على الأقل 1','68'],
['NOT','F = X\'؛ يعكس القيمة','69'],
['NAND','عكس AND؛ universal','70-71'],
['NOR','عكس OR؛ universal','72-73'],
['Universal gate','بوابة نبني منها AND و OR و NOT: NAND و NOR','70،72'],
['XOR','1 لما المدخلات مختلفة','74-75'],
['XNOR','1 لما المدخلات متشابهة','76-77'],
['Truth table','جدول يوضح الخرج لكل احتمالات المدخلات','84'],
['Logisim','أداة تصميم دوائر من Carl Burch','92']],
quiz:[
['الأساس (radix) لنظام Octal:',['2','8','10','16'],1,'سلايد 9.'],
['كلمة bit اختصار:',['binary item','binary digit','basic integer','byte unit'],1,'سلايد 7.'],
['75 بالعشري = ؟ بالثنائي',['1001011','1011001','1100101','1001101'],0,'سلايد 14.'],
['305 بالعشري = ؟ octal',['461','416','641','305'],0,'سلايد 16.'],
['968 بالعشري = ؟ hex',['3C8','38C','C83','3B8'],0,'سلايد 20.'],
['110011₂ = ؟ عشري',['49','51','53','35'],1,'سلايد 25.'],
['1110011₂ = ؟ octal',['163','731','713','613'],0,'سلايد 29: 001-110-011.'],
['1011011₂ = ؟ hex',['B5','5B','5A','AB'],1,'سلايد 32: 0101-1011.'],
['3F3₁₆ = ؟ عشري',['1011','1013','1003','963'],0,'سلايد 48: 768+240+3.'],
['473₈ = ؟ ثنائي',['100111011','100110111','110111001','100111101'],0,'سلايد 40.'],
['673₈ = ؟ hex',['1BB','1B3','BB1','2BB'],0,'سلايد 44.'],
['85A₁₆ = ؟ octal',['4132','4123','2134','4312'],0,'سلايد 57.'],
['1 + 1 في الجمع الثنائي =',['1','0 والـ carry 1','2','11'],1,'سلايد 59.'],
['101101 + 001111 =',['111100','111010','101100','110100'],0,'سلايد 60.'],
['البوابة اللي تطلع 1 بس لما الاثنين 1:',['OR','AND','XOR','NOR'],1,'سلايد 67.'],
['البوابة اللي تطلع 1 لما المدخلات مختلفة:',['XNOR','XOR','NAND','AND'],1,'سلايد 74.'],
['NAND مع المدخلات 1 و 1 تطلع:',['1','0'],1,'سلايد 71.'],
['البوابات universal هي:',['AND و OR','NAND و NOR','XOR و XNOR','NOT و AND'],1,'سلايد 70 و72.'],
['NOR تطلع 1 بس لما:',['الاثنين 1','الاثنين 0','مختلفين','واحد 1'],1,'سلايد 73.'],
['الدائرة الصغيرة (bubble) عند خرج البوابة تعني:',['AND','OR','NOT','XOR'],2,'سلايد 64 إلى 66.'],
['في رسم الدائرة، الترتيب:',['الجمع قبل الضرب','الأقواس ثم الضرب ثم الجمع','من اليسار لليمين بدون ترتيب','الـ NOT آخر شي'],1,'سلايد 78.'],
['جدول حقيقة لمتغيرين فيه كم صف؟',['2','3','4','8'],2,'سلايد 85.'],
['من صمم Logisim؟',['Michael Porter','Carl Burch','Guido van Rossum','Alan Turing'],1,'سلايد 92.']],
sum:`<h3>Chapter 3: Understanding Data</h3><ul>
<li>A number system's digit value depends on the digit, its position and the base (radix). Decimal base 10; binary base 2 (bit = binary digit, ON=1, OFF=0); octal base 8 (0–7); hexadecimal base 16 (0–9, A–F).</li>
<li>Decimal to any base: repeated division (double dabble), reading remainders bottom to top. Any base to decimal: multiply each digit by base^position and add.</li>
<li>Binary to octal: groups of 3 from the right (4-2-1); binary to hex: groups of 4 (8-4-2-1). Octal and hex convert to each other through binary.</li>
<li>Binary addition: 0+0=0, 0+1=1, 1+1=0 carry 1.</li>
<li>Logic gates: basic AND (XY), OR (X+Y), NOT (X'); universal NAND and NOR; combinational XOR (different inputs give 1) and XNOR (same inputs give 1). Gates are shown by symbols, algebraic notation and truth tables.</li>
<li>Draw circuits using order of operations (parentheses, AND, then OR); write expressions by labelling each gate output; complete truth tables column by column. Logisim is an educational circuit design tool by Carl Burch.</li></ul>`});
