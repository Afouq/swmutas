reg('pm',{id:'c7',t:'Topic 7: Project Quality Management',en:'Topic 7: Project Quality Management',
src:'المصدر: سلايدات Topic 7 (16 سلايد). السلايدات 5 و14 رسومات (منها حل الـ fishbone)، فرتبنا الأسباب بأنفسنا تحت الفئات المذكورة في سلايد 13. ملاحظة: قائمة المحتويات تذكر Modern Quality Management و Maturity Models بس ما في سلايدات عنهم.',
body:`
<div class="box key"><b>خريطة الموضوع</b>إيش هي Quality Management ← Quality مقابل Grade ← العمليات الثلاث ← الأهمية ← Plan quality management ← Quality control (هدفين و4 خطوات) ← 4 أدوات: Check sheet، Histogram، Fishbone، Flowchart.</div>

<h1>1. إيش هي Project Quality Management؟ <span class="sl">سلايد 3 و4</span></h1>
<p>الـ knowledge area الخامسة في الـ PMBOK. المعرفة والعمليات اللي تضمن إن الـ deliverables بأعلى جودة، توافق المعايير، وترضي الـ stakeholders. تركز على جودة <b>العمليات</b> (كيف نشتغل) و<b>المخرجات</b> (المنتج النهائي).</p>
<h2>Quality مقابل Grade</h2>
<ul>
<li><b>Quality</b>: "The degree to which a set of inherent characteristics fulfill requirements".</li>
<li><b>Grade</b>: مستوى المواصفات اللي انصنع عليها المنتج.</li>
</ul>
<div class="box ex"><b>مثال السلايد</b>لعبة أطفال فيها features كثيرة = <b>high grade</b>، بس لو قطعها تنكسر بسهولة = <b>low quality</b>.</div>
<h2>العمليات الثلاث</h2>
<ol><li><b>Quality planning</b></li><li><b>Quality assurance</b></li><li><b>Quality control</b></li></ol>
<h2>الأهمية <span class="sl">سلايد 6 و7</span></h2>
<ol><li><b>Increased productivity</b>: أنظمة آمنة ومنظمة، فالناس يركزون على شغلهم.</li><li><b>Customer satisfaction</b>: نكتشف الأخطاء ونصلحها.</li><li><b>Better teamwork</b>: تواصل أوضح، وكل واحد يعرف دوره.</li><li><b>Quality products</b>: كل المعايير تتحقق أثناء الإنتاج.</li></ol>

<h1>2. Plan Quality Management <span class="sl">سلايد 8</span></h1>
<p>عملية تحدد متطلبات ومعايير الجودة للمشروع والـ deliverables وتوثقها. فايدتها: توجه كيف ندير الجودة ونتحقق منها طول التنفيذ.</p>
<p><b>المدخلات</b>: project management plan، risk register، requirements documentation، stakeholder register، organizational process assets، enterprise environmental factors.</p>

<h1>3. Quality Control <span class="sl">سلايد 9 و10</span></h1>
<p>عملية نختبر ونقيس فيها المنتجات أو الخدمات عشان نتأكد إنها توافق معيار.</p>
<p><b>الهدفين</b>: 1) المنتجات تكون متشابهة (uniform) قدر الإمكان. 2) نقلل الأخطاء وعدم الاتساق.</p>
<h3>الخطوات الأربع</h3>
<ol><li>نحدد معايير الجودة ونختار اللي نركز عليها.</li><li>نسوي عمليات تشغيلية تعطي أفضل جودة وننفذها.</li><li>نراجع النتايج ونحدد الفجوات (gaps).</li><li>ناخذ feedback ونحسن.</li></ol>
<div class="box warn"><b>انتبهوا للترتيب</b>في سلايد 10 الخطوات مكتوبة بترتيب غريب حول دايرة. الترتيب المنطقي اللي فوق: set standards ← establish processes ← review results ← feedback and improve.</div>

<h1>4. أدوات Quality Control <span class="sl">سلايد 11 إلى 15</span></h1>
<table class="stack"><thead><tr><th>الأداة</th><th>الفكرة</th></tr></thead><tbody>
<tr><td><b>Check sheet</b></td><td>نموذج بسيط نسجل فيه البيانات بشكل منظم، ونحسب تكرار أحداث معينة خلال فترة. مثال: tally check sheet</td></tr>
<tr><td><b>Histogram</b></td><td>نوع bar chart يبين توزيع التكرارات ومقدار التباين (variation) في العملية</td></tr>
<tr><td><b>Fishbone (Ishikawa / Cause-and-effect)</b></td><td>يحلل كل الأسباب المحتملة اللي تؤدي لـ <b>effect</b> واحد، عشان نوصل للـ <b>root cause</b>. مؤسسه <b>Kaoru Ishikawa</b></td></tr>
<tr><td><b>Flowchart</b></td><td>رموز توضح تسلسل خطوات عملية، عشان نكتشف النقاط اللي فيها مشاكل</td></tr></tbody></table>
<p><b>أغراض الـ Ishikawa</b>: نصنف الأسباب المحتملة، نحدد الأسباب الجذرية، ونوضح العلاقات بين العوامل.</p>
<div class="box ex"><b>حالة الصف: Frequent Website Downtime (سلايد 13) مرتبة</b>
<b>الـ effect (راس السمكة)</b>: Frequent Website Downtime<br>
<b>People</b>: developers not following coding standards · insufficient training of support staff<br>
<b>Process</b>: lack of proper deployment procedures · testing not completed<br>
<b>Technology / Tools</b>: overloaded servers · obsolete software versions<br>
<b>Environment</b>: temperature / cooling problems · network issues at the hosting data center<br>
<b>Materials / Inputs</b>: unreliable external plugins or libraries · corrupted data files<br>
<small>هذا ترتيبنا لأن رسمة الحل في السلايد صورة. السلايد يسمي هالنقاط "effects" بس هي في الحقيقة <b>causes</b>، والـ effect واحد وهو الـ downtime.</small></div>
`,
defs:[
['Project quality management','Processes that ensure deliverables meet required standards and satisfy stakeholders; covers processes and outputs.','سلايد 3'],
['Quality','The degree to which a set of inherent characteristics fulfill requirements.','سلايد 4'],
['Grade','The performance specification to which a product is produced.','سلايد 4'],
['Plan quality management','Identifying and documenting quality requirements and standards for the project and deliverables.','سلايد 8'],
['Quality control','Testing and measuring products/services to ensure they meet a standard.','سلايد 9'],
['Check sheet','A simple form for recording data systematically and counting event frequency.','سلايد 11'],
['Histogram','A bar chart showing frequency distribution and variation.','سلايد 11'],
['Fishbone diagram','Ishikawa / cause-and-effect diagram for root cause analysis of a single effect.','سلايد 12'],
['Flowchart','Symbols showing the sequence of steps in a process to find problem points.','سلايد 15']],
quiz:[
['A toy with many features whose parts break easily is:',['Low grade, high quality','High grade, low quality','High grade, high quality','Low grade, low quality'],1,'سلايد 4.'],
['The three quality processes are:',['Planning, assurance, control','Planning, testing, closing','Assurance, audit, reporting','Control, review, sign-off'],0,'سلايد 4.'],
['Which is an input to plan quality management?',['Risk register','Final product','Accepted deliverables','Change log only'],0,'سلايد 8.'],
['The two goals of quality control are:',['Lower prices and faster delivery','Uniform products and fewer errors','More features and higher grade','More staff and more meetings'],1,'سلايد 9.'],
['A tally form used to count how often events happen is a:',['Histogram','Check sheet','Flowchart','Fishbone'],1,'سلايد 11.'],
['Who is considered the founder of the fishbone diagram?',['Deming','Ishikawa','Juran','Gantt'],1,'سلايد 12.'],
['In the website downtime case, "overloaded servers" belongs to:',['People','Technology / Tools','Environment','Process'],1,'سلايد 13.'],
['Which tool shows the distribution of data and the amount of variation?',['Histogram','Flowchart','RAM','Check sheet'],0,'سلايد 11.']],
recall:[
['إيش الفرق بين quality و grade؟ أعطوا مثال.','Quality: قد إيش المنتج يحقق المتطلبات. Grade: مستوى المواصفات. لعبة features كثيرة (high grade) تنكسر بسهولة (low quality).'],
['عددوا العمليات الثلاث لإدارة الجودة.','Quality planning، quality assurance، quality control.'],
['إيش هدفين الـ quality control؟','منتجات متشابهة (uniform)، وأخطاء أقل.'],
['عددوا أدوات الـ quality control الأربع.','Check sheet، histogram، fishbone، flowchart.'],
['إيش أغراض الـ fishbone diagram؟','نصنف الأسباب، نحدد الـ root cause، ونوضح العلاقات بين العوامل.']],
sum:`<h3>Topic 7: Project Quality Management</h3><ul>
<li>Quality management ensures deliverables meet standards and satisfy stakeholders; covers processes and outputs.</li>
<li>Quality = degree inherent characteristics fulfill requirements; grade = performance specification.</li>
<li>Processes: quality planning, assurance, control.</li>
<li>Benefits: productivity, customer satisfaction, teamwork, quality products.</li>
<li>Quality control aims for uniform products and fewer errors; steps: set standards, establish processes, review results, improve.</li>
<li>Tools: check sheet, histogram, fishbone (Ishikawa) for root causes, flowchart.</li></ul>`});
