en('sec','l10',`
<div class="box key"><b>Lecture map</b> <span class="sl">slide 3</span>
Three types of device, each with its own problems: mobile, embedded, and the Internet of Things (IoT).</div>

<h2>1. Introduction <span class="sl">slide 4</span></h2>
<p>A security programme must include phones, IoT devices and embedded devices.</p>
<table class="stack"><thead><tr><th>Type</th><th>Definition</th><th>Slide example</th></tr></thead><tbody>
<tr><td><b>IoT</b></td><td>Any internet-connected device that <b>doesn't run a full computer operating system</b></td><td>Cameras, medical devices</td></tr>
<tr><td><b>Embedded</b></td><td>A computer that <b>works inside another device</b></td><td>A car's control unit</td></tr></tbody></table>
<p>People often forget the security of these devices. If an attacker compromises them, they could <b>steal the photo library</b>, cause <b>rolling power outages</b>, or <b>increase an insulin pump's dose</b>.</p>

<h2>Part 1: Mobile</h2>
<h2>2. Mobile security <span class="sl">slide 5</span></h2>
<ul><li>The more widespread phones become, the more exposed they are to security problems.</li><li>They have <b>powerful hardware resources</b> and are <b>connected to a network</b> almost all the time.</li><li>They include: smartphones and tablets (iOS or Android), head-mounted devices, and smartwatches.</li><li>We use them for: email, web browsing, editing documents, video and games, music. In other words, almost the same functions as a computer.</li></ul>

<h2>3. Protecting phones: MDM <span class="sl">slide 6</span></h2>
<p><b>Mobile Device Management</b>: central management of an organisation's devices. The device is under the control of one main system. It lets you:</p>
<ul><li>Do <b>automatic patching and updating</b> of vulnerabilities and software.</li><li>Force users to <b>change their password</b> periodically.</li><li><b>Control and track</b> installed software.</li><li><b>Remotely wipe</b> the device (all of it or just company data), or <b>disable</b> it completely.</li></ul>
<div class="box ex"><b>Example 🔸</b>An employee loses her work phone at the airport. IT wipes the company data from it remotely before anyone can exploit it.</div>

<h2>4. Mobile security problems <span class="sl">slides 7 to 9</span></h2>
<h3>a) Jailbreaking <span class="sl">slide 7</span></h3>
<ul><li>Modifying the device to <b>remove the restrictions the manufacturer put in place</b>.</li><li>The goal: unlock locked features (such as admin privileges) and install apps the company didn't approve.</li><li>A phone has many security layers, and a permanent jailbreak needs a <b>permanent hole down to the kernel</b> (the heart of the operating system).</li><li>The result: the device becomes open to malicious apps and attacks.</li></ul>
<h3>b) Malicious apps <span class="sl">slide 8</span></h3>
<ul><li>Apps ask for <b>many permissions</b> at install time: reaching sensitive information, entering other apps, reading email, using the network.</li><li>Even if you download from the <b>official store</b>, it is <b>not guaranteed</b> that you're safe.</li></ul>
<h3>c) Updates (or the lack of them) <span class="sl">slide 9</span></h3>
<ul><li>The problem is when updates <b>don't happen</b>.</li><li>We rely on the manufacturer to update the main operating system and the <b>baseband</b>, but this doesn't always happen on time, or at all.</li><li>Usually the company updates a device for <b>2 to 3 years</b> and then reduces or stops, because selling a new device is more profitable for them.</li><li>App updates are also a problem: there's <b>no guarantee</b> the app's owner will update it or fix vulnerabilities.</li></ul>

<h2>Part 2: Embedded devices</h2>
<h2>5. Embedded device security <span class="sl">slide 10</span></h2>
<p>An embedded device: a computer inside another device, usually doing <b>one function</b>. Where we use them:</p>
<ul><li><b>Industrial control systems</b>: ICS (Industrial Control Systems) and <b>SCADA</b> (supervisory control and data acquisition).</li><li><b>Medical devices</b>: from vital signs monitors in hospital to <b>pacemakers</b> and <b>insulin pumps</b> fitted to people.</li><li><b>Cars</b>: the airbag system: collision sensors throughout the car monitor impacts and send them over the network to the airbag control system.</li></ul>

<h2>6. Embedded device security problems <span class="sl">slides 11 and 12</span></h2>
<h3>a) They are hard to update <span class="sl">slide 11</span></h3>
<ul><li>Usually <b>not connected to a network</b>, so we can't update them automatically.</li><li>And engineers expect the hardware to last <b>the whole life of the device</b> it is part of.</li></ul>
<h3>b) Physical impacts <span class="sl">slide 12</span></h3>
<ul><li>They often lack enough protection, and compromising them has a <b>huge</b> impact.</li><li>It can affect <b>people's safety</b>. Some industries (automotive, medical, industrial control) have started strengthening their systems.</li><li>Because they control <b>electricity, heating, water, sewage, food production</b>… they are a likely target for hackers.</li></ul>

<h2>Part 3: The Internet of Things (IoT)</h2>
<h2>7. IoT security <span class="sl">slides 13 and 14</span></h2>
<p>IoT devices are spreading into toasters, fridges and home appliances so we can reach them from the internet, and they bring many security problems. Slide examples:</p>
<ul><li><b>Surveillance cameras</b>: a common type, and often <b>full of vulnerabilities</b>.</li><li><b>Physical security devices</b>: such as <b>smart locks</b> that you open and close from an app.</li></ul>
<div class="box img"><b>Slide 14 picture: common uses of IoT</b>Home automation, healthcare, smart city, wearables, connected cars and smart warehouses.</div>

<h2>8. IoT security problems <span class="sl">slides 15 to 17</span></h2>
<h3>a) Lack of transparency <span class="sl">slide 15</span></h3>
<p>You often don't know exactly what the device is doing. It could communicate with anyone, and you can't tell if it does something odd. To find out:</p>
<ol><li>Connect it through a <b>VPN</b> to <b>isolate</b> it.</li><li>Force it to communicate through a <b>choke point</b> we can monitor.</li><li>Use an <b>eavesdropping tool</b> to see who it talks to and what data it sends and receives.</li></ol>
<h3>b) Software and firmware vulnerabilities <span class="sl">slide 16</span></h3>
<ul><li><b>Poor access control</b>.</li><li><b>Few patches and updates</b> because of technical limits in the devices.</li><li>Users <b>don't update</b> their devices.</li><li>Over time, updates may <b>not be available</b> for older devices.</li><li>Weak protection against <b>physical attacks</b>: the attacker gets close and adds a <b>chip</b>, or breaks in with <b>radio waves</b>.</li></ul>
<h3>c) Cyberattacks <span class="sl">slide 17</span></h3>
<table class="stack"><thead><tr><th>Attack</th><th>Explanation</th></tr></thead><tbody>
<tr><td><b>DoS</b> Denial-of-service</td><td>IoT devices have limited processing power, so a flood of fake requests stops them responding to legitimate ones</td></tr>
<tr><td><b>DoSL</b> Denial-of-sleep</td><td>Sensors run on batteries and save them by <b>sleeping</b> most of the time. The attack stops them sleeping, so it <b>drains the battery</b> and disables the sensor</td></tr>
<tr><td><b>Physical intrusion</b></td><td>If the device is stolen, the attacker tampers with its parts to make it work in an unintended way</td></tr></tbody></table>
<div class="box ex"><b>DoSL example 🔸</b>A forest fire sensor's battery lasts two years because it sleeps most of the time. The attacker pesters it with requests constantly, so the battery dies in days and the sensor goes off.</div>

<h2>9. The difference between embedded and IoT <span class="sl">slide 18</span></h2>
<table class="stack"><thead><tr><th></th><th>Embedded</th><th>IoT</th></tr></thead><tbody>
<tr><td>Human interaction</td><td><b>Not designed</b> for regular interaction; works behind the scenes</td><td>🔸 People usually interact with it (an app, an interface)</td></tr>
<tr><td>Interface</td><td>Simple: on/off or adjusting settings</td><td>🔸 Richer</td></tr>
<tr><td>Internet</td><td>Usually <b>not connected</b> (some are on internal networks, like a car's)</td><td>Connected to the internet</td></tr></tbody></table>
<div class="box key">Some people say: if we give an embedded device an <b>internet connection</b>, it becomes part of the <b>IoT</b> category.</div>

<div class="box warn"><b>Most important for the exam</b>🔸 My picks: the definitions of IoT and embedded, the four MDM functions, jailbreaking and the kernel, permissions and the official store, 2 to 3 years of updates, embedded uses (ICS/SCADA, medical, airbag), the two embedded problems, the steps to detect IoT behaviour (VPN, choke point, eavesdropping), DoS, DoSL and physical intrusion, and the difference between embedded and IoT.</div>
`);
