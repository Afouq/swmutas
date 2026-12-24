{
const S=[
 {id:'os',name:'Principles of Operating Systems',ar:'نظم التشغيل',code:'CSOP1207',exam:'2026-12-27',c:'#6b3fa0',note:'كل الفصول تدخل',ch:[],vid:{f:'v/os-ch4-9-v2.mp4',a:'فيديو شرح المادة',src:'فيديو شرح من سلايدات Chapter 4 لين Chapter 9، مدته ربع ساعة تقريبًا. من بداية Chapter 4 لين أول Chapter 6 الشرح بالصوت، والباقي الشرح مكتوب كابشن (CC) على الشاشة.'}},
 {id:'web',name:'Web Development I',ar:'تطوير الويب',code:'CSWD1103',exam:'2026-12-28',c:'#d0650a',note:'كل الشباتر تدخل',ch:[]},
 {id:'sec',name:'Introduction to Information Security',ar:'أمن المعلومات',code:'CSSY1208',exam:'2027-01-02',c:'#c8372d',note:'كل المحاضرات تدخل',ch:[]},
 {id:'is',name:'Fundamentals of Computing and Information Systems',ar:'أنظمة المعلومات',code:'CSCM1101',exam:'2027-01-10',c:'#0d7f7a',note:'كل الفصول تدخل',ch:[]},
 {id:'prog',name:'Introduction to Programming',ar:'البرمجة (Python)',code:'CSPG1205',exam:'2027-01-11',c:'#2456c9',note:'بدون الأجزاء المستثناة',ch:[]},
 {id:'pm',name:'Project Management and Acquisition',ar:'إدارة المشاريع',code:'CSPM3201',exam:'2026-12-29',c:'#0f6e3f',note:'كل المواضيع العشرة',ch:[]},
 {id:'db',name:'Introduction to Database',ar:'قواعد البيانات',code:'CSDB1102',exam:'2026-12-31',c:'#9c5a00',note:'كل الفصول السبعة',ch:[]},
 {id:'oo',name:'Object Oriented Analysis and Design',ar:'تحليل وتصميم كائني التوجه',code:'CSSE3102',exam:'2027-01-03',c:'#8a2f6b',note:'كل الفصول',ch:[]},
 {id:'ds',name:'Introduction to Data Science',ar:'مقدمة في علم البيانات',code:'CSDS3202',exam:'2027-01-05',c:'#0a7d8c',note:'كل الفصول العشرة',ch:[]},
 {id:'aw',name:'Advanced Web Technologies',ar:'تقنيات الويب المتقدمة',code:'CSSE3101',exam:'2027-01-10',c:'#1f6fb2',note:'كل الفصول الخمسة',ch:[]},
 {id:'ca',name:'Calculus 1',ar:'التفاضل والتكامل 1',code:'MATH1202',exam:'2027-01-03',c:'#b5541c',note:'كل الفصول الأربعة',ch:[]}
];
const nm=s=>`<span dir="ltr" class="cn">${s.code} ${s.name}${s.aka?` <small>(${s.aka})</small>`:''}</span>`;
// المواد اللي اختارها الطالب (بالكود). أول زيارة: ناخذها من جدول المذاكرة أو من اختباراتي في الصفحة الرئيسية
const CK='sum-courses';
let mine=(()=>{try{const v=JSON.parse(localStorage.getItem(CK)||'null');if(Array.isArray(v))return v}catch(e){}
 let c=[];try{const p=JSON.parse(localStorage.getItem('utas-plan')||'{}');if(Array.isArray(p.courses))c=p.courses}catch(e){}
 if(!c.length)try{c=[...new Set(JSON.parse(localStorage.getItem('utas-my-exams')||'[]').map(k=>String(k).split('|')[0]))]}catch(e){}
 c=c.filter(x=>S.some(s=>s.code==x));if(c.length)try{localStorage.setItem(CK,JSON.stringify(c))}catch(e){}return c})();
let showAll=false,picking=false;
const vis=()=>showAll||!mine.length?S:S.filter(s=>mine.includes(s.code));
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
let done={};try{done=JSON.parse(localStorage.getItem('done')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('done',JSON.stringify(done))}catch(e){}};
const has=(s,c)=>D[s]&&D[s][c];
const MOTI=['خطوة صغيرة كل يوم تفرق في النهاية.','الفهم أهم من الحفظ، والتسميع يثبّت الفهم.','فصل واحد اليوم أحسن من ولا شي.','الاستمرار أهم من السرعة.','التعب اليوم نتيجته تبان في الفاينل.','راحة قصيرة، وبعدها نكمل.','كل فصل ينتهي يقرّب النجاح.','اللي يسمّع لنفسه ما ينسى بسرعة.'];
const DONE_MSG=['ممتاز! فصل زيادة خلص 👏','أحسنتوا! كذا التقدم 💪','فصل ثاني انضاف للإنجاز ✨','عاش! نكمل على نفس الطريق 👏'];
function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.className='show';clearTimeout(toast.h);toast.h=setTimeout(()=>t.className='',3200)}
function toggle(s,key){const l=chs(s),n=l.length,before=l.filter(([id])=>done[s.id+'-'+id]).length;done[key]=!done[key];save();if(!done[key])return;
 const ok=before+1;if(n&&ok==n)toast('خلصت مادة '+s.name+' كاملة 🎉 الحين وقت التسميع والمراجعة.');else if(n&&before<n/2&&ok>=n/2)toast('وصلنا نص مادة '+s.name+' 💪 الباقي أسهل.');else toast(DONE_MSG[Math.floor(Math.random()*DONE_MSG.length)])}
