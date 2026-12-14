reg('prog',{id:'t04',t:'Topic 4: التكرار (Loops)',en:'Topic 4: Iteration',
src:'المصدر: Topic 4 (55 سلايد). أغلب الأكواد صور، قرأتها من السلايدات وجربت كل ناتج في بايثون. حلول التمارين اللي ما لها حل في السلايدات مكتوبة مني 🔸.',
body:`
<h2>1. شنو هو التكرار؟ <span class="sl">سلايد 2</span></h2>
<p><b>Iteration</b> = تنفيذ مجموعة جمل <b>أكثر من مرة</b>. بدل ما نكتب print عشر مرات، نكتبها مرة وحدة داخل loop.</p>
<table class="stack"><thead><tr><th></th><th>Definite iteration</th><th>Indefinite iteration</th></tr></thead><tbody>
<tr><td>المعنى</td><td>عدد المرات <b>معروف مسبقًا</b></td><td>يكرر <b>لين يتحقق شرط</b></td></tr>
<tr><td>المثال</td><td><code>for</code></td><td><code>while</code></td></tr>
<tr><td>من الحياة 🔸</td><td>"لفي على الملعب 5 لفات"</td><td>"لفي لين تتعبون"</td></tr></tbody></table>

<h2>2. حلقة while <span class="sl">سلايد 3 إلى 15</span></h2>
<p>تكرر البلوك <b>طول ما الشرط True</b>.</p>
<pre><code>while test_condition:
    body of while</code></pre>
<ul><li>الشرط <b>ينفحص أول</b>. ندخل البلوك بس لو True.</li>
<li>بعد كل لفة (iteration) <b>ينفحص الشرط مرة ثانية</b>، وتستمر لين يصير False.</li>
<li>البلوك يبدأ بالإزاحة، و<b>أول سطر بدون إزاحة</b> هو نهايته.</li>
<li>الشرط Boolean expression بعمليات المقارنة والمنطقية. <span class="sl">سلايد 7</span></li>
<li>بايثون تعتبر <b>أي رقم غير الصفر True</b>، و<b>None و 0 = False</b>. <span class="sl">سلايد 8</span></li></ul>
<div class="box key"><b>النمط الثلاثي لأي while</b> <span class="sl">سلايد 10</span>
<pre><code>A = 1            # 1) Initialization  (A هو الـ iterator)
while A &lt;= 5:    # 2) Condition
    print(A)
    A = A + 1    # 3) Updation</code></pre>
لو نسيتوا الخطوة 3، الشرط يظل True للأبد ← infinite loop.</div>
<div class="box sx"><b>أمثلة السلايدات 9 و11 و12</b>
<pre><code># 1 إلى 5
i = 1
while i &lt;= 5:
    print(i)
    i = i + 1

# العد التنازلي من 5 إلى 1
n = 5
while n > 0:
    print(n)
    n = n - 1

# مجموع 1 إلى 10
total = 0
i = 1
while i &lt;= 10:
    total = total + i
    i = i + 1
print(total)      # 55</code></pre></div>
<div class="box sx"><b>تمارين سلايد 13 إلى 15 مع الحل 🔸</b>
<pre><code># متوسط 5 أرقام
total = 0
count = 1
while count &lt;= 5:
    num = float(input("Enter a number: "))
    total = total + num
    count = count + 1
print("Average =", total / 5)

# المضروب: 5! = 120
n = int(input("Enter a number: "))
fact = 1
while n > 0:
    fact = fact * n
    n = n - 1
print("Factorial =", fact)

# متوسط N رقم (سلايد 14)
N = int(input("How many numbers? "))
total = 0
i = 1
while i &lt;= N:
    total = total + float(input("Enter number: "))
    i = i + 1
print("Average =", total / N)

# جدول الضرب لين 10 (سلايد 15)
n = int(input("Enter a number: "))
m = 1
while m &lt;= 10:
    print(n, "*", m, "=", n * m)
    m = m + 1</code></pre></div>
<h3>while مع if <span class="sl">سلايد 16 إلى 18</span></h3>
<div class="box sx"><b>الحل 🔸</b>
<pre><code># درجات 4 طلاب (سلايد 17)
i = 1
while i &lt;= 4:
    mark = float(input("Final mark: "))
    if mark > 50:
        print("you passed")
    else:
        print("you Failed")
    i = i + 1

# خصم على 3 منتجات (سلايد 18)
i = 1
while i &lt;= 3:
    price = float(input("Product price: "))
    if price > 50:
        d = 0.40
    else:
        d = 0.20
    print("Discounted price =", price - price * d)
    i = i + 1</code></pre></div>

<h2>3. الحلقة اللانهائية Infinite loop <span class="sl">سلايد 19 إلى 21</span></h2>
<p>تكرر <b>بدون توقف</b>. أوضح مثال: الشرط هو الثابت <code>True</code>. نوقفها بـ <b>Ctrl + C</b> (keyboard interrupt).</p>
<div class="box sx"><b>مثال السلايد 21</b>
<pre><code>n = 10
while True:
    print(n, end=' ')
    n = n - 1
print('Done!')</code></pre>
يطبع 10 9 8 ... 0 -1 -2 ... للأبد، و <code>Done!</code> ما توصل أبدًا.</div>

<h2>4. حلقة for <span class="sl">سلايد 22 إلى 32</span></h2>
<p>لما يكون عندنا <b>مجموعة أشياء</b> نمشي عليها (range أو list) ← definite loop.</p>
<pre><code>for val in sequence:
    body of for</code></pre>
<p><code>val</code> متغير ياخذ <b>قيمة عنصر</b> من الـ sequence في كل لفة، والحلقة تستمر لين <b>آخر عنصر</b>. البلوك بالإزاحة.</p>
<h3>دالة range() <span class="sl">سلايد 25 إلى 27</span></h3>
<pre><code>range(end)
range(start, end)
range(start, end, step)</code></pre>
<ul><li>start الافتراضي = <b>0</b>. step الافتراضي = <b>1</b>.</li><li><b>آخر قيمة دايمًا end - 1</b> (الـ end نفسه ما يدخل).</li></ul>
<table class="stack"><thead><tr><th>الكود</th><th>الأرقام</th></tr></thead><tbody>
<tr><td><code>range(6)</code></td><td>0 1 2 3 4 5</td></tr>
<tr><td><code>range(1,6)</code></td><td>1 2 3 4 5</td></tr>
<tr><td><code>range(1,10,2)</code></td><td>1 3 5 7 9</td></tr>
<tr><td><code>range(2,6)</code></td><td>2 3 4 5</td></tr>
<tr><td><code>range(10,1,-2)</code></td><td>10 8 6 4 2</td></tr>
<tr><td><code>range(5,0,-1)</code></td><td>5 4 3 2 1</td></tr></tbody></table>
<div class="box warn"><b>انتبهوا: غلطة في سلايد 27</b>السلايد مكتوب فيه إن <code>range(10, 1, -2)</code> يعطي 1, 3, 5, 7, 9، بس الجدول اللي تحته صح: <b>10 8 6 4 2</b>. جربتها في بايثون وطلعت 10 8 6 4 2.</div>
<div class="box sx"><b>أمثلة سلايد 29 إلى 31</b>
<pre><code>for i in range(5): print(i)            # 0 إلى 4
for i in range(3, 7): print(i)         # 3 إلى 6
for i in range(5, 0, -1): print(i)     # 5 إلى 1
for i in range(10, 51, 10): print(i)   # 10 20 30 40 50
for i in range(1, 11): print(i)        # 1 إلى 10</code></pre></div>
<div class="box sx"><b>سلايد 28: شنو الناتج؟</b>
<pre><code>for j in range(10,0,-3):
    print(j,end=" ")
print("\\nend")</code></pre>
الناتج:<pre><code>10 7 4 1
end</code></pre>
<code>end=" "</code> يخلي الطباعة على نفس السطر بمسافة بدل سطر جديد، و <code>\\n</code> ينزل سطر.</div>
<div class="box sx"><b>سلايد 32: شنو الناتج؟</b>
<pre><code>sum = 0
for j in range(2,10,2):
    print(j,end=" ")
    sum+=j
print("\\nSum is ",sum)</code></pre>
الناتج:<pre><code>2 4 6 8
Sum is  20</code></pre>
<code>sum+=j</code> نفس <code>sum = sum + j</code>. و 2+4+6+8 = 20.</div>

<h2>5. حلقة مع شروط <span class="sl">سلايد 33 إلى 35</span></h2>
<p>جسم الحلقة يقدر يحتوي if أو if else أو if elif.</p>
<pre><code># الأرقام اللي تنتهي بـ 5 من 1 إلى 50 (سلايد 34) 🔸
for i in range(1, 51):
    if i % 10 == 5:
        print(i)        # 5 15 25 35 45

# اللي تنقسم على 137 (سلايد 35)
for n in range(1, 1000):
    if n % 137 == 0:
        print(n)        # 137 274 411 548 685 822 959</code></pre>

<h2>6. break و continue <span class="sl">سلايد 36 إلى 47</span></h2>
<table class="stack"><thead><tr><th></th><th>break</th><th>continue</th></tr></thead><tbody>
<tr><td>شنو تسوي</td><td><b>تطلع من الحلقة كلها</b> فورًا</td><td><b>تتجاوز باقي اللفة الحالية</b> وتروح للفة اللي بعدها</td></tr>
<tr><td>حتى لو</td><td>الشرط لسه True أو العناصر ما خلصت</td><td>الحلقة تكمل عادي</td></tr>
<tr><td>من الحياة 🔸</td><td>تطلعون من المحاضرة</td><td>تتجاوزون سؤال وتكملون الاختبار</td></tr></tbody></table>
<div class="box sx"><b>سلايد 39: إدخال لين المستخدم يكتب done</b>
<pre><code>while True:
    line = input('> ')
    if line == 'done':
        break
    print(line)
print('Done!')</code></pre>
الشرط True دايمًا، فالحلقة تكرر لين توصل break. 🔸 الكود صورة، كتبته من الشرح.</div>
<div class="box sx"><b>سلايد 40 و44 🔸</b>
<pre><code># من 5 إلى 1 لكن وقف عند 2
n = 5
while n > 0:
    if n == 2:
        break
    print(n)
    n = n - 1
# 5 4 3

# من 0 إلى 4 ماعدا 2
for i in range(5):
    if i == 2:
        continue
    print(i)
# 0 1 3 4</code></pre></div>
<div class="box sx"><b>سلايد 46: شنو الناتج؟</b>
<pre><code>for j in range(1,15,3):
    if j>7:
        break
    else:
        print(j,end=" ")
print("\\nSHCT")</code></pre>
range يعطي 1 4 7 10 13. لما j=10 أكبر من 7 ← break. الناتج: <code>1 4 7</code> ثم <code>SHCT</code>.</div>
<div class="box sx"><b>سلايد 47: شنو الناتج؟</b>
<pre><code>sum=0
for j in range(5,26,5):
    sum=sum+j
    if j>=15:
        break
print("Sum is ",sum)</code></pre>
5 ← sum=5، 10 ← sum=15، 15 ← sum=30 وبعدين break. الناتج: <code>Sum is  30</code>. لاحظوا إن الجمع صار <b>قبل</b> الـ break.</div>

<h2>7. الحلقات المتداخلة Nested loop <span class="sl">سلايد 48 إلى 55</span></h2>
<p>حلقة <b>داخل</b> حلقة، مثل nested if. نقدر نسويها بـ for أو while. الحلقة الداخلية <b>تكمل كل لفاتها</b> في كل لفة وحدة من الخارجية.</p>
<pre><code>for i in outer:        # Outer loop
    # do something
    for j in inner:    # Nested loop
        # do something</code></pre>
<div class="box sx"><b>سلايد 50: نجوم</b>
<pre><code>for i in range(1,5):
    for j in range(i):
        print("*",end=' ')
    print()</code></pre>
<pre><code>*
* *
* * *
* * * *</code></pre>
i=1 ← نجمة وحدة، i=2 ← نجمتين... و <code>print()</code> الفاضية تنزل سطر بعد كل صف.</div>
<div class="box sx"><b>سلايد 51: 1 / 2 2 / 3 3 3 ... 🔸</b>
<pre><code>counter = int(input("Enter a counter: "))
for i in range(1, counter+1):
    for j in range(i):
        print(i, end=" ")
    print()</code></pre></div>
<div class="box sx"><b>سلايد 52 و53: 1 / 1 2 / 1 2 3 ...</b>
<pre><code>counter=int(input("Enter a counter: "))
for i in range(counter+1):
    for j in range(1,i+1):
        print(j,end=" ")
    print()</code></pre>
الفرق عن 51: نطبع <b>j</b> بدل i.</div>
<div class="box sx"><b>سلايد 54 و55: 5 5 5 5 5 / 4 4 4 4 ...</b>
<pre><code>counter=int(input("Enter a counter: "))
for i in range(counter,0,-1):
    for j in range(i):
        print(i,end=" ")
    print()</code></pre></div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: أسئلة "شنو الناتج" على range (آخر قيمة end-1، والخطوة السالبة)، break مقابل continue، الحلقة اللانهائية، end=" "، وأنماط النجوم والأرقام بالحلقات المتداخلة.</div>
`,
defs:[
['Iteration','تكرار تنفيذ مجموعة جمل','2'],
['Definite iteration','عدد المرات معروف مسبقًا (for)','2'],
['Indefinite iteration','يكرر لين يتحقق شرط (while)','2'],
['while loop','يكرر طول ما الشرط True، والشرط ينفحص قبل كل لفة','4،6'],
['Iterator','المتغير اللي نعد فيه (A)','10'],
['Initialization / Condition / Updation','الخطوات الثلاث لأي while','10'],
['Infinite loop','حلقة بدون توقف، مثل while True','20'],
['Ctrl + C','keyboard interrupt يوقف الحلقة اللانهائية','20'],
['for loop','يمشي على عناصر sequence واحد واحد','23'],
['range()','يرجع سلسلة أرقام: start افتراضي 0، step افتراضي 1، وآخرها end-1','25،26'],
['end=" "','يخلي print تكمل على نفس السطر','28'],
['break','يطلع من الحلقة كلها','37'],
['continue','يتجاوز باقي اللفة الحالية ويروح للي بعدها','42'],
['Nested loop','حلقة داخل حلقة','49']],
quiz:[
['أي حلقة مثال على definite iteration؟',['while','for','if','break'],1,'سلايد 2.'],
['شنو يعطي range(1,10,2)؟',['1 3 5 7 9','1 3 5 7 9 11','2 4 6 8','1 2 ... 10'],0,'آخر قيمة end-1.'],
['شنو يعطي range(10,1,-2)؟',['1 3 5 7 9','10 8 6 4 2','10 8 6 4 2 0','2 4 6 8 10'],1,'خطوة سالبة، و 1 ما يدخل.'],
['شنو يطبع؟<pre><code>for j in range(10,0,-3):\n    print(j,end=" ")</code></pre>',['10 7 4 1','10 7 4','10 7 4 1 0','9 6 3'],0,'سلايد 28.'],
['شنو قيمة sum؟<pre><code>sum = 0\nfor j in range(2,10,2):\n    sum+=j</code></pre>',['30','20','10','18'],1,'2+4+6+8.'],
['شنو يطبع؟<pre><code>for j in range(1,15,3):\n    if j>7: break\n    print(j,end=" ")</code></pre>',['1 4 7 10 13','1 4 7','1 4','1 4 7 10'],1,'سلايد 46.'],
['شنو يطبع؟<pre><code>s=0\nfor j in range(5,26,5):\n    s=s+j\n    if j>=15: break\nprint(s)</code></pre>',['15','30','75','25'],1,'سلايد 47.'],
['شنو يطبع؟<pre><code>for i in range(5):\n    if i == 2: continue\n    print(i,end=" ")</code></pre>',['0 1','0 1 3 4','0 1 2 3 4','3 4'],1,'continue يتجاوز 2 بس.'],
['الفرق بين break و continue:',['ما فيه فرق','break يطلع من الحلقة، continue يتجاوز اللفة','continue يطلع من الحلقة','break يعيد الحلقة'],1,'سلايد 37 و42.'],
['في while، متى ينفحص الشرط؟',['مرة وحدة بس','قبل كل لفة','بعد آخر لفة','ما ينفحص'],1,'سلايد 6.'],
['شنو يصير لو نسينا n = n - 1 في while n > 0؟',['خطأ','حلقة لانهائية','ما يدخل','يوقف بعد لفة'],1,'الشرط يظل True.'],
['كيف نوقف حلقة لانهائية؟',['Ctrl + Z','Ctrl + C','Esc','Enter'],1,'سلايد 20.'],
['كم نجمة في آخر صف؟<pre><code>for i in range(1,5):\n    for j in range(i):\n        print("*",end=" ")\n    print()</code></pre>',['5','4','3','1'],1,'i آخرها 4.'],
['بايثون تعتبر 0 و None في الشرط:',['True','False','Error','حسب الحالة'],1,'سلايد 8.']],
sum:`<h3>Topic 4: Iteration</h3><ul>
<li>Iteration is the repeated execution of statements. Definite iteration (for) has a known number of repetitions; indefinite iteration (while) runs until a condition is met.</li>
<li>while condition: body. The condition is tested first and again after each iteration; the loop stops when it is False. Non-zero numbers count as True; 0 and None as False. Pattern: initialization, condition, updation.</li>
<li>An infinite loop never stops (e.g., while True); stop it with Ctrl + C.</li>
<li>for val in sequence: body. range(end), range(start, end), range(start, end, step); start defaults to 0, step to 1; the last value is end − 1.</li>
<li>Loop bodies can contain if / else / elif.</li>
<li>break terminates the loop; continue skips the rest of the current iteration.</li>
<li>A nested loop is a loop inside another loop (e.g., star and number patterns).</li></ul>`});
