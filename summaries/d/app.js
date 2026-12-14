{
const S=[
 {id:'sec',name:'أمن المعلومات',code:'CSSY1208',exam:'2027-01-02',c:'#c8372d',note:'كل المحاضرات تدخل',ch:[
  ['l01','المحاضرة 1: ما هو أمن المعلومات؟'],['l02','المحاضرة 2: التعريف والمصادقة'],['l03','المحاضرة 3: التحكم في الوصول'],['l04','المحاضرة 4: التدقيق والمساءلة'],['l05','المحاضرة 5: التشفير'],['l06','المحاضرة 6: أمن العمليات OPSEC'],['l07','المحاضرة 7: العنصر البشري'],['l08','المحاضرة 8: أمن الشبكات والأمن المادي'],['l09','المحاضرة 9: أمن نظام التشغيل والتطبيقات'],['l10','المحاضرة 10: الجوال والأجهزة المدمجة و IoT'],['labs','اللابات 1 إلى 11']]},
 {id:'prog',name:'البرمجة (بايثون)',code:'CSPG1205',exam:'2027-01-11',c:'#2456c9',note:'بدون الأجزاء المستثناة',ch:[]},
 {id:'is',name:'أنظمة المعلومات',code:'Computing & IS',exam:'2027-01-10',c:'#0d7f7a',note:'كل الفصول تدخل',ch:[]},
 {id:'web',name:'تطوير الويب',code:'CSWD1103',exam:'2026-12-28',c:'#d0650a',note:'كل الشباتر تدخل',ch:[]}
];
const PLAN=[['13–22 ديسمبر','أمن المعلومات: محاضرة كل يوم (4 إلى 7 م)، وساعة برمجة يوميًا (8 إلى 9 م)'],['23–24 ديسمبر','مراجعة أمن المعلومات'],['24–26 ديسمبر','البرمجة: Topic 7 (Lists و Dictionary و Set)'],['25–27 ديسمبر','مراجعة الويب'],['28 ديسمبر','اختبار الويب'],['29 ديسمبر – 1 يناير','مراجعة أمن المعلومات النهائية'],['2 يناير','اختبار أمن المعلومات'],['3–5 يناير','البرمجة: Topics 8 إلى 11'],['6 يناير','البرمجة: تدريب على برامج كاملة'],['7–9 يناير','أنظمة المعلومات: فصل 1 و2، ثم 3، ثم 4'],['10 يناير','اختبار أنظمة المعلومات، ومراجعة برمجة بالليل'],['11 يناير','اختبار البرمجة']];
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
let done={};try{done=JSON.parse(localStorage.getItem('done')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('done',JSON.stringify(done))}catch(e){}};
const has=(s,c)=>D[s]&&D[s][c];
const chs=s=>s.ch.length?s.ch:Object.values(D[s.id]||{}).map(c=>[c.id,c.t]);
const days=d=>{const t=new Date();t.setHours(0,0,0,0);const[y,m,dd]=d.split('-').map(Number);return Math.round((new Date(y,m-1,dd)-t)/864e5)};
const fmt=d=>{const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('ar-OM',{day:'numeric',month:'long',weekday:'long'})};

function side(cur){
 $('#side').innerHTML=S.map(s=>{const l=chs(s);
  return `<h4 style="color:${s.c}"><span>${s.name}</span><small>${s.code}</small></h4>`+
  (l.length?l.map(([id,t])=>has(s.id,id)?`<a href="#${s.id}-${id}" class="${cur==s.id+'-'+id?'on':''} ${done[s.id+'-'+id]?'done':''}">${esc(t)}</a>`:`<div class="soon">${esc(t)} (قريبًا)</div>`).join(''):`<div class="soon">الشرح قيد الإضافة</div>`)}).join('');
}
function setC(c){document.documentElement.style.setProperty('--ac',c);}

function home(){
 setC('#3a3f8f');side('');
 const subs=[...S].sort((a,b)=>a.exam.localeCompare(b.exam));
 $('#main').innerHTML=`<section class="hero"><h1>كل اللي يدخل في الفاينل، فصل فصل</h1><p>شرح بالعربي من سلايداتك نفسها، مع رقم السلايد بجانب كل فكرة. اللي مو من السلايدات معلَّم بـ 🔸. لكل فصل: الشرح، المصطلحات، اختبري نفسك، وملخص بالإنجليزي.</p></section>
 <div class="subs">${subs.map(s=>{const l=chs(s),n=l.length,ok=l.filter(([id])=>done[s.id+'-'+id]).length,first=l.find(([id])=>has(s.id,id));const dd=days(s.exam);
  return `<a class="sub" style="--c:${s.c}" href="${first?'#'+s.id+'-'+first[0]:'#home'}"><h3>${s.name}</h3><div class="meta">${s.code} · ${s.note}</div><div class="big">${dd>0?dd+' يوم':dd==0?'اليوم':'انتهى'}</div><div class="meta">الاختبار ${fmt(s.exam)}</div><div class="bar"><i style="width:${n?ok/n*100:0}%"></i></div><div class="meta">${n?`خلّصتي ${ok} من ${n}`:'الشرح قيد الإضافة'}</div></a>`}).join('')}</div>
 <h2>خطة المذاكرة</h2><div class="plan">${PLAN.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
}

let LANG='ar';try{LANG=localStorage.getItem('lang')||'ar'}catch(e){}
function parts(h){const lv=/<h1[\s>]/.test(h)?'h1':'h2';return h.split(new RegExp('(?=<'+lv+'[\\s>])'))}
function body(c,pane){
 const has=!!c.be,L=has?LANG:'ar';
 const bar=`<div class="lang"><button data-l="ar" class="${L=='ar'?'on':''}">عربي</button><button data-l="en" class="${L=='en'?'on':''}" ${has?'':'disabled'}>English</button><button data-l="both" class="${L=='both'?'on':''}" ${has?'':'disabled'}>الاثنين مع بعض</button>${has?'':'<small>الشرح بالإنجليزي لهذا الفصل قيد الإضافة</small>'}</div>`;
 let h;
 if(L=='ar')h=`<div class="body">${c.body}</div>`;
 else if(L=='en')h=`<div class="body enonly">${c.be}</div>`;
 else{const a=parts(c.body),e=parts(c.be),n=Math.max(a.length,e.length);let o='';
  for(let i=0;i<n;i++)o+=(a[i]||'')+(e[i]&&e[i].trim()?`<div class="enb"><span class="tag">IN ENGLISH</span>${e[i]}</div>`:'');
  h=`<div class="body both">${o}</div>`}
 pane.innerHTML=bar+h;
 pane.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{LANG=b.dataset.l;try{localStorage.setItem('lang',LANG)}catch(e){}body(c,pane)});
}
function chapter(sid,cid,tab){
 const s=S.find(x=>x.id==sid),c=has(sid,cid);if(!s||!c)return home();
 setC(s.c);side(sid+'-'+cid);
 const l=chs(s).filter(([id])=>has(sid,id)),i=l.findIndex(([id])=>id==cid),pv=l[i-1],nx=l[i+1],key=sid+'-'+cid;
 const T=[['b','الشرح'],['d','المصطلحات ('+(c.defs||[]).length+')'],['q','اختبري نفسك ('+(c.quiz||[]).length+')'],...(c.recall?[['r','تسميع ('+c.recall.length+')']]:[]),['s','English summary']];
 $('#main').innerHTML=`<article class="chap"><div class="crumb">${s.name} · ${s.code}</div><h1>${esc(c.t)}</h1><p class="en">${esc(c.en||'')}</p>
 <div class="src">${c.src||''}</div>
 <div class="tabs">${T.map(([k,n])=>`<button data-t="${k}" class="${k==tab?'on':''}">${n}</button>`).join('')}</div>
 <div id="pane"></div>
 <div class="nextprev">${pv?`<a href="#${sid}-${pv[0]}">→ ${esc(pv[1])}</a>`:'<span></span>'}<button class="mark ${done[key]?'on':''}" id="mk">${done[key]?'خلّصته ✓':'علّميه كمخلَّص'}</button>${nx?`<a href="#${sid}-${nx[0]}">${esc(nx[1])} ←</a>`:'<span></span>'}</div></article>`;
 const pane=$('#pane');
 const show=k=>{document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==k));
  if(k=='b')body(c,pane);
  if(k=='d'){pane.innerHTML=`<div class="defs"><input placeholder="ابحثي في مصطلحات هذا الفصل…" id="df"><div id="dl"></div></div>`;
   const r=f=>$('#dl').innerHTML=(c.defs||[]).filter(d=>!f||d.join(' ').toLowerCase().includes(f.toLowerCase())).map(d=>`<div class="def"><b>${esc(d[0])}</b>: ${esc(d[1])} ${d[2]?`<small>(${/^Lab/.test(d[2])?'':'سلايد '}${esc(d[2])})</small>`:''}</div>`).join('')||'<p>ما في نتيجة.</p>';
   r('');$('#df').oninput=e=>r(e.target.value);}
  if(k=='q')quiz(c,pane);
  if(k=='r')pane.innerHTML=`<div class="recall"><div class="box key"><b>طريقة التسميع</b>بعد ما تخلصين الشرح، سكري الصفحة وجاوبي كل سؤال من راسك، بصوت أو بكلمتين على ورقة. بعدين افتحي الجواب وقارني. اللي ما عرفتيه علّميه وارجعي له بكرة.</div>${c.recall.map((r,i)=>`<div class="rc"><b>${i+1}. ${esc(r[0])}</b><details><summary>شوفي الجواب</summary><p>${esc(r[1])}</p></details></div>`).join('')}</div>`;
  if(k=='s')pane.innerHTML=`<div class="sum">${c.sum||''}</div>`;
 };
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>show(b.dataset.t));
 $('#mk').onclick=()=>{done[key]=!done[key];save();chapter(sid,cid,document.querySelector('.tabs .on').dataset.t)};
 show(tab||'b');
}

function quiz(c,pane){
 let n=0,got=0;const Q=c.quiz||[];
 pane.innerHTML=`<p>اختاري الجواب، وبيطلع لك التصحيح مع السبب. الأسئلة من صياغتي 🔸 لكن أجوبتها من السلايدات.</p>`+Q.map((q,i)=>`<div class="q" data-i="${i}"><p>${i+1}. ${q[0]}</p>${q[1].map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')}<div class="why" hidden></div></div>`).join('')+`<div class="score" id="sc"></div><button class="mark" id="rq">أعيدي الاختبار</button>`;
 pane.querySelectorAll('.q').forEach(el=>{const q=Q[+el.dataset.i];
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(el.dataset.a)return;el.dataset.a=1;n++;const j=+b.dataset.j,ok=j==q[2];if(ok)got++;
   b.classList.add(ok?'ok':'no');el.querySelector(`[data-j="${q[2]}"]`).classList.add('ok');
   const w=el.querySelector('.why');w.hidden=false;w.innerHTML=(ok?'✅ صح. ':'❌ غلط. الجواب الصحيح مظلل بالأخضر. ')+q[3];
   $('#sc').textContent=`النتيجة: ${got} من ${n}`+(n==Q.length?` (${Math.round(got/Q.length*100)}%)`:'')})});
 $('#rq').onclick=()=>quiz(c,pane);
}

function search(f){
 f=f.trim().toLowerCase();if(!f)return route();
 const hits=[];for(const s of S)for(const c of Object.values(D[s.id]||{}))for(const d of c.defs||[])if(d.join(' ').toLowerCase().includes(f))hits.push([s,c,d]);
 setC('#3a3f8f');
 $('#main').innerHTML=`<h1>نتائج البحث عن "${esc(f)}"</h1>`+(hits.length?hits.map(([s,c,d])=>`<div class="hit"><b class="en-t">${esc(d[0])}</b>: ${esc(d[1])}<br><a href="#${s.id}-${c.id}" style="color:${s.c}">${s.name} · ${esc(c.t)}</a></div>`).join(''):'<p>ما لقيت المصطلح. جربي كلمة ثانية، بالإنجليزي أو بالعربي.</p>');
}

function route(){
 const h=location.hash.slice(1);const m=h.match(/^(sec|prog|is|web)-(.+)$/);
 if(m)chapter(m[1],m[2],'b');else home();
 window.scrollTo(0,0);$('#side').classList.remove('open');
}
window.addEventListener('hashchange',route);
$('#q').addEventListener('input',e=>search(e.target.value));
$('#menu').onclick=()=>$('#side').classList.toggle('open');
route();
}
