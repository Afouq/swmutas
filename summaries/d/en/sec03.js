en('sec','l03',`
<div class="box key"><b>Lecture map</b> <span class="sl">slide 2</span>
Authorization and access control, the principle of least privilege, the components of access control, its four functions, ACLs for files and networks, the Confused Deputy problem, the four access control models (DAC, MAC, RBAC, ABAC), and multilevel models (Bell-LaPadula, Biba, Brewer and Nash).</div>

<h2>1. Authorization and access control <span class="sl">slide 3</span></h2>
<p>In any secure system we must decide: what is an entity (user, program, device) allowed to do? Do we give it access to certain resources? We achieve this with two complementary concepts:</p>
<table class="stack"><thead><tr><th>Concept</th><th>Definition</th><th>Slide analogy</th></tr></thead><tbody>
<tr><td><b>Authorization</b></td><td>Deciding exactly what an authenticated user can do</td><td>The "master blueprint" of permissions</td></tr>
<tr><td><b>Access Control</b></td><td>The tools and systems that enforce authorization: they allow or deny</td><td>"The mechanism that checks the blueprint and opens or closes the door"</td></tr></tbody></table>
<p>Access control can be for <b>physical</b> resources (a room door) or <b>logical</b> ones (a file). The slide mentions <b>ACL</b> = Access Control List: the way permissions are recorded and applied.</p>
<div class="box ex"><b>Analogy 🔸</b>Authorization = the guest list at a wedding (who is allowed). Access control = the guard at the door who checks the list and lets people in or stops them.</div>

<h2>2. The golden rule: the principle of least privilege <span class="sl">slide 4</span></h2>
<div class="box sx"><b>Principle of Least Privilege</b>Give a party (a person, a user account, or a process) the <b>minimum</b> access it needs to do its necessary work, and no more.</div>
<p>The picture on the slide: an employee with a briefcase. In the <b>correct application</b> he reaches his work files (green arrow) and is blocked from staff personal files (arrow with an X). In the <b>violation</b> he reaches both, and the second access has a warning sign.</p>
<div class="box key"><b>Key Insight</b><b>Violation of the principle of least privilege is the heart of many of the security problems we face today.</b></div>
<div class="box ex"><b>Example 🔸</b>A clinic receptionist needs to see appointments, not medical records. If we give her both, we violate the principle.</div>

<h2>3. Components of access control <span class="sl">slide 5</span></h2>
<table class="stack"><thead><tr><th>Component</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>Subject</b></td><td>The entity that <b>requests</b> access: a user, device or process</td></tr>
<tr><td><b>Object</b></td><td>The resource <b>being requested</b>: a file, database, server</td></tr>
<tr><td><b>Identification</b></td><td>"Who are you?" checks login credentials such as a password or fingerprint</td></tr>
<tr><td><b>Authentication</b></td><td>Verifying the identification before granting access</td></tr>
<tr><td><b>Authorization</b></td><td>"What are you allowed to do?" The system applies rules based on the access control model used</td></tr>
<tr><td><b>Audit</b></td><td>The system logs every attempt for security compliance and tracking (details in Lecture 4)</td></tr></tbody></table>
<div class="box key"><b>Subject vs object</b>Subject = who does the action. Object = what the action is done to. "Sarah opened the file": Sarah is the subject, the file is the object.</div>

<h2>4. The four functions of access control <span class="sl">slide 6</span></h2>
<table class="stack"><thead><tr><th>Function</th><th>Meaning</th><th>Slide example</th></tr></thead><tbody>
<tr><td><b>Allow</b></td><td>Giving a party access to a resource</td><td>A user can open a particular file</td></tr>
<tr><td><b>Limit</b></td><td>Partial access, only up to a certain point</td><td>A web application has limited access to the system under it</td></tr>
<tr><td><b>Deny</b></td><td>Explicitly blocking access</td><td>Blocking a login attempt outside working hours</td></tr>
<tr><td><b>Revoke</b></td><td>Taking back access that was given before</td><td>Disabling an employee's account when their contract ends</td></tr></tbody></table>
<div class="box key"><b>Deny vs revoke</b>Deny = you never get it in the first place. Revoke = you had it and it was taken away.</div>

<h2>5. File system ACLs <span class="sl">slides 7 and 8</span></h2>
<p>Most file systems have three permissions:</p>
<ul><li><b>Read (r)</b>: read the contents of the file or folder.</li><li><b>Write (w)</b>: write to it.</li><li><b>Execute (x)</b>: run the file (if it's a program).</li></ul>
<p>In UNIX-like systems, every file has three lists: <b>user</b> (the file's owner), <b>group</b>, and <b>other</b> (everyone else). It is written like this: <code>rwx rwx rwx</code>.</p>
<table><thead><tr><th>First part</th><th>Second part</th><th>Third part</th></tr></thead><tbody><tr><td>user</td><td>group</td><td>other</td></tr></tbody></table>
<p>A dash <code>-</code> means the permission is not there.</p>
<div class="box sx"><b>Slide 8 example: Tariq's private file</b>Tariq wants the project file completely private: only he can read and edit it, and Amal and the other staff have no access at all. Which format?<br>A) rwx rwx rwx &nbsp; B) rwx --- --- &nbsp; C) r-x r-x r-x &nbsp; D) rwx r-x ---<br><b>Answer: B</b>. The first part (Tariq) is full, and the second and third parts are empty.</div>
<div class="box ex"><b>Practice 🔸</b><code>rw- r-- ---</code>: the owner reads and writes, the group only reads, everyone else nothing.</div>

<h2>6. Network ACLs <span class="sl">slide 9</span></h2>
<p>They control activity on the network. Permissions here are usually <b>binary</b>: just <b>allow</b> or <b>deny</b>.</p>
<p>Access is controlled based on:</p>
<ul><li><b>IP</b> (Internet Protocol) addresses.</li><li><b>MAC</b> (Media Access Control) addresses.</li><li><b>Ports</b>.</li></ul>
<p><b>MAC address filtering</b> is one of the simplest forms. A MAC address is a unique identifier for each network card in a device.</p>
<p>The other form is by <b>port</b>, since each service uses a particular port. Memorise the slide's examples:</p>
<table class="stack"><thead><tr><th>Service</th><th>Port</th><th>Use</th></tr></thead><tbody>
<tr><td>FTP</td><td>20 and 21</td><td>File transfer</td></tr>
<tr><td>IMAP</td><td>143</td><td>Email management</td></tr>
<tr><td>SSH</td><td>22</td><td>Managing remote connections to systems</td></tr></tbody></table>

<h2>7. The Confused Deputy problem <span class="sl">slides 10 to 12</span></h2>
<p>A common type of attack on systems that use ACLs. It happens when the <b>program</b> that has access to a resource has <b>higher</b> privileges than the user controlling it. The attacker tricks the program (the deputy) into using its privileges.</p>
<p>The two best-known uses (client-side attacks):</p>
<h3>a) Cross-Site Request Forgery (CSRF) <span class="sl">slide 11</span></h3>
<p>Exploits the privileges of the user's <b>browser</b>. The browser (the deputy) is logged in to a trusted site such as a bank. The attack tricks the browser into sending a command the user didn't want to that site.</p>
<div class="box sx"><b>Slide example: Tariq and the bank</b>Tariq has his bank account open in one tab, and in another tab he visits a malicious games site. Without his knowledge, the site fires a hidden request to the bank's server to transfer money to the attacker's account. Because Tariq's session with the bank is still active, the bank trusts it and carries out the transfer.<br><b>Answer: CSRF.</b> The slide's reasoning: CSRF forces an authenticated user's browser to send a forged HTTP request, with the session cookies, to a web application that trusts the user.</div>
<h3>b) Clickjacking <span class="sl">slide 12</span></h3>
<p>Also called <b>user interface redressing</b>. A malicious and effective client-side attack that exploits the page display features of modern browsers: a <b>hidden</b> layer over a button makes you click something other than what you see.</p>
<div class="box sx"><b>Slide example: Amal and the prize</b>A site tells Amal she has won a prize and asks her to click a green "Claim Prize" button. The attacker has put a transparent layer over the button linked to the "Delete Account" button in her bank account. She clicked for the prize and triggered the deletion without knowing.<br><b>Answer: Clickjacking.</b></div>
<div class="box key"><b>CSRF vs clickjacking</b>CSRF: the request is sent in the background without you clicking anything. Clickjacking: you <b>click</b> yourself, but on something hidden.</div>

<h2>8. How does the system decide who gets in? Access control models <span class="sl">slides 13 and 14</span></h2>
<p>Slide 13 (picture): to go beyond the limits of simple lists and prevent attacks like the Confused Deputy, we use <b>formal access control models</b> that give an organised framework for managing permissions.</p>
<table class="stack"><thead><tr><th>Model</th><th>Who decides?</th><th>Picture example</th></tr></thead><tbody>
<tr><td><b>DAC</b> Discretionary Access Control</td><td>The <b>owner</b> of the resource decides who gets access</td><td>You control who sees your files</td></tr>
<tr><td><b>MAC</b> Mandatory Access Control</td><td>A <b>central authority</b> decides based on security classifications (labels). The owner can't change it</td><td>Military classifications</td></tr>
<tr><td><b>RBAC</b> Role-Based Access Control</td><td>Based on <b>job or role</b> (accountant, manager). An authority sets the permissions of each role</td><td>Accountant, Manager</td></tr>
<tr><td><b>ABAC</b> Attribute-Based Access Control</td><td>Based on a <b>set of attributes</b> of the user, the resource and the environment</td><td>Allow only if the user is a manager, on the company network, during working hours</td></tr></tbody></table>
<div class="box warn"><b>Careful: MAC here is not a MAC address</b>MAC on slide 9 = Media Access Control (the network card's address). MAC here = Mandatory Access Control (an access model). Same abbreviation, completely different meaning.</div>
<div class="box sx"><b>Slide 14 scenario: Tariq the cloud engineer in Riyadh</b>He logs in, and all four models check him at the same time:
<br><b>RBAC:</b> because his job title is "Engineer", the system automatically gives him the tools to write and deploy code.
<br><b>DAC:</b> he created a folder for a new project and, as its owner, chose to share it manually with his colleague Amal.
<br><b>MAC:</b> he tried to open the company's core code. IT classified it "Top Secret" and Tariq's clearance is "Standard Engineer", so the system blocked him completely.
<br><b>ABAC:</b> at 11 PM he tried to log in from his personal phone in a café. Even though he's an engineer, the system blocked him because the time and device don't match the rules.</div>
<div class="box ex"><b>Memory trick 🔸</b>D = Discretionary = "up to me" (the owner). M = Mandatory = "compulsory" (the state or management). R = Role = the job. A = Attributes = the circumstances (time, place, device).</div>

<h2>9. Multilevel access control <span class="sl">slides 15 to 18</span></h2>
<p>Slide 15 (picture): used when simple models aren't enough, especially in government, the military and intelligence, where information is classified into sensitivity levels. Three models:</p>
<ol><li><b>Bell-LaPadula</b>: focuses on <b>confidentiality</b>.</li><li><b>Biba</b>: focuses on <b>integrity</b>.</li><li><b>Brewer and Nash (Chinese Wall)</b>: prevents <b>conflict of interest</b>.</li></ol>
<h3>Bell-LaPadula vs Biba <span class="sl">slide 16 (picture)</span></h3>
<table class="stack"><thead><tr><th></th><th>Bell-LaPadula (protecting secrets)</th><th>Biba (protecting trust)</th></tr></thead><tbody>
<tr><td>Goal</td><td>Prevent unauthorised disclosure of information. Confidentiality comes first</td><td>Prevent unauthorised or improper modification of data. Integrity comes first</td></tr>
<tr><td>Rule 1</td><td><b>No Read Up</b>: you can't read data at a level higher than yours</td><td><b>No Read Down</b>: a high-integrity subject doesn't read from a lower level (so it isn't contaminated)</td></tr>
<tr><td>Rule 2</td><td><b>No Write Down</b>: you can't write data to a level lower than yours</td><td><b>No Write Up</b>: a low-integrity subject doesn't write to a higher level</td></tr>
<tr><td>Levels in the picture</td><td>Top Secret / Secret / Unclassified</td><td>High / Medium / Low Integrity</td></tr></tbody></table>
<p>In both models, reading and writing at the <b>same level</b> is allowed.</p>
<div class="box ex"><b>Why are the rules like this? 🔸</b>Bell-LaPadula: if we allowed "write down", someone with Secret could copy the secret into an Unclassified file for everyone to see, so it leaks. Biba: if we allowed "read down", a trusted person could take information from an untrusted source and build on it, so their data gets contaminated. Biba is exactly the reverse of Bell-LaPadula.</div>

<h3>Brewer and Nash (Chinese Wall) <span class="sl">slide 17</span></h3>
<p>Updates permissions <b>dynamically</b> based on your previous actions. As soon as you open a file of a company in a "conflict of interest class", a virtual "wall" appears that blocks you from all of its competitors' data.</p>
<div class="box sx"><b>Slide example: Amal the financial consultant</b>Her firm manages data for competing car companies A and B, in the same conflict class. As soon as she opened a confidential file of company A, the system immediately blocked her from all of B's files. <b>Answer: Brewer and Nash.</b></div>

<h3>Slide 18 table: the three with scenarios</h3>
<table class="stack"><thead><tr><th>Model</th><th>Scenario</th><th>Idea</th></tr></thead><tbody>
<tr><td>Bell-LaPadula</td><td>Ali works in a military organisation with Secret clearance. He reads Secret and below, can't read Top Secret, and is not allowed to copy Secret information into an Unclassified file</td><td>Protects confidentiality</td></tr>
<tr><td>Biba</td><td>Sarah works in a hospital. The patient database is trusted. Data from an untrusted external website can't update the records directly because it might reduce their accuracy</td><td>Protects integrity</td></tr>
<tr><td>Brewer and Nash</td><td>Ahmed is a consultant who opened confidential information for bank A, so the system blocked him from competing bank B</td><td>Prevents conflict of interest</td></tr></tbody></table>

<div class="box warn"><b>Most important for the exam</b>🔸 My picks: least privilege, subject and object, the four functions, reading rwx notation, the FTP, SSH and IMAP ports, CSRF and clickjacking with their examples, the four models with Tariq's scenario, the Bell-LaPadula and Biba rules, and the Chinese Wall.</div>
`);
