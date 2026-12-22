reg('os',{id:'c6',t:'Chapter 6: Memory Management',en:'Chapter 6: Memory Management',
src:'المصدر: سلايدات Chapter 6 - Memory Management (29 سلايد). الرسومات والجداول (MMU، base/limit، fragmentation، أمثلة First/Best/Worst/Next Fit، paging، segmentation، جداول OPT و LRU) قريتها من الصور ووصفتها بالكلام، وكل الأرقام تأكدت منها بسكربت Python.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2</span>
4 أجزاء: <b>6.1</b> مقدمة في memory management (مفاهيم الذاكرة، الـ MMU، logical و physical address) ← <b>6.2</b> Swapping ← <b>6.3</b> طرق تخصيص الذاكرة: <b>Contiguous</b> (Fixed partition و Variable partition مع First/Best/Worst/Next Fit) و <b>Non-contiguous</b> (Paging و Segmentation) ← <b>6.4</b> Virtual memory و page replacement (Optimal و LRU).<br>
<b>شو المطلوب منكم؟</b> الفصل ما فيه سلايد outcomes، بس من الأمثلة واضح إن الامتحان يركز على: تفرقون بين internal و external fragmentation، تحلون أسئلة <b>First/Best/Worst/Next Fit</b>، تحولون logical address لـ physical address في paging و segmentation، وتحسبون عدد الـ <b>page faults</b> بـ OPT و LRU مع الـ page fault ratio.<br>
نص الفصل تعريفات، ونصه <b>حل مسائل</b>. المسائل هي اللي تجيب الدرجات، فحلوا كل مثال بأيديكم قبل ما تشوفون الحل.</div>

<h1>الجزء 6.1: مقدمة في Memory Management</h1>
<h2>1. شو هو Memory Management؟ <span class="sl">سلايد 3</span></h2>
<ul><li><b>Memory management</b> = إن نظام التشغيل <b>يعطي (allocate)</b> البرامج ذاكرة <b>ويرجعها (free)</b> لما تخلص، عشان الجهاز يشتغل بكفاءة ويكون مستقر (stable).</li>
<li>الـ <b>operating system</b> يحمّل البرامج والبيانات الشغالة (active) في الـ <b>main memory</b>، ويوزع الموارد بشكل ديناميكي (حسب الحاجة وقت التشغيل).</li>
<li>الإدارة الصحيحة للذاكرة <b>تمنع crashes</b> ومشاكل أمنية (security issues)، وتحسن أداء النظام كله.</li>
<li>تدعم <b>multiprogramming</b>: تخلي أكثر من برنامج موجودين في الذاكرة بنفس الوقت، فالـ CPU دايما يلقى شي يشتغل عليه (better <b>CPU utilization</b>).</li></ul>
<div class="box ex"><b>مثال من الحياة 🔸</b>تخيلوا الذاكرة مثل مواقف سيارات المول، ونظام التشغيل هو الحارس. هو يقرر كل سيارة (process) وين توقف، يعرف أي موقف فاضي وأي موقف مشغول، ويمنع سيارة توقف فوق موقف سيارة ثانية. لو ما فيه حارس، بتصير فوضى وحوادث (crashes).</div>

<h2>2. مفاهيم أساسية عن الذاكرة <span class="sl">سلايد 4</span></h2>
<ul><li><b>Main Memory (RAM)</b> = مصفوفة كبيرة (large array) من bytes أو words، تنحفظ فيها البرامج <b>وقت التنفيذ</b>.</li>
<li>الـ <b>CPU</b> ما يقدر يوصل إلا للبيانات والتعليمات اللي <b>موجودة في الـ main memory</b> (ليس مباشرة من الهارديسك).</li>
<li>كل مكان في الذاكرة له <b>عنوان فريد (unique address)</b>.</li>
<li>أي <b>program</b> لازم يتحمل في الذاكرة <b>قبل</b> ما يشتغل.</li></ul>
<p>نظام التشغيل مسؤول عن 3 أشياء:</p>
<ol><li><b>Allocating memory</b> to processes: يعطي كل process مكان في الذاكرة.</li>
<li><b>Keeping track</b> of used and free memory: يعرف أي جزء مستخدم وأي جزء فاضي.</li>
<li><b>Protecting</b> memory of one process from another: يمنع process يدخل على ذاكرة process ثانية.</li></ol>
<p>والوصول للذاكرة فيه <b>address translation</b> (تحويل عناوين) بين نوعين:</p>
<ul><li><b>Logical (virtual) address</b>: العنوان اللي يطلعه الـ CPU.</li>
<li><b>Physical address</b>: المكان الحقيقي في الذاكرة.</li></ul>

<h2>3. Memory Management Unit (MMU) <span class="sl">سلايد 5</span></h2>
<p><b>MMU</b> = جهاز <b>hardware</b> يقعد <b>بين الـ CPU والـ main memory</b>. شغلته يحول الـ <b>logical (virtual) addresses</b> اللي يطلعها الـ CPU إلى <b>physical addresses</b>.</p>
<p>نظام التشغيل يعتمد على الـ MMU عشان يطبق شيئين: <b>memory protection</b> و <b>address translation</b>.</p>
<table class="stack"><thead><tr><th>مين</th><th>يستخدم أي عنوان؟</th></tr></thead><tbody>
<tr><td>Programs (البرامج)</td><td>تطلع <b>logical addresses</b></td></tr>
<tr><td>Physical memory (الذاكرة نفسها)</td><td>تستخدم <b>physical addresses</b></td></tr>
<tr><td>MMU</td><td>تسوي التحويل: <b>Logical Address → Physical Address</b>، وهالتحويل يصير <b>مع كل memory access</b></td></tr></tbody></table>
<div class="box img"><b>صورة سلايد 5 (Dynamic Relocation using a Base Register)</b>من اليسار لليمين: مربع <b>CPU</b> يطلع منه سهم مكتوب عليه <b>logical address 346</b> ← يدخل مربع كبير اسمه <b>MMU</b>، فيه <b>relocation register = 14000</b> ودائرة فيها علامة <b>+</b> ← يطلع سهم مكتوب عليه <b>physical address 14346</b> ← يدخل مربع <b>memory</b>.</div>
<div class="box sx"><b>سلايد 5: حساب الـ physical address</b>القاعدة: <b>Physical address = relocation (base) register + logical address</b>.<br>
14000 + 346 = <b>14346</b> ✔ (رقم السلايد صحيح).<br>
يعني البرنامج يحسب إنه يكتب في العنوان 346، بس فعليا الكتابة تروح للعنوان 14346 في الـ RAM. البرنامج ما يدري وين انحط في الذاكرة، والـ MMU هو اللي يضيف الـ base.</div>
<div class="box ex"><b>جربوا بأنفسكم 🔸</b>لو الـ relocation register = 20000 والـ CPU طلع logical address = 512، شو الـ physical address؟<br>الحل: 20000 + 512 = <b>20512</b>.</div>

<h2>4. Logical ضد Physical Address Space <span class="sl">سلايد 6</span></h2>
<table class="stack"><thead><tr><th></th><th>Logical address</th><th>Physical address</th></tr></thead><tbody>
<tr><td>مين يطلعه / يشوفه؟</td><td><b>الـ CPU يطلعه</b></td><td>تشوفه <b>الـ memory unit</b></td></tr>
<tr><td>اسمه الثاني</td><td><b>Virtual address</b></td><td>-</td></tr>
<tr><td>متى (حسب السلايد)</td><td>لما الـ CPU يعطي أمر إن الـ process تتحمل في الذاكرة</td><td>لما الـ process تكون قاعدة فعلا في الذاكرة</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>رقم الغرفة في الفندق "غرفة 5 في جناحكم" = logical address. أما مكانها الحقيقي في المبنى "الطابق 3، الغرفة 305" = physical address. موظف الاستقبال (MMU) هو اللي يحول من الأول للثاني.</div>

<h2>5. Common Memory Address Space و Base/Limit Registers <span class="sl">سلايد 7</span></h2>
<div class="box img"><b>صورة سلايد 7 (يسار: Common Memory Address Space)</b>3 processes، كل وحدة عندها عناوين من <b>0 إلى N</b> (نفس الـ logical addresses). بس في الـ physical memory: Process 3 انحطت من 0 إلى N، و Process 2 من N+1 إلى 2N، و Process 1 من 2N+1 إلى 3N. يعني كل process تحسب إنها تبدأ من صفر، والنظام يحطها في مكان مختلف.</div>
<div class="box img"><b>صورة سلايد 7 (يمين: A base and a limit register define a logical address space)</b>ذاكرة من 0 إلى 1024000: الـ <b>operating system</b> من 0 إلى 256000، بعدين process من 256000 إلى 300040، بعدين process من <b>300040</b> إلى <b>420940</b>، بعدين process من 420940 إلى 880000، والباقي (880000 إلى 1024000) فاضي. سهم <b>base = 300040</b> يأشر على بداية الـ process الوسطى، و <b>limit = 120900</b> هو حجمها.</div>
<div class="box sx"><b>سلايد 7: تأكدوا من الأرقام</b>نهاية الـ process = base + limit = 300040 + 120900 = <b>420940</b> ✔ (نفس الرقم في الرسمة).<br>
العناوين المسموحة لهالـ process: من <b>300040</b> إلى <b>420939</b> (يعني base ≤ address &lt; base + limit).<br>
• العنوان 350000 ← مسموح.<br>• العنوان 420940 ← <b>غير مسموح</b> (يساوي base + limit بالضبط) ← trap لنظام التشغيل.<br>• العنوان 300000 ← <b>غير مسموح</b> (أقل من الـ base، يعني يحاول يدخل على ذاكرة process ثانية).</div>
<div class="box warn"><b>فكرة الحماية 🔸</b>الـ base والـ limit هم طريقة الـ <b>memory protection</b> البسيطة: أي عنوان برا المدى [base, base+limit) يطلع trap. انتبهوا: العنوان اللي يساوي base + limit بالضبط <b>برا</b> المدى.</div>

<h1>الجزء 6.2: Swapping</h1>
<h2>6. Swapping <span class="sl">سلايد 8</span></h2>
<ul><li>عشان الـ process تشتغل لازم تكون موجودة في الـ <b>main memory</b>.</li>
<li>بس لما الذاكرة محدودة، نقدر ننقل process <b>مؤقتا</b> من الذاكرة للـ <b>disk</b>.</li>
<li>هالنقل المؤقت من الذاكرة للـ disk <b>والرجعة</b> اسمه <b>swapping</b>.</li></ul>
<p><b>ليش نستخدمه؟</b></p>
<ul><li>في <b>multiprogramming system</b> فيه processes واجد تتنافس على الذاكرة.</li>
<li>الـ swapping يفضي مكان في الذاكرة عشان processes ثانية تشتغل.</li>
<li>وهذا يحسن الـ <b>CPU utilization</b>.</li></ul>
<p><b>Backing store</b>: الـ swapping يحتاج backing store، وعادة يكون <b>fast disk</b>. ولازم:</p>
<ul><li>يكون <b>كبير كفاية</b> يشيل كل الـ processes اللي انطلعت (swapped-out).</li>
<li>يعطي <b>وصول سريع ومباشر (fast and direct access)</b> لصور الـ processes (process images).</li></ul>
<div class="box img"><b>صورة سلايد 8</b>يسار: <b>main memory</b> فيها جزء فوق للـ <b>operating system</b> وجزء تحت <b>user space</b>. يمين: أسطوانة اسمها <b>backing store</b> فيها process P1 و process P2. سهم رقم <b>1 swap out</b> يطلع من الذاكرة للـ backing store (process P1 تطلع)، وسهم رقم <b>2 swap in</b> يرجع من الـ backing store للذاكرة (process P2 تدخل).</div>
<div class="box ex"><b>مثال من الحياة 🔸</b>طاولة المذاكرة صغيرة (RAM) والشنطة كبيرة (disk). لما تخلص المساحة على الطاولة، تحطون كتاب الرياضيات في الشنطة (swap out) وتطلعون كتاب البرمجة (swap in). ولو احتجتوا الرياضيات مرة ثانية ترجعونه.</div>

<h1>الجزء 6.3: طرق تخصيص الذاكرة (Memory Allocation Methods)</h1>
<h2>7. شو هو Memory Allocation وليش نحتاجه؟ <span class="sl">سلايد 9</span></h2>
<p><b>Memory allocation</b> = عملية إعطاء أجزاء من الـ main memory للبرامج والـ processes.</p>
<ul><li>الـ main memory <b>محدودة</b> ولازم تنقسم بين: <b>operating system</b> و <b>multiple user processes</b>.</li>
<li>ممكن أكثر من process يحتاجون يكونون في الذاكرة بنفس الوقت (<b>multiprogramming</b>).</li>
<li>كل process تحتاج <b>مساحتها الخاصة</b> عشان تشتغل صح.</li>
<li>التخصيص الصحيح (proper): <b>يمنع process تدخل على ذاكرة process ثانية</b>، و<b>يحمي الـ operating system</b>.</li>
<li>التخصيص الفعال (efficient): <b>يحسن الـ CPU utilization</b> ويرفع أداء النظام.</li></ul>

<h2>8. شجرة طرق التخصيص <span class="sl">سلايد 10</span></h2>
<table class="stack"><thead><tr><th>النوع</th><th>الفكرة</th><th>التقنيات</th></tr></thead><tbody>
<tr><td><b>Contiguous Memory Allocation</b></td><td>كل process تنحفظ في <b>بلوك واحد متصل (one continuous block)</b></td><td><b>Fixed Partition Allocation</b><br><b>Variable Partition Allocation</b> واستراتيجيات الاختيار (placement strategies): First Fit, Best Fit, Worst Fit, Next Fit</td></tr>
<tr><td><b>Non-contiguous Memory Allocation</b></td><td>الـ process تنقسم أجزاء وتنحفظ في أماكن <b>غير متجاورة (non-adjacent)</b></td><td><b>Paging</b><br><b>Segmentation</b></td></tr></tbody></table>
<div class="box warn"><b>ملاحظة على الكتابة</b>في سلايد 2 مكتوب "<b>Contagious</b> Memory Management". هذا خطأ إملائي: الصحيح <b>Contiguous</b> (يعني متصل). Contagious معناها "معدي" مثل المرض. في الامتحان اكتبوا Contiguous.</div>

<h2>9. Fixed Partition Allocation <span class="sl">سلايد 11</span></h2>
<ul><li>نوع من الـ <b>contiguous memory allocation</b>.</li>
<li>الذاكرة تنقسم لـ <b>partitions حجمها ثابت (fixed-size)</b>.</li>
<li><b>One process per partition</b>: كل partition فيها process وحدة بس.</li>
<li>درجة الـ <b>multiprogramming محدودة بعدد الـ partitions</b> (لو عندنا 5 partitions، أقصى شي 5 processes في الذاكرة).</li>
<li>تطلع <b>Internal fragmentation</b>:
<ul><li>الذاكرة اللي تنعطى للـ process ممكن تكون أكبر شوي من اللي طلبته.</li>
<li>أي process، مهما كانت صغيرة، تاخذ الـ partition <b>كاملة</b>.</li>
<li>الذاكرة غير المستخدمة تكون <b>داخل</b> الـ partition (internal to a partition).</li></ul></li>
<li>كانت تستخدم في <b>أنظمة التشغيل القديمة (early operating systems)</b>.</li></ul>

<h2>10. مثال Internal Fragmentation <span class="sl">سلايد 12</span></h2>
<div class="box img"><b>صورة سلايد 12 (يسار)</b>Main Memory: فوق <b>Operating System</b>، وتحته <b>5 partitions كل وحدة 5 MB</b> (مكتوب عليها Fixed size partition). على اليمين <b>Input Process Queue</b>: Process 1 (Size 3MB)، Process 2 (Size 1MB)، Process 3 (Size 4MB)، وأسهم توديهم لأول 3 partitions.<br>
<b>(يمين)</b> نفس الفكرة مكبرة: 3 partitions كل وحدة 5MB، في كل وحدة process حجمها 3 MB (السلايد كاتب عليهم كلهم "Process 1 (3 MB)")، والجزء الملون تحت كل process (الـ 2MB الباقية) عليه سهم <b>Internal fragmentation</b>.</div>
<div class="box sx"><b>سلايد 12: نحسب الـ internal fragmentation (الرسمة اليسار)</b><table class="stack"><thead><tr><th>Process</th><th>الحجم</th><th>الـ Partition</th><th>الضايع داخلها</th></tr></thead><tbody>
<tr><td>P1</td><td>3 MB</td><td>5 MB</td><td>5 − 3 = <b>2 MB</b></td></tr>
<tr><td>P2</td><td>1 MB</td><td>5 MB</td><td>5 − 1 = <b>4 MB</b></td></tr>
<tr><td>P3</td><td>4 MB</td><td>5 MB</td><td>5 − 4 = <b>1 MB</b></td></tr>
<tr><td><b>المجموع</b></td><td>8 MB</td><td>15 MB</td><td><b>7 MB</b></td></tr></tbody></table>
الـ 2 partitions الفاضية (10 MB) <b>ما تنحسب</b> internal fragmentation، لأنها فاضية بالكامل وتقدر تاخذ process جديدة. الـ internal fragmentation = المساحة الضايعة <b>داخل</b> partition فيها process.<br>
وفي الرسمة اليمين: كل partition فيها 2 MB ضايعة، يعني 3 × 2 = <b>6 MB</b>.</div>

<h2>11. Variable Partition Allocation <span class="sl">سلايد 13</span></h2>
<ul><li>الـ partitions <b>حجمها وعددها متغير</b>.</li>
<li>كل process تاخذ بلوك متصل <b>بالضبط على قد حجمها</b> (exactly the size it requires).</li>
<li>في البداية الذاكرة كلها تعتبر <b>بلوك فاضي كبير واحد</b> (one large free block).</li>
<li>مع دخول وطلوع الـ processes، الذاكرة تتقطع لمساحات فاضية اسمها <b>holes</b> بأحجام مختلفة.</li>
<li>لما process جديدة تحتاج ذاكرة: الـ OS يدور على <b>hole كبير كفاية</b>.</li>
<li>لو الـ hole أكبر من المطلوب، <b>ينقسم لجزئين</b>: جزء ينعطى للـ process، والباقي يظل <b>hole فاضي</b>.</li>
<li>هالطريقة تطلع <b>External fragmentation</b>: الذاكرة يصير فيها holes <b>صغيرة واجد</b> ما تكفي أي process. <b>مجموع</b> المساحة الفاضية ممكن يكفي الطلب، بس هي <b>ليس متصلة (not contiguous)</b>.</li></ul>
<table class="stack"><thead><tr><th></th><th>Internal fragmentation</th><th>External fragmentation</th></tr></thead><tbody>
<tr><td>وين الضياع؟</td><td><b>داخل</b> الـ partition المعطاة للـ process</td><td><b>برا</b> الـ processes: holes صغيرة متفرقة بينهم</td></tr>
<tr><td>تطلع في</td><td><b>Fixed partition</b> (وفي paging في آخر page 🔸)</td><td><b>Variable partition</b> (وفي segmentation 🔸)</td></tr>
<tr><td>السبب</td><td>البلوك أكبر من حجم الـ process</td><td>المساحة الفاضية موجودة بس متقطعة</td></tr></tbody></table>

<h2>12. مثال External Fragmentation <span class="sl">سلايد 14</span></h2>
<div class="box img"><b>صورة سلايد 14</b>عمود ذاكرة من فوق لتحت: <b>Fragment 40 KB</b> ← Assigned space (أصفر) ← <b>Fragment 10 KB</b> ← Assigned space (أصفر) ← <b>Fragment 5 KB</b>. وعلى اليمين: <b>Process 07 needs 50 KB memory space</b>.</div>
<div class="box sx"><b>سلايد 14: ليش Process 07 ما تدخل؟</b>مجموع الفاضي = 40 + 10 + 5 = <b>55 KB</b>، وهو أكبر من 50 KB المطلوبة.<br>
بس أكبر hole متصل = <b>40 KB</b> بس، وهو أقل من 50 KB. وبما إن الـ variable partition تحتاج بلوك <b>متصل</b>، الـ process ما تدخل. هذا بالضبط الـ <b>external fragmentation</b>: المساحة موجودة بس ليس متصلة.</div>
<div class="box ex"><b>معلومة زيادة 🔸 (ليس في السلايدات)</b>حل مشهور للـ external fragmentation اسمه <b>compaction</b>: نحرك الـ processes ونلزقها ببعض عشان الـ holes الصغيرة تتجمع في hole واحد كبير (هنا بيصير 55 KB وتدخل Process 07). والحل الثاني هو الـ non-contiguous allocation (paging) اللي بنشرحه بعد شوي.</div>

<h2>13. استراتيجيات اختيار الـ hole <span class="sl">سلايد 15</span></h2>
<p>عشان الـ OS يقرر <b>أي hole يستخدم</b>، يطبق واحدة من هالتقنيات:</p>
<table class="stack"><thead><tr><th>الاستراتيجية</th><th>تختار أي hole؟</th><th>من وين تبدأ البحث؟</th></tr></thead><tbody>
<tr><td><b>First Fit</b></td><td><b>أول</b> hole كبير كفاية</td><td>دايما من <b>بداية</b> القائمة</td></tr>
<tr><td><b>Next Fit</b></td><td>أول hole يكفي</td><td>من <b>المكان اللي وقف عنده البحث الأخير</b> (last search left off)</td></tr>
<tr><td><b>Best Fit</b></td><td>الـ hole <b>الأقرب حجمه</b> للطلب (أصغر hole يكفي)</td><td>لازم يدور في <b>القائمة كلها</b></td></tr>
<tr><td><b>Worst Fit</b></td><td><b>أكبر</b> hole (اللي يطابق الطلب "أسوأ" شي)</td><td>القائمة كلها (عشان يعرف الأكبر) 🔸</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>تبون تحطون كرتون في رفوف مختلفة الأحجام: <b>First Fit</b> = أول رف يكفي من البداية. <b>Next Fit</b> = تكملون من الرف اللي وقفتوا عنده آخر مرة. <b>Best Fit</b> = الرف اللي يكفي ويضيع أقل مساحة. <b>Worst Fit</b> = أكبر رف، عشان الباقي يظل كبير ويستفاد منه.</div>

<h2>14. مثال 1: First / Best / Worst / Next Fit <span class="sl">سلايد 16 و17</span></h2>
<p><b>السؤال (سلايد 16)</b>: ذاكرة فيها holes بهالترتيب: <b>40K, 10K, 20K, 32K, 15K, 25K, 35K</b>. خصصوا الـ processes بالترتيب: <b>P1 = 13K، P2 = 30K، P3 = 8K، P4 = 18K</b> بالأربع طرق.</p>
<div class="box warn"><b>انتبهوا لطريقة السلايد</b>حل السلايد 17 يحط <b>process وحدة بس في كل hole</b>، والباقي من الـ hole ما يرجع يستخدم لـ process ثانية في نفس السؤال. احنا بنمشي على نفس الطريقة لأن هذا اللي بيتصحح عليه. (الطريقة الثانية مع تقسيم الـ hole تحت في box لحاله.)</div>
<div class="box sx"><b>First Fit (خطوة خطوة)</b>كل مرة نبدأ من أول القائمة وناخذ أول hole فاضي يكفي:<br>
• P1 (13K): 40K يكفي ← <b>40K</b> (يضيع 27K).<br>
• P2 (30K): 40K مستخدم، 10K ما يكفي، 20K ما يكفي، 32K يكفي ← <b>32K</b> (يضيع 2K).<br>
• P3 (8K): 40K مستخدم، 10K يكفي ← <b>10K</b> (يضيع 2K).<br>
• P4 (18K): 40K مستخدم، 10K مستخدم، 20K يكفي ← <b>20K</b> (يضيع 2K).</div>
<div class="box sx"><b>Best Fit</b>كل مرة ندور القائمة كلها وناخذ أصغر hole فاضي يكفي:<br>
• P1 (13K): الـ holes اللي تكفي 40، 20، 32، 15، 25، 35 ← الأصغر <b>15K</b> (يضيع 2K).<br>
• P2 (30K): اللي تكفي 40، 32، 35 ← الأصغر <b>32K</b> (يضيع 2K).<br>
• P3 (8K): الأصغر من الفاضي 40، 10، 20، 25، 35 هو <b>10K</b> (يضيع 2K).<br>
• P4 (18K): اللي تكفي 40، 20، 25، 35 ← الأصغر <b>20K</b> (يضيع 2K).</div>
<div class="box sx"><b>Worst Fit</b>كل مرة ناخذ أكبر hole فاضي:<br>
• P1 (13K): الأكبر <b>40K</b> (يضيع 27K).<br>
• P2 (30K): الفاضي 10، 20، 32، 15، 25، 35 ← الأكبر <b>35K</b> (يضيع 5K).<br>
• P3 (8K): الفاضي 10، 20، 32، 15، 25 ← الأكبر <b>32K</b> (يضيع 24K).<br>
• P4 (18K): الفاضي 10، 20، 15، 25 ← الأكبر <b>25K</b> (يضيع 7K).</div>
<div class="box sx"><b>Next Fit</b>نكمل البحث من بعد آخر hole استخدمناه:<br>
• P1 (13K): نبدأ من الأول ← <b>40K</b>.<br>
• P2 (30K): نكمل بعد 40K: 10K لا، 20K لا، 32K يكفي ← <b>32K</b>.<br>
• P3 (8K): نكمل بعد 32K: <b>15K</b> يكفي ← 15K (يضيع 7K). (لاحظوا: في First Fit راحت 10K، بس هنا ما رجعنا للبداية).<br>
• P4 (18K): نكمل بعد 15K: <b>25K</b> يكفي ← 25K (يضيع 7K).</div>
<table class="stack"><thead><tr><th>الطريقة</th><th>40K</th><th>10K</th><th>20K</th><th>32K</th><th>15K</th><th>25K</th><th>35K</th></tr></thead><tbody>
<tr><td><b>First Fit</b></td><td>P1</td><td>P3</td><td>P4</td><td>P2</td><td>-</td><td>-</td><td>-</td></tr>
<tr><td><b>Best Fit</b></td><td>-</td><td>P3</td><td>P4</td><td>P2</td><td>P1</td><td>-</td><td>-</td></tr>
<tr><td><b>Worst Fit</b></td><td>P1</td><td>-</td><td>-</td><td>P3</td><td>-</td><td>P4</td><td>P2</td></tr>
<tr><td><b>Next Fit</b></td><td>P1</td><td>-</td><td>-</td><td>P2</td><td>P3</td><td>P4</td><td>-</td></tr></tbody></table>
<p>✔ تأكدت من كل خانة بسكربت صغير، وكلها تطابق جدول سلايد 17. في الأربع طرق كل الـ processes دخلت. <b>Best Fit</b> هنا أقل ضياع (2K في كل hole = 8K)، و <b>Worst Fit</b> أكثر ضياع داخل الـ holes المستخدمة (27 + 5 + 24 + 7 = 63K) بس يخلي باقي كبير.</p>
<div class="box warn"><b>لو قسمنا الـ hole (حسب تعريف سلايد 13) 🔸</b>سلايد 13 يقول الـ hole الكبير ينقسم والباقي يظل hole فاضي. لو طبقنا هذا حرفيا، يتغير الحل في طريقتين:<br>
• <b>First Fit</b>: P1 في 40K (يبقى 27K)، P2 في 32K، P3 (8K) تدخل في <b>باقي الـ 40K</b> (27K ← يبقى 19K)، و P4 (18K) بعد في <b>باقي الـ 40K</b> (19K ← يبقى 1K).<br>
• <b>Worst Fit</b>: P1 في 40K، P2 في 35K، P3 في 32K، و P4 (18K) في <b>باقي الـ 40K</b> (27K هو الأكبر وقتها، يبقى 9K) بدل 25K.<br>
• Best Fit و Next Fit ما يتغيرون.<br>
في الامتحان امشوا على طريقة سلايد 17 (process وحدة لكل hole) إلا إذا الدكتور قال غير كذا. ولو السؤال واضح إن الـ hole ينقسم، استخدموا هالحل.</div>

<h2>15. مثال 2: process حجمها 16K <span class="sl">سلايد 18</span></h2>
<div class="box img"><b>صورة سلايد 18 (السؤال)</b>شريط ذاكرة: blocks خضرا (مستخدمة) و holes بيضا. الـ holes بالترتيب: <b>8K, 12K, 22K, 18K, 31K, 5K, 43K</b>. سهم <b>Last allocated block</b> يأشر على البلوك الأخضر اللي <b>قبل 31K مباشرة</b>.<br>
<b>(الحل)</b> نفس الشريط وفيه 4 blocks زرقا (مكان الـ 16K) مع أسهم: <b>First-fit</b> على الـ 22K، <b>Best-fit</b> على الـ 18K، <b>Next-fit</b> على الـ 31K، و <b>Worst-fit</b> على الـ 43K.</div>
<div class="box sx"><b>سلايد 18: الحل بالتفصيل (16K)</b><table class="stack"><thead><tr><th>الطريقة</th><th>التفكير</th><th>الـ hole</th><th>الباقي</th></tr></thead><tbody>
<tr><td><b>First Fit</b></td><td>من البداية: 8K لا، 12K لا، 22K نعم</td><td><b>22K</b></td><td>22 − 16 = 6K</td></tr>
<tr><td><b>Best Fit</b></td><td>اللي يكفي: 22، 18، 31، 43 ← الأصغر 18</td><td><b>18K</b></td><td>18 − 16 = 2K</td></tr>
<tr><td><b>Worst Fit</b></td><td>الأكبر في القائمة كلها</td><td><b>43K</b></td><td>43 − 16 = 27K</td></tr>
<tr><td><b>Next Fit</b></td><td>نبدأ من بعد الـ last allocated block: أول hole هو 31K ويكفي</td><td><b>31K</b></td><td>31 − 16 = 15K</td></tr></tbody></table>
✔ نفس أماكن الأسهم في رسمة الحل.</div>
<div class="box warn"><b>فخ الامتحان 🔸</b>في Next Fit لا تبدؤون من أول الذاكرة! ابدؤوا من بعد الـ <b>last allocated block</b>. ولو وصلتوا آخر القائمة وما لقيتوا، ترجعون للبداية (circular).</div>

<h2>16. Non-Contiguous Allocation و Paging <span class="sl">سلايد 19</span></h2>
<p><b>Non-contiguous memory allocation</b>:</p>
<ul><li>الـ process <b>ما تنحفظ في بلوك واحد متصل</b>.</li>
<li>الـ process تنقسم <b>أجزاء (parts)</b>، والأجزاء تنحط في أماكن مختلفة في الذاكرة.</li>
<li>استخدام أفضل للذاكرة (better memory use)، و<b>تتجنب الـ external fragmentation</b>.</li></ul>
<p><b>Paging</b>:</p>
<ul><li>الذاكرة تنقسم إلى: <b>Pages</b> (في الـ logical memory) و <b>Frames</b> (في الـ physical memory).</li>
<li><b>Page size = frame size</b> (نفس الحجم بالضبط).</li>
<li>صفحات الـ process تقدر تروح <b>أي مكان</b> في الذاكرة ← <b>No external fragmentation</b>.</li>
<li><b>كيف يشتغل؟</b> الـ logical address فيه جزئين: <b>Page number</b> و <b>Offset</b>. والـ <b>page table</b> تربط كل page number بـ frame number.</li></ul>
<div class="box img"><b>صورة سلايد 19</b>يسار: <b>logical memory</b> فيها page 0، page 1، page 2، page 3. وسط: <b>page table</b>: 0 ← 1، 1 ← 4، 2 ← 3، 3 ← 7. يمين: <b>physical memory</b> بـ 8 frames (0 إلى 7): frame 1 فيه page 0، frame 3 فيه page 2، frame 4 فيه page 1، frame 7 فيه page 3، والباقي (0، 2، 5، 6) فاضي. لاحظوا الصفحات ليس بالترتيب ومو متجاورة، وهذا عادي في paging.</div>

<h2>17. مثال Paging وتحويل العنوان <span class="sl">سلايد 20</span></h2>
<p>العنوان اللي يطلعه الـ CPU ينقسم لجزئين:</p>
<ul><li><b>Page number (p)</b>: نستخدمه <b>index</b> في الـ page table، والـ page table فيها الـ base address (رقم الـ frame) لكل page في الذاكرة.</li>
<li><b>Page offset (o أو d)</b>: يحدد <b>المكان بالضبط داخل الـ page</b>.
<ul><li>الـ offset <b>ما يتغير</b> وقت الـ address translation.</li>
<li>ينضاف على الـ base address حق الـ frame.</li></ul></li></ul>
<div class="box img"><b>صورة سلايد 20 (Paging)</b><b>CPU</b> يطلع logical address فيه [Page Number | Offset]. الـ page number يروح للـ <b>Page Table</b>: P0 ← f3، P1 ← f6، P2 ← f5، P3 ← f1. يطلع رقم الـ frame وينحط مع نفس الـ offset في الـ physical address [Frame Number | Offset] (السهم من الـ offset ينسخه مباشرة بدون تغيير). يمين: <b>Main Memory</b> فيها OS فوق، بعدين f0 فاضي، <b>f1 = P3</b>، f2 فاضي، <b>f3 = P0</b>، f4 فاضي، <b>f5 = P2</b>، <b>f6 = P1</b>.</div>
<div class="box key"><b>القوانين اللي تحتاجونها 🔸</b>
<b>p = logical address ÷ page size</b> (الناتج الصحيح بدون كسور)<br>
<b>d = logical address mod page size</b> (باقي القسمة)<br>
<b>frame = page_table[p]</b><br>
<b>Physical address = frame × page size + d</b></div>
<div class="box sx"><b>مثال محلول 1 🔸 (على page table سلايد 20، والـ page size من عندي = 1024 bytes)</b>السلايد ما عطى page size، فنفرض 1 KB = 1024 bytes. الـ CPU طلع logical address = <b>2100</b>:<br>
1) p = 2100 ÷ 1024 = <b>2</b> (لأن 2 × 1024 = 2048)<br>
2) d = 2100 − 2048 = <b>52</b><br>
3) page table: P2 ← <b>f5</b><br>
4) Physical = 5 × 1024 + 52 = 5120 + 52 = <b>5172</b>.<br>
مثال ثاني: logical = <b>3100</b> ← p = 3، d = 3100 − 3072 = 28 ← P3 ← f1 ← physical = 1 × 1024 + 28 = <b>1052</b>.<br>
وثالث: logical = <b>1000</b> ← p = 0، d = 1000 ← P0 ← f3 ← physical = 3072 + 1000 = <b>4072</b>.</div>
<div class="box sx"><b>مثال محلول 2 🔸 (على page table سلايد 19، page size = 4 bytes مثل كتاب Silberschatz)</b>• logical 5 ← p = 1، d = 1 ← frame 4 ← physical = 4 × 4 + 1 = <b>17</b>.<br>
• logical 13 ← p = 3، d = 1 ← frame 7 ← physical = 28 + 1 = <b>29</b>.<br>
• logical 10 ← p = 2، d = 2 ← frame 3 ← physical = 12 + 2 = <b>14</b>.</div>
<div class="box warn"><b>أخطاء شائعة 🔸</b>1) تغيرون الـ offset: لا، الـ offset ينسخ مثل ما هو. 2) تضربون رقم الـ <b>page</b> بدل رقم الـ <b>frame</b> في الحجم. 3) تنسون إن الترقيم يبدأ من <b>0</b> (أول page = page 0، تبدأ من العنوان 0).</div>

