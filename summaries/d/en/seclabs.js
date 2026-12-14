en('sec','labs',`
<div class="box key"><b>Labs map</b>
1 Protecting a Word file · 2 Windows security (Startup and a local user) · 3 Google account security · 4 NTFS permissions · 5 Event Viewer · 6 Classical symmetric ciphers · 7 SSL/TLS and certificates · 8 Password cracking time · 9 Spotting phishing · 10 The firewall · 11 Local Security Policy and backup.</div>

<h2>Lab 1: File Security</h2>
<h3>Activity 1: encrypting a Word file with a password</h3>
<p>Word encrypts the file with <b>AES</b> at file level.</p>
<ol><li>File → <b>Info</b> → <b>Protect Document</b> → <b>Encrypt with Password</b>.</li><li>Type the password → OK → type it again → OK.</li><li>Save (Ctrl + S).</li></ol>
<div class="box warn"><b>Lab warning</b>The password is <b>case-sensitive</b>. And if you forget it, it <b>can't be recovered</b> and the file is lost forever.</div>
<p><b>Removing the password:</b> open the file with the current password → same path, Encrypt with Password → clear the dots in the box → OK → save.</p>
<h3>Activity 2: Restrict Editing</h3>
<ol><li><b>Review</b> → <b>Restrict Editing</b> (or File → Info → Protect Document → Restrict Editing).</li><li>Under Editing restrictions: tick <b>Allow only this type of editing</b>.</li><li>Choose <b>No changes (Read only)</b>.</li><li>Under Exceptions: tick <b>Everyone</b>.</li><li><b>Yes, Start Enforcing Protection</b> → password (optional) → OK.</li></ol>
<p><b>Removing it:</b> Review → Restrict Editing → <b>Stop Protection</b> → the password.</p>
<div class="box ex"><b>Lab 1 questions and answers 🔸</b>
1. Saved with Secret123 and typed secret123: does it open? <b>No</b>, because the password is case-sensitive and S is not s.<br>
2. The first required step before removing the password? <b>Open the file with the current password</b>.<br>
3. Why Read only instead of encryption? Because it lets everyone <b>read</b> the file but <b>not edit</b> it (like templates, contracts and forms), while encryption blocks even reading.<br>
4. Password encryption protects which pillar of CIA? <b>Confidentiality</b>, because nobody can read the content without the password.<br>
5. Read only or tracked changes protects? <b>Integrity</b>, because it prevents unauthorised changes.</div>

<h2>Lab 2: Windows security</h2>
<h3>Activity 1: Startup apps</h3>
<p>Why? Malware often changes startup settings so it runs every time you turn on the computer. Cleaning the list protects you and speeds up startup.</p>
<ol><li><b>Ctrl + Shift + Esc</b> opens Task Manager.</li><li>The <b>Startup apps</b> tab.</li><li>Any program you don't recognise or don't use daily: right-click → <b>Disable</b>.</li></ol>
<h3>Activity 2: creating a local user</h3>
<ol><li>Type <code>control</code> → Enter (Control Panel), and View by: icons.</li><li><b>User Accounts</b> → <b>Manage another account</b> → <b>Add a new user in PC settings</b>.</li><li><b>Add account</b> next to Add other user.</li><li><b>I don't have this person's sign-in information</b>.</li><li><b>Add a user without a Microsoft account</b>.</li></ol>
<div class="box ex"><b>Lab 2 questions and answers 🔸</b>
1. Why does malware change the Startup list? To <b>run automatically every time</b> the computer starts and stay there.<br>
2. A strange program in Startup: what do you do? Right-click → <b>Disable</b>.<br>
3. What do you choose so the account isn't linked to a Microsoft email? <b>Add a user without a Microsoft account</b>.<br>
4. How does a separate local account help privacy? Each user's <b>files and activity are isolated</b> from others on the shared computer.</div>

<h2>Lab 3: Google account security</h2>
<ol><li>Go into your Google account → the <b>Security</b> tab on the left.</li><li><b>Your devices</b> → <b>Manage all devices</b> → any device you don't recognise or an old phone: click it → <b>Sign out</b>.</li><li><b>2-Step Verification</b> under "Signing in to Google" → Get started → phone number → receive the code <b>by text message or phone call</b> → enter the code.</li></ol>
<div class="box ex"><b>Lab 3 questions and answers 🔸</b>
1. Which tab is the centre for reviewing devices and MFA? <b>Security</b>.<br>
2. The purpose of 2-Step Verification? <b>An extra layer of protection</b> if the password is stolen.<br>
3. Two ways to send the code? <b>Text message</b> and <b>Phone call</b>.<br>
4. MFA = <b>Multi-Factor Authentication</b>. A password alone is a <b>single point of failure</b>: if it's stolen, the whole account is gone. (Link: Lectures 2 and 8)</div>

<h2>Lab 4: NTFS permissions</h2>
<p>NTFS permissions decide who can access, modify or delete files and folders. They include <b>inheritance</b>: subfolders and files take the parent folder's permissions (on by default).</p>
<table class="stack"><thead><tr><th>Step</th><th>What you do</th><th>Meaning</th></tr></thead><tbody>
<tr><td>1</td><td>Right-click → <b>Properties</b></td><td>Opens the properties</td></tr>
<tr><td>2</td><td><b>Security</b> tab → <b>Advanced</b></td><td>Shows the <b>ACL</b></td></tr>
<tr><td>3</td><td><b>Add</b></td><td>Adds a new permission entry</td></tr>
<tr><td>4</td><td><b>Select a Principal</b> → username → <b>Check Names</b></td><td>Confirms the account exists</td></tr>
<tr><td>5</td><td>OK</td><td>Confirms the name</td></tr>
<tr><td>6</td><td>Type: <b>Allow</b> or <b>Deny</b></td><td>Grant or block</td></tr>
<tr><td>7</td><td><b>Applies to</b></td><td>The scope of the rule (the folder only, or subfolders and files)</td></tr>
<tr><td>8</td><td>Permissions: <b>Read, Write, Modify, Full Control</b> → OK</td><td>Saves the rule</td></tr>
<tr><td>9</td><td>The new user appears in the list</td><td>The rule is active</td></tr>
<tr><td>10</td><td>Remove inherited permissions (the second option)</td><td>You build special permissions from scratch</td></tr></tbody></table>
<div class="box ex"><b>Lab 4 questions (answers from the file)</b>
1. What appears when you open Advanced? The <b>ACL</b>: all users and groups that have permissions on the file.<br>
2. Why Check Names? It compares the name with the computer's database or <b>Active Directory</b> to confirm the account exists.<br>
3. The difference between Allow and Deny? Allow grants; Deny blocks completely and <b>overrides any Allow</b>.<br>
4. What does Applies to control? The <b>scope of inheritance</b>: the folder only, or down into subfolders and files.<br>
5. If you remove inherited permissions? All the parent's copied permissions are deleted, and you build independent restrictions from scratch.</div>

<h2>Lab 5: Windows Event Viewer</h2>
<p>A monitoring tool for troubleshooting and <b>auditing security logs</b>. (Link: Lecture 4)</p>
<table class="stack"><thead><tr><th>Event type</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>Information</b></td><td>An application, service or driver completed an operation successfully</td></tr>
<tr><td><b>Warning</b></td><td>Something important but not serious yet (such as low disk space)</td></tr>
<tr><td><b>Error</b></td><td>A serious problem: loss of function or possible loss of data</td></tr>
<tr><td><b>Success Audit</b></td><td>An audited security event that succeeded (a user logged in successfully)</td></tr>
<tr><td><b>Failure Audit</b></td><td>An audited security event that failed (a failed login attempt)</td></tr></tbody></table>
<ol><li>Search for <b>Event Viewer</b> and open it.</li><li><b>Windows Logs</b> → <b>Application</b>. Choose an event: the <b>General</b> tab for the basics and <b>Details</b> for the details.</li><li><b>Filter Current Log…</b> from Actions on the right.</li><li>Choose the levels you want, and a period (last hour, week…) or a custom range.</li><li>Right-click the log → <b>Find</b> → a word → Find Next.</li></ol>

<h2>Lab 6: Classical symmetric ciphers</h2>
<table class="stack"><thead><tr><th>Branch</th><th>Idea</th><th>Examples</th></tr></thead><tbody>
<tr><td><b>Substitution</b></td><td>Replace letters with other letters</td><td>Caesar, Vigenère</td></tr>
<tr><td><b>Transposition</b></td><td>Shuffle the order of the same letters</td><td>Rail Fence, Route</td></tr></tbody></table>
<div class="box key"><b>Number table (memorise it)</b>A=0 B=1 C=2 D=3 E=4 F=5 G=6 H=7 I=8 J=9 K=10 L=11 M=12 N=13 O=14 P=15 Q=16 R=17 S=18 T=19 U=20 V=21 W=22 X=23 Y=24 Z=25</div>
<h3>1) Caesar Cipher</h3>
<p><b>Monoalphabetic</b>: every letter shifts by a fixed amount K (from 1 to 25).</p>
<p>Encryption: <code>E(x) = (x + K) mod 26</code> · Decryption: <code>D(c) = (c − K) mod 26</code></p>
<div class="box sx"><b>Worked example: SECRET with K=3</b>
<table class="stack"><thead><tr><th>Letter</th><th>x</th><th>x+3</th><th>mod 26</th><th>Result</th></tr></thead><tbody>
<tr><td>S</td><td>18</td><td>21</td><td>21</td><td>V</td></tr><tr><td>E</td><td>4</td><td>7</td><td>7</td><td>H</td></tr><tr><td>C</td><td>2</td><td>5</td><td>5</td><td>F</td></tr><tr><td>R</td><td>17</td><td>20</td><td>20</td><td>U</td></tr><tr><td>E</td><td>4</td><td>7</td><td>7</td><td>H</td></tr><tr><td>T</td><td>19</td><td>22</td><td>22</td><td>W</td></tr></tbody></table>
Result: <b>VHFUHW</b></div>
<div class="box sx"><b>Lab question: CRYPTO with K=7</b>
C(2)+7=9 J · R(17)+7=24 Y · Y(24)+7=31−26=5 F · P(15)+7=22 W · T(19)+7=26−26=0 A · O(14)+7=21 V<br>Result: <b>JYFWAV</b></div>
<div class="box ex"><b>Careful</b>When the sum is 26 or more, subtract 26 (that's what mod 26 means).</div>

<h3>2) Vigenère Cipher</h3>
<p><b>Polyalphabetic</b>: a keyword, where each of its letters sets the shift for the matching letter.</p>
<ol><li>Choose a keyword.</li><li>Repeat it until it is as long as the text.</li><li>Add the value of the text letter + the value of the key letter.</li></ol>
<p><code>E(i) = (Pi + Ki) mod 26</code> · <code>D(i) = (Ci − Ki) mod 26</code></p>
<div class="box sx"><b>Worked example: SECRET with key WORD → WORDWO</b>
<table class="stack"><thead><tr><th>P</th><th>K</th><th>P</th><th>K</th><th>Sum</th><th>mod 26</th><th>C</th></tr></thead><tbody>
<tr><td>S</td><td>W</td><td>18</td><td>22</td><td>40</td><td>14</td><td>O</td></tr><tr><td>E</td><td>O</td><td>4</td><td>14</td><td>18</td><td>18</td><td>S</td></tr><tr><td>C</td><td>R</td><td>2</td><td>17</td><td>19</td><td>19</td><td>T</td></tr><tr><td>R</td><td>D</td><td>17</td><td>3</td><td>20</td><td>20</td><td>U</td></tr><tr><td>E</td><td>W</td><td>4</td><td>22</td><td>26</td><td>0</td><td>A</td></tr><tr><td>T</td><td>O</td><td>19</td><td>14</td><td>33</td><td>7</td><td>H</td></tr></tbody></table>
Result: <b>OSTUAH</b></div>
<div class="box ex"><b>The difference 🔸</b>Caesar: the same letter always becomes the same letter (E is always H). Vigenère: the same letter can become different letters (the first E became S, the second became A).</div>

<h3>3) Rail Fence Cipher (Zig-zag)</h3>
<ol><li>Choose the depth (number of rows).</li><li>Write the letters diagonally down and up (zig-zag).</li><li>Read each row from top to bottom.</li><li>Decryption: draw the shape, fill the rows in order, and read along the zig-zag path.</li></ol>
<div class="box sx"><b>Lab question: CIPHERTEXT with depth 3</b>
<pre style="direction:ltr;text-align:left">C . . . E . . . X .
. I . H . R . E . T
. . P . . . T . . .</pre>
Row 1: CEX · Row 2: IHRET · Row 3: PT<br>Result: <b>CEXIHRETPT</b></div>

<h3>4) Route Cipher</h3>
<ol><li>Choose the grid size (such as 3 columns × 4 rows) and a route (such as spiral inwards, clockwise from the top left).</li><li>Write the text <b>horizontally, row by row</b>, and fill the empty cells at the end with <b>X</b>.</li><li>Read along the route.</li><li>Decryption: reverse the route, then read horizontally.</li></ol>
<div class="box sx"><b>Example: HIDETHEGOLD, 3 columns × 4 rows, clockwise spiral</b>
<table class="stack"><tbody><tr><td>H</td><td>I</td><td>D</td></tr><tr><td>E</td><td>T</td><td>H</td></tr><tr><td>E</td><td>G</td><td>O</td></tr><tr><td>L</td><td>D</td><td>X</td></tr></tbody></table>
Route: top row rightwards → HID, right column down → HOX, bottom row leftwards → DL, left column up → EE, the middle → TG.<br>Result: <b>HIDHOXDLEETG</b></div>

<h2>Lab 7: SSL / TLS</h2>
<p>SSL is a protocol that creates a <b>secure encrypted tunnel</b> between the browser and the server. It evolved into <b>TLS</b>, but people still say SSL. Without it, data travels as <b>plaintext</b> and anyone on the same network or public Wi-Fi can capture it. (Link: Lecture 5)</p>
<table class="stack"><thead><tr><th>Pillar</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>Encryption</b> (Privacy)</td><td>Makes data unreadable (passwords, session tokens, cards)</td></tr>
<tr><td><b>Authentication</b> (Identity)</td><td>Confirms the site is real and verified by a trusted party, against fake sites</td></tr>
<tr><td><b>Data Integrity</b></td><td>Data isn't altered on the way</td></tr></tbody></table>
<h3>The handshake</h3>
<ol><li>The browser: "Hi, let's talk securely".</li><li>The server: "Here is my <b>SSL certificate</b>" (it contains the <b>public key</b>).</li><li>The browser verifies the certificate with a trusted party, creates a unique <b>session key</b> and sends it encrypted (only the server can read it).</li><li>The server: "OK, let's start the secure session". → 🔒 The tunnel is ready.</li></ol>
<h3>The digital certificate</h3>
<p>Like an <b>electronic ID card</b> for the website. How to open it:</p>
<ol><li>Click the <b>padlock</b> in the address bar (an https site).</li><li><b>Connection is secure</b> (or Details).</li><li><b>Certificate is valid</b> (or View Certificate) → the Certificate Viewer has a <b>General</b> tab and a <b>Details</b> tab.</li><li>To download a copy: <b>Export</b>.</li></ol>

<h2>Lab 8: Password cracking time</h2>
<div class="box key"><b>The main idea</b>Password length and entropy matter much more than complicated letter substitution.</div>
<table class="stack"><thead><tr><th>Type</th><th>Lab example</th></tr></thead><tbody>
<tr><td>Weak</td><td><code>football123</code></td></tr><tr><td>Leetspeak</td><td><code>P@ssw0rd!</code></td></tr><tr><td>Long passphrase</td><td><code>appleroutinetrainwindow</code></td></tr><tr><td>Ultimate mix</td><td><code>Tr4in!W1nd0w#2026</code></td></tr></tbody></table>
<p>The steps: try all four in the security.org tool and record the cracking time, then search for Weak and Leetspeak on Have I Been Pwned.</p>
<div class="box warn">If the password is in leaked lists, its real cracking time is <b>0 seconds</b>, because attackers try those lists first.</div>
<div class="box ex"><b>Lab 8 questions and answers 🔸</b>
1. Leetspeak vs passphrase: the <b>passphrase is stronger</b> because it is longer, and length raises the number of possibilities more than swapping letters in ways attackers already know.<br>
2. Why is a password that takes "1000 years" unsafe if it shows up on Have I Been Pwned? Because the attacker doesn't try every possibility; they try <b>the leaked lists first</b>, so it breaks immediately (a dictionary attack).</div>

<h2>Lab 9: Spotting phishing emails</h2>
<p>For each email, check 4 things:</p>
<ol><li><b>The sender</b>: the display name vs the real email address. Is the domain correct, or does it have a deliberate mistake?</li><li><b>The link</b>: hover the mouse (don't click!) and see the real destination.</li><li><b>The psychological trigger</b>: <b>Urgency</b>, <b>Fear</b>, <b>Greed</b>, <b>Authority</b>.</li><li><b>The verdict</b>: legitimate or phishing.</li></ol>
<table class="stack"><thead><tr><th>Email</th><th>Verdict</th><th>Reason</th></tr></thead><tbody>
<tr><td>1. "IT Security Alert" from micros0ft-login-update.com: suspicious login attempt, change your password within two hours</td><td>❌ Phishing</td><td><b>Typosquatting</b> (micros0ft with a zero), the link goes to a strange domain login-microsoft-verify-portal.net, <b>fear + urgency</b></td></tr>
<tr><td>2. Netflix from account.netflix.com: monthly subscription invoice</td><td>✅ Legitimate</td><td>The netflix.com domain is correct, the link is netflix.com/youraccount, normal tone with no pressure</td></tr>
<tr><td>3. "The CEO" from gmail.com: buy 5 Apple cards for $100 and send the codes within 30 minutes and don't tell anyone</td><td>❌ <b>Spear phishing / CEO fraud</b></td><td>A free gmail domain instead of the company's, a CEO doesn't ask an intern for gift cards, <b>authority + urgency + secrecy</b></td></tr></tbody></table>

<h2>Lab 10: The firewall</h2>
<p>A firewall monitors and filters incoming and outgoing traffic based on security policies. Windows divides networks into three profiles: <b>Domain</b>, <b>Private</b>, <b>Public</b>.</p>
<h3>Windows Firewall</h3>
<ol><li>Search for <b>Windows Security</b> → <b>Firewall &amp; network protection</b> → see "Firewall is on/off" for each profile.</li><li>Blocking an app: <b>Allow an app or feature through Firewall</b> → <b>Change settings</b> (needs admin) → untick <b>Private</b> and <b>Public</b> for the app (such as Chrome) → try it, the connection is blocked → tick them again.</li></ol>
<h3>Cisco Packet Tracer</h3>
<table class="stack"><thead><tr><th>Action</th><th>Meaning</th></tr></thead><tbody>
<tr><td><b>Accept</b></td><td>Allows the traffic</td></tr><tr><td><b>Reject</b></td><td>Blocks it <b>and replies</b> with an error message</td></tr><tr><td><b>Drop</b></td><td>Blocks it <b>with no reply</b></td></tr></tbody></table>
<ol><li>Build the network (topology).</li><li>Server0 → Desktop → <b>Firewall IPv4</b> → turn on the service.</li><li><b>Deny ICMP</b>, Remote IP <code>0.0.0.0</code>, Wildcard <code>255.255.255.255</code> → Add.</li><li><b>Allow IP</b> with the same values → Add.</li><li>From PC2: <code>ping</code> the server's address → <b>no reply</b> (ICMP is blocked).</li><li>From PC2 → Web Browser → the server's IP → <b>the site opens</b> (IP is allowed).</li></ol>
<div class="box ex"><b>Why? 🔸</b>Ping uses the ICMP protocol, which we blocked, while web browsing runs over IP, which we allowed.</div>

<h2>Lab 11: Local Security Policy and backup</h2>
<h3>Part 1: the password policy</h3>
<ol><li>Search for <b>local security policy</b>.</li><li><b>Account Policies</b> → <b>Password Policy</b>.</li><li><b>Minimum password length</b>: from 0 to <b>12</b> → Apply → OK.</li><li><b>Password must meet complexity requirements</b>: <b>Enabled</b>.</li></ol>
<h3>Part 2: Account Lockout</h3>
<ol><li>Account Policies → <b>Account Lockout Policy</b>.</li><li><b>Account lockout threshold</b>: <b>3</b> failed attempts → Apply → OK for the default durations.</li></ol>
<div class="box ex"><b>Link 🔸</b>This stops a brute force attack (Lecture 2).</div>
<h3>Windows Backup</h3>
<table class="stack"><thead><tr><th></th><th>File History</th><th>System Image</th></tr></thead><tbody>
<tr><td>What</td><td>Continuous protection of the user's files (Documents, Desktop, Downloads…)</td><td>An <b>exact, block-by-block</b> copy of the whole disk: Windows, settings, programs, files</td></tr>
<tr><td>How often</td><td><b>Every hour</b> by default</td><td>When you make one</td></tr>
<tr><td>Purpose</td><td>Protecting personal data</td><td>Disaster recovery (bare-metal)</td></tr></tbody></table>
<p><b>File History:</b> connect an external drive → Settings → Update &amp; Security → <b>Backup</b> → <b>Add a drive</b> → turn on <b>Automatically back up my files</b> → More options for frequency (from 15 minutes to daily) and how long to keep copies.</p>
<p><b>System Image:</b> Control Panel → System and Security → <b>Backup and Restore (Windows 7)</b> → <b>Create a system image</b> → the destination (external drive, DVD, network) → the drives (System Reserved and C: are selected by default) → <b>Start backup</b>.</p>
`);
