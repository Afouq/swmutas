en('sec','l01',`
<div class="box key"><b>Lecture map</b>
This first lecture is the foundation for the whole course. Understand it well and half the course becomes easy. It covers 9 ideas <span class="sl">slide 3</span>:
<ol><li>Definition of information security</li><li>Goals of information security: the CIA triad</li><li>Types of attacks (4 types)</li><li>Key terms: Asset, Threat, Vulnerability, Risk…</li><li>Types of controls</li><li>The risk management cycle</li><li>Incident response (6 phases)</li><li>Defense in depth</li><li>Laws and regulations</li></ol></div>

<h2>1. What is information security? <span class="sl">slide 4</span></h2>
<p>The official definition on the slide:</p>
<div class="box sx"><b>Definition (memorise it)</b>Protecting information and information systems from unauthorized access, use, disclosure, disruption, modification, or destruction.</div>
<p>So we protect the information <b>and the systems</b> that hold it from six things, all starting with the word <b>unauthorized</b>:</p>
<table class="stack"><thead><tr><th>Word</th><th>Meaning</th></tr></thead><tbody>
<tr><td>access</td><td>Someone gets to the information without the right to</td></tr>
<tr><td>use</td><td>Someone uses it for a purpose that isn't allowed</td></tr>
<tr><td>disclosure</td><td>The information spreads to people who shouldn't see it</td></tr>
<tr><td>disruption</td><td>The system stops or breaks down</td></tr>
<tr><td>modification</td><td>Someone changes the data</td></tr>
<tr><td>destruction</td><td>The data is deleted or damaged</td></tr></tbody></table>
<p>The slide sums it up in one sentence: <b>information security = protecting our assets</b>. An <b>asset</b>, according to the slide, is any physical or digital resource owned by the organisation that has value and must be protected from threats, theft and unauthorised access.</p>
<p>The slide lists four sources of danger: <b>malicious actors</b> (e.g. hackers), the <b>environment</b> (fire, flood), <b>infrastructure</b> (power cut, server failure) and <b>human error</b> (deleting a file by mistake).</p>
<div class="box ex"><b>Example 🔸</b>Your phone holds your photos and messages. If someone opens it without permission, that's unauthorized access. If they post your photos, that's disclosure. If they delete them, that's destruction. Information security is everything you do to prevent all of these.</div>

<h2>2. The CIA triad: the three goals <span class="sl">slide 5</span></h2>
<p>The three most important concepts in all of information security: <b>Confidentiality</b>, <b>Integrity</b> and <b>Availability</b>, together called the <b>CIA triad</b>. The slide calls it a <b>model</b> for thinking about and discussing any security concept, especially about data. For any attack or protection in this course, ask yourself: which of the three letters does it affect?</p>
<h3>a) Confidentiality <span class="sl">slide 6</span></h3>
<p>Keeping sensitive data private and hidden from people who shouldn't see it. The principle: information and systems can only be accessed, read or known by <b>authorised people</b>. In short: privacy and secrecy.</p>
<p><b>How is confidentiality broken?</b> The slide gives 4 ways (possible exam question):</p>
<table class="stack"><thead><tr><th>Way</th><th>Slide example</th></tr></thead><tbody>
<tr><td>Physical loss</td><td>A laptop with sensitive data is lost or stolen</td></tr>
<tr><td>Human error</td><td>An email with an attachment is sent to the wrong person by mistake</td></tr>
<tr><td>Direct observation</td><td>Someone looks over your shoulder while you type your password (shoulder surfing)</td></tr>
<tr><td>Malicious attack</td><td>An attacker breaks into your systems to reach private information</td></tr></tbody></table>
<div class="box sx"><b>Slide 7 scenario: the unlocked laptop</b>
An employee goes to get coffee and leaves the screen unlocked. Anyone walking past can see confidential customer files. Then the employee remembers the security training, locks the screen with <b>Windows key + L</b> and leaves.
<br><b>Slide questions and answers:</b>
<br>1. What is the main risk? Anyone could see customer data. The goal that was (or nearly was) broken is <b>Confidentiality</b>.
<br>2. What did the employee use to protect the data? Locking the screen with Windows + L.
<br>3. Why is leaving a computer unlocked even for minutes dangerous? One minute is enough for someone to see, photograph or copy confidential data 🔸.</div>
<h3>b) Integrity <span class="sl">slide 8</span></h3>
<p>The slide's heading is <b>unauthorized update</b>: integrity is all about unauthorised <b>change</b>. Definition: the ability to prevent data from being changed in an unauthorised or unwanted way, and to keep it correct while it is stored or used.</p>
<p>Slide example: an attacker changes a value in a database, or deletes data without authorisation.</p>
<div class="box sx"><b>Slide 8 scenario: the grade changer</b>
A school student hacks into the electronic grade book. He doesn't look at anyone's data, he only changes a failing F to an A. Because data changed without authorisation, <b>Integrity</b> is broken.
<br><b>Questions:</b>
<br>1. Which action broke integrity? Changing the grade from F to A.
<br>2. What if he had only looked at the grades without changing them? Then <b>Confidentiality</b> would be broken, not integrity.
<br>3. True or false: integrity is only about keeping information secret? <b>False</b>. That is confidentiality. Integrity is about preventing change.</div>
<div class="box key"><b>The difference to remember</b>Saw it but didn't touch it = <b>C</b>. Changed or deleted it = <b>I</b>. Couldn't reach it = <b>A</b>.</div>
<h3>c) Availability <span class="sl">slide 9</span></h3>
<p>Definition: authorised users can reach systems, data and services <b>whenever they need them</b>.</p>
<div class="box sx"><b>Slide 9 scenario</b>An employee accidentally deletes a shared database folder and all customer files are gone. The company finds the last <b>backup</b> is 6 months old, so months of data are lost forever. <b>Availability</b> is broken because the data is no longer available. 🔸 Note: the cause here is human error, and the lesson is that regular backups protect availability.</div>
<div class="box ex"><b>Example covering all three 🔸</b>Your university portal account: someone sees your grades = C. Someone changes them = I. The portal crashes on registration day and you can't log in = A.</div>

<h2>3. Key terms <span class="sl">slide 10</span></h2>
<p>One of the most important slides in the course. Six terms; know them in English and the differences between them:</p>
<table class="stack"><thead><tr><th>Term</th><th>Definition from the slide</th><th>In simple words</th></tr></thead><tbody>
<tr><td>Asset</td><td>Anything of value to the organization that needs protection (data, hardware, reputation)</td><td>Anything valuable we must protect, even reputation</td></tr>
<tr><td>Threat</td><td>Any potential event that could cause a loss or harm to an asset</td><td>A <b>possible event</b> that could harm the asset</td></tr>
<tr><td>Threat Agent</td><td>The actual entity or actor that carries out that threat (hacker, malware, natural disaster)</td><td><b>Who or what carries out</b> the threat</td></tr>
<tr><td>Vulnerability</td><td>A flaw or weakness in a system, process, or control that leaves it open to attack</td><td>A <b>weakness or gap</b> in the system or procedure</td></tr>
<tr><td>Exploiting</td><td>The act of taking advantage of a vulnerability to breach security or cause harm</td><td>Actually <b>using</b> the weakness to break in</td></tr>
<tr><td>Risk</td><td>The likelihood or probability that a threat agent will successfully exploit a vulnerability, resulting in a loss</td><td>The <b>probability</b> that the attacker succeeds and a loss happens</td></tr></tbody></table>
<div class="box key"><b>Threat vs threat agent (common question)</b>The threat is "what could happen", e.g. data theft. The threat agent is "who does it", e.g. the hacker. A threat is an event; an agent is an actor.</div>
<h3>Online bank scenario <span class="sl">slide 11 (picture)</span></h3>
<table class="stack"><thead><tr><th>Term</th><th>At the bank</th></tr></thead><tbody>
<tr><td>Asset</td><td>The customer database with thousands of card numbers and balances, so very valuable</td></tr>
<tr><td>Threat agent</td><td>A professional criminal hacker who wants money</td></tr>
<tr><td>Threat</td><td>A <b>data breach</b>: data is stolen and sold on the dark web</td></tr>
<tr><td>Vulnerability</td><td>An <b>outdated security patch</b> on a bank server that IT forgot to update</td></tr>
<tr><td>Exploiting</td><td>The hacker finds the unpatched server and uses a malicious script to break the flaw and reach the database</td></tr>
<tr><td>Risk</td><td>The high probability that a hacker scanning the internet finds this server and steals the data</td></tr></tbody></table>
<h3>Phone photos scenario <span class="sl">slide 12 (picture)</span></h3>
<table class="stack"><thead><tr><th>Term</th><th>On the phone</th></tr></thead><tbody>
<tr><td>Asset</td><td>Your private photos and chat history, valuable emotionally and for privacy</td></tr>
<tr><td>Threat agent</td><td>A nosy colleague or a thief sitting next to you</td></tr>
<tr><td>Threat</td><td>Unauthorised access to your private life, loss of privacy or embarrassment</td></tr>
<tr><td>Vulnerability</td><td>No lock code or PIN on the screen</td></tr>
<tr><td>Exploiting</td><td>You go to get coffee and the person next to you picks up the unlocked phone and opens the gallery</td></tr>
<tr><td>Risk</td><td>The high probability that someone sees your data if you leave your phone unlocked in public</td></tr></tbody></table>

<h2>4. Attacks and their types <span class="sl">slides 13 and 14</span></h2>
<p>Slide 13: when we analyse any attack, we classify it by its <b>type</b>, the <b>risk</b> it represents, and the <b>controls</b> we use to mitigate it.</p>
<p>Slide 14 is a very important table: 4 attack types, each breaking one letter of CIA:</p>
<table class="stack"><thead><tr><th>Type</th><th>Definition</th><th>Breaks</th><th>Slide examples</th></tr></thead><tbody>
<tr><td>Interception</td><td>An unauthorised party gains the ability to read or know information</td><td>Confidentiality</td><td>Unauthorised access to stored information, eavesdropping (sniffing), illegal copying</td></tr>
<tr><td>Interruption</td><td>Information or systems are unavailable to the legitimate user when needed</td><td>Availability</td><td>A DoS attack on a website, cutting a communication line, disabling a file management system</td></tr>
<tr><td>Modification</td><td>A resource is changed in an unauthorised way</td><td>Integrity</td><td>An attacker changes a database value from 100 to 1000 to commit fraud</td></tr>
<tr><td>Fabrication</td><td>Creating fake entities</td><td>Integrity</td><td>An attacker adds fake sales records to the database to commit fraud</td></tr></tbody></table>
<div class="box key"><b>Exam trap</b>Both modification and fabrication break <b>Integrity</b>. The difference: modification changes something that exists; fabrication adds something new and fake.</div>
<div class="box ex"><b>Memory trick 🔸</b>Interception = someone "catches" it, so they saw it (C). Interruption = service stopped (A). Modification = changed (I). Fabrication = forged (I).</div>

<h2>5. Dealing with risk: controls <span class="sl">slides 15 and 16</span></h2>
<p>To <b>mitigate risk</b> we put measures in place called <b>controls</b>, in 3 types:</p>
<table class="stack"><thead><tr><th>Type</th><th>What it protects</th><th>Slide examples</th></tr></thead><tbody>
<tr><td>Physical controls</td><td>The physical environment where systems and data are</td><td>Locks, fences, security guards</td></tr>
<tr><td>Logical / technical controls</td><td>The systems and networks that process, transmit and store data</td><td>Firewall, passwords, encryption</td></tr>
<tr><td>Administrative controls</td><td>Based on rules, laws, policies, procedures and guidelines</td><td>Security awareness training, hiring policies, incident response plans</td></tr></tbody></table>
<div class="box sx"><b>Slide 16 scenario: protecting a school</b>
<br><b>Administrative:</b> the school rulebook says every visitor must sign in at reception and wear a visitor badge.
<br><b>Technical:</b> the Wi-Fi password stops people in the street from joining the school network.
<br><b>Physical:</b> the locked gate stops strangers walking straight onto the playground.</div>
<div class="box key"><b>Quick way to tell them apart</b>Can you touch it? Physical. Is it inside the computer or network? Technical. Is it a paper, rule or training? Administrative.</div>

<h2>6. The risk management cycle <span class="sl">slide 17</span></h2>
<p>Five steps in order; after the fifth we repeat (that's why it's a cycle):</p>
<ol>
<li><b>Identify assets</b>: list what you own that has value (data, software, staff).</li>
<li><b>Identify threats</b>: identify the external dangers that could harm them (hackers, failures).</li>
<li><b>Assess vulnerabilities</b>: look for internal weaknesses or gaps in your system.</li>
<li><b>Assess risks</b>: work out the actual risk. <b>A risk only exists if a threat matches a vulnerability.</b></li>
<li><b>Mitigate risks</b>: put security rules or technical controls in place to prevent the risk, then repeat the cycle.</li></ol>
<div class="box key"><b>Golden sentence</b>A risk only exists if a threat matches a vulnerability. A threat with no vulnerability = no risk. A vulnerability with no threat = no risk. This comes back in Lecture 6.</div>

<h2>7. Incident response <span class="sl">slides 18 and 19</span></h2>
<p>If risk management fails and an incident happens, we need a plan to respond. Six phases in order:</p>
<table class="stack"><thead><tr><th>Phase</th><th>Meaning from the slide</th></tr></thead><tbody>
<tr><td>1. Preparation</td><td>Prepare the policies and procedures that organise the response, and do the training</td></tr>
<tr><td>2. Detection and analysis</td><td>Where the action starts: detect the incident and analyse it</td></tr>
<tr><td>3. Containment</td><td>Make sure the situation doesn't cause more damage than it already has</td></tr>
<tr><td>4. Eradication</td><td>Try to remove the traces of the problem from our environment</td></tr>
<tr><td>5. Recovery</td><td>Return to a better state than before the incident</td></tr>
<tr><td>6. Post-incident activity</td><td>Work out exactly what happened, why, and what to do so it doesn't happen again</td></tr></tbody></table>
<div class="box sx"><b>Slide 19 scenario: the lost bank card</b>
<br>1. <b>Preparation:</b> you memorise your PIN and save the bank's number in your contacts just in case.
<br>2. <b>Detection and analysis:</b> at the shop you notice the card isn't in your pocket, and the bank app shows a $5 purchase you didn't make.
<br>3. <b>Containment:</b> you tap "Freeze card" in the app, so the card is blocked immediately and no one can use it.
<br>4. <b>Eradication:</b> you call the bank, report it stolen, and they cancel it permanently.
<br>5. <b>Recovery:</b> the bank sends a new card with a new number; you activate it and your money is safe.
<br>6. <b>Post-incident:</b> you think about why it was lost, discover your wallet pocket was open, and buy a wallet with a zip.</div>
<div class="box key"><b>Don't mix up containment and eradication</b>Containment = "stop the bleeding" (freeze the card). Eradication = "remove the cause" (cancel the card permanently).</div>

<h2>8. Defense in depth <span class="sl">slide 20</span></h2>
<p>The idea: build <b>multiple layers of protection</b> around our most valuable thing, the data. If an attacker breaks one layer, the next one stops them. Layers from outside to inside:</p>
<table class="stack"><thead><tr><th>Layer</th><th>What it contains</th></tr></thead><tbody>
<tr><td>1. Network layers (external, perimeter, internal)</td><td>Defences facing the world: VPN, firewall, IDS/IPS; they filter traffic and stop attackers before they get in</td></tr>
<tr><td>2. Host layer</td><td>Protecting each device (laptop or server): antivirus, authentication, password hashing</td></tr>
<tr><td>3. Application layer</td><td>Protection inside the program: input validation and content filtering to stop exploit code from running</td></tr>
<tr><td>4. Data layer</td><td>The last line of defence protecting the information itself: encryption, access controls, backups</td></tr></tbody></table>
<div class="box ex"><b>Analogy 🔸</b>A castle: the outer wall (network), then the castle gate (host), then the room door (application), and finally the safe (data).</div>

<h2>9. The last layer: laws and regulations <span class="sl">slide 21</span></h2>
<p>As a security professional you need to understand the role of <b>laws and regulations</b>. Organisations must protect confidential data in order to <b>comply</b> with them. 🔸 (The slide is short; specific laws such as PCI-DSS and HIPAA come in Lecture 7.)</p>
<div class="box warn"><b>Most important for the exam 🔸</b><ul><li>The definition of information security and its six words.</li><li>CIA with the scenarios, knowing which letter is broken.</li><li>The four attack types and which letter each breaks.</li><li>Threat vs threat agent vs vulnerability vs risk.</li><li>The three types of controls with examples.</li><li>The order of the five risk management steps and the six incident response phases.</li><li>The four layers of defense in depth.</li></ul></div>
`);
