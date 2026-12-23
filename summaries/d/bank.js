{
// بنك الأسئلة: الأسئلة بالإنجليزي مثل الاختبار، وتحتها ترجمة عربية، والمصطلحات تبقى بالإنجليزي
const S=[
 {id:'os',code:'CSOP1207',name:'Principles of Operating Systems',ar:'نظم التشغيل',exam:'2026-12-27',c:'#6b3fa0'},
 {id:'web',code:'CSWD1103',name:'Web Development I',ar:'تطوير الويب',exam:'2026-12-28',c:'#d0650a'},
 {id:'sec',code:'CSSY1208',name:'Introduction to Information Security',ar:'أمن المعلومات',exam:'2027-01-02',c:'#c8372d'},
 {id:'is',code:'CSCM1101',name:'Fundamentals of Computing and Information Systems',ar:'أنظمة المعلومات',exam:'2027-01-10',c:'#0d7f7a'},
 {id:'prog',code:'CSPG1205',name:'Introduction to Programming',ar:'البرمجة (Python)',exam:'2027-01-11',c:'#2456c9'},
 {id:'pm',code:'CSPM3201',name:'Project Management and Acquisition',ar:'إدارة المشاريع',exam:'2026-12-29',c:'#0f6e3f'},
 {id:'db',code:'CSDB1102',name:'Introduction to Database',ar:'قواعد البيانات',exam:'2026-12-31',c:'#9c5a00'},
 {id:'oo',code:'CSSE3102',name:'Object Oriented Analysis and Design',ar:'تحليل وتصميم كائني التوجه',exam:'2027-01-03',c:'#8a2f6b'},
 {id:'ds',code:'CSDS3202',name:'Introduction to Data Science',ar:'مقدمة في علم البيانات',exam:'2027-01-05',c:'#0a7d8c'},
 {id:'aw',code:'CSSE3101',name:'Advanced Web Technologies',ar:'تقنيات الويب المتقدمة',exam:'2027-01-10',c:'#1f6fb2'},
 {id:'ca',code:'MATH1202',name:'Calculus 1',ar:'التفاضل والتكامل 1',exam:'2027-01-03',c:'#b5541c'}
].filter(s=>window.BANK&&BANK[s.id]);
const D=window.D||{},TR=window.TRACE||{};
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
// نص فيه `code` و ```كتلة كود``` يتحول لـ HTML آمن
const md=t=>String(t).split('```').map((x,i)=>i%2?'<pre><code>'+esc(x.replace(/^\n|\n$/g,''))+'</code></pre>':esc(x).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\n/g,'<br>')).join('');
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let best={};try{best=JSON.parse(localStorage.getItem('bank-best')||'{}')}catch(e){}
const saveBest=()=>{try{localStorage.setItem('bank-best',JSON.stringify(best))}catch(e){}};
const MOTI=['كل سؤال تغلطون فيه الحين، سؤال ما راح تغلطون فيه في الاختبار.','التسميع من الذاكرة أقوى من إعادة القراءة.','الغلط جزء من التعلّم، المهم نفهم السبب.','عشر دقايق أسئلة كل يوم تفرق.','جرّبوا تجاوبون قبل لا تشوفون الخيارات.'];
const days=d=>{const t=new Date();t.setHours(0,0,0,0);const[y,m,dd]=d.split('-').map(Number);return Math.round((new Date(y,m-1,dd)-t)/864e5)};
const fmt=d=>{const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('ar-OM',{day:'numeric',month:'long'})};
// الفصول بترتيب الشروحات، وبعدها أي فصل في البنك ليس موجود في الشروحات
const chs=sid=>{const b=BANK[sid]||{},has=k=>b[k]||(sid=='prog'&&TR[k]);const order=Object.keys(D[sid]||{}).filter(has);for(const k of Object.keys(b))if(!order.includes(k))order.push(k);return order};
const title=(sid,cid)=>{const c=(D[sid]||{})[cid];return c&&(c.en||c.t)||cid};
// يجهز سؤال للعرض: يخلط خيارات الـ MCQ ويحفظ مكان الجواب الصح
function prep(sid,cid,it){
 const[en,ar,o,a,w]=it,tf=o.length==2&&o[0]=='True'&&o[1]=='False';
 let opts=o.map((x,i)=>({x,ok:i==a}));if(!tf)opts=shuf(opts);
 return{k:tf?'tf':'mcq',en:md(en),ar:md(ar),o:opts.map(p=>md(p.x)),a:opts.findIndex(p=>p.ok),w:md(w),src:title(sid,cid)};
}
function trace(cid,q){
 const opts=shuf(q[1].map((x,i)=>({x,ok:i==q[2]})));
 return{k:'trace',en:'What is the output?<pre><code>'+esc(q[0])+'</code></pre>',ar:'شو الـ output؟',o:opts.map(p=>'<code class="out">'+esc(p.x).replace(/\n/g,'<br>')+'</code>'),a:opts.findIndex(p=>p.ok),w:md(q[3]),src:title('prog',cid)};
}
const KIND={mcq:'Multiple choice',tf:'True or False',trace:'Output'};
function build(sid,cid){const out=(BANK[sid][cid]||[]).map(it=>prep(sid,cid,it));if(sid=='prog'&&TR[cid])for(const q of TR[cid])out.push(trace(cid,q));return out}
const count=sid=>chs(sid).reduce((n,c)=>n+(BANK[sid][c]||[]).length+(sid=='prog'&&TR[c]?TR[c].length:0),0);
// الاختبار الشامل: نوزع الأسئلة على كل الفصول، لين 40 سؤال
function fullExam(sid,max=40){
 const L=chs(sid).map(c=>shuf(build(sid,c))),out=[];let i=0;
 while(out.length<max&&L.some(x=>x.length)){const x=L[i++%L.length];if(x.length)out.push(x.pop())}
 return shuf(out);
}
// الاختبار التجريبي بوقت: ساعتين، ما يظهر التصحيح إلا بعد التسليم
const TIMED=['prog','web','is'],TIMED_N=60,TIMED_MIN=120;
let tmr=null;const stopT=()=>{if(tmr){clearInterval(tmr);tmr=null}};
function practical(){
 const P=window.WEBPRAC||[];if(!P.length)return '';
 return `<h2>الجزء العملي</h2><p class="meta">أسئلة عملية من ملفات التدريب كما هي، بدون تصحيح. الصور والملفات اللي تذكرها الأسئلة (مثل positions.html و template.html و toys.html) ما كانت معها.</p>`+
  P.map(x=>`<details class="rc"><summary>${esc(x.t)}</summary><p dir="ltr" style="white-space:pre-line;text-align:left">${esc(x.x)}</p></details>`).join('');
}
function timed(sid){
 const s=S.find(x=>x.id==sid);if(!s||!TIMED.includes(sid))return home();document.documentElement.style.setProperty('--ac',s.c);
 const Q=fullExam(sid,TIMED_N),pick=new Array(Q.length).fill(null);let done=false;
 $('#main').innerHTML=`<p class="crumb"><a href="#">بنك الأسئلة</a> ‹ <a href="#${sid}">${head(s)}</a></p><h1>الاختبار التجريبي بوقت</h1>
 <div class="box key"><b>طريقة الاختبار</b>عندك ساعتين لـ ${Q.length} سؤال من كل الفصول. ما تشوف التصحيح إلا بعد ما تسلّم، أو لين يخلص الوقت.</div>`+
 Q.map((q,i)=>`<div class="q" data-i="${i}"><p class="kind" dir="ltr">${KIND[q.k]} · ${esc(q.src)}</p><div class="qt" dir="ltr">${i+1}. ${q.en}</div>${q.ar?`<div class="qar" dir="rtl">${q.ar}</div>`:''}`+
  `<div class="${q.k=='tf'?'tf':'opts'}">`+q.o.map((o,j)=>`<button data-j="${j}" dir="ltr">${o}</button>`).join('')+`</div><div class="why" hidden></div></div>`).join('')+
 (sid=='web'?practical():'')+
 `<div class="score" id="sc" aria-live="polite" style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><span id="tst">جاوبت 0 من ${Q.length}</span><span id="clk" dir="ltr" style="font-family:'Readex Pro'"></span><button class="mark" id="sub">سلّم الاختبار</button></div><div class="end" id="tend"></div>`;
 const cnt=()=>{$('#tst').textContent=`جاوبت ${pick.filter(x=>x!=null).length} من ${Q.length}`};
 document.querySelectorAll('.q').forEach(el=>{const i=+el.dataset.i;
  el.querySelectorAll('button[data-j]').forEach(b=>b.onclick=()=>{if(done)return;pick[i]=+b.dataset.j;el.querySelectorAll('button[data-j]').forEach(x=>x.style.borderColor='');b.style.borderColor='var(--ac)';cnt()})});
 const finish=()=>{if(done)return;done=true;stopT();let got=0;
  document.querySelectorAll('.q').forEach(el=>{const i=+el.dataset.i,q=Q[i],p=pick[i],ok=p===q.a;if(ok)got++;
   el.querySelectorAll('button[data-j]').forEach(x=>{x.style.borderColor='';x.disabled=true});
   if(p!=null&&!ok)el.querySelector(`[data-j="${p}"]`).classList.add('no');el.querySelector(`[data-j="${q.a}"]`).classList.add('ok');
   const w=el.querySelector('.why');w.hidden=false;w.innerHTML=(ok?'✅ صح. ':p==null?'ما جاوبت. الجواب الصحيح بالأخضر. ':'❌ غلط. الجواب الصحيح بالأخضر. ')+q.w.replace(/^(صح|خطأ)[.،]\s*/,'')});
  const pc=Math.round(got/Q.length*100),k=sid+'-timed';if(best[k]==null||pc>best[k]){best[k]=pc;saveBest()}
  $('#tst').textContent=`النتيجة: ${got} من ${Q.length} (${pc}%)`;$('#sub').remove();$('#clk').textContent='';
  $('#tend').innerHTML=`<p class="score">النتيجة: ${got} من ${Q.length} (${pc}%)</p><button class="mark" id="again">اختبار جديد</button> <a class="mark" href="#${sid}">رجوع للمادة</a>`;
  $('#again').onclick=()=>{timed(sid);window.scrollTo(0,0)};$('#tend').scrollIntoView({behavior:'smooth'})};
 const end=Date.now()+TIMED_MIN*60000;
 const tick=()=>{const ms=end-Date.now();if(ms<=0){finish();return}const t=Math.ceil(ms/1000),h=Math.floor(t/3600),m=Math.floor(t%3600/60),x=t%60;$('#clk').textContent='⏱ '+[h,m,x].map(v=>String(v).padStart(2,'0')).join(':')};
 stopT();tick();tmr=setInterval(tick,1000);
 $('#sub').onclick=()=>{const left=pick.filter(x=>x==null).length;if(left&&!confirm(`باقي ${left} سؤال ما جاوبته. تبي تسلّم؟`))return;finish()};
}
const head=s=>`<span dir="ltr">${s.code} ${esc(s.name)}</span>`;

