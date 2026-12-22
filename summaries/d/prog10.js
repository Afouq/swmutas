reg('prog',{id:'t10',t:'Topic 10: التعامل مع الملفات (Files)',en:'Topic 10: File Handling',
src:'المصدر: Topic 10، سلايد 1 إلى 29. ⛔ سلايد 30 إلى 45 مستثناة. الأمثلة على ملف text.txt فيه 4 أسطر، وجربتها في بايثون.',
body:`
<div class="box warn"><b>المستثنى</b>سلايد 30 إلى 45 <b>ما تدخل</b>.</div>
<h2>1. شنو هو الملف؟ <span class="sl">سلايد 2 و3</span></h2>
<p>الـ <b>file</b> = سلسلة حروف أو بيانات محفوظة في <b>أجهزة التخزين</b> (مثل ملفات الموسيقى والفيديو والنص).</p>
<p><b>ليش نحتاجه؟</b> يشتغل كـ <b>secondary memory</b>، والبيانات <b>ما تنمسح لما ينطفي الجهاز</b>، عشان <b>نحفظ البيانات بشكل دائم</b>. 🔸 المتغيرات تنمسح أول ما يخلص البرنامج.</p>
<table class="stack"><thead><tr><th>Binary file</th><th>Text file</th></tr></thead><tbody>
<tr><td>بيانات binary يقراها <b>الكمبيوتر بس</b></td><td>نص بسيط بدون encoding خاص، ينفتح في أي text editor</td></tr>
<tr><td>صور، صوت، فيديو، zip</td><td>txt, XML, html, CSS, RTF, csv, cfg</td></tr></tbody></table>

<h2>2. العمليات <span class="sl">سلايد 4</span></h2>
<p><b>Open</b>، <b>Read</b>، <b>Write</b>، <b>Append</b>، <b>Close</b>. وغيرها: Rename و Delete. <b>أي عملية لازم نفتح الملف أول</b>.</p>

<h2>3. الفتح والإغلاق <span class="sl">سلايد 5 إلى 7</span></h2>
<pre><code>f = open(file_name, mode)
f = open('abc.txt', 'r')
...
f.close()</code></pre>
<ul><li><code>open()</code> دالة جاهزة، تاخذ <b>argument واحد على الأقل</b>، وترجع <b>file object</b> نستخدمه للقراءة والكتابة.</li>
<li>الـ <b>mode</b> يحدد العملية. <b>الافتراضي 'r'</b>.</li>
<li><code>close()</code> تكتب أي بيانات ما انكتبت (flush) وتسكر الملف، وبعدها ما نقدر نكتب. بايثون تسكره تلقائيًا لو الـ object انعطى ملف ثاني، بس <b>العادة الصحيحة نسكره بنفسنا</b>.</li></ul>
<table class="stack"><thead><tr><th>Mode</th><th>الاسم</th><th>لو الملف ليس موجود</th><th>لو موجود 🔸</th></tr></thead><tbody>
<tr><td><code>'r'</code></td><td>Read</td><td><b>خطأ</b></td><td>يقرأ</td></tr>
<tr><td><code>'w'</code></td><td>Write</td><td>ينشئه</td><td><b>يمسح المحتوى</b> ويكتب من جديد</td></tr>
<tr><td><code>'a'</code></td><td>Append</td><td>ينشئه</td><td>يضيف في <b>الآخر</b></td></tr>
<tr><td><code>'x'</code></td><td>Create</td><td>ينشئه</td><td><b>خطأ</b></td></tr></tbody></table>
<div class="box sx"><b>سلايد 8: فتح ملف ليس موجود</b>
<pre><code>file = open('txt.txt')
# FileNotFoundError: [Errno 2] No such file or directory: 'txt.txt'</code></pre></div>

<h2>4. القراءة <span class="sl">سلايد 9 إلى 21</span></h2>
<p>الملف text.txt اللي في السلايدات:</p>
<pre><code>Hello
Python Programming
Good Morning
How are you?</code></pre>
<table class="stack"><thead><tr><th>الـ Method</th><th>تقرأ</th><th>ترجع</th></tr></thead><tbody>
<tr><td><code>read()</code></td><td>كل الملف</td><td>string</td></tr>
<tr><td><code>read(n)</code></td><td>n حرف</td><td>string</td></tr>
<tr><td><code>readline()</code></td><td>سطر واحد (الحالي)</td><td>string</td></tr>
<tr><td><code>readlines()</code></td><td>كل الأسطر</td><td><b>list</b></td></tr></tbody></table>
<div class="box sx"><b>read() سلايد 10</b>
<pre><code>file = open('text.txt')
data = file.read()
print(data)
type(data)        # str</code></pre>
يطبع الأسطر الأربعة كاملة.</div>
<div class="box sx"><b>read(n) سلايد 12</b>
<pre><code>file = open('text.txt')
data = file.read(7)
print(data)
print(type(data))
file.close()</code></pre>
<pre><code>Hello
P
&lt;class 'str'></code></pre>
ليش 7 حروف طلعت كذا؟ H e l l o (5) + <b>\\n</b> (1) + P (1) = 7. و<b>بايثون تتذكر وين وقفت</b>: لو قرينا 7 ثانية تبدأ بعد P ← "ython P". 🔸 جربتها.</div>
<div class="box sx"><b>readline() سلايد 13</b>
<pre><code>file = open('text.txt')
line1 = file.readline()
line2 = file.readline()
print(line1)
print(line2)
print(type(line1))
file.close()</code></pre>
<pre><code>Hello

Python Programming

&lt;class 'str'></code></pre>
فيه <b>سطر فاضي</b> بعد كل سطر، لأن readline ترجع السطر ومعه <code>\\n</code>، و print تضيف <code>\\n</code> ثانية.</div>
<div class="box sx"><b>readlines() سلايد 16</b>
<pre><code>file = open('text.txt')
data = file.readlines()
print(data)
print(type(data))
file.close()</code></pre>
<pre><code>['Hello\\n', 'Python Programming \\n', 'Good Morning \\n', 'How are you?']
&lt;class 'list'></code></pre>
آخر سطر ما فيه \\n لأنه آخر الملف.</div>
<div class="box sx"><b>سلايد 17: loop على الأسطر</b>
<pre><code>file = open('text.txt')
data = file.readlines()
for i in data:
    print(i,end="")
file.close()</code></pre>
<code>end=""</code> عشان ما يطلع سطر فاضي (السطر فيه \\n أصلًا).</div>
<div class="box sx"><b>سلايد 18 و19: قراءة السطر الخامس بس</b>
<pre><code>file = open('fruit.txt')
data = file.readlines()
print(data[4])     # الخامس = index 4
file.close()</code></pre></div>
<div class="box sx"><b>سلايد 20 و21: أطول سطر</b>
<pre><code>fname=input("Enter File Name: ")
fi=open(fname)
lline=""
data=fi.readlines()
for i in data:
    if len(i) > len(lline):
        lline=i
print("Longest Line has ",len(lline)," characters")
print(lline)
fi.close()</code></pre>
مع carroll.txt ← 42 حرف: "the jaws that bite, the claws that catch," (41 حرف + \\n = 42). 🔸</div>
<div class="box sx"><b>سلايد 11: تمرين</b>المطلوب: نقرأ الملف، نحول كل نقطة "." إلى ":"، نطلع الأرقام الصحيحة اللي في النص، ونحسب عدد الكلمات. الحل 🔸:
<pre><code>import re
f = open('x.txt')
text = f.read()
f.close()
print(text.replace('.', ':'))       # كل نقطة ← نقطتين
print(re.findall(r'\\d+', text))     # ['9', '11']
print(len(text.split()))            # عدد الكلمات: 36</code></pre></div>
<div class="box sx"><b>سلايد 14 و15: تمارين</b>14: نقرأ اسم الطالب ودرجته من ملف، الأسماء في list والدرجات في list ثانية، بشرط الدرجة صحيحة (من 0 إلى 100). 15: نقرأ 3 أسطر، كل سطر اسم مريض وعمره بينهم مسافة، ونحطهم في dictionary (الاسم key والعمر value). الحل 🔸:
<pre><code># أسماء ودرجات (كل سطر: name mark)
names = []
marks = []
f = open('students.txt')
for line in f.readlines():
    parts = line.split()
    name = parts[0]
    mark = int(parts[1])
    if 0 &lt;= mark &lt;= 100:
        names.append(name)
        marks.append(mark)
f.close()
print(names, marks)

# 3 مرضى في dictionary
patients = {}
f = open('patients.txt')
for i in range(3):
    name, age = f.readline().split()
    patients[name] = int(age)
f.close()
print(patients)</code></pre></div>

<h2>5. الكتابة <span class="sl">سلايد 22 إلى 24</span></h2>
<table class="stack"><tbody>
<tr><td><code>write(string)</code></td><td>تكتب string واحد</td></tr>
<tr><td><code>writelines(list)</code></td><td>تكتب list من الـ strings</td></tr></tbody></table>
<div class="box warn"><b>انتبهوا</b> <span class="sl">سلايد 22</span>الكتابة (mode 'w') <b>تمسح كل المحتوى القديم</b>. 🔸 لو تبون تضيفون بدون مسح استخدموا 'a'.</div>
<div class="box sx"><b>سلايد 23</b>
<pre><code>f=open('test.txt','w')
f.write("Welcome\\n")
f.write("In the Python Programming\\n")
f.write("World")
print("Data written to file successfully\\n")
f.close()</code></pre>
write <b>ما تضيف سطر جديد تلقائيًا</b>، عشان كذا نكتب <code>\\n</code> بنفسنا.</div>
<div class="box sx"><b>سلايد 24</b>
<pre><code>f=open('test.txt','w')
fruits_list=['Apple\\n','Orange\\n','Grapes\\n','Banana']
f.writelines(fruits_list)
f.close()
print('All lines from the fruits list written to the file...')</code></pre></div>

<h2>6. تمارين محلولة <span class="sl">سلايد 25 إلى 29</span></h2>
<div class="box sx"><b>سلايد 25: نسخ ملف</b>
<pre><code>f1=open('input.txt','r')
f2=open('output.txt','w')
f2.write(f1.read())
f1.close()
f2.close()
print("Data copy successfully")</code></pre></div>
<div class="box sx"><b>سلايد 26 و27: المدن الأقل من 10 حروف</b>
<pre><code>f = open('cities.txt','r')
o = open('newcities.txt','w')
cities = f.readlines()
print(cities)
for i in cities:
    print(len(i.strip()))
    if len(i.strip())&lt;10:
        o.write(i)</code></pre>
<code>strip()</code> تشيل \\n عشان الطول يكون صحيح. 🔸 الكود في السلايد ما يسكر الملفات؛ الأفضل نضيف <code>f.close()</code> و <code>o.close()</code>.</div>
<div class="box sx"><b>سلايد 28 و29: بدون تكرار</b>
<pre><code>lst = []
f = open('names.txt','r')
o = open('noduplicate.txt','w')
names = f.readlines()
print(names)
for i in names:
    if i not in lst:
        lst+=[i]
o.writelines(lst)</code></pre>
🔸 ملاحظة: آخر اسم في الملف (Olivia) ما بعده \\n، فـ "Olivia" غير "Olivia\\n" وممكن ينكتب مرتين. الحل: نقارن بعد <code>strip()</code>.</div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الـ modes الأربعة (وش يصير لو الملف موجود أو لا)، الفرق بين read و read(n) و readline و readlines (والنوع اللي ترجعه)، ليش يطلع سطر فاضي مع readline، write و writelines، وإن 'w' تمسح المحتوى.</div>
`,
defs:[
['File','بيانات محفوظة في التخزين بشكل دائم','2'],
['Binary file','يقراه الكمبيوتر بس: صور، صوت، zip','3'],
['Text file','نص بسيط ينفتح في text editor: txt, csv, html','3'],
['open(name, mode)','يفتح الملف ويرجع file object؛ الـ mode الافتراضي r','5'],
['close()','يسكر الملف ويكتب البيانات المعلقة','6'],
["'r'",'قراءة؛ خطأ لو الملف ليس موجود','7'],
["'w'",'كتابة؛ ينشئ الملف أو يمسح محتواه','7،22'],
["'a'",'إضافة في الآخر؛ ينشئ الملف لو ليس موجود','7'],
["'x'",'إنشاء؛ خطأ لو الملف موجود','7'],
['FileNotFoundError','فتح ملف ليس موجود للقراءة','8'],
['read()','يقرأ كل الملف كـ string','10'],
['read(n)','يقرأ n حرف','12'],
['readline()','يقرأ سطر واحد مع \\n','13'],
['readlines()','يقرأ كل الأسطر في list','16'],
['write(string)','يكتب string واحد','22'],
['writelines(list)','يكتب list من الـ strings','22']],
quiz:[
['الـ mode الافتراضي في open():',['w','r','a','x'],1,'سلايد 5.'],
['فتح ملف ليس موجود بـ r:',['ينشئه','FileNotFoundError','يرجع ملف فاضي','None'],1,'سلايد 8.'],
['أي mode يطلع خطأ لو الملف موجود؟',['r','w','a','x'],3,'سلايد 7.'],
['أي mode يمسح المحتوى القديم؟',['r','w','a','x'],1,'سلايد 22.'],
['readlines() ترجع:',['string','list','dict','int'],1,'سلايد 16.'],
['الملف فيه Hello ثم Python... شنو يرجع read(7)؟',['Hello P','Hello\\nP','Hello Py','Python '],1,'سلايد 12: الـ \\n حرف.'],
['ليش يطلع سطر فاضي بعد كل print(file.readline())؟',['خطأ في الملف','لأن السطر فيه \\n وprint تضيف واحد ثاني','لأن readline تقرأ سطرين','بسبب close'],1,'سلايد 13.'],
['data = f.readlines(). كيف نطبع السطر الخامس؟',['data[5]','data[4]','data(5)','f.readline(5)'],1,'سلايد 19.'],
['write() تضيف سطر جديد تلقائيًا؟',['نعم','لا، نكتب \\n بنفسنا','بس في mode a','بس مع writelines'],1,'سلايد 23.'],
['أي نوع ملف csv؟',['Binary','Text','Image','Zip'],1,'سلايد 3.'],
['قبل أي عملية على الملف لازم:',['نسكره','نفتحه','نمسحه','نسميه'],1,'سلايد 4.']],
sum:`<h3>Topic 10: File Handling (slides 1–29; 30–45 excluded)</h3><ul>
<li>A file stores data permanently in storage. Binary files (images, audio, zip) vs text files (txt, csv, html).</li>
<li>Operations: open, read, write, append, close (also rename, delete); a file must be opened first.</li>
<li>f = open(name, mode) returns a file object; default mode is 'r'. Modes: 'r' read (error if missing), 'w' write (creates or overwrites), 'a' append (creates if missing), 'x' create (error if exists). Always call close().</li>
<li>Reading: read() whole file as a string; read(n) n characters (Python remembers the position); readline() one line including \\n; readlines() all lines as a list.</li>
<li>Writing: write(string) and writelines(list); writing in 'w' mode erases previous content.</li>
<li>Exercises: copy a file, longest line, filter cities shorter than 10 characters, remove duplicate names.</li></ul>`});
