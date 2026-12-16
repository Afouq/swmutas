reg('aw',{id:'c4',t:'Chapter 4: Props, Hooks, Axios and React Router',en:'Chapter 4: Props, Hooks, Axios and React Router',
src:'المصدر: سلايدات المادة، Chapter 4 (React 2). لقطات نتائج المتصفح ما وصلت كنص.',
body:`
<div class="box key"><b>خريطة الفصل</b>Props ← Hooks وقواعدها ← useState و controlled inputs ← useEffect ← Conditional rendering ← Axios (GET و POST) ← React Router (Routes و Link و params و useNavigate).<br>أهم شي: <b>useState</b> و <b>useEffect مع الـ dependency array</b> و <b>إعداد الـ Router</b>.</div>

<h2>4.1 Props <span class="sl">4.1</span></h2>
<p><b>Props</b> = بيانات يرسلها الـ parent للـ child كأنها attributes. الـ child يستقبلها كـ object اسمه props، وهي <b>للقراءة بس</b> (read-only).</p>
<pre><code>// Parent
&lt;Student name="Sara" course="Web" /&gt;

// Child: طريقة 1
function Student(props) {
  return &lt;p&gt;{props.name} - {props.course}&lt;/p&gt;;
}
// Child: طريقة 2 (destructuring)
function Student({ name, course }) {
  return &lt;p&gt;{name} - {course}&lt;/p&gt;;
}</code></pre>
<div class="box warn"><b>ملاحظة على السلايد</b>سلايد "Receive prop using Destructuring" فعليًا يستخدم <code>props.name</code>، وهذا مب destructuring. الـ destructuring الحقيقي هو الطريقة 2 فوق: <code>function Student({ name, course })</code>.</div>

<h2>4.2 Hooks <span class="sl">4.2</span></h2>
<p><b>Hooks</b> = دوال تبدأ بـ use تخلي الـ function component يحفظ state ويسوي side effects. قواعدها الثلاث:</p>
<ol><li>تنادونها <b>بس داخل function components</b> (أو custom hooks)، مب في دوال عادية.</li>
<li>تنادونها <b>في أعلى الـ component</b>، مب داخل if أو loop أو دالة متداخلة.</li>
<li>لازم تستوردونها: <code>import { useState, useEffect } from "react";</code></li></ol>

<h2>4.3 useState <span class="sl">4.3</span></h2>
<pre><code>const [count, setCount] = useState(0);   // [القيمة، دالة التغيير] = useState(القيمة الأولى)</code></pre>
<p>الخطوات الأربع: (1) import (2) تعريف الـ state بقيمة أولى (3) عرضها في JSX (4) تغييرها بدالة set، و React يعيد الرسم.</p>
<pre><code>function Counter() {
  const [count, setCount] = useState(0);
  return &lt;button onClick={() =&gt; setCount(count + 1)}&gt;Clicked {count}&lt;/button&gt;;
}</code></pre>
<h3>Controlled inputs</h3>
<p>الحقل يكون <b>controlled</b> لما قيمته تجي من الـ state وتتغير بـ onChange:</p>
<pre><code>const [name, setName] = useState("");
const [age, setAge] = useState(0);
const [agree, setAgree] = useState(false);
const [plan, setPlan] = useState("basic");

&lt;input value={name} onChange={e =&gt; setName(e.target.value)} /&gt;
&lt;input type="number" value={age} onChange={e =&gt; setAge(Number(e.target.value))} /&gt;
&lt;input type="checkbox" checked={agree} onChange={e =&gt; setAgree(e.target.checked)} /&gt;
&lt;input type="radio" value="basic" checked={plan === "basic"} onChange={e =&gt; setPlan(e.target.value)} /&gt;</code></pre>
<div class="box warn"><b>أخطاء مشهورة</b>
<ul><li><code>e.target.value</code> دائمًا <b>نص</b> حتى في input رقم، فاستخدموا <code>Number()</code> قبل الجمع (وإلا "5" + 1 = "51").</li>
<li>الـ checkbox يستخدم <b>checked</b> مب value.</li>
<li>لا تعدلون الـ state مباشرة (<code>count = 5</code> ما يعيد الرسم). استخدموا setCount.</li>
<li>لا تنادون setCount مباشرة في جسم الـ component (loop لا نهائي).</li></ul></div>

<h2>4.4 useEffect <span class="sl">4.4</span></h2>
<pre><code>useEffect(() =&gt; {
  // الكود (side effect): جلب بيانات، timer، تغيير العنوان...
  return () =&gt; { /* cleanup اختياري */ };
}, [deps]);</code></pre>
<table class="stack"><tr><th>الـ dependency array</th><th>متى يشتغل</th></tr>
<tr><td>بدون مصفوفة</td><td>بعد <b>كل</b> render</td></tr>
<tr><td><code>[]</code> فاضية</td><td><b>مرة وحدة</b> بعد أول render (mount)</td></tr>
<tr><td><code>[count]</code></td><td>أول مرة، وكل ما تتغير count</td></tr></table>
<pre><code>const [count, setCount] = useState(0);
useEffect(() =&gt; {
  setTimeout(() =&gt; setCount(c =&gt; c + 1), 1000);
}, []);       // يشتغل مرة وحدة ← count يصير 1</code></pre>
<div class="box warn"><b>ملاحظة على السلايد</b>السلايد يقول إن useEffect "runs every render" في مثال فيه <code>[]</code>. هذا غلط: مع <code>[]</code> يشتغل مرة وحدة بعد الـ mount، فالمثال يعرض 1. (في وضع التطوير مع StrictMode ممكن يشتغل مرتين ويطلع 2، بس هذا في التطوير بس.) لو تبون يشتغل كل render شيلوا المصفوفة.</div>

<h2>4.5 Conditional rendering <span class="sl">4.5</span></h2>
<pre><code>// if قبل return
if (!loggedIn) return &lt;Login /&gt;;

// && : يعرض لو الشرط صح
{hasMsg &amp;&amp; &lt;p&gt;You have messages&lt;/p&gt;}

// ternary: واحد من اثنين
{mark &gt; 67 ? &lt;h1&gt;Passed&lt;/h1&gt; : &lt;h1&gt;Failed&lt;/h1&gt;}</code></pre>
<div class="box warn"><b>ملاحظة على السلايد</b>مكتوب <code>mark&gt;670 ? return &lt;h1&gt;.. : return ..</code>. ما ينفع تحطون return داخل ternary. الصح: <code>return mark &gt; 67 ? &lt;h1&gt;Passed&lt;/h1&gt; : &lt;h1&gt;Failed&lt;/h1&gt;;</code>. والرقم 670 غالبًا خطأ مطبعي.</div>

<h2>4.6 Axios <span class="sl">4.6</span></h2>
<p><b>Axios</b> = مكتبة لطلبات HTTP من المتصفح. مميزاتها: تحول الرد لـ JSON تلقائي، تدعم Promises، تتعامل مع الأخطاء بسهولة، وتشتغل على المتصفح و Node.</p>
<pre><code>npm install axios</code></pre>
<pre><code>import axios from "axios";
function Users() {
  const [users, setUsers] = useState([]);
  useEffect(() =&gt; {
    axios.get("https://api.example.com/users")
      .then(res =&gt; setUsers(res.data))
      .catch(err =&gt; console.log(err));
  }, []);                                  // مرة وحدة
  return (
    &lt;table className="table"&gt;
      &lt;tbody&gt;
        {users.map(u =&gt; &lt;tr key={u.id}&gt;&lt;td&gt;{u.name}&lt;/td&gt;&lt;/tr&gt;)}
      &lt;/tbody&gt;
    &lt;/table&gt;
  );
}

// POST
axios.post(url, { name: "Sara", course: "Web" })
  .then(res =&gt; console.log(res.data));</code></pre>
<p>السلايد يستخدم <code>JSON.stringify</code> مع POST. Axios يحول الـ object لـ JSON بروحه، بس لو مررتوا نص JSON لازم header نوعه application/json.</p>
<div class="box warn"><b>ملاحظة على السلايد</b>مثال GET ناقصه وسم <code>&lt;table&gt;</code> الافتتاحي.</div>

<h2>4.7 React Router <span class="sl">4.7</span></h2>
<pre><code>npm i react-router-dom</code></pre>
<pre><code>import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
function App() {
  return (
    &lt;Router&gt;
      &lt;nav&gt;&lt;Link to="/"&gt;Home&lt;/Link&gt; | &lt;Link to="/about"&gt;About&lt;/Link&gt;&lt;/nav&gt;
      &lt;Routes&gt;
        &lt;Route path="/" element={&lt;Home /&gt;} /&gt;
        &lt;Route path="/about" element={&lt;About /&gt;} /&gt;
        &lt;Route path="/profile/:username" element={&lt;Profile /&gt;} /&gt;
        &lt;Route path="*" element={&lt;Error /&gt;} /&gt;
      &lt;/Routes&gt;
    &lt;/Router&gt;
  );
}</code></pre>
<ul><li><b>Link</b> بدل <code>&lt;a href&gt;</code>: ينقل بدون ما يعيد تحميل الصفحة.</li>
<li><b>path="*"</b>: أي رابط ما له route يروح لصفحة Error (404).</li>
<li><b>:username</b> = باراميتر، نقراه بـ <code>const { username } = useParams();</code></li></ul>
<h3>useNavigate و الأدوات الثانية</h3>
<pre><code>const navigate = useNavigate();
navigate("/dashboard");                              // انتقال بالكود
navigate("/login", { replace: true });               // ما يخلي الصفحة الحالية في السجل
navigate("/profile", { state: { from: "home" } });   // يرسل بيانات
const location = useLocation();  location.state      // نقرا البيانات</code></pre>
<p>الطريقة الثانية للإعداد: <code>createBrowserRouter</code> مع <code>createRoutesFromElements</code> و <code>RouterProvider</code>، و <b>Outlet</b> يحدد وين تنعرض الصفحات الداخلية (nested routes) داخل layout.</p>
`,
defs:[
['Props','Read-only data passed from parent to child component as attributes.','4.1'],
['Hook','A function starting with use that adds state or effects to function components.','4.2'],
['useState','Hook returning [value, setter] for component state.','4.3'],
['Controlled input','An input whose value comes from state and updates via onChange.','4.3'],
['e.target.value','The input value; always a string, convert with Number() for numbers.','4.3'],
['useEffect','Hook for side effects: useEffect(setup, dependencies).','4.4'],
['Dependency array','Controls when useEffect runs: none = every render, [] = once after mount, [x] = when x changes.','4.4'],
['Conditional rendering','Showing JSX based on conditions using if, && or the ternary operator.','4.5'],
['Axios','Promise-based HTTP client for GET/POST requests with automatic JSON handling.','4.6'],
['React Router','Library for client-side routing between pages without reloading.','4.7'],
['Link','Router component for navigation without page reload.','4.7'],
['path="*"','Catch-all route for unmatched URLs (404 page).','4.7'],
['useParams','Hook to read URL parameters like :username.','4.7'],
['useNavigate','Hook to navigate in code: navigate(to, {replace, state}).','4.7'],
['useLocation','Hook to read the current location, including state.','4.7'],
['Outlet','Placeholder where nested child routes render inside a layout.','4.7']],
quiz:[
['Props are:',['Editable by the child','Read-only data from parent to child','Global variables','Only strings'],1,'read-only.'],
['Which is real props destructuring?',['function S(props){props.name}','function S({ name }){ name }','function S(name){}','props => {name}'],1,'بين { } في الباراميتر.'],
['Where must hooks be called?',['Inside loops','At the top level of a function component','Inside if statements','In regular JS functions'],1,'أعلى الـ component.'],
['const [a, setA] = useState(5); the initial value of a is:',['undefined','0','5','setA'],2,'5.'],
['What does e.target.value return for <input type="number">?',['A number','A string','A boolean','null'],1,'نص دائمًا.'],
['For a checkbox you read:',['e.target.value','e.target.checked','e.checked','e.value'],1,'checked.'],
['useEffect with [] runs:',['Every render','Once after mount','Never','Only on unmount'],1,'مرة وحدة.'],
['useEffect with no array runs:',['Once','Every render','Never','On click'],1,'كل render.'],
['useEffect with [count] runs:',['Only once','On mount and whenever count changes','Never','Only on unmount'],1,'لما count تتغير.'],
['{isAdmin && <Panel />} renders Panel when:',['isAdmin is false','isAdmin is true','always','never'],1,'&& يعرض لو صح.'],
['Valid conditional return:',['return mark>67 ? <h1>P</h1> : <h1>F</h1>','mark>67 ? return <h1>P</h1> : return <h1>F</h1>','if mark>67 return <h1>P</h1>','return (mark>67) ?? <h1>P</h1>'],0,'لا return داخل ternary.'],
['Command to install Axios:',['npm install axios','npm i fetch','import axios','npm axios'],0,'npm install axios.'],
['Where do you usually call axios.get to load data once?',['In the render body','Inside useEffect with []','Inside onChange','In index.html'],1,'useEffect مع [].'],
['In axios .then(res => ...), the data is in:',['res.body','res.data','res.json','res.value'],1,'res.data.'],
['Command to install React Router:',['npm i react-router-dom','npm i router','npm i react-routes','npm i navigate'],0,'react-router-dom.'],
['Which component navigates without page reload?',['<a>','<Link>','<Route>','<Nav>'],1,'Link.'],
['path="*" is used for:',['Home page','Unmatched URLs (404)','Admin','All pages at once'],1,'404.'],
['How do you read :username from /profile/:username?',['useState','useParams','useEffect','props.username always'],1,'useParams.'],
['navigate("/login", { replace: true }) means:',['Opens a new tab','Replaces the current history entry','Reloads','Sends state'],1,'ما يخلي الصفحة في السجل.'],
['Which renders nested routes inside a layout?',['Link','Outlet','Routes','useLocation'],1,'Outlet.']],
recall:[
['وش هي props وكيف تستقبلونها؟','بيانات من الأب للابن، read-only، props.x أو destructuring ({ x }).'],
['قواعد الـ hooks؟','داخل function component، في الأعلى مب داخل if أو loop، ونستوردها.'],
['خطوات useState الأربع؟','import، تعريف بقيمة أولى، عرض، تغيير بـ set.'],
['وش هو controlled input؟','قيمته من الـ state وتتغير بـ onChange.'],
['ليش نستخدم Number() مع input رقم؟','لأن e.target.value نص دائمًا.'],
['متى يشتغل useEffect حسب المصفوفة؟','بدون: كل render. []: مرة وحدة. [x]: لما x تتغير.'],
['ثلاث طرق للـ conditional rendering؟','if قبل return، &&، ternary.'],
['كيف تجيبون بيانات بـ Axios مرة وحدة؟','axios.get داخل useEffect مع []، ثم setState(res.data).'],
['مكونات React Router الأساسية؟','BrowserRouter، Routes، Route، Link.'],
['وش يسوي useNavigate؟','انتقال بالكود، مع replace و state.']],
sum:`<ul>
<li>Props pass read-only data from parent to child; receive with props.x or destructuring ({ x }).</li>
<li>Hooks: call only in function components, at the top level, and import them from react.</li>
<li>useState returns [value, setter]. Controlled inputs use value/checked + onChange; e.target.value is a string (use Number()); never mutate state directly.</li>
<li>useEffect(setup, deps): no array runs every render, [] runs once after mount, [x] runs when x changes; may return a cleanup.</li>
<li>Conditional rendering with if, && and ternary (no return inside a ternary).</li>
<li>Axios: npm install axios; GET in useEffect with .then/.catch and res.data; POST sends an object as JSON.</li>
<li>React Router: npm i react-router-dom; BrowserRouter, Routes, Route, Link; path "*" for 404; :param with useParams; useNavigate(to, {replace, state}); useLocation; createBrowserRouter, RouterProvider and Outlet for nested routes.</li></ul>`});
