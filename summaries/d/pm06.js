reg('pm',{id:'c6',t:'Topic 6: Project Cost Management',en:'Topic 6: Project Cost / Budget Management',
src:'المصدر: سلايدات Topic 6 (31 سلايد). سلايد 18 (Student Activity) صورة بدون نص. حلينا مثال الـ Life Cycle Cost ونشاط الـ reserves لأن السلايدات ما فيها الحل.',
body:`
<div class="box key"><b>خريطة الموضوع</b>إيش هي Cost Management ← أنواع التكلفة ← المبادئ (profit، life cycle cost، tangible/intangible، sunk cost، reserves) ← حساب الـ reserves بالـ EMV ← تقنيات التقدير (analogous، bottom-up، parametric، three-point) ← estimate مقابل budget ← <b>Earned Value Management</b> (PV، EV، AC، CV، SV).<br><b>أهم الحسابات</b>: EMV، Budget vs Actual، PV و EV و CV و SV.</div>

<h1>1. Cost Management وأهميتها</h1>
<p>الـ <b>Project cost management</b> = تقييم ومتابعة والتحكم في تكاليف المشروع حسب الميزانية والمتطلبات المالية للمؤسسة <span class="sl">سلايد 3</span>. الـ <b>cost baseline</b> = خطة الصرف المعتمدة طول حياة المشروع <span class="sl">سلايد 4</span>.</p>
<p>الأهمية <span class="sl">سلايد 5 و6</span>: <b>Resource planning</b> (الناس ليس مضغوطين، الوقت مستغل، الميزانية موزعة صح)، <b>Cost estimation</b>، <b>Cost budgeting</b> (نجمع تقديرات الأنشطة ونطلع الـ baseline)، و<b>Cost control</b> (نكتشف الانحراف ونصححه).</p>
<h2>أنواع التكلفة <span class="sl">سلايد 8 و9</span></h2>
<table class="stack"><thead><tr><th>النوع</th><th>الفرق</th><th>مثال (مصنع كوكيز)</th></tr></thead><tbody>
<tr><td><b>Direct / Indirect</b></td><td>مرتبطة مباشرة بإنتاج الوحدة أو لا</td><td>Direct: المواد الخام وساعات الصنع. Indirect: الإيجار، الإعلانات، الرواتب</td></tr>
<tr><td><b>Fixed / Variable</b></td><td>تتغير مع كمية الإنتاج أو لا</td><td>Variable: المواد والكهرباء والنقل. Fixed: إيجار المكان، اشتراك التلفون</td></tr>
<tr><td><b>Recurring / Non-recurring</b></td><td>تتكرر في نفس السنة المالية أو لا</td><td>RC: رواتب، اشتراكات. NRC: أضرار، تكاليف قانونية</td></tr>
<tr><td><b>CAPEX / OPEX</b></td><td>مصاريف كبيرة طويلة المدى أو يومية</td><td>CAPEX: مباني، معدات، سيارات. OPEX: رواتب، إيجار، كهرباء</td></tr></tbody></table>

<h1>2. المبادئ الأساسية <span class="sl">سلايد 10 إلى 13</span></h1>
<ul>
<li><b>Profit</b> = Revenue − Total expenditures.</li>
<li><b>Life cycle cost</b> = التكلفة الكلية للملكية طول حياة المشروع.</li>
<li><b>Tangible</b> costs/benefits: تنشاف فورا (مواد، أجهزة، رواتب). <b>Intangible</b>: تبان آثارها بعدين (سمعة المؤسسة، معنويات الموظفين).</li>
<li><b>Direct</b> (رواتب الفريق، software للمشروع) و<b>Indirect</b> (كهرباء، مناديل).</li>
<li><b>Sunk cost</b> = فلوس انصرفت في الماضي وما ترجع. مثال: 30,000$ تدريب على برنامج تركناه.</li>
<li><b>Reserves</b> = وقت أو فلوس نضيفها للمخاطر: <b>Contingency reserve</b> للمخاطر المعروفة (known unknowns)، و<b>Management reserve</b> للمخاطر غير المعروفة (unknown unknowns).</li>
</ul>
<div class="box ex"><b>مثال Life Cycle Cost (سلايد 10 و11) محلول</b>
سيارة بـ 12,000$، تنباع بعد 5 سنين بـ 3,000$، صيانة 1,000$ بالسنة وبترول 3,500$ بالسنة، الفايدة 8%.<br>
1. Initial cost (C) = <b>12,000$</b><br>
2. Residual value = 3,000$ ← قيمتها الحالية = 3,000 ÷ 1.08⁵ = 3,000 ÷ 1.4693 ≈ <b>2,041.75$</b><br>
3. Recurring cost = 1,000 + 3,500 = <b>4,500$ بالسنة</b> ← قيمتها الحالية لخمس سنين = 4,500 × 3.9927 ≈ <b>17,967.20$</b> (3.9927 = معامل القيمة الحالية لـ 5 سنين بفايدة 8%)<br>
4. LCC = C + PV Recurring − PV Residual = 12,000 + 17,967.20 − 2,041.75 ≈ <b>27,925.45$</b><br>
<small>السلايدات ما فيها الحل، فهذا حلنا حسب القانون المكتوب فيها.</small></div>

<h1>3. حساب الـ Contingency Reserve <span class="sl">سلايد 14 و15</span></h1>
<p>ثلاث طرق: <b>10 Percent</b> (نضيف نسبة من الوقت والتكلفة)، <b>Guess</b> (حسب عدد المخاطر وشدتها)، و<b>EMV</b>.</p>
<div class="box key"><b>القانون</b>EMV = Probability × Impact، والـ reserve = مجموع الـ EMV. لو صار خطر، ننقص الـ EMV حقه من الـ reserve.</div>
<div class="box ex"><b>مثال السلايد</b>A: 30% × 9,000 = 2,700 · B: 60% × 12,000 = 7,200 · C: 50% × 6,000 = 3,000.<br>Total reserve = <b>12,900$</b>. لو صار B بس: 12,900 − 7,200 = <b>5,700$</b> باقي.</div>
<div class="box ex"><b>Activity 1 محلول (سلايد 15)</b>A: 0.15 × 2,000 = 300 · B: 0.40 × 7,500 = 3,000 · C: 0.50 × 6,000 = 3,000 · D: 0.35 × 4,000 = 1,400.<br>Total reserve = 300 + 3,000 + 3,000 + 1,400 = <b>7,700 OMR</b>.<br>لو صار B و D: 7,700 − 3,000 − 1,400 = <b>3,300 OMR</b> باقي.</div>

<h1>4. التخطيط والتقدير والميزانية</h1>
<p><b>Planning cost management</b>: نحدد كيف بنقدر ونميزن وندير ونراقب التكاليف، وهو جزء من الـ PM plan <span class="sl">سلايد 16</span>.</p>
<div class="box key"><b>Budget مقابل Actual (سلايد 17)</b>Budget = Estimated effort × Rate · Actual cost = Actual effort × Rate.<br>لو Budget &gt; Actual cost ← <b>Favorable</b>، غير كذا <b>Unfavorable</b>.<br>مثال: تقدير 40 ساعة × 10 ريال = 400، والفعلي 45 ساعة × 10 = 450 ← unfavorable.</div>
<p><b>ثلاث أجزاء للتقدير</b> <span class="sl">سلايد 20</span>: <b>Cost estimation</b> (الموارد المالية)، <b>Effort estimation</b> (ساعات العمل أو أجرها)، <b>Resource estimation</b> (نوع وعدد الموارد).</p>
<h2>تقنيات التقدير <span class="sl">سلايد 21 و22</span></h2>
<table class="stack"><thead><tr><th>التقنية</th><th>الفكرة</th></tr></thead><tbody>
<tr><td><b>Analogous (Top-down)</b></td><td>نستخدم بيانات مشروع سابق مشابه مع expert judgment</td></tr>
<tr><td><b>Bottom-up</b></td><td>نجمع تقديرات أدنى مستوى في الـ WBS. يشارك فيه الفريق كله، فالالتزام أحسن</td></tr>
<tr><td><b>Parametric</b></td><td>علاقة إحصائية بين بيانات سابقة ومتغيرات (مثلا تكلفة لكل متر)</td></tr>
<tr><td><b>Three-point</b></td><td>متوسط أو متوسط موزون لـ Optimistic و Most likely و Pessimistic</td></tr></tbody></table>
<h2>Estimate مقابل Budget <span class="sl">سلايد 23</span></h2>
<p>الـ <b>estimate</b> = رقم تقريبي للمدة أو التكلفة. الـ <b>budget</b> = estimate معتمد <b>بعد إضافة الـ reserve</b>. مثال: التقدير 1M$ + 5% reserve ← الميزانية 1.05M$.</p>
<p><b>أهمية Cost control</b> <span class="sl">سلايد 24</span>: تخلينا ماشيين حسب الخطة، تمنع التكلفة إنها تكبر بسرعة، وتحافظ على الربح.</p>

<h1>5. Earned Value Management (EVM) <span class="sl">سلايد 25 إلى 30</span></h1>
<table class="stack"><thead><tr><th>المصطلح</th><th>القانون</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>PV</b> Planned Value</td><td>(الوقت اللي مضى ÷ المدة المخططة) × Budget<br>أو % المخطط × Budget</td><td>كم المفروض نكون صرفنا حسب الجدول</td></tr>
<tr><td><b>EV</b> Earned Value</td><td>% الشغل المنجز × Budget</td><td>قيمة الشغل اللي خلص فعلا</td></tr>
<tr><td><b>AC</b> Actual Cost</td><td>المبلغ المصروف فعلا</td><td>التكلفة الحقيقية للشغل المنجز</td></tr>
<tr><td><b>CV</b> Cost Variance</td><td>EV − AC</td><td>سالب = <b>over budget</b>، موجب = under budget</td></tr>
<tr><td><b>SV</b> Schedule Variance</td><td>EV − PV</td><td>سالب = <b>behind schedule</b>، موجب = ahead (faster than planned)</td></tr></tbody></table>
<div class="box key"><b>حيلة للحفظ</b>الاثنين يبدون بـ <b>EV</b>. CV ناقص <b>A</b>C (Cost = Actual)، و SV ناقص <b>P</b>V (Schedule = Planned).</div>
<div class="box ex"><b>مثال Online Booking (سلايد 26)</b>Budget = 32,000 RO، المدة 14 شهر، مضى 3.5 شهر، AC = 28,000، والمنجز 70%.<br>
PV = (3.5 ÷ 14) × 32,000 = 0.25 × 32,000 = <b>8,000</b><br>
EV = 0.70 × 32,000 = <b>22,400</b><br>
CV = 22,400 − 28,000 = <b>−5,600</b> ← over budget<br>
SV = 22,400 − 8,000 = <b>+14,400</b> ← ahead of schedule</div>
<div class="box ex"><b>مثال Task X (سلايد 27)</b>Budget = 4,000 OMR، المفروض 50% بنهاية الأسبوع، والمنجز 25%، AC = 800.<br>PV = 4,000 × 0.5 = 2,000 · EV = 4,000 × 0.25 = 1,000<br>SV = 1,000 − 2,000 = <b>−1,000</b> (متأخرين) · CV = 1,000 − 800 = <b>+200</b> (under budget)</div>
<div class="box ex"><b>مثال 100,000$ (سلايد 28 إلى 30)</b>12 شهر، مضى 6، المفروض 50%، المنجز 40%، المصروف 60,000.<br>PV = 0.5 × 100,000 = 50,000 · EV = 0.4 × 100,000 = 40,000 · AC = 60,000<br>SV = 40,000 − 50,000 = <b>−10,000</b> (متأخرين) · CV = 40,000 − 60,000 = <b>−20,000</b> (over budget)</div>
<div class="box warn"><b>انتبهوا لسلايد 29 و30</b>السلايدين كاتبين تحت المثال "Positive cost variance indicates that it's under budget". هذي قاعدة عامة صحيحة، بس نتيجة المثال نفسه <b>سالبة</b> (−20,000) يعني over budget. لا تنخدعون.</div>
`,
defs:[
['Project cost management','Assessing, monitoring and controlling project costs in line with the budget.','سلايد 3'],
['Cost baseline','The authorized spending plan across the life cycle of the project.','سلايد 4'],
['Direct cost','Cost directly related to producing the project products (e.g. full-time staff salaries).','سلايد 12'],
['Indirect cost','Cost not directly related to the products but to performing the project (e.g. electricity).','سلايد 12'],
['CAPEX / OPEX','Major long-term expenses vs day-to-day operating expenses.','سلايد 9'],
['Life cycle cost','Total cost of ownership: LCC = C + PV recurring − PV residual.','سلايد 10-11'],
['Sunk cost','Money spent in the past that cannot be recovered.','سلايد 13'],
['Contingency reserve','Reserve for known unknowns (identified risks).','سلايد 13'],
['Management reserve','Reserve for unknown unknowns (unidentified risks).','سلايد 13'],
['EMV','Expected Monetary Value = probability × impact.','سلايد 14'],
['Analogous estimating','Top-down estimate using historical data from a similar project.','سلايد 21'],
['Bottom-up estimating','Combining estimates of lower-level WBS components.','سلايد 21'],
['Parametric estimating','Using a statistical relationship between historical data and variables.','سلايد 21'],
['Budget','An approved estimate after adding the reserve.','سلايد 23'],
['PV','Planned value = (elapsed / planned duration) × budget.','سلايد 25'],
['EV','Earned value = % work completed × budget.','سلايد 25'],
['CV','Cost variance = EV − AC; negative means over budget.','سلايد 25'],
['SV','Schedule variance = EV − PV; negative means behind schedule.','سلايد 25']],
quiz:[
['Money spent on training for software that was later abandoned is a:',['Contingency reserve','Sunk cost','Variable cost','CAPEX'],1,'سلايد 13.'],
['Management reserves cover:',['Known unknowns','Unknown unknowns','Sunk costs','Direct costs'],1,'سلايد 13.'],
['Risks: A 20% × 5,000 and B 50% × 4,000. The total contingency reserve by EMV is:',['9,000','3,000','2,000','4,500'],1,'1,000 + 2,000 = 3,000.'],
['In slide 15, if risks B and D happen, the remaining reserve is:',['7,700','4,300','3,300','4,700'],2,'7,700 − 3,000 − 1,400 = 3,300.'],
['Estimating using data from a similar past project is:',['Bottom-up','Analogous','Parametric','Three-point'],1,'سلايد 21.'],
['Which estimating technique gives better team commitment because the whole team is involved?',['Analogous','Bottom-up','Guess','Top-down'],1,'سلايد 21.'],
['Budget = 50,000; 40% of work done; AC = 25,000. CV equals:',['−5,000','+5,000','+15,000','−20,000'],0,'EV = 20,000، CV = 20,000 − 25,000 = −5,000.'],
['A negative schedule variance means the project is:',['Under budget','Over budget','Behind schedule','Ahead of schedule'],2,'سلايد 25.'],
['Budget 32,000, duration 14 months, 3.5 months passed. PV equals:',['8,000','22,400','28,000','32,000'],0,'0.25 × 32,000.'],
['The estimate is $1M and a 5% reserve is added. The budget is:',['$1M','$1.05M','$0.95M','$1.5M'],1,'سلايد 23.'],
['Budget = estimated effort × rate. If budget is greater than actual cost, the result is:',['Unfavorable','Favorable','Over budget','Behind schedule'],1,'سلايد 17.']],
recall:[
['اذكروا الأنواع الأربعة للتكلفة مع مثال.','Direct/Indirect (مواد/إيجار)، Fixed/Variable (إيجار/كهرباء)، Recurring/Non-recurring (رواتب/تكاليف قانونية)، CAPEX/OPEX (مباني/رواتب).'],
['إيش الفرق بين contingency و management reserve؟','Contingency للمخاطر المعروفة، management للمخاطر غير المعروفة.'],
['كيف نحسب الـ reserve بالـ EMV؟','EMV = probability × impact لكل خطر، ونجمعها. لو صار خطر ننقص الـ EMV حقه.'],
['عددوا تقنيات التقدير الأربع.','Analogous (top-down)، bottom-up، parametric، three-point.'],
['إيش الفرق بين estimate و budget؟','الـ budget هو الـ estimate المعتمد بعد إضافة الـ reserve.'],
['اكتبوا قوانين PV و EV و CV و SV.','PV = (المضى ÷ المخطط) × Budget، EV = % المنجز × Budget، CV = EV − AC، SV = EV − PV.'],
['إيش معنى CV سالب و SV سالب؟','CV سالب = over budget، SV سالب = behind schedule.']],
sum:`<h3>Topic 6: Project Cost Management</h3><ul>
<li>Cost management assesses, monitors and controls costs; the cost baseline is the authorized spending plan.</li>
<li>Cost types: direct/indirect, fixed/variable, recurring/non-recurring, CAPEX/OPEX.</li>
<li>Principles: profit, life cycle cost (LCC = C + PV recurring − PV residual), tangible/intangible, sunk cost, reserves (contingency for known, management for unknown risks).</li>
<li>Reserves via 10%, guess or EMV (probability × impact).</li>
<li>Estimating: analogous (top-down), bottom-up, parametric, three-point. Budget = approved estimate + reserve.</li>
<li>EVM: PV = (elapsed/planned) × budget, EV = % complete × budget, CV = EV − AC (negative = over budget), SV = EV − PV (negative = behind).</li></ul>`});
