reg('ds',{id:'c3',t:'Chapter 3: Python for Data Science',en:'Chapter 3: Python for Data Science',
src:'المصدر: كتاب المادة، Chapter 3 (الأقسام 3.1 إلى 3.30). الأرقام جنب كل فكرة هي رقم القسم.',
body:`
<div class="box key"><b>خريطة الفصل</b>أساسيات بايثون (<b>3.2 إلى 3.7</b>: types، operators، input، if، loops، functions) ← الـ collections (<b>3.8 إلى 3.13</b>: string، list، tuple، set، dict) ← <b>NumPy</b> (<b>3.15 إلى 3.19</b>) ← <b>Pandas</b> (<b>3.20 إلى 3.28</b>) ← الأخطاء الشائعة (<b>3.29</b>).<br>أهم شي للامتحان: <b>توقّع الـ output</b>، الفرق بين الـ collections، <b>shape و size و reshape</b>، و<b>loc ضد iloc</b> و filtering.</div>

<h2>3.1 ليش بايثون؟ <span class="sl">3.1</span></h2>
<p>لغة عامة، كتابتها سهلة القراءة، وعندها <b>libraries</b> للبيانات والحساب والرسم والـ machine learning. نستخدمها عشان نقرا البيانات وننظفها ونحسب ونختار السجلات المهمة.</p>
<div class="box key"><b>الفكرة</b>ليس المطلوب تحفظون كل أمر. المطلوب تفهمون الفكرة وتعرفون تستخدمون الـ function صح.</div>

<h2>3.2 Values و Types و Variables <span class="sl">3.2</span></h2>
<table class="stack"><tr><th>Type</th><th>معناه</th><th>مثال</th></tr>
<tr><td>int</td><td>رقم صحيح</td><td>25</td></tr><tr><td>float</td><td>رقم فيه كسر</td><td>3.5</td></tr>
<tr><td>str</td><td>نص</td><td>"Oman"</td></tr><tr><td>bool</td><td>صح أو غلط</td><td>True</td></tr></table>
<p>الـ <b>variable</b> اسم يشير لقيمة، والـ <code>=</code> يخزن القيمة فيه. الاسم ما فيه مسافات وما يبدأ برقم، مثل <code>student_mark</code>.</p>
<pre><code>age = 19
height = 168.5
print(type(height))   # &lt;class 'float'&gt;</code></pre>

<h2>3.3 Operators <span class="sl">3.3</span></h2>
<table class="stack"><tr><th>النوع</th><th>الرموز</th></tr>
<tr><td>Arithmetic</td><td>+ - * / % ** //</td></tr><tr><td>Comparison</td><td>== != &lt; &lt;= &gt; &gt;=</td></tr>
<tr><td>Logical</td><td>and, or, not</td></tr><tr><td>Assignment</td><td>= += -= *= /=</td></tr>
<tr><td>Membership</td><td>in, not in</td></tr><tr><td>Identity</td><td>is, is not</td></tr><tr><td>Bitwise</td><td>&amp; | ^ ~ &lt;&lt; &gt;&gt;</td></tr></table>
<pre><code>a = 10; b = 3
print(a / b)    # 3.333...  قسمة عادية
print(a // b)   # 3   floor division
print(a % b)    # 1   الباقي
print(a ** b)   # 1000  أس</code></pre>
<div class="box warn"><b>انتبهوا</b><code>=</code> يخزن، و <code>==</code> يقارن. <code>17 % 5 = 2</code> و <code>2 ** 4 = 16</code>.</div>
<div class="box warn"><b>غلط في الكتاب</b>في جدول الـ operators وفي 3.27 مكتوب رمز الـ OR كأنه خط طويل (│). الصح في بايثون هو <code>|</code>.</div>

<h2>3.4 Input و Output <span class="sl">3.4</span></h2>
<p><code>print()</code> يعرض، و <code>input()</code> ياخذ من الكيبورد، بس يرجع <b>نص دايمًا</b>. عشان تحسبون عليه حولوه بـ <code>int()</code> أو <code>float()</code>.</p>
<pre><code>age = int(input("Enter your age: "))
print("Next year you will be", age + 1)</code></pre>

<h2>3.5 الشروط <span class="sl">3.5</span></h2>
<pre><code>mark = 72
if mark &gt;= 80:
    print("Excellent")
elif mark &gt;= 50:
    print("Pass")       # هذا اللي يطلع
else:
    print("Needs improvement")</code></pre>
<p>الـ <b>indentation</b> مهم: السطور المزاحة تابعة للشرط اللي فوقها.</p>

<h2>3.6 التكرار <span class="sl">3.6</span></h2>
<p><b>for</b> يمشي على عناصر مجموعة وحدة وحدة. <b>while</b> يكرر طول ما الشرط صح، ولازم الشرط يصير False في يوم، وإلا صار <b>infinite loop</b>.</p>
<pre><code>count = 1
while count &lt;= 5:
    print(count)
    count += 1     # بدون هذا السطر الـ loop ما يوقف</code></pre>

<h2>3.7 Functions <span class="sl">3.7</span></h2>
<p>كود نعيد استخدامه. فيه <b>built-in</b> مثل len و min و max و sum و sorted، وفيه اللي نسويه بـ <code>def</code>.</p>
<pre><code>def greet(name, message="Welcome"):   # message له default
    print(message, name)
greet("Maha")                          # Welcome Maha
greet("Ali", message="Good morning")   # Good morning Ali</code></pre>
<p>الـ <b>lambda</b> function صغيرة بدون اسم وفيها <b>expression وحدة</b>:</p>
<pre><code>multiply = lambda a, b: a * b
print(multiply(4, 5))        # 20
score = lambda m: "Pass" if m &gt;= 50 else "Fail"</code></pre>

<h2>3.8 Strings <span class="sl">3.8</span></h2>
<p>سلسلة حروف و<b>immutable</b>: ما نقدر نغير حرف داخلها مباشرة. الترقيم يبدأ من 0، و −1 آخر حرف، والـ slice ما يشمل النهاية.</p>
<pre><code>text = "Python"
print(text[0])      # P
print(text[1:4])    # yth
print("DATA".lower())   # data</code></pre>
<p>أشهر methods: lower و upper و strip و replace و split.</p>

<h2>3.9 Lists <span class="sl">3.9</span></h2>
<p>مرتبة و<b>mutable</b> (نقدر نغيرها) وتقبل أنواع مختلفة.</p>
<pre><code>marks = [72, 65, 81, 59]
marks[1] = 70
marks.append(90)
print(marks)       # [72, 70, 81, 59, 90]</code></pre>
<p>append يضيف في الآخر، insert في مكان معين، remove يشيل أول قيمة مطابقة، pop يشيل ويرجع، sort و reverse و count و index.</p>

<h2>3.10 Tuples <span class="sl">3.10</span></h2>
<p>مثل الـ list بس <b>immutable</b> وتنكتب بـ ( ). نقدر نقرا بالـ index بس ما نغير. مناسبة للقيم الثابتة مثل الإحداثيات <code>(23.6, 58.5)</code>.</p>

<h2>3.11 Sets <span class="sl">3.11</span></h2>
<p>مجموعة <b>بدون ترتيب</b> و<b>بدون تكرار</b>. مفيدة عشان نعرف القيم المختلفة في عمود فئات.</p>
<pre><code>departments = ["IT", "Business", "IT", "Engineering"]
print(set(departments))   # {'IT', 'Business', 'Engineering'} والترتيب ممكن يختلف</code></pre>

<h2>3.12 Dictionaries <span class="sl">3.12</span></h2>
<p>أزواج <b>key:value</b>، و mutable. كل سجل بحقول لها أسماء.</p>
<pre><code>student = {"name": "Ali", "age": 19, "mark": 82}
student["mark"] = 85            # تعديل
student["department"] = "IT"    # إضافة
print(student["name"])          # Ali</code></pre>
<p>keys() و values() و items() و pop('age').</p>

<h2>3.13 أي collection أختار؟ <span class="sl">3.13</span></h2>
<table class="stack"><tr><th>النوع</th><th>مرتب؟</th><th>يتغير؟</th><th>تكرار؟</th></tr>
<tr><td>String</td><td>نعم</td><td>لا</td><td>نعم</td></tr><tr><td>List</td><td>نعم</td><td>نعم</td><td>نعم</td></tr>
<tr><td>Tuple</td><td>نعم</td><td>لا</td><td>نعم</td></tr><tr><td>Set</td><td>لا</td><td>نعم</td><td>لا</td></tr>
<tr><td>Dictionary</td><td>بالـ key</td><td>نعم</td><td>الـ keys ما تتكرر</td></tr></table>
<div class="box ex"><b>قاعدة سريعة</b>تبون تعدلون؟ list. ثابتة؟ tuple. قيم فريدة؟ set. حقول بأسماء؟ dictionary.</div>

<h2>3.14 الـ Libraries <span class="sl">3.14</span></h2>
<p>NumPy للأرقام والـ arrays، SciPy للحساب العلمي، Pandas للجداول، Matplotlib و Seaborn و Plotly للرسم، Scikit-learn و TensorFlow للـ machine learning، و Beautiful Soup لاستخراج البيانات من صفحات الويب.</p>

<h2>3.15 NumPy <span class="sl">3.15</span></h2>
<p>Numerical Python. الـ array اسمه <b>ndarray</b> وعناصره من <b>نوع واحد</b> (homogeneous)، وعملياته سريعة.</p>
<pre><code>import numpy as np
marks = np.array([70, 82, 76])            # 1D
scores = np.array([[70, 82, 76],
                   [65, 88, 90]])          # 2D: صفين وثلاث أعمدة
print(np.arange(5))          # [0 1 2 3 4]
print(np.arange(2, 11, 2))   # [ 2  4  6  8 10]</code></pre>
<div class="box warn"><b>انتبهوا</b>في <code>arange(start, stop, step)</code> قيمة الـ stop <b>ما تدخل</b>. <code>np.arange(1, 6)</code> تعطي 1 لين 5.</div>

<h2>3.16 خصائص الـ ndarray <span class="sl">3.16</span></h2>
<table class="stack"><tr><th>Attribute</th><th>معناه</th><th>للمصفوفة [[10,20,30],[40,50,60]]</th></tr>
<tr><td>ndim</td><td>عدد الأبعاد</td><td>2</td></tr><tr><td>shape</td><td>الحجم في كل بعد</td><td>(2, 3)</td></tr>
<tr><td>size</td><td>عدد العناصر كلها</td><td>6</td></tr><tr><td>dtype</td><td>نوع العناصر</td><td>int64 مثلًا</td></tr>
<tr><td>itemsize</td><td>حجم العنصر بالـ bytes</td><td>8 مع int64</td></tr></table>
<p><b>reshape</b> يغير ترتيب الصفوف والأعمدة بشرط <b>نفس عدد العناصر</b>: 12 قيمة تصير (3, 4) لأن 3 × 4 = 12، بس 10 قيم ما تصير (3, 4).</p>

<h2>3.17 Indexing و Slicing و Filtering <span class="sl">3.17</span></h2>
<pre><code>a = np.array([10, 20, 30, 40, 50])
print(a[-1])     # 50
print(a[1:4])    # [20 30 40]
marks = np.array([45, 72, 88, 39, 65, 91])
print(marks[marks &gt;= 50])   # [72 88 65 91]</code></pre>
<p>الـ <b>filtering</b> يختار القيم اللي تحقق شرط، وهو من أهم العمليات في Data Science.</p>

<h2>3.18 العمليات و Broadcasting <span class="sl">3.18</span></h2>
<p>NumPy يطبق العملية على كل العناصر مرة وحدة. <b>Broadcasting</b> يعني يطبق عملية بين array وقيمة وحدة (أو arrays بأشكال متوافقة).</p>
<pre><code>prices = np.array([10, 20, 30])
print(prices * 2)        # [20 40 60]
a = np.array([10, 20, 30]); b = np.array([40, 50, 60])
print(np.vstack((a, b)))  # فوق بعض: صفين
print(np.hstack((a, b)))  # جنب بعض: [10 20 30 40 50 60]</code></pre>

<h2>3.19 Functions مفيدة <span class="sl">3.19</span></h2>
<p>np.sum و np.mean و np.median و np.min و np.max و np.std و np.sort و np.unique. هذي نفس حسابات الفصل الثاني بس بسرعة. انتبهوا: <code>np.std</code> يحسب الـ population SD (يقسم على N).</p>

<h2>3.20 و 3.21 Pandas و Series <span class="sl">3.20</span></h2>
<p>Pandas مبنية على NumPy وتقبل أرقام ونصوص. فيها هيكلين: <b>Series</b> (عمود واحد بـ labels، 1D) و <b>DataFrame</b> (جدول كامل، 2D).</p>
<pre><code>import pandas as pd
marks = pd.Series([72, 81, 65], index=["Ali", "Maha", "Salim"])
print(marks["Maha"])     # 81</code></pre>

<h2>3.22 و 3.23 DataFrame والأعمدة <span class="sl">3.22</span></h2>
<pre><code>df = pd.DataFrame({"Name": ["Ali", "Maha", "Salim", "Noor"],
                   "Department": ["IT", "Business", "IT", "Engineering"],
                   "Mark": [72, 81, 65, 90]})
df["Passed"] = df["Mark"] &gt;= 50                      # عمود جديد
df = df.rename(columns={"Mark": "Final_Mark"})       # تغيير اسم
df = df.drop(columns=["Passed"])                     # حذف عمود</code></pre>

<h2>3.24 الصفوف <span class="sl">3.24</span></h2>
<pre><code>new = pd.DataFrame({"Name": ["Aisha"], "Department": ["IT"], "Final_Mark": [84]})
df = pd.concat([df, new], ignore_index=True)     # إضافة صف
df.loc[df["Name"] == "Ali", "Final_Mark"] = 75   # تعديل قيمة
df = df.drop(index=1)                             # حذف صف</code></pre>
<p><code>ignore_index=True</code> يعيد ترقيم الصفوف من 0 بعد الدمج. الطريقة القديمة <code>append()</code> انشالت من Pandas الحديثة.</p>

<h2>3.25 استكشاف البيانات <span class="sl">3.25</span></h2>
<p>head و tail (أول وآخر صفوف)، <b>shape</b> (عدد الصفوف والأعمدة)، columns، dtypes، <b>info()</b> (الأعمدة والقيم الناقصة)، <b>describe()</b> (إحصائيات ملخصة). نفحص البيانات قبل التحليل عشان نعرف وش عندنا.</p>

<h2>3.26 Subsetting: loc و iloc <span class="sl">3.26</span></h2>
<pre><code>df[["Name", "Final_Mark"]]          # عمودين: لاحظوا القوسين
df.loc[0:2, ["Name", "Final_Mark"]]  # بالـ label: يشمل الصف 2
df.iloc[0:3, 0:2]                    # بالموقع: الصفوف 0 و1 و2 والأعمدة 0 و1</code></pre>
<div class="box key"><b>احفظوها</b><b>loc</b> = labels، و<b>iloc</b> = أرقام المواقع. وفي <code>loc</code> النهاية <b>داخلة</b>، أما في <code>iloc</code> النهاية <b>ما تدخل</b> مثل بايثون.</div>

<h2>3.27 Filtering في DataFrame <span class="sl">3.27</span></h2>
<pre><code>df[df["Final_Mark"] &gt;= 80]
df[(df["Department"] == "IT") &amp; (df["Final_Mark"] &gt;= 70)]</code></pre>
<div class="box warn"><b>انتبهوا</b>مع أكثر من شرط نستخدم <code>&amp;</code> (and) و <code>|</code> (or)، ليس الكلمات and و or، وكل شرط بين أقواس.</div>

<h2>3.28 مثال كامل <span class="sl">3.28</span></h2>
<pre><code>df = pd.DataFrame({"Student": ["A","B","C","D","E"],
                   "Hours_Studied": [2, 5, 3, 6, 4],
                   "Mark": [55, 82, 68, 91, 74]})
df["Passed"] = df["Mark"] &gt;= 50
print(df["Mark"].mean())                 # 74.0
print(df[df["Hours_Studied"] &gt;= 4])     # B و D و E
df["Above_Average"] = df["Mark"] &gt; df["Mark"].mean()   # B و D</code></pre>

<h2>3.29 الأخطاء الشائعة <span class="sl">3.29</span></h2>
<table class="stack"><tr><th>الخطأ</th><th>السبب</th></tr>
<tr><td>SyntaxError</td><td>قواعد الكتابة غلط: قوس أو نقطتين أو علامة تنصيص</td></tr>
<tr><td>NameError</td><td>اسم متغير أو function ليس معرّف أو مكتوب غلط</td></tr>
<tr><td>TypeError</td><td>عملية على نوع ما يناسب، مثل نص + رقم</td></tr>
<tr><td>IndexError</td><td>موقع ليس موجود في list أو array</td></tr>
<tr><td>KeyError</td><td>key أو اسم عمود ليس موجود</td></tr>
<tr><td>IndentationError</td><td>الإزاحة غلط</td></tr></table>
<p>اقروا آخر سطر في رسالة الخطأ أول، وغيروا شي واحد وجربوا.</p>
<div class="box warn"><b>ملاحظة على الكتاب</b>جدول 3.13 يقول الـ dictionary "key-based" بدل مرتب. من Python 3.7 الـ dict يحفظ ترتيب الإضافة.</div>
`,
defs:[
['int / float','رقم صحيح / رقم فيه كسر.','3.2'],['str','نص.','3.2'],['bool','True أو False.','3.2'],
['Variable','اسم يشير لقيمة.','3.2'],['// و %','floor division والباقي.','3.3'],['** ','الأس.','3.3'],
['input()','يرجع نص دايمًا.','3.4'],['Indentation','الإزاحة تحدد السطور التابعة.','3.5'],
['Infinite loop','while ما يصير شرطه False.','3.6'],['Default parameter','قيمة تُستخدم لو ما انعطت.','3.7'],
['Lambda','function صغيرة بدون اسم فيها expression وحدة.','3.7'],
['Immutable','ما يتغير بعد الإنشاء (string و tuple).','3.8'],['Mutable','يتغير (list و set و dict).','3.9'],
['Set','بدون ترتيب وبدون تكرار.','3.11'],['Dictionary','أزواج key:value.','3.12'],
['ndarray','array في NumPy عناصره من نوع واحد.','3.15'],['arange','قيم متساوية التباعد والـ stop ما يدخل.','3.15'],
['shape / size / ndim','الحجم في كل بعد / عدد العناصر / عدد الأبعاد.','3.16'],['reshape','ترتيب جديد بنفس عدد العناصر.','3.16'],
['Broadcasting','عملية بين array وقيمة وحدة أو أشكال متوافقة.','3.18'],['vstack / hstack','فوق بعض / جنب بعض.','3.18'],
['Series','عمود واحد بـ index.','3.21'],['DataFrame','جدول صفوف وأعمدة.','3.22'],
['loc / iloc','بالـ label / بالموقع.','3.26'],['Filtering','اختيار الصفوف اللي تحقق شرط.','3.27']],
quiz:[
['Output of 17 % 5?',['3','2','3.4','5'],1,'الباقي من قسمة 17 على 5 هو 2.'],
['Output of 10 // 3?',['3.33','3','4','1'],1,'floor division ترجع الجزء الصحيح.'],
['What does input() return?',['int','float','str','bool'],2,'يرجع نص دايمًا.'],
['Which collection stores unique values only?',['list','tuple','set','dict'],2,'الـ set يشيل التكرار.'],
['Which is immutable?',['list','dict','set','tuple'],3,'الـ tuple ما يتغير.'],
['np.arange(2, 11, 2) gives:',['[2 4 6 8 10]','[2 4 6 8]','[2 4 6 8 10 12]','[0 2 4 6 8 10]'],0,'تبدأ من 2 بخطوة 2، و11 ما تدخل.'],
['An array with shape (4, 3) has size:',['7','12','4','3'],1,'4 × 3 = 12.'],
['Can 10 values be reshaped to (3, 4)?',['Yes','No, needs 12 values','Only with float','Only in Pandas'],1,'لازم نفس عدد العناصر.'],
['For a = np.array([5,10,15,20]), a[1:3] is:',['[10 15]','[10 15 20]','[5 10]','[15 20]'],0,'الموقع 1 و2 بس.'],
['np.array([10,20,30]) * 2 gives:',['[10 20 30 10 20 30]','[20 40 60]','60','Error'],1,'NumPy يضرب كل عنصر، عكس الـ list.'],
['Which selector uses integer positions?',['loc','iloc','at','index'],1,'iloc = integer location.'],
['Correct way to combine two Pandas conditions?',['df[a and b]','df[(a) & (b)]','df[a, b]','df[a + b]'],1,'& مع أقواس لكل شرط.'],
['Which command shows column types and non-null counts?',['df.head()','df.info()','df.shape','df.tail()'],1,'info يعرض الأنواع والقيم الناقصة.'],
['Using a column name that does not exist raises:',['NameError','KeyError','IndexError','TypeError'],1,'الـ label ليس موجود.'],
['"5" + 3 raises:',['SyntaxError','TypeError','ValueError','NameError'],1,'نص مع رقم.'],
['Modern way to add a row to a DataFrame?',['df.append()','pd.concat()','df.add_row()','df.insert_row()'],1,'append انشالت.']],
recall:[
['وش الفرق بين = و ==؟','= يخزن قيمة، == يقارن ويرجع True أو False.'],
['ليش نحتاج int(input())؟','لأن input يرجع نص، وما نقدر نحسب عليه بدون تحويل.'],
['قارنوا list و tuple و set و dict.','list مرتبة وتتغير، tuple مرتبة وما تتغير، set بدون ترتيب ولا تكرار، dict أزواج key:value.'],
['وش shape و size لمصفوفة صفين وثلاث أعمدة؟','shape = (2, 3) و size = 6.'],
['متى reshape يشتغل؟','لما الشكل الجديد فيه نفس عدد العناصر.'],
['وش الـ broadcasting؟','تطبيق عملية بين array وقيمة وحدة على كل العناصر، مثل marks + 5.'],
['الفرق بين Series و DataFrame؟','Series عمود واحد بـ labels، DataFrame جدول بصفوف وأعمدة.'],
['loc ضد iloc؟','loc بالأسماء والنهاية داخلة، iloc بالمواقع والنهاية ما تدخل.'],
['اكتبوا filter لطلاب IT اللي درجتهم 80 وفوق.','df[(df["Department"] == "IT") & (df["Final_Mark"] >= 80)]'],
['وش أول شي تسوونه لما يطلع error؟','تقرون آخر سطر عشان تعرفون نوع الخطأ، بعدين السطر اللي ذكره.']],
sum:`<ul>
<li>Python is readable and has libraries for data handling, numerics, visualization and ML.</li>
<li>Types: int, float, str, bool. Operators: arithmetic (/ // % **), comparison, logical, assignment, membership (in), identity (is), bitwise. = assigns, == compares.</li>
<li>input() returns a string; convert with int()/float(). if/elif/else need indentation. for iterates a collection; while repeats until its condition is False.</li>
<li>Functions: built-in (len, min, max, sum), def with default parameters, lambda (one expression).</li>
<li>Collections: string (immutable), list (mutable), tuple (immutable), set (unique, unordered), dictionary (key:value).</li>
<li>NumPy ndarray: homogeneous, fast. arange(start, stop, step) excludes stop. Attributes ndim, shape, size, dtype, itemsize. reshape keeps the element count. Indexing, slicing, boolean filtering, broadcasting, vstack/hstack, np.mean/median/std/unique.</li>
<li>Pandas: Series (1D labeled), DataFrame (2D table). Add/rename/drop columns; pd.concat to add rows; loc (labels) vs iloc (positions); filter with &amp; and | in parentheses; inspect with head, shape, info, describe.</li>
<li>Common errors: SyntaxError, NameError, TypeError, IndexError, KeyError, IndentationError.</li></ul>`});
