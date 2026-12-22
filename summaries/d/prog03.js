reg('prog',{id:'t03',t:'Topic 3: التنفيذ الشرطي (if)',en:'Topic 3: Conditional Execution',
src:'المصدر: Topic 3 (50 سلايد). أكواد أغلب الأمثلة في السلايدات صور، فكتبت حلولها بنفسي 🔸 وجربتها في بايثون.',
body:`
<div class="box key"><b>الأشكال الأربعة</b> <span class="sl">سلايد 2</span>
<table class="stack"><thead><tr><th>الشكل</th><th>الكلمات</th><th>كم احتمال</th></tr></thead><tbody>
<tr><td>Conditional execution</td><td><code>if</code></td><td>نسوي أو ما نسوي</td></tr>
<tr><td>Alternative execution</td><td><code>if ... else</code></td><td>احتمالين</td></tr>
<tr><td>Chained conditionals</td><td><code>if ... elif ... else</code></td><td>أكثر من احتمالين</td></tr>
<tr><td>Nested conditionals</td><td><code>if</code> داخل <code>if</code></td><td>شرط داخل شرط</td></tr></tbody></table></div>

<h2>1. التنفيذ الشرطي Conditional Execution <span class="sl">سلايد 3 إلى 18</span></h2>
<p>نفحص شرط، وبعدين <b>ننفذ أو نتجاوز</b> مجموعة جمل. هي <b>جملة اتخاذ قرار decision-making</b> تفحص منطقيًا إذا الشرط True أو False، وتتحكم في <b>مسار التنفيذ flow of execution</b>. الجمل تتنفذ <b>بس لو الشرط True</b>.</p>
<div class="box sx"><b>مثال السلايد 4</b>الشرط: الجو حلو. لو حلو ← نروح البحر. لو ليس حلو ← ما نروح.</div>
<h3>الصيغة <span class="sl">سلايد 6 إلى 8</span></h3>
<pre><code>if condition :
    statements</code></pre>
<ul><li>الـ Boolean expression بعد <code>if</code> اسمه <b>الشرط condition</b>.</li>
<li>ننهي سطر if بـ <b>نقطتين <code>:</code></b>.</li>
<li>الجمل اللي تتنفذ لو True لازم تكون <b>مزاحة indented</b> (بالـ Tab).</li>
<li>الشرط نكتبه بعمليات <b>المقارنة</b> (<code>== != &lt; &lt;= &gt; &gt;=</code>) و<b>المنطقية</b> (and, or, not).</li></ul>
<div class="box warn"><b>أهم قاعدتين</b>نسيان <code>:</code> = SyntaxError. ونسيان الإزاحة = IndentationError.</div>
<div class="box sx"><b>مثال السلايد 9 و10: x موجب؟</b>
السؤال 1: شنو الشرط؟ x موجب ← <code>x > 0</code>. السؤال 2: شنو يصير لو True؟ نطبع.
<pre><code>x = 10
if x > 0:
    print("x is positive")
# x is positive</code></pre>
لو x = -3 ما يطلع شي، لأن الجملة <b>تتجاوز skipped</b>.</div>
<div class="box sx"><b>أمثلة وتمارين سلايد 11 إلى 15 🔸</b>
<pre><code># الرقم سالب؟
x = int(input("Enter a number: "))
if x &lt; 0:
    print("x is negative")

# x أصغر من y؟
x = 5
y = 8
if x &lt; y:
    print("x is small")

# الرقمين متساويين؟  (سلايد 13)
a = int(input("First number: "))
b = int(input("Second number: "))
if a == b:
    print("The two numbers are the same")</code></pre></div>
<h3>أكثر من جملة في الـ if <span class="sl">سلايد 14 و16</span></h3>
<p>كل الجمل اللي <b>بنفس مستوى الإزاحة</b> تعتبر من نفس البلوك (<b>if-block</b>). والجملة اللي <b>بدون إزاحة</b> بعد البلوك تتنفذ <b>دايمًا</b>.</p>
<pre><code>n = int(input("Enter an integer: "))
if n > 1000:
    print("Big number")          # داخل البلوك
    print("More than 1000")      # داخل البلوك
print("Done")                    # برا البلوك: يطلع دايمًا</code></pre>
<div class="box sx"><b>تمارين سلايد 15 و17 و18 مع الحل 🔸</b>
<pre><code># قسمة بشرط إن الثاني ليس صفر
a = float(input("First number: "))
b = float(input("Second number: "))
if b != 0:
    print("Division =", a / b)

# درجة الكويز من 10
score = float(input("Your Quiz 1 score out of 10: "))
if score >= 7.5:
    print("congratulation on your good score")
print("thank you for sharing your score")

# وزن الشنطة
weight = float(input("Luggage weight: "))
if weight > 50:
    print("Warning: you will pay extra 25$ for your luggage")
print("Thank you for your business")</code></pre></div>

<h2>2. التنفيذ البديل Alternative Execution <span class="sl">سلايد 19 إلى 30</span></h2>
<p>فيه <b>احتمالين</b>، والشرط يحدد أي واحد يتنفذ: جزء لو True، وجزء لو False.</p>
<pre><code>if condition:
    True part statements
else:
    False part statements</code></pre>
<p><code>else</code> <b>ما لها شرط</b>، وتنتهي بـ <code>:</code>، والأسطر بعد if و else مزاحة.</p>
<div class="box sx"><b>مثال السلايد 22 و23: زوجي أو فردي</b>
<pre><code>x = 7
if x % 2 == 0:
    print("x is even")
else:
    print("x is odd")
# x is odd</code></pre>
الفكرة: باقي القسمة على 2 = صفر يعني زوجي.</div>
<div class="box sx"><b>أمثلة سلايد 24 إلى 26 🔸</b>
<pre><code># رقم من خانة وحدة أو أكثر؟ (سلايد 24)
n = int(input("Enter a number: "))
if n &lt; 10:
    print("Single digit")
else:
    print("Two digits or more")

# أكبر من 50 أو أقل؟ (سلايد 26)
n = int(input("Enter a number: "))
if n > 50:
    print("Greater than 50")
else:
    print("Less than 50")</code></pre></div>

<h3>الشرط في سطر واحد (Conditional expression) <span class="sl">سلايد 27 إلى 30</span></h3>
<p>ليس هيكل تحكم، هو أشبه بـ <b>operator</b> يعطي قيمة. الشرط يتقيم أول: لو True تكون القيمة expr1، لو False تكون expr2.</p>
<pre><code>expr1 if condition else expr2</code></pre>
<div class="box sx"><b>مثال السلايد 28</b>
<pre><code>x = 10
Result = 100 if x >= 10 else 200
print(Result)
# 100</code></pre></div>
<div class="box sx"><b>سلايد 29 و30 🔸</b>
<pre><code>raining = True
print("Let's go to the beach" if raining else "Let's go to the library")

age = int(input("Enter your age: "))
print("Minor" if age &lt; 21 else "Adult")</code></pre>
🔸 ملاحظة: السلايد 29 يقول لو تمطر نروح البحر. كتبته مثل ما هو.</div>

<h2>3. الشروط المتسلسلة Chained Conditionals <span class="sl">سلايد 31 إلى 38</span></h2>
<p>لما يكون فيه <b>أكثر من احتمالين</b> ونحتاج نفحص أكثر من شرط. نستخدم <code>elif</code> (اختصار else if).</p>
<pre><code>if condition1:
    statements 1
elif condition2:
    statements 2
elif condition3:
    statements 3
else:
    statements n</code></pre>
<ul><li>نقدر نحط <b>أي عدد</b> من elif.</li><li><b>else اختيارية</b>.</li><li>🔸 بايثون تفحص من فوق لتحت، وأول شرط True ينفذ بلوكه و<b>توقف</b> (الباقي ما ينفحص).</li></ul>
<div class="box sx"><b>مثال السلايد 34: مقارنة x و y</b>
<pre><code>x = 5
y = 9
if x &lt; y:
    print("x is less than y")
elif x > y:
    print("x is greater than y")
else:
    print("x and y are equal")
# x is less than y</code></pre></div>
<div class="box sx"><b>سلايد 36 و37: أكبر رقم من ثلاثة 🔸</b>
<pre><code>a = int(input("a: "))
b = int(input("b: "))
c = int(input("c: "))
if a >= b and a >= c:
    print("Largest is", a)
elif b >= a and b >= c:
    print("Largest is", b)
else:
    print("Largest is", c)</code></pre></div>
<div class="box sx"><b>سلايد 38: الدرجة بالحروف 🔸</b>
<pre><code>mark = int(input("Enter your mark: "))
if mark >= 90:
    print("A")
elif mark >= 80:
    print("B")
elif mark >= 70:
    print("C")
elif mark >= 60:
    print("D")
else:
    print("F")</code></pre>
ليش ما نكتب <code>mark >= 80 and mark &lt;= 89</code>؟ لأن لو وصلنا لـ elif الثاني معناه أصلًا الشرط الأول False (يعني أقل من 90).</div>
<div class="box warn"><b>فخ</b>لو عكستوا الترتيب وبديتوا بـ <code>if mark >= 60</code>، درجة 95 بتطلع D! لأن أول شرط True يوقف كل شي.</div>

<h2>4. الشروط المتداخلة Nested Conditions <span class="sl">سلايد 39 إلى 48</span></h2>
<p>نكتب if…else كامل <b>داخل</b> if…else ثاني. اسمه <b>nesting</b> والجملة <b>nested if</b>. ونقدر نحط if…elif…else داخل if…elif…else.</p>
<pre><code>if condition1:
    if condition2:
        statements 1
    else:
        statements 2
else:
    statements 3</code></pre>
<div class="box sx"><b>مثال السلايد 42 و43 (مخطط): x و y</b>
<pre><code>if x == y:
    print("equal")
else:
    if x &lt; y:
        print("less")
    else:
        print("greater")</code></pre>
نفس نتيجة مثال elif، بس بالتداخل.</div>
<div class="box sx"><b>سلايد 45: موجب ومن خانة وحدة؟ 🔸</b>
<pre><code>n = int(input("Enter a number: "))
if n > 0:
    print("Positive")
    if n &lt; 10:
        print("Single digit")</code></pre></div>
<div class="box sx"><b>سلايد 46: الألعاب 🔸</b>
<pre><code>n = int(input("Enter a number: "))
if n &lt;= 15:
    if n == 10:
        print("play football")
    else:
        print("play basketball")
else:
    print("Don't play game")</code></pre></div>
<div class="box sx"><b>سلايد 47: مقاس القميص 🔸</b>
<pre><code>height = float(input("Height: "))
weight = float(input("Weight: "))
ratio = height / weight
if ratio > 5:
    if ratio > 20:
        print("Size XXL")
    else:
        print("Size L")
else:
    if ratio > 3:
        print("Size M")
    else:
        print("Size S")</code></pre></div>
<div class="box sx"><b>سلايد 49: حاسبة الضريبة 🔸</b>
<pre><code>name = input("Employee name: ")
rate = float(input("Rate per day: "))
days = int(input("Number of days: "))
salary = rate * days
if salary &lt;= 500:
    tax = salary * 0.05
elif salary &lt;= 1000:
    tax = salary * 0.10
else:
    tax = salary * 0.15
print(f"{name}: salary = {salary}, tax = {tax}")
# rate 30 و days 20 → salary = 600.0, tax = 60.0</code></pre></div>

<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الصيغ الأربع بالنقطتين والإزاحة، الجملة بدون إزاحة تتنفذ دايمًا، زوجي/فردي بـ %، الشرط في سطر واحد، elif وإن أول True يوقف، ترتيب شروط الدرجات، وتتبع nested if. توقعوا أسئلة "شنو الناتج؟" وأسئلة "اكتبوا برنامج".</div>
`,
defs:[
['Conditional execution','نفحص شرط وننفذ أو نتجاوز جمل','3'],
['Decision-making statement','جملة تتخذ قرار حسب True/False','3،6'],
['Flow of execution','ترتيب تنفيذ الجمل','5'],
['Condition','الـ Boolean expression بعد if','6'],
['Colon :','ينهي سطر if و elif و else','6،21'],
['Indentation','إزاحة الجمل داخل البلوك','6'],
['if-block','كل الجمل بنفس الإزاحة تحت if','14'],
['Alternative execution','if...else: احتمالين','20'],
['Conditional expression','expr1 if condition else expr2 في سطر واحد','27'],
['Chained conditionals','if...elif...else لأكثر من احتمالين','32'],
['elif','بديل else if، أي عدد منها','33'],
['Nested if','if داخل if','40']],
quiz:[
['شنو يطبع؟<pre><code>x = -3\nif x > 0:\n    print("A")\nprint("B")</code></pre>',['A B','B','A','ولا شي'],1,'الشرط False، و print("B") برا البلوك.'],
['شنو الناقص في: if x > 5 print(x)',['الأقواس','النقطتين : والإزاحة','كلمة then','end'],1,'سلايد 6.'],
['أي شرط يفحص إن x زوجي؟',['x / 2 == 0','x % 2 == 0','x // 2 == 1','x % 2 == 1'],1,'باقي القسمة صفر.'],
['شنو يطبع؟<pre><code>x = 10\nR = 100 if x >= 10 else 200\nprint(R)</code></pre>',['200','100','True','10'],1,'سلايد 28.'],
['شنو يطبع لو mark = 85؟<pre><code>if mark >= 90: print("A")\nelif mark >= 80: print("B")\nelif mark >= 70: print("C")\nelse: print("F")</code></pre>',['A','B','B ثم C','C'],1,'أول True يوقف.'],
['شنو يطبع لو mark = 95؟<pre><code>if mark >= 60: print("D")\nelif mark >= 90: print("A")</code></pre>',['A','D','D ثم A','ولا شي'],1,'الترتيب غلط، أول شرط True.'],
['else في if...elif...else:',['إلزامية','اختيارية','لازم لها شرط','تجي قبل elif'],1,'سلايد 33.'],
['كم elif نقدر نكتب؟',['وحدة','اثنتين','أي عدد','ثلاث'],2,'سلايد 33.'],
['شنو يطبع لو n = 10؟<pre><code>if n &lt;= 15:\n    if n == 10: print("football")\n    else: print("basketball")\nelse: print("no game")</code></pre>',['basketball','football','no game','football basketball'],1,'سلايد 46.'],
['ratio = 4 في برنامج المقاس:',['XXL','L','M','S'],2,'4 ليس أكبر من 5، وأكبر من 3.'],
['الجملة اللي بعد البلوك وبدون إزاحة:',['ما تتنفذ','تتنفذ لو True بس','تتنفذ دايمًا','Error'],2,'سلايد 16.']],
sum:`<h3>Topic 3: Conditional Execution</h3><ul>
<li>Conditional execution checks a Boolean condition and executes or skips statements; it controls the flow of execution.</li>
<li>Syntax: if condition: followed by indented statements; conditions use comparison and logical operators. All statements at the same indentation form the if-block; an unindented statement after it always runs.</li>
<li>Alternative execution: if … else (two possibilities), e.g. even/odd with x % 2 == 0.</li>
<li>Conditional expression (one line): expr1 if condition else expr2, e.g. Result = 100 if x >= 10 else 200.</li>
<li>Chained conditionals: if … elif … elif … else; any number of elif; else optional; first true branch runs (e.g., letter grades A/B/C/D/F, largest of three).</li>
<li>Nested conditionals: an if … else inside another if … else (e.g., equal/less/greater, shirt size, tax calculator 5% / 10% / 15%).</li></ul>`});
