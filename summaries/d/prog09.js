reg('prog',{id:'t09',t:'Topic 9: معالجة الأخطاء (Exceptions)',en:'Topic 9: Exception Handling',
src:'المصدر: Topic 9 (PDF)، سلايد 1 إلى 7 بس. ⛔ سلايد 8 إلى 26 مستثناة.',
body:`
<div class="box warn"><b>المستثنى</b>سلايد 8 إلى 26 <b>ما تدخل</b>. الداخل: تعريف الـ exception، الفرق عن الـ syntax error، try…except، والأخطاء الشائعة.</div>
<h2>1. شنو هو الـ Exception؟ <span class="sl">سلايد 2</span></h2>
<ul><li>الـ <b>exception</b> = حالة غير طبيعية في البرنامج <b>تقطع سير التنفيذ</b>.</li>
<li>لما يصير exception، البرنامج <b>يوقف</b>، والكود اللي بعده <b>ما يتنفذ</b>.</li>
<li>يعني هو <b>run-time error</b> (خطأ وقت التشغيل) ما قدر الـ script يتعامل معه.</li>
<li>الـ exception هو <b>Python object</b> يمثل الخطأ.</li>
<li>بايثون تعطينا طريقة <b>نعالج handle</b> فيها الـ exception عشان الكود يكمل بدون انقطاع. لو ما عالجناه، المفسر ما ينفذ الكود اللي بعده.</li></ul>
<div class="box ex"><b>تشبيه</b>تسوقون والطريق مسكر فجأة (exception). بدون خطة بديلة توقفون مكانك. مع try…except عندكم طريق ثاني تكملون فيه.</div>

<h2>2. Syntax Error مقابل Exception <span class="sl">سلايد 3 و4</span></h2>
<table class="stack"><thead><tr><th></th><th>Syntax Error</th><th>Exception</th></tr></thead><tbody>
<tr><td>متى</td><td>الـ <b>parser</b> يكتشف جملة مكتوبة غلط، قبل التشغيل</td><td>وقت <b>التشغيل</b>، والكود مكتوب صح</td></tr>
<tr><td>مثال السلايد</td><td><code>print( 0 / 0 ))</code> ← قوس زايد</td><td><code>print(a+B)</code> ← NameError<br><code>print(5/0)</code> ← ZeroDivisionError</td></tr>
<tr><td>نعالجه بـ try؟</td><td><b>لا</b></td><td>نعم</td></tr></tbody></table>
<div class="box sx"><b>سلايد 3 و4</b>
<pre><code>>>> print( 0 / 0 ))
SyntaxError: invalid syntax

a,b = 2, 5
print(a+B)
# NameError: name 'B' is not defined

a=5
b=0
print(a/b)
# ZeroDivisionError: division by zero</code></pre>
في المثال الثاني الحرف B كبير، والمتغير اسمه b صغير، فبايثون ما لقت الاسم.</div>

<h2>3. try … except <span class="sl">سلايد 5 و6</span></h2>
<ul><li>نحط كل الجمل اللي <b>ممكن تسبب exception</b> داخل <b>try</b>.</li>
<li>نحط معالجة الأخطاء في بلوك <b>except</b>.</li>
<li><code>except:</code> لحالها تعالج <b>أي</b> exception.</li>
<li>الـ except تقدر تعالج <b>خطأ واحد محدد</b> أو <b>قائمة أخطاء بين أقواس</b>.</li>
<li>مثل <code>except TypeError:</code> تعالج <b>بس</b> هذا النوع.</li>
<li><b>SyntaxError ما ينعالج بأي exception</b>.</li></ul>
<pre><code>try:
    statement 1
    statement 2
    statement n
except:
    statement 1
    statement 2
    statement n</code></pre>
<div class="box sx"><b>مثال السلايد 6</b>
<pre><code>try:
    var1=float(Input("Enter a Number:\\n"))
    print("\\n")
except:
    print("Erorr Executing")
# Erorr Executing</code></pre>
ليش طلع الخطأ؟ لأن <code>Input</code> بحرف <b>I كبير</b>، والدالة الصحيحة <code>input</code>. فصار NameError، والـ except مسكته وطبع الرسالة بدل ما يوقف البرنامج. 🔸</div>
<div class="box sx"><b>أمثلة إضافية 🔸 (جربتها)</b>
<pre><code># خطأ محدد
try:
    x = int(input("Number: "))
    print(10 / x)
except ZeroDivisionError:
    print("Cannot divide by zero")

# قائمة أخطاء بين أقواس
try:
    x = int(input("Number: "))
    print(10 / x)
except (ValueError, ZeroDivisionError):
    print("Invalid input")
print("Program continues")</code></pre>
لو كتبتوا abc ← ValueError ← "Invalid input" ثم "Program continues".</div>

<h2>4. الأخطاء الشائعة <span class="sl">سلايد 7</span></h2>
<table class="stack"><thead><tr><th>الـ Exception</th><th>متى يصير</th><th>مثال 🔸</th></tr></thead><tbody>
<tr><td><b>ZeroDivisionError</b></td><td>قسمة رقم على صفر</td><td><code>5/0</code></td></tr>
<tr><td><b>NameError</b></td><td>اسم ليس موجود (local أو global)، أو اسم دالة غلط</td><td><code>print(B)</code>، <code>Input()</code></td></tr>
<tr><td><b>ValueError</b></td><td>نوع القيمة ما يناسب</td><td><code>int("abc")</code></td></tr>
<tr><td><b>IOError</b></td><td>فشل عملية Input/Output</td><td>فتح ملف ليس موجود</td></tr></tbody></table>
<div class="box key"><b>أخطاء شفناها في Topics ثانية 🔸</b>IndexError (index برا المدى)، KeyError (key ليس موجود في dictionary)، TypeError، FileNotFoundError.</div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: تعريف exception، الفرق بينه وبين syntax error (وإن SyntaxError ما ينعالج)، صيغة try…except، و except العامة مقابل المحددة، والأربعة الشائعة وأمثلتها.</div>
`,
defs:[
['Exception','حالة غير طبيعية وقت التشغيل تقطع سير البرنامج؛ Python object يمثل الخطأ','2'],
['Run-time error','خطأ يصير وقت التشغيل','2'],
['Syntax error','الـ parser يكتشف جملة مكتوبة غلط، وما ينعالج','3،5'],
['try','البلوك اللي فيه الجمل اللي ممكن تسبب exception','5'],
['except','البلوك اللي يعالج الخطأ','5'],
['except:','تعالج أي exception','5'],
['except TypeError:','تعالج هذا النوع بس','5'],
['ZeroDivisionError','القسمة على صفر','7'],
['NameError','اسم ليس موجود أو اسم دالة غلط','7'],
['ValueError','نوع القيمة ما يناسب','7'],
['IOError','فشل عملية Input/Output','7']],
quiz:[
['شنو يصير لما يحدث exception بدون معالجة؟',['يكمل عادي','البرنامج يوقف والكود اللي بعده ما يتنفذ','يعيد التشغيل','يتجاوز السطر'],1,'سلايد 2.'],
['أي خطأ ما ينعالج بـ try…except؟',['ZeroDivisionError','NameError','SyntaxError','ValueError'],2,'سلايد 5.'],
['print(5/0) يطلع:',['ValueError','ZeroDivisionError','NameError','IOError'],1,'سلايد 4.'],
['int("abc") يطلع:',['ValueError','NameError','TypeError','IOError'],0,'🔸 نوع القيمة ما يناسب.'],
['شنو يطبع؟<pre><code>try:\n    x = Input("n")\nexcept:\n    print("Error")</code></pre>',['n','Error','NameError ويوقف','لا شي'],1,'سلايد 6.'],
['a,b = 2,5 ثم print(a+B) يطلع:',['7','NameError','SyntaxError','ValueError'],1,'سلايد 4.'],
['except: بدون نوع:',['تعالج أي exception','تعالج SyntaxError بس','خطأ','ما تعالج شي'],0,'سلايد 5.'],
['الجمل اللي ممكن تسبب خطأ نحطها في:',['except','try','finally','else'],1,'سلايد 5.'],
['print( 0 / 0 )) يطلع:',['ZeroDivisionError','SyntaxError','NameError','0'],1,'سلايد 3: قوس زايد.']],
sum:`<h3>Topic 9: Exception Handling (slides 1–7 only; 8–26 excluded)</h3><ul>
<li>An exception is an unusual condition (a run-time error) that interrupts the program; it is a Python object representing an error. Unhandled, the program stops and the remaining code is not executed.</li>
<li>Syntax errors are detected by the parser (e.g., print( 0 / 0 ))) and cannot be handled by any exception.</li>
<li>try … except: put risky statements in try and handlers in except. A bare except handles any exception; except TypeError handles only that type; a parenthesized list handles several.</li>
<li>Common exceptions: ZeroDivisionError, NameError, ValueError, IOError.</li></ul>`});
