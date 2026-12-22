reg('prog',{id:'t05',t:'Topic 5: الدوال (Functions)',en:'Topic 5: Functions',
src:'المصدر: Topic 5 (54 سلايد). الأكواد في السلايدات صور، قرأتها وجربت نواتجها في بايثون. حلول التمارين مكتوبة مني 🔸.',
body:`
<h2>1. شنو هي الدالة؟ <span class="sl">سلايد 2 و3</span></h2>
<p><b>Function</b> = بلوك كود <b>يتنفذ لما نناديه</b>. كود <b>نعيد استخدامه reusable</b> لمهمة معينة، أو <b>مهمة فرعية sub task</b>. هي <b>سلسلة جمل لها اسم</b> تسوي حساب.</p>
<div class="box ex"><b>تشبيه</b>الدالة مثل وصفة الكيك: تكتبونها مرة وحدة، وكل ما تبون كيك "تنادون" الوصفة. والمقادير اللي تعطونها لها هي الـ arguments.</div>
<p><b>ليش نقسم المشكلة الكبيرة لدوال؟</b> <span class="sl">سلايد 2</span></p>
<ul><li>الـ <b>Debugging</b> (تصحيح الأخطاء) يصير أسهل.</li><li>سهل نلقى الغلط ونصلحه.</li><li>الدالة نقدر <b>نناديها أي عدد من المرات</b>.</li><li>توفر <b>وقت وجهد</b> التطوير.</li></ul>
<p>كل دالة لها: <b>اسم</b>، <b>parameters اختيارية</b>، <b>جسم body</b>، و<b>ترجع شي</b>. نناديها call أو invoke باسمها مع الـ arguments المناسبة. <span class="sl">سلايد 3</span></p>

<h2>2. أنواع الدوال <span class="sl">سلايد 4</span></h2>
<table class="stack"><thead><tr><th>Built-in (Library functions)</th><th>User-defined</th></tr></thead><tbody>
<tr><td>معرّفة مسبقًا في مكتبات بايثون، نناديها مباشرة</td><td>نعرّفها نحن في برنامجنا وبعدين نناديها</td></tr>
<tr><td>مثل print و len و max</td><td>بكلمة def</td></tr></tbody></table>

<h2>3. الدوال الجاهزة Built-in <span class="sl">سلايد 5 إلى 12</span></h2>
<p>صناع بايثون كتبوا دوال تحل مشاكل شائعة، نستخدمها <b>بدون ما نكتب تعريفها</b>. كل الدوال محفوظة في <b>مكتبة (Module)</b>. بعضها <b>متوفر دايمًا</b> مثل:</p>
<ul><li><code>max()</code>: يرجع أكبر عنصر، أو أكبر وحدة من قيمتين أو أكثر.</li><li><code>len(s)</code>: يرجع الطول (عدد العناصر).</li></ul>
<h3>الـ math module <span class="sl">سلايد 8 إلى 12</span></h3>
<p>من أهم الـ modules. <b>لازم نسوي import أول</b>:</p>
<pre><code>import math
math.function_name(parameter)</code></pre>
<table class="stack"><thead><tr><th>الدالة</th><th>شنو ترجع</th><th>مثال 🔸</th></tr></thead><tbody>
<tr><td><code>ceil(x)</code></td><td>أصغر عدد صحيح ≥ x (تقريب لفوق)</td><td>ceil(4.2) = 5</td></tr>
<tr><td><code>floor(x)</code></td><td>أكبر عدد صحيح ≤ x (تقريب لتحت)</td><td>floor(4.8) = 4</td></tr>
<tr><td><code>fabs(x)</code></td><td>القيمة المطلقة</td><td>fabs(-5) = 5.0</td></tr>
<tr><td><code>factorial(x)</code></td><td>المضروب كعدد صحيح</td><td>factorial(5) = 120</td></tr>
<tr><td><code>gcd(a,b)</code></td><td>القاسم المشترك الأكبر</td><td>gcd(12,18) = 6</td></tr>
<tr><td><code>exp(x)</code></td><td>e أس x</td><td></td></tr>
<tr><td><code>pow(x,y)</code></td><td>x أس y</td><td>math.pow(2,5) = 32.0</td></tr>
<tr><td><code>sqrt(x)</code></td><td>الجذر التربيعي</td><td>sqrt(16) = 4.0</td></tr>
<tr><td><code>sin cos tan</code></td><td>بالـ radians</td><td></td></tr>
<tr><td><code>asin acos atan</code></td><td>المعكوس</td><td></td></tr>
<tr><td><code>degrees(a)</code></td><td>radians ← degrees</td><td></td></tr>
<tr><td><code>radians(a)</code></td><td>degrees ← radians</td><td></td></tr></tbody></table>
<div class="box warn"><b>فخ</b>🔸 لاحظوا إن <code>math.pow</code> و <code>sqrt</code> و <code>fabs</code> يرجعون <b>float</b> (32.0 ليس 32). و ceil(-4.2) = -4 و floor(-4.2) = -5.</div>
<div class="box sx"><b>سلايد 11</b>
<pre><code>import math
print('square root of 2 = ', math.sqrt(2))
print('sin 90 =', math.sin(math.radians(90)))
# square root of 2 =  1.4142135623730951
# sin 90 = 1.0</code></pre>
لازم نحول 90 لـ radians أول، لأن sin تشتغل بالـ radians.</div>
<div class="box sx"><b>سلايد 12: طريقة ثانية للـ import</b>
<pre><code>from math import *
x = 90
print("square root of x =", sqrt(x))
print("sin x = ", sin(radians(x)))
# square root of x = 9.486832980505138
# sin x =  1.0</code></pre>
مع <code>from math import *</code> نكتب <code>sqrt(x)</code> مباشرة <b>بدون math.</b></div>

<h2>4. الدوال اللي نعرفها نحن User-defined <span class="sl">سلايد 13 إلى 20</span></h2>
<ul><li>نعرّفها بكلمة <b>def</b>.</li><li>ممكن تاخذ parameters أو لا، وممكن ترجع قيمة أو لا.</li><li>ممكن <b>ترجع أكثر من قيمة</b>.</li><li>نناديها أي عدد من المرات.</li><li><b>خطوتين:</b> 1) نعرّف الدالة. 2) نناديها.</li></ul>
<pre><code>def function_name(parameters):
    """docstring"""
    statements
    return [expression]</code></pre>
<div class="box key"><b>قواعد تعريف الدالة</b> <span class="sl">سلايد 17</span><ol>
<li>تبدأ بـ <code>def</code> ثم اسم الدالة ثم أقواس <code>( )</code>.</li>
<li>الـ parameters داخل الأقواس.</li>
<li>البلوك يبدأ بـ <code>:</code> ويكون مزاح.</li>
<li><code>return [expression]</code> تطلع من الدالة وترجع قيمة للي ناداها.</li>
<li><code>return</code> بدون شي = <code>return None</code>.</li>
<li><b>return اختيارية</b>.</li></ol></div>
<div class="box sx"><b>سلايد 16</b>
<pre><code>#Example using Functions
#Step1: Define a function
def myfunction1():
    print(" ----> Welcome to my function ")

#Step2: call our function
print("Lets call our function ")
myfunction1()
print("Lets call again ")
myfunction1()</code></pre>
<pre><code>Lets call our function
 ----> Welcome to my function
Lets call again
 ----> Welcome to my function</code></pre></div>
<div class="box sx"><b>سلايد 19: مثال max</b>
<pre><code>def max(a, b):
    '''return maximum among a and b'''
    if a > b:
        return a
    else:
        return b

x = max(6, 4)     # x = 6</code></pre>
السطر بين ''' ''' اسمه docstring، يشرح شنو تسوي الدالة.</div>
<div class="box sx"><b>سلايد 20</b>
<pre><code># Prints a helpful message.
def hello():
    print("Hello, world!")

# main (calls hello twice)
hello()
hello()</code></pre>
يطبع <code>Hello, world!</code> مرتين.</div>

<h2>5. Parameters و Arguments <span class="sl">سلايد 21 إلى 24</span></h2>
<table class="stack"><thead><tr><th>Parameter</th><th>Argument</th></tr></thead><tbody>
<tr><td>متغير في <b>تعريف</b> الدالة</td><td><b>القيمة الفعلية</b> اللي نرسلها وقت النداء</td></tr>
<tr><td>في <code>def add(x,y)</code>: x و y</td><td>في <code>add(5,10)</code>: 5 و 10</td></tr></tbody></table>
<div class="box ex"><b>للحفظ</b>Parameter = الكرسي الفاضي. Argument = الشخص اللي يقعد عليه.</div>
<div class="box sx"><b>سلايد 24</b>
<pre><code>#function with parameters
def arithmetic(a, b):
    print("Addition is   ", (a+b))
    print("Difference is ", (a-b))
    print("Product is    ", (a * b))

arithmetic(3,7)
print("->"*20)
arithmetic(9.3, 4.1)</code></pre>
<pre><code>Addition is    10
Difference is  -4
Product is     21
->->->->->->->->->->->->->->->->->->->->
Addition is    13.4
Difference is  5.200000000000001
Product is     38.13</code></pre>
5.200000000000001 بسبب دقة الـ float، ليس غلط.</div>

<h2>6. Fruitful و Void <span class="sl">سلايد 25 إلى 36</span></h2>
<table class="stack"><thead><tr><th></th><th>Fruitful function</th><th>Void function</th></tr></thead><tbody>
<tr><td>شنو تسوي</td><td><b>ترجع نتيجة</b> لمكان النداء (return)</td><td>تسوي شي (مثل طباعة) <b>بدون ما ترجع قيمة</b></td></tr>
<tr><td>النتيجة</td><td>نخزنها في متغير أو نطبعها</td><td>ترجع <b>None</b> تلقائيًا</td></tr>
<tr><td>مثال سلايد 26</td><td><code>def add(x,y):<br>  z = x+y<br>  return z<br>print(add(5,10))</code></td><td><code>def add(x,y):<br>  z = x+y<br>  print(z)<br>add(5,10)</code></td></tr></tbody></table>
<h3>الأشكال الأربعة</h3>
<div class="box sx"><b>Void بدون parameters (سلايد 27 و28)</b>
<pre><code>def printpat():
    print("#"*50)

printpat()
print("Hello")
printpat()</code></pre>
يطبع 50 علامة #، ثم Hello، ثم 50 #. و <code>"#"*50</code> يكرر النص 50 مرة.
<pre><code>ret = printpat()
print(ret)        # يطبع الـ ##### ثم None</code></pre>
الدالة اللي ما فيها return ترجع القيمة الخاصة <b>None</b>.</div>
<div class="box sx"><b>Void مع parameters (سلايد 29)</b>
<pre><code>def printpat(ch):
    print(ch*50)

printpat('*')     # 50 نجمة</code></pre></div>
<div class="box sx"><b>Fruitful بدون parameters (سلايد 30)</b>
<pre><code>def return_sum():
    c = 10 + 4
    return c

res = return_sum()
print(res)        # 14</code></pre></div>
<div class="box sx"><b>Fruitful مع parameters (سلايد 31 و32)</b>
<pre><code>def return_sum(x,y):
    c = x + y
    return c

res = return_sum(10,4)
print(res)        # 14

def sum(x, y):
    return (x + y)          # Return value
print("Calling sum function .....")
a = sum(10,20)              # Function Call
print('Answer =',a)         # Answer = 30</code></pre></div>
<div class="box sx"><b>سلايد 33 و34</b>
<pre><code>#Function returning a value
def addition(a, b):
    t = a+b
    return t/2

k = int(input("Enter First number "))
m = int(input("Enter Second number "))
result = addition(k,m)
print("Avarage value is ",result)</code></pre>
لو أدخلنا 5 و 4: <code>Avarage value is  4.5</code>. لاحظوا: الاسم addition بس ترجع <b>المتوسط</b>. القيمة المرجعة تنخزن في result.</div>
<div class="box sx"><b>سلايد 35: مساحة المستطيل 🔸</b>
<pre><code>def area(length, width):
    return length * width

l = float(input("Length: "))
w = float(input("Width: "))
print("Area =", area(l, w))</code></pre></div>
<div class="box sx"><b>سلايد 36: return فاضية</b>
<pre><code>def empty_return(x,y):
    c = x + y
    return

res = empty_return(10,4)
print(res)        # None</code></pre></div>

<h2>7. Arbitrary Arguments (*args) <span class="sl">سلايد 37 إلى 41</span></h2>
<p>لما <b>ما نعرف كم argument</b> بتاخذ الدالة، نحط <b>*</b> قبل اسم الـ parameter. اسمها <b>argument tuple packing</b>: الـ arguments تنحزم في <b>tuple</b> والدالة توصلها بهذا الاسم.</p>
<div class="box sx"><b>سلايد 39</b>
<pre><code># Program Arbitrary Arguments
def college(*department):
    for x in department:
        print(x,'\\n')

print("List of departments.....\\n")
college('IT','Business','Science','Engineering')</code></pre>
يطبع العنوان ثم IT و Business و Science و Engineering كل وحدة في سطر (وبينها سطر فاضي بسبب '\\n').</div>
<div class="box sx"><b>سلايد 40 و41</b>
<pre><code>#Arbitrary arguments

def myfunction(*var):

    for m in var:
        print(m)

myfunction("Ahmed","Diploma",3.15,"UTAS-Ibri")</code></pre>
<pre><code>Ahmed
Diploma
3.15
UTAS-Ibri</code></pre>
🔸 تبرير الأسطر (تمرين سلايد 41): سطر 3 يعرّف دالة بـ <code>*var</code> عشان تقبل أي عدد. سطر 4 (الفاضي) للتنظيم. سطر 5 و6: for تمشي على كل عنصر في الـ tuple وتطبعه. سطر 8 ينادي الدالة بـ 4 قيم من أنواع مختلفة.</div>

<h2>8. القيمة الافتراضية Default Parameter <span class="sl">سلايد 42 إلى 45</span></h2>
<p>نقدر نعطي الـ parameter قيمة افتراضية. لو نادينا الدالة <b>بدون argument</b> تستخدم الافتراضية.</p>
<div class="box sx"><b>سلايد 43</b>
<pre><code>def myfunction3(desg, dept="IT", university="UTAS-Ibri"):
    print("Designation  =",desg)
    print("Department   =",dept)
    print("University   =",university)

myfunction3("Lecturer")
print("-"*25)
myfunction3("Lecturer","Busoness", "UTAS-Nizwa")
print("-"*25)
myfunction3("Head", "English")</code></pre>
النداء الأول: IT و UTAS-Ibri (افتراضي). الثاني: كل شي جديد. الثالث: English و UTAS-Ibri.</div>
<div class="box warn"><b>قاعدة 🔸</b>الـ parameters اللي لها قيمة افتراضية لازم تجي <b>بعد</b> اللي ما لها. <code>def f(a="x", b)</code> = SyntaxError.</div>
<div class="box sx"><b>سلايد 44 🔸 و45</b>
<pre><code>def person(name, country="Oman"):
    print(name, "is from", country)

person("Jana")              # Jana is from Oman
person("Sara", "Qatar")     # Sara is from Qatar

def my_function(country = "Norway"):
    print("I am from " + country)

my_function("Sweden")   # I am from Sweden
my_function("India")    # I am from India
my_function()           # I am from Norway
my_function("Brazil")   # I am from Brazil</code></pre></div>

<h2>9. إرجاع أكثر من قيمة <span class="sl">سلايد 46 إلى 49</span></h2>
<p>الدالة تقدر ترجع أكثر من قيمة، والنداء لازم يستخدم <b>أكثر من متغير</b> يستلمها.</p>
<div class="box sx"><b>سلايد 47 و48</b>
<pre><code>def myaddition(m, t):
    a = m + t
    b = m - t
    return a,b

k = int(input("Enter First number "))
p = int(input("Enter Second number "))

num1 , num2 = myaddition(k , p)

print("Total is ", num1)
print("Difference is ",num2)</code></pre>
لو 2 و 5: <code>Total is  7</code> و <code>Difference is  -3</code>. القيمة الأولى تروح num1 والثانية num2.</div>
<div class="box sx"><b>سلايد 49</b>
<pre><code>def bigsmall(a,b):
    if a>b:
        big=a
        small=b
    else:
        big=b
        small=a
    return big,small

b,s = bigsmall(20,34)
print(f"big = {b}\\nsmall={s}")</code></pre>
<pre><code>big = 34
small=20</code></pre></div>

<h2>10. جملة pass <span class="sl">سلايد 50</span></h2>
<p>تعريف الدالة <b>ما يصير يكون فاضي</b>. لو نبي دالة بدون محتوى (مثلًا نكملها بعدين)، نحط <code>pass</code> عشان ما يطلع خطأ.</p>
<pre><code>def myfunction():
    pass</code></pre>

<h2>11. تمارين السلايدات مع الحل 🔸 <span class="sl">سلايد 51 إلى 54</span></h2>
<div class="box sx"><b>سلايد 51: نور وطلبات (void بدون parameters)</b>
<pre><code>def talabat():
    p1 = float(input("Item 1 price: "))
    p2 = float(input("Item 2 price: "))
    p3 = float(input("Item 3 price: "))
    total = p1 + p2 + p3
    if total > 5:
        total = total - total * 0.25
    print("Price to pay:", total)

talabat()</code></pre></div>
<div class="box sx"><b>سلايد 52: ريهام ومتوسط الدرجات (fruitful مع parameters)</b>
<pre><code>def average_mark(n):
    total = 0
    for i in range(n):
        total = total + float(input("Student mark: "))
    return total / n

n = int(input("Number of students: "))
print("Average Mark :", average_mark(n))</code></pre></div>
<div class="box sx"><b>سلايد 53</b>
<pre><code>def factorial(n):
    f = 1
    for i in range(1, n+1):
        f = f * i
    return f

def to_celsius(f):
    return (f - 32) * 5 / 9

print(factorial(5))      # 120
print(to_celsius(212))   # 100.0</code></pre></div>
<div class="box sx"><b>سلايد 54: قائمة</b>
<pre><code>import math

def circle_area(r):
    return math.pi * r * r

def rect_area(l, w):
    return l * w

print("1. Find area of circle")
print("2. Find area of Rectangle")
choice = int(input("Enter your choice: "))
if choice == 1:
    r = float(input("Radius: "))
    print("Area =", circle_area(r))
elif choice == 2:
    l = float(input("Length: "))
    w = float(input("Width: "))
    print("Area =", rect_area(l, w))
else:
    print("Invalid choice")</code></pre></div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الفرق بين parameter و argument، fruitful و void و None، return لأكثر من قيمة، الـ default value، *args، دوال math (ceil و floor وإنها ترجع float)، و from math import *. والتمارين اللي فيها كتابة دالة كاملة.</div>
`,
defs:[
['Function','بلوك كود له اسم يتنفذ لما نناديه، ونعيد استخدامه','2،3'],
['Call / Invoke','نداء الدالة باسمها','3'],
['Built-in function','دالة جاهزة في مكتبات بايثون','4،6'],
['User-defined function','دالة نعرفها نحن بـ def','4،14'],
['Module','مكتبة فيها دوال، مثل math','6،8'],
['import math','لازم قبل استخدام دوال math','8'],
['from math import *','نستخدم الدوال بدون كتابة math.','12'],
['ceil / floor','تقريب لفوق / لتحت لأقرب عدد صحيح','9'],
['def','الكلمة اللي نعرّف فيها الدالة','14،17'],
['return','تطلع من الدالة وترجع قيمة؛ بدونها ترجع None','17'],
['Parameter','متغير في تعريف الدالة','21'],
['Argument','القيمة الفعلية وقت النداء','21'],
['Fruitful function','ترجع نتيجة بـ return','25'],
['Void function','تسوي شي بدون ما ترجع قيمة، ترجع None','25'],
['None','القيمة الخاصة اللي ترجعها دالة بدون return','28،36'],
['Arbitrary arguments (*args)','* قبل الاسم = عدد غير معروف من القيم، تنحزم في tuple','38'],
['Argument tuple packing','حزم الـ arguments في tuple','38'],
['Default parameter value','قيمة تستخدم لو ما أرسلنا argument','42'],
['Multiple return values','return a,b ونستلمها بـ x, y = f()','46'],
['pass','تخلي تعريف الدالة فاضي بدون خطأ','50']],
quiz:[
['في def add(x,y) والنداء add(5,10)، الـ arguments هي:',['x و y','5 و 10','add','def'],1,'سلايد 23.'],
['شنو يطبع؟<pre><code>def f():\n    print("#")\nr = f()\nprint(r)</code></pre>',['#','# ثم None','None','Error'],1,'سلايد 28.'],
['دالة ترجع نتيجة اسمها:',['void','fruitful','pass','built-in'],1,'سلايد 25.'],
['شنو يطبع math.ceil(4.2)؟',['4','5','4.0','4.2'],1,'أصغر عدد صحيح ≥ x.'],
['شنو يطبع math.pow(2,5)؟',['32','32.0','10','25'],1,'ترجع float.'],
['بعد from math import *، كيف نكتب الجذر؟',['math.sqrt(x)','sqrt(x)','math sqrt x','import sqrt'],1,'سلايد 12.'],
['شنو يطبع my_function()؟<pre><code>def my_function(country="Norway"):\n    print("I am from " + country)</code></pre>',['I am from','Error','I am from Norway','None'],2,'سلايد 45.'],
['شنو يطبع؟<pre><code>def m(a,b):\n    return a+b, a-b\nx, y = m(2,5)\nprint(x, y)</code></pre>',['7 3','7 -3','-3 7','(7, -3)'],1,'سلايد 47.'],
['* قبل اسم الـ parameter تعني:',['ضرب','عدد غير معروف من arguments','قيمة افتراضية','pointer'],1,'سلايد 38.'],
['الـ arbitrary arguments تنحزم في:',['list','tuple','dict','set'],1,'سلايد 38.'],
['شنو فايدة pass؟',['توقف البرنامج','تتجاوز لفة','تخلي تعريف الدالة فاضي بدون خطأ','ترجع None'],2,'سلايد 50.'],
['return بدون قيمة ترجع:',['0','""','None','Error'],2,'سلايد 17.'],
['شنو يطبع؟<pre><code>def addition(a, b):\n    t = a+b\n    return t/2\nprint(addition(5,4))</code></pre>',['9','4.5','4','9.0'],1,'سلايد 33.'],
['أي تعريف صحيح؟',['def f(a="x", b):','def f(a, b="x"):','def f a, b:','function f(a,b):'],1,'🔸 الافتراضي يجي بعد.']],
sum:`<h3>Topic 5: Functions</h3><ul>
<li>A function is a named, reusable block of code that runs when called; it may take parameters and return a result. Dividing a problem into functions makes debugging easier and saves time.</li>
<li>Built-in functions (max, len, math module functions after import math, or from math import *) vs user-defined functions (def).</li>
<li>Rules: def name(params): indented body; return [expression] exits and passes a value back; return alone or no return gives None.</li>
<li>Parameters are variables in the definition; arguments are the actual values passed in the call.</li>
<li>Fruitful functions return a value; void functions perform an action and return None.</li>
<li>*args (arbitrary arguments) packs any number of arguments into a tuple.</li>
<li>Default parameter values are used when an argument is omitted.</li>
<li>A function can return multiple values: a, b = f().</li>
<li>pass lets a function definition be empty.</li></ul>`});
