{
// صفحة تدريب أمن المعلومات: كل اختبار لوحده، واختبار تجريبي بوقت ساعتين من كل الأسئلة
const SETS=window.SECP||[];
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const L='ABCD';
const SCOPE='Chapters included : Chapter 3 to Chapter 10. (Chapter 1 and 2 are not included)\nLab activities included :  Lab Activity 6 (Encryption), Lab Activity 9(Phishing),10(Firewall) 11  (Both parts of activity 11: Windows local policy and Back up)';
const EXAM_MIN=120,EXAM_N=60;
let timer=null;
const stop=()=>{if(timer){clearInterval(timer);timer=null}};
const total=()=>SETS.reduce((n,s)=>n+s.qs.length,0);

function home(){
 stop();
 $('#main').innerHTML=`<section class="hero"><h1>تدريب أمن المعلومات</h1><p>أسئلة اختبارات وكويزات سابقة لمادة CSSY1208، وأسئلة اللابات من دليل اللابات. الأجوبة من مفتاح كل ملف أو من الدليل. دخلت بس الأسئلة اللي موضوعها في نطاق فاينل خريف 2026، وجنب كل سؤال مرجعه في المحاضرات أو اللابات.</p></section>
 <div class="box key"><b>نطاق الفاينل</b><div class="scope">${esc(SCOPE)}</div></div>
 <div class="box sx"><b>اختبار تجريبي بوقت</b>${Math.min(EXAM_N,total())} سؤال عشوائي من الـ ${total()} سؤال تحت، تتغير كل مرة، ومعك ساعتين. تجاوب على الكل، وفي النهاية تشوف درجتك والصح والغلط.<p><a class="go" href="#exam">ابدأ الاختبار التجريبي</a></p></div>
 <h2>الاختبارات واحد واحد</h2>
 <div class="setl">${SETS.map(s=>`<a class="seti" href="#${s.id}"><span>${esc(s.title)}<br><small>${esc(s.lec)} · ${esc(s.src)}</small></span><b>${s.qs.length} سؤال</b></a>`).join('')}</div>`;
 scrollTo(0,0);
}

// يجهز سؤال: يخلط الخيارات ويحفظ مكان الجواب الصح
function prep(q,s){
 if(s.t=='card')return{k:'card',q:q.q,a:q.a,r:q.r,n:q.n,src:s.title};
 const o=shuf(q.o.map((x,i)=>({x,ok:q.a.includes(i)})));
 return{k:'mcq',q:q.q,o:o.map(p=>p.x),ok:o.map((p,i)=>p.ok?i:-1).filter(i=>i>=0),r:q.r,n:q.n,src:s.title};
}

function card(it,i,exam){
 const head=`<p class="kind">${exam?esc(it.src)+' · ':''}سؤال ${i+1}</p>${it.n?`<p class="note">${esc(it.n)}</p>`:''}<p class="qt">${esc(it.q)}</p>`;
 if(it.k=='mcq')return `<div class="q" data-i="${i}">${head}<div class="opts">${it.o.map((x,j)=>`<button type="button" data-j="${j}">${L[j]}) ${esc(x)}</button>`).join('')}</div><div class="fb"></div></div>`;
 return `<div class="q" data-i="${i}">${head}<button type="button" class="rev">أظهر الجواب</button><div class="fb"></div></div>`;
}

