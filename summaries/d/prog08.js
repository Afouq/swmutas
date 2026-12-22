reg('prog',{id:'t08',t:'Topic 8: النصوص (Strings) والـ RegEx',en:'Topic 8: Strings and Regular Expressions',
src:'المصدر: Topic 8 - Strings (20 سلايد) و Topic 8 - Regular Expression سلايد 1 إلى 14. ⛔ سلايدات RegEx من 15 إلى 23 (دالة sub وتمارينها) مستثناة.',
body:`
<div class="box warn"><b>المستثنى</b>في ملف الـ Regular Expression، سلايد 15 إلى 23 (دالة <code>sub</code> وتمارينها) <b>ما تدخل</b>. الـ Strings كلها تدخل.</div>
<h1>الجزء الأول: Strings</h1>
<h2>1. الأساسيات <span class="sl">سلايد 2 و3</span></h2>
<ul><li>الـ <b>string</b> = <b>سلسلة حروف sequence of characters</b>.</li>
<li>ننشئها بـ <b>' '</b> أو <b>" "</b> أو <b>""" """</b>.</li>
<li>الـ strings <b>immutable</b>: ما نقدر نغير حرف فيها بعد ما تنعطى قيمة.</li></ul>
<pre><code>msg = 'Hello World!'
msg = "Hello World!"
msg = """Hello World!"""
# الثلاث يطبعون: Hello World!</code></pre>
<div class="box warn"><b>immutable يعني 🔸</b><code>msg[0] = 'J'</code> يطلع <b>TypeError</b>. لو تبون تغيرون، تسوون string جديدة.</div>

<h2>2. الـ Index <span class="sl">سلايد 4</span></h2>
<p>مثل الـ list بالضبط. <code>msg = 'Hello World!'</code> فيها 12 حرف: index من 0 لين 11، ومن -1 لين -12.</p>
<table class="stack"><thead><tr><th>H</th><th>e</th><th>l</th><th>l</th><th>o</th><th>␣</th><th>W</th><th>o</th><th>r</th><th>l</th><th>d</th><th>!</th></tr></thead><tbody>
<tr><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td></tr>
<tr><td>-12</td><td>-11</td><td>-10</td><td>-9</td><td>-8</td><td>-7</td><td>-6</td><td>-5</td><td>-4</td><td>-3</td><td>-2</td><td>-1</td></tr></tbody></table>
<pre><code>print(msg[0])     # H
print(msg[2])     # l
print(msg[8])     # r
print(msg[-1])    # !
print(msg[-6])    # W
print(msg[-11])   # e
print(msg[12])    # IndexError
print(msg[-13])   # IndexError</code></pre>
<p>🔸 المسافة نفسها حرف ولها index (5).</p>

<h2>3. التقطيع Slicing <span class="sl">سلايد 5 و6</span></h2>
<pre><code>StringName[start : end : step]</code></pre>
<table class="stack"><thead><tr><th>Slice</th><th>النتيجة</th><th>الشرح</th></tr></thead><tbody>
<tr><td><code>msg[0:3]</code></td><td>'Hel'</td><td>من 0 إلى 2</td></tr>
<tr><td><code>msg[3:]</code></td><td>'lo World!'</td><td>من 3 للآخر</td></tr>
<tr><td><code>msg[:7]</code></td><td>'Hello W'</td><td>من 0 إلى 6</td></tr>
<tr><td><code>msg[2:9:2]</code></td><td>'loWr'</td><td>من 2 لين 8 بخطوة 2</td></tr>
<tr><td><code>msg[:]</code></td><td>'Hello World!'</td><td>كلها</td></tr>
<tr><td><code>msg[::2]</code></td><td>'HloWrd'</td><td>بخطوة 2</td></tr>
<tr><td><code>msg[::-1]</code></td><td>'!dlroW olleH'</td><td>معكوسة</td></tr>
<tr><td><code>msg[-10:-5]</code></td><td>'llo W'</td><td>من -10 لين -6</td></tr></tbody></table>

<h2>4. الـ String Methods <span class="sl">سلايد 7 إلى 10</span></h2>
<div class="box key"><b>القاعدة الذهبية</b> <span class="sl">سلايد 7</span>لأن الـ strings immutable، <b>كل الـ methods ترجع قيمة جديدة</b> و<b>ما تغير الأصلية</b>.
<pre><code>s = "hi"
s.upper()
print(s)        # hi  ما تغيرت! 🔸
s = s.upper()
print(s)        # HI</code></pre></div>
<table class="stack"><thead><tr><th>الـ Method</th><th>st1 قبل</th><th>النتيجة</th></tr></thead><tbody>
<tr><td><code>strip()</code> يشيل المسافات من البداية والنهاية</td><td>"     Good Morning     "</td><td>Good Morning</td></tr>
<tr><td><code>lower()</code></td><td>"Good Morning"</td><td>good morning</td></tr>
<tr><td><code>upper()</code></td><td>"Good Morning"</td><td>GOOD MORNING</td></tr>
<tr><td><code>replace("Mor","Eve")</code> يبدل كل مرة يظهر</td><td>"Good Morning"</td><td>Good Evening</td></tr>
<tr><td><code>split()</code> يرجع list بالكلمات</td><td>"Good Morning"</td><td>['Good', 'Morning']</td></tr>
<tr><td><code>find('M')</code> يرجع الـ index</td><td>"Good Morning"</td><td>5</td></tr>
<tr><td><code>find('X')</code> لو ليس موجود</td><td>"Good Morning"</td><td>-1</td></tr>
<tr><td><code>count('o')</code> كم مرة</td><td>"Good Morning"</td><td>3</td></tr></tbody></table>
<div class="box ex"><b>ليش count('o') = 3؟</b>G<b>oo</b>d M<b>o</b>rning: o مرتين في Good ومرة في Morning. و find('M') = 5 لأن G=0 o=1 o=2 d=3 مسافة=4 M=5.</div>
<table class="stack"><thead><tr><th>الـ Method</th><th>ترجع True لو</th></tr></thead><tbody>
<tr><td><code>isalpha()</code></td><td>كل الحروف أبجدية</td></tr>
<tr><td><code>isdigit()</code></td><td>كل الحروف أرقام</td></tr>
<tr><td><code>islower()</code></td><td>كل الحروف صغيرة</td></tr>
<tr><td><code>isupper()</code></td><td>كل الحروف كبيرة</td></tr></tbody></table>

<h2>5. الدوال والعمليات <span class="sl">سلايد 11 إلى 15</span></h2>
<table class="stack"><tbody>
<tr><td><code>len(string)</code></td><td>الطول</td></tr>
<tr><td><code>min(string)</code></td><td>أصغر حرف أبجديًا</td></tr>
<tr><td><code>max(string)</code></td><td>أكبر حرف أبجديًا</td></tr>
<tr><td><code>sub in string</code></td><td>True لو موجود</td></tr>
<tr><td><code>sub not in string</code></td><td>True لو ليس موجود</td></tr>
<tr><td><code>st1 + st2</code></td><td>دمج</td></tr>
<tr><td><code>st1 * 2</code></td><td>تكرار</td></tr>
<tr><td><code>del st</code></td><td>حذف</td></tr></tbody></table>
<div class="box sx"><b>سلايد 12</b>
<pre><code>st1 = "Python"
print(len(st1))   # 6
print(min(st1))   # P
print(max(st1))   # y</code></pre>
ليش P أصغر من h؟ لأن الحروف <b>الكبيرة</b> أصغر من الصغيرة في الترتيب (ASCII). 🔸</div>
<div class="box sx"><b>سلايد 14 و15</b>
<pre><code>st1 = "Welcome to Python"
print("Py" in st1)       # True
print("Ja" in st1)       # False
print("Ja" not in st1)   # True
print("e" in st1)        # True

st2 = "Good " + "day"
print(st2)               # Good day
st3 = "Py" * 3
print(st3)               # PyPyPy
del st3
print(st3)               # NameError: name 'st3' is not defined</code></pre></div>

<h2>6. المرور بـ Loop <span class="sl">سلايد 16</span></h2>
<pre><code>str1 = "Welcome"
for s in str1:                    # على الحروف
    print(s, end="  ")
for i in range(len(str1)):        # على الـ index
    print(str1[i], end="  ")
i = 0                             # بـ while
while i &lt; len(str1):
    print(str1[i], end="  ")
    i += 1
# كلهم: W  e  l  c  o  m  e</code></pre>

<h2>7. تمارين محلولة <span class="sl">سلايد 17 إلى 20</span></h2>
<div class="box sx"><b>سلايد 17: عد حرف l بدون methods</b>
<pre><code>count = 0
for letter in 'Hello World':
    if(letter == 'l'):
        count += 1
print(count,'letters found')    # 3 letters found</code></pre></div>
<div class="box sx"><b>سلايد 18: عد الـ vowels بدالة</b>
<pre><code>def vowel(text):
    vowels = "aeiuoAEIOU"
    c = 0
    for s in text:
        if s in vowels:
            c += 1
    print(f"{c} vowels present in string {text}")
vowel('Welcome')    # 3 vowels present in string Welcome</code></pre></div>
<div class="box sx"><b>سلايد 19 و20</b>
<pre><code>st = input("Enter the string > ")
print("No. of Characters = ",len(st))
print("The maximum character is ",max(st))
print(f"""substring 'in' is present {st.count("in")} times""")
print("string in uppercase : ",st.upper())</code></pre>
مع "i am in office": 14 حرف، أكبر حرف o، 'in' مرة وحدة، I AM IN OFFICE.</div>

<h1>الجزء الثاني: Regular Expressions (سلايد 1 إلى 14)</h1>
<h2>8. شنو هو الـ RegEx؟ <span class="sl">سلايد 2</span></h2>
<p>الـ <b>regular expression</b> = سلسلة حروف خاصة تساعدنا <b>نطابق أو نلقى</b> نصوص ثانية، بصيغة خاصة اسمها <b>pattern</b>. بايثون فيها package جاهز اسمه <b>re</b>، ولازم:</p>
<pre><code>import re</code></pre>
<div class="box ex"><b>تشبيه</b>الـ pattern مثل وصف المطلوب: "كل كلمة تبدأ بـ c". بدل ما تدورون كلمة كلمة، تعطون الوصف و re تلقاها.</div>

<h2>9. الـ Metacharacters <span class="sl">سلايد 3</span></h2>
<table class="stack"><thead><tr><th>الرمز</th><th>المعنى</th></tr></thead><tbody>
<tr><td><code>^</code></td><td>بداية السطر</td></tr>
<tr><td><code>$</code></td><td>نهاية السطر</td></tr>
<tr><td><code>.</code></td><td>أي حرف</td></tr>
<tr><td><code>*</code></td><td>يكرر الحرف <b>0 أو أكثر</b></td></tr>
<tr><td><code>?</code></td><td>يكرر الحرف <b>0 أو 1</b></td></tr>
<tr><td><code>+</code></td><td>يكرر الحرف <b>1 أو أكثر</b></td></tr>
<tr><td><code>{}</code></td><td>عدد مرات محدد بالضبط</td></tr>
<tr><td><code>|</code></td><td>هذا أو هذا (either or)</td></tr>
<tr><td><code>[aeiou]</code></td><td>حرف واحد من القائمة</td></tr>
<tr><td><code>[^XYZ]</code></td><td>حرف واحد <b>ليس</b> من القائمة</td></tr>
<tr><td><code>[a-z0-9]</code></td><td>مدى من الحروف</td></tr>
<tr><td><code>( )</code></td><td>مجموعة group</td></tr></tbody></table>
<div class="box warn"><b>فخ ^</b><code>^</code> برا الأقواس = بداية السطر. <b>داخل</b> [ ] في أولها = "ليس".</div>

<h2>10. الـ Special Sequences <span class="sl">سلايد 4</span></h2>
<table class="stack"><thead><tr><th>الرمز</th><th>يطابق</th><th>العكس</th></tr></thead><tbody>
<tr><td><code>\\d</code></td><td>رقم digit</td><td><code>\\D</code></td></tr>
<tr><td><code>\\s</code></td><td>مسافة white space</td><td><code>\\S</code></td></tr>
<tr><td><code>\\w</code></td><td>حرف أو رقم alphanumeric</td><td><code>\\W</code></td></tr>
<tr><td><code>\\b</code></td><td>بداية أو نهاية كلمة</td><td><code>\\B</code></td></tr></tbody></table>
<div class="box key"><b>للحفظ</b>d = digit، s = space، w = word، b = boundary. والحرف الكبير = العكس.</div>

<h2>11. دالة findall <span class="sl">سلايد 5 إلى 10</span></h2>
<p><code>re.findall(pattern, string)</code> ترجع <b>list فيها كل التطابقات</b>، و<b>list فاضية</b> لو ما لقت شي. (و <code>sub</code> تبدل التطابقات، بس هي <b>مستثناة</b>.)</p>
<p>🔸 الـ <code>r</code> قبل النص (raw string) تخلي بايثون ما تفسر <code>\\</code>، عشان <code>\\b</code> و <code>\\d</code> توصل لـ re مثل ما هي.</p>
<div class="box sx"><b>سلايد 6</b>
<pre><code>import re
txt = "The bee has a beehive in a tree"
x = re.findall("ee", txt)
print(x)          # ['ee', 'ee', 'ee']</code></pre></div>
<div class="box sx"><b>سلايد 7 إلى 10: كلها على هذا النص</b>
<pre><code>txt = """Oman is a country oldest independent state
in the Arab world. capital: Muscat dialing code: +968"""</code></pre>
<table class="stack"><thead><tr><th>المطلوب</th><th>الـ Pattern</th><th>النتيجة</th></tr></thead><tbody>
<tr><td>كل حرف c</td><td><code>r"c"</code></td><td>['c','c','c','c']</td></tr>
<tr><td>c بعدها حرف أو أكثر</td><td><code>r"c\\w+"</code></td><td>['country','capital','cat','code']</td></tr>
<tr><td>كلمات تبدأ بـ c</td><td><code>r"\\bc\\w+"</code></td><td>['country','capital','code']</td></tr>
<tr><td>كل الأرقام (خانة خانة)</td><td><code>r"\\d"</code></td><td>['9','6','8']</td></tr>
<tr><td>كل الأعداد</td><td><code>r"\\d+"</code></td><td>['968']</td></tr>
<tr><td>كلمات طولها 6</td><td><code>r"\\b\\w{6}\\b"</code></td><td>['oldest','Muscat']</td></tr>
<tr><td>كلمات طولها 5 إلى 7</td><td><code>r"\\b\\w{5,7}\\b"</code></td><td>['country','oldest','state','world','capital','Muscat','dialing']</td></tr>
<tr><td>أول كلمة</td><td><code>"^\\w+"</code></td><td>['Oman']</td></tr>
<tr><td>آخر كلمة</td><td><code>"\\w+$"</code></td><td>['968']</td></tr>
<tr><td>i بعدها n أو s</td><td><code>r'\\bi[n|s]'</code></td><td>['is','in','in']</td></tr>
<tr><td>كلمات تبدأ بـ vowel</td><td><code>r'\\b[aeiouAEIOU]\\w+'</code></td><td>['Oman','is','oldest','independent','in','Arab']</td></tr>
<tr><td>كلمات تبدأ بغير vowel</td><td><code>r'\\b[^aeiouAEIOU ]\\w+'</code></td><td>['country','state','the','world','capital','Muscat','dialing','code','968']</td></tr>
<tr><td>كلمات طولها 2</td><td><code>r'\\b\\w{2}\\b'</code></td><td>['is','in']</td></tr></tbody></table>
<b>شرح الفروق:</b> <code>c\\w+</code> لقت "cat" من داخل "Muscat"، لأن ما فيه <code>\\b</code>. لما حطينا <code>\\b</code> صارت بس الكلمات اللي <b>تبدأ</b> بـ c. و <code>\\d</code> تاخذ خانة وحدة، و <code>\\d+</code> تاخذ الرقم كامل. و "in" مرتين لأن independent تبدأ بـ in. و "a" ما طلعت في vowels لأن <code>\\w+</code> تبي حرف واحد على الأقل بعد الـ vowel. 🔸 الـ | داخل [n|s] يعتبر حرف عادي، و [ns] تكفي.</div>
<div class="box sx"><b>سلايد 11: استخراج الإيميلات</b>
<pre><code># Extract the emails from the string
str_re = input("Enter the string\\n")
print("Emails",re.findall(r'\\b\\w+@\\w+.\\w+\\b',str_re))</code></pre>
مع "ahm_sa@gmail.com ahmed mohammed ras@hct.org ..." ← ['ahm_sa@gmail.com', 'ras@hct.org']</div>
<div class="box sx"><b>سلايد 12 إلى 14: الحلول 🔸 (جربتها)</b>
<pre><code>import re
# Q1: رقم البطاقة 16 خانة، كل 4 بينها مسافة
s = "this is my credit card number 1234 5677 7890 1200"
print(re.findall(r"\\d{4} \\d{4} \\d{4} \\d{4}", s))
# ['1234 5677 7890 1200']

# Q2: الكلمات اللي تنتهي بـ ing
s = "Mr.Channging went for swimming after dancing from there will head to dining"
print(re.findall(r"\\w+ing\\b", s))
# ['Channging', 'swimming', 'dancing', 'dining']

# Q3: الكلمات اللي تبدأ برقم
s = "the 1st and the 2nd place winners will win a flight to Dubai"
print(re.findall(r"\\b\\d\\w+", s))      # ['1st', '2nd']

# Q4: الكلمات اللي تبدأ بـ w أو W
s = "we have 3 winners that will win the W cup "
print(re.findall(r"\\b[wW]\\w*", s))
# ['we', 'winners', 'will', 'win', 'W']

# سلايد 14: رقم اللوحة العمانية
plate = input("Car plate: ")              # مثلًا ABC 12345
print(re.findall(r"\\d+", plate))         # ['12345']
print(re.findall(r"[A-Z]+", plate))       # ['ABC']</code></pre>
في Q4 استخدمت <code>\\w*</code> (صفر أو أكثر) عشان "W" لحالها تنحسب.</div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: الـ index والـ slicing على Hello World!، إن الـ methods ما تغير الأصلية، find (-1 لو ليس موجود) و count و replace و split، و in، وجداول الـ metacharacters والـ special sequences، و findall مع \\b و \\d و \\w و {n}.</div>
`,
defs:[
['String','سلسلة حروف بين \' \' أو " " أو """ """','2'],
['Immutable','ما نقدر نغير حروف الـ string','2،7'],
['String index','من 0، والسالب من الآخر؛ IndexError برا المدى','4'],
['String slicing','s[start:end:step]','5'],
['strip()','يشيل المسافات من البداية والنهاية','8'],
['lower() / upper()','حروف صغيرة / كبيرة','8'],
['replace(old,new)','يبدل كل ظهور','8'],
['split()','يرجع list من الكلمات','8'],
['find()','يرجع الـ index أو -1','8'],
['count()','كم مرة يظهر','8'],
['isalpha / isdigit / islower / isupper','فحص نوع الحروف','10'],
['len / min / max','الطول / أصغر حرف / أكبر حرف','11'],
['Regular expression','نمط pattern لمطابقة النصوص','RegEx 2'],
['re','الـ package الخاص بالـ RegEx (import re)','RegEx 2'],
['^ و $','بداية السطر ونهايته','RegEx 3'],
['. * ? +','أي حرف / 0 أو أكثر / 0 أو 1 / 1 أو أكثر','RegEx 3'],
['{n} و |','عدد محدد / هذا أو هذا','RegEx 3'],
['[ ] و [^ ]','حرف من القائمة / حرف ليس منها','RegEx 3'],
['\\d \\s \\w \\b','رقم / مسافة / حرف أو رقم / حد الكلمة (والكبير عكسها)','RegEx 4'],
['findall()','ترجع list بكل التطابقات أو list فاضية','RegEx 5']],
quiz:[
['msg = "Hello World!". شنو msg[-6]؟',['o','W','space',' r'],1,'سلايد 4.'],
['msg = "Hello World!". شنو msg[2:9:2]؟',['loWr','lo Wo','llo W','HloWrd'],0,'سلايد 6.'],
['msg[::-1] يرجع:',['Hello World!','!dlroW olleH','!','H'],1,'سلايد 6.'],
['"Good Morning".find("X")',['0','None','-1','Error'],2,'سلايد 9.'],
['"Good Morning".count("o")',['2','3','1','4'],1,'سلايد 9.'],
['شنو يطبع؟<pre><code>s = "hi"\ns.upper()\nprint(s)</code></pre>',['HI','hi','Hi','Error'],1,'methods ترجع قيمة جديدة.'],
['max("Python")',['P','y','t','n'],1,'سلايد 12.'],
['print("Ja" not in "Welcome to Python")',['True','False','Error','Ja'],0,'سلايد 14.'],
['"Py" * 3',['Py3','PyPyPy','Error','PPPyyy'],1,'سلايد 15.'],
['الـ strings:',['mutable','immutable','unordered','بدون index'],1,'سلايد 2.'],
['\\d في RegEx تطابق:',['حرف','رقم','مسافة','بداية كلمة'],1,'RegEx سلايد 4.'],
['+ في RegEx تعني:',['0 أو أكثر','0 أو 1','1 أو أكثر','بالضبط مرة'],2,'RegEx سلايد 3.'],
['[^aeiou] تعني:',['يبدأ بـ vowel','حرف ليس vowel','vowels بس','نهاية السطر'],1,'RegEx سلايد 3.'],
['re.findall(r"\\d+", "code: +968")',["['9','6','8']","['968']","['+968']",'[]'],1,'RegEx سلايد 8.'],
['re.findall لو ما لقت شي ترجع:',['None','Error','list فاضية','False'],2,'RegEx سلايد 5.'],
['re.findall(r"\\b\\w{6}\\b", txt) تلقى:',['كلمات تبدأ بـ 6','كلمات طولها 6','6 كلمات','الرقم 6'],1,'RegEx سلايد 8.']],
sum:`<h3>Topic 8: Strings and Regular Expressions (RegEx slides 15–23 excluded)</h3><ul>
<li>A string is an immutable sequence of characters in single, double or triple quotes.</li>
<li>Indexing and slicing work like lists; out-of-range index gives IndexError; [::-1] reverses.</li>
<li>Methods return new values and do not change the original: strip, lower, upper, replace, split, find (−1 if not found), count, isalpha, isdigit, islower, isupper.</li>
<li>Functions: len, min, max; operations: in, not in, +, *, del.</li>
<li>RegEx: import re. Metacharacters ^ $ . * ? + {} | [ ] [^ ] ( ); special sequences \\d \\s \\w \\b (uppercase = opposite).</li>
<li>re.findall(pattern, string) returns a list of all matches (empty list if none). Examples: words starting with c (\\bc\\w+), numbers (\\d+), words of length 6 (\\b\\w{6}\\b), first word (^\\w+), last word (\\w+$).</li></ul>`});
