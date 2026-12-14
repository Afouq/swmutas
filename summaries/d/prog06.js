reg('prog',{id:'t06',t:'Topic 6: دوال متقدمة (Lambda و Recursion)',en:'Topic 6: Advanced Functions',
src:'المصدر: Topic 6 (24 سلايد). جربت كل الأكواد في بايثون.',
body:`
<h2>1. الدالة المجهولة Anonymous (Lambda) <span class="sl">سلايد 2 إلى 12</span></h2>
<p>دالة <b>سريعة وبسيطة وبسطر واحد</b>. تتعرف <b>بدون اسم</b> بكلمة <code>lambda</code>. تاخذ <b>أي عدد من الـ arguments</b> بس لها <b>expression واحد بس</b>.</p>
<pre><code>lambda arguments : expression</code></pre>
<div class="box key"><b>كيف تقرونها</b><code>lambda t: t*t</code> = "دالة تاخذ t وترجع t*t". ما فيها <code>return</code> ولا <code>def</code>، الـ expression نفسه هو اللي يرجع.</div>
<div class="box sx"><b>سلايد 3</b>
<pre><code>#lambda function
square= lambda t: t*t

print("square of 4 is ", square(4))
# square of 4 is  16</code></pre>
<table class="stack"><tbody><tr><td><code>square= lambda t: t*t</code></td><td>نفس</td><td><code>def square(t):<br>    return t *t</code></td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 4: Sample Problem 1</b>
<pre><code># def العادية
def Say_Hello(Name):
    return "Hello"+Name
print(Say_Hello("Ahmed"))

# Method 1: نخزن الـ lambda في متغير
Say_Hello = lambda Name: "Hello "+Name
print(Say_Hello("Ahmed"))

# Method 2: نناديها مباشرة بدون اسم
print((lambda Name: "Hello "+Name)("Ahmed"))</code></pre>
الطريقة الثانية: نحط الـ lambda بين أقواس، وبعدها مباشرة أقواس الـ arguments.</div>
<div class="box sx"><b>سلايد 5 و6: Sample Problem 2 (adder)</b>
<pre><code>def adder(a, b):
    return a + b
adder = lambda a, b : a + b

# Method 1
a=int(input("Enter Number 1: "))
b=int(input("Enter Number 2: "))
res=lambda a,b:a+b
print (res(a,b))

# Method 2
print ((lambda a,b:a+b) (a,b))
# مع 2 و 3 ← 5</code></pre></div>
<div class="box sx"><b>سلايد 7: Sample Problem 3</b>
<pre><code>def to_upper(s):
    return s.upper()

to_upper = lambda s: s.upper()
print(to_upper("utas"))   # UTAS 🔸</code></pre></div>
<div class="box sx"><b>سلايد 8 و9</b>
<pre><code># يضيف 10
n1 = int(input('enter a number: '))
result = lambda number: number + 10
print(result(n1))            # 2 ← 12

# x*y - z
x = int(input('enter X: '))
y = int(input('enter Y: '))
z = int(input('enter Z: '))
result = lambda x, y, z: x * y - z
print(result(x,y,z))         # 1, 2, 3 ← -1

# التكعيب
(lambda n:n**3)(int(input('enter a num')))

# زوجي أو فردي (lambda + conditional expression)
oddev = lambda n:"even" if n % 2 == 0 else "odd"
oddev(5)                     # 'odd'</code></pre></div>
<div class="box sx"><b>سلايد 10: حولي لـ lambda 🔸</b>
<pre><code>def compare(a,b):
    if a>b:
        return a
    else:
        return b

compare = lambda a, b: a if a > b else b</code></pre></div>
<div class="box sx"><b>سلايد 11: شنو الناقص عشان يطبع 4؟</b>
<pre><code>output = lambda a,b:a if b > 6 else b
print(.........)</code></pre>
الخيارات: <code>output(4)</code> و <code>output(3,2)</code> و <code>output(5)</code> و <code>output(4,5)</code>.<br>
جربتها في بايثون: output(4) و output(5) يطلعون <b>خطأ</b> (ناقص b)، output(3,2) = <b>2</b>، output(4,5) = <b>5</b>. يعني <b>ولا خيار يطبع 4</b>. 🔸 عشان يطلع 4 لازم a = 4 و b أكبر من 6، مثل <code>output(4,7)</code>. لو جا في الاختبار، اسألوا المدرس.</div>
<div class="box sx"><b>سلايد 12: شنو الناقص عشان يطبع 3 مع print(output(2,1))؟</b>
a*2 = 4 و b+10 = 11.
<table class="stack"><thead><tr><th>الخيار</th><th>الشرط</th><th>الناتج</th></tr></thead><tbody>
<tr><td><code>b if a*2 > b + 10 else a</code></td><td>4 > 11 False</td><td>2</td></tr>
<tr><td><code>a if a*2 &lt; b + 10 else b</code></td><td>4 &lt; 11 True</td><td>2</td></tr>
<tr><td><code>a+b if a*2 &lt; b + 10 else a-b</code></td><td>True</td><td><b>3 ✔</b></td></tr>
<tr><td><code>a+b if a*2 > b + 10 else a-b</code></td><td>False</td><td>1</td></tr></tbody></table></div>

<h2>2. الدوال التكرارية Recursive Functions <span class="sl">سلايد 13 إلى 24</span></h2>
<p>دالة <b>تنادي نفسها</b> عشان توصل للنتيجة. تخلي المبرمج يكتب برامج فعالة بأقل كود. تكسر المشكلة لـ <b>مشاكل أصغر تتكرر</b>.</p>
<div class="box key"><b>جزئين لازم في أي recursive function</b> <span class="sl">سلايد 14</span>
<b>1) Base case:</b> أبسط مدخل، ونوقف عنده (بدون نداء جديد).<br>
<b>2) Recursive case:</b> الدالة تنادي نفسها بمدخل أصغر.<br>
كل recursive function لازم يكون فيها <b>شرط يوقف التنفيذ</b>، وإلا تنادي نفسها للأبد. <span class="sl">سلايد 15</span></div>
<div class="box ex"><b>تشبيه</b>الدمى الروسية: تفتحون الدمية تلقون دمية أصغر، وتكملون لين توصلون لأصغر وحدة ما تنفتح (base case).</div>
<p>تنفع في: <b>tree traversals</b> (preorder و postorder و inorder)، <b>graph traversals</b> (DFS و BFS)، و <b>Towers of Hanoi</b>. وأشهر الأمثلة: <b>Ackermann function</b> و <b>Fibonacci series</b>. <span class="sl">سلايد 15</span></p>
<div class="box sx"><b>سلايد 16 و17</b>
<pre><code>#recursion example

def myrecur1(t):
    if not t:
        return
    else:
        print("Hello  ", t)
        return myrecur1(t-1)

myrecur1(4)
print("We tested a recursive function ")</code></pre>
<pre><code>Hello   4
Hello   3
Hello   2
Hello   1
We tested a recursive function</code></pre>
التتبع: t=4 ← <code>not t</code> False ← يطبع Hello 4 وينادي myrecur1(3)... لين t=0: <code>not 0</code> = True ← return ويرجع للبرنامج. (0 يعتبر False، فـ not 0 = True.)</div>
<div class="box sx"><b>سلايد 18 و19: المضروب</b>
5! = 5 × 4! ، 4! = 4 × 3! ، ... ، 1! = 1
<pre><code>#Recursion example: Factorial program

def myfact(n):
    if n:
        return n * myfact(n-1)
    else :
        return 1

n = int (input("Enter one integer "))
print("Factorial of ", n, " is = ", myfact(n))
# 4 ← Factorial of  4  is =  24</code></pre>
myfact(4) = 4 × myfact(3) = 4 × 3 × myfact(2) = 4 × 3 × 2 × myfact(1) = 4 × 3 × 2 × 1 × myfact(0) = 24. الـ base case هنا n = 0 يرجع 1.</div>
<div class="box sx"><b>سلايد 20 و21: مجموع 1 إلى n</b>
Base case: n == 1 ← 1. Recursive case: sum(n) = n + sum(n-1).
<pre><code>def addition(n):
    if(n==1):
        return 1
    return addition(n-1)+n
num=int(input("Enter number: "))
print(f"Sum of {num} numbers is", addition(num))
# 10 ← Sum of 10 numbers is 55</code></pre></div>
<div class="box sx"><b>سلايد 22: العد التنازلي</b>
<pre><code>def count_down(n):
    if n ==0:
        return
    print(n,end=" ")
    count_down(n-1)

count_down(5)     # 5 4 3 2 1</code></pre></div>
<div class="box sx"><b>سلايد 23: مربعات من n إلى 1</b>
<pre><code>def get_Square(n):
    if (n==0):
        return
    print(f"Square of number {n}:", n * n)
    return get_Square(n-1)

number = int(input("Enter a number:"))
get_Square(number)</code></pre>
<pre><code>Square of number 5: 25
Square of number 4: 16
Square of number 3: 9
Square of number 2: 4
Square of number 1: 1</code></pre></div>
<div class="box sx"><b>سلايد 24: عدد خانات الرقم 🔸</b>
<pre><code>def digits(n):
    if n &lt; 10:            # base case: خانة وحدة
        return 1
    return 1 + digits(n // 10)

print(digits(12345))      # 5</code></pre>
<code>n // 10</code> يشيل آخر خانة: 12345 ← 1234 ← 123 ...</div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: صيغة lambda (expression واحد، بدون return)، الطريقتين (متغير أو نداء مباشر)، lambda مع if else، أسئلة "اختاروا الناقص" مثل سلايد 11 و12، وتعريف recursion و base case و recursive case، وتتبع المضروب والمجموع.</div>
`,
defs:[
['Anonymous function','دالة بدون اسم','2'],
['lambda','كلمة تعريف الدالة المجهولة: lambda arguments : expression','2'],
['One expression','الـ lambda لها expression واحد بس، وأي عدد arguments','2'],
['Recursive function','دالة تنادي نفسها','14'],
['Base case','أبسط مدخل، توقف عنده','14'],
['Recursive case','الدالة تنادي نفسها بمدخل أصغر','14'],
['Stopping condition','شرط لازم يوقف التكرار','15'],
['Tree / graph traversals','أمثلة على استخدامات الـ recursion','15'],
['Fibonacci / Ackermann','أشهر الأمثلة على الـ recursion','15']],
quiz:[
['شنو يطبع؟<pre><code>square = lambda t: t*t\nprint(square(4))</code></pre>',['8','16','4','Error'],1,'سلايد 3.'],
['كم expression تقدر تحتوي lambda؟',['واحد بس','اثنين','أي عدد','صفر'],0,'سلايد 2.'],
['كم argument تقدر تاخذ lambda؟',['واحد','اثنين','أي عدد','صفر'],2,'سلايد 2.'],
['شنو يطبع؟<pre><code>print((lambda a,b:a+b)(2,3))</code></pre>',['23','5','Error','(2,3)'],1,'سلايد 6.'],
['شنو يرجع oddev(5)؟<pre><code>oddev = lambda n:"even" if n % 2 == 0 else "odd"</code></pre>',['even','odd','True','1'],1,'سلايد 9.'],
['أي خيار يخلي print(output(2,1)) يطبع 3؟',['b if a*2 > b+10 else a','a if a*2 &lt; b+10 else b','a+b if a*2 &lt; b+10 else a-b','a+b if a*2 > b+10 else a-b'],2,'سلايد 12.'],
['شنو يطبع؟<pre><code>r = lambda x, y, z: x * y - z\nprint(r(1,2,3))</code></pre>',['-1','5','1','6'],0,'سلايد 8.'],
['الجزء اللي يوقف الـ recursion اسمه:',['recursive case','base case','loop','return case'],1,'سلايد 14.'],
['شنو يرجع myfact(4)؟<pre><code>def myfact(n):\n    if n: return n * myfact(n-1)\n    else: return 1</code></pre>',['4','10','24','120'],2,'سلايد 19.'],
['شنو يرجع addition(10)؟<pre><code>def addition(n):\n    if n==1: return 1\n    return addition(n-1)+n</code></pre>',['10','45','55','100'],2,'سلايد 21.'],
['شنو يصير لو الـ recursive function ما فيها base case؟',['ترجع 0','تنادي نفسها بدون توقف','ما تشتغل أبدًا','ترجع None'],1,'سلايد 15.'],
['أي واحد مثال كلاسيكي للـ recursion؟',['Bubble sort','Fibonacci series','print','input'],1,'سلايد 15.']],
sum:`<h3>Topic 6: Advanced Functions</h3><ul>
<li>An anonymous (lambda) function is defined without a name using lambda arguments : expression. It can take any number of arguments but has only one expression. It can be stored in a variable or called directly: (lambda a,b: a+b)(2,3).</li>
<li>Lambdas can use a conditional expression, e.g. lambda n: "even" if n % 2 == 0 else "odd".</li>
<li>A recursive function calls itself. It has a base case (simplest input, stops) and a recursive case (calls itself with a smaller input). Without a stopping condition it never ends.</li>
<li>Uses: tree traversals, graph traversals (DFS, BFS), Towers of Hanoi; classic examples: Ackermann function, Fibonacci series.</li>
<li>Examples: factorial n * fact(n-1), sum n + sum(n-1), count down, squares from n to 1.</li></ul>`});
