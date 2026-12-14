{
const S=[
 {id:'web',name:'تطوير الويب',code:'CSWD1103',exam:'2026-12-28',c:'#d0650a'},
 {id:'sec',name:'أمن المعلومات',code:'CSSY1208',exam:'2027-01-02',c:'#c8372d'},
 {id:'is',name:'أنظمة المعلومات',code:'CSCM1101',exam:'2027-01-10',c:'#0d7f7a'},
 {id:'prog',name:'البرمجة (بايثون)',code:'CSPG1205',exam:'2027-01-11',c:'#2456c9'}
];
// الأجزاء المستثناة من فاينل البرمجة (أرقام السلايدات)
const EXCL={t07d:[47,51],t08:[15,23],t09:[8,26],t10:[30,45]};
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuf(a).slice(0,n);
let best={};try{best=JSON.parse(localStorage.getItem('bank-best')||'{}')}catch(e){}
const saveBest=()=>{try{localStorage.setItem('bank-best',JSON.stringify(best))}catch(e){}};
const MOTI=['كل سؤال تغلطون فيه الحين، سؤال ما راح تغلطون فيه في الاختبار.','التسميع من الذاكرة أقوى من إعادة القراءة.','الغلط جزء من التعلّم، المهم نفهم السبب.','عشر دقايق أسئلة كل يوم تفرق.','جرّبوا تجاوبون قبل لا تشوفون الخيارات.'];
const days=d=>{const t=new Date();t.setHours(0,0,0,0);const[y,m,dd]=d.split('-').map(Number);return Math.round((new Date(y,m-1,dd)-t)/864e5)};
const fmt=d=>{const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('ar-OM',{day:'numeric',month:'long'})};
const chs=sid=>Object.values(D[sid]||{}).filter(c=>c.t);
const slideOk=(cid,sl)=>{const r=EXCL[cid];if(!r)return true;const s=String(sl||'');if(cid=='t08'&&!/RegEx/.test(s))return true;const n=parseInt(s.replace(/\D+/,' ').trim());return !(n>=r[0]&&n<=r[1])};
const defsOf=(sid,c)=>(c.defs||[]).filter(d=>sid!='prog'||slideOk(c.id,d[2]));
const sl=x=>x?' ('+(/^Lab/.test(x)?'':'سلايد ')+esc(x)+')':'';
const KIND={mcq:'اختيار من متعدد',tf:'صح أو خطأ',term:'المصطلح',short:'تسميع',trace:'Output'};

// يبني أسئلة فصل واحد من محتوى الشروحات نفسه
function build(sid,c,lim){
 lim=lim||{};const out=[],src=c.t,defs=defsOf(sid,c);
 for(const q of c.quiz||[])out.push({k:'mcq',q:q[0],o:q[1],a:q[2],w:q[3],src});
 if(sid=='prog'&&window.TRACE&&TRACE[c.id])for(const q of TRACE[c.id])out.push({k:'trace',q:'What is the output?<pre><code>'+esc(q[0])+'</code></pre>',o:q[1].map(o=>'<code class="out">'+esc(o).replace(/\n/g,'<br>')+'</code>'),a:q[2],w:q[3],src});
 const pool=chs(sid).flatMap(x=>defsOf(sid,x).map(d=>({d,cid:x.id})));
 const uniq=a=>[...new Map(a.map(d=>[d[0],d])).values()];
 // المصطلح من المعنى
 for(const d of pick(defs,lim.term??6)){
  let others=uniq(defs.filter(x=>x[0]!=d[0]&&x[1]!=d[1]));if(others.length<3)others=uniq(pool.map(p=>p.d).filter(x=>x[0]!=d[0]&&x[1]!=d[1]));
  const o=shuf([d,...pick(others,3)]);out.push({k:'term',q:'أي مصطلح معناه: «'+esc(d[1])+'»؟',o:o.map(x=>'<span dir="ltr">'+esc(x[0])+'</span>'),a:o.indexOf(d),w:'<b dir="ltr">'+esc(d[0])+'</b>: '+esc(d[1])+sl(d[2]),src});
 }
 // صح أو خطأ: المعنى الغلط من فصل ثاني عشان ما يصير صح بالصدفة
 for(const d of pick(defs,lim.tf??5)){
  const far=pool.filter(p=>p.cid!=c.id&&p.d[0]!=d[0]&&p.d[1]!=d[1]);const t=Math.random()<.5||!far.length;
  const m=t?d[1]:pick(far,1)[0].d[1];
  out.push({k:'tf',q:'<span dir="ltr"><b>'+esc(d[0])+'</b></span> معناه: «'+esc(m)+'»',o:['صح','خطأ'],a:t?0:1,w:'<b dir="ltr">'+esc(d[0])+'</b>: '+esc(d[1])+sl(d[2]),src});
 }
 // تسميع: جواب من الذاكرة
 const rc=(c.recall||[]).map(r=>({k:'short',q:r[0],ans:r[1],src}));
 const ds=pick(defs,lim.short??4).map(d=>({k:'short',q:'اشرحوا بكلماتكم: <b dir="ltr">'+esc(d[0])+'</b>',ans:esc(d[1])+sl(d[2]),src}));
 out.push(...pick(rc,lim.rc??4),...ds);
 return out;
}
function fullExam(sid){
 const all=chs(sid);const per=Math.max(2,Math.ceil(28/all.length));let mc=[],rest=[];
 for(const c of all){const b=build(sid,c,{term:2,tf:2,short:1,rc:1});mc.push(...pick(b.filter(q=>q.k=='mcq'||q.k=='trace'),per));rest.push(...b.filter(q=>q.k!='mcq'&&q.k!='trace'))}
 return shuf([...pick(mc,28),...pick(rest.filter(q=>q.k!='short'),8),...pick(rest.filter(q=>q.k=='short'),4)]);
}

function home(){
 document.documentElement.style.setProperty('--ac','#3a3f8f');
 $('#main').innerHTML=`<section class="hero"><h1>بنك الأسئلة</h1><p>أسئلة تدريب لكل فصل من محتوى الشروحات: اختيار من متعدد، صح أو خطأ، مصطلحات، تسميع من الذاكرة، وأسئلة Output للبرمجة. ولكل مادة اختبار شامل يخلط كل الفصول.</p><p class="moti">${MOTI[Math.floor(Math.random()*MOTI.length)]}</p></section>
 <div class="subs">${S.map(s=>{const dd=days(s.exam),n=chs(s.id).reduce((a,c)=>a+build(s.id,c).length,0),b=best[s.id+'-all'];
 return `<a class="sub" style="--c:${s.c}" href="#${s.id}"><h3>${s.name}</h3><div class="meta">${s.code} · ${chs(s.id).length} فصل · ${n} سؤال تقريبًا</div><div class="big">${dd>0?dd+' يوم':dd==0?'اليوم':'انتهى'}</div><div class="meta">الاختبار ${fmt(s.exam)}</div><div class="meta">${b!=null?'أفضل نتيجة في الشامل: '+b+'%':'ما في محاولة شاملة للحين'}</div></a>`}).join('')}</div>`;
}
function course(sid){
 const s=S.find(x=>x.id==sid);document.documentElement.style.setProperty('--ac',s.c);
 $('#main').innerHTML=`<p class="crumb"><a href="#">بنك الأسئلة</a> ‹ ${s.name}</p><h1>${s.name} <small class="meta">${s.code}</small></h1>
 <div class="box key"><b>الاختبار الشامل</b>40 سؤال مخلوطة من كل الفصول، تتغير كل مرة. ${best[sid+'-all']!=null?'أفضل نتيجة: '+best[sid+'-all']+'%':''}<p><a class="go" href="#${sid}-all">ابدأ الاختبار الشامل</a></p></div>
 <h2>حسب الفصل</h2><div class="chl">${chs(sid).map(c=>{const b=best[sid+'-'+c.id];return `<a class="chi" href="#${sid}-${c.id}"><span>${esc(c.t)}</span><small>${b!=null?'أفضل نتيجة '+b+'%':'ابدأ'}</small></a>`}).join('')}</div>
 <p class="meta">${sid=='prog'?'الأجزاء المستثناة من الفاينل مو داخلة في الأسئلة. ':''}الأسئلة مكتوبة للتدريب 🔸 وأجوبتها من السلايدات.</p>`;
}
function quiz(sid,cid){
 const s=S.find(x=>x.id==sid);document.documentElement.style.setProperty('--ac',s.c);
 const c=cid=='all'?null:D[sid][cid];if(cid!='all'&&!c)return home();
 const Q=c?shuf(build(sid,c)):fullExam(sid);const title=c?c.t:'الاختبار الشامل';
 let n=0,got=0;
 $('#main').innerHTML=`<p class="crumb"><a href="#">بنك الأسئلة</a> ‹ <a href="#${sid}">${s.name}</a> ‹ ${esc(title)}</p><h1>${esc(title)}</h1>
 <p>جاوبوا قبل لا تشوفون التصحيح. في أسئلة التسميع، اكتبوا أو قولوا الجواب من الذاكرة، وبعدها قارنوه بالجواب.</p>`+
 Q.map((q,i)=>`<div class="q" data-i="${i}"><p class="kind">${KIND[q.k]}${cid=='all'?' · '+esc(q.src):''}</p><div class="qt">${i+1}. ${q.q}</div>`+
  (q.k=='short'?`<textarea rows="2" aria-label="جوابكم" placeholder="الجواب من الذاكرة (اختياري)"></textarea><button class="rev">إظهار الجواب</button><div class="why" hidden></div><div class="self" hidden><button data-s="1">عرفته ✓</button><button data-s="0">ما عرفته ✗</button></div>`
  :(q.k=='tf'?'<div class="tf">':'')+q.o.map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')+(q.k=='tf'?'</div>':'')+`<div class="why" hidden></div>`)+`</div>`).join('')+
 `<div class="score" id="sc" aria-live="polite">جاوبوا أول سؤال عشان تبدأ النتيجة.</div><div class="end"><button class="mark" id="rq">أسئلة جديدة</button> <a class="mark" href="#${sid}">رجوع لـ ${s.name}</a></div>`;
 const upd=()=>{let t=`النتيجة: ${got} من ${n}`;if(n==Q.length){const p=Math.round(got/Q.length*100);const k=sid+'-'+cid;if(best[k]==null||p>best[k]){best[k]=p;saveBest()}
  t+=` (${p}%) · `+(p>=85?'ممتاز 🎉 جاهزين لهذا الجزء.':p>=60?'زين 👏 راجعوا الأسئلة الغلط وجرّبوا مرة ثانية.':'ولا يهمكم 💪 ارجعوا للشرح، وبعدها جرّبوا أسئلة جديدة.')}$('#sc').textContent=t};
 document.querySelectorAll('.q').forEach(el=>{const q=Q[+el.dataset.i];
  if(q.k=='short'){const w=el.querySelector('.why'),sf=el.querySelector('.self');
   el.querySelector('.rev').onclick=e=>{w.hidden=false;w.innerHTML='<b>الجواب:</b> '+q.ans;sf.hidden=false;e.target.hidden=true};
   sf.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(el.dataset.a)return;el.dataset.a=1;n++;const ok=b.dataset.s=='1';if(ok)got++;b.classList.add(ok?'ok':'no');upd()});return}
  el.querySelectorAll('button[data-j]').forEach(b=>b.onclick=()=>{if(el.dataset.a)return;el.dataset.a=1;n++;const j=+b.dataset.j,ok=j==q.a;if(ok)got++;
   b.classList.add(ok?'ok':'no');el.querySelector(`[data-j="${q.a}"]`).classList.add('ok');
   const w=el.querySelector('.why');w.hidden=false;w.innerHTML=(ok?'✅ صح. ':'❌ غلط. الجواب الصحيح بالأخضر. ')+(q.w||'');upd()})});
 $('#rq').onclick=()=>{quiz(sid,cid);window.scrollTo(0,0)};
}
function route(){
 const h=decodeURIComponent(location.hash.slice(1));const m=h.match(/^(web|sec|is|prog)(?:-(.+))?$/);
 if(!m)home();else if(!m[2])course(m[1]);else quiz(m[1],m[2]);window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();
}