<h2>18. Segmentation <span class="sl">سلايد 21</span></h2>
<p><b>الفكرة الأساسية</b>: الـ process تنقسم لأجزاء <b>منطقية (logical parts)</b> حسب معناها: <b>Code</b> و <b>Data</b> و <b>Stack</b>. كل جزء اسمه <b>segment</b>، والـ segments <b>أحجامها مختلفة</b> (ليس مثل الـ pages اللي كلها نفس الحجم).</p>
<p><b>كيف يشتغل؟</b></p>
<ul><li>الـ logical address فيه: <b>Segment number</b> و <b>Offset</b>.</li>
<li>الـ <b>segment table</b> تحفظ لكل segment: <b>Base address</b> (وين يبدأ في الذاكرة) و <b>Limit</b> (حجمه).</li>
<li>لو الـ offset تعدى الـ limit ← <b>Segmentation fault</b>.</li></ul>
<div class="box img"><b>صورة سلايد 21</b>يسار: دائرة اسمها <b>logical address space</b> فيها 5 segments: segment 0 = subroutine، segment 1 = Sqrt، segment 2 = main program، segment 3 = stack، segment 4 = symbol table. وسط: <b>segment table</b> (limit, base): 0 = (1000, 1400)، 1 = (400, 6300)، 2 = (400, 4300)، 3 = (1100, 3200)، 4 = (1000, 4700). يمين: <b>physical memory</b>: segment 0 من 1400 إلى 2400، segment 3 من 3200 إلى 4300، segment 2 من 4300 إلى 4700، segment 4 من 4700 إلى 5700، segment 1 من 6300 إلى 6700. (كل الأرقام متطابقة: base + limit = النهاية.)</div>
<div class="box sx"><b>أمثلة على جدول سلايد 21 🔸</b>• (segment 2، offset 53): 53 &lt; 400 ← physical = 4300 + 53 = <b>4353</b>.<br>
• (segment 3، offset 852): 852 &lt; 1100 ← physical = 3200 + 852 = <b>4052</b>.<br>
• (segment 0، offset 1222): 1222 ≥ 1000 ← <b>trap (segmentation fault)</b>.<br>
• (segment 1، offset 399): 399 &lt; 400 ← 6300 + 399 = <b>6699</b> (آخر byte في الـ segment).</div>
<div class="box warn"><b>تعارض بين سلايد 21 وسلايد 22</b>سلايد 21 يقول "If Offset <b>&gt;</b> limit → Segmentation fault"، وسلايد 22 يقول "If Offset <b>≥</b> Limit → Trap". الصحيح هو <b>≥</b>: الـ offsets المسموحة من 0 إلى limit − 1. مثلا segment limit = 150 يعني offsets من 0 إلى 149، فـ offset = 150 بالضبط <b>غلط</b> ويطلع trap.</div>

