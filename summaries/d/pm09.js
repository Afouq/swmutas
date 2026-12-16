reg('pm',{id:'c9',t:'Topic 9: Project Risk Management',en:'Topic 9: Project Risk Management',
src:'المصدر: سلايدات Topic 9 (19 سلايد). السلايدات 8 و13 و17 (مواضيع الخطة، الـ probability/impact matrix، Monitor and Control) صور، فشرحناها من المكتوب ومن مفهوم المادة.',
body:`
<div class="box key"><b>خريطة الموضوع</b>أهمية إدارة المخاطر ← إيش هو الـ risk (سلبي وإيجابي) ← العمليات الست ← Risk management plan ← Identifying risks و Risk register ← فئات المخاطر ← Qualitative (probability/impact) ← Quantitative (EMV و decision tree) ← استراتيجيات الرد على المخاطر السلبية والإيجابية.</div>

<h1>1. الأهمية والتعريف</h1>
<p>الـ <b>Project risk management</b> = "the art and science of identifying, analyzing, and responding to risk throughout the life of a project" <span class="sl">سلايد 3</span>. تأثر إيجابيا على اختيار المشاريع وتحديد الـ scope ووضع جداول وتكاليف واقعية، ولما تكون فعالة: مشاكل أقل، والمشاكل اللي تصير تنحل أسرع.</p>
<p>الـ <b>Risk</b> = "the possibility of loss or injury"، وفيه uncertainty <span class="sl">سلايد 4</span>.</p>
<ul>
<li><b>Negative risk management</b>: مثل التأمين، يقلل أثر الأحداث السيئة.</li>
<li><b>Positive risk management</b>: مثل الاستثمار في الفرص.</li>
<li>إدارة المخاطر <b>استثمار</b>، يعني لها تكلفة.</li>
</ul>

<h1>2. العمليات الست <span class="sl">سلايد 5 و6</span></h1>
<table class="stack"><thead><tr><th>#</th><th>العملية</th><th>الفكرة</th></tr></thead><tbody>
<tr><td>1</td><td><b>Plan risk management</b></td><td>نقرر كيف نتعامل مع أنشطة إدارة المخاطر ونخططها</td></tr>
<tr><td>2</td><td><b>Identify risks</b></td><td>نحدد المخاطر اللي ممكن تأثر ونوثق خصائصها</td></tr>
<tr><td>3</td><td><b>Qualitative risk analysis</b></td><td>نرتب الأولويات حسب <b>الاحتمال والأثر</b></td></tr>
<tr><td>4</td><td><b>Quantitative risk analysis</b></td><td>نقدّر أثر المخاطر <b>بالأرقام</b></td></tr>
<tr><td>5</td><td><b>Plan risk responses</b></td><td>نعزز الفرص ونقلل التهديدات</td></tr>
<tr><td>6</td><td><b>Monitor and control risks</b></td><td>نراقب المخاطر المعروفة والمتبقية (residual)، نكتشف جديدة، وننفذ ونقيّم الخطط</td></tr></tbody></table>
<div class="box warn"><b>ملاحظة على سلايد 5</b>وصف العملية 1 يبدأ بـ "Commonly, strong project" ووصف 2 يبدأ بـ "Project quality"، وهذي كلمات منقولة غلط من سلايدات ثانية. المقصود: Planning risk management و Identifying risks.</div>
<p>الـ <b>Risk management plan</b> = يلخص كيف بندير المخاطر في المشروع، وهو جزء من الـ PM plan. نسوي له اجتماعات تخطيط بدري في المشروع <span class="sl">سلايد 7</span>.</p>

<h1>3. Identifying Risks <span class="sl">سلايد 9</span></h1>
<p>نفهم الأحداث اللي ممكن <b>تضر أو تفيد</b> المشروع، بدري ومستمر لأن البيئة تتغير.</p>
<p><b>الطرق</b>: Brainstorming، <b>Delphi technique</b>، Interviewing، SWOT analysis، Checklists، Analysis of assumptions، Diagrams (مثل flowchart).</p>
<p>الـ <b>Risk Register</b> = وثيقة (جدول) فيها نتايج عمليات إدارة المخاطر، نوثق فيها الأحداث المحتملة ومعلوماتها.</p>
<h2>فئات المخاطر <span class="sl">سلايد 10</span></h2>
<ul>
<li><b>Scope risk</b>: تعريف المشروع بوضوح وإدارة تغييرات الـ scope.</li>
<li><b>Resource risk</b>: الناس والفلوس. موظفين غير مؤهلين، نقص في الفريق، أو أعضاء مهمين ينضمون متأخر. أمثلة: خلاف بين Senior و Junior engineer على الـ prototype ما انحل، أو الـ lead programmer مريض في آخر 3 مهام.</li>
<li><b>Schedule risk</b>: مثال: تمديد 3 شهور بسبب تأخير المورد.</li>
</ul>
<h2>مثال الـ Risk Register (Ooredoo) <span class="sl">سلايد 11 و12</span></h2>
<table class="stack"><thead><tr><th>العمود</th><th>القيمة</th></tr></thead><tbody>
<tr><td>Risk ID</td><td>R#1</td></tr>
<tr><td>Description</td><td>إعادة ترتيب الهيكل التنظيمي بسبب ضعف الأداء مع العملاء</td></tr>
<tr><td>Category</td><td>Resources</td></tr>
<tr><td>Trigger</td><td>بعض الموظفين ما عندهم مهارات تقنية لخدمة العملاء</td></tr>
<tr><td>Probability</td><td>Medium</td></tr>
<tr><td>Impact</td><td>High</td></tr>
<tr><td>Response</td><td>توظيف خبير يسوي workshop لتحسين مهارات خدمة العملاء</td></tr></tbody></table>
<div class="box ex"><b>Positive risk في نفس الحالة</b>Description: المشاريع بتكون أكثر تنظيما وقادرة على خدمة العملاء بفعالية · Category: Operations · Root cause: لو المشاريع توافقت مع المعايير المتوقعة.</div>
<div class="box key"><b>كيف تقرون الحالة</b>الخطر = الحدث السلبي اللي ممكن يصير. الـ <b>trigger</b> = العلامة أو السبب اللي يبين إن الخطر قريب. الـ response = الحل اللي اقترحوه. الكلمات "medium probability" و"high impact" مكتوبة في النص مباشرة.</div>

<h1>4. التحليل</h1>
<h2>Qualitative <span class="sl">سلايد 13</span></h2>
<p>نقيّم <b>احتمال</b> و<b>أثر</b> كل خطر عشان نعرف حجمه وأولويته. الأدوات: <b>Probability/Impact matrix</b> (نحسب risk factor)، و<b>Top Ten Risk Item Tracking</b> (نتابع أهم عشر مخاطر).</p>
<h2>Quantitative <span class="sl">سلايد 14</span></h2>
<p>التقنيات: data gathering، modeling techniques، expert judgment.</p>
<p>الـ <b>Decision tree</b>: رسمة تساعدنا نختار أفضل قرار لما النتايج غير مؤكدة، وغالبا نحسب فيها <b>EMV = Probability × Monetary value</b>.</p>
<div class="box ex"><b>مثال decision tree بسيط</b>مشروع 1: احتمال 20% نربح 300,000 واحتمال 80% نخسر 40,000 ← EMV = 0.2×300,000 + 0.8×(−40,000) = 60,000 − 32,000 = <b>28,000</b>.<br>مشروع 2: احتمال 20% نربح 50,000 واحتمال 80% نربح 20,000 ← EMV = 10,000 + 16,000 = <b>26,000</b>.<br>نختار مشروع 1 لأن الـ EMV أعلى.</div>

<h1>5. Risk Responses</h1>
<table class="stack"><thead><tr><th>Negative risks (threats)</th><th>Positive risks (opportunities)</th></tr></thead><tbody>
<tr><td><b>Avoidance</b>: نلغي التهديد بإزالة سببه (نكمل على hardware نعرف إنه يشتغل)</td><td><b>Exploitation</b>: نسوي كل شي عشان الفرصة تصير (أفضل مدير يرتب تغطية إعلامية)</td></tr>
<tr><td><b>Acceptance</b>: نقبل النتايج لو صارت، مع contingency plan و reserve</td><td><b>Sharing</b>: نعطي ملكية الفرصة لطرف ثاني (شراكة مع المدرسة)</td></tr>
<tr><td><b>Transference</b>: ننقل النتيجة والمسؤولية لطرف ثالث (مثل التأمين، للمخاطر المالية)</td><td><b>Enhancement</b>: نكبر الفرصة بتعزيز أسبابها (نحمس الطلاب والأهالي)</td></tr>
<tr><td><b>Mitigation</b>: نقلل الأثر بتقليل احتمال حدوثه</td><td><b>Acceptance</b>: ما نسوي شي إضافي ونفترض إنها بتصير</td></tr></tbody></table>
<div class="box warn"><b>لا تخلطون</b>Avoid / Accept / Transfer / Mitigate = للسلبي. Exploit / Share / Enhance / Accept = للإيجابي. الـ <b>Acceptance</b> بس موجودة في الاثنين.</div>
<div class="box ex"><b>نشاط الصف (سلايد 18)</b>نظام HR ذاتي للموظفين والطلاب. أمثلة مخاطر: (سلبي) المستخدمين يدخلون بيانات غلط ← mitigation بالتحقق التلقائي والتدريب · (سلبي) اختراق بيانات شخصية ← transference بعقد مع شركة أمن أو mitigation بتشفير · (سلبي) موظفي HR يقاومون النظام ← mitigation بالتواصل المبكر · (إيجابي) دقة البيانات تزيد ← enhancement بتذكيرات دورية · (إيجابي) تقليل تكلفة الموظفين ← exploitation.</div>
`,
defs:[
['Project risk management','The art and science of identifying, analyzing and responding to risk throughout the life of a project.','سلايد 3'],
['Risk','The possibility of loss or injury; involves uncertainty.','سلايد 4'],
['Risk management plan','Summarizes how risk management will be performed; a subset of the PM plan.','سلايد 7'],
['Risk register','A document (table) with results of risk processes, documenting potential risk events.','سلايد 9'],
['Delphi technique','A risk identification technique based on anonymous expert opinion rounds.','سلايد 9'],
['Qualitative risk analysis','Assessing likelihood and impact to determine magnitude and priority.','سلايد 13'],
['Quantitative risk analysis','Numerically estimating the effects of risks on objectives.','سلايد 5,14'],
['Decision tree','A diagram to select the best course of action when outcomes are uncertain.','سلايد 14'],
['EMV','Expected monetary value = probability × monetary value.','سلايد 14'],
['Risk avoidance','Eliminating a threat by eliminating its causes.','سلايد 15'],
['Risk transference','Shifting the consequence and management of a risk to a third party.','سلايد 15'],
['Risk mitigation','Reducing the impact of a risk by reducing its probability.','سلايد 15'],
['Risk exploitation','Doing whatever you can to make a positive risk happen.','سلايد 16'],
['Risk enhancement','Increasing the size of an opportunity by maximizing its key drivers.','سلايد 16']],
quiz:[
['Prioritizing risks based on probability and impact is:',['Quantitative analysis','Qualitative analysis','Risk transference','Risk identification'],1,'سلايد 5 و13.'],
['Numerically estimating the effects of risks is:',['Qualitative analysis','Quantitative analysis','Risk planning','Risk sharing'],1,'سلايد 5.'],
['Buying insurance is an example of:',['Avoidance','Transference','Exploitation','Enhancement'],1,'سلايد 15.'],
['Continuing to use hardware the team knows works is:',['Avoidance','Acceptance','Sharing','Mitigation'],0,'سلايد 15.'],
['Partnering with the school board to share responsibility for good public relations is:',['Exploitation','Sharing','Transference','Enhancement'],1,'سلايد 16.'],
['Which strategy applies to BOTH negative and positive risks?',['Avoidance','Exploitation','Acceptance','Transference'],2,'سلايد 15 و16.'],
['The lead programmer is ill for the last 3 tasks. This is a ____ risk.',['Scope','Resource','Schedule','Quality'],1,'سلايد 10.'],
['A 30% chance of earning 100,000 and 70% chance of losing 20,000 gives an EMV of:',['16,000','30,000','44,000','−14,000'],0,'30,000 − 14,000 = 16,000.'],
['A document listing risk events with probability, impact and response is the:',['Risk register','RAM','WBS dictionary','Charter'],0,'سلايد 9 و12.'],
['Which is a risk identification technique?',['Delphi technique','Earned value','Gantt chart','PERT'],0,'سلايد 9.']],
recall:[
['عددوا العمليات الست لإدارة المخاطر.','Plan، identify، qualitative analysis، quantitative analysis، plan responses، monitor and control.'],
['إيش الفرق بين qualitative و quantitative؟','Qualitative: أولويات حسب الاحتمال والأثر. Quantitative: تقدير رقمي للأثر (EMV، decision tree).'],
['اذكروا خمس طرق لتحديد المخاطر.','Brainstorming، Delphi، interviewing، SWOT، checklists، analysis of assumptions، diagrams.'],
['إيش أعمدة الـ risk register في مثال Ooredoo؟','Risk ID، description، category، triggers، probability، impact، response.'],
['عددوا استراتيجيات المخاطر السلبية والإيجابية.','سلبي: avoid، accept، transfer، mitigate. إيجابي: exploit، share، enhance، accept.']],
sum:`<h3>Topic 9: Project Risk Management</h3><ul>
<li>Risk management identifies, analyzes and responds to risk; risk is the possibility of loss and involves uncertainty; it can be negative or positive.</li>
<li>Six processes: plan, identify, qualitative analysis, quantitative analysis, plan responses, monitor and control.</li>
<li>Identification: brainstorming, Delphi, interviews, SWOT, checklists, assumptions, diagrams. Results go in the risk register.</li>
<li>Categories: scope, resource, schedule.</li>
<li>Qualitative: probability/impact matrix, top ten risk tracking. Quantitative: decision trees and EMV.</li>
<li>Negative responses: avoid, accept, transfer, mitigate. Positive: exploit, share, enhance, accept.</li></ul>`});
