en('sec','l08',`
<div class="box key"><b>Lecture map</b>Part 1: network security (design, firewalls, DMZ, IDS, wireless, VPN). Part 2: physical security (BCP and DRP, physical controls, evacuation, protecting data and backups, protecting equipment).</div>

<h2>Part 1: Network security</h2>
<h2>1. Protecting networks <span class="sl">slides 4 and 5</span></h2>
<p>Networks face constant threats: attackers, misconfigurations and sudden outages, which cause downtime and financial loss. The goal is to build <b>resilience</b> into the network design itself. We protect networks with:</p>
<ul><li><b>network design</b>,</li><li><b>firewalls</b>,</li><li><b>intrusion detection systems (IDS)</b>,</li><li>and a design that <b>minimises single points of failure</b>.</li></ul>

<h2>2. Network design <span class="sl">slides 6 to 8</span></h2>
<h3>a) Segmentation / subnetting <span class="sl">slide 6</span></h3>
<p>Divide a large network into smaller, <b>isolated</b> logical networks (subnets). Benefits:</p><ul><li><b>Limits the impact</b>: it stops <b>lateral movement</b>, so a breach in one subnet stays contained there.</li><li><b>Traffic management</b>: we can restrict or completely block unauthorised data flow between zones.</li></ul>
<div class="box ex"><b>Example 🔸</b>A university network: one segment for students, one for staff, one for the grades servers. A compromised student laptop can't reach the grades server directly.</div>
<h3>b) Choke points <span class="sl">slide 7</span></h3>
<p>Force all network traffic through <b>narrow, defined inspection paths</b>, like a checkpoint. They are implemented with routers, firewalls and proxies that move traffic between zones. Benefit: the security team can filter, inspect and block anything unusual efficiently.</p>
<h3>c) Redundancy <span class="sl">slide 8</span></h3>
<p>Adding <b>duplicate or backup</b> network infrastructure (devices, connections, data paths) to guarantee <b>continuous availability</b>, so there is no single point of failure.</p><ul><li>Backup devices: extra firewalls, routers or switches.</li><li>A second internet provider (ISP) in case the main line suffers a DDoS attack.</li><li>Rerouting traffic if one part fails.</li></ul>

<h2>3. Firewalls <span class="sl">slides 9 to 13</span></h2>
<p>A firewall regulates traffic going into and out of the internal network. It sits at the <b>boundaries where the level of trust changes</b> (for example between the internet and the LAN) and enforces access control policies. <span class="sl">slide 9</span></p>
<h3>Types <span class="sl">slides 10 to 13</span></h3>
<table class="stack"><thead><tr><th>Type</th><th>What it does</th></tr></thead><tbody>
<tr><td><b>Personal firewall</b></td><td>Lightweight software on a single machine (host-based), e.g. Windows Firewall, BitDefender</td></tr>
<tr><td><b>Packet filtering</b></td><td>Examines the <b>header</b> of each packet on its own at <b>Layer 3</b> (IP addresses, ports, protocols). Weakness: blocks disallowed packets but <b>without context</b></td></tr>
<tr><td><b>Stateful</b></td><td>Tracks the state of active connections (e.g. the TCP handshake) in a <b>state table</b>. If an incoming packet belongs to a trusted conversation <b>started from inside</b> the network, it is allowed automatically</td></tr>
<tr><td><b>Stateless</b></td><td>🔸 Only named on the slide: judges each packet alone without remembering connections</td></tr>
<tr><td><b>Deep packet inspection (DPI)</b></td><td>Reassembles and inspects the <b>payload</b> (the packet's content) before it reaches the application, looking for signatures, malware, spam or policy violations</td></tr>
<tr><td><b>Proxy server / application gateway</b></td><td>Works at <b>Layer 7</b> (application layer). Checks that a client's request is legitimate before carrying it out on the client's behalf; a secure choke point that filters malware and blocks unwanted sites</td></tr></tbody></table>
<div class="box ex"><b>Analogy 🔸</b>Packet filtering = a guard who reads only the address on the envelope. Stateful = a guard who remembers who ordered the parcel. DPI = a guard who opens the envelope to see what's inside. Proxy = a receptionist who collects the parcel for you and hands it over.</div>

<h2>4. DMZ (demilitarised zone) <span class="sl">slide 14</span></h2>
<p>A combination of network design and a protective device such as a firewall. It is a layer <b>between</b> the internet and the internal network where we place servers that must be exposed to the world: mail server, proxy, SaaS applications and web server. There is a protection layer between those servers and the internet, and another between them and the rest of the network. If one of them is compromised, the attacker still hasn't reached the internal network.</p>
<div class="box ex"><b>Analogy 🔸</b>Like the guest majlis in a house: visitors come in there, but they don't go into the rest of the house.</div>

<h2>5. Intrusion detection systems (IDS) <span class="sl">slides 15 and 16</span></h2>
<table class="stack"><thead><tr><th></th><th>HIDS</th><th>NIDS</th></tr></thead><tbody>
<tr><td>Where</td><td>Monitors the internal parameters of a <b>single operating system</b> (host-based)</td><td>Analyses traffic <b>in real time</b> across whole subnets (network-based)</td></tr></tbody></table>
<p><b>Detection methods:</b></p>
<ul><li><b>Signature-based</b>: compares traffic with a database of known threat indicators (like antivirus). 🔸 Can't detect brand-new attacks.</li><li><b>Anomaly-based</b>: builds a <b>baseline</b> of "normal" behaviour and alerts on any deviation or unknown pattern. 🔸 Can raise false alarms.</li></ul>
<div class="box ex"><b>Link</b>IDS and IPS were also covered in Lecture 4 (accountability).</div>

<h2>6. Wireless network security <span class="sl">slides 17 and 18</span></h2>
<p>Wi-Fi signals travel through the air, so anyone in range can capture them unless they are strongly encrypted.</p><ul><li><b>Public hotspot</b>: a <b>legitimate</b> Wi-Fi network provided by a venue (café, airport) for visitors.</li><li><b>Rogue access point</b>: an <b>unauthorised or malicious</b> Wi-Fi device, often disguised as a real network to trick you into connecting.</li><li><b>Risk</b>: if you connect to a rogue network, the attacker can intercept your data, steal your login credentials and monitor your browsing.</li></ul>
<table class="stack"><thead><tr><th>Protocol</th><th>Description <span class="sl">slide 18</span></th></tr></thead><tbody><tr><td><b>WPA3</b></td><td>Newest and most secure. Prevents <b>offline</b> guessing of the Wi-Fi password</td></tr><tr><td><b>WPA2-AES</b></td><td>Older standard. Strong encryption, but can be broken if the Wi-Fi password is weak or easy to guess</td></tr></tbody></table>

<h2>7. VPN (virtual private network) <span class="sl">slides 19 and 20</span></h2>
<p>A security tool that creates a <b>private, encrypted tunnel</b> for your internet traffic.</p><ul><li><b>Encrypts data</b>: hackers, the network owner and your ISP can't read your data or passwords.</li><li><b>Hides your location</b>: replaces your real IP address with a temporary one from the VPN server, so you appear to be in another city or country.</li><li>🔸 Useful on public Wi-Fi against man-in-the-middle attacks and rogue access points.</li></ul>
<div class="box img"><b>Slide 20 picture</b>A telecommuter working from home, a remote client and a regional office, all connected over the internet through an encrypted VPN <b>tunnel</b> to the VPN server at the main office.</div>

<h2>Part 2: Physical security</h2>
<h2>8. What does it protect? <span class="sl">slide 22</span></h2>
<p>Physical security protects three things: <b>people</b>, <b>equipment</b> and <b>data</b>. The priority is always <b>people first</b>.</p>

<h2>9. BCP and DRP <span class="sl">slides 23 to 26</span></h2>
<table class="stack"><thead><tr><th></th><th>BCP</th><th>DRP</th></tr></thead><tbody>
<tr><td>Name</td><td>Business Continuity Planning</td><td>Disaster Recovery Planning</td></tr>
<tr><td>Idea</td><td>Plans that make sure <b>critical business functions keep running</b> during an emergency</td><td>Preparing for a possible disaster and what to do <b>during and after</b> it to <b>replace the infrastructure</b></td></tr></tbody></table>
<h3>BCP steps <span class="sl">slide 24</span></h3>
<ol><li>Understand the business.</li><li>Formulate continuity strategies.</li><li>Develop the response.</li><li>Test the plan.</li></ol>
<h3>Disasters in DRP <span class="sl">slide 25</span></h3>
<ul><li><b>Man-made</b>: war, terrorism, malware.</li><li><b>Natural</b>: fire, flood, earthquake, hurricane, lightning, tornado.</li></ul>
<h3>DRP structure <span class="sl">slide 26</span></h3>
<ol><li>Unit 1: Purpose and scope.</li><li>Unit 2: Recovery team.</li><li>Unit 3: Preparing.</li><li>Unit 4: Emergency procedures.</li><li>Unit 5: Recovery procedures.</li></ol>

<h2>10. Physical controls <span class="sl">slide 27</span></h2>
<table class="stack"><thead><tr><th>Type</th><th>Goal</th><th>🔸 Example</th></tr></thead><tbody>
<tr><td><b>Deterrent</b></td><td>Discourages the attacker before they try</td><td>"Area under surveillance" sign, high fence</td></tr>
<tr><td><b>Detective</b></td><td>Detects when something happens</td><td>Cameras, alarms</td></tr>
<tr><td><b>Preventive</b></td><td>Actually stops entry</td><td>Locks, gates, guards</td></tr></tbody></table>

<h2>11. Evacuation <span class="sl">slide 28</span></h2>
<ul><li><b>Where?</b> The rally (assembly) point.</li><li><b>How?</b> Clear evacuation routes that avoid hazards such as <b>lifts (elevators)</b> and blocked exits. The rally point must be safe and clearly marked.</li><li><b>Who?</b> The person responsible for counting people and making sure everyone is out.</li></ul>

<h2>12. Protecting data <span class="sl">slides 29 to 32</span></h2>
<p>Data must be <b>available when we need it</b> and <b>inaccessible when we don't</b>. Watch out for <b>residual data</b>: data that remains on old devices after deletion.</p>
<h3>Backups <span class="sl">slide 30</span></h3>
<p>We need backups of the data, and also of the equipment and infrastructure that give us access to it. Methods: <b>RAID</b> (an array of disks so data isn't lost if one disk fails), <b>replication</b> (continuous copying to another location), and media such as DVDs and tapes.</p>
<h3>Backup planning questions <span class="sl">slide 31</span></h3>
<p>How often do we back up? How long do we keep backups? What do we back up? Which type of media? Where do we store them (onsite or offsite)?</p>
<div class="box img"><b>Slide 32 picture: backup types</b>
<table class="stack"><thead><tr><th>Type</th><th>What it copies</th></tr></thead><tbody>
<tr><td><b>Full</b></td><td>All files</td></tr>
<tr><td><b>Differential</b></td><td>Everything changed since the last <b>full</b> backup</td></tr>
<tr><td><b>Incremental</b></td><td>Everything changed since the last <b>full or incremental</b> backup</td></tr>
<tr><td><b>Copy</b></td><td>Selected files to a new location</td></tr></tbody></table></div>
<div class="box ex"><b>Example 🔸</b>Sunday: full backup. Monday: file A changes. Tuesday: file B changes.<br>A differential backup on Tuesday copies A and B (everything since Sunday).<br>An incremental backup on Tuesday copies only B (since Monday's backup).</div>

<h2>13. Protecting equipment <span class="sl">slide 33</span></h2>
<p>Important, but less important than the safety of people and data. Even if a disaster destroys the building, the business can recover as long as key staff and information are safe. Replacing hardware and moving to another site is usually easy and allows a quick recovery.</p>
<div class="box warn"><b>Most important for the exam 🔸</b>Segmentation, choke points and redundancy; firewall types and their layers (3 and 7); DMZ; HIDS/NIDS and signature vs anomaly; rogue access point; VPN; people first; BCP vs DRP and their steps; deterrent/detective/preventive; the four backup types.</div>
`);