<h2>19. مثال Segmentation <span class="sl">سلايد 22</span></h2>
<ol><li>الـ CPU يعطي logical address = (<b>Segment number + Offset</b>).</li>
<li>الـ segment number نستخدمه عشان نلقى الـ <b>Base</b> والـ <b>Limit</b> من الـ segment table.</li>
<li>لو <b>Offset &lt; Limit</b> ← العنوان صحيح (valid).</li>
<li><b>Physical address = Base + Offset</b>.</li>
<li>لو <b>Offset ≥ Limit</b> ← <b>Trap (segmentation fault)</b>.</li>
<li>الـ segments تنحفظ في أماكن مختلفة في الذاكرة (non-contiguous).</li></ol>
<div class="box img"><b>صورة سلايد 22 (Segmentation)</b><b>CPU</b> يطلع [Segment Number | Offset]. الـ segment number يروح للـ <b>Segment Table</b> (Base, Limit): 0 = (1500, 200)، 1 = (1800, 100)، 2 = (2000, 150)، 3 = (2400, 100). الـ offset يروح لمعين (decision) مكتوب فيه <b>Offset &lt; Limit</b>: لو <b>NO</b> ← <b>Trap</b>، ولو <b>YES</b> ← دائرة <b>+</b> تجمع الـ base مع الـ offset وتروح للـ <b>Main Memory</b> (OS فوق، S0 عند 1500، S1 عند 1800، S2 عند 2000، S3 عند 2400). الرسمة توضح المثال على segment 2.</div>
<div class="box sx"><b>أمثلة على جدول سلايد 22 🔸</b><table class="stack"><thead><tr><th>Logical (s, d)</th><th>Base, Limit</th><th>الفحص</th><th>النتيجة</th></tr></thead><tbody>
<tr><td>(2, 100)</td><td>2000, 150</td><td>100 &lt; 150 ✔</td><td>2000 + 100 = <b>2100</b></td></tr>
<tr><td>(0, 199)</td><td>1500, 200</td><td>199 &lt; 200 ✔</td><td>1500 + 199 = <b>1699</b></td></tr>
<tr><td>(1, 99)</td><td>1800, 100</td><td>99 &lt; 100 ✔</td><td>1800 + 99 = <b>1899</b></td></tr>
<tr><td>(2, 150)</td><td>2000, 150</td><td>150 ≥ 150 ✘</td><td><b>Trap</b></td></tr>
<tr><td>(3, 120)</td><td>2400, 100</td><td>120 ≥ 100 ✘</td><td><b>Trap</b></td></tr></tbody></table></div>
<table class="stack"><thead><tr><th>مقارنة 🔸</th><th>Paging</th><th>Segmentation</th></tr></thead><tbody>
<tr><td>التقسيم</td><td>قطع <b>ثابتة الحجم</b> (pages)، ما لها معنى</td><td>أجزاء <b>منطقية</b> (code, data, stack) بأحجام مختلفة</td></tr>
<tr><td>العنوان</td><td>(page number, offset)</td><td>(segment number, offset)</td></tr>
<tr><td>الجدول</td><td>page table: page ← frame</td><td>segment table: base + limit</td></tr>
<tr><td>Physical address</td><td>frame × page size + offset</td><td>base + offset (بعد ما نتأكد offset &lt; limit)</td></tr>
<tr><td>Fragmentation</td><td>ما فيه external (ممكن internal بسيط في آخر page)</td><td>ممكن يصير external fragmentation</td></tr></tbody></table>

