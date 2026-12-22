reg('prog',{id:'t07d',t:'Topic 7: القاموس (Dictionary)',en:'Topic 7: Dictionary',
src:'المصدر: Topic 7 - Dictionary، سلايد 1 إلى 46. ⛔ سلايد 47 إلى 51 (Nested Dictionaries) مستثناة من الاختبار، فما شرحتها.',
body:`
<div class="box warn"><b>المستثنى</b>سلايدات 47 إلى 51 (Nested Dictionaries) <b>ما تدخل</b> في الاختبار حسب كلامك.</div>
<h2>1. شنو هو الـ Dictionary؟ <span class="sl">سلايد 2 إلى 6</span></h2>
<p>الـ <b>dictionary</b> = مجموعة <b>مرتبة ordered</b> (من نسخة 3.7 وطالع)، <b>قابلة للتغيير changeable</b>، و<b>الوصول فيها بالـ key</b>. نكتبها بـ <b>أقواس معقوفة { }</b> وفيها <b>key : value</b> بينها فواصل.</p>
<pre><code>dictionary = {"key_1": "value_1", "key_2": "value_2", "key_3": "value_3"}</code></pre>
<div class="box ex"><b>تشبيه</b>مثل القاموس الحقيقي: الكلمة هي الـ key، والمعنى هو الـ value. ما تدورون بالصفحة رقم كذا (index)، تدورون بالكلمة.</div>
<div class="box key"><b>قواعد الـ Keys و Values</b> <span class="sl">سلايد 4</span><ul>
<li>الـ keys <b>immutable</b> (ما تتغير): <b>string أو رقم</b>.</li>
<li>كل key مربوط بـ value.</li>
<li>الـ keys <b>unique</b> وما تتكرر. لو تكرر key، القيمة <b>الجديدة تكتب فوق القديمة</b>.</li>
<li>الـ <b>values ممكن تتكرر</b>.</li>
<li>العناصر ordered و changeable وما تسمح بتكرار الـ keys.</li></ul></div>
<table class="stack"><thead><tr><th></th><th>List</th><th>Dictionary</th></tr></thead><tbody>
<tr><td>الأقواس</td><td>[ ]</td><td>{ }</td></tr>
<tr><td>الوصول</td><td>بالـ index (0, 1, 2)</td><td>بالـ key</td></tr>
<tr><td>العنصر</td><td>قيمة</td><td>key : value</td></tr></tbody></table>
<div class="box sx"><b>سلايد 6</b>
<pre><code>strength = {
    "java"   : 25,
    "python" : 24,
    "sql"    : 19,
    "php"    : 13
}</code></pre>
dictionary اسمها strength فيها 4 أزواج key : value. نقدر نوصل للقيم، نغيرها بالـ key، نحذف زوج، ونضيف زوج جديد.</div>

<h2>2. الإنشاء والإضافة <span class="sl">سلايد 5 إلى 9</span></h2>
<pre><code>d1 = {}          # empty dictionary
d2 = dict()      # OR
d = dict()
type(d)          # dict</code></pre>
<div class="box sx"><b>سلايد 7: الإضافة dictionary[key] = value</b>
<pre><code>d={}
d[100]='Toys'
d[101]='Fruits'
d[102]='Vegetables'
print(d)
# {100: 'Toys', 101: 'Fruits', 102: 'Vegetables'}</code></pre></div>
<div class="box sx"><b>سلايد 8: بـ update</b>
<pre><code>d= {"Prince":999,"David":777,"John":666}
d.update(Roy=505)
print(d)
# {'Prince': 999, 'David': 777, 'John': 666, 'Roy': 505}</code></pre></div>
<div class="box sx"><b>سلايد 9: الـ keys unique</b>
<pre><code>d={100: 'Toys', 101: 'Fruits', 102: 'Vegetables'}
d[100]= 'Kids'
print(d)
# {100: 'Kids', 101: 'Fruits', 102: 'Vegetables'}</code></pre>
الـ key 100 موجود، فالقيمة الجديدة (الأخيرة) <b>تبدل</b> القديمة.</div>

<h2>3. الوصول للعناصر <span class="sl">سلايد 10 إلى 17</span></h2>
<table class="stack"><thead><tr><th></th><th><code>d[key]</code></th><th><code>d.get(key)</code></th></tr></thead><tbody>
<tr><td>لو الـ key موجود</td><td>يرجع القيمة</td><td>يرجع القيمة</td></tr>
<tr><td>لو ليس موجود</td><td><b>KeyError</b></td><td>يرجع <b>None</b></td></tr></tbody></table>
<div class="box sx"><b>سلايد 10 إلى 14</b>
<pre><code>car = {"model":"Ford","model":"Focus","Year":2022 }
print(car)               # {'model': 'Focus', 'Year': 2022}
print(car["model"])      # Focus
x = car["Model"]         # KeyError: 'Model'
x = car.get("model")     # Focus
x = car.get("Model")
print(x)                 # None</code></pre>
لاحظوا: "model" مكرر، فبقت آخر قيمة Focus. و "Model" بحرف كبير غير "model" (case sensitive).</div>
<div class="box sx"><b>سلايد 15</b>
<pre><code>#defining a dictionary and print
mycar={
    "brand":"Hyundai",
    "model":2015,
    "color":"red"
}
print("car details ", mycar)
print("car has ", len(mycar), " items")
print(type(mycar))</code></pre>
<pre><code>car details  {'brand': 'Hyundai', 'model': 2015, 'color': 'red'}
car has  3  items
&lt;class 'dict'></code></pre></div>
<div class="box sx"><b>سلايد 16: copy و keys و values</b>
<pre><code>yourcar = mycar.copy()
print("**Car keys   :",mycar.keys())
print("**Car values :", mycar.values())
# dict_keys(['brand', 'model', 'color', 'engine'])
# dict_values(['Hyundai', 2015, 'red', '1600CC'])</code></pre></div>
<div class="box sx"><b>سلايد 17: الطباعة بـ loop</b>
<pre><code>print("---> Key names are ")
for k in mycar:
    print(k)                 # brand model color
print("---> Values in dictionary are ")
for k in mycar:
    print(mycar[k])          # Hyundai 2015 red</code></pre>
الـ for على الـ dictionary تمشي على <b>الـ keys</b>.</div>

<h2>4. الإضافة والحذف <span class="sl">سلايد 18 و19</span></h2>
<pre><code>mycar["price"]=2700
mycar["engine"]="1600CC"

mycar.pop("price")       # Method-1
mycar.popitem()          # Method-2
del mycar["brand"]       # Method-3
del mycar                # Method-4: يحذف الـ dictionary كلها</code></pre>
<div class="box warn"><b>ملاحظة على سلايد 18</b>السلايد كاتب <code>mycar.popitem("price")</code>. جربتها وتطلع <b>TypeError</b> لأن popitem <b>ما تاخذ arguments</b>. الصحيح <code>mycar.popitem()</code>.</div>
<div class="box sx"><b>سلايد 36 إلى 38: مثال كامل</b>
<pre><code>print(mycar)
mycar["price"]=2700
mycar["engine"]="1600CC"
print(mycar)       # ... 'price': 2700, 'engine': '1600CC'}
del mycar["model"]
del mycar["brand"]
print(mycar)       # {'color': 'red', 'price': 2700, 'engine': '1600CC'}
del mycar
print(mycar)       # NameError: name 'mycar' is not defined</code></pre>
بعد <code>del mycar</code> المتغير نفسه ما عاد موجود، فالطباعة تطلع <b>NameError</b>.</div>
<div class="box sx"><b>سلايد 19: الإضافة بـ loop</b>
<pre><code>d={}
n=int(input("Enter the number of students:"))
for i in range(n):
    name=input("Enter name of student:")
    marks=int(input("Enter marks of the student:"))
    d[name]=marks
print(d)
# {'Rayyaan': 99, 'Mueez': 98}</code></pre></div>
<p><b>التعديل</b> <span class="sl">سلايد 20</span>: نفس صيغة الإضافة <code>d[key] = value</code>. لو الـ key موجود يتعدل، لو ليس موجود ينضاف.</p>

<h2>5. دوال الـ Dictionary <span class="sl">سلايد 21 إلى 34</span></h2>
<table class="stack"><thead><tr><th>الدالة</th><th>مثال</th><th>شنو تسوي</th></tr></thead><tbody>
<tr><td><code>keys()</code></td><td>mycar.keys()</td><td>كل الـ keys</td></tr>
<tr><td><code>values()</code></td><td>mycar.values()</td><td>كل الـ values</td></tr>
<tr><td><code>items()</code></td><td>mycar.items()</td><td>أزواج (key, value) كـ tuples</td></tr>
<tr><td><code>len()</code></td><td>len(mycar)</td><td>عدد الأزواج</td></tr>
<tr><td><code>del</code></td><td>del mycar</td><td>يحذف الـ dictionary كلها</td></tr>
<tr><td><code>popitem()</code></td><td>mycar.popitem()</td><td>يحذف آخر زوج انضاف ويرجعه tuple</td></tr>
<tr><td><code>pop()</code></td><td>mycar.pop("price")</td><td>يحذف key معين</td></tr>
<tr><td><code>clear()</code></td><td>mycar.clear()</td><td>يفضيها بس تظل موجودة</td></tr>
<tr><td><code>copy()</code></td><td>new = mycar.copy()</td><td>نسخة مستقلة</td></tr>
<tr><td><code>update()</code></td><td>d.update(d2)</td><td>يضيف عناصر أو يدمج dictionary</td></tr></tbody></table>
<div class="box sx"><b>update سلايد 22 و23</b>
<pre><code>d = {'Prince': 999, 'David': 777, 'John': 666}
d.update({'Roy':505})
# {'Prince': 999, 'David': 777, 'John': 666, 'Roy': 505}

d1 ={100: 'Toys', 101: 'Fruits', 102: 'Vegetables'}
d2 = {"Prince":999,"David":777,"John":666}
d1.update(d2)
print(d1)   # d1 فيها الستة كلها</code></pre></div>
<div class="box sx"><b>copy() مقابل = (سلايد 25 و26)</b>
<pre><code>car = {"brand": "Toyota","model": "Yaris","year": 2020}
car1 = car.copy()
car['brand']='Ford'
print(car1)   # {'brand': 'Toyota', ...}  النسخة ما تأثرت
print(car)    # {'brand': 'Ford', ...}

car = {"brand": "Toyota","model": "Yaris","year": 2020}
car1=car
car['brand']='Corolla'
print(car)    # {'brand': 'Corolla', ...}
print(car1)   # {'brand': 'Corolla', ...}  تأثرت!</code></pre>
<code>dict2 = dict1</code> <b>ما تنسخ</b>، تسوي <b>reference</b> (اسم ثاني لنفس الـ dictionary)، فأي تغيير يبين في الاثنين.</div>
<div class="box ex"><b>تشبيه</b>copy() = تصورون الورقة وتعطينها صديقتك. = تعطونها نفس الورقة الأصلية، فأي شخبطة تبان للثنتين.</div>
<div class="box sx"><b>popitem و clear و items (سلايد 28 إلى 34)</b>
<pre><code>d = {'a': 10, 'b': 20, 'c': 30}
d.popitem()      # ('c', 30)

d = {}
d.popitem()      # KeyError: 'popitem(): dictionary is empty'

students={101:'Rayyaan',102:'Mueez',103:'Abdullah'}
students.clear()
print(students)  # {}   الهيكل موجود بس فاضي

d = {'a':10,'b':20,'c':30}
d.items()        # dict_items([('a', 10), ('b', 20), ('c', 30)])</code></pre></div>
<table class="stack"><thead><tr><th>clear()</th><th>del d</th></tr></thead><tbody>
<tr><td>يحذف المحتوى بس، ويظل <code>{}</code></td><td>يحذف الـ dictionary كلها، وبعدها NameError</td></tr></tbody></table>

<h2>6. المرور بـ Loop <span class="sl">سلايد 39 إلى 42</span></h2>
<pre><code>for k in mycar:              # الـ keys (سلايد 40)
    print(k)

for k in mycar:              # الـ values (سلايد 41)
    print(mycar[k])
# أو 🔸: for v in mycar.values(): print(v)

for k, v in mycar.items():   # الاثنين (سلايد 42)
    print(k, v)</code></pre>

<h2>7. التمارين <span class="sl">سلايد 43 إلى 46</span></h2>
<div class="box sx"><b>سلايد 43: دمج قاموسين</b>
<pre><code>d1= {'a': 10, 'b': 20, 'c': 30}
d2 = {'b': 200, 'd': 400}
d1.update(d2)
print(d1)
# {'a': 10, 'b': 200, 'c': 30, 'd': 400}</code></pre>
'b' موجود في الاثنين، فأخذ قيمة d2 (200).</div>
<div class="box sx"><b>سلايد 44 🔸</b>
<pre><code>dic1={1:101, 2:201}
dic2={3:301, 4:401}
dic3={5:501,6:601}
new = {}
for d in (dic1, dic2, dic3):
    new.update(d)
print(new)
# {1: 101, 2: 201, 3: 301, 4: 401, 5: 501, 6: 601}</code></pre></div>
<div class="box sx"><b>سلايد 45: عبوا الفراغات 🔸</b>
<pre><code>Patient_dic={"1234":"Hisham","4567":"Abdul","7890":"Raju"}
print(Patient_dic)
new_dic = {}                               #create empty dictionary
p_id=input("Enter the Patient id ")
p_name=input("Enter the Patient name ")
Patient_dic.update({p_id: p_name})         #add the input to the dictionary
for id, name in Patient_dic.items():
    print(f" {id} and name is {name}")
Patient_dic.pop("4567")                    #remove the item with the key '4567'
new_dic = Patient_dic.copy()               #copy all elements</code></pre></div>
<div class="box sx"><b>سلايد 46 🔸</b>
<pre><code>def key_exists(d, key):
    if key in d:
        print("Key is present")
    else:
        print("Key is not present")

key_exists({'a': 1, 'b': 2}, 'b')   # Key is present</code></pre>
<code>in</code> مع الـ dictionary تفحص <b>الـ keys</b> بس.</div>
<div class="box warn"><b>أهم شي للاختبار</b>🔸 ترشيحي: { } و key : value، الـ key المكرر يبدل القيمة، d[key] مقابل get (KeyError مقابل None)، pop و popitem و del و clear، copy() مقابل =، update للدمج، keys و values و items، والـ loop.</div>
`,
defs:[
['Dictionary','مجموعة key : value بين { }، مرتبة وقابلة للتغيير','2،3'],
['Key','مفتاح immutable (نص أو رقم) و unique','4'],
['Value','القيمة المربوطة بالـ key، ممكن تتكرر','4'],
['Duplicate key','القيمة الأخيرة تبدل القديمة','9'],
['dict() / {}','dictionary فاضية','5'],
['d[key] = value','إضافة أو تعديل','7،20'],
['d[key]','يرجع القيمة، أو KeyError لو ليس موجود','10'],
['get(key)','يرجع القيمة، أو None لو ليس موجود','13'],
['update()','يضيف عناصر أو يدمج dictionary ثانية','22،23'],
['copy()','نسخة مستقلة، التغيير ما ينعكس','25'],
['dict2 = dict1','reference لنفس الـ dictionary، ليس نسخة','26'],
['pop(key)','يحذف key معين','27'],
['popitem()','يحذف آخر زوج ويرجعه tuple؛ KeyError لو فاضية','28'],
['clear()','يفضي المحتوى والهيكل يظل','30'],
['del','يحذف عنصر أو الـ dictionary كلها','31'],
['keys() / values() / items()','الـ keys / الـ values / الأزواج كـ tuples','32 إلى 34']],
quiz:[
['الـ dictionary نكتبها بـ:',['[ ]','( )','{ }','&lt; &gt;'],2,'سلايد 2.'],
['شنو يطبع؟<pre><code>d={100:"Toys",101:"Fruits"}\nd[100]="Kids"\nprint(d)</code></pre>',['{100:"Toys",101:"Fruits"}','{100:"Kids",101:"Fruits"}','Error','{100:"Toys",100:"Kids",101:"Fruits"}'],1,'سلايد 9.'],
['car.get("Model") لو الـ key ليس موجود يرجع:',['KeyError','None','""','0'],1,'سلايد 14.'],
['car["Model"] لو الـ key ليس موجود:',['None','KeyError','0','False'],1,'سلايد 12.'],
['d = {"a":10,"b":20,"c":30}. شنو يرجع d.popitem()؟',["('a', 10)","('c', 30)",'30','KeyError'],1,'سلايد 28.'],
['شنو يطبع؟<pre><code>car={"brand":"Toyota"}\ncar1=car\ncar["brand"]="Corolla"\nprint(car1["brand"])</code></pre>',['Toyota','Corolla','Error','None'],1,'= reference، سلايد 26.'],
['شنو يطبع؟<pre><code>car={"brand":"Toyota"}\ncar1=car.copy()\ncar["brand"]="Ford"\nprint(car1["brand"])</code></pre>',['Toyota','Ford','Error','None'],0,'copy مستقلة.'],
['شنو يطبع؟<pre><code>d1={"a":10,"b":20}\nd2={"b":200,"d":400}\nd1.update(d2)\nprint(d1)</code></pre>',["{'a': 10, 'b': 20, 'd': 400}","{'a': 10, 'b': 200, 'd': 400}","{'b': 200, 'd': 400}",'Error'],1,'سلايد 43.'],
['الفرق بين clear() و del:',['ما فيه فرق','clear يفضيها وتظل، del يحذفها كلها','del يفضيها بس','clear يحذف الـ keys بس'],1,'سلايد 30 و31.'],
['for k in mycar: يمشي على:',['الـ values','الـ keys','الأزواج','الـ index'],1,'سلايد 40.'],
['أي نوع ما يصلح key؟',['"name"','100','[1,2]','2.5'],2,'🔸 الـ key لازم immutable، والـ list mutable.'],
['d.items() يرجع:',['list من الـ keys','أزواج (key, value) كـ tuples','الـ values بس','عدد العناصر'],1,'سلايد 34.']],
sum:`<h3>Topic 7: Dictionary (slides 1–46; nested dictionaries excluded)</h3><ul>
<li>A dictionary is an ordered (3.7+), changeable collection of key : value pairs in curly braces, accessed by key.</li>
<li>Keys are immutable (string or number) and unique; a repeated key overwrites the old value. Values may repeat.</li>
<li>Create: {} or dict(). Add or change: d[key] = value, or update().</li>
<li>Access: d[key] (KeyError if missing) or d.get(key) (None if missing).</li>
<li>Remove: pop(key), popitem() (last pair as a tuple; KeyError if empty), del d[key], del d, clear() (empties but keeps the dictionary).</li>
<li>copy() makes an independent copy; d2 = d1 is only a reference.</li>
<li>keys(), values(), items(), len(); loop with for k in d, d[k], or for k, v in d.items().</li></ul>`});
