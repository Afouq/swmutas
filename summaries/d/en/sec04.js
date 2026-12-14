en('sec','l04',`
<div class="box key"><b>Lecture map</b> <span class="sl">slide 3</span>
Accountability, its four security benefits, how we achieve it, auditing and what we audit, and logging.</div>

<h2>1. Introduction: where are we? <span class="sl">slide 4</span></h2>
<p>In the previous lectures we covered three stages: <b>Identification</b>, <b>Authentication</b> and <b>Authorization</b>. Now we need a fourth step:</p>
<ul><li>Track the activities that happened.</li><li>Make sure people behave according to the rules: security rules, business rules and ethics.</li></ul>
<div class="box ex"><b>Order linking the lectures 🔸</b>Who are you? (Identification) → prove it (Authentication) → what are you allowed to do? (Authorization) → what did you do? (Accountability). Some books call this AAA or IAAA 🔸.</div>

<h2>2. Accountability <span class="sl">slide 5</span></h2>
<p>Accountability depends on having identification, authentication and access control in place, so that we know:</p>
<ul><li><b>Who</b> is linked to a particular action.</li><li><b>Which privileges</b> they used to do it.</li></ul>
<p>With proper monitoring and logging, we can quickly find the details of any situation.</p>
<div class="box key"><b>The idea</b>Accountability = we can link every action to a specific person and hold them responsible. It can't happen without the three steps before it, because if we don't know who logged in, we can't hold anyone accountable.</div>

<h2>3. Security benefits of accountability <span class="sl">slide 6</span></h2>
<p>Implementing accountability brings useful security features. We apply monitoring and logging to our systems and networks to maintain a stronger security posture. Four benefits to memorise:</p>
<ol><li><b>Nonrepudiation</b></li><li><b>Deterrence</b></li><li><b>Intrusion detection and prevention</b></li><li><b>Admissibility of records</b></li></ol>

<h3>Benefit 1: Nonrepudiation <span class="sl">slide 7 (picture)</span></h3>
<div class="box sx"><b>Definition</b>A situation where there is enough evidence to prevent a person from successfully denying that they said something or did an action.</div>
<p>We achieve it in three ways:</p>
<table class="stack"><thead><tr><th>Method</th><th>Explanation</th></tr></thead><tbody>
<tr><td>System or network logs</td><td>Logs that capture traffic, data flows and events from network devices such as routers, switches and firewalls</td></tr>
<tr><td>Digital forensics</td><td>Identifying, preserving, analysing and presenting electronic evidence from devices such as computers and phones so it can be used in court</td></tr>
<tr><td>Encryption technologies</td><td>Using hash functions to digitally sign a message or file</td></tr></tbody></table>
<p><b>Hash function</b> (from the same slide): an algorithm that takes input of any size (a word, a file or a whole hard drive) and turns it into a fixed-size string of characters, which works like a <b>unique digital fingerprint</b>. (Details in Lecture 5.)</p>
<div class="box ex"><b>Example 🔸</b>If you send an email from your university account and later say "it wasn't me", the server logs hold the sending time, your device's address and your login with your password. That evidence stops you denying it.</div>

<h3>Benefit 2: Deterrence <span class="sl">slides 8 and 9</span></h3>
<p>Deterrence aims to discourage potential attackers from attacking, through strong <b>visible</b> defences, severe consequences, or guaranteed legal prosecution. Accountability is an excellent deterrent against misconduct.</p>
<p>When attackers know the organisation has strong logging, <b>immutable hashing</b> protocols and a skilled digital investigation team, they know their chance of being caught is very high. <b>The certainty of being caught and held accountable</b> is what creates the psychological deterrence.</p>
<div class="box sx"><b>Slide 9 examples</b>
<br>1. We log employees' badge entry and exit times and compare them with the times they wrote on their weekly timesheet, to stop them falsifying the sheet and defrauding the company of pay they didn't earn.
<br>2. On the network we do the same: we monitor employees who browse the internet instead of working.</div>

<h3>Benefit 3: Intrusion detection and prevention <span class="sl">slides 10 and 11</span></h3>
<p>One reason for logging and monitoring is to detect and prevent intrusions, both logical (on systems) and physical (on buildings). There are two kinds of tools:</p>
<table class="stack"><thead><tr><th>Tool</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>IDS</b> Intrusion Detection System</td><td>A <b>monitoring and alerting only</b> tool: it tells us there is an attack or unwanted activity</td></tr>
<tr><td><b>IPS</b> Intrusion Prevention System</td><td>Often works on information from the IDS, and <b>takes real action</b>. For example, it rejects traffic coming from the source of the attack</td></tr></tbody></table>
<p>Slide 11 (picture) shows what an IDS does: it monitors network traffic, analyses system logs, detects suspicious activity and alerts security teams. The result: it identifies unauthorised access and potential threats.</p>
<div class="box key"><b>IDS vs IPS</b>IDS = a camera with an alarm bell (sees and shouts). IPS = a guard who locks the door (sees and acts). 🔸 The analogy is mine.</div>

<h3>Benefit 4: Admissibility of records <span class="sl">slide 12</span></h3>
<p>When we present records in a legal case, they are accepted more easily if they came from an <b>organised and consistent</b> tracking system. For example, digital forensic evidence is often not accepted in court unless we present a documented <b>chain of custody</b> 🔸 (a record of who held the evidence and when, from the moment it was collected until court; this explanation is mine).</p>

<div class="box sx"><b>Slide 13 scenario: the employee who wants to sell the database</b>
An employee at a financial company decided to download a restricted customer database to sell to a competitor, thinking he'd do it quietly.
<br><b>The response:</b> because the company has strict accountability mechanisms, the database server immediately alerted on the huge export. Network logs captured the user account, IP address and exact time. Digital investigation tools confirmed the activity, and a hash function locked the logs to prove they hadn't been altered.
<br><b>The result:</b> within two hours management confronted the employee with undeniable, tamper-proof evidence. He was fired and handed to the police. When the other employees saw how fast this happened, any wish they had to break security disappeared.
<br><b>Questions and answers:</b>
<br>1. How did accountability lead to a fast resolution? The logs identified the user, IP and time immediately, and the alert came the moment the export happened.
<br>2. What was its role in the legal evidence? The logs together with the hash prove they weren't altered, so they became undeniable evidence (nonrepudiation and admissibility).
<br>3. How does the outcome strengthen deterrence? The employees saw that any violation is caught quickly, so they became afraid (deterrence).</div>

<h2>4. How do we achieve accountability? <span class="sl">slide 14</span></h2>
<p>We set the rules and make sure they are applied. It's good to give someone a rule and ask them to follow it, but we usually need extra steps to make sure they really follow it. That's where auditing comes in.</p>

<h2>5. Auditing <span class="sl">slides 15 and 16</span></h2>
<p>One of the most important technical ways to achieve accountability: accurate records of <b>who did what and when</b>. Accountability is achieved largely through <b>auditing</b>.</p>
<h3>What do we audit? Slide examples</h3>
<ul><li><b>Passwords</b>: because we have a policy defining how they are built and used. For example, we change them periodically so a person doesn't have permanent access.</li>
<li><b>Software licensing</b>: especially on the organisation's devices, we make sure all software is properly licensed.</li></ul>
<h3>Why do we audit? <span class="sl">slide 16</span></h3>
<ul><li>Auditing gives us the <b>data</b> with which we apply accountability.</li>
<li>If we can't assess our activities over a period of time, we can't apply accountability on a large scale.</li>
<li>In large organisations, our ability to audit = our ability to hold anyone accountable for anything.</li>
<li>We may be bound by contracts or regulations that require periodic audits.</li></ul>

<h2>6. Logging <span class="sl">slides 17 to 19</span></h2>
<p>Logs give us the <b>history</b> of activities that happened. Without them, auditing and investigation aren't practical. They are usually generated automatically by operating systems, computers, networks and communications.</p>
<div class="box key"><b>Very important point</b><b>Logging is a reactive tool</b>: logs are an <b>after-the-event</b> tool; we see what happened after it happened. If we want to act immediately at the moment of the event, we need a tool such as an IDS/IPS.</div>
<h3>Settings and contents <span class="sl">slide 18</span></h3>
<p>We can set them to log:</p>
<ul><li>Only critical events.</li><li>Or every action the system takes, usually only during troubleshooting.</li></ul>
<p>Events we usually find: software errors, hardware failures, user logins and logouts, resource access, and tasks that need higher privileges.</p>
<h3>Who can access them? <span class="sl">slide 19</span></h3>
<ul><li>Usually <b>only system administrators</b> can review them.</li>
<li>Users can't <b>edit</b> them; at most they can write to them.</li>
<li>Collecting logs without reviewing them is <b>useless work</b>.</li>
<li>The administrator must schedule regular reviews to catch anything unusual.</li></ul>
<div class="box ex"><b>Link to the labs 🔸</b>Lab 5 (Event Viewer) is the hands-on version of this lecture: you see Windows logs and their types such as Success Audit and Failure Audit.</div>

<div class="box warn"><b>Most important for the exam</b>🔸 My picks: the four benefits and the definition of each, the three ways to achieve nonrepudiation, the difference between IDS and IPS, that logging is a reactive tool, the auditing examples (passwords and licensing), and who can access logs.</div>
`);