<h1>الجزء 6.4: Virtual Memory</h1>
<h2>20. Virtual Memory <span class="sl">سلايد 23</span></h2>
<p><b>التعريف</b>: <b>Virtual Memory</b> = تقنية memory management تخلي البرنامج <b>يشتغل حتى لو ليس محمل كله في الـ RAM</b>. بس <b>الجزء المطلوب</b> من البرنامج يتحمل في الـ main memory.</p>
<p><b>ليش نحتاجها؟</b> الـ RAM <b>محدودة</b>، والبرامج <b>تكبر</b> يوم عن يوم، وتحميل البرنامج كامل <b>يضيع ذاكرة</b>.</p>
<p><b>الفوائد (Benefits)</b>:</p>
<ul><li>البرامج تقدر تكون <b>أكبر من الـ physical memory</b>.</li>
<li><b>processes أكثر</b> تشتغل بنفس الوقت.</li>
<li>استغلال أفضل للذاكرة (efficient utilisation).</li>
<li><b>وقت تحميل أقل</b> عند بداية البرنامج.</li>
<li>تحسن أداء النظام.</li></ul>
<div class="box ex"><b>مثال من الحياة 🔸</b>لعبة حجمها 60 GB والجهاز فيه RAM بس 8 GB. ما نحتاج نحمل اللعبة كلها: نحمل بس المرحلة اللي تلعبونها الحين، ولما تنتقلون لمرحلة ثانية نحملها. هذي فكرة الـ virtual memory.</div>