const chs=s=>s.ch.length?s.ch:Object.values(D[s.id]||{}).filter(c=>c.t).map(c=>[c.id,c.en||c.t]);
const days=d=>{const t=new Date();t.setHours(0,0,0,0);const[y,m,dd]=d.split('-').map(Number);return Math.round((new Date(y,m-1,dd)-t)/864e5)};
const fmt=d=>{const[y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('ar-OM',{day:'numeric',month:'long',weekday:'long'})};

function side(cur){
 $('#side').innerHTML=(mine.length||showAll?'':'<p class="soon">اختاروا موادكم من الصفحة الأولى.</p>')+S.filter(s=>(mine.length||showAll)&&vis().includes(s)||cur&&cur.startsWith(s.id+'-')).map(s=>{const l=chs(s);
  return `<h4 style="color:${s.c}"><span dir="ltr">${s.code} ${s.name}${s.aka?` <small>(${s.aka})</small>`:""}</span></h4>`+(s.vid?`<div class="it"><a href="#${s.id}-video" class="${cur==s.id+'-video'?'on':''}">▶ ${s.vid.a}</a></div>`:'')+
  (l.length?l.map(([id,t])=>has(s.id,id)?`<div class="it"><button class="ck ${done[s.id+'-'+id]?'on':''}" data-ck="${s.id}|${id}" aria-pressed="${!!done[s.id+'-'+id]}" aria-label="خلصت ${esc(t)}" title="خلصته">${done[s.id+'-'+id]?'✓':''}</button><a href="#${s.id}-${id}" dir="ltr" class="${cur==s.id+'-'+id?'on':''}">${esc(t)}</a></div>`:`<div class="soon">${esc(t)} (قريبًا)</div>`).join(''):`<div class="soon">الشرح قيد الإضافة</div>`)}).join('');
}
function setC(c){document.documentElement.style.setProperty('--ac',c);}

const MYC=(()=>{try{const v=JSON.parse(localStorage.getItem('my-codes')||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}})();
const byPlan=(a,b)=>MYC.includes(b.code)-MYC.includes(a.code);
function picker(){
 return `<section class="pick"><h2>اختاروا موادكم</h2><p class="meta">الشروحات بتظهر للمواد اللي تختارونها بس. تقدرون تغيرون الاختيار أي وقت.</p>
 <div class="pk">${[...S].sort(byPlan).map(s=>`<label style="--c:${s.c}"><input type="checkbox" data-pk="${s.code}" ${mine.includes(s.code)||(!mine.length&&MYC.includes(s.code))?'checked':''}> <span>${nm(s)}<small>${s.ar}</small></span></label>`).join('')}</div>
 <p><button class="mark on" id="pkok">حفظ المواد</button>${mine.length?' <button class="mark" id="pkno">إلغاء</button>':''}</p></section>`;
}
function home(){
 setC('#1B3987');side('');
 const ask=picking||(!mine.length&&!showAll);
 const subs=[...vis()].sort((a,b)=>byPlan(a,b)||a.exam.localeCompare(b.exam));
 $('#main').innerHTML=`<section class="hero"><h1>كل اللي يدخل في الفاينل، فصل فصل</h1><p>شرح بالعربي من سلايدات المقررات نفسها، مع رقم السلايد بجانب كل فكرة. اللي ليس من السلايدات معلَّم بـ 🔸. لكل فصل: الشرح، المصطلحات، اختبار قصير، تسميع، وملخص بالإنجليزي.</p><p class="moti" id="moti">${MOTI[Math.floor(Math.random()*MOTI.length)]}</p></section>
 ${ask?picker():`<div class="pbar"><span>${showAll?'معروض كل المواد':'موادكم: '+mine.length}</span><button class="mark" id="pkch">تغيير المواد</button><button class="mark" id="pkall">${showAll?'عرض موادي بس':'عرض كل المواد'}</button></div>`}
 ${ask?'':`<div class="subs">${subs.map(s=>{const l=chs(s),n=l.length,ok=l.filter(([id])=>done[s.id+'-'+id]).length,first=l.find(([id])=>has(s.id,id));const dd=days(s.exam);
  return `<a class="sub" style="--c:${s.c}" href="${first?'#'+s.id+'-'+first[0]:'#home'}"><h3>${nm(s)}</h3><div class="meta">${s.ar} · ${s.note}</div><div class="big">${dd>0?dd+' '+(dd===2?'يومان':dd%100>=3&&dd%100<=10?'أيام':dd%100>=11?'يومًا':'يوم'):dd==0?'اليوم':'انتهى'}</div><div class="meta">الاختبار ${fmt(s.exam)}</div><div class="bar"><i style="width:${n?ok/n*100:0}%"></i></div><div class="meta">${n?`تم إنجاز ${ok} من ${n}`+(ok==n?' 🎉':''):'الشرح قيد الإضافة'}</div></a>`}).join('')}</div>`}
 ${ask&&!mine.length?`<p><button class="mark" id="pkall">${showAll?'عرض موادي بس':'عرض كل المواد'}</button></p>`:''}`;
 const ok=$('#pkok');if(ok)ok.onclick=()=>{mine=[...document.querySelectorAll('[data-pk]')].filter(x=>x.checked).map(x=>x.dataset.pk);try{localStorage.setItem(CK,JSON.stringify(mine))}catch(e){}picking=false;if(mine.length)showAll=false;home()};
 const no=$('#pkno');if(no)no.onclick=()=>{picking=false;home()};
 const ch=$('#pkch');if(ch)ch.onclick=()=>{picking=true;home()};
 const al=$('#pkall');if(al)al.onclick=()=>{showAll=!showAll;picking=false;home()};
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
 const s=S.find(x=>x.id==sid),c=has(sid,cid);if(!s||!c||!c.body)return home();
 setC(s.c);side(sid+'-'+cid);
 const l=chs(s).filter(([id])=>has(sid,id)),i=l.findIndex(([id])=>id==cid),pv=l[i-1],nx=l[i+1],key=sid+'-'+cid;
 const T=[['b','الشرح'],['d','المصطلحات ('+(c.defs||[]).length+')'],['q','اختبار قصير ('+(c.quiz||[]).length+')'],...(c.recall?[['r','تسميع ('+c.recall.length+')']]:[]),['s','English summary']];
 $('#main').innerHTML=`<article class="chap"><div class="crumb">${nm(s)} · ${s.ar}</div><h1 dir="ltr" style="text-align:right">${esc(c.en||c.t)}</h1>${c.en&&c.en!=c.t?`<p class="art">${esc(c.t)}</p>`:''}
 <div class="src">${c.src||''}</div>
 <div class="tabs">${T.map(([k,n])=>`<button data-t="${k}" class="${k==tab?'on':''}">${n}</button>`).join('')}</div>
 <div id="pane"></div>
 <div class="nextprev">${pv?`<a href="#${sid}-${pv[0]}">→ <span dir="ltr">${esc(pv[1])}</span></a>`:'<span></span>'}<button class="mark ${done[key]?'on':''}" id="mk" aria-pressed="${!!done[key]}">${done[key]?'✓ خلصته':'☐ خلصته؟'}</button>${nx?`<a href="#${sid}-${nx[0]}"><span dir="ltr">${esc(nx[1])}</span> ←</a>`:'<span></span>'}</div></article>`;
 const pane=$('#pane');
 const show=k=>{document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==k));
  if(k=='b')body(c,pane);
  if(k=='d'){pane.innerHTML=`<div class="defs"><input placeholder="بحث في مصطلحات هذا الفصل…" id="df"><div id="dl"></div></div>`;
   const r=f=>$('#dl').innerHTML=(c.defs||[]).filter(d=>!f||d.join(' ').toLowerCase().includes(f.toLowerCase())).map(d=>`<div class="def"><b>${esc(d[0])}</b>: ${esc(d[1])} ${d[2]?`<small>(${/^Lab/.test(d[2])?'':'سلايد '}${esc(d[2])})</small>`:''}</div>`).join('')||'<p>ما في نتيجة.</p>';
   r('');$('#df').oninput=e=>r(e.target.value);}
  if(k=='q')quiz(c,pane);
  if(k=='r')pane.innerHTML=`<div class="recall"><div class="box key"><b>طريقة التسميع</b>بعد ما تخلصون الشرح، سكروا الصفحة وجاوبوا كل سؤال من راسك، بصوت أو بكلمتين على ورقة. بعدين افتحوا الجواب وقارنوا. اللي ما عرفتوه علّموه وارجعوا له باكر.</div>${c.recall.map((r,i)=>`<div class="rc"><b>${i+1}. ${esc(r[0])}</b><details><summary>شوفوا الجواب</summary><p>${esc(r[1])}</p></details></div>`).join('')}</div>`;
  if(k=='s')pane.innerHTML=`<div class="sum">${c.sum||''}</div>`;
 };
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>show(b.dataset.t));
 $('#mk').onclick=()=>{toggle(s,key);chapter(sid,cid,document.querySelector('.tabs .on').dataset.t)};
 show(tab||'b');
}

