en('sec','l09',`
<div class="box key"><b>Lecture map</b> <span class="sl">slide 3</span>
OS hardening, protecting against malware, software firewalls, and software development vulnerabilities: buffer overflows, race conditions, authentication, authorization and cryptographic attacks.</div>

<h2>1. Introduction <span class="sl">slide 4</span></h2>
<ul><li>One of the biggest areas of weakness is the <b>operating system</b> that hosts our data and applications (whether a computer, a router or a phone).</li>
<li>If we don't protect the operating system, we have no foundation for a strong security posture.</li>
<li>Just as important: make sure our <b>applications can't be misused</b>.</li></ul>

<h2>2. OS hardening <span class="sl">slide 5</span></h2>
<p>A key goal of hardening is to <b>reduce the number of ways</b> the system can be attacked. The total of those ways is called the <b>attack surface</b>.</p>
<div class="box ex"><b>Analogy 🔸</b>A house with 10 open doors and windows is easier to break into than a house with one door. Every extra program or service is one more door.</div>
<p>There are <b>6 main ways</b> to reduce the attack surface:</p>
<table class="stack"><thead><tr><th>#</th><th>Method</th><th>Slide</th></tr></thead><tbody>
<tr><td>1</td><td>Remove unnecessary software</td><td>6</td></tr>
<tr><td>2</td><td>Remove unnecessary services</td><td>7 and 8</td></tr>
<tr><td>3</td><td>Alter default accounts</td><td>9</td></tr>
<tr><td>4</td><td>Apply the principle of least privilege</td><td>10</td></tr>
<tr><td>5</td><td>Perform updates</td><td>11</td></tr>
<tr><td>6</td><td>Turn on logging and auditing</td><td>12</td></tr></tbody></table>
<div class="box ex"><b>Memory trick 🔸</b>"Software, Services, Accounts, Privilege, Updates, Logs".</div>
<h3>1) Remove unnecessary software <span class="sl">slide 6</span></h3>
<ul><li>Be careful when changing system settings, because some changes have unexpected side effects.</li><li>Every installed program <b>adds</b> to the attack surface.</li></ul>
<div class="box sx"><b>Slide example: a web server</b>Keep only the web server software, the libraries or interpreters it needs, and system administration and maintenance tools (backup, remote access). Remove software such as <b>Microsoft Office</b> or services such as <b>FTP</b>. There's no reason to install anything else if the machine is only a web server.</div>
<h3>2) Remove unnecessary services <span class="sl">slides 7 and 8</span></h3>
<p>In the same way, remove or disable non-essential services. Many systems ship with services running for information sharing, device discovery, time synchronisation, file transfer and more.</p>
<div class="box sx"><b>Slide 8 example: open ports on a machine</b>
<table class="stack"><thead><tr><th>Port</th><th>Service</th></tr></thead><tbody>
<tr><td>22</td><td><b>SSH</b>: secure remote access</td></tr>
<tr><td>53</td><td><b>DNS</b>: translates names into IP addresses</td></tr>
<tr><td>80</td><td><b>HTTP</b>: serves web content</td></tr>
<tr><td>443</td><td><b>HTTPS</b>: secure web pages using SSL and/or TLS</td></tr></tbody></table>
We use this information as a starting point to close unwanted services.</div>
<h3>3) Alter default accounts <span class="sl">slide 9</span></h3>
<ul><li>A common weakness: <b>well-known, standard</b> accounts such as the <b>guest</b> account and the <b>administrator</b> account.</li><li>Sometimes they have a known default password or <b>no password at all</b>.</li><li>Leaving them as they are is like leaving the door open for the attacker to walk in and make themselves at home.</li></ul>
<h3>4) Principle of least privilege <span class="sl">slide 10</span></h3>
<ul><li>Give any party only the <b>minimum privilege needed</b> to do their job.</li><li>Tasks in modern systems are split into those that need admin privileges and those that don't.</li><li>A normal user can read and write files and maybe run programs, but only in a limited part of the file system.</li><li>Letting ordinary users always work with admin privileges opens many security problems.</li></ul>
<div class="box ex"><b>Link</b>Same principle as Lecture 3 (authorization).</div>
<h3>5) Updates <span class="sl">slide 11</span></h3>
<p>Regular, timely updates are essential. New attacks appear constantly, and if we don't apply the vendor's <b>security patches</b>, we quickly become victims of well-known attacks.</p>
<h3>6) Logging and auditing <span class="sl">slide 12</span></h3>
<p>Turn on logging so we have an accurate and complete record of important activity. Log events such as:</p>
<ul><li>use of administrator privileges,</li><li>user logins and logouts,</li><li><b>failed</b> login attempts,</li><li>changes to the operating system.</li></ul>
<p>We can also install monitoring tools that alert us to system problems or anything unusual in the logs.</p>
<div class="box ex"><b>Link</b>Lecture 4 (auditing) and Lab 5 (Event Viewer).</div>

<h2>3. Protecting against malware <span class="sl">slides 13 and 14</span></h2>
<p>With malware an attacker can disable systems, steal data, carry out social engineering, extort users, gather intelligence and more.</p>
<h3>Anti-malware tools <span class="sl">slide 14</span></h3>
<ul><li>They detect threats <b>the same way an IDS does</b>: either by matching a <b>signature</b> or by detecting <b>anomalous</b> activity.</li>
<li>They rely mostly on <b>signatures</b>. Anomaly detection in the antivirus world is called <b>heuristics</b>.</li>
<li>Two ways of detecting:
<ol><li>detecting malware presence or activity in <b>real time</b>,</li><li><b>scans</b> of files and processes already on the system.</li></ol></li></ul>

<h2>4. Software firewalls <span class="sl">slide 15</span></h2>
<ul><li>A useful extra layer of protection for devices on the network (if configured correctly).</li>
<li>They have only some of the features of a large firewall appliance, but can do <b>packet filtering</b> and <b>stateful packet inspection</b> in a similar way.</li>
<li>They range from the simple ones built into <b>Windows</b> and <b>OS X</b> to large enterprise versions with central monitoring and complex rules.</li></ul>

<h2>5. Application security <span class="sl">slides 16 and 17</span></h2>
<p>Besides protecting the network and the OS, we must make sure applications can't be misused. The main development vulnerabilities:</p>
<ol><li>Buffer overflows</li><li>Race conditions</li><li>Input validation attacks</li><li>Authentication attacks</li><li>Authorization attacks</li><li>Cryptographic attacks</li></ol>
<div class="box img"><b>Note</b>Input validation is listed but has no explanation slide. 🔸 General meaning: the program accepts input without checking it (e.g. SQL injection).</div>
<h3>a) Buffer overflow <span class="sl">slide 18</span></h3>
<p>Also called a <b>buffer overrun</b>. It happens when we don't account for the <b>size of the data</b> coming into an application. Most programming languages require us to state how much data we expect and reserve space for it.</p>
<div class="box sx"><b>Slide example</b>If we don't limit the input (called <b>bounds checking</b>), we might receive <b>1000 characters</b> when we reserved space for only <b>50</b>. The extra <b>950</b> characters may be written over other areas of memory used by another program or by the operating system itself.</div>
<div class="box ex"><b>Analogy 🔸</b>A cup that holds 50 ml and you pour in 1000 ml: the rest spills over the table and ruins what's on it.</div>
<h3>b) Race condition <span class="sl">slides 19 to 21</span></h3>
<p>Happens when several processes or threads share a resource, and handling it correctly depends on the <b>order or timing</b> of events. Users "race" for the same resource and the result is wrong.</p>
<div class="box sx"><b>Slide 20 example: the ATM</b>Normal withdrawal: check balance ($100) → withdraw $20 → update balance ($80).<br>Two users at the same time:
<table class="stack"><thead><tr><th>#</th><th>Step</th></tr></thead><tbody>
<tr><td>1</td><td>User 1: checks balance ($100)</td></tr><tr><td>2</td><td>User 2: checks balance ($100)</td></tr><tr><td>3</td><td>User 1: withdraws $20</td></tr><tr><td>4</td><td>User 2: withdraws $30</td></tr><tr><td>5</td><td>User 1: updates balance ($80)</td></tr><tr><td>6</td><td>User 2: updates balance ($70)</td></tr></tbody></table>
The recorded balance is <b>$70</b>, but it should be <b>$50</b> (100 − 20 − 30). <span class="sl">slide 21</span></div>
<ul><li>In reality banks have procedures to prevent this, but the example shows the idea.</li><li>Race conditions are <b>hard to detect</b> in existing software because they are <b>hard to reproduce</b>.</li><li>The fix during development: handle shared resources carefully and avoid depending on timing.</li></ul>
<h3>c) Authentication attacks <span class="sl">slide 22</span></h3>
<p>Use strong authentication mechanisms, such as enforcing strong passwords:</p>
<table class="stack"><thead><tr><th>Password</th><th>Description</th><th>Time to crack</th></tr></thead><tbody>
<tr><td><code>hellobob</code></td><td>8 characters, all lowercase</td><td><b>seconds</b></td></tr>
<tr><td><code>H3lloBob!</code></td><td>8+ characters, upper and lowercase, number and symbol</td><td><b>more than 2 years</b></td></tr></tbody></table>
<p>Applications should also <b>not use built-in passwords that can't be changed</b>, called <b>hard-coded passwords</b>.</p>
<h3>d) Authorization attacks <span class="sl">slide 23</span></h3>
<p>When granting a user permission for an activity, apply <b>least privilege</b>, both to users and to the program's internal processes. If we're careless, we open a door for attack.</p>
<h3>e) Cryptographic attacks <span class="sl">slide 24</span></h3>
<ul><li>Cryptography is <b>easy to implement badly</b>, which gives a <b>false sense of security</b>.</li><li>The most widely used algorithms: <b>AES</b> and <b>RSA</b>.</li><li>They are used because they have <b>stood the test of time</b> without serious breaks.</li></ul>
<div class="box warn"><b>Most important for the exam 🔸</b>Definition of attack surface and the six methods in order; the web server example; ports 22, 53, 80 and 443; heuristics; the two ways of detecting malware; the buffer overflow example (1000, 50, 950); the race condition example ($70 instead of $50); hellobob vs H3lloBob!; hard-coded passwords.</div>
`);