<h2>21. Page Fault و Page Replacement <span class="sl">سلايد 24</span></h2>
<p><b>Page fault</b> يصير لما:</p>
<ol><li>الـ CPU يطلب page.</li><li>الـ page <b>ليس موجودة</b> في الـ main memory.</li><li>الـ OS يجيب الـ page من الـ disk.</li><li>يحملها في الذاكرة.</li><li>يحدّث الـ page table.</li></ol>
<p>أحيانا <b>ما فيه frame فاضي</b>، فالـ OS لازم <b>يطلع page</b> عشان يدخل الجديدة. هذا اسمه <b>page replacement</b>.</p>
<p><b>Page replacement</b> = نقرر <b>أي page نطلع</b>. الهدف: <b>نقلل الـ page faults</b> و<b>نحسن الأداء</b>.</p>
<p>التقنيات المشهورة في السلايدات: <b>LRU (Least Recently Used)</b> و <b>Optimal (OPT)</b>.</p>
<div class="box key"><b>كيف تحسبون الـ page faults 🔸</b>
• كل مرة الـ page المطلوبة <b>موجودة</b> في الـ frames = <b>hit</b> (ما نحسبها).<br>
• كل مرة <b>ليس موجودة</b> = <b>page fault (PF)</b>، حتى لو كان فيه frame فاضي (أول تعبئة للـ frames تنحسب faults).<br>
• <b>Page fault ratio = عدد الـ page faults ÷ عدد الـ references الكلي</b>.<br>
• Hit ratio = 1 − page fault ratio.</div>

