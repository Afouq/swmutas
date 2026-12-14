en('sec','l07',`
<div class="box key"><b>Lecture map</b> <span class="sl">slide 3</span>
Introduction, the human as the weakest link, security awareness, protecting data (and the laws), passwords, social engineering (pretexting, phishing, spear phishing, tailgating), and malware.</div>

<h2>1. Introduction <span class="sl">slide 4</span></h2>
<p>One of the hardest parts of information security is providing security <b>for and from the people</b> around our information: employees, contractors, partners, customers, service providers and others.</p>
<p>We can almost always expect these people to do unexpected things, whether:</p>
<ul><li><b>innocently</b> (by mistake),</li><li>through <b>ignorance</b> (they don't know better),</li><li>or <b>maliciously</b> (on purpose, to cause harm).</li></ul>

<h2>2. The human: the weakest link <span class="sl">slide 5</span></h2>
<p>Security professionals work hard to build layers of protection: administrative, technical and physical controls, intrusion detection systems, email filtering, web proxies, firewalls and more.</p>
<div class="box key"><b>Key sentence</b>"Bad decisions on the part of our users can nullify all of these measures with a single click." One careless click by a user can cancel out every other control.</div>

<h2>3. Security awareness <span class="sl">slide 6</span></h2>
<p>Training users is essential to the ongoing security of an organisation. Most awareness programmes repeat the same core topics:</p>
<p>protecting data, passwords, social engineering, network usage, malware, use of personal equipment, the <b>clean desk</b> policy, and knowledge of the organisation's policies.</p>
<div class="box ex"><b>Clean desk 🔸</b>Nothing sensitive is left on the desk when you leave it: no printed reports, no sticky note with a password, screen locked.</div>

<h2>4. Protecting data <span class="sl">slides 7 and 8</span></h2>
<p>Many laws and regulations govern data, and complying with them is part of the cost of doing business. Learn these three:</p>
<table class="stack"><thead><tr><th>Law / standard</th><th>Who it applies to</th></tr></thead><tbody>
<tr><td><b>PCI-DSS</b> Payment Card Industry Data Security Standard</td><td>Organisations that process <b>credit card</b> transactions</td></tr>
<tr><td><b>HIPAA</b> Health Insurance Portability and Accountability Act</td><td>Organisations handling patients' <b>medical</b> data</td></tr>
<tr><td><b>FERPA</b> Family Educational Rights and Privacy Act</td><td>Processing of <b>educational</b> (student) data</td></tr></tbody></table>
<div class="box ex"><b>Memory trick 🔸</b>PCI = Payment Card. HIPAA = H for Health. FERPA = E for Educational.</div>
<h3>Why protect data beyond compliance? <span class="sl">slide 8</span></h3>
<ul><li><b>Reputation</b> and <b>keeping customers</b>: appearing in the news because of a data breach can ruin a company and send customers to competitors quickly.</li>
<li>Failing to comply with some laws brings <b>penalties</b>: being shut down, fines, and sometimes prison.</li>
<li>To show users why data security matters, give them <b>frequent training</b> on the data they work with regularly.</li>
<li>Users must understand careful data handling from both angles: compliance, and protecting customers and reputation.</li>
<li>Companies that train only <b>once a year</b> found that people <b>forget quickly</b> and behaviour hardly changes.</li></ul>

<h2>5. Passwords <span class="sl">slides 9 to 12</span></h2>
<p>Passwords are an area where we can enforce a technical control (force strong passwords), yet still fail on the human side (how users behave).</p>
<h3>Password strength <span class="sl">slide 9</span></h3>
<p>Most systems require:</p>
<ul><li>at least 8 characters,</li><li>at least one uppercase and one lowercase letter,</li><li>at least one symbol and one number.</li></ul>
<p>The result is something like <code>P@ssw0rd</code>. The key idea is <b>balance</b>: match the password's complexity to the value of what it protects. Eight characters are fine for a family photo site, but not recommended for a bank account.</p>
<h3>Expiration <span class="sl">slide 10</span></h3>
<ul><li>Users are forced to change their password regularly, for example every <b>90 days</b>.</li>
<li>The new password must not be similar to the last <b>10</b> passwords, so users can't just add a number or change one letter.</li>
<li>This stops easy guessing, but it won't stop a skilled, determined attacker with enough resources.</li></ul>
<h3>Syncing (the most dangerous behaviour) <span class="sl">slide 11</span></h3>
<p>One of the most harmful habits is a user manually using the same password on many systems. Slide example: we enforce a strong password at work; to make life easier the user sets the same password on every company system (even the VPN), then goes home and uses it for forums, email and games. Now one strong password is used everywhere: convenient for the user, <b>bad for the company</b>.</p>
<h3>Misuse <span class="sl">slide 12</span></h3>
<div class="box sx"><b>The example continues</b>The forum's password database is breached and posted online, with usernames (email addresses) and cracked passwords. The attacker logs into the user's personal email and finds lots of information, including the <b>company VPN connection instructions</b> the user had emailed to themselves. You can guess the rest.
<br><b>Lesson:</b> never reuse the same password on more than one system or application.</div>

<h2>6. Social engineering <span class="sl">slide 13</span></h2>
<p>A technique that relies on <b>people's willingness to help others</b>, especially when facing someone who:</p>
<ul><li>appears to be in <b>distress</b>,</li><li>is <b>intimidating</b>,</li><li>or is someone you would <b>expect to be there</b> (for example a maintenance technician).</li></ul>
<p>Common examples: <b>pretexting</b>, <b>phishing and spear phishing</b>, <b>tailgating</b>, <b>baiting</b> and more.</p>
<p>Slide example: if someone needs a proximity badge to enter a building and doesn't have one, that is a problem for most people, but not for a social engineer.</p>
<div class="box img"><b>Baiting 🔸</b>The slide only names it. It means leaving a "bait", such as a USB stick carrying malware, for a victim to pick up and plug in.</div>
<h3>a) Pretexting <span class="sl">slides 14 and 15</span></h3>
<p>The attacker pretends to be a manager, a customer, a reporter or even a relative of an employee. Using this fake identity they build a <b>convincing story (pretext)</b> that makes the victim give sensitive information or do something they would never do for a stranger.</p>
<p>Slide 15: walking up to a security guard with no knowledge of the organisation and talking your way in is hard, and usually works only if the guard is careless or the attacker is very skilled. A pretext gives an advantage: if the attacker can <b>drop names</b>, give <b>details about the organisation</b>, and convince the victim they deserve access (or already have it), the chance of success rises a lot.</p>
<div class="box ex"><b>Example 🔸</b>Someone calls the help desk: "I'm Ahmed the manager's assistant, he's travelling, forgot his password and has a meeting in 10 minutes, please help quickly." A real name + urgency = pretexting.</div>
<h3>b) Phishing <span class="sl">slide 16</span></h3>
<p>A social engineering technique using electronic communication: email, text messages or phone calls. Most phishing is <b>very broad</b> (sent to huge numbers of people) and tries to get the victim to:</p>
<ul><li>click a link to a fake website that collects personal information or login credentials,</li><li>or download malware onto their device.</li></ul>
<h3>c) Spear phishing <span class="sl">slide 17</span></h3>
<ul><li>Ordinary phishing doesn't depend on the victim not looking closely. It relies on a <b>tiny success rate</b> out of hundreds of thousands or millions of attempts.</li>
<li>For better odds, attackers use <b>spear phishing</b>: a <b>targeted</b> attack against a specific company, organisation or person.</li>
<li>It requires <b>advanced reconnaissance</b> so the attack looks legitimate and sends the victim to a fake site they expect and believe is real.</li>
<li>The email must appear to come from a sender the victim trusts: HR, a manager, IT support, a colleague or a friend.</li></ul>
<table class="stack"><thead><tr><th></th><th>Phishing</th><th>Spear phishing</th></tr></thead><tbody>
<tr><td>Target</td><td>Huge number of people</td><td>A specific person or organisation</td></tr><tr><td>Preparation</td><td>Little</td><td>Advanced reconnaissance</td></tr><tr><td>Success rate</td><td>Very small</td><td>Higher</td></tr><tr><td>Sender</td><td>Generic</td><td>Looks like someone the victim trusts</td></tr></tbody></table>
<div class="box img"><b>Slide 18 picture: a phishing example</b>An email that appears to come from PayPal to Jane Doe, subject "Credit Card Expiration Date Approaching". It says her card on file will expire and she must update it so service isn't interrupted, gives steps and a link "Click here to log in to your PayPal account", a case number, and says not to reply. 🔸 Warning signs: urgency, a request to update card details, and the real link shown in the status bar goes to a strange address, not paypal.com.</div>
<h3>d) Tailgating <span class="sl">slides 19 to 21</span></h3>
<p>Also called <b>piggybacking</b>: following someone through an access control point (such as a secure door) without having the required badge or key yourself.</p>
<ul><li>A widespread problem wherever technical access controls are used.</li>
<li>Almost anywhere, unless strong steps prevent it, you'll see people doing it.</li>
<li>It happens partly because of <b>laziness</b> and partly because people <b>want to avoid confrontation</b>.</li>
<li>Tricks such as suitable props, psychology and appealing to people's sympathy help the attacker.</li></ul>
<div class="box sx"><b>Slide 21 scenario</b>The attacker already has full network access and needs to get into the server room to plant a device. Dressed as a telecom technician with a clipboard and tools, they wait at the secure side entrance. When an employee badges in, the attacker follows right behind, pretending to have an urgent maintenance ticket, and the employee holds the door.
<br><b>Slide questions:</b>
<br>1. Phishing: why impersonate the HR manager rather than send a generic email? 🔸 It's spear phishing: a trusted sender with authority makes the victim believe it (slide 17 lists HR as an example).
<br>2. Pretexting: how did the attacker build an authoritative identity on the phone to fool the help desk? 🔸 Names, organisational details and a convincing story (slide 15).
<br>3. Tailgating: which social norm was exploited? 🔸 Politeness, holding the door for the person behind you, and avoiding confrontation (slide 20).
<br>(The phishing and pretexting parts of the scenario aren't in the file, so these answers come from the general explanation.)</div>

<h2>7. Malware <span class="sl">slide 22</span></h2>
<p>Any program or file <b>intended to harm</b> a computer, network or server. Types: viruses, worms, Trojan horses, ransomware and spyware.</p>
<p><b>Common sources of malware:</b></p>
<ul><li>email attachments from people you don't know,</li><li>attachments of certain types (exe, zip, pdf…),</li><li>shortened links such as bit.ly,</li><li>mobile apps from unofficial download sites,</li><li>pirated software.</li></ul>
<div class="box ex"><b>Link 🔸</b>Lab 8 (password cracking time) and Lab 9 (spotting phishing emails) apply this lecture directly.</div>
<div class="box warn"><b>Most important for the exam 🔸</b>Why humans are the weakest link; PCI-DSS, HIPAA and FERPA; password rules (8 characters, 90 days, last 10); the danger of syncing; the definition and types of social engineering; phishing vs spear phishing; tailgating; malware types and sources.</div>
`);
