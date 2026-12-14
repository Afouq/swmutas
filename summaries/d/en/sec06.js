en('sec','l06',`
<div class="box key"><b>Lecture map</b> <span class="sl">slide 3</span>
Introduction, the operations security process and its five steps (identify critical information, analyse threats, analyse vulnerabilities, assess risks, apply countermeasures), Haas's three laws, and OPSEC in our personal lives.
<br>🔸 This lecture matters to you in practice: you took the OPSEC Process part of the WhatsApp case study.</div>

<h2>1. What is OPSEC? <span class="sl">slide 4</span></h2>
<p><b>Operations Security</b>, called <b>OPSEC</b> in the military and government, is generally a <b>process</b> we use to protect our information.</p>
<p>We talked earlier about parts of it, such as using encryption to protect data, but those measures are <b>only a small part</b> of the full OPSEC process.</p>
<div class="box ex"><b>Simplified 🔸</b>OPSEC is an organised way of thinking: what is my most valuable thing? Who wants it? Where am I weak? Is the risk real? What do I do?</div>

<h2>2. The five steps of the process <span class="sl">slide 5</span></h2>
<ol><li><b>Identification of critical information</b>: identify what information we have that needs protecting.</li>
<li><b>Analysis of threats</b>: analyse the threats.</li>
<li><b>Analysis of vulnerabilities</b>: analyse the vulnerabilities that could affect it.</li>
<li><b>Assessment of risks</b>: assess the risks.</li>
<li><b>Application of countermeasures</b>: develop ways to mitigate these threats and vulnerabilities.</li></ol>
<p>The slide says: the process is relatively simple, but very effective and time-tested.</p>
<div class="box key"><b>Compare with Lecture 1</b>It resembles the risk management cycle: Assets → Threats → Vulnerabilities → Risks → Mitigate. Same logic, but here we start with "critical information" instead of "all assets".</div>

<h2>3. Step 1: identifying critical information <span class="sl">slide 6</span></h2>
<p>The first step, and <b>often the most important</b>. We identify our <b>most important</b> information assets.</p>
<p>We could waste a lot of time identifying every small piece of information that might matter, but <b>that isn't the goal</b> of this step. The goal: the most important and relevant things.</p>
<table class="stack"><thead><tr><th>Organisation</th><th>Its critical information (from the slide)</th></tr></thead><tbody>
<tr><td>A soft drinks company</td><td>The secret recipe</td></tr>
<tr><td>A software company</td><td>The source code</td></tr>
<tr><td>A military operation</td><td>The attack timetable</td></tr></tbody></table>
<p>These are the assets that need protecting most and would hurt us most if exposed.</p>

<h2>4. Step 2: analysing threats <span class="sl">slides 7 and 8</span></h2>
<p>A threat: something with the <b>capability</b> to harm us. We start from the list of critical information from step 1 and ask: what damage or financial impact would its exposure cause? And who could exploit that exposure?</p>
<div class="box sx"><b>Slide 8 example: the software company and its source code</b>The company identified the source code of a main product as critical information. The main threats: exposure to <b>attackers</b> and <b>competitors</b>.
<br><b>Attackers:</b> could learn how the license keys that prevent piracy are generated, and build a tool that generates legitimate keys, so the company loses revenue to software piracy.
<br><b>A competitor:</b> could copy features into its own software, or copy large parts of the program and sell it themselves.</div>

<h2>5. Step 3: analysing vulnerabilities <span class="sl">slides 9 and 10</span></h2>
<p>Vulnerabilities: weaknesses that could be used against us. We look at:</p>
<ul><li>How the processes that handle these assets are usually carried out.</li><li>Where we could attack in order to compromise them (attack the critical information).</li></ul>
<div class="box sx"><b>Slide 10 example</b>We discovered the security controls on the source code are <b>not strict</b>: someone can reach it and copy, delete or modify it with no authorisation beyond what they need to log in to the operating system or the shared network folders.
<br>This could let an attacker who has broken into the system copy the code, tamper with it or delete it completely, or leave the files open to accidental modification during system maintenance.</div>

<h2>6. Step 4: assessing risks <span class="sl">slides 11 and 12</span></h2>
<p>Here we decide which problems we <b>really</b> need to care about.</p>
<div class="box key"><b>Same rule as Lecture 1</b>We need a <b>matching threat and vulnerability</b> for a risk to exist.</div>
<p>Slide 11 example: if the source code has very strict security requirements that make leaking it almost impossible, the vulnerability isn't there, so the risk is low 🔸 (the second half is mine; the slide only states the condition).</p>
<div class="box sx"><b>Slide 12 example: the full trio</b>
<br><b>Threat:</b> the possibility that the source code is exposed in an unauthorised way.
<br><b>Vulnerability:</b> weak controls on access, configuration management and copying of the code, and no policy explaining exactly how it should be controlled.
<br><b>Risk:</b> these two matching things could lead to the critical information being exposed to competitors or attackers.
<br>(The slide writes "we had a threat in the poor controls" but at the end calls it a vulnerability, so treat it as a vulnerability.)</div>

<h2>7. Step 5: applying countermeasures <span class="sl">slides 13 and 14</span></h2>
<p>After we discover the risks, we put measures in place to mitigate them, called <b>countermeasures</b> in OPSEC.</p>
<div class="box key"><b>The most important idea in the lecture</b>A risk needs a <b>threat + a vulnerability</b>. So to do the minimum, it is enough to mitigate <b>just one of them</b>: the threat or the vulnerability. If we break the pair, the risk goes away.</div>
<div class="box sx"><b>Slide 14 example</b>We can't control the threat (that competitors or attackers want the code). But we can fix the vulnerability (the weak controls). If we put stronger measures on access to the code, plus a policy with rules for how it is handled, we largely remove the vulnerability. Once the threat and vulnerability pair is broken, no serious risk remains.</div>

<div class="box sx"><b>Slide 15 scenario: working from a café (all five steps in one example)</b>
<br>1. <b>Critical information:</b> the employee must protect his company login details and sensitive customer data.
<br>2. <b>Threats:</b> cybercriminals or hackers on the same network could intercept unencrypted data.
<br>3. <b>Vulnerabilities:</b> the employee noticed he is connected to the café's free, unprotected Wi-Fi.
<br>4. <b>Risk:</b> if his login details are stolen, hackers break into the company network, causing major leaks or financial loss.
<br>5. <b>Countermeasures:</b> he turned on the company VPN, which encrypts all internet traffic.</div>

<h2>8. Haas's laws of operations security <span class="sl">slide 16</span></h2>
<p>A short view of OPSEC: laws set out by <b>Kurt Haas</b> when he worked at the Nevada Operations Office of the US Department of Energy (DOE).</p>
<table class="stack"><thead><tr><th>Law</th><th>Meaning</th><th>Which step does it match?</th></tr></thead><tbody>
<tr><td>First law</td><td><b>Know the Threat</b></td><td>The <b>second</b> step (analysing threats)</td></tr>
<tr><td>Second law</td><td><b>Know What to Protect</b></td><td>The <b>first</b> step (critical information)</td></tr>
<tr><td>Third law</td><td><b>Protect the Information</b></td><td>Slide example: turning on MFA and encryption tools so hackers can't reach the data you identified</td></tr></tbody></table>
<div class="box warn"><b>Exam trap</b>The first law matches the second step, and the second law matches the first step. They are reversed!</div>

<h2>9. OPSEC in our personal lives <span class="sl">slide 17</span></h2>
<p>Very useful in our lives, even if we don't follow all the steps formally. Example: we're going on holiday for weeks and the house is empty. We think about the indicators that say the house is empty and exposed:</p>
<ul><li>We told everyone on Facebook we're travelling.</li><li>We post on Twitter while travelling about what we're doing.</li><li>There's no noise from the house at times we're usually there.</li><li>Newspapers pile up in front of the house (or are stopped).</li><li>Mail piles up in the box.</li><li>There's no car in front of the house.</li><li>Nobody is coming and going.</li></ul>
<div class="box ex"><b>From me 🔸</b>The fix (countermeasures): don't post about your trip until you're back, ask a neighbour to collect the mail, put a lamp on a timer. Here you broke the "vulnerability" (the indicators) because you can't stop the "threat" (the burglar).</div>

<div class="box warn"><b>Most important for the exam</b>🔸 My picks: the five steps in order, the critical information examples, the source code example at each step, the rule "threat + vulnerability = risk" and "mitigating one is enough", the café scenario, and Haas's laws and the steps they match.</div>
`);