<h2>22. Optimal (OPT) Page Replacement <span class="sl">سلايد 25</span></h2>
<ul><li>يطلع الـ page اللي <b>ما راح تنستخدم لأطول وقت في المستقبل</b>.</li>
<li>يعطي <b>أقل عدد ممكن</b> من الـ page faults.</li></ul>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>أفضل أداء ممكن (best possible performance)</td><td>يحتاج يعرف <b>المستقبل</b> (future knowledge)</td></tr>
<tr><td>يستخدم كـ <b>benchmark</b> (مقياس نقارن فيه باقي الخوارزميات)</td><td><b>ما ينفع ينطبق عمليا</b> (not practically implementable)</td></tr></tbody></table>

<h2>23. مثال OPT <span class="sl">سلايد 26</span></h2>
<p><b>السؤال</b>: الـ reference string: <b>7, 0, 1, 2, 0, 3, 0, 4, 2, 3</b>، و <b>3 page frames</b> فاضية في البداية. طبقوا OPT، احسبوا عدد الـ page faults والـ page fault ratio.</p>
<div class="box sx"><b>سلايد 26: الحل خطوة خطوة</b><table class="stack"><thead><tr><th>#</th><th>Ref</th><th>Frame 1</th><th>Frame 2</th><th>Frame 3</th><th>PF?</th><th>السبب</th></tr></thead><tbody>
<tr><td>1</td><td>7</td><td><b>7</b></td><td>-</td><td>-</td><td>PF</td><td>فيه frame فاضي ← نحط 7</td></tr>
<tr><td>2</td><td>0</td><td>7</td><td><b>0</b></td><td>-</td><td>PF</td><td>فيه frame فاضي ← نحط 0</td></tr>
<tr><td>3</td><td>1</td><td>7</td><td>0</td><td><b>1</b></td><td>PF</td><td>فيه frame فاضي ← نحط 1</td></tr>
<tr><td>4</td><td>2</td><td><b>2</b></td><td>0</td><td>1</td><td>PF</td><td>المستقبل: 0, 3, 0, 4, 2, 3. الصفحة 7 ما تنطلب أبد ← نطلع 7</td></tr>
<tr><td>5</td><td>0</td><td>2</td><td>0</td><td>1</td><td>-</td><td>0 موجودة ← hit</td></tr>
<tr><td>6</td><td>3</td><td>2</td><td>0</td><td><b>3</b></td><td>PF</td><td>المستقبل: 0, 4, 2, 3. الصفحة 1 ما تنطلب أبد ← نطلع 1</td></tr>
<tr><td>7</td><td>0</td><td>2</td><td>0</td><td>3</td><td>-</td><td>0 موجودة ← hit</td></tr>
<tr><td>8</td><td>4</td><td>2</td><td><b>4</b></td><td>3</td><td>PF</td><td>المستقبل: 2, 3. الصفحة 0 ما تنطلب أبد ← نطلع 0</td></tr>
<tr><td>9</td><td>2</td><td>2</td><td>4</td><td>3</td><td>-</td><td>2 موجودة ← hit</td></tr>
<tr><td>10</td><td>3</td><td>2</td><td>4</td><td>3</td><td>-</td><td>3 موجودة ← hit</td></tr>
</tbody></table>
<b>Page faults = 6</b>، و Page fault ratio = 6 ÷ 10 = <b>0.6 (60%)</b> ✔ نفس السلايد.</div>
<div class="box img"><b>صورة سلايد 26</b>10 أعمدة (عمود لكل reference)، في كل عمود 3 خانات (الـ frames)، والرقم الجديد اللي دخل مكتوب بالأحمر. تحت الأعمدة صف فيه <b>PF</b> أو "-": PF, PF, PF, PF, -, PF, -, PF, -, -. وآخر عمود فيه 2، 4، 3.</div>

