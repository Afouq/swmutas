en('sec','l05',`
<div class="box key"><b>Lecture map</b> <span class="sl">slide 3</span>
Introduction, cryptography terms, symmetric vs asymmetric encryption, hash functions, digital signatures and digital certificates.</div>

<h2>1. Why does cryptography matter? <span class="sl">slide 4</span></h2>
<p><b>Cryptography</b> is the most important security measure that lets us use technology safely. It is a core part of computing, networking and everyday transactions. We rely on it when we talk on the phone, check email, shop online, pay taxes and more.</p>

<h2>2. The five terms with the WhatsApp example <span class="sl">slides 5 and 6</span></h2>
<table class="stack"><thead><tr><th>Term</th><th>Meaning</th><th>Slide's WhatsApp example</th></tr></thead><tbody>
<tr><td><b>Message</b> (Plaintext)</td><td>The original text you want to send</td><td>You type "Hey, see you at 5 PM!"</td></tr>
<tr><td><b>Encryption</b></td><td>Turning readable text into a secret code</td><td>As soon as you press send, WhatsApp turns it into a jumble like x89!pQ#z</td></tr>
<tr><td><b>Decryption</b></td><td>Turning the secret code back into readable text</td><td>It reaches your friend's phone and the app turns it back into the original message</td></tr>
<tr><td><b>Cryptanalysis</b></td><td>The science of <b>breaking</b> secret codes</td><td>A hacker intercepts x89!pQ#z and uses powerful computers to try to break it without the key</td></tr>
<tr><td><b>Cryptology</b></td><td>The study of <b>making and breaking</b> codes together</td><td>WhatsApp's security engineers who design the protection and test it against the latest hacking methods</td></tr></tbody></table>
<p>Slide 6 is a simple diagram: the source encrypts the <b>plaintext</b> → it becomes <b>ciphertext</b> → the destination decrypts it → it becomes <b>plaintext</b> again.</p>
<div class="box key"><b>Formula to remember</b>Cryptology = Cryptography (making) + Cryptanalysis (breaking). 🔸 Cryptography is on the slide as the lecture title; the formula is my own arrangement.</div>

<h2>3. Cryptography achieves four goals <span class="sl">slide 7</span></h2>
<table class="stack"><thead><tr><th>Goal</th><th>Achieved with</th><th>How</th></tr></thead><tbody>
<tr><td>Confidentiality</td><td><b>Encryption</b></td><td>Scrambles data so it is hidden from unauthorised eyes</td></tr>
<tr><td>Authenticity</td><td><b>Digital signatures</b></td><td>Prove exactly who sent the message</td></tr>
<tr><td>Integrity</td><td><b>Hash functions</b></td><td>Give a digital fingerprint that confirms the data hasn't changed</td></tr>
<tr><td>Non-Repudiation</td><td><b>Digital signatures</b></td><td>Legally bind the sender to their message so they can't deny it</td></tr></tbody></table>
<div class="box warn"><b>Very likely question</b>A digital signature achieves two goals: authenticity and non-repudiation. A hash achieves integrity. Ordinary encryption achieves confidentiality.</div>

<h2>4. Encrypting personal files <span class="sl">slide 8</span></h2>
<ul><li>Encryption is an important part of a strategy to protect files and information.</li>
<li>It turns data (plaintext) into ciphertext.</li>
<li>Ciphertext is useless to people and machines until it is decrypted.</li>
<li>Decryption needs a <b>key</b> that only authorised people have.</li>
<li>It ensures only authorised recipients can unlock the content: files, emails, calendar appointments and more.</li>
<li>You can have <b>more than one layer of encryption</b> at the same time.</li></ul>
<div class="box ex"><b>Link 🔸</b>Lab 1 (protecting a Word file with a password) applies this slide: Word encrypts the file with AES.</div>

<h2>5. Two main types of encryption <span class="sl">slide 9</span></h2>
<table class="stack"><thead><tr><th></th><th>Symmetric</th><th>Asymmetric</th></tr></thead><tbody>
<tr><td>Other name</td><td>Private key encryption</td><td>Public key encryption</td></tr>
<tr><td>Number of keys</td><td><b>One</b> key for encrypting and decrypting, and it must be secret</td><td>Two <b>different</b> keys: a public one and a private one</td></tr>
<tr><td>Speed</td><td>Usually <b>much faster</b></td><td>Slower</td></tr>
<tr><td>Problem</td><td><b>Key exchange</b>: how do you get the key to the other side safely?</td><td>🔸 Solves the key exchange problem because the public key can be published to everyone</td></tr></tbody></table>

<h2>6. Symmetric encryption <span class="sl">slides 10 and 11</span></h2>
<p>Also called private key cryptography. It uses <b>one key</b> to encrypt the plaintext and decrypt the ciphertext. The key has to be passed between sender and receiver, and this process is called <b>key exchange</b>.</p>
<h3>Symmetric algorithms <span class="sl">slide 11</span></h3>
<table class="stack"><thead><tr><th>Algorithm</th><th>Details</th></tr></thead><tbody>
<tr><td><b>DES</b></td><td>A symmetric block cipher (encrypts data in blocks) with a <b>56-bit</b> key</td></tr>
<tr><td><b>3DES</b> (Triple DES)</td><td>DES itself, but it encrypts each block <b>3 times</b>, each time with a different key</td></tr>
<tr><td><b>AES</b></td><td>The replacement for DES. Three types: a <b>128</b>, <b>192</b> or <b>256</b>-bit key, all with a <b>128-bit</b> block length</td></tr></tbody></table>
<div class="box ex"><b>Analogy 🔸</b>Symmetric encryption is like a safe with one key and two copies: one with you and one with your friend. The problem: how do you get the copy to her without anyone copying it on the way?</div>
<div class="box ex"><b>Link 🔸</b>Lab 6 (Caesar, Vigenère, Rail Fence and Route) is all old symmetric encryption: the same key encrypts and decrypts. Explained in detail on the labs page.</div>

<h2>7. Asymmetric encryption <span class="sl">slides 12 to 16</span></h2>
<p>Uses two keys:</p>
<table class="stack"><thead><tr><th>Key</th><th>Who knows it</th><th>Used for</th></tr></thead><tbody>
<tr><td><b>Public key</b></td><td>Anyone</td><td><b>Encrypting</b> messages, and <b>verifying</b> signatures</td></tr>
<tr><td><b>Private key</b></td><td>Only the receiver (its owner)</td><td><b>Decrypting</b> messages, and <b>creating</b> signatures</td></tr></tbody></table>
<div class="box sx"><b>Slide 14 example: Bob's mailbox</b>
<br><b>1. Sending a secret message:</b> the public key = the mailbox slot: anyone can drop a letter in, but nobody can take it out. The private key = the mailbox key: only Bob can open it and read.
<br><b>2. Signing a message:</b> the private key = Bob's signature on a cheque, which nobody can copy. The public key = Bob's ID card, which the bank clerk uses to compare the signature.</div>
<div class="box sx"><b>Slide 15 scenario: Khalid and Fatima (very important)</b>
Each of them has a public and a private key.
<br><b>Q1:</b> Khalid wants to send Fatima a secret message so that only Fatima can read it. Which key does he encrypt with? <b>Fatima's public key</b>. Anyone can encrypt with the recipient's public key, and only the owner of the matching private key can decrypt.
<br><b>Q2:</b> Fatima received the message. Which key does she decrypt with? <b>Fatima's private key</b>. It is mathematically linked to the public key, and only it can reverse the encryption.
<br><b>Q3:</b> Khalid wants to sign the message so Fatima can be sure it's from him and wasn't changed. Which key does he sign with? <b>Khalid's private key</b>. A signature is made by encrypting the message's hash with the sender's private key, and since only Khalid has it, it proves authenticity.</div>
<table><thead><tr><th>Goal</th><th>Key used</th></tr></thead><tbody>
<tr><td>Encrypt a secret message</td><td>Recipient's public</td></tr><tr><td>Decrypt the message</td><td>Recipient's private</td></tr><tr><td>Create a signature</td><td>Sender's private</td></tr><tr><td>Verify the signature</td><td>Sender's public</td></tr></tbody></table>
<div class="box ex"><b>Memory rule 🔸</b>Secrecy? Use the <b>recipient's</b> keys. Signature? Use the <b>sender's</b> keys. And the private key always stays with its owner.</div>
<h3>The RSA algorithm <span class="sl">slide 16</span></h3>
<p>RSA is named after its inventors Ron <b>R</b>ivest, Adi <b>S</b>hamir and Leonard <b>A</b>dleman. It is an asymmetric algorithm used worldwide, including in the <b>SSL</b> (Secure Sockets Layer) protocol that protects transactions such as web traffic and email.</p>

<h2>8. Hash functions <span class="sl">slides 17 and 18</span></h2>
<ul><li>A third type of cryptography besides symmetric and asymmetric, called <b>keyless cryptography</b>.</li>
<li>Also called <b>message digests</b>.</li>
<li>They produce a <b>nearly unique</b>, <b>fixed-length</b> hash value.</li>
<li>Any small change in the message changes the hash.</li></ul>
<h3>How do we check integrity?</h3>
<ol><li>The sender sends the hash with the message.</li><li>The receiver hashes the message again with the same algorithm.</li><li>They compare the two hashes.</li><li>If they match: the message hasn't changed. If they differ: the message was altered.</li></ol>
<p>Slide examples: <b>MD5</b>, <b>SHA-3</b>, <b>RACE</b>. Slide 18 gives an online hash calculator site you can try.</p>
<div class="box ex"><b>Try it yourself 🔸</b>If you hash the word "hello" and then "Hello", you get two completely different results even though only one letter differs. And the output length is the same for one word as for a whole book.</div>
<div class="box key"><b>Hashing vs encryption</b>🔸 Encryption can be reversed (you can decrypt it with the key). A hash is one-way with no key; its purpose isn't to hide information but to confirm it hasn't changed.</div>

<h2>9. Digital signatures <span class="sl">slide 19</span></h2>
<p>The best example of using a hash. A digital signature lets us:</p>
<ul><li>Detect any change in the message content (integrity).</li><li>Confirm the message really came from the expected sender (authenticity).</li><li>Stop the sender denying they sent it: <b>nonrepudiation</b>.</li></ul>
<h3>Steps to create a signature (memorise in order)</h3>
<ol><li>The sender <b>hashes</b> the message.</li><li>They encrypt the hash with their <b>private key</b>.</li><li>They send the signature with the message, usually attached at the end.</li></ol>
<div class="box ex"><b>On the other side 🔸</b>The receiver decrypts the signature with the sender's public key to get the original hash, makes a new hash of the message, and compares. If they match: the message is intact and really from the sender.</div>

<h2>10. Digital certificates <span class="sl">slide 20</span></h2>
<ul><li>A way to scale up the use of signatures widely.</li>
<li>They link a <b>public key</b> to a specific person and act as their electronic identity.</li>
<li>They consist of: the public key + identifying information (name, address), all <b>signed by a Certificate Authority (CA)</b>.</li></ul>
<div class="box ex"><b>Link 🔸</b>The padlock you see next to any https website address is a digital certificate. Lab 7 (SSL/TLS) teaches you to open it and read its details. Certificates are also what we use in mutual authentication (Lecture 2).</div>

<div class="box warn"><b>Most important for the exam</b>🔸 My picks: the five terms, the table of four goals and what achieves each, the difference between symmetric and asymmetric, DES, 3DES and AES with their numbers, the Khalid and Fatima scenario, RSA, hash properties and how we check them, the digital signature steps, and the definition of a certificate and a CA.</div>
`);
