reg('prog',{id:'t07l',t:'Topic 7: القوائم (Lists)',en:'Topic 7: Lists',
src:'المصدر: Topic 7 - List (47 سلايد). كل الـ List داخل الاختبار. جربت كل الأمثلة في بايثون.',
body:`
<h2>1. أساسيات الـ List <span class="sl">سلايد 2 إلى 6</span></h2>
<ul><li>الـ <b>list</b> = <b>سلسلة قيم</b> من أي نوع.</li>
<li>هي <b>data structure</b> تحفظ <b>مجموعة مرتبة ordered collection</b> من العناصر.</li>
<li>القيم اسمها <b>elements</b> أو <b>items</b>.</li>
<li>أبسط طريقة: نحط العناصر بين <b>أقواس مربعة [ ]</b>.</li>
<li>بعد ما ننشئها نقدر <b>نضيف ونحذف وندور</b> فيها، عشان كذا هي <b>mutable</b> (قابلة للتغيير). <span class="sl">سلايد 3</span></li></ul>
<pre><code>ListName = [element1, element2, .....]

sea_creatures = ['shark', 'cuttlefish', 'squid']     # strings
numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] # integers
L3 = ["spam", 2.0, 5, [10, 20]]   # أنواع مختلفة + list داخل list
Empty_List = []                   # empty list</code></pre>
<div class="box sx"><b>سلايد 6</b>
<pre><code>>>> cheeses = ['Cheddar', 'Edam', 'Gouda']
>>> numbers = [17, 123]
>>> empty = []
>>> print(cheeses, numbers, empty)
['Cheddar', 'Edam', 'Gouda'] [17, 123] []</code></pre></div>

<h2>2. الوصول بالـ Index <span class="sl">سلايد 7 إلى 12</span></h2>
<p>نوصل للعنصر بـ <code>ListName[index]</code>. <b>الترقيم يبدأ من 0</b>. والـ index السالب يعد <b>من الآخر</b> (-1 = آخر عنصر).</p>
<table class="stack"><thead><tr><th>العنصر</th><th>2</th><th>4</th><th>1</th><th>10</th><th>5</th></tr></thead><tbody>
<tr><td>Index موجب</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr>
<tr><td>Index سالب</td><td>-5</td><td>-4</td><td>-3</td><td>-2</td><td>-1</td></tr></tbody></table>
<div class="box sx"><b>سلايد 12: num = [2, 4, 1, 10, 5]</b>
<pre><code>print(num[0])   # 2
print(num[2])   # 1
print(num[4])   # 5
print(num[-1])  # 5
print(num[-3])  # 1
print(num[-5])  # 2
print(num[5])   # IndexError
print(num[-6])  # IndexError</code></pre>
لو قرينا أو كتبنا عنصر <b>ليس موجود</b> ← <b>IndexError</b>. في list من 5 عناصر، أي index فوق 4 يطلع خطأ. <span class="sl">سلايد 10</span></div>

<h2>3. التقطيع Slicing <span class="sl">سلايد 13 إلى 22</span></h2>
<p>ناخذ <b>مجموعة عناصر</b> بالنقطتين <code>:</code>.</p>
<pre><code>List[start : end : step]</code></pre>
<p><b>من start إلى end-1</b> (مثل range). step الافتراضي 1. لو ما كتبنا start يبدأ من الأول، ولو ما كتبنا end يكمل للآخر.</p>
<div class="box sx"><b>سلايد 17 إلى 20: Numbers = [4, 7, 24, 14, 25, 9]</b>
<table class="stack"><thead><tr><th>Slice</th><th>النتيجة</th></tr></thead><tbody>
<tr><td><code>Numbers[0:4:2]</code></td><td>[4, 24]</td></tr>
<tr><td><code>Numbers[1:5:3]</code></td><td>[7, 25]</td></tr>
<tr><td><code>Numbers[0:4]</code></td><td>[4, 7, 24, 14]</td></tr>
<tr><td><code>Numbers[1:5]</code></td><td>[7, 24, 14, 25]</td></tr>
<tr><td><code>Numbers[-6:-1]</code></td><td>[4, 7, 24, 14, 25]</td></tr>
<tr><td><code>Numbers[2:]</code></td><td>[24, 14, 25, 9]</td></tr>
<tr><td><code>Numbers[-2:]</code></td><td>[25, 9]</td></tr>
<tr><td><code>Numbers[:4]</code></td><td>[4, 7, 24, 14]</td></tr>
<tr><td><code>Numbers[:]</code></td><td>[4, 7, 24, 14, 25, 9]</td></tr>
<tr><td><code>Numbers[::2]</code></td><td>[4, 24, 25]</td></tr>
<tr><td><code>Numbers[::-2]</code></td><td>[9, 14, 7]</td></tr></tbody></table></div>
<div class="box sx"><b>سلايد 21: list = ['a','b','c','d','e','f']</b>
<table class="stack"><tbody>
<tr><td><code>list[0:3]</code></td><td>['a','b','c']</td><td>من 0 إلى 2</td></tr>
<tr><td><code>list[3:]</code></td><td>['d','e','f']</td><td>من 3 للآخر</td></tr>
<tr><td><code>list[:4]</code></td><td>['a','b','c','d']</td><td>من 0 إلى 3</td></tr>
<tr><td><code>list[1:5:2]</code></td><td>['b','d']</td><td>من 1 لين 4 بخطوة 2</td></tr>
<tr><td><code>list[:]</code></td><td>كلها</td><td></td></tr>
<tr><td><code>list[::2]</code></td><td>['a','c','e']</td><td></td></tr>
<tr><td><code>list[::-1]</code></td><td>['f','e','d','c','b','a']</td><td><b>عكس الـ list</b></td></tr></tbody></table></div>
<div class="box sx"><b>تمرين سلايد 22: lst = [40,50,20,30,90] (الحل 🔸 مجرب)</b>
<table class="stack"><tbody>
<tr><td><code>lst[1:3]</code></td><td>[50, 20]</td></tr>
<tr><td><code>lst[:-2]</code></td><td>[40, 50, 20]</td></tr>
<tr><td><code>lst[:-2:2]</code></td><td>[40, 20]</td></tr>
<tr><td><code>lst[2:-2]</code></td><td>[20]</td></tr>
<tr><td><code>lst[-2:]</code></td><td>[30, 90]</td></tr></tbody></table></div>

<h2>4. دوال الـ List <span class="sl">سلايد 23 إلى 28</span></h2>
<table class="stack"><thead><tr><th>الدالة</th><th>شنو ترجع</th><th>L1 = [1..7]</th></tr></thead><tbody>
<tr><td><code>len(lst)</code></td><td>عدد العناصر</td><td>7</td></tr>
<tr><td><code>sum(lst)</code></td><td>المجموع</td><td>28</td></tr>
<tr><td><code>min(lst)</code></td><td>أصغر قيمة</td><td>1</td></tr>
<tr><td><code>max(lst)</code></td><td>أكبر قيمة</td><td>7</td></tr></tbody></table>
<div class="box sx"><b>سلايد 26</b>
<pre><code>>>> nums = [3, 41, 12, 9, 74, 15]
>>> print(len(nums))
6
>>> print(max(nums))
74
>>> print(min(nums))
3
>>> print(sum(nums))
154
>>> print(sum(nums)/len(nums))</code></pre>
السلايد مكتوب فيه 25، بس الناتج الصحيح في بايثون <b>25.666666666666668</b> (154 ÷ 6). جربته.</div>
<div class="box sx"><b>سلايد 27: ثلاث طرق نمشي على الـ list</b>
<pre><code>num = [2, 4, 1, 10, 5]

i = 0                      # 1) while بالـ index
while i &lt; len(num):
    print(num[i], end=" ")
    i += 1

for i in num:              # 2) for على العناصر مباشرة
    print(i, end=" ")

for i in range(len(num)):  # 3) for على الـ index
    print(num[i], end=" ")
# كلهم: 2 4 1 10 5</code></pre></div>
<div class="box sx"><b>تمرين سلايد 28 🔸</b>
<pre><code>N = [3,5,8,12,24]
print("Max:", max(N))                 # 24
print("Min:", min(N))                 # 3
print("Average:", sum(N) / len(N))    # 10.4</code></pre></div>

<h2>5. عمليات خاصة <span class="sl">سلايد 29 إلى 32</span></h2>
<table class="stack"><thead><tr><th>العملية</th><th>المعنى</th></tr></thead><tbody>
<tr><td><code>item in lst</code></td><td>True لو موجود</td></tr>
<tr><td><code>item not in lst</code></td><td>True لو ليس موجود</td></tr>
<tr><td><code>ls3 = lst + ls2</code></td><td>دمج (concatenate) قائمتين</td></tr>
<tr><td><code>ls4 = lst * 2</code></td><td>تكرار القائمة مرتين</td></tr>
<tr><td><code>del lst</code></td><td>حذف القائمة</td></tr></tbody></table>
<div class="box sx"><b>سلايد 30 إلى 32</b>
<pre><code>lis = [3,6,9,1]
print(6 in lis)          # True
print(10 not in lis)     # True
print(10 in lis)         # False

L1 = ['A','B','C']
L2 = [3,5]
print(L1 + L2)           # ['A', 'B', 'C', 3, 5]
print(L1 * 3)            # ['A','B','C','A','B','C','A','B','C']

x = [55, 54, 76, 1, 16, 20]
y = ['A', 'B', 'C']
print(5 in x)            # False
print('C' not in y)      # False
print(y + x)             # ['A', 'B', 'C', 55, 54, 76, 1, 16, 20]</code></pre>
الترتيب مهم في +: <code>x + y</code> غير <code>y + x</code>.</div>

<h2>6. دوال الـ List Methods <span class="sl">سلايد 33 إلى 39</span></h2>
<h3>الإضافة</h3>
<table class="stack"><thead><tr><th>الكود (X = [2, 4, 1, 5])</th><th>بعده</th></tr></thead><tbody>
<tr><td><code>X.append(8)</code> عنصر واحد في الآخر</td><td>[2, 4, 1, 5, 8]</td></tr>
<tr><td><code>X.extend([3,9])</code> مجموعة عناصر في الآخر</td><td>[2, 4, 1, 5, 3, 9]</td></tr>
<tr><td><code>X.insert(1,20)</code> عنصر في index معين</td><td>[2, 20, 4, 1, 5]</td></tr>
<tr><td><code>X.insert(3,20)</code></td><td>[2, 4, 1, 20, 5]</td></tr></tbody></table>
<div class="box warn"><b>فرق مهم 🔸</b><code>X.append([3,9])</code> يضيف الـ list كعنصر واحد ← [2, 4, 1, 5, [3, 9]]. أما <code>extend</code> يفكها ويضيف كل عنصر.</div>
<div class="box sx"><b>سلايد 36: الإضافة بالـ +</b>
<pre><code>lis = []
for i in range(3):
    x = int(input(f"Enter the {i} element  "))
    lis = lis+[x]
print("The list is ",lis)
# 7, 4, 8 ← The list is  [7, 4, 8]</code></pre>
نحول x لـ list بـ <code>[x]</code> عشان نقدر نجمعها بـ +.</div>
<h3>الحذف</h3>
<table class="stack"><thead><tr><th>الكود (X = [2, 4, 1, 5])</th><th>بعده</th></tr></thead><tbody>
<tr><td><code>X.remove(4)</code> يحذف أول عنصر قيمته 4</td><td>[2, 1, 5]</td></tr>
<tr><td><code>X.remove(6)</code></td><td><b>ValueError</b> (6 ليس موجود)</td></tr>
<tr><td><code>X.pop()</code> يحذف ويرجع آخر عنصر</td><td>[2, 4, 1]</td></tr>
<tr><td><code>X.pop(2)</code> يحذف ويرجع العنصر في index 2</td><td>[2, 4, 5]</td></tr></tbody></table>
<div class="box key"><b>remove مقابل pop</b>remove تاخذ <b>القيمة</b>. pop تاخذ <b>الـ index</b> (أو بدون شي = الأخير) و<b>ترجع</b> العنصر المحذوف.</div>
<h3>الترتيب</h3>
<table class="stack"><tbody>
<tr><td><code>X.sort()</code></td><td>تصاعدي</td><td>[1, 2, 4, 5]</td></tr>
<tr><td><code>X.sort(reverse=True)</code></td><td>تنازلي</td><td>[5, 4, 2, 1]</td></tr></tbody></table>

<h2>7. تمارين محلولة <span class="sl">سلايد 40 إلى 47</span></h2>
<div class="box sx"><b>سلايد 40 و41</b>
<pre><code>num = []
print(num)                  # []
num.extend([5,7,2])
print(num)                  # [5, 7, 2]
num.insert(2,50)
print(num)                  # [5, 7, 50, 2]
num.sort(reverse=True)
print(num)                  # [50, 7, 5, 2]
print("Sum = ",sum(num))    # Sum =  64</code></pre></div>
<div class="box sx"><b>سلايد 42 و43</b>
<pre><code>L = []
n = int(input("Enter the number of elements "))
for i in range(n):
    x = int(input(f"Enter {i} element "))
    L.append(x)
print("\\nThe list L is ",L)
print("Sum of the List elements = ",sum(L))
print("The minimum value in L is ",min(L))
if 10 in L:
    print("10 is present in L")
else:
    print("10 is not present in L")
# 8, 2, 7 ← [8, 2, 7]، 17، 2، 10 is not present in L</code></pre></div>
<div class="box sx"><b>سلايد 44 🔸</b>
<pre><code>numbers = [1, 5, 3, 8, 5, 0, 7]
print(numbers[::-1])          # [7, 0, 5, 8, 3, 5, 1]
numbers.sort(reverse=True)
print(numbers)                # [8, 7, 5, 5, 3, 1, 0]
print(max(numbers))           # 8
numbers.pop(5)                # يحذف index 5
numbers.insert(3, 4)
numbers.pop()                 # آخر عنصر
name = ['J', 'a', 'n', 'a']
print(numbers + name)</code></pre></div>
<div class="box sx"><b>سلايد 45 🔸</b>
<pre><code>Numbers = []
Numbers.extend([3,5,9])
Numbers.append(25)
Numbers.insert(2, 11)          # بين 5 و 9 ← [3, 5, 11, 9, 25]
Numbers.remove(5)              # [3, 11, 9, 25]
Numbers.sort(reverse=True)     # [25, 11, 9, 3]
print(max(Numbers), min(Numbers))
print(sum(Numbers), sum(Numbers)/len(Numbers))   # 48 12.0</code></pre></div>
<div class="box sx"><b>سلايد 46: المجموع والمتوسط</b>
<pre><code>n = int(input("Enter the number of elements "))
lis = []
total = 0
for i in range(n):
    x = int(input(f"Enter the {i} element  "))
    lis = lis+[x]
for i in range(n):
    total = total + lis[i]
print("Sum of the list items = ", total)
print("Average = ",total/n)
# 5, 6, 8 ← 19 و 6.333333333333333</code></pre></div>
<div class="box sx"><b>سلايد 47 🔸</b>
<pre><code>size = int(input("Enter List size ---> "))
if size &lt;= 0:
    print("Size should be a positive number")
else:
    L = []
    for i in range(size):
        L.append(int(input("Enter list value : ")))
    print("Your list has ....", L)
    print("List Value   Square   Cube")
    for v in L:
        if v > 0:
            print(v, "    ", v**2, "    ", v**3)</code></pre></div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الـ index الموجب والسالب و IndexError، كل أشكال الـ slicing (خصوصًا [::-1] و end-1)، len/sum/min/max، in و + و *، والفرق بين append و extend و insert، و remove و pop، و sort(reverse=True). توقعوا "شنو الناتج" كثير.</div>
`,
defs:[
['List','سلسلة قيم مرتبة من أي نوع بين [ ]','2'],
['Element / Item','قيمة داخل الـ list','2'],
['Mutable','قابلة للتغيير (نضيف ونحذف)','3'],
['Empty list','[ ]','5'],
['Index','رقم مكان العنصر، يبدأ من 0','8'],
['Negative index','يعد من الآخر، -1 = آخر عنصر','11'],
['IndexError','الوصول لعنصر ليس موجود','10'],
['Slicing','List[start:end:step] من start إلى end-1','15'],
['[::-1]','يعكس الـ list','21'],
['len / sum / min / max','العدد، المجموع، الأصغر، الأكبر','24،25'],
['in / not in','فحص وجود عنصر','29'],
['+ و *','دمج وتكرار','29'],
['append(val)','يضيف عنصر في الآخر','33'],
['extend([...])','يضيف مجموعة عناصر في الآخر','33'],
['insert(idx,val)','يضيف عنصر في index معين','33'],
['remove(val)','يحذف أول عنصر بهذي القيمة، ValueError لو ليس موجود','35،37'],
['pop() / pop(idx)','يحذف ويرجع الأخير أو العنصر في idx','35'],
['sort() / sort(reverse=True)','ترتيب تصاعدي / تنازلي','38']],
quiz:[
['num = [2,4,1,10,5]. شنو num[-3]؟',['4','1','10','IndexError'],1,'سلايد 12.'],
['num = [2,4,1,10,5]. شنو num[5]؟',['5','2','IndexError','None'],2,'سلايد 12.'],
['Numbers = [4,7,24,14,25,9]. شنو Numbers[1:5]؟',['[7,24,14,25,9]','[7,24,14,25]','[4,7,24,14,25]','[7,24,14]'],1,'end-1.'],
['Numbers = [4,7,24,14,25,9]. شنو Numbers[::-2]؟',['[9,14,7]','[4,24,25]','[9,25,14]','[7,14,9]'],0,'سلايد 20.'],
['lst = [40,50,20,30,90]. شنو lst[:-2]؟',['[40,50,20]','[30,90]','[40,50]','[20,30,90]'],0,'سلايد 22.'],
['شنو يسوي list[::-1]؟',['يحذف الأخير','يعكس الـ list','يرجع أول عنصر','خطأ'],1,'سلايد 21.'],
['X = [2,4,1,5]. بعد X.insert(1,20)؟',['[2,20,4,1,5]','[20,2,4,1,5]','[2,4,1,5,20]','[2,1,20,5]'],0,'سلايد 34.'],
['X = [2,4,1,5]. بعد X.pop(2)؟',['[2,4,5]','[2,1,5]','[4,1,5]','[2,4,1]'],0,'يحذف index 2 (القيمة 1).'],
['X = [2,4,1,5]. X.remove(6) يعطي:',['[2,4,1,5]','IndexError','ValueError','None'],2,'سلايد 37.'],
['شنو يطبع print([1,2] * 2)؟',['[2,4]','[1,2,1,2]','[[1,2],[1,2]]','Error'],1,'تكرار.'],
['شنو يطبع print(5 in [55,54,76])؟',['True','False','Error','55'],1,'سلايد 32.'],
['الفرق بين append و extend:',['ما فيه فرق','append عنصر واحد، extend مجموعة','extend عنصر واحد','append في البداية'],1,'سلايد 33.'],
['num=[5,7,50,2]. بعد num.sort(reverse=True)؟',['[2,5,7,50]','[50,7,5,2]','[2,50,7,5]','[50,2,7,5]'],1,'سلايد 41.'],
['ليش الـ list اسمها mutable؟',['لأنها مرتبة','لأننا نقدر نغيرها','لأن فيها أنواع مختلفة','لأنها تبدأ من 0'],1,'سلايد 3.']],
sum:`<h3>Topic 7: Lists</h3><ul>
<li>A list is an ordered, mutable sequence of values of any type, written in square brackets; [] is an empty list.</li>
<li>Indexing starts at 0; negative indices count from the end; an index that does not exist raises IndexError.</li>
<li>Slicing: list[start:end:step] returns items from start to end − 1; [::-1] reverses the list.</li>
<li>Functions: len, sum, min, max.</li>
<li>Operations: in, not in, + (concatenate), * (repeat), del.</li>
<li>Methods: append(val), extend([..]), insert(idx, val); remove(val) (ValueError if missing), pop(), pop(idx); sort(), sort(reverse=True).</li>
<li>Loop through a list with while and an index, for item in list, or for i in range(len(list)).</li></ul>`});