<h2>24. LRU (Least Recently Used) <span class="sl">سلايد 27</span></h2>
<ul><li>يطلع الـ page اللي <b>ما انستخدمت من أطول وقت</b> (في الماضي).</li>
<li>يستخدم <b>سلوك الماضي</b> عشان يتوقع الاستخدام في المستقبل.</li></ul>
<table class="stack"><thead><tr><th>Advantages</th><th>Disadvantages</th></tr></thead><tbody>
<tr><td>أداء جيد (good performance)</td><td>التطبيق <b>معقد</b> (implementation is complex)</td></tr>
<tr><td></td><td>يحتاج يتابع استخدام كل page (<b>timestamps أو stack</b>)</td></tr></tbody></table>
<div class="box key"><b>الفرق في جملة 🔸</b><b>OPT</b> يطالع <b>قدام</b> (المستقبل): مين بيتأخر أكثر قبل ما ينطلب؟ <b>LRU</b> يطالع <b>ورا</b> (الماضي): مين صار له أطول وقت ما انطلب؟</div>

<h2>25. مثال LRU <span class="sl">سلايد 28</span></h2>
<p><b>السؤال</b>: نفس الـ reference string <b>7, 0, 1, 2, 0, 3, 0, 4, 2, 3</b> و <b>3 frames</b> فاضية. طبقوا LRU.</p>
<div class="box sx"><b>سلايد 28: الحل خطوة خطوة</b><table class="stack"><thead><tr><th>#</th><th>Ref</th><th>Frame 1</th><th>Frame 2</th><th>Frame 3</th><th>PF?</th><th>السبب</th></tr></thead><tbody>
<tr><td>1</td><td>7</td><td><b>7</b></td><td>-</td><td>-</td><td>PF</td><td>فيه frame فاضي ← نحط 7</td></tr>
<tr><td>2</td><td>0</td><td>7</td><td><b>0</b></td><td>-</td><td>PF</td><td>فيه frame فاضي ← نحط 0</td></tr>
<tr><td>3</td><td>1</td><td>7</td><td>0</td><td><b>1</b></td><td>PF</td><td>فيه frame فاضي ← نحط 1</td></tr>
<tr><td>4</td><td>2</td><td><b>2</b></td><td>0</td><td>1</td><td>PF</td><td>آخر استخدام: 7 (خطوة 1), 0 (خطوة 2), 1 (خطوة 3) ← الأقدم 7 نطلعه</td></tr>
<tr><td>5</td><td>0</td><td>2</td><td>0</td><td>1</td><td>-</td><td>0 موجودة ← hit (يتحدث آخر استخدام لـ 0)</td></tr>
<tr><td>6</td><td>3</td><td>2</td><td>0</td><td><b>3</b></td><td>PF</td><td>آخر استخدام: 2 (خطوة 4), 0 (خطوة 5), 1 (خطوة 3) ← الأقدم 1 نطلعه</td></tr>
<tr><td>7</td><td>0</td><td>2</td><td>0</td><td>3</td><td>-</td><td>0 موجودة ← hit (يتحدث آخر استخدام لـ 0)</td></tr>
<tr><td>8</td><td>4</td><td><b>4</b></td><td>0</td><td>3</td><td>PF</td><td>آخر استخدام: 2 (خطوة 4), 0 (خطوة 7), 3 (خطوة 6) ← الأقدم 2 نطلعه</td></tr>
<tr><td>9</td><td>2</td><td>4</td><td>0</td><td><b>2</b></td><td>PF</td><td>آخر استخدام: 4 (خطوة 8), 0 (خطوة 7), 3 (خطوة 6) ← الأقدم 3 نطلعه</td></tr>
<tr><td>10</td><td>3</td><td>4</td><td><b>3</b></td><td>2</td><td>PF</td><td>آخر استخدام: 4 (خطوة 8), 0 (خطوة 7), 2 (خطوة 9) ← الأقدم 0 نطلعه</td></tr>
</tbody></table>
<b>Page faults = 8</b>، و Page fault ratio = 8 ÷ 10 = <b>0.8 (80%)</b> ✔ نفس السلايد.</div>
<div class="box img"><b>صورة سلايد 28</b>نفس شكل سلايد 26: 10 أعمدة بـ 3 خانات، والصف التحتاني: PF, PF, PF, PF, -, PF, -, PF, PF, PF. آخر عمود فيه 4، 3، 2.</div>
<div class="box ex"><b>مقارنة زيادة 🔸 (FIFO ليس في سلايدات هالفصل)</b>لو طبقنا <b>FIFO</b> (نطلع الـ page اللي <b>دخلت أول</b>) على نفس السؤال:
<table class="stack"><thead><tr><th>#</th><th>Ref</th><th>Frame 1</th><th>Frame 2</th><th>Frame 3</th><th>PF?</th><th>السبب</th></tr></thead><tbody>
<tr><td>1</td><td>7</td><td><b>7</b></td><td>-</td><td>-</td><td>PF</td><td>فيه frame فاضي ← نحط 7</td></tr>
<tr><td>2</td><td>0</td><td>7</td><td><b>0</b></td><td>-</td><td>PF</td><td>فيه frame فاضي ← نحط 0</td></tr>
<tr><td>3</td><td>1</td><td>7</td><td>0</td><td><b>1</b></td><td>PF</td><td>فيه frame فاضي ← نحط 1</td></tr>
<tr><td>4</td><td>2</td><td><b>2</b></td><td>0</td><td>1</td><td>PF</td><td>دخلت أول: 7 ← نطلعها</td></tr>
<tr><td>5</td><td>0</td><td>2</td><td>0</td><td>1</td><td>-</td><td>0 موجودة ← hit</td></tr>
<tr><td>6</td><td>3</td><td>2</td><td><b>3</b></td><td>1</td><td>PF</td><td>دخلت أول: 0 ← نطلعها</td></tr>
<tr><td>7</td><td>0</td><td>2</td><td>3</td><td><b>0</b></td><td>PF</td><td>دخلت أول: 1 ← نطلعها</td></tr>
<tr><td>8</td><td>4</td><td><b>4</b></td><td>3</td><td>0</td><td>PF</td><td>دخلت أول: 2 ← نطلعها</td></tr>
<tr><td>9</td><td>2</td><td>4</td><td><b>2</b></td><td>0</td><td>PF</td><td>دخلت أول: 3 ← نطلعها</td></tr>
<tr><td>10</td><td>3</td><td>4</td><td>2</td><td><b>3</b></td><td>PF</td><td>دخلت أول: 0 ← نطلعها</td></tr>
</tbody></table>
النتيجة: <b>9 page faults</b> (ratio = 0.9). يعني الترتيب هنا: OPT (6) &lt; LRU (8) &lt; FIFO (9). OPT دايما الأقل لأنه يعرف المستقبل.</div>
<div class="box warn"><b>نصايح للامتحان 🔸</b>1) ارسموا جدول: صف للـ references، و 3 صفوف للـ frames، وصف PF. 2) في OPT طالعوا <b>يمين</b> الخطوة الحالية: الـ page اللي ما تطلع أبد تنشال أول، وإلا اللي تطلع أبعد شي. 3) في LRU طالعوا <b>يسار</b>: آخر مرة انطلبت كل page، والأقدم تنشال. 4) الـ hit ما يغير شي في OPT، بس في LRU يحدث "آخر استخدام" للـ page. 5) لا تنسون الـ ratio: faults ÷ total references.</div>

<h2>26. المراجع <span class="sl">سلايد 29</span></h2>
<ul><li>Silberschatz, A., Galvin, P. B., &amp; Gagne, G. (2022). <i>Operating System Concepts</i> (10th Edition). Wiley.</li>
<li>Stallings, W. (2018). <i>Operating Systems: Internals and Design Principles</i> (9th Edition). Pearson.</li></ul>

