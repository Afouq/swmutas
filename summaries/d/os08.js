reg('os',{id:'c8',t:'Chapter 8: Windows Server Programming',en:'Chapter 8: Windows Server Programming',
src:'المصدر: سلايدات Chapter 8 (16 سلايد) من ملف Chapter 8 - Windows Server Programming V2. السلايدات كلها نص وجداول (ما فيها رسومات مخفية). أضفت شرح قصير لـ Server Manager وللابات من عندي لأن السلايدات ما فصلتهم، ونبهت إن Windows Server 2025 أحدث من 2022 اللي في سلايد 7.',
body:`
<div class="box key"><b>خريطة الفصل</b> <span class="sl">سلايد 2 و3</span>
فصل قصير ونظري: <b>8.1</b> مقدمة عن Windows Server وليش نحتاجه ← <b>8.2</b> استخداماته ← <b>8.3</b> تطور الإصدارات من 1993 لين 2022 ← <b>8.4</b> الـ editions الثلاث (Datacenter, Standard, Essentials) وإيش يدعم كل واحد ← <b>8.5</b> الفرق بين Windows Server و Windows العادي ← <b>8.6</b> مميزات Windows Server، وبعدين اللابات.<br>
<b>Objectives</b> <span class="sl">سلايد 2</span>: 1) تفهمون <b>Windows Server Manager</b>. 2) تتعرفون على الـ <b>editions</b> المختلفة. 3) تستكشفون الـ <b>key features</b>.<br>
الأسئلة في هذا الفصل غالبا حفظ ومقارنة: أي edition للشركات الصغيرة؟ كم مستخدم يدعم Essentials؟ إيش الفرق بين Server و Desktop؟ ركزوا على الجداول.</div>

<h1>الجزء 8.1: مقدمة عن Windows Server</h1>
<h2>1. إيش هو Windows Server؟ <span class="sl">سلايد 4</span></h2>
<ul><li><b>Windows Server</b> = <b>server operating system</b> من شركة <b>Microsoft</b>.</li>
<li>يستخدم عشان يدير (manage) الـ <b>servers والشبكات والبيانات والتطبيقات</b>.</li>
<li>مصمم لبيئات <b>الشركات والمؤسسات (business and enterprise)</b>.</li>
<li>يخلي الأجهزة <b>تتواصل وتتشارك الموارد (share resources)</b> عبر الشبكة.</li></ul>
<div class="box ex"><b>مثال من الحياة 🔸</b>لما تدخلون أي جهاز في لاب الجامعة بنفس اسم المستخدم والباسوورد، وتلقون ملفاتكم وصلاحياتكم نفسها، هذا لأن فيه server في الخلفية (غالبا Windows Server) يدير كل الحسابات والأجهزة من مكان واحد.</div>

<h2>2. ليش نحتاج Windows Server؟ <span class="sl">سلايد 5</span></h2>
<table class="stack"><thead><tr><th>السبب</th><th>الشرح</th></tr></thead><tbody>
<tr><td>Manage users and devices</td><td>إدارة المستخدمين والأجهزة (مين يدخل، وعلى أي جهاز)</td></tr>
<tr><td>Store and control data and files</td><td>تخزين الملفات والتحكم فيها في مكان مركزي</td></tr>
<tr><td>Host websites and applications</td><td>استضافة المواقع والتطبيقات</td></tr>
<tr><td>Secure and centralized management</td><td>إدارة <b>آمنة ومركزية</b> من مكان واحد</td></tr>
<tr><td>Suitable for small, medium, and large organizations</td><td>يناسب المؤسسات الصغيرة والمتوسطة والكبيرة</td></tr></tbody></table>

<h1>الجزء 8.2: استخدامات Windows Server</h1>
<h2>3. الاستخدامات الخمسة وتطبيقاتها <span class="sl">سلايد 6</span></h2>
<table class="stack"><thead><tr><th>الاستخدام</th><th>التطبيقات (Applications)</th></tr></thead><tbody>
<tr><td><b>Web and application hosting</b></td><td><b>IIS (Internet Information Services)</b>، تطبيقات ويب <b>ASP.NET</b>، مواقع الشركات، بوابات المدارس والكليات (portals)</td></tr>
<tr><td><b>File and storage services</b></td><td><b>Windows File Server</b>، مجلدات مشتركة (shared folders) مثل Documents و Reports و Projects</td></tr>
<tr><td><b>Network management</b></td><td><b>Active Directory (AD)</b>، <b>Domain Controller</b>، نظام تسجيل دخول المستخدمين والـ authentication</td></tr>
<tr><td><b>Virtual desktop infrastructures</b></td><td><b>Remote Desktop Services (RDS)</b>، أجهزة افتراضية (virtual desktops) للموظفين أو الطلاب، الدخول على virtual PC عن طريق الـ cloud</td></tr>
<tr><td><b>Enterprise communication systems</b></td><td><b>Microsoft Exchange Server</b> (الإيميل)، <b>Microsoft Teams</b> (مع دعم server)</td></tr></tbody></table>
<div class="box ex"><b>معاني المصطلحات بسرعة 🔸</b>
<ul><li><b>IIS</b>: الـ web server حق مايكروسوفت، يعرض صفحات المواقع للمتصفح.</li>
<li><b>ASP.NET</b>: تقنية من مايكروسوفت لبرمجة تطبيقات الويب، تشتغل على IIS.</li>
<li><b>Active Directory (AD)</b>: قاعدة بيانات مركزية فيها كل المستخدمين والأجهزة والمجموعات وصلاحياتهم.</li>
<li><b>Domain Controller</b>: الـ server اللي شغال عليه AD، ويتحقق من اسم المستخدم والباسوورد لما أحد يسجل دخول (authentication).</li>
<li><b>RDS</b>: يخلي المستخدم يفتح سطح مكتب (desktop) شغال على الـ server من جهاز ثاني.</li>
<li><b>Exchange Server</b>: سيرفر الإيميل والتقويم حق مايكروسوفت.</li></ul></div>
<div class="box warn"><b>سؤال متوقع 🔸</b>"تبون نظام تسجيل دخول موحد لكل موظفين الشركة" = <b>Network management</b> (Active Directory و Domain Controller). "تبون تستضيفون موقع الكلية" = <b>Web hosting</b> (IIS). "تبون الطلاب يفتحون جهاز افتراضي من البيت" = <b>Virtual desktop infrastructure</b> (RDS). "إيميل الشركة" = <b>Exchange</b>.</div>

<h1>الجزء 8.3: تطور Windows Server</h1>
<h2>4. الإصدارات عبر السنين <span class="sl">سلايد 7</span></h2>
<ul><li>البداية كانت <b>Windows NT Advanced Server</b> سنة <b>1993</b>.</li>
<li>أهم الإصدارات حسب السلايد: <b>Windows Server 2003</b>، <b>2008</b>، <b>2016</b>، <b>2019</b>.</li>
<li>والسلايد يقول <b>Windows Server 2022</b> هو آخر إصدار (latest version).</li></ul>
<div class="box key"><b>خط زمني للحفظ</b>1993 NT Advanced Server ← 2003 ← 2008 ← 2016 ← 2019 ← <b>2022</b> (آخر واحد حسب السلايد).</div>
<div class="box warn"><b>ملاحظة على سلايد 7 ⚠️</b>السلايد كاتب إن 2022 هو آخر إصدار. في الواقع مايكروسوفت أصدرت <b>Windows Server 2025</b> في نوفمبر 2024. وفيه إصدارات بين اللي في السلايد ما انذكرت مثل Windows 2000 Server و Windows Server 2012. في الامتحان جاوبوا حسب السلايد (2022)، بس اعرفوا إن فيه أحدث منه.</div>

<h1>الجزء 8.4: Windows Server Editions</h1>
<h2>5. ليش فيه أكثر من edition؟ <span class="sl">سلايد 8</span></h2>
<p>الـ servers لها استخدامات وايد، من الشركات الصغيرة لين الشركات العالمية (international corporations)، وبدأت تدخل حتى البيوت والمكاتب. وبما إن <b>"one size does not fit all"</b> (مقاس واحد ما يناسب الكل)، لازم يكون فيه أنواع مختلفة من server operating systems.</p>
<div class="box ex"><b>مثال من الحياة 🔸</b>مثل باقات الجوال: باقة صغيرة لشخص يستخدم الواتساب بس، وباقة كبيرة لشركة فيها مئات الموظفين. نفس الشبكة، بس كل باقة لها حدود وسعر مختلف.</div>

<h2>6. الـ Editions الثلاث الرئيسية <span class="sl">سلايد 9</span></h2>
<table class="stack"><thead><tr><th>Edition</th><th>يستخدم في</th></tr></thead><tbody>
<tr><td><b>Datacenter</b></td><td>بيئات <b>highly virtualized</b> (فيها أجهزة افتراضية وايد)، ومناسب لـ <b>data centers الكبيرة</b></td></tr>
<tr><td><b>Standard</b></td><td>أنظمة <b>physical</b> (أجهزة حقيقية) أو <b>lightly virtualized</b> (أجهزة افتراضية قليلة)</td></tr>
<tr><td><b>Essentials</b></td><td>يدعم لين <b>25 users و 50 devices</b>، ومثالي لـ <b>الشركات الصغيرة (small businesses)</b></td></tr></tbody></table>

<h2>7. تفاصيل كل Edition في Windows Server 2016 <span class="sl">سلايد 10 إلى 12</span></h2>
<table class="stack"><thead><tr><th>الميزة</th><th>Datacenter <span class="sl">10</span></th><th>Standard <span class="sl">11</span></th><th>Essentials <span class="sl">12</span></th></tr></thead><tbody>
<tr><td>المستخدمين (users)</td><td><b>Unlimited</b> (الترخيص على حسب الـ server cores)</td><td>محدود بعدد <b>user licenses</b></td><td><b>25 users</b></td></tr>
<tr><td>CPU sockets</td><td>لين <b>64</b></td><td><b>64</b> كحد أقصى</td><td><b>2</b></td></tr>
<tr><td>اتصالات مشاركة الملفات عبر SMB</td><td>لين <b>16.8 million</b></td><td>(ما ذكرها السلايد)</td><td><b>16.8 million</b></td></tr>
<tr><td>Containers</td><td><b>بدون حد</b> لعدد Windows Server containers و Hyper-V containers</td><td>(ما ذكرها السلايد)</td><td>(ما ذكرها السلايد)</td></tr>
<tr><td>Remote / Desktop connections</td><td>(ما ذكرها السلايد)</td><td><b>Unlimited</b> desktop connections</td><td><b>50</b> Remote Desktop connections</td></tr>
<tr><td>ميزات ثانية</td><td>-</td><td>يدعم الانضمام لـ <b>domains مختلفة</b></td><td><b>50</b> Routing and Remote Access connections</td></tr></tbody></table>
<div class="box ex"><b>معاني بسرعة 🔸</b><b>SMB (Server Message Block)</b> = البروتوكول اللي ويندوز يستخدمه لمشاركة الملفات والطابعات في الشبكة. <b>CPU socket</b> = مكان تركيب المعالج في اللوحة الأم (كل socket = معالج فيزيائي واحد). <b>Container</b> = بيئة معزولة خفيفة تشغل تطبيق، أخف من الـ virtual machine. <b>Hyper-V</b> = تقنية الـ virtualization حق مايكروسوفت.</div>
<div class="box key"><b>حفظ الأرقام 🔸</b>Essentials: <b>25</b> مستخدم، <b>50</b> جهاز، <b>2</b> sockets، <b>50</b> RDS، <b>50</b> RRAS. Datacenter و Standard: <b>64</b> socket. SMB: <b>16.8 million</b>. Datacenter: users و containers <b>unlimited</b>.</div>
<div class="box ex"><b>من عندنا (زيادة) 📘</b>الفرق العملي المشهور بين Standard و Datacenter في 2016 هو عدد الأجهزة الافتراضية المسموحة بالترخيص: Standard يسمح بـ <b>2</b> virtual machines، و Datacenter <b>بدون حد</b>. وعشان كذا Datacenter للبيئات highly virtualized.</div>

<h1>الجزء 8.5: Windows Server ضد Windows Desktop</h1>
<h2>8. جدول المقارنة <span class="sl">سلايد 13</span></h2>
<table class="stack"><thead><tr><th>Windows Server</th><th>Windows Desktop (مثل Windows 10/11)</th></tr></thead><tbody>
<tr><td>يستخدم لإدارة الـ servers (server management)</td><td>يستخدم للأجهزة الشخصية (personal computers)</td></tr>
<tr><td>يدير الشبكات والمستخدمين</td><td>يستخدمه مستخدم واحد (individual users)</td></tr>
<tr><td>يدعم تطبيقات المؤسسات (enterprise applications)</td><td>محدود بتطبيقات الـ desktop</td></tr>
<tr><td>مصمم يشتغل <b>24/7</b></td><td><b>ليس مصمم</b> للتشغيل المستمر</td></tr></tbody></table>
<div class="box ex"><b>مثال من الحياة 🔸</b>Windows Server مثل مولد الكهربا في المستشفى: شغال 24 ساعة ويخدم الكل. Windows Desktop مثل الشاحن حقكم: لكم أنتم بس، وتطفونه وقت ما تبون.</div>

<h1>الجزء 8.6: مميزات Windows Server</h1>
<h2>9. الـ Key Features <span class="sl">سلايد 14</span></h2>
<table class="stack"><thead><tr><th>Feature</th><th>المعنى</th></tr></thead><tbody>
<tr><td><b>Centralized user and resource management</b></td><td>إدارة المستخدمين والموارد من مكان واحد</td></tr>
<tr><td><b>High security and access control</b></td><td>حماية عالية وتحكم في مين يوصل لإيش</td></tr>
<tr><td><b>Supports virtualization</b></td><td>يشغل أجهزة افتراضية (مثلا بـ Hyper-V)</td></tr>
<tr><td><b>Scalable for business growth</b></td><td>يكبر مع كبر الشركة (scalable)</td></tr>
<tr><td><b>Reliable and stable</b></td><td>موثوق ومستقر للتشغيل المستمر</td></tr></tbody></table>
<div class="box ex"><b>من عندنا (زيادة): Windows Server Manager 📘</b>الهدف الأول في سلايد 2 هو فهم <b>Server Manager</b>، بس السلايدات ما شرحته. باختصار: هو <b>الأداة الرئيسية لإدارة السيرفر</b>، ويفتح تلقائيا لما تسجلون دخول. فيه <b>Dashboard</b> يعرض حالة السيرفر، وصفحة <b>Local Server</b> (اسم الجهاز، الـ IP، الـ firewall، التحديثات)، وأهم شي <b>Add Roles and Features</b> اللي منها تضيفون أدوار مثل AD DS أو IIS أو File Server، وقائمة <b>Tools</b> اللي تفتح أدوات مثل Computer Management و Disk Management. بتستخدمونه في اللابات.</div>

<h1>اللابات والمراجع</h1>
<h2>10. Chapter 8 Labs <span class="sl">سلايد 15</span></h2>
<p>ارجعوا للـ <b>lab manual</b> وسووا اللابات التالية باستخدام <b>Oracle VirtualBox</b>:</p>
<table class="stack"><thead><tr><th>Lab</th><th>المطلوب</th><th>الفكرة باختصار (من عندنا)</th></tr></thead><tbody>
<tr><td><b>8.1</b></td><td>Installing Windows Server (Datacenter Edition) 2016/2022</td><td>تسوون virtual machine جديد، تربطون ملف الـ ISO، تختارون Datacenter (Desktop Experience عشان تطلع الواجهة الرسومية)، وتحطون باسوورد للـ Administrator.</td></tr>
<tr><td><b>8.2</b></td><td>Installation of Windows 10 Client</td><td>virtual machine ثاني فيه Windows 10، وهذا بيكون الـ client.</td></tr>
<tr><td><b>8.3</b></td><td>Create a network environment between Windows client and server</td><td>تحطون الجهازين على نفس الشبكة في VirtualBox (مثلا Internal Network بنفس الاسم)، وتعطونهم IP ثابت من نفس الـ subnet، وتجربون الاتصال بـ ping.</td></tr>
<tr><td><b>8.4</b></td><td>Creating Hard disk partition &amp; schedule Backup</td><td>من <b>Disk Management</b> تسوون partition جديد (New Simple Volume) وتسوون له format، وبعدين تضيفون ميزة <b>Windows Server Backup</b> وتسوون <b>Backup Schedule</b>.</td></tr></tbody></table>
<div class="box sx"><b>مثال على Lab 8.3 (أرقام توضيحية من عندنا)</b>
<pre><code>Server  IP: 192.168.10.1   Subnet mask: 255.255.255.0
Client  IP: 192.168.10.2   Subnet mask: 255.255.255.0

C:\\&gt; ipconfig              (تتأكدون من الـ IP)
C:\\&gt; ping 192.168.10.1     (من الـ client للـ server)</code></pre>
لو الـ ping ما رد، غالبا الـ Windows Firewall مانع الـ ICMP Echo Request. فعلوا القاعدة <b>File and Printer Sharing (Echo Request - ICMPv4-In)</b> في الـ firewall. واعتمدوا خطوات الـ lab manual حقكم لأنها هي المطلوبة.</div>
<div class="box warn"><b>ربط مع الفصل 7 🔸</b>Lab 8.4 تطبيق لكلام الفصل 7: الـ <b>partitioning</b> والـ <b>logical formatting</b> (تسوية file system مثل NTFS) يسويهم الـ OS، وهذا بالضبط اللي تسوونه في Disk Management.</div>

<h2>11. المراجع <span class="sl">سلايد 16</span></h2>
<ul><li>Liquid Web: Best operating system for servers and web hosting.</li>
<li><b>Mastering Windows Server 2016</b> (Jordan Krause).</li>
<li><b>Hands on Microsoft Windows Server 2016</b> (Michael Palmer).</li></ul>
`,
defs:[
['Windows Server','A server operating system by Microsoft used to manage servers, networks, data and applications in business environments.','4'],
['Server operating system','An OS designed to provide services and shared resources to many users and devices over a network.','4'],
['Centralized management','Managing users, devices and resources from one place.','5, 14'],
['IIS','Internet Information Services: the Microsoft web server used for web and application hosting.','6'],
['ASP.NET','A Microsoft technology for building web applications hosted on IIS.','6'],
['Windows File Server','A file and storage service providing shared folders on the network.','6'],
['Active Directory (AD)','A central directory of users, computers and groups used for network management, login and authentication.','6'],
['Domain Controller','A server running Active Directory that authenticates users when they log in.','6'],
['Remote Desktop Services (RDS)','A virtual desktop infrastructure service giving users access to desktops running on the server.','6'],
['Exchange Server','Microsoft email server used for enterprise communication.','6'],
['Windows NT Advanced Server','The first Windows server product, released in 1993.','7'],
['Windows Server 2022','The latest version according to the slides (Windows Server 2025 was released in November 2024).','7'],
['Datacenter Edition','For highly virtualized environments and large data centers; unlimited users and containers, up to 64 CPU sockets.','9-10'],
['Standard Edition','For physical or lightly virtualized systems; users limited by licenses, 64 CPU sockets, can join different domains.','9, 11'],
['Essentials Edition','For small businesses; 25 users and 50 devices, 2 CPU sockets, 50 Remote Desktop connections.','9, 12'],
['SMB','Server Message Block: the Windows file and printer sharing protocol; up to 16.8 million connections.','10, 12'],
['CPU socket','A motherboard slot for one physical processor.','10-12'],
['Hyper-V','Microsoft virtualization technology; Hyper-V containers are unlimited in Datacenter.','10, 14'],
['Container','A lightweight isolated environment for running an application.','10'],
['Routing and Remote Access','A Windows Server service for routing and remote connections; 50 connections in Essentials.','12'],
['Windows Desktop','An OS for personal computers and individual users, not designed for continuous 24/7 use.','13'],
['24/7 operation','Running continuously all day every day, a design goal of Windows Server.','13'],
['Virtualization','Running several virtual machines on one physical server.','14'],
['Scalability','The ability to grow with the business.','14'],
['Server Manager','The main Windows Server console: dashboard, local server settings, Add Roles and Features, and tools.','2 (objective)'],
['Oracle VirtualBox','The virtualization software used to install Windows Server and a Windows 10 client in the labs.','15']],
quiz:[
['Windows Server is developed by:',['IBM','Oracle','Red Hat','Microsoft'],3,'سلايد 4.'],
['Which application is used for web hosting on Windows Server?',['Active Directory','Exchange Server','IIS','RDS'],2,'سلايد 6.'],
['Active Directory and Domain Controller belong to which use?',['Web hosting','Network management','Enterprise communication','File and storage services'],1,'سلايد 6.'],
['Remote Desktop Services (RDS) belongs to:',['Virtual desktop infrastructures','File and storage services','Web hosting','Network management'],0,'سلايد 6.'],
['Windows Server started with:',['Windows Server 2003','Windows NT Advanced Server (1993)','Windows 95','Windows Server 2008'],1,'سلايد 7.'],
['According to the slides, the latest Windows Server version is:',['2016','2019','2022','2008'],2,'سلايد 7 (في الواقع طلع 2025 في نوفمبر 2024).'],
['Which edition is used in highly virtualized environments?',['Essentials','Standard','Datacenter','Home'],2,'سلايد 9.'],
['Essentials Edition supports up to:',['25 users and 50 devices','50 users and 25 devices','Unlimited users','10 users'],0,'سلايد 9 و12.'],
['How many CPU sockets does Essentials 2016 support?',['64','2','16','Unlimited'],1,'سلايد 12.'],
['In Standard Edition, the number of users is limited by:',['Server cores','User licenses','CPU sockets','SMB connections'],1,'سلايد 11.'],
['Which statement describes Windows Server and not Windows Desktop?',['Used by individual users','Limited to desktop applications','Designed for 24/7 operation','Not designed for continuous use'],2,'سلايد 13.'],
['The labs in this chapter are done using:',['VMware Workstation only','Docker','Hyper-V Manager only','Oracle VirtualBox'],3,'سلايد 15.']],
sum:`<h3>Chapter 8: Windows Server Programming</h3><ul>
<li>Windows Server is Microsoft's server OS for managing servers, networks, data and applications in business environments, letting devices communicate and share resources.</li>
<li>We need it to manage users and devices, store and control files, host websites and apps, and provide secure, centralized management for organizations of any size.</li>
<li>Uses: web and application hosting (IIS, ASP.NET), file and storage services (File Server, shared folders), network management (Active Directory, Domain Controller, login/authentication), virtual desktop infrastructure (RDS), enterprise communication (Exchange, Teams).</li>
<li>Evolution: Windows NT Advanced Server (1993), then 2003, 2008, 2016, 2019 and 2022 (latest per the slides; Windows Server 2025 followed in November 2024).</li>
<li>Editions: Datacenter (highly virtualized, unlimited users and containers, 64 sockets), Standard (physical or lightly virtualized, users by license, 64 sockets, joins different domains), Essentials (small business, 25 users, 50 devices, 2 sockets, 50 RDS and 50 RRAS connections). SMB file sharing up to 16.8 million connections.</li>
<li>Server vs Desktop: server management, networks and users, enterprise apps and 24/7 operation versus personal use, desktop apps and no continuous use.</li>
<li>Features: centralized management, high security and access control, virtualization, scalability, reliability. Labs (VirtualBox): install Windows Server Datacenter, install a Windows 10 client, network them, create a partition and schedule a backup.</li></ul>`});