function run(id){
 stop();
 const exam=id=='exam',s=SETS.find(x=>x.id==id);
 if(!exam&&!s)return home();
 const Q=exam?shuf(SETS.flatMap(st=>st.qs.map(q=>prep(q,st)))).slice(0,EXAM_N):s.qs.map(q=>prep(q,s));
 const ans=new Array(Q.length).fill(null);let done=false;
 const title=exam?'الاختبار التجريبي':esc(s.title);
 $('#main').innerHTML=`<p class="crumb"><a href="#">تدريب أمن المعلومات</a> ‹ ${title}</p><h1>${title}</h1>
 ${exam?`<div class="box key"><b>طريقة الاختبار</b>عندك ساعتين لـ ${Q.length} سؤال. ما تشوف التصحيح إلا بعد ما تسلّم، أو لين يخلص الوقت. أسئلة "أظهر الجواب" تقيّم نفسك فيها بصدق.</div>`:`<p class="src">المصدر: ${esc(s.src)}</p>`}
 <div id="qs">${Q.map((it,i)=>card(it,i,exam)).join('')}</div>
 <div id="sc"><span id="score"></span>${exam?'<span id="clock"></span><button type="button" class="go" id="submit">سلّم الاختبار</button>':''}</div>
 <div class="end" id="end"></div>`;
 scrollTo(0,0);
 const show=()=>{
  const n=ans.filter(a=>a!=null).length,c=ans.filter(a=>a===true).length;
  $('#score').textContent=exam&&!done?`جاوبت ${n} من ${Q.length}`:`الدرجة: ${c} من ${Q.length}`;
 };
 const mark=(i)=>{
  const it=Q[i],box=document.querySelector(`.q[data-i="${i}"]`),fb=box.querySelector('.fb');
  if(it.k=='mcq'){
   box.querySelectorAll('.opts button').forEach((b,j)=>{b.disabled=true;if(it.ok.includes(j))b.classList.add('ok');else if(b.classList.contains('pick'))b.classList.add('no')});
   fb.innerHTML=`<div class="why">${ans[i]===true?'✓ صح':ans[i]===false?'✗ غلط':'ما جاوبت'}. الجواب: ${it.ok.map(j=>L[j]).join(' أو ')}<div class="ref">المرجع: ${esc(it.r)}</div></div>`;
  }else{
   fb.innerHTML=`<div class="ans">${esc(it.a)}</div><div class="ref">المرجع: ${esc(it.r)}</div>${ans[i]==null&&!done?'<div class="self"><button type="button" data-v="1">عرفته ✓</button><button type="button" data-v="0">ما عرفته ✗</button></div>':`<div class="why">${ans[i]===true?'✓ عرفته':ans[i]===false?'✗ ما عرفته':'ما جاوبت'}</div>`}`;
   box.querySelector('.rev')?.remove();
  }
 };
 $('#qs').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||done&&exam)return;
  const box=b.closest('.q'),i=+box.dataset.i,it=Q[i];
  if(b.dataset.j!=null&&ans[i]==null||b.dataset.j!=null&&exam){
   const j=+b.dataset.j;ans[i]=it.ok.includes(j);
   box.querySelectorAll('.opts button').forEach(x=>x.classList.remove('pick'));b.classList.add('pick');
   if(exam)b.style.borderColor='var(--ac)',box.querySelectorAll('.opts button').forEach(x=>{if(x!==b)x.style.borderColor=''});
   else mark(i);
  }else if(b.classList.contains('rev')){
   if(exam){box.querySelector('.fb').innerHTML=`<div class="ans">${esc(it.a)}</div><div class="self"><button type="button" data-v="1">عرفته ✓</button><button type="button" data-v="0">ما عرفته ✗</button></div>`;b.remove()}
   else mark(i);
  }else if(b.dataset.v!=null){
   ans[i]=b.dataset.v=='1';
   if(exam){box.querySelectorAll('.self button').forEach(x=>x.style.borderColor='');b.style.borderColor='var(--ac)'}
   else mark(i);
  }
  show();
  if(!exam&&ans.every(a=>a!=null))finish();
 });
 const finish=()=>{
  done=true;stop();
  if(exam){Q.forEach((_,i)=>mark(i));$('#submit')?.remove();$('#clock')&&($('#clock').textContent='')}
  show();
  const c=ans.filter(a=>a===true).length,p=Math.round(c*100/Q.length);
  $('#end').innerHTML=`<p class="score">النتيجة: ${c} من ${Q.length} (${p}%)</p><button type="button" class="go" id="again">أعد ${exam?'الاختبار':'المحاولة'}</button> <a class="go" href="#" style="background:var(--soft);color:var(--ink)">رجوع للقائمة</a>`;
  $('#again').onclick=()=>run(id);
  if(exam)$('#end').scrollIntoView({behavior:'smooth'});
 };
 if(exam){
  const end=Date.now()+EXAM_MIN*60000;
  const tick=()=>{const ms=end-Date.now();if(ms<=0){$('#clock').textContent='00:00:00';finish();return}
   const t=Math.ceil(ms/1000),h=Math.floor(t/3600),m=Math.floor(t%3600/60),sec=t%60;
   $('#clock').textContent=`⏱ ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`};
  tick();timer=setInterval(tick,1000);
  $('#submit').onclick=()=>{const left=ans.filter(a=>a==null).length;if(left&&!confirm(`باقي ${left} سؤال ما جاوبته. تبي تسلّم؟`))return;finish()};
 }
 show();
}

const route=()=>{const h=decodeURIComponent(location.hash.slice(1));if(!h)home();else run(h)};
addEventListener('hashchange',route);route();
}
