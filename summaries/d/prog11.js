reg('prog',{id:'t11',t:'Topic 11: الـ Modules والـ Packages',en:'Topic 11: Modules and Packages',
src:'المصدر: Topic 11، سلايد 1 إلى 18. كثير من الكود في السلايدات صور (Jupyter)، وقريتها من الصور وكتبتها هنا.',
body:`
<h2>1. شنو هو الـ Module؟ <span class="sl">سلايد 2</span></h2>
<p>الـ <b>module</b> = <b>ملف</b> فيه مجموعة دوال أو أوامر، نضمه لبرنامجنا عشان نستخدم اللي فيه.</p>
<ul><li>برنامج ثاني يقدر <b>يستورده (import)</b> ويستخدم دواله.</li>
<li>برامج <b>قابلة لإعادة الاستخدام (reusable)</b>.</li>
<li>الـ module يقدر يستورد modules ثانية.</li></ul>
<div class="box ex"><b>مثال من الحياة</b>الـ module مثل علبة أدوات جاهزة: بدال ما تصنعون مفك كل مرة، تفتحون العلبة وتاخذون المفك.</div>

<h2>2. مكتبة بايثون القياسية <span class="sl">سلايد 3 إلى 5</span></h2>
<ul><li>الـ <b>standard library</b> فيها modules كثيرة تجي مع أي تثبيت لبايثون (<b>built-in library</b>). مثال: <code>re</code> (درسناها في Topic 8).</li>
<li>تحل المشاكل بسرعة.</li>
<li>بعض المكتبات <b>ليس موجودة</b> مع بايثون الأساسي، ولازم <b>نثبتها لحالها</b> قبل الاستخدام. مثال: <code>pendulum</code>.</li></ul>
<div class="box sx"><b>سلايد 4: استيراد مكتبة ليس مثبتة</b>
<pre><code>import pendulum
# ModuleNotFoundError: No module named 'pendulum'</code></pre>
الحل: نثبتها في Jupyter:
<pre><code>!pip install pendulum</code></pre></div>
<div class="box sx"><b>سلايد 5: استخدام pendulum (للوقت والتاريخ)</b>
<pre><code>import pendulum
print(pendulum.now())                # الوقت الحالي بالمنطقة المحلية
print(pendulum.now('UTC'))           # بتوقيت UTC
print(pendulum.now('Asia/Muscat'))   # بتوقيت مسقط</code></pre></div>

<h2>3. إنشاء module خاص فيك <span class="sl">سلايد 6 و7</span></h2>
<p>الـ module هو <b>مجرد برنامج بايثون (.py)</b>. ننشئه بطريقتين:</p>
<ol><li>أي <b>text editor</b>: Notepad, Spyder, VSCode...</li>
<li>في Jupyter بالأمر السحري <code>%%writefile</code>: يحفظ محتوى الخلية كملف.</li></ol>
<pre><code>%%writefile hello.py
def say():
    print("Hello")</code></pre>
<p>🔸 الدالة say مثال مني؛ المهم إن <code>%%writefile hello.py</code> يكون <b>أول سطر</b> في الخلية.</p>
<table class="stack"><thead><tr><th>الطريقة</th><th>الكتابة</th><th>كيف نستدعي الدالة</th></tr></thead><tbody>
<tr><td>استيراد الـ module كامل</td><td><code>import modu</code></td><td><code>modu.fun()</code></td></tr>
<tr><td>استيراد دوال معينة</td><td><code>from modu import f1, f2</code></td><td><code>f1()</code> مباشرة</td></tr>
<tr><td>استيراد كل شي</td><td><code>from modu import *</code></td><td><code>f1()</code> مباشرة</td></tr>
<tr><td>اسم مستعار (alias)</td><td><code>import modu as m</code></td><td><code>m.fun()</code></td></tr></tbody></table>
<p>تسمية الـ module نفس قواعد تسمية المتغيرات <span class="sl">سلايد 7</span>. و<b>ما نكتب .py</b> في import.</p>
<div class="box sx"><b>سلايد 8: greeting.py</b>
<pre><code>%%writefile greeting.py
def wishes(name):
    print("Welcome ", name)</code></pre>
<pre><code>import greeting
greeting.wishes("Ahmed")</code></pre>
<pre><code>Welcome  Ahmed</code></pre>
فيه <b>مسافتين</b> بين Welcome و Ahmed: وحدة داخل النص، ووحدة تضيفها print بين الـ arguments.</div>
<div class="box sx"><b>سلايد 9: alias</b>
<pre><code>import greeting as gr
gr.wishes("Sara")      # Welcome  Sara</code></pre></div>

<h2>4. تمارين <span class="sl">سلايد 10 إلى 12</span></h2>
<div class="box sx"><b>سلايد 10: stringmodule</b>
المطلوب: module اسمه stringmodule فيه <code>joinstr(string1, string2)</code> ترجع الدمج، و <code>repeatstr(string, n)</code> ترجع النص مكرر n مرة.
<pre><code>%%writefile stringmodule.py
def joinstr(string1, string2):
    return string1 + string2

def repeatstr(string, n):
    return string * n</code></pre>
<pre><code>import stringmodule
print(stringmodule.joinstr("Python ", "version 3.9"))
print(stringmodule.repeatstr("Python", 4))</code></pre>
<pre><code>Python version 3.9
PythonPythonPythonPython</code></pre></div>
<div class="box sx"><b>سلايد 11 و12: fileHandling.py</b>
المطلوب: <code>readfile(fileName)</code> تفتح الملف وترجع محتواه، و <code>checkstr(fileContent)</code> تطبع الكلمات اللي طولها من 2 إلى 4 حروف. (سلايد 12 صورة الحل)
<pre><code>%%writefile fileHandling.py
import re
def readfile(fileName):
    f = open(fileName)
    data = f.read()
    f.close()
    return data

def checkstr(fileContent):
    print(re.findall(r'\\b\\w{2,4}\\b', fileContent))</code></pre>
<pre><code>import fileHandling
content = fileHandling.readfile('text.txt')
fileHandling.checkstr(content)</code></pre>
<code>\\b</code> حد الكلمة، و <code>\\w{2,4}</code> من 2 إلى 4 حروف. لاحظوا إن الـ module نفسه يستورد re، يعني <b>module يستورد module</b>.</div>

<h2>5. الدالة dir() <span class="sl">سلايد 13</span></h2>
<p><code>dir(module)</code> ترجع <b>list مرتبة (sorted) من الـ strings</b> فيها أسماء الدوال والمتغيرات اللي في الـ module.</p>
<pre><code>import stringmodule
print(dir(stringmodule))
# [..., '__name__', ..., 'joinstr', 'repeatstr']</code></pre>
<p>الأسماء اللي تبدأ بـ <code>__</code> بايثون تضيفها تلقائيًا، وبعدها دوالنا. 🔸 الحروف الكبيرة والـ _ تجي قبل الصغيرة في الترتيب.</p>

<h2>6. الـ Packages <span class="sl">سلايد 14 إلى 17</span></h2>
<p>الـ <b>package</b> = <b>مجلد (folder)</b> فيه modules و subpackages. نستخدمه عشان <b>نجمع وننظم</b> الـ modules. ونقدر نسوي packages خاصة فينا.</p>
<div class="box ex"><b>مثال من الحياة</b>الـ module ملف، والـ package مجلد يجمع الملفات. مثل مجلد "الفاينل" فيه ملف لكل مادة.</div>
<pre><code>pkg/
├── mod1.py
└── mod2.py</code></pre>
<div class="box sx"><b>سلايد 15: محتوى الملفين</b>
<pre><code># mod1.py
def fun1():
    print("my first module")

def fun2(n):
    print("Hello", n)

# mod2.py
def add(n1, n2):
    return n1 + n2</code></pre>
الاستيراد: <code>import package_name.module_name</code>. لما جربوا <code>import pkg.mod1</code> طلع <b>خطأ</b> لأن <b>مسار المجلد pkg ما انحدد</b> (السلايد يسميه NameError).</div>
<div class="box sx"><b>سلايد 16: نحدد المسار</b>
<pre><code>import sys
sys.path.append(path)     # path = مكان مجلد pkg</code></pre>
بعدها نقدر نستورد الـ package والـ modules عادي.</div>
<div class="box sx"><b>سلايد 17: طرق الوصول</b>
<pre><code>import pkg.mod1
pkg.mod1.fun1()              # my first module

from pkg.mod1 import fun2
fun2("Alan")                 # Hello Alan

import pkg.mod2 as m
print(m.add(10, 20))         # 30</code></pre></div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: تعريف module و package والفرق بينهم، طرق import الأربع وكيف نستدعي الدالة في كل وحدة، ModuleNotFoundError و pip install، %%writefile، dir() ترجع list مرتبة، و sys.path.append.</div>
`,
defs:[
['Module','ملف .py فيه دوال وأوامر نستوردها ونعيد استخدامها','2'],
['Standard library','modules تجي مع بايثون مثل re','3'],
['pendulum','مكتبة للوقت والتاريخ لازم تتثبت لحالها','3-5'],
['ModuleNotFoundError','استيراد module ليس مثبت أو ليس موجود','4'],
['pip install','أمر تثبيت مكتبة؛ في Jupyter نكتب !pip install','4'],
['%%writefile','أمر Jupyter يحفظ محتوى الخلية كملف','6'],
['import modu','يستورد الـ module كامل، ونستدعي modu.fun()','7'],
['from modu import f1','يستورد دالة معينة ونستدعيها f1() مباشرة','7'],
['import modu as m','اسم مستعار للـ module','9'],
['dir()','ترجع list مرتبة بأسماء ما في الـ module','13'],
['Package','مجلد يجمع modules و subpackages','14'],
['import pkg.mod1','استيراد module من داخل package','15'],
['sys.path.append(path)','يضيف مسار المجلد عشان بايثون تلقى الـ package','16']],
quiz:[
['الـ module هو:',['مجلد','ملف .py فيه دوال وأوامر','نوع بيانات','مكتبة لازم تتثبت دائمًا'],1,'سلايد 2 و6.'],
['الـ package هو:',['ملف .py','مجلد يجمع modules','دالة','متغير'],1,'سلايد 14.'],
['import pendulum بدون تثبيت يطلع:',['SyntaxError','ModuleNotFoundError','NameError','لا شي'],1,'سلايد 4.'],
['بعد from greeting import wishes كيف نستدعيها؟',['greeting.wishes("A")','wishes("A")','gr.wishes("A")','import.wishes("A")'],1,'سلايد 7.'],
['بعد import greeting as gr:',['greeting.wishes()','gr.wishes()','wishes()','as.wishes()'],1,'سلايد 9.'],
['dir() ترجع:',['dict','list مرتبة من strings','string','tuple'],1,'سلايد 13.'],
['أي أمر يحفظ خلية Jupyter كملف؟',['%%save','%%writefile','!pip','import'],1,'سلايد 6.'],
['repeatstr("Python",2) في stringmodule ترجع:',['Python2','PythonPython','Python Python','خطأ'],1,'سلايد 10.'],
['import pkg.mod2 as m ثم m.add(10,20):',['1020','30','خطأ','None'],1,'سلايد 17.'],
['ليش طلع خطأ مع import pkg.mod1 في سلايد 15؟',['الكود غلط','مسار المجلد pkg ما انحدد','mod1 فاضي','لازم .py'],1,'سلايد 15 و16: الحل sys.path.append.']],
sum:`<h3>Topic 11: Modules and Packages</h3><ul>
<li>A module is a .py file of functions/statements that other programs can import; modules are reusable and can import other modules.</li>
<li>The standard library (e.g. re) ships with Python; others (e.g. pendulum) must be installed first (!pip install pendulum), otherwise ModuleNotFoundError. pendulum.now('Asia/Muscat') gives the current time in a zone.</li>
<li>Create a module with any editor or with %%writefile in Jupyter. Import with import modu (call modu.fun()), from modu import f1, f2 or *, or an alias: import modu as m.</li>
<li>dir(module) returns a sorted list of the names defined in it.</li>
<li>A package is a folder of modules and subpackages. Import with import pkg.mod1; if the folder is not on the path, add it with sys.path.append(path). Access: pkg.mod1.fun1(), from pkg.mod1 import fun2, import pkg.mod2 as m.</li></ul>`});
