reg('prog',{id:'t02',t:'Topic 2: المتغيرات والتعابير والجمل',en:'Topic 2: Variables, Expressions & Statements',
src:'المصدر: Topic 2 (83 سلايد). بعض السلايدات صور جداول (39 جدول المقارنة، 43 و45 و46 جداول الصواب والخطأ، 59 تمرين). رسمت الجداول من المعروف 🔸. كل نواتج الأمثلة جربتها بنفسي في بايثون.',
body:`
<div class="box key"><b>خريطة الموضوع</b>القيم وأنواعها ← المتغيرات وقواعد التسمية ← العمليات (حسابية، إسناد، مقارنة، منطقية) ← التعابير والجمل ← ترتيب العمليات ← الإدخال والإخراج ← التعليقات ← تمارين.</div>

<h2>1. القيم والأنواع Values and Types <span class="sl">سلايد 2 و3</span></h2>
<p><b>القيمة value أو الثابت constant</b>: من أبسط الأشياء اللي يتعامل معها البرنامج، مثل حرف أو رقم. أمثلة السلايد: <code>1</code>، <code>2.562</code>، <code>True</code>، <code>3+4j</code>، <code>"Hello, UTAS!"</code></p>
<p><b>نوع البيانات data type</b>: يمثل <b>نوع</b> القيمة.</p>
<table class="stack"><thead><tr><th>النوع</th><th>اسمه في بايثون</th><th>الوصف</th><th>أمثلة</th></tr></thead><tbody>
<tr><td>عدد صحيح Integer</td><td><code>int</code></td><td>موجب أو سالب، <b>بدون فواصل عشرية</b>، وطوله غير محدود <span class="sl">سلايد 4</span></td><td><code>2</code>، <code>-56</code>، <code>0</code>، <code>76789999865433331</code></td></tr>
<tr><td>عدد عشري Float</td><td><code>float</code></td><td>أعداد حقيقية <b>بفاصلة عشرية</b>. وممكن بالصيغة العلمية: <code>e</code> أو <code>E</code> تعني أُس 10 <span class="sl">سلايد 5</span></td><td><code>3.5</code>، <code>-0.004</code>، <code>5.6e-6</code> = 5.6×10⁻⁶، <code>6E10</code> = 6×10¹⁰</td></tr>
<tr><td>عدد مركب Complex</td><td><code>complex</code></td><td>بالشكل <code>a + bj</code>: a الجزء الحقيقي، b الجزء التخيلي <span class="sl">سلايد 6</span></td><td><code>4+5j</code>، <code>7j</code>، <code>-7J</code></td></tr>
<tr><td>منطقي Boolean</td><td><code>bool</code></td><td>قيمتين بس: <code>True</code> و <code>False</code>. <b>T و F لازم كابيتال</b> <span class="sl">سلايد 7</span></td><td><code>True</code>، <code>False</code></td></tr>
<tr><td>نص String</td><td><code>str</code></td><td>سلسلة حروف sequence of characters <span class="sl">سلايد 8</span></td><td><code>"Hello"</code>، <code>'Hello'</code></td></tr></tbody></table>

<h3>طرق كتابة النصوص <span class="sl">سلايد 8 و9</span></h3>
<ul><li><b>علامة مفردة</b> <code>'...'</code>: المسافات والتابات تبقى مثل ما هي.</li>
<li><b>علامة مزدوجة</b> <code>"..."</code>: تشتغل <b>نفس</b> المفردة بالضبط.</li>
<li><b>ثلاث علامات</b> <code>'''...'''</code> أو <code>"""..."""</code>: نص <b>متعدد الأسطر</b>، وتقدرون تستخدمون ' و " داخله بحرية.</li></ul>
<pre><code>'''welcome
     to
     UTAS'''</code></pre>

<h3>Escape Sequences (رموز الهروب) <span class="sl">سلايد 10 إلى 12</span></h3>
<p>داخل <code>"..."</code> تقدرون تكتبون <code>'</code> عادي، والعكس. بس لو كتبتوا <code>'What's your name?'</code> بايثون بتنلخبط وين يبدأ النص ووين ينتهي. الحل: <b>backslash</b> <code>\\</code> قبل العلامة:</p>
<pre><code>'What\\'s your name?'</code></pre>
<table class="stack"><thead><tr><th>الرمز</th><th>المعنى</th><th>مثال</th></tr></thead><tbody>
<tr><td><code>\\n</code></td><td>سطر جديد new line</td><td><code>print("Welcome to \\n UTAS")</code> يطلع: Welcome to (سطر) UTAS</td></tr>
<tr><td><code>\\t</code></td><td>مسافة تاب tab</td><td><code>print("Welcome to \\t UTAS")</code> يطلع: Welcome to &nbsp;&nbsp;&nbsp; UTAS</td></tr>
<tr><td><code>\\'</code></td><td>علامة مفردة داخل نص مفرد</td><td><code>'What\\'s'</code></td></tr>
<tr><td><code>\\</code> في آخر السطر</td><td>النص يكمل في السطر الجاي <b>بدون</b> سطر جديد</td><td><span class="sl">سلايد 12</span></td></tr></tbody></table>

<h3>دالة type() <span class="sl">سلايد 13</span></h3>
<p>لو ليس متأكدين من نوع قيمة، المفسر يقولك:</p>
<pre><code>type('Hello, World!')   # str
type(17)                # int
type(8.5)               # float
type(True)              # bool
type('17')              # str   (لأنه بين علامات!)
type("3.2")             # str
type(true)              # NameError: name 'true' is not defined</code></pre>
<div class="box warn"><b>فخ اختبار</b>أي شي بين علامات تنصيص هو <code>str</code> حتى لو شكله رقم. و <code>true</code> بحرف صغير ليس Boolean، بايثون تعتبره اسم متغير ليس موجود فتطلع خطأ.</div>

<div class="box sx"><b>تمرين سلايد 14: شنو الناتج؟</b>
<pre><code>print("A string is \\n a sequence of characters ")</code></pre>
الناتج: سطرين: <code>A string is</code> ثم <code> a sequence of characters</code>.
<pre><code>print('''A string is a sequence
of characters''')</code></pre>
الناتج: سطرين بالضبط مثل ما انكتب.
<pre><code>print('A string is a sequence /
of characters')</code></pre>
🔸 الناتج: <b>SyntaxError</b>، لأن <code>/</code> ليس backslash، والعلامة المفردة ما تسمح بنص على سطرين.</div>
<div class="box sx"><b>تمرين سلايد 15</b>اكتبوا جملة تطبع: <code>A string is a "sequence" of characters</code> باستخدام علامة مزدوجة.<br>🔸 الحل:
<pre><code>print("A string is a \\"sequence\\" of characters")</code></pre>
(أو تستخدمون علامة مفردة من برا: <code>print('A string is a "sequence" of characters')</code>)</div>

<h2>2. المتغيرات Variables <span class="sl">سلايد 16 إلى 24</span></h2>
<ul><li><b>المتغير variable</b> أو <b>identifier</b>: <b>اسم يشير لقيمة</b>.</li>
<li>هو جزء من ذاكرة الكمبيوتر نخزن فيه معلومة.</li>
<li>تخيلوه <b>صندوق عليه ملصق label</b>: الملصق يخليك ترجعون للصندوق بعدين.</li>
<li>قيمته ممكن <b>تتغير</b> (عشان كذا اسمه variable).</li>
<li>في بايثون <b>ما نحتاج declaration</b> (تعريف النوع مسبقًا). <span class="sl">سلايد 18</span></li></ul>
<p><b>جملة الإسناد assignment statement</b> تسوي متغير جديد وتعطيه قيمة: <span class="sl">سلايد 19</span></p>
<pre><code>myName = "Bilal"
myAge = 17
isHappy = True</code></pre>

<h3>قواعد التسمية <span class="sl">سلايد 20 إلى 23</span></h3>
<ol><li>أول حرف: <b>حرف أبجدي أو _</b> (underscore).</li>
<li>الباقي: حروف أو <code>_</code> أو أرقام 0-9.</li>
<li><b>ممنوع</b> رموز خاصة مثل <code>&amp;</code> <code>*</code> <code>#</code> <code>-</code> <code>$</code> <code>+</code>.</li>
<li><b>ممنوع</b> المسافات.</li>
<li><b>ممنوع</b> الكلمات المحجوزة keywords.</li>
<li>الأسماء <b>حساسة لحالة الأحرف case-sensitive</b>: <code>myname</code> غير <code>myName</code>، و <code>python</code> غير <code>Python</code>.</li></ol>
<p><b>الكلمات المحجوزة (35)</b> <span class="sl">سلايد 21</span>:</p>
<pre><code>and     del      from     None     True
as      elif     global   nonlocal try
assert  else     if       not      while
break   except   import   or       with
class   False    in       pass     yield
continue finally is       raise    async
def     for      lambda   return   await</code></pre>
<table class="stack"><thead><tr><th>صحيح ✅ <span class="sl">سلايد 23</span></th><th>غلط ❌</th><th>ليش غلط</th></tr></thead><tbody>
<tr><td><code>I</code></td><td><code>2things</code></td><td>يبدأ برقم</td></tr>
<tr><td><code>name_2_3</code></td><td><code>this is spaced out</code></td><td>فيه مسافات</td></tr>
<tr><td><code>Num</code></td><td><code>my-name</code></td><td>فيه - (رمز)</td></tr>
<tr><td><code>num</code></td><td><code>&gt;a1b2_c3</code></td><td>يبدأ برمز</td></tr>
<tr><td><code>Max1</code></td><td><code>from</code></td><td>كلمة محجوزة</td></tr></tbody></table>
<p>نوع المتغير = نوع القيمة اللي يشير لها: <span class="sl">سلايد 24</span></p>
<pre><code>n = 17
print(n)     # 17
pi = 3.14
print(pi)    # 3.14
type(n)      # int
type(pi)     # float</code></pre>
<div class="box sx"><b>تمرين سلايد 25: الاسم صحيح؟</b> (الأجوبة 🔸 من القواعد)
<table class="stack"><thead><tr><th>الاسم</th><th>الجواب</th></tr></thead><tbody>
<tr><td><code>my_marks</code></td><td>✅ yes</td></tr><tr><td><code>_firstname</code></td><td>✅ yes (يبدأ بـ _)</td></tr><tr><td><code>n1+n2</code></td><td>❌ no (+)</td></tr><tr><td><code>&amp;name</code></td><td>❌ no (&amp;)</td></tr><tr><td><code>lambda</code></td><td>❌ no (keyword)</td></tr><tr><td><code>3rd_row</code></td><td>❌ no (يبدأ برقم)</td></tr><tr><td><code>dollarValue$</code></td><td>❌ no ($)</td></tr><tr><td><code>basic pay</code></td><td>❌ no (مسافة)</td></tr><tr><td><code>gross-pay</code></td><td>❌ no (-)</td></tr><tr><td><code>salary200</code></td><td>✅ yes</td></tr></tbody></table></div>

<h2>3. العمليات Operators <span class="sl">سلايد 26 إلى 46</span></h2>
<p><b>Operators</b>: رموز خاصة تمثل عمليات حسابية مثل + و *. <b>Operands</b>: القيم اللي تنطبق عليها العملية. في <code>2 + 3</code>: الـ 2 و3 operands، والـ + operator، والكل <b>expression</b>. <span class="sl">سلايد 27</span></p>
<p>أنواعها 4: حسابية Arithmetic، إسناد Assignment، مقارنة Comparison/Relational، منطقية Logical. <span class="sl">سلايد 28</span></p>

<h3>أ) العمليات الحسابية <span class="sl">سلايد 29 إلى 35</span></h3>
<table class="stack"><thead><tr><th>العملية</th><th>المعنى</th><th>أمثلة السلايد</th></tr></thead><tbody>
<tr><td><code>+</code></td><td>جمع. ومع النصوص <b>يلصقها concatenate</b></td><td><code>3 + 5</code> ← 8 · <code>'a' + 'b'</code> ← 'ab' · <code>'1' + '3'</code> ← '13'</td></tr>
<tr><td><code>-</code></td><td>طرح. لو ما في رقم أول يعتبره صفر</td><td><code>50 - 24</code> ← 26 · <code>-5.2</code> ← -5.2</td></tr>
<tr><td><code>*</code></td><td>ضرب. ومع النص <b>يكرره</b></td><td><code>2 * 3</code> ← 6 · <code>2 * 3.5</code> ← 7.0 · <code>'a' * 3</code> ← 'aaa'</td></tr>
<tr><td><code>**</code></td><td>أُس power</td><td><code>3**4</code> ← 81 · <code>0.25 ** 3</code> ← 0.015625</td></tr>
<tr><td><code>/</code></td><td>قسمة، والنتيجة <b>دايمًا float</b></td><td><code>10 / 5</code> ← 2.0 · <code>13 / 3</code> ← 4.333… · <code>4 / 2</code> ← 2.0</td></tr>
<tr><td><code>//</code></td><td>قسمة <b>صحيحة floor</b>: تقرب <b>لتحت</b> لأقرب عدد صحيح</td><td><code>13 // 3</code> ← 4 · <code>-13 // 3</code> ← <b>-5</b> · <code>9 // 1.81</code> ← 4.0</td></tr>
<tr><td><code>%</code></td><td><b>باقي</b> القسمة modulus</td><td><code>75 % 9</code> ← 3 · <code>13 % 3</code> ← 1 · <code>25.5 % 2.25</code> ← 0.75</td></tr></tbody></table>
<div class="box ex"><b>شرح الأمثلة الصعبة 🔸</b>
<b>-13 // 3 = -5</b> ليش؟ -13 ÷ 3 = -4.33، والتقريب <b>لتحت</b> (للأصغر) يعطي -5 ليس -4.<br>
<b>75 % 9 = 3</b> لأن 9 × 8 = 72، والباقي 75 − 72 = 3.<br>
<b>9 // 1.81 = 4.0</b> لأن 1.81 × 4 = 7.24 و × 5 = 9.05 أكبر من 9، والنتيجة float لأن فيه رقم عشري.<br>
<b>'1' + '3' = '13'</b> لأنها نصوص، فتنلصق ما تنجمع.</div>
<div class="box ex"><b>استخدام مهم لـ % 🔸</b><code>n % 2 == 0</code> يعني الرقم زوجي. بتحتاجينه كثير في Topic 3 و4.</div>

<h3>ب) عمليات الإسناد <span class="sl">سلايد 36 و37</span></h3>
<pre><code>a = 5                  # من اليمين لليسار
n = 20
num = n + 10           # num = 30
x = y = z = 10         # نفس القيمة لكذا متغير
x, y, z = 10, "hai", 3.5   # قيم مختلفة لكذا متغير</code></pre>
<table class="stack"><thead><tr><th>المختصر</th><th>يعادل</th></tr></thead><tbody>
<tr><td><code>num += 10</code></td><td><code>num = num + 10</code></td></tr>
<tr><td><code>num -= 10</code></td><td><code>num = num - 10</code></td></tr>
<tr><td><code>num *= 2</code></td><td><code>num = num * 2</code></td></tr>
<tr><td><code>num /= 2</code></td><td><code>num = num / 2</code></td></tr>
<tr><td><code>num //= 2</code></td><td><code>num = num // 2</code></td></tr>
<tr><td><code>num %= 2</code></td><td><code>num = num % 2</code></td></tr>
<tr><td><code>num **= 3</code></td><td><code>num = num ** 3</code></td></tr></tbody></table>
<p>العملية الحسابية تصير <b>أول</b>، بعدين الإسناد.</p>

<h3>ج) عمليات المقارنة <span class="sl">سلايد 38 إلى 41</span></h3>
<p>كلها ترجع <code>True</code> أو <code>False</code>.</p>
<table class="stack"><thead><tr><th>الرمز</th><th>المعنى</th></tr></thead><tbody>
<tr><td><code>&gt;</code></td><td>أكبر من</td></tr><tr><td><code>&lt;</code></td><td>أصغر من</td></tr><tr><td><code>&gt;=</code></td><td>أكبر من أو يساوي</td></tr><tr><td><code>&lt;=</code></td><td>أصغر من أو يساوي</td></tr><tr><td><code>==</code></td><td><b>يساوي</b> (مقارنة)</td></tr><tr><td><code>!=</code></td><td>ما يساوي</td></tr></tbody></table>
<pre><code>5 &lt; 3        # False
3 &lt; 5 &lt; 7    # True  (بايثون تسمح بالسلسلة)
x = 'str'
y = 'stR'
x == y       # False  (حساسة للأحرف)
2 != 3       # True</code></pre>
<div class="box warn"><b>أكثر غلط شائع</b><code>=</code> إسناد (حطوا القيمة). <code>==</code> مقارنة (هل يساوي؟).</div>

<h3>د) العمليات المنطقية <span class="sl">سلايد 42 إلى 46</span></h3>
<p>الـ operands تعابير، والنتيجة Boolean.</p>
<table class="stack"><thead><tr><th>A</th><th>B</th><th>A and B</th><th>A or B</th><th>not A</th></tr></thead><tbody>
<tr><td>True</td><td>True</td><td>True</td><td>True</td><td>False</td></tr>
<tr><td>True</td><td>False</td><td>False</td><td>True</td><td>False</td></tr>
<tr><td>False</td><td>True</td><td>False</td><td>True</td><td>True</td></tr>
<tr><td>False</td><td>False</td><td>False</td><td>False</td><td>True</td></tr></tbody></table>
<ul><li><b>and</b>: True لو <b>الاثنين</b> True. <span class="sl">سلايد 43</span></li><li><b>or</b>: True لو <b>واحد على الأقل</b> True. <span class="sl">سلايد 45</span></li><li><b>not</b>: يعكس. <span class="sl">سلايد 46</span></li></ul>
<div class="box key"><b>Short-circuit evaluation (التقييم المختصر)</b> <span class="sl">سلايد 44</span><br>في <code>A and B</code> لو A = False، بايثون <b>ما تقيّم B أصلًا</b>، لأنها عرفت إن النتيجة False مهما كانت B.<br>🔸 ونفس الشي في <code>or</code>: لو A = True ما تشوف B.</div>

<h2>4. التعابير والجمل <span class="sl">سلايد 47 إلى 50</span></h2>
<table class="stack"><thead><tr><th></th><th>Expression تعبير</th><th>Statement جملة</th></tr></thead><tbody>
<tr><td>التعريف</td><td>مزيج من قيم ومتغيرات وعمليات</td><td>وحدة كود يقدر المفسر <b>ينفذها</b></td></tr>
<tr><td>أمثلة</td><td><code>17</code>، <code>x</code>، <code>x + 17</code></td><td><code>print(x)</code>، <code>x = 2</code></td></tr>
<tr><td>في الوضع التفاعلي</td><td>المفسر <b>يقيّمه</b> ويعرض النتيجة: <code>1 + 1</code> ← 2</td><td>ينفذها ويعرض النتيجة <b>لو فيه</b></td></tr></tbody></table>
<p>نوعين جمل شفناها: <b>print</b> (تطلع ناتج على الشاشة) و<b>assignment</b> (<b>ما تطلع</b> أي ناتج). السكربت عادة سلسلة جمل، والنتائج تطلع وحدة وحدة: <span class="sl">سلايد 49</span></p>
<pre><code>print(1)
x = 2
print(x)
# الناتج:
# 1
# 2</code></pre>
<div class="box sx"><b>تمرين سلايد 50 مع الشرح</b>
<pre><code>3 * "python"     # 'pythonpythonpython'
3 * "3"          # '333'   (نص يتكرر، ليس 9!)
A, B = 11/5, 11%5
print(A)         # 2.2
print(B)         # 1
a = 7
a += 4           # a صار 11 (الإسناد ما يطبع شي، بس قيمة a = 11)
A, B = 10/3, 10//3
print(A)         # 3.3333333333333335
print(B)         # 3</code></pre></div>

<h2>5. ترتيب العمليات Order of Operations <span class="sl">سلايد 51 إلى 58</span></h2>
<p>لو فيه أكثر من عملية، الترتيب حسب <b>الأولوية precedence</b>، وبايثون تتبع الرياضيات. احفظوا <b>PEMDAS</b>:</p>
<table class="stack"><thead><tr><th>الحرف</th><th>العملية</th><th>الأولوية</th></tr></thead><tbody>
<tr><td><b>P</b></td><td>Parentheses الأقواس <code>()</code></td><td>الأعلى، وتقدرون تجبرون الترتيب فيها</td></tr>
<tr><td><b>E</b></td><td>Exponentiation الأس <code>**</code></td><td>ثانية</td></tr>
<tr><td><b>M D</b></td><td>Multiplication و Division <code>* / // %</code></td><td>ثالثة (نفس المستوى)</td></tr>
<tr><td><b>A S</b></td><td>Addition و Subtraction <code>+ -</code></td><td>رابعة (نفس المستوى)</td></tr></tbody></table>
<p>العمليات <b>بنفس الأولوية</b> تنحسب من <b>اليسار لليمين</b>. <span class="sl">سلايد 52</span></p>
<div class="box sx"><b>أمثلة السلايدات خطوة بخطوة</b>
<pre><code>2 * (3-1)        → 2 * 2 → 4
(1+1)**(5-2)     → 2 ** 3 → 8
10 % 3 * 4 + 5 * 2
                 → 1 * 4 + 5 * 2      (% أول لأنها يسار)
                 → 4 + 10
                 → 14
2**1+1   → 2 + 1 → 3   (ليس 4)
3*1**3   → 3 * 1 → 3   (ليس 27)
2*3-1    → 6 - 1 → 5   (ليس 4)
6+4/2    → 6 + 2.0 → 8.0  (ليس 5)</code></pre></div>
<div class="box ex"><b>تعليق 🔸</b>السلايد كاتب <code>6+4/2</code> = 8، بس فعليًا بايثون تطبع <b>8.0</b> لأن <code>/</code> دايمًا تعطي float.</div>
<div class="box sx"><b>سلايد 57 و58: مقارنات ومنطق مع A, B, C = 10, 20, 30</b>
<pre><code>a > b               # Error (a صغيرة ليس معرفة)
A > B               # False
A &lt; C               # True
B != C              # True
A + 20 > B          # True   (30 > 20)
A + 20 == C         # True
B != C - 10         # False  (20 != 20)
A > B and B &lt; C     # False and True → False
A > B or B &lt; C      # False or True  → True
A &lt; B and B &lt; C     # True
A == 10 and B != 20         # True and False → False
A == 10 and not B != 20     # True and True  → True</code></pre>
🔸 لاحظوا: العمليات الحسابية أول، بعدين المقارنة، بعدين <code>not</code>، بعدين <code>and</code>، بعدين <code>or</code>.</div>

<h2>6. الإدخال والإخراج Input / Output <span class="sl">سلايد 60 إلى 77</span></h2>
<h3>input() <span class="sl">سلايد 61 إلى 65</span></h3>
<pre><code>variable = input(prompt)</code></pre>
<ul><li><b>prompt</b>: رسالة تقول للمستخدم شنو يدخل، و<b>اختيارية</b>.</li><li>اللي ينكتب من الكيبورد ينحط في المتغير اللي على اليسار.</li><li><b>كل إدخال ينقبل كـ string</b>، ولازم نحوله لو نبي رقم.</li></ul>
<table class="stack"><thead><tr><th>الدالة</th><th>تحول إلى</th></tr></thead><tbody><tr><td><code>int(X)</code></td><td>عدد صحيح</td></tr><tr><td><code>float(X)</code></td><td>عدد عشري</td></tr></tbody></table>
<div class="box sx"><b>المثال الأهم (سلايد 68 إلى 73)</b>
<pre><code>num1 = input("Enter a number : ")        # دخلنا 10 → "10"
num2 = input("Enter another number : ")  # دخلنا 20 → "20"
result = num1 + num2
print(result)      # 1020   ← لصق نصوص!</code></pre>
<pre><code>num1 = int(input("Enter a number : "))        # 10
num2 = int(input("Enter another number : "))  # 20
result = num1 + num2
print(result)      # 30 ✓</code></pre>
<pre><code>num1 = float(input("Enter a number : "))        # 5.2
num2 = float(input("Enter another number : "))  # 8.3
print(num1 + num2)  # 13.5</code></pre></div>

<h3>print() <span class="sl">سلايد 66 إلى 77</span></h3>
<p>الصيغة: <code>print(*objects)</code>. النجمة تعني ممكن أكثر من شي.</p>
<pre><code>Name = input("Enter your name : ")   # Hilal
print("Hello " + Name + "!")         # Hello Hilal!

name = input("Enter your name : ")   # Hilal
age = input("Enter your age :")      # 21
print("Hello", name, "! Your age is", age, "years")
# Hello Hilal ! Your age is 21 years   ← الفاصلة تحط مسافة بين القيم</code></pre>
<p><b>الإخراج المنسق formatted output (f-string)</b> <span class="sl">سلايد 75</span>: حطوا <code>f</code> قبل النص، والمتغيرات بين <code>{}</code>:</p>
<pre><code>print(f"Hello {name} ! Your age is {age} years")</code></pre>
<p><b>الطباعة على نفس السطر</b> <span class="sl">سلايد 76 و77</span>: <code>print()</code> افتراضيًا تنتهي بـ <code>end='\\n'</code> (سطر جديد). تقدرون تغيرونها:</p>
<pre><code>print("Hello", end='\\n')    # Hello
print("World")              # World   (سطرين)

print("Hello", end=' ')
print("World")              # Hello World

print("Hello", end=' / ')
print("World")              # Hello / World</code></pre>

<h2>7. التعليقات Comments <span class="sl">سلايد 78 و79</span></h2>
<p>ملاحظات بلغة طبيعية تشرح البرنامج، تبدأ بـ <code>#</code>، وكل شي من <code>#</code> لآخر السطر <b>ينتجاهل</b>. أفيد شي فيها إنها تشرح <b>ليش</b> ليس بس شنو.</p>
<pre><code># compute the percentage of the hour that has elapsed
percentage = (minute * 100) / 60
percentage = (minute * 100) / 60    # percentage of an hour</code></pre>

<h2>8. تمارين السلايدات مع الحل 🔸 <span class="sl">سلايد 80 إلى 82</span></h2>
<div class="box sx"><b>مساحة الدائرة</b>
<pre><code>radius = float(input("Enter radius: "))
Pi = 3.14
Area = Pi * radius * radius
print("Area =", Area)
# لو دخلنا 2 → Area = 12.56</code></pre></div>
<div class="box sx"><b>آلة حاسبة</b>
<pre><code>n1 = float(input("Enter first number: "))
n2 = float(input("Enter second number: "))
print("Sum =", n1 + n2)
print("Difference =", n1 - n2)
print("Product =", n1 * n2)
print("Division =", n1 / n2)</code></pre></div>
<div class="box sx"><b>تحويل الوزن</b>
<pre><code>gram = float(input("Enter weight in grams: "))
Kilogram = gram / 1000
Centigram = gram * 100
print(f"{gram} grams = {Kilogram} kg and {Centigram} cg")
# 2500 → 2500.0 grams = 2.5 kg and 250000.0 cg</code></pre></div>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الأنواع الخمسة و type()، قواعد أسماء المتغيرات (يطلع سؤال valid/invalid أكيد)، نواتج <code>/ // % **</code> خصوصًا مع السالب، + و * مع النصوص، += وأخواتها، الفرق بين = و ==، and/or/not و short-circuit، PEMDAS، input يرجع string و int()/float()، f-string و end.</div>
`,
defs:[
['Value / Constant','قيمة أساسية مثل رقم أو حرف','2'],
['Data type','نوع القيمة','3'],
['int','عدد صحيح بدون فاصلة، طوله غير محدود','4'],
['float','عدد بفاصلة عشرية، ويقبل e للأس','5'],
['complex','عدد مركب a + bj','6'],
['bool','True أو False بحرف كبير','7'],
['str','نص: سلسلة حروف بين علامات','8'],
['Triple quotes','نص متعدد الأسطر','9'],
['Escape sequence','رمز يبدأ بـ \\ مثل \\n و \\t و \\\'','10،11'],
['type()','ترجع نوع القيمة','13'],
['Variable / Identifier','اسم يشير لقيمة، مثل صندوق عليه ملصق','17'],
['Assignment statement','جملة تسوي متغير وتعطيه قيمة بـ =','19'],
['Keyword','كلمة محجوزة (35) ما تصير اسم متغير','21'],
['Case-sensitive','الحروف الكبيرة غير الصغيرة','22'],
['Operator / Operand','رمز العملية / القيم اللي تنطبق عليها','27'],
['Concatenate','لصق نصين بـ +','29'],
['// Floor division','قسمة مع التقريب لتحت','34'],
['% Modulus','باقي القسمة','35'],
['** Power','الأس','32'],
['+= ...','عملية ثم إسناد للمتغير نفسه','37'],
['== / !=','يساوي / ما يساوي','38'],
['and / or / not','الاثنين / واحد على الأقل / عكس','43-46'],
['Short-circuit evaluation','ما يقيم الطرف الثاني لو النتيجة معروفة من الأول','44'],
['Expression','مزيج قيم ومتغيرات وعمليات','48'],
['Statement','وحدة كود ينفذها المفسر','49'],
['PEMDAS','أقواس، أس، ضرب وقسمة، جمع وطرح، ونفس المستوى من اليسار','51'],
['input()','تاخذ إدخال من المستخدم كـ string','61'],
['int() / float()','تحويل لعدد صحيح / عشري','65'],
['f-string','print(f"... {var} ...")','75'],
['end','باراميتر في print يحدد نهاية السطر، افتراضيًا \\n','77'],
['Comment','# ملاحظة يتجاهلها المفسر','79']],
quiz:[
['type("3.2") يرجع:',['float','str','int','Error'],1,'أي شي بين علامات نص.'],
['أي اسم متغير صحيح؟',['2things','my-name','_total1','from'],2,'يبدأ بـ _ وما فيه رموز.'],
['أي اسم غلط؟',['salary200','Max1','basic pay','name_2_3'],2,'فيه مسافة.'],
['ناتج 13 // 3:',['4.33','4','5','1'],1,'قسمة صحيحة لتحت.'],
['ناتج -13 // 3:',['-4','-5','-4.33','4'],1,'التقريب لتحت = للأصغر.'],
['ناتج 75 % 9:',['8','3','8.33','0'],1,'72 + 3.'],
['ناتج \'1\' + \'3\':',['4','\'13\'','Error','\'4\''],1,'لصق نصوص.'],
['ناتج 3 * "3":',['9','\'333\'','Error','\'9\''],1,'النص يتكرر.'],
['ناتج 10 / 5:',['2','2.0','5','0'],1,'/ دايمًا float.'],
['ناتج 10 % 3 * 4 + 5 * 2:',['14','22','6','16'],0,'1*4 + 10.'],
['ناتج 2**1+1:',['4','3','2','5'],1,'الأس قبل الجمع.'],
['x = 5 ثم x *= 3 ثم x -= 1. قيمة x:',['15','14','16','4'],1,'5×3 = 15، ناقص 1 = 14.'],
['A, B, C = 10, 20, 30. قيمة A == 10 and not B != 20:',['True','False','Error','None'],0,'True and True.'],
['في A and B لو A = False:',['بايثون تقيم B','بايثون ما تقيم B','Error','النتيجة True'],1,'short-circuit.'],
['num1 = input() ودخلنا 10، num2 = input() ودخلنا 20. print(num1 + num2):',['30','1020','Error','10 20'],1,'input يرجع نص.'],
['شنو يطبع؟<pre><code>print("A", end=" / ")\nprint("B")</code></pre>',['A\nB','A / B','A B','A/B/'],1,'end غيّر نهاية السطر.'],
['كم كلمة محجوزة في بايثون حسب السلايد؟',['30','33','35','40'],2,'سلايد 21.'],
['type(true) بحرف صغير:',['bool','str','NameError','True'],2,'true ليس معرفة.']],
sum:`<h3>Topic 2: Variables, Expressions & Statements</h3><ul>
<li>Values and types: int, float (incl. 5.6e-6), complex (a+bj), bool (True/False, capitalised), str (single, double or triple quotes for multi-line). Escape sequences: \\' , \\n, \\t; trailing \\ continues a line. type() tells the type; anything in quotes is str.</li>
<li>Variables (identifiers) are named labels for values; no declaration needed; created by assignment. Rules: start with a letter or _, then letters/digits/_, no symbols or spaces, not one of the 35 keywords; case-sensitive.</li>
<li>Operators: arithmetic (+ also concatenates strings, * repeats strings, ** power, / always float, // floor division rounding down e.g. -13//3 = -5, % remainder), assignment (=, multiple assignment, +=, -=, *=, /=, //=, %=, **=), comparison (>, <, >=, <=, ==, !=) returning True/False, logical (and, or, not) with short-circuit evaluation.</li>
<li>An expression combines values, variables and operators and is evaluated; a statement is executed (print produces output, assignment does not).</li>
<li>Order of operations: PEMDAS; same precedence evaluated left to right.</li>
<li>input(prompt) always returns a string; convert with int() or float() ("10"+"20" = "1020"). print(*objects) separates with spaces; f-strings print(f"...{var}..."); end= changes the default '\\n'.</li>
<li>Comments start with # and are ignored; best used to explain why.</li></ul>`});
