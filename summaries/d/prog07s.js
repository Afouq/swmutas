reg('prog',{id:'t07s',t:'Topic 7: المجموعات (Sets)',en:'Topic 7: Sets',
src:'المصدر: Topic 7 - Set (PDF من 18 صفحة). كل الـ Set داخل الاختبار. ⛔ Topic 7 - Tuples مستثناة كلها، فما شرحتها.',
body:`
<div class="box warn"><b>المستثنى</b>كل سلايدات الـ <b>Tuples</b> ما تدخل في الاختبار.</div>
<h2>1. أساسيات الـ Set <span class="sl">سلايد 2 و3</span></h2>
<ul><li>الـ <b>set</b> = مجموعة <b>غير مرتبة unordered</b> و<b>بدون index</b> و<b>ما تسمح بالتكرار</b>.</li>
<li>نكتبها بـ <b>أقواس معقوفة { }</b>.</li>
<li>القيم اسمها elements أو items.</li>
<li>نقدر نضيف ونحذف وندور، فهي <b>mutable</b>.</li>
<li>كل عنصر <b>unique</b> (ما يتكرر) ولازم يكون <b>immutable</b>.</li>
<li>نستخدمها لعمليات الرياضيات: <b>union</b> و <b>intersection</b> و <b>symmetric difference</b>.</li></ul>
<table class="stack"><thead><tr><th></th><th>List</th><th>Dictionary</th><th>Set</th></tr></thead><tbody>
<tr><td>الأقواس</td><td>[ ]</td><td>{key: value}</td><td>{ }</td></tr>
<tr><td>مرتبة؟</td><td>نعم</td><td>نعم</td><td><b>لا</b></td></tr>
<tr><td>index؟</td><td>نعم</td><td>بالـ key</td><td><b>لا</b></td></tr>
<tr><td>تكرار؟</td><td>مسموح</td><td>الـ keys لا</td><td><b>لا</b></td></tr>
<tr><td>الفاضية</td><td>[]</td><td>{} أو dict()</td><td><b>set()</b></td></tr></tbody></table>
<div class="box ex"><b>تشبيه</b>الـ set مثل كشف الحضور: اسمك ينكتب مرة وحدة بس، حتى لو دخلتوا الصف مرتين. والترتيب ما يهم.</div>

<h2>2. الإنشاء <span class="sl">سلايد 4 و5</span></h2>
<pre><code>S1 = {10, 20, 30, 40}
S2 = {'crunchy frog', 'ram bladder', 'lark vomit'}
S3 = {'spam', 2.0, 5, (10, 20)}     # أنواع مختلفة
SetC = set()                         # empty set</code></pre>
<div class="box warn"><b>فخ مهم 🔸</b><code>{}</code> تسوي <b>dictionary</b> فاضية، ليس set! الـ set الفاضية لازم <code>set()</code>، وبعدين نضيف بـ <code>add()</code>.</div>
<div class="box sx"><b>سلايد 5</b>
<pre><code>SetA = {2,5,6,8,2,5,9,10}
SetB = {3,5,8,7,6,9,1,12}
SetC = set()   # empty set
print(SetA,SetB,SetC)
print(type(SetC))</code></pre>
<pre><code>{2, 5, 6, 8, 9, 10} {1, 3, 5, 6, 7, 8, 9, 12} set()
&lt;class 'set'></code></pre>
لاحظوا: 2 و 5 المكررين في SetA <b>انحذفوا تلقائيًا</b>.</div>

<h2>3. الوصول <span class="sl">سلايد 6</span></h2>
<p>عناصر الـ set <b>ما نقدر نوصل لها بالـ index أو الـ slicing</b>. هي mutable، بس لأنها unordered، الـ index <b>ما له معنى</b>. 🔸 نقدر نمشي عليها بـ for أو نفحص بـ in.</p>
<pre><code>s = {1, 2, 3}
s[0]          # TypeError 🔸
for x in s:   # يشتغل 🔸
    print(x)</code></pre>

<h2>4. الدوال والعمليات <span class="sl">سلايد 7 و8</span></h2>
<table class="stack"><thead><tr><th>الكود</th><th>المعنى</th></tr></thead><tbody>
<tr><td><code>len(s)</code></td><td>عدد العناصر</td></tr>
<tr><td><code>min(s)</code> / <code>max(s)</code></td><td>الأصغر / الأكبر</td></tr>
<tr><td><code>sum(s)</code></td><td>المجموع</td></tr>
<tr><td><code>item in s</code></td><td>True لو موجود</td></tr>
<tr><td><code>item not in s</code></td><td>True لو ليس موجود</td></tr>
<tr><td><code>del s</code></td><td>يحذف الـ set</td></tr></tbody></table>

<h2>5. الـ Set Methods <span class="sl">سلايد 9 إلى 12</span></h2>
<table class="stack"><thead><tr><th>الدالة</th><th>شنو تسوي</th></tr></thead><tbody>
<tr><td><code>s.add(val)</code></td><td>تضيف عنصر واحد</td></tr>
<tr><td><code>s.update(seq)</code></td><td>تضيف مجموعة عناصر</td></tr>
<tr><td><code>s.remove(val)</code></td><td>تحذف العنصر، و<b>KeyError</b> لو ليس موجود</td></tr>
<tr><td><code>s.discard(val)</code></td><td>تحذف العنصر <b>بدون خطأ</b> لو ليس موجود</td></tr>
<tr><td><code>s.pop()</code></td><td>تحذف وترجع عنصر <b>عشوائي arbitrary</b>، KeyError لو فاضية</td></tr>
<tr><td><code>s.clear()</code></td><td>تحذف كل العناصر</td></tr>
<tr><td><code>s.copy()</code></td><td>نسخة (shallow copy)</td></tr></tbody></table>
<div class="box key"><b>remove مقابل discard</b>الاثنين يحذفون. الفرق لو العنصر <b>ليس موجود</b>: remove تطلع KeyError، و discard تسكت.</div>
<div class="box key"><b>pop في الـ set مقابل الـ list</b>في الـ list تحذف <b>الأخير</b>. في الـ set تحذف <b>أي عنصر</b>، لأن ما فيه ترتيب.</div>

<h2>6. عمليات الرياضيات <span class="sl">سلايد 13 إلى 15</span></h2>
<p>مع <code>s = {1,2,3,4,5}</code> و <code>s2 = {4,5,6,7,8}</code>:</p>
<table class="stack"><thead><tr><th>العملية</th><th>Method</th><th>Operator</th><th>المعنى</th><th>النتيجة</th></tr></thead><tbody>
<tr><td>Union</td><td><code>s.union(s2)</code></td><td><code>s | s2</code></td><td>كل العناصر من الاثنين</td><td>{1,2,3,4,5,6,7,8}</td></tr>
<tr><td>Intersection</td><td><code>s.intersection(s2)</code></td><td><code>s &amp; s2</code></td><td>المشترك بينهم</td><td>{4,5} 🔸</td></tr>
<tr><td>Difference</td><td><code>s.difference(s2)</code></td><td><code>s - s2</code></td><td>اللي في الأولى بس</td><td>{1,2,3}</td></tr></tbody></table>
<div class="box warn"><b>انتبهوا 🔸</b><code>s - s2</code> غير <code>s2 - s</code>. الثانية = {6, 7, 8}.</div>
<div class="box sx"><b>سلايد 13 و15</b>
<pre><code>s = {1,2,3,4,5}
s2 = {4,5,6,7,8}
print(s.union(s2))        # {1, 2, 3, 4, 5, 6, 7, 8}
print(s | s2)             # {1, 2, 3, 4, 5, 6, 7, 8}
print(s.difference(s2))   # {1, 2, 3}
print(s - s2)             # {1, 2, 3}</code></pre></div>

<h2>7. التمارين <span class="sl">سلايد 16 إلى 18</span></h2>
<div class="box sx"><b>سلايد 16: Example 1 with solution</b>
<pre><code>st = set()
st.add(5)
st.add(7)
st.add(2)
print(sum(st))       # 14
st.remove(7)
st.add("Python")
print(st)            # {2, 'Python', 5}</code></pre>
ترتيب الطباعة ممكن يختلف لأن الـ set unordered.</div>
<div class="box sx"><b>سلايد 17 🔸</b>
<pre><code>s = set()
n = int(input("How many elements? "))
for i in range(n):
    s.add(int(input("Enter element: ")))
print(s)
print("Sum:", sum(s))
print("Min:", min(s), "Max:", max(s))
if 10 in s:
    print("10 is present")
else:
    print("10 is not present")</code></pre></div>
<div class="box sx"><b>سلايد 18 🔸</b>
<pre><code>set1 = {'a', 'k', 'm', 'z'}
set2 = {'b', 'k', 'z', 'x'}
print(set1, set2)
print(set1 - set2)   # في 1 بس: a m
print(set2 - set1)   # في 2 بس: b x
print(set1 &amp; set2)   # المشترك: k z</code></pre></div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: صفات الـ set (unordered، بدون index، بدون تكرار)، set() مقابل {}، add و update، remove مقابل discard، pop عشوائي، و union | و intersection &amp; و difference -.</div>
`,
defs:[
['Set','مجموعة unordered بدون index وبدون تكرار، بين { }','2'],
['Unique','كل عنصر يظهر مرة وحدة بس','3'],
['set()','الطريقة الوحيدة لإنشاء set فاضية','5'],
['Unindexed','ما نقدر نستخدم index أو slicing','6'],
['add(val)','تضيف عنصر واحد','9'],
['update(seq)','تضيف مجموعة عناصر','9'],
['remove(val)','تحذف، و KeyError لو ليس موجود','10'],
['discard(val)','تحذف بدون خطأ لو ليس موجود','10'],
['pop()','تحذف وترجع عنصر عشوائي','11'],
['clear()','تحذف كل العناصر','11'],
['copy()','shallow copy','12'],
['union / |','كل العناصر من المجموعتين','13'],
['intersection / &','العناصر المشتركة','14'],
['difference / -','العناصر اللي في الأولى بس','15']],
quiz:[
['شنو يطبع print({2,5,6,2,5})؟',['{2,5,6,2,5}','{2, 5, 6}','[2,5,6]','Error'],1,'التكرار ينحذف.'],
['كيف ننشئ set فاضية؟',['{}','[]','set()','()'],2,'سلايد 5.'],
['s = {1,2,3}. شنو يصير مع s[0]؟',['1','خطأ','0','None'],1,'سلايد 6.'],
['الفرق بين remove و discard:',['ما فيه فرق','remove تطلع خطأ لو العنصر ليس موجود، discard لا','discard تطلع خطأ','remove تحذف الكل'],1,'سلايد 10.'],
['s.pop() في الـ set تحذف:',['الأول','الأخير','عنصر عشوائي','الأصغر'],2,'سلايد 11.'],
['{1,2,3,4,5} | {4,5,6,7,8}',['{4,5}','{1,2,3}','{1,2,3,4,5,6,7,8}','{6,7,8}'],2,'union.'],
['{1,2,3,4,5} - {4,5,6,7,8}',['{1,2,3}','{6,7,8}','{4,5}','{1,2,3,6,7,8}'],0,'سلايد 15.'],
['{1,2,3,4,5} &amp; {4,5,6,7,8}',['{4,5}','{1,2,3}','{}','{1,...,8}'],0,'intersection.'],
['شنو يطبع؟<pre><code>st=set()\nst.add(5); st.add(7); st.add(2)\nprint(sum(st))</code></pre>',['14','572','Error','3'],0,'سلايد 16.'],
['أي وحدة تضيف أكثر من عنصر مرة وحدة؟',['add','update','append','insert'],1,'سلايد 9.']],
sum:`<h3>Topic 7: Sets (Tuples excluded)</h3><ul>
<li>A set is an unordered, unindexed, mutable collection written in curly braces; it does not allow duplicates, and each element must be immutable.</li>
<li>Create an empty set with set() ({} creates an empty dictionary).</li>
<li>Elements cannot be accessed by index or slicing.</li>
<li>Functions: len, min, max, sum; operations: in, not in, del.</li>
<li>Methods: add, update, remove (KeyError if missing), discard (no error), pop (arbitrary element), clear, copy.</li>
<li>Math operations: union (|), intersection (&amp;), difference (-).</li></ul>`});