<div class="box key"><b>قبل الامتحان: checklist 🔸</b>1) MMU: physical = relocation register + logical. 2) Base/limit: المسموح base ≤ address &lt; base + limit. 3) Fixed partition ← internal fragmentation. Variable partition ← external fragmentation. 4) First (من البداية)، Next (من آخر مكان)، Best (أصغر يكفي)، Worst (الأكبر). 5) Paging: p = LA ÷ size، d = LA mod size، physical = frame × size + d. 6) Segmentation: لو offset ≥ limit ← trap، وإلا base + offset. 7) OPT يطالع المستقبل (أقل faults، ما ينطبق عمليا)، LRU يطالع الماضي. 8) Page fault ratio = faults ÷ references.</div>
`,
defs:[
['Memory management','The OS function that allocates and frees memory for programs, ensuring efficient operation, stability and support for multiprogramming.','3'],
['Main memory (RAM)','A large array of bytes or words where programs are stored during execution; the CPU can access only data and instructions in main memory.','4'],
['Logical (virtual) address','The address generated by the CPU.','4, 6'],
['Physical address','The actual location in memory, as seen by the memory unit.','4, 6'],
['MMU','Memory Management Unit: a hardware device between the CPU and main memory that translates logical addresses into physical addresses on every memory access.','5'],
['Relocation (base) register','Holds the value added to every logical address to get the physical address (e.g. 14000 + 346 = 14346).','5'],
['Base and limit registers','Define a process\'s logical address space: a legal address is at least base and less than base + limit.','7'],
['Swapping','Temporarily moving a process from main memory to disk and back, to make room for other processes.','8'],
['Backing store','A fast disk used by swapping; large enough for all swapped-out processes and allowing fast, direct access to process images.','8'],
['Memory allocation','The process of assigning main memory to programs and processes.','9'],
['Contiguous allocation','Each process is stored in one continuous block of memory (fixed or variable partitions).','10'],
['Non-contiguous allocation','A process is divided into parts stored in non-adjacent memory locations (paging, segmentation).','10, 19'],
['Fixed partition allocation','Memory is divided into fixed-size partitions with one process per partition; multiprogramming is bound by the number of partitions.','11'],
['Internal fragmentation','Unused memory inside an allocated partition, because the partition is larger than the process.','11-12'],
['Variable partition allocation','Each process gets a contiguous block of exactly the size it requires; memory breaks into holes of different sizes.','13'],
['Hole','A free block of memory of some size between allocated blocks.','13'],
['External fragmentation','Enough total free memory exists for a request, but it is not contiguous, so the request cannot be satisfied.','13-14'],
['First Fit','Allocates the first hole that is big enough, always searching from the beginning of the list.','15'],
['Next Fit','Allocates the first hole that fits, starting from where the last search left off.','15'],
['Best Fit','Allocates the hole whose size is closest to the request (smallest that fits); searches the entire list.','15'],
['Worst Fit','Allocates the largest hole.','15'],
['Paging','Non-contiguous technique dividing logical memory into pages and physical memory into equal-size frames; avoids external fragmentation.','19'],
['Page / Frame','A page is a fixed-size block of logical memory; a frame is a block of physical memory of the same size.','19'],
['Page table','Maps each page number to the frame number that holds it.','19-20'],
['Page offset','The exact location inside a page; it is not changed during translation and is added to the frame base address.','20'],
['Segmentation','Non-contiguous technique dividing a process into logical segments (code, data, stack) of different sizes.','21'],
['Segment table','Stores the base address and limit (size) of each segment.','21-22'],
['Segmentation fault','A trap raised when the offset is greater than or equal to the segment limit.','21-22'],
['Virtual memory','A technique that lets a program run even if it is not fully loaded in RAM; only the required part is loaded.','23'],
['Page fault','Occurs when the CPU requests a page that is not in main memory; the OS fetches it from disk, loads it and updates the page table.','24'],
['Page replacement','Choosing which page to remove when no free frame is available, with the goal of reducing page faults.','24'],
['Optimal (OPT)','Replaces the page that will not be used for the longest time in the future; minimum page faults but needs future knowledge.','25-26'],
['LRU','Least Recently Used: replaces the page that has not been used for the longest time; needs timestamps or a stack.','27-28'],
['Page fault ratio','Number of page faults divided by the total number of page references.','26, 28']],
quiz:[
['A relocation register holds 14000 and the CPU generates logical address 346. What is the physical address?',['346','13654','14346','14000'],2,'سلايد 5. Physical = 14000 + 346 = 14346.'],
['Which hardware device translates logical addresses into physical addresses?',['MMU','Backing store','Page table','Scheduler'],0,'سلايد 5. الـ MMU يقعد بين الـ CPU والذاكرة.'],
['With base = 300040 and limit = 120900, which address causes a trap?',['300040','420939','350000','420940'],3,'سلايد 7. المسموح من 300040 إلى 420939، و420940 = base + limit برا المدى.'],
['Moving a process temporarily from memory to disk and back is called:',['Paging','Compaction','Swapping','Segmentation'],2,'سلايد 8.'],
['Fixed partition allocation mainly suffers from:',['Internal fragmentation','External fragmentation','Segmentation faults','Thrashing'],0,'سلايد 11 و12.'],
['Free holes of 40 KB, 10 KB and 5 KB exist, but a 50 KB process cannot be loaded. This is:',['Internal fragmentation','Swapping','External fragmentation','A page fault'],2,'سلايد 14. المجموع 55 KB بس ليس متصل.'],
['Holes in order: 8K, 12K, 22K, 18K, 31K, 5K, 43K. Which hole does Best Fit choose for a 16K process?',['22K','18K','31K','43K'],1,'سلايد 18. أصغر hole يكفي = 18K.'],
['Which strategy starts searching from where the last search left off?',['First Fit','Best Fit','Worst Fit','Next Fit'],3,'سلايد 15.'],
['In paging, which part of the logical address is NOT changed during translation?',['Page number','Offset','Frame number','Page table index'],1,'سلايد 20.'],
['Segment 2 has base 2000 and limit 150. What happens for logical address (2, 150)?',['Physical address 2150','Physical address 2000','Trap (segmentation fault)','Physical address 1850'],2,'سلايد 22. offset ≥ limit ← trap.'],
['Which algorithm replaces the page that will not be used for the longest time in the future?',['LRU','Optimal (OPT)','FIFO','Next Fit'],1,'سلايد 25.'],
['For the string 7,0,1,2,0,3,0,4,2,3 with 3 frames, how many page faults does LRU give?',['6','7','8','9'],2,'سلايد 28. LRU = 8، ratio = 0.8.'],
['The page fault ratio of OPT on the slide 26 example (6 faults, 10 references) is:',['0.6','0.4','0.8','6'],0,'سلايد 26. 6 ÷ 10 = 0.6.'],
['What is the main disadvantage of the Optimal algorithm?',['It gives many page faults','It needs knowledge of future references','It causes external fragmentation','It cannot use 3 frames'],1,'سلايد 25.']],
sum:`<h3>Chapter 6: Memory Management</h3><ul>
<li>Memory management allocates and frees memory, keeps track of used and free memory, protects processes from each other and supports multiprogramming. The CPU can only access main memory.</li>
<li>The MMU (hardware) translates every logical (virtual) address from the CPU into a physical address, e.g. relocation register 14000 + logical 346 = 14346. Base and limit registers allow only base &lt;= address &lt; base + limit.</li>
<li>Swapping moves a process temporarily to a fast backing store (disk) and back to make room for other processes.</li>
<li>Contiguous allocation: fixed partitions (one process per partition, internal fragmentation) and variable partitions (holes, external fragmentation). Placement: First Fit (first that fits from the start), Next Fit (from the last position), Best Fit (smallest that fits), Worst Fit (largest).</li>
<li>Paging splits logical memory into pages and physical memory into equal frames; the page table maps page to frame, the offset is unchanged, and physical = frame x page size + offset. No external fragmentation.</li>
<li>Segmentation splits a process into logical segments (code, data, stack); the segment table holds base and limit; if offset &gt;= limit a trap occurs, otherwise physical = base + offset.</li>
<li>Virtual memory loads only the needed part of a program. A page fault occurs when a requested page is not in memory; page replacement chooses a victim. OPT (future, minimum faults, not implementable) gave 6 faults (0.6) and LRU (past) gave 8 faults (0.8) on the slide example.</li></ul>`});