function video(sid){
 const s=S.find(x=>x.id==sid);if(!s||!s.vid)return home();
 setC(s.c);side(sid+'-video');
 const f=chs(s).find(([id])=>has(sid,id));
 $('#main').innerHTML=`<article class="chap"><div class="crumb">${nm(s)} · ${s.ar}</div><h1 dir="ltr" style="text-align:right">${s.code} ${s.name}</h1><p class="art">${s.ar}: ${s.vid.a}</p>
 <div class="src">${s.vid.src}</div>
 <video controls preload="metadata" playsinline src="${s.vid.f}" style="display:block;width:100%;margin-top:14px;border-radius:12px;background:#000"></video>
 <div class="nextprev"><span></span><span></span>${f?`<a href="#${sid}-${f[0]}"><span dir="ltr">${esc(f[1])}</span> ←</a>`:'<span></span>'}</div></article>`;
}

function quiz(c,pane){
 let n=0,got=0;const Q=c.quiz||[];
 pane.innerHTML=`<p>اختاروا الجواب، وبيطلع لك التصحيح مع السبب. الأسئلة مكتوبة للتدريب 🔸 لكن أجوبتها من السلايدات.</p>`+Q.map((q,i)=>`<div class="q" data-i="${i}"><p>${i+1}. ${q[0]}</p>${q[1].map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')}<div class="why" hidden></div></div>`).join('')+`<div class="score" id="sc"></div><button class="mark" id="rq">إعادة الاختبار</button>`;
 pane.querySelectorAll('.q').forEach(el=>{const q=Q[+el.dataset.i];
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(el.dataset.a)return;el.dataset.a=1;n++;const j=+b.dataset.j,ok=j==q[2];if(ok)got++;
   b.classList.add(ok?'ok':'no');el.querySelector(`[data-j="${q[2]}"]`).classList.add('ok');
   const w=el.querySelector('.why');w.hidden=false;w.innerHTML=(ok?'✅ صح. ':'❌ غلط. الجواب الصحيح مظلل بالأخضر. ')+q[3];
   $('#sc').textContent=`النتيجة: ${got} من ${n}`+(n==Q.length?` (${Math.round(got/Q.length*100)}%)`:'')})});
 $('#rq').onclick=()=>quiz(c,pane);
}