function home(){
 document.documentElement.style.setProperty('--ac','#1B3987');
 $('#main').innerHTML=`<section class="hero"><h1>بنك الأسئلة</h1><p>أسئلة بالإنجليزي بنفس أسلوب الاختبار، وتحت كل سؤال ترجمة عربية. المصطلحات تبقى بالإنجليزي مثل ما تجي في الاختبار، ولكل مادة اختبار شامل يخلط كل الفصول.</p><p class="moti">${MOTI[Math.floor(Math.random()*MOTI.length)]}</p></section>
 <div class="subs">${[...S].sort((a,b)=>{let m=[];try{m=JSON.parse(localStorage.getItem('my-codes')||'[]')}catch(e){}return(m.includes(b.code)-m.includes(a.code))||a.exam.localeCompare(b.exam)}).map(s=>{const dd=days(s.exam),b=best[s.id+'-all'];
 return `<a class="sub" style="--c:${s.c}" href="#${s.id}"><h3>${head(s)}</h3><div class="meta">${s.ar} · ${chs(s.id).length} فصل · ${count(s.id)} سؤال</div><div class="big">${dd>0?dd+' '+(dd===2?'يومان':dd%100>=3&&dd%100<=10?'أيام':dd%100>=11?'يومًا':'يوم'):dd==0?'اليوم':'انتهى'}</div><div class="meta">الاختبار ${fmt(s.exam)}</div><div class="meta">${b!=null?'أفضل نتيجة في الشامل: '+b+'%':'ما في محاولة شاملة للحين'}</div></a>`}).join('')}</div>`;
}
function course(sid){
 const s=S.find(x=>x.id==sid);if(!s)return home();document.documentElement.style.setProperty('--ac',s.c);
 const n=Math.min(40,count(sid));
 $('#main').innerHTML=`<p class="crumb"><a href="#">بنك الأسئلة</a> ‹ ${head(s)}</p><h1>${head(s)}</h1><p class="meta">${s.ar}</p>
 <div class="box key"><b>الاختبار الشامل</b>${n} سؤال مخلوطة من كل الفصول، وترتيبها يتغير كل مرة. ${best[sid+'-all']!=null?'أفضل نتيجة: '+best[sid+'-all']+'%':''}<p><a class="go" href="#${sid}-all">ابدأ الاختبار الشامل</a></p></div>
 ${TIMED.includes(sid)?`<div class="box key"><b>اختبار تجريبي بوقت</b>${Math.min(TIMED_N,count(sid))} سؤال عشوائي من كل الفصول، ومعك ساعتين. التصحيح يظهر بعد ما تسلّم.${sid=='web'?' وفي آخره الجزء العملي من ملفات التدريب.':''} ${best[sid+'-timed']!=null?'أفضل نتيجة: '+best[sid+'-timed']+'%':''}<p><a class="go" href="#${sid}-timed">ابدأ الاختبار بوقت</a></p></div>`:''}
 ${sid=='sec'?`<div class="box key"><b>تدريب واختبار بوقت لأمن المعلومات</b>أسئلة اختبارات سابقة واللابات، داخل نطاق الفاينل، مع اختبار تجريبي بوقت ساعتين.<p><a class="go" href="sec-practice.html">افتح تدريب أمن المعلومات</a></p></div>`:''}
 ${sid=='web'&&(window.WEBPRAC||[]).length?practical().replace('<h2>الجزء العملي</h2>','<h2>تدريب عملي</h2>'):''}
 <h2>حسب الفصل</h2><div class="chl">${chs(sid).map(c=>{const b=best[sid+'-'+c];return `<a class="chi" href="#${sid}-${c}"><span dir="ltr">${esc(title(sid,c))}</span><small>${b!=null?'أفضل نتيجة '+b+'%':'ابدأ'}</small></a>`}).join('')}</div>
 <p class="meta">${sid=='prog'?'الأجزاء المستثناة من الفاينل ليس داخلة في الأسئلة. ':''}الأسئلة للتدريب، وأجوبتها من السلايدات.</p>`;
}
function quiz(sid,cid){
stopT();
 const s=S.find(x=>x.id==sid);if(!s)return home();document.documentElement.style.setProperty('--ac',s.c);
 if(cid=='timed')return timed(sid);
 if(cid!='all'&&!chs(sid).includes(cid))return course(sid);
 const Q=cid=='all'?fullExam(sid):shuf(build(sid,cid));const tt=cid=='all'?'الاختبار الشامل':'<span dir="ltr">'+esc(title(sid,cid))+'</span>';
 let n=0,got=0;
 $('#main').innerHTML=`<p class="crumb"><a href="#">بنك الأسئلة</a> ‹ <a href="#${sid}">${head(s)}</a></p><h1>${tt}</h1>
 <p>جاوبوا قبل لا تشوفون التصحيح. اقروا السؤال بالإنجليزي أول، والترجمة تحته لو احتجتوها.</p>`+
 Q.map((q,i)=>`<div class="q" data-i="${i}"><p class="kind" dir="ltr">${KIND[q.k]}${cid=='all'?' · '+esc(q.src):''}</p><div class="qt" dir="ltr">${i+1}. ${q.en}</div>${q.ar?`<div class="qar" dir="rtl">${q.ar}</div>`:''}`+
  `<div class="${q.k=='tf'?'tf':'opts'}">`+q.o.map((o,j)=>`<button data-j="${j}" dir="ltr">${o}</button>`).join('')+`</div><div class="why" hidden></div></div>`).join('')+
 `<div class="score" id="sc" aria-live="polite">جاوبوا أول سؤال عشان تبدأ النتيجة.</div><div class="end"><button class="mark" id="rq">نفس الأسئلة بترتيب جديد</button> <a class="mark" href="#${sid}">رجوع للمادة</a></div>`;
 const upd=()=>{let t=`النتيجة: ${got} من ${n}`;if(n==Q.length){const p=Math.round(got/Q.length*100);const k=sid+'-'+cid;if(best[k]==null||p>best[k]){best[k]=p;saveBest()}
  t+=` (${p}%) · `+(p>=85?'ممتاز 🎉 جاهزين لهذا الجزء.':p>=60?'زين 👏 راجعوا الأسئلة الغلط وجرّبوا مرة ثانية.':'ولا يهمكم 💪 ارجعوا للشرح، وبعدها جرّبوا مرة ثانية.')}$('#sc').textContent=t};
 document.querySelectorAll('.q').forEach(el=>{const q=Q[+el.dataset.i];
  el.querySelectorAll('button[data-j]').forEach(b=>b.onclick=()=>{if(el.dataset.a)return;el.dataset.a=1;n++;const j=+b.dataset.j,ok=j==q.a;if(ok)got++;
   b.classList.add(ok?'ok':'no');el.querySelector(`[data-j="${q.a}"]`).classList.add('ok');
   const w=el.querySelector('.why');w.hidden=false;w.innerHTML=(ok?'✅ صح. ':'❌ غلط. الجواب الصحيح بالأخضر. ')+q.w.replace(/^(صح|خطأ)[.،]\s*/,'');upd()})});
 $('#rq').onclick=()=>{quiz(sid,cid);window.scrollTo(0,0)};
}
function route(){
 stopT();
 const h=decodeURIComponent(location.hash.slice(1));const m=h.match(/^(os|web|sec|is|prog|pm|db|oo|ds|aw|ca)(?:-(.+))?$/);
 if(!m)home();else if(!m[2])course(m[1]);else quiz(m[1],m[2]);window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
}
