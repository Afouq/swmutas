reg('ds',{id:'c4',t:'Chapter 4: Data Collection',en:'Chapter 4: Data Collection',
src:'المصدر: كتاب المادة، Chapter 4 (الأقسام 4.1 إلى 4.19).',
body:`
<div class="box key"><b>خريطة الفصل</b>وش هو جمع البيانات (<b>4.1</b>) ← ابدأ بالسؤال (<b>4.2</b>) ← مصادر البيانات الست (<b>4.3</b>) ← متى تكون البيانات مفيدة (<b>4.4</b>) ← <b>Web scraping</b> و HTML وخطواته الخمس (<b>4.5 إلى 4.13</b>) ← التخزين في CSV (<b>4.14</b>) ← المشاكل (<b>4.15</b>) ← الأخلاقيات و API (<b>4.16 و 4.17</b>).<br>أهم شي للامتحان: <b>تصنيف المصدر</b>، <b>خطوات الـ scraping</b> ودور كل library، <b>find ضد find_all ضد select</b>، و<b>API ضد scraping</b>.</div>

<h2>4.1 وش هو جمع البيانات؟ <span class="sl">4.1</span></h2>
<p><b>Data collection</b> = الحصول على بيانات نرتبها وننظفها ونحللها عشان نجاوب على سؤال. البيانات هي <b>المادة الخام</b> (raw material) لعلم البيانات: بدونها ما في تحليل ولا model ولا قرار مبني على دليل.</p>
<div class="box ex"><b>أمثلة</b>Netflix يجمع اللي تشوفونه وتقييماتكم عشان يقترح. المتجر يجمع الضغطات والمشتريات. الطقس يجمع الحرارة والضغط والرطوبة.</div>

<h2>4.2 ابدأوا بالسؤال ليس بالبيانات <span class="sl">4.2</span></h2>
<p>الغلط إنكم تنزلون dataset كبيرة وبعدين تسألون "وش أسوي فيها؟". الصح: <b>السؤال يحدد البيانات اللي نحتاجها</b>.</p>
<div class="box ex"><b>مثال</b>"أي وقت الباص أزحم؟" ← نحتاج الوقت ورقم الخط وعدد الركاب. "هل ساعات المذاكرة لها علاقة بالدرجات؟" ← ساعات المذاكرة والدرجات.</div>

<h2>4.3 مصادر البيانات <span class="sl">4.3</span></h2>
<table class="stack"><tr><th>المصدر</th><th>مثال</th><th>ميزته</th><th>عيبه</th></tr>
<tr><td><b>Public</b></td><td>بوابات البيانات الحكومية، World Bank، Kaggle</td><td>سهل وغالبًا مجاني</td><td>ممكن ما يطابق سؤالكم بالضبط</td></tr>
<tr><td><b>Third-party</b></td><td>شركات أبحاث السوق والبيانات المالية</td><td>جاهز لغرض معين</td><td>بفلوس وفيه license</td></tr>
<tr><td><b>Sensor / IoT</b></td><td>حساس حرارة، ساعة ذكية، حساسات المرور</td><td>تلقائي و real-time</td><td>كبير وفيه noise ويحتاج أجهزة</td></tr>
<tr><td><b>Customer</b></td><td>نشاط الموقع، المشتريات، استخدام التطبيق</td><td>يعكس سلوك المستخدم</td><td>خصوصية واستخدام مسؤول</td></tr>
<tr><td><b>Proprietary</b></td><td>مبيعات الشركة الداخلية، سجلات سرية</td><td>مهم جدًا للمؤسسة</td><td>مقيد وسري</td></tr>
<tr><td><b>Self-collected</b></td><td>استبيان، ملاحظة، تجربة</td><td>يطابق سؤالكم بالضبط</td><td>يحتاج وقت وتخطيط وإذن</td></tr></table>
<div class="box warn"><b>انتبهوا</b>"موجود على الإنترنت" ما يعني "مسموح أجمعه وأستخدمه بأي طريقة". وبيانات مجانية من 2014 عن استخدام التطبيقات اليوم ما تنفع لأنها <b>قديمة</b>.</div>
<div class="box ex"><b>صنفوا</b>ساعة تسجل كل دقيقة ← Sensor/IoT. قاعدة مبيعات الشركة الخاصة ← Proprietary. ملف نقل حكومي مفتوح ← Public. شركة تشتري dataset من شركة متخصصة ← Third-party. سجلات الطلاب السرية في الجامعة ← Proprietary، ولازم إذن وسرية.</div>

<h2>4.4 متى تكون البيانات مفيدة؟ <span class="sl">4.4</span></h2>
<p>أكثر ليس دايمًا أحسن. اسألوا ست أسئلة:</p>
<table class="stack"><tr><th>الفحص</th><th>السؤال</th></tr>
<tr><td>Relevance</td><td>تساعد تجاوب سؤالي؟</td></tr><tr><td>Coverage</td><td>تشمل الناس والأماكن والأوقات اللي أحتاجها؟</td></tr>
<tr><td>Freshness</td><td>حديثة بما يكفي؟</td></tr><tr><td>Completeness</td><td>فيها قيم ناقصة مهمة؟</td></tr>
<tr><td>Consistency</td><td>القيم مسجلة بنفس الطريقة؟</td></tr><tr><td>Permission</td><td>مسموح لي أجمعها وأستخدمها؟</td></tr></table>

<h2>4.5 و 4.6 Web scraping و HTML <span class="sl">4.5</span></h2>
<p><b>Web scraping</b> = برنامج يستخرج معلومات محددة من صفحات الويب <b>تلقائيًا</b> بدل ما ننسخها بيدنا. الصفحة مبنية بـ <b>HTML</b>، والـ scraper يدور على الـ tags والـ classes والـ IDs.</p>
<pre><code>&lt;div class="product"&gt;
  &lt;span class="name"&gt;Notebook&lt;/span&gt;
  &lt;span class="price"&gt;1.500&lt;/span&gt;
&lt;/div&gt;</code></pre>
<p><code>&lt;h1&gt;</code> عنوان، <code>&lt;div&gt;</code> حاوية، <code>&lt;span&gt;</code> عنصر صغير، و <code>class</code> اسم نستخدمه عشان نلقى العناصر المتشابهة.</p>

<h2>4.7 خطوات الـ scraping الخمس <span class="sl">4.7</span></h2>
<table class="stack"><tr><th>الخطوة</th><th>وش يصير</th><th>الأداة</th></tr>
<tr><td>1. Send request</td><td>البرنامج يطلب الصفحة من السيرفر</td><td>requests</td></tr>
<tr><td>2. Receive content</td><td>السيرفر يرجع HTML</td><td>requests</td></tr>
<tr><td>3. Parse HTML</td><td>نحوله لهيكل نقدر نبحث فيه</td><td>BeautifulSoup</td></tr>
<tr><td>4. Extract data</td><td>نلقى العناصر المطلوبة</td><td>BeautifulSoup</td></tr>
<tr><td>5. Store data</td><td>نحطها في DataFrame ونحفظها CSV</td><td>pandas</td></tr></table>

<h2>4.8 مثال: HTML محلي <span class="sl">4.8</span></h2>
<pre><code>from bs4 import BeautifulSoup
import pandas as pd
soup = BeautifulSoup(html, "html.parser")
products = soup.find_all("div", class_="product")   # كل المنتجات
data = []
for product in products:
    name = product.find("span", class_="name").get_text(strip=True)
    price = float(product.find("span", class_="price").get_text(strip=True))
    data.append({"Product": name, "Price_OMR": price})
df = pd.DataFrame(data)
df.to_csv("products.csv", index=False)</code></pre>
<p>find_all تجيب كل الحاويات، find تجيب أول عنصر داخل كل حاوية، و <code>get_text(strip=True)</code> تطلع النص نظيف بدون مسافات.</p>
<div class="box warn"><b>انتبهوا</b>نكتب <code>class_</code> بشرطة تحت، لأن <code>class</code> كلمة محجوزة في بايثون. هذا سؤال الـ debug المشهور.</div>

<h2>4.9 و 4.10 موقع حي وأكثر من صفحة <span class="sl">4.9</span></h2>
<pre><code>response = requests.get(url, timeout=10)   # يطلب الصفحة ويوقف بعد 10 ثواني
response.raise_for_status()                # يطلع error لو الطلب فشل
soup = BeautifulSoup(response.text, "html.parser")
quotes = soup.find_all("span", class_="text")
authors = soup.find_all("small", class_="author")
for quote, author in zip(quotes, authors):  # zip يمشي على الاثنين مع بعض
    ...</code></pre>
<p>للصفحات الكثيرة نكرر بـ <code>while url:</code> ونلقى رابط "next". لو ما في next نخلي <code>url = None</code> والـ loop يوقف. لو الـ url ما تغير أبد صار <b>infinite loop</b>.</p>
<div class="box warn"><b>انتبهوا</b>خطأ الاتصال (الموقع طايح أو ما في إنترنت) غير عن خطأ المنطق في الكود. اقروا رسالة الخطأ قبل ما تغيرون الكود.</div>

<h2>4.11 User-Agent <span class="sl">4.11</span></h2>
<p>header يعرّف البرنامج اللي يطلب الصفحة، مثل <code>{"User-Agent": "Mozilla/5.0"}</code>. <b>ليس إذن</b> إنكم تتجاوزون قيود الموقع. لو الموقع يمنع الجمع الآلي، استخدموا API رسمي أو مصدر ثاني.</p>

<h2>4.12 جدول HTML <span class="sl">4.12</span></h2>
<pre><code>tables = pd.read_html(StringIO(html))   # ترجع list لأن الصفحة ممكن فيها أكثر من جدول
df = tables[0]                          # أول جدول
print(df["Temperature"].max())          # 34</code></pre>

<h2>4.13 find و find_all و select <span class="sl">4.13</span></h2>
<table class="stack"><tr><th>Method</th><th>يرجع</th><th>مثال</th></tr>
<tr><td>find()</td><td>أول عنصر مطابق</td><td>soup.find("h1")</td></tr>
<tr><td>find_all()</td><td>كل العناصر المطابقة (list)</td><td>soup.find_all("p")</td></tr>
<tr><td>select()</td><td>كل المطابق بـ CSS selector</td><td>soup.select(".price")</td></tr>
<tr><td>select_one()</td><td>أول مطابق بـ CSS selector</td><td>soup.select_one("#main")</td></tr></table>
<div class="box ex"><b>توقعوا</b><code>soup.select("#courses .course")</code> على قائمة فيها Python و Data Science و AI ترجع <b>3</b> عناصر وتطبعهم بالترتيب. و <code>len(soup.find_all("p"))</code> = عدد الفقرات في الصفحة.</div>

<h2>4.14 التخزين <span class="sl">4.14</span></h2>
<p>أثناء الاستخراج نستخدم <b>list of dictionaries</b>، وبعدها DataFrame. ثلاث dictionaries = ثلاث صفوف. <code>df.to_csv("results.csv", index=False)</code> يحفظ بدون عمود الـ index الزايد، و <code>pd.read_csv</code> يقراه.</p>

<h2>4.15 المشاكل المتوقعة <span class="sl">4.15</span></h2>
<table class="stack"><tr><th>المشكلة</th><th>الحل</th></tr>
<tr><td>عنصر ناقص (منتج بدون سعر)</td><td>تأكدوا إنه ليس None قبل get_text</td></tr>
<tr><td>شكل الصفحة تغير (اسم class تغير)</td><td>افحصوا الـ HTML الجديد وحدثوا الـ selector</td></tr>
<tr><td>مشكلة اتصال (timeout)</td><td>عالجوا الخطأ وحاولوا بعدين</td></tr>
<tr><td>سجلات مكررة</td><td>افحصوا التكرار قبل التحليل</td></tr>
<tr><td>صيغ مختلفة (1.5 OMR و OMR 1.500)</td><td>نظفوها لصيغة رقمية وحدة</td></tr></table>
<pre><code>price_tag = product.find("span", class_="price")
price = price_tag.get_text(strip=True) if price_tag is not None else None</code></pre>
<p>لو find رجعت None وبعدها كتبتوا <code>.text</code> يطلع AttributeError، وهذا سبب الفحص فوق.</p>

<h2>4.16 الأخلاقيات والقانون <span class="sl">4.16</span></h2>
<ul><li>احترموا سياسة الموقع وشروطه.</li><li>لا تضغطون السيرفر بطلبات كثيرة.</li><li>فضلوا الـ API الرسمي.</li><li>لا تتجاوزون أي قيود دخول.</li><li>فكروا في الخصوصية والسرية والـ license.</li><li>اجمعوا بس اللي تحتاجونه.</li></ul>
<div class="box key"><b>الفكرة</b>"أقدر أفتح الصفحة في المتصفح" ما يعني إن الجمع الآلي مسموح.</div>

<h2>4.17 API ضد Scraping <span class="sl">4.17</span></h2>
<table class="stack"><tr><th></th><th>API</th><th>Web scraping</th></tr>
<tr><td>الصيغة</td><td>منظمة، غالبًا JSON</td><td>HTML لازم نحلله</td></tr>
<tr><td>الثبات</td><td>مصمم للبرامج وثابت</td><td>شكل الصفحة يتغير ويخرب الـ scraper</td></tr>
<tr><td>القواعد</td><td>موثقة</td><td>لازم نفحص سياسة الموقع</td></tr>
<tr><td>متى</td><td>لو في API رسمي مناسب، نختاره</td><td>صفحات عامة مسموحة بدون API</td></tr></table>
<p>الـ scraper ممكن يخرب حتى لو كودكم ما تغير، لأن الموقع غير الـ HTML أو أسماء الـ classes.</p>
`,
defs:[
['Data collection','الحصول على بيانات لنجاوب على سؤال.','4.1'],['Public data','متاحة للعامة مثل البوابات الحكومية و Kaggle.','4.3.1'],
['Third-party provider','جهة تجمع البيانات وتبيعها.','4.3.2'],['Sensor / IoT data','بيانات من أجهزة تلقائيًا ومعها وقت.','4.3.3'],
['Customer data','من تعامل العملاء مع الموقع أو التطبيق.','4.3.4'],['Proprietary data','بيانات خاصة تملكها مؤسسة ومقيدة.','4.3.5'],
['Self-collected data','بيانات نجمعها بأنفسنا: استبيان أو ملاحظة.','4.3.6'],
['Relevance / Freshness / Completeness','تفيد السؤال / حديثة / بدون نواقص مهمة.','4.4'],
['Web scraping','استخراج آلي لمعلومات من صفحات الويب.','4.5'],['HTML','لغة بناء الصفحات بالـ tags.','4.6'],
['requests','يطلب وينزل الصفحة.','4.7'],['BeautifulSoup','يحلل الـ HTML ويلقى العناصر.','4.7'],['pandas','يرتب البيانات ويحفظها CSV.','4.7'],
['find / find_all','أول عنصر / كل العناصر.','4.13'],['select','بحث بـ CSS selector.','4.13'],
['get_text(strip=True)','يطلع النص بدون مسافات زايدة.','4.8'],['raise_for_status','يطلع error لو الطلب فشل.','4.9'],
['Pagination','المرور على صفحات كثيرة برابط next.','4.10'],['User-Agent','header يعرّف البرنامج، وما هو إذن.','4.11'],
['read_html','يقرا جداول HTML ويرجع list.','4.12'],['index=False','يحفظ CSV بدون عمود الـ index.','4.14'],
['API','طريقة منظمة للبرامج تطلب بيانات، غالبًا JSON.','4.17']],
quiz:[
['A smartwatch records a reading every minute. The source is:',['Public','Proprietary','Sensor/IoT','Third-party'],2,'بيانات من جهاز تلقائيًا.'],
['A company uses its private sales database. The source is:',['Public','Proprietary','Customer','Self-collected'],1,'خاصة ومقيدة.'],
['A business buys a market dataset from a specialist company:',['Third-party','Public','IoT','Proprietary'],0,'تشتريها من جهة ثانية.'],
['A good data project starts with:',['Downloading a big dataset','A clear question','A model','A chart'],1,'السؤال يحدد البيانات.'],
['A free dataset from 2014 for a study on current app use fails on:',['Relevance','Freshness','Consistency','Coverage'],1,'قديمة.'],
['Which library sends the request for a page?',['pandas','BeautifulSoup','requests','numpy'],2,'requests يطلب الصفحة.'],
['Which library parses HTML?',['requests','BeautifulSoup','csv','matplotlib'],1,'BeautifulSoup.'],
['To collect 50 repeated div elements with class "book", use:',['find()','find_all()','select_one()','get_text()'],1,'كلها ليس أول وحدة.'],
['Why class_ instead of class in find_all?',['Typo in library','class is a Python keyword','class_ is faster','HTML needs it'],1,'class محجوزة.'],
['Argument to save CSV without the extra index column:',['header=False','index=False','sep=","','drop=True'],1,'index=False.'],
['pd.read_html() returns:',['One DataFrame','A list of DataFrames','A string','A dict'],1,'لأن الصفحة ممكن فيها أكثر من جدول.'],
['If an official API gives the needed data, you normally:',['Scrape anyway','Prefer the API','Use a User-Agent','Copy manually'],1,'الـ API منظم وثابت وموثق.'],
['A scraper breaks though the code did not change. Most likely:',['Python updated','Page HTML structure changed','CSV is full','Too few rows'],1,'الموقع غير الـ classes.'],
['product.find(...) returns None and the code calls .text. Fix:',['Use find_all','Check for None first','Add timeout','Use iloc'],1,'افحصوا None قبل.'],
['Three dictionaries in pd.DataFrame(data) give:',['1 row','3 rows','3 columns only','Error'],1,'كل dictionary صف.'],
['A User-Agent header is:',['Permission to scrape','Identifies the client software','A password','An API key'],1,'تعريف ليس إذن.']],
recall:[
['ليش البيانات "المادة الخام"؟','لأن بدونها ما في تحليل ولا model ولا قرار مبني على دليل.'],
['عددوا المصادر الست مع مثال.','Public (Kaggle)، Third-party (شركة أبحاث)، Sensor/IoT (ساعة ذكية)، Customer (المشتريات)، Proprietary (مبيعات داخلية)، Self-collected (استبيان).'],
['وش الأسئلة الست اللي تحكم إذا البيانات مفيدة؟','Relevance، Coverage، Freshness، Completeness، Consistency، Permission.'],
['خطوات الـ scraping الخمس؟','Send request، Receive content، Parse HTML، Extract data، Store data.'],
['دور requests و BeautifulSoup و pandas؟','requests يطلب الصفحة، BeautifulSoup يحللها ويلقى العناصر، pandas يرتبها ويحفظها.'],
['الفرق بين find و find_all و select؟','find أول عنصر، find_all كلها، select بـ CSS selector.'],
['كيف يوقف loop الصفحات؟','لما ما يلقى رابط next نخلي url = None.'],
['ليش نفضل الـ API؟','منظم (JSON) وثابت وقواعده موثقة، والـ scraping يخرب لو الصفحة تغيرت.'],
['اذكروا ثلاث قواعد أخلاقية للجمع.','احترام سياسة الموقع، عدم الضغط على السيرفر، عدم تجاوز القيود، الخصوصية، جمع اللي نحتاجه بس.']],
sum:`<ul>
<li>Data collection obtains data to answer a question; data is the raw material of Data Science. Start with the question, then decide the data.</li>
<li>Sources: public, third-party, sensor/IoT, customer, proprietary, self-collected; each has advantages and limitations (cost, licence, privacy, noise, freshness).</li>
<li>Useful data: relevance, coverage, freshness, completeness, consistency, permission.</li>
<li>Web scraping extracts information from HTML automatically. Steps: send request, receive content, parse HTML, extract data, store data (requests, BeautifulSoup, pandas).</li>
<li>BeautifulSoup: find (first), find_all (all), select/select_one (CSS selectors), get_text(strip=True); use class_ because class is a keyword. Pagination follows the next link until url is None.</li>
<li>pd.read_html returns a list of tables; to_csv(index=False) saves without the index.</li>
<li>Expect missing elements (check None), changed structure, connection errors, duplicates, mixed formats.</li>
<li>Ethics: respect site rules, do not overload servers, do not bypass restrictions, consider privacy and licences, collect only what is needed, prefer an official API.</li></ul>`});
