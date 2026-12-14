en('sec','l02',`
<div class="box key"><b>Lecture map</b> <span class="sl">slide 2</span>
Three words repeat across the whole course: <b>Identification</b>, then <b>Authentication</b>, then <b>Authorization</b>. After them: multifactor authentication, mutual authentication, passwords and biometrics.</div>

<h2>1. Why do we need all this? <span class="sl">slide 3</span></h2>
<p>When you talk to someone face to face, you recognise them by their appearance, voice and gestures. These are called <b>trust cues</b>. In the digital world there is no body and no body language, so we need a <b>trusted protocol</b> to make sure that people, systems and services really are who they say they are.</p>
<ul><li><b>Identification</b> = the <b>claim</b>: "I am so-and-so".</li><li><b>Authentication</b> = <b>proving</b> the claim is true.</li></ul>
<p>Slide example: payment cards that ask for a PIN. The card says who you are, and the PIN proves it.</p>

<h2>2. Identification <span class="sl">slide 4</span></h2>
<p>The claim can be:</p>
<ul><li>Who we are as people: full name, nickname, our photos, titles, account numbers, usernames, ID cards.</li>
<li>Who a computer says it is on the network.</li>
<li>Who the sender of an email says they are.</li>
<li>Any permission we say we have.</li></ul>
<div class="box warn"><b>The key point on the slide</b><b>Identification is public and unverified.</b> Anyone or any device can say "I am 10.0.0.5" (an IP address). A claim of identity on its own proves nothing.</div>
<div class="box ex"><b>Example 🔸</b>If someone calls and says "I'm from the bank", that's only identification. Don't believe them until they prove it.</div>

<h2>3. Authentication <span class="sl">slide 5</span></h2>
<p>Definition: the set of methods we use to prove that a claim of identity is <b>true</b>. The slide warns: authentication only proves the claim is true; it does not decide what you are allowed to do (that's authorization's job).</p>
<p>There are four authentication <b>factors</b>, and this is the most asked-about part:</p>
<table class="stack"><thead><tr><th>Factor</th><th>Meaning</th><th>Slide examples</th></tr></thead><tbody>
<tr><td>Something you know</td><td>Something in your head</td><td>Password, PIN</td></tr>
<tr><td>Something you have</td><td>Something you own</td><td>Smart card, security token</td></tr>
<tr><td>Something you are</td><td>Your body</td><td>Fingerprint, voice, retina, iris</td></tr>
<tr><td>Where you are</td><td>Your location</td><td>Inside or outside the company firewall, or how close the login location is to your GPS position</td></tr></tbody></table>
<div class="box ex"><b>Examples 🔸</b>Know: your phone's unlock code. Have: the code sent to your phone by SMS. Are: Face ID. Where: the bank rejects a login from a country you've never been to.</div>

<h2>4. Authorization <span class="sl">slide 6</span></h2>
<p>Definition: the process of checking that an identity <b>that has been authenticated</b> has permission to reach a particular resource or do a particular action. In other words: "What are you allowed to do?"</p>
<div class="box key"><b>Order rule</b><b>Authentication must always happen before Authorization.</b> The system can't grant permissions to an identity it hasn't verified. The order is always: Identification → Authentication → Authorization.</div>

<div class="box sx"><b>ATM scenario (slide 7), the most important example in the lecture</b>
<br><b>Step 1 Identification (the claim):</b> you insert your card. The card reads the account number. You are telling the machine "I own account 12345". The machine knows you are <i>claiming</i> this, but it doesn't trust you yet.
<br><b>Step 2 Authentication (the proof):</b> the machine asks for your PIN and you type it. That's "something you know". The machine compares it with your account, and if it matches it says: "Yes, you really are the account owner".
<br><b>Step 3 Authorization (the permission):</b> you want to withdraw $500 but your account only has $200. The machine refuses: "Insufficient Funds". It knows exactly who you are (authenticated), but you don't have <b>permission</b> to withdraw that amount. If you ask for $50, it checks the balance, approves and gives you the money.</div>
<table class="stack"><thead><tr><th>Concept</th><th>Question it answers</th><th>At the ATM</th></tr></thead><tbody>
<tr><td>Identification</td><td>Who do you say you are?</td><td>Inserting the card</td></tr>
<tr><td>Authentication</td><td>Prove it's you</td><td>Typing the PIN</td></tr>
<tr><td>Authorization</td><td>What are you allowed to do?</td><td>Allows $50, refuses $500</td></tr></tbody></table>

<h2>5. Multifactor authentication <span class="sl">slide 8</span></h2>
<p>Uses <b>more than one factor</b> to verify identity, which raises security a lot. The reason: if one factor is exposed, it isn't enough for the attacker to get in.</p>
<div class="box sx"><b>Slide example: Sarah and the server room</b>A high-security building asks for all three factors:
<br>Factor 1 <b>Something You Have (Possession)</b>: she swipes her employee badge at the gate.
<br>Factor 2 <b>Something You Know (Knowledge)</b>: she types a 6-digit PIN.
<br>Factor 3 <b>Something You Are (Inherence / Biology)</b>: she puts her hand on the fingerprint scanner.</div>
<div class="box warn"><b>Trap</b>🔸 Password + security question = two factors of the same type (both "know"), so this is not real multifactor. Multifactor must use <b>different types</b>. (This follows from the slide's definition, "more than one factor".)</div>

<h2>6. Mutual authentication <span class="sl">slide 9</span></h2>
<p>Both sides authenticate each other: not only does the <b>client</b> prove itself to the server, the server also proves itself to the client. This is usually done with <b>digital certificates</b> (you'll see them in Lecture 5).</p>
<p><b>What if we don't use mutual authentication?</b> We become exposed to <b>impersonation</b> attacks, best known as <b>Man-in-the-Middle (MitM)</b>. The attacker sits between the client and the server: they pretend to be the server to the client, and pretend to be the client to the server.</p>
<div class="box ex"><b>Example 🔸</b>Like sending a letter to your friend through someone in the middle, who opens it, reads it, edits it and delivers it, while each of you thinks you're talking directly to the other.</div>

<h2>7. Passwords <span class="sl">slide 10</span></h2>
<ul><li>Part of the <b>Something You Know</b> factor.</li>
<li><b>A good password:</b> a mix of upper and lower case letters, numbers and symbols such as punctuation.</li>
<li><b>Password cracking attack:</b> the best known is <b>brute force</b>: trying every possible combination of characters in order until they are all used up.</li></ul>
<div class="box ex"><b>Link 🔸</b>The longer the password and the more character types it has, the more combinations there are, so brute force takes much longer. This is what you try in Lab 8 (cracking time simulation).</div>

<h2>8. Biometrics <span class="sl">slides 11 to 13</span></h2>
<p>Definition: automated methods of recognising a person based on <b>physiological</b> characteristics (such as a fingerprint) or <b>behavioral</b> ones 🔸 (such as the way you walk or type; the behavioural examples are mine).</p>
<h3>Two ways of using them <span class="sl">slide 11</span></h3>
<table class="stack"><thead><tr><th>Use</th><th>Explanation</th></tr></thead><tbody>
<tr><td>Verification</td><td>The person claims an identity and the biometric checks the claim. A one-to-one comparison.</td></tr>
<tr><td>Identification</td><td>The reverse: you give your fingerprint and the system searches the <b>whole</b> database to find out who you are, without you claiming anything.</td></tr></tbody></table>
<h3>How the system works: four steps <span class="sl">slide 12</span></h3>
<ol><li><b>Acquire biometric sample</b>: capture the sample with a sensor such as a fingerprint scanner or a video camera.</li>
<li><b>Feature extraction</b>: extract the distinctive features from the raw sample and turn them into a <b>biometric identifier record</b>.</li>
<li><b>Matching</b>: compare the sample with the identifiers in the database.</li>
<li><b>Decision</b>: decide: match or no match.</li></ol>
<h3>Measuring performance <span class="sl">slide 13</span></h3>
<table class="stack"><thead><tr><th>Measure</th><th>Meaning</th><th>Other name</th></tr></thead><tbody>
<tr><td><b>FAR</b> False Acceptance Rate</td><td>We accepted someone we should have rejected</td><td>False positive</td></tr>
<tr><td><b>FRR</b> False Rejection Rate</td><td>We rejected a legitimate user we should have accepted</td><td>False negative</td></tr>
<tr><td><b>EER</b> Equal Error Rate</td><td>The balance point between the two error types, and the target</td><td></td></tr></tbody></table>
<div class="box ex"><b>Memory trick 🔸</b>FAR = wrong "Accept" = let a thief in (more dangerous for security). FRR = wrong "Reject" = kept the rightful owner out (annoying). If you make the device stricter, FAR goes down and FRR goes up, and vice versa. EER is the point where they are equal.</div>

<div class="box warn"><b>Most important for the exam</b>🔸 My picks: the difference between the three A's with the ATM scenario, the four factors and their examples, the definitions of multifactor, mutual and MitM, brute force, the four biometric steps, and FAR / FRR / EER.</div>
`);