function search(f){
 f=f.trim().toLowerCase();if(!f)return route();
 const subs=S.filter(s=>[s.code,s.name,s.aka||'',s.ar].join(' ').toLowerCase().includes(f));
 const hits=[];for(const s of vis())for(const c of Object.values(D[s.id]||{}))for(const d of c.defs||[])if(d.join(' ').toLowerCase().includes(f))hits.push([s,c,d]);
 setC('#1B3987');
 $('#main').innerHTML=`<h1>نتائج البحث عن "${esc(f)}"</h1>`+(subs.length?`<div class="hit"><b>مواد:</b> `+subs.map(s=>`<a href="#${s.id}-${(Object.keys(D[s.id]||{})[0])||''}" style="color:${s.c}" dir="ltr">${s.code} ${s.name}${s.aka?' ('+s.aka+')':''}</a>`).join(' · ')+'</div>':'')+(hits.length?hits.map(([s,c,d])=>`<div class="hit"><b class="en-t">${esc(d[0])}</b>: ${esc(d[1])}<br><a href="#${s.id}-${c.id}" style="color:${s.c}" dir="ltr">${s.code} · ${esc(c.en||c.t)}</a></div>`).join(''):subs.length?'':'<p>ما لقيت المصطلح. جربوا كلمة ثانية، بالإنجليزي أو بالعربي.</p>');
}

function route(keep){
 const h=location.hash.slice(1);const m=h.match(/^(os|sec|prog|is|web|pm|db|oo|ds|aw|ca)-(.+)$/);
 if(m&&m[2]=='video')video(m[1]);else if(m)chapter(m[1],m[2],'b');else home();
 if(!keep){window.scrollTo(0,0);$('#side').classList.remove('open')}
}
window.addEventListener('hashchange',route);
$('#q').addEventListener('input',e=>search(e.target.value));
$('#menu').onclick=()=>$('#side').classList.toggle('open');
$('#side').addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(!b)return;const[sid,id]=b.dataset.ck.split('|');toggle(S.find(x=>x.id==sid),sid+'-'+id);const h=location.hash.slice(1);if(h==sid+'-'+id||!/^(os|sec|prog|is|web|pm|db|oo|ds|aw|ca)-/.test(h))route(true);else side(h)});
route();
}
