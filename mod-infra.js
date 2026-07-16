/* ============================================================
   AGENTIC MENTOR — VPS & Remote Infrastructure (Phase 2)
   Pushes into MODULES / SPRINTS / LESSON_SPRINTS / RESOURCES.
   URLs HTTP-verified 2026-07-11.
   ============================================================ */

MODULES.push(

/* ================= MOD-22 ================= */
{
  id: "m22", code: "MOD-22", num: "22", prereqs: ["m19"], timeEst: "~1.5 HRS",
  title: "VPS & Secure Remote Access",
  blurb: "A server that survives reboots, reachable only by you: VPS economics, SSH keys, Tailscale, systemd, Caddy — the boring stack that keeps agents alive.",
  objective: "Know when a $5 server beats your laptop, reach it securely from anywhere without opening a single public port, and keep a service running through reboots.",
  lessons: [
    {
      id: "m22l1",
      title: "Why (and why not) a VPS",
      sub: "Your laptop sleeps. Your agents shouldn't have to.",
      brief: `
<p>Stage 5 ended with an honest limitation: schedules die when the lid closes. A <strong>VPS</strong> (virtual private server) is a small always-on Linux machine you rent — entry tiers run roughly $4–6/month at the usual providers (check current pricing; it moves).</p>
<table class="tbl">
<tr><th>A VPS gives you</th><th>A VPS does NOT give you</th></tr>
<tr><td>24/7 uptime, survives your laptop's life</td><td>Much RAM — entry tiers are 1–2GB (no big local models)</td></tr>
<tr><td>A stable address for gateways/schedulers</td><td>Backups by default — you configure them</td></tr>
<tr><td>Isolation from your personal machine</td><td>Security by default — you harden it</td></tr>
<tr><td>Cheap, predictable cost</td><td>A GPU (at this price)</td></tr>
</table>
<h3>The decision table</h3>
<table class="tbl">
<tr><th>Situation</th><th>Right call</th></tr>
<tr><td>Scheduled briefings, gateways, small web apps</td><td>VPS — tiny loads, needs uptime</td></tr>
<tr><td>Local models (7B+)</td><td>Home machine with RAM — serve it remotely (SPR-25)</td></tr>
<tr><td>You own a spare/old computer</td><td>Use it — a plugged-in laptop in a closet is a free VPS with better specs</td></tr>
<tr><td>Both needs</td><td>Hybrid: VPS for always-on control plane, home box for model inference, private network between them</td></tr>
</table>
<div class="callout danger"><span class="co-label">THE REAL COST</span>
The monthly fee is the small cost. The real cost is OPERATIONS: updates, backups, monitoring, secrets, and the fact that a public machine gets probed by bots within minutes of boot. This module's whole design — private-by-Tailscale, no open ports — exists to shrink that operational surface to almost nothing.</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Inventory exercise: list what you'd actually run 24/7 today (be honest — probably SPR-21's briefing and maybe a gateway). Sum the RAM those need. If it's under 1GB, the $5 tier is genuinely enough and anything bigger is procrastination-by-shopping.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Where should a 8B-model inference workload live? <span class="dim">Your RAM-rich home machine — entry VPSes can't hold the weights; serve it over the tailnet instead.</span>
Q2: Biggest hidden cost of a VPS? <span class="dim">Operations: hardening, updates, backups, monitoring — not the rent.</span></div>`,
      build: {
        title: "Pick your box",
        time: "EST. 15 MIN",
        html: `
<p>Decide: rented VPS or spare machine? Write SERVER.md: the box, its specs, what it will run (from your inventory), monthly cost, and the one thing it must NEVER hold (e.g. your main SSH key as its identity, your personal photo library). You'll provision it in SPR-24.</p>`
      },
      proof: [
        "SERVER.md names the box, specs, workloads, and cost",
        "My workload RAM math fits the box I picked",
        "I wrote down what this machine must never hold"
      ],
      resources: [
        { type: "article", title: "Tailscale: the last reverse proxy you need", desc: "The VPS-with-private-networking pattern this stage teaches, from the source.", url: "https://tailscale.com/blog/last-reverse-proxy-you-need", src: "tailscale.com" },
        { type: "docs", title: "Caddy docs", desc: "The serving layer you'll meet in lesson 3.", url: "https://caddyserver.com/docs/", src: "caddyserver.com" }
      ]
    },
    {
      id: "m22l2",
      title: "Secure remote access",
      sub: "The best open port is no open port.",
      brief: `
<p>Two rules carry this entire lesson:</p>
<div class="callout"><span class="co-label">CORE EQUATION</span>
1) SSH with keys, never passwords. 2) Private network (Tailscale), never exposed ports. Everything else is detail.</div>
<h3>SSH keys</h3>
<p><span class="dim">ssh-keygen -t ed25519</span> makes a keypair; the public half goes in the server's <span class="dim">~/.ssh/authorized_keys</span>; password login gets disabled in sshd_config. A password can be guessed by a botnet; your private key can't. This is table stakes, not the destination.</p>
<h3>Tailscale: the private network</h3>
<p>Tailscale builds a <strong>tailnet</strong> — an encrypted WireGuard mesh between YOUR devices. Install it on laptop + phone + server; each gets a stable private IP (100.x.y.z) reachable only by your logged-in devices. Consequences:</p>
<ul>
<li><strong>Zero public ports.</strong> The firewall can drop everything from the internet; your devices still reach the box.</li>
<li><strong>Tailscale SSH:</strong> the tailnet can authenticate SSH itself — access rules live in one policy file (ACLs), and a lost laptop is revoked from the admin console in seconds.</li>
<li><strong>Browser SSH console:</strong> supported from the admin panel — emergency access from any of your devices.</li>
<li>Every service you host (dashboards, gateways, Ollama) binds to the tailnet IP and is invisible to the internet — the OpenClaw dashboard and Ollama's unauthenticated API STAY safe this way.</li>
</ul>
<div class="code-wrap"><div class="code-title">ARCHITECTURE — trust boundaries</div>
<pre>internet (bots, scanners)  --X-->  [firewall: nothing open]
                                        |
your devices (tailnet, WireGuard) ==== server
  laptop --- ssh 100.x.y.z              |
  phone  --- dashboards, gateways   services bind to
                                    tailnet IP only</pre></div>
<div class="callout danger"><span class="co-label">WHAT NOT TO DO</span>
Do not port-forward 22 "just for now." Do not expose a gateway dashboard or model API "temporarily." Do not use password auth "until I set up keys." Every breach story starts with a temporary exception. Remote desktop, if you need it, also rides the tailnet — never a public port.</div>
<div class="callout"><span class="co-label">PRACTICE DRILL</span>
Revocation rehearsal (no server needed): install Tailscale on two devices you own, confirm they ping each other's 100.x addresses, then revoke one from the admin console and watch it drop. Restoring takes one login — revoking must feel cheap or you'll never do it under pressure.</div>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Why does Tailscale remove the need for an open SSH port? <span class="dim">SSH travels inside the encrypted tailnet; the public firewall drops everything.</span>
Q2: A device is stolen — first move? <span class="dim">Revoke it in the Tailscale admin console; it loses the whole tailnet instantly.</span>
Q3: Where does the OpenClaw dashboard bind on a server? <span class="dim">The tailnet interface (or localhost + tailnet proxy) — never 0.0.0.0 on a public IP.</span></div>`,
      build: {
        title: "Build your tailnet today",
        time: "EST. 20 MIN",
        html: `
<p>1. Create a Tailscale account (free tier covers personal use); install on your laptop and phone. 2. Verify the private ping between them. 3. Run the revocation drill. 4. Skim the Tailscale SSH page (resources) so SPR-24's server step is familiar when you get there.</p>`
      },
      proof: [
        "Two of my devices reach each other over the tailnet",
        "I revoked and restored a device — under a minute each way",
        "I can state both core rules and why 'temporary exceptions' are the failure mode"
      ],
      resources: [
        { type: "docs", title: "Tailscale SSH", desc: "SSH authenticated by the tailnet: setup, ACLs, and what it replaces.", url: "https://tailscale.com/kb/1193/tailscale-ssh", src: "tailscale.com" },
        { type: "article", title: "Tailscale SSH announcement", desc: "The why behind tailnet-authenticated SSH.", url: "https://tailscale.com/blog/tailscale-ssh", src: "tailscale.com" },
        { type: "article", title: "Browser-based SSH console", desc: "Emergency access from the admin panel.", url: "https://tailscale.com/blog/tailscale-web-ssh-console", src: "tailscale.com" }
      ]
    },
    {
      id: "m22l3",
      title: "Serving applications",
      sub: "systemd keeps it alive, env files keep secrets, Caddy terminates TLS. Boring on purpose.",
      brief: `
<p>Three pieces run everything you'll ever host:</p>
<h3>1. systemd — the process that survives</h3>
<div class="code-wrap"><div class="code-title">/etc/systemd/system/myagent.service — minimal unit</div>
<pre>[Unit]
Description=my briefing agent
After=network-online.target

[Service]
ExecStart=/usr/bin/node /opt/myagent/server.js
WorkingDirectory=/opt/myagent
EnvironmentFile=/etc/myagent/env      # secrets live HERE
Restart=on-failure
User=agent                            # never root

[Install]
WantedBy=multi-user.target</pre></div>
<p><span class="dim">systemctl enable --now myagent</span> starts it AND registers it for boot. <span class="dim">systemctl status</span> / <span class="dim">journalctl -u myagent</span> are your health check and logs. (Mac-as-server: launchd plays this role; Docker Compose with restart policies is the container-shaped alternative — same concepts, different spelling.)</p>
<h3>2. Secrets — the env file pattern</h3>
<p>Secrets live in a root-readable env file referenced by the unit (<span class="dim">EnvironmentFile</span>), never in the repo, never in the unit file itself, never in shell history. <span class="dim">.env.example</span> documents the shape; the real file exists only on the box.</p>
<h3>3. Caddy — when something needs HTTPS</h3>
<div class="code-wrap"><div class="code-title">Caddyfile — reverse proxy in four lines</div>
<pre>myapp.example.com {
    reverse_proxy localhost:3000
}</pre></div>
<p>Caddy fetches and renews TLS certificates automatically — HTTPS with zero ceremony. On a tailnet-only server you often don't need Caddy at all (no public traffic); it earns its place the day you serve something to the actual public.</p>
<h3>The ops trio you owe every service</h3>
<table class="tbl">
<tr><th>Discipline</th><th>Minimum viable version</th></tr>
<tr><td>Health check</td><td>A /health endpoint or a cron curl that alerts on failure</td></tr>
<tr><td>Backups</td><td>Nightly tar of state dirs to somewhere OFF the box — and one rehearsed restore</td></tr>
<tr><td>Updates + rollback</td><td>Deploy = replace dir + restart unit; keep the previous dir; rollback = swap back + restart</td></tr>
</table>
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr>
<tr><td>Service dies on reboot</td><td>enable never run</td><td>systemctl enable myagent; verify with a real reboot</td></tr>
<tr><td>Works via ssh, dead as service</td><td>Env/paths differ under systemd</td><td>Absolute paths in the unit; EnvironmentFile for vars; journalctl for the actual error</td></tr>
<tr><td>Caddy cert failures</td><td>DNS not pointing at the box / port 443 blocked</td><td>Fix DNS first; Caddy logs name the exact ACME step that failed</td></tr>
</table>
<div class="callout"><span class="co-label">KNOWLEDGE CHECK</span>
Q1: Where do secrets live for a systemd service? <span class="dim">An EnvironmentFile on the box (root-readable), referenced by the unit — never in git or the unit file.</span>
Q2: What single command proves reboot-survival? <span class="dim">sudo reboot — then check systemctl status after it returns. Nothing else counts.</span>
Q3: Do you need Caddy on a tailnet-only box? <span class="dim">Usually no — no public traffic, no TLS termination needed; add it when something goes public.</span></div>`,
      build: {
        title: "Dry-run the unit file",
        time: "EST. 15 MIN",
        html: `
<p>Before SPR-24: adapt the minimal unit above for the workload in your SERVER.md (real paths, real user, EnvironmentFile location). Have your agent review it: "check this systemd unit for the three classic mistakes — relative paths, missing enable, secrets inline." Keep it ready; the sprint installs it.</p>`
      },
      proof: [
        "A unit file for MY workload exists with absolute paths and an EnvironmentFile",
        "I can name the health/backup/rollback minimums without looking",
        "I know whether my server needs Caddy at all (and why)"
      ],
      resources: [
        { type: "docs", title: "Caddy reverse-proxy quickstart", desc: "The four-line HTTPS proxy, officially.", url: "https://caddyserver.com/docs/quick-starts/reverse-proxy", src: "caddyserver.com" },
        { type: "docs", title: "Caddy automatic HTTPS", desc: "How and when certificates happen — read before blaming Caddy.", url: "https://caddyserver.com/docs/automatic-https", src: "caddyserver.com" }
      ]
    }
  ]
}
);

/* ============================================================
   STAGE 6 SPRINTS
   ============================================================ */
SPRINTS.push(

/* ================= SPR-24 ================= */
{
  id: "agent-server", code: "SPR-24",
  title: "Personal Agent Server, Controlled From Anywhere",
  desc: "A box that boots, runs your agent, backs itself up, and answers only to your tailnet.",
  ships: "A VPS or spare machine running one real service (default: your Stage-5 briefing agent) under systemd: boot-persistent, tailnet-only, secrets in env files, logged, health-checked, with rehearsed backup/restore and shutdown/recovery.",
  why: "This is the graduation from 'agents on my laptop' to infrastructure: the schedule fires whether your laptop is open or in a backpack. Every persistent system you build after this deploys the same way.",
  demo: "From a coffee shop, on your phone: ssh over Tailscale into the box, journalctl shows this morning's briefing ran at 08:00, the health check is green. The box has no public ports at all — a port scan of its public IP shows nothing.",
  timeTotal: "3 HRS",
  mock: false,
  prereqs: ["m22"],
  meta: { difficulty: "INTERMEDIATE", cost: "VPS ~$5/MO (or free spare box)", stack: "HYBRID", os: "LINUX SERVER · ANY CLIENT", hw: "ANY (1GB RAM server ok)" },
  time: [
    ["0:00–0:15", "UNDERSTAND", "SERVER.md ready; provider account or spare box wiped; Tailscale account from m22l2."],
    ["0:15–0:45", "PROVISION", "Create the server; SSH in with a key; updates; non-root user."],
    ["0:45–1:15", "PRIVATE NET", "Tailscale up; Tailscale SSH on; firewall drops everything public; verify from phone."],
    ["1:15–2:00", "SERVICE", "Deploy the workload; systemd unit; EnvironmentFile secrets; enable."],
    ["2:00–2:30", "OPS", "Health check; backup script + one real restore; logs tour."],
    ["2:30–3:00", "PROVE IT", "Reboot test; public port-scan; RUNBOOK; ship."]
  ],
  muv: {
    must: ["Server reachable ONLY via tailnet (public port scan comes back empty)", "SSH by key/Tailscale SSH — password auth disabled", "One real service under systemd, enabled, running as non-root", "Secrets in an EnvironmentFile outside any repo", "journalctl logs + a working health check", "Backup script + ONE REHEARSED RESTORE", "Reboot test passed: box comes back, service comes back, tailnet comes back"],
    nice: ["Tailscale ACL limiting which of your devices may SSH", "A tiny status page bound to the tailnet IP", "Unattended security updates enabled"],
    hardening: ["Off-site backup rotation", "Monitoring that alerts YOU (not just logs)", "fail2ban if you ever must open SSH publicly (you shouldn't)"],
    later: ["Move your OpenClaw/Hermes gateway here (SPR-22/23 workloads)", "Host the family's shared tools on the tailnet", "Add the model gateway (SPR-25) as a second tailnet service"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — nothing public, everything yours</div>
<pre>internet --X--> [ufw: deny all in]     VPS / spare box
                                        |- tailscaled (100.x.y.z)
your laptop ==== tailnet ============== |- sshd (keys; or Tailscale SSH)
your phone  ==== tailnet ============== |- myagent.service (systemd)
                                        |    EnvironmentFile=/etc/myagent/env
                                        |- backups -> off-box nightly</pre></div>
<p><strong>Why the briefing agent as default workload?</strong> You built it in Stage 5, it exercises schedule+state+logs, and moving it here retires the "laptop asleep" limitation those sprints documented. Any small service works — the unit-file pattern is identical. <strong>Why ufw-deny-all instead of 'careful' port management?</strong> A rule you never relax beats vigilance. <strong>Spare-machine alternative:</strong> identical steps minus the provider signup; launchd replaces systemd on a Mac.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">CHECKLIST — before the clock starts</div>
<pre>[ ] SERVER.md from m22l1 (box, workload, never-holds list)
[ ] Tailscale account + client on laptop AND phone (m22l2 build)
[ ] SSH keypair exists (ssh-keygen -t ed25519)
[ ] Workload code in a git repo the server can pull
[ ] .env.example lists every secret the workload needs</pre></div>
<div class="code-wrap"><div class="code-title">PROMPT — have your agent prep the deploy kit</div>
<pre>From my briefing-agent repo, generate a deploy/ folder:
- myagent.service (systemd unit: absolute paths, non-root user
  "agent", EnvironmentFile=/etc/myagent/env, Restart=on-failure)
- install.sh: create user agent, copy code to /opt/myagent,
  install unit, systemctl enable --now
- backup.sh: tar state dirs to /var/backups/myagent-DATE.tar.gz,
  keep 7, print result
- healthcheck.sh: exit 0 only if the service is active AND the
  latest run artifact is fresher than 24h
Review each file with me before I run anything.</pre></div>`,
  milestones: [
    { name: "Box up, keys only", html: `<p>Provision (any major provider's smallest Ubuntu LTS tier, or wipe the spare box). First login: <span class="dim">apt update && apt upgrade</span>, create the non-root user, install your public key, set <span class="dim">PasswordAuthentication no</span> in sshd_config, restart sshd. Verify: a password login attempt now fails.</p>`, check: "Key-based SSH works; password auth verifiably refused" },
    { name: "Tailnet up, internet out", html: `<p>Install Tailscale on the server (<span class="dim">curl -fsSL https://tailscale.com/install.sh | sh</span> per official docs), <span class="dim">tailscale up --ssh</span>. From your PHONE on cellular: SSH to the 100.x address — that's the moment this sprint exists for. Then the firewall: <span class="dim">ufw default deny incoming; ufw allow in on tailscale0; ufw enable</span>. (Keep your current session alive while enabling; test a fresh tailnet SSH before closing it.)</p>`, check: "Phone-on-cellular reaches the box via tailnet; fresh SSH works with ufw deny-all active" },
    { name: "Nothing public — prove it", html: `<p>From any machine OUTSIDE the tailnet, scan the public IP (or use an online port-check on 22/80/443). Everything filtered/closed is the passing grade. This milestone is the security model made falsifiable.</p>`, check: "External scan of the public IP shows zero open ports" },
    { name: "Service installed under systemd", html: `<p>Pull the repo to /opt/myagent, create /etc/myagent/env with real secrets (chmod 600, owner root), run install.sh. <span class="dim">systemctl status myagent</span> green; <span class="dim">journalctl -u myagent -f</span> shows a real run (trigger one manually).</p>`, check: "Service active, non-root, secrets only in the env file, a real run visible in journalctl" },
    { name: "Backup AND restore rehearsed", html: `<p>Run backup.sh; copy the tarball OFF the box (scp over the tailnet to your laptop counts). Now the part everyone skips: delete a state file on purpose and restore it from the backup. An untested backup is a wish.</p>`, check: "A deliberately deleted file came back from the backup — restore is rehearsed, not theoretical" },
    { name: "The reboot test", html: `<div class="code-wrap"><div class="code-title">TERMINAL — the final exam</div>
<pre>sudo reboot
# wait 60s, then from your phone:
ssh agent@100.x.y.z    # tailnet returns?
systemctl status myagent   # service returns?
./healthcheck.sh && echo HEALTHY</pre></div>`, check: "After an unattended reboot: tailnet up, service running, health check green" },
    { name: "RUNBOOK shipped", html: `<div class="code-wrap"><div class="code-title">RUNBOOK.md</div>
<pre>ACCESS:   ssh agent@100.x.y.z (tailnet only; Tailscale admin = revocation)
SERVICE:  systemctl {status|restart|stop} myagent
LOGS:     journalctl -u myagent --since today
HEALTH:   ./healthcheck.sh
BACKUP:   backup.sh nightly (cron); restore: tar -xzf INTO /opt/myagent
SECRETS:  /etc/myagent/env (600, root) — rotate at provider on leak
RECOVERY: reboot is safe (proven); worst case: reprovision + install.sh
          + restore latest backup = 20 min</pre></div>`, check: "RUNBOOK complete; every line in it was actually executed during this sprint" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Probe</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>Scheduled run fires on the server</td><td>Artifact + journalctl entry, laptop closed</td></tr>
<tr><td>Auth failure</td><td>SSH with password / from a non-tailnet device</td><td>Refused / unreachable</td></tr>
<tr><td>Public exposure</td><td>External port scan</td><td>Nothing open</td></tr>
<tr><td>Crash recovery</td><td>kill the service process</td><td>systemd restarts it (Restart=on-failure); event in journalctl</td></tr>
<tr><td>Reboot</td><td>sudo reboot</td><td>Everything returns unattended</td></tr>
<tr><td>Restore</td><td>Delete a state file</td><td>Backup restores it</td></tr>
</table>
<p><strong>Known limitation:</strong> a 1GB VPS runs schedulers and gateways, not local models — that's SPR-25's division of labor, by design.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>Locked out after ufw enable</td><td>Allowed the wrong interface</td><td>Provider's web console (out-of-band)</td><td>Use the console to fix rules; always test a NEW session before closing the old one</td></tr>
<tr><td>Tailnet IP unreachable</td><td>tailscaled down / device logged out</td><td>tailscale status on both ends</td><td>tailscale up again; check the admin console for the device</td></tr>
<tr><td>Service runs via ssh, fails under systemd</td><td>Relative paths / missing env</td><td>journalctl -u myagent (the real error is there)</td><td>Absolute paths everywhere; EnvironmentFile spelled correctly; retry</td></tr>
<tr><td>Schedule doesn't fire</td><td>Timer/cron on laptop-time assumptions; server TZ is UTC</td><td>timedatectl; the job's schedule spec</td><td>Set the schedule in the server's timezone (or set the server TZ) — decide once, document in RUNBOOK</td></tr>
<tr><td>Disk slowly filling</td><td>Logs/backups never rotated</td><td>df -h; du /var/backups</td><td>Keep-7 rotation in backup.sh; journald has size caps by default — verify</td></tr>
</table>
<p><strong>Alternative path:</strong> no budget and no spare box → run the same sprint against a always-on machine you already own (desktop that never sleeps); every step is identical except provisioning.</p>`,
  spec: [
    "An external port scan of the box's public IP (from a machine outside the tailnet) shows zero open ports",
    "SSH with a password is refused; SSH by key over the tailnet succeeds — password auth is disabled in sshd_config",
    "systemctl status myagent shows the service active and running as the non-root 'agent' user, with a real run visible in journalctl -u myagent",
    "Secrets exist only in /etc/myagent/env (mode 600, root-owned) — not committed to the repo, not in the systemd unit file",
    "A deliberately deleted state file is restored by running the tested backup/restore procedure — not merely described",
    "After sudo reboot with nobody present: the tailnet reconnects, systemctl status myagent returns active, and healthcheck.sh exits 0 — all three within ~60s of boot",
    "RUNBOOK.md's ACCESS/SERVICE/LOGS/HEALTH/BACKUP/SECRETS/RECOVERY lines were each actually executed during the sprint, not just written"
  ],
  evaluate: `
<p>SECURITY-CRITICAL sprint: lines 1, 2, and 4 are the not-public/no-password/secrets-hygiene proof — this is the most important line set in the batch. None of the other checks matter if these three fail.</p>
<table class="tbl">
<tr><th>#</th><th>How to run</th><th>Pass looks like</th><th>Fail looks like</th></tr>
<tr><td>1 (security)</td><td>From a device OFF the tailnet, port-scan the box's public IP (or an online port-check on 22/80/443)</td><td>Everything filtered/closed</td><td>Any port answers — ufw rule wrong or a service bound to 0.0.0.0</td></tr>
<tr><td>2 (security)</td><td>Attempt password SSH; separately, SSH by key over the tailnet</td><td>Password attempt refused; key-based tailnet SSH works</td><td>Password login succeeds — PasswordAuthentication not actually set to no</td></tr>
<tr><td>3</td><td><span class="dim">systemctl status myagent</span> and <span class="dim">journalctl -u myagent -f</span> after triggering a manual run</td><td>Active, non-root, a real run entry appears</td><td>Service inactive, running as root, or no run visible in the log</td></tr>
<tr><td>4 (security)</td><td>Inspect /etc/myagent/env permissions; grep the repo for secrets</td><td>600 perms, root-owned, repo clean of keys</td><td>World/group-readable env file, or a key committed to the repo</td></tr>
<tr><td>5</td><td>Delete a known state file on purpose, run the restore step</td><td>File comes back correctly from the backup tarball</td><td>Restore fails or file content is wrong/stale</td></tr>
<tr><td>6</td><td><span class="dim">sudo reboot</span>, wait 60s, then from your phone: ssh in, check systemctl status, run healthcheck.sh</td><td>All three green with nobody touching the box</td><td>Any of the three fails to return unattended — see troubleshoot for relative-path/env causes</td></tr>
<tr><td>7</td><td>Walk RUNBOOK.md line by line against your terminal history</td><td>Every command in it was the one actually run this sprint</td><td>A RUNBOOK line that doesn't match reality</td></tr>
</table>
<p>All seven green, with 1/2/4 unambiguous: MARK AS VERIFIED. Any red on the security lines: stop and fix before pointing any real workload at this box — "Locked out after ufw enable" and "Service runs via ssh, fails under systemd" are the most common early failures.</p>`,
  ship: `
<p>Shipped = the reboot test passed, the port scan is empty, the restore was rehearsed, and the RUNBOOK is true. Then do the real move: point your SPR-21/23 schedule at this box and delete the laptop dependency from your persistent-agent life. Check journalctl tomorrow morning — from your phone, obviously.</p>`,
  understand: `
<p>You assembled the four layers every self-hosted system stands on: <strong>identity</strong> (keys + tailnet, revocable in seconds), <strong>process supervision</strong> (systemd's enable/restart semantics), <strong>secret hygiene</strong> (env files with permissions, never repos), and <strong>falsifiable ops</strong> (the reboot test, the port scan, the rehearsed restore — claims you PROVED, not believed). Notice the absence: no public ports, no TLS certs, no domain — the tailnet deleted those problems instead of solving them.</p>`,
  improve: ["Migrate your OpenClaw or Hermes gateway here — Stage 5's workloads finally have a home that never sleeps", "Add a nightly off-box backup (scp to your laptop via tailnet + a launchd/cron job there)", "Tailscale ACLs: phone can reach the status page but only the laptop may SSH", "Second service on the same box: the SPR-25 pattern makes this a 10-minute job"],
  pattern: "Keys + tailnet + deny-all firewall + systemd + env-file secrets + rehearsed restore. Infrastructure you can prove.",
  resources: [
    { type: "docs", title: "Tailscale SSH", desc: "Tailnet-authenticated SSH + ACLs — milestones 2 and the RUNBOOK's access model.", url: "https://tailscale.com/kb/1193/tailscale-ssh", src: "tailscale.com", official: true, checked: "2026-07-11" },
    { type: "article", title: "The last reverse proxy you need", desc: "Tailscale's own write-up of the private-server pattern this sprint builds.", url: "https://tailscale.com/blog/last-reverse-proxy-you-need", src: "tailscale.com", official: true, checked: "2026-07-11" },
    { type: "article", title: "Browser SSH console", desc: "The emergency-access path when your laptop isn't with you.", url: "https://tailscale.com/blog/tailscale-web-ssh-console", src: "tailscale.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Caddy docs", desc: "For the day one of your services goes public and needs real HTTPS.", url: "https://caddyserver.com/docs/", src: "caddyserver.com", official: true, checked: "2026-07-11" }
  ]
},

/* ================= SPR-25 ================= */
{
  id: "model-gateway", code: "SPR-25",
  title: "Remote Local-Model Gateway",
  desc: "Your RAM-rich machine serves models to every device you own — over the tailnet, invisible to the internet.",
  ships: "Ollama on your strongest machine, bound to the tailnet, serving your laptop/phone/VPS clients — with a verified not-public check, measured remote latency, and a one-line client switch.",
  why: "One machine in your life has the RAM for real models; the rest don't. Serving models over your private network gives every device (and your VPS agents) local-model access without buying hardware or exposing an unauthenticated API — the hybrid architecture m18l3 promised.",
  demo: "On your 8GB laptop: OLLAMA_HOST pointed at your desktop's tailnet IP — SPR-17's utility runs a 14B model it could never hold locally, from a coffee shop. A port scan of the desktop's public IP: nothing.",
  timeTotal: "2 HRS",
  mock: false,
  prereqs: ["m17", "m22"],
  meta: { difficulty: "INTERMEDIATE", cost: "FREE", stack: "LOCAL", os: "MAC/WIN/LINUX", hw: "16GB+ RAM on the serving machine" },
  time: [
    ["0:00–0:10", "UNDERSTAND", "Pick server (RAM-rich box) + clients. Both on your tailnet already (m22l2)."],
    ["0:10–0:35", "SERVE", "Bind Ollama to the tailnet address; service-ify it so it survives reboots."],
    ["0:35–1:00", "VERIFY PRIVACY", "Tailnet reachability from clients; NOT-public proof from outside."],
    ["1:00–1:30", "CLIENTS", "Point your SPR-17/18 tools at the remote base URL; run real work."],
    ["1:30–1:50", "MEASURE", "Latency: local vs tailnet-remote, same prompt; document."],
    ["1:50–2:00", "SHIP", "GATEWAY.md: addresses, switch instructions, revocation."]
  ],
  muv: {
    must: ["Ollama reachable from a second device via the tailnet IP", "NOT reachable from the public internet — externally verified", "Survives a server reboot (service/launch config, not a terminal tab)", "One real client tool (SPR-17 utility or SPR-18 router) working remotely via config change only", "Measured latency comparison in writing"],
    nice: ["Phone client (any tailnet-capable Ollama client app or curl shortcut)", "Your VPS (SPR-24) as a third client — agents there get model access", "A bigger model pulled that only the server can hold"],
    hardening: ["Tailscale ACLs restricting which devices may reach port 11434", "Resource guard: cap loaded models on the server", "Caddy on the tailnet for a friendlier hostname"],
    later: ["Router (SPR-18) ON the server = whole-tailnet model routing", "Battery-saver rule: laptop uses remote on AC-powered wifi, tiny-local otherwise"]
  },
  arch: `
<div class="code-wrap"><div class="code-title">ARCHITECTURE — one brain, many clients</div>
<pre>internet --X--> [no public listener]
                                     desktop (16-64GB RAM)
laptop  ==== tailnet ==============  OLLAMA_HOST=100.x.y.z:11434
phone   ==== tailnet ==============    |- big models live here
VPS agents == tailnet =============    |- systemd/launchd service
        clients: base URL config -> http://100.x.y.z:11434</pre></div>
<p><strong>Why bind to the tailnet address (not 0.0.0.0)?</strong> Ollama has NO authentication — binding to the tailnet interface means the only route to it is your encrypted private mesh. Binding to 0.0.0.0 on a public machine would hand your GPU to the internet. This is the sprint's one law. <strong>Why not add auth in front instead?</strong> You could (Caddy + auth on the tailnet), but network-level privacy is simpler and survives misconfiguration better — HARDENING can add both.</p>`,
  starter: `
<div class="code-wrap"><div class="code-title">CHECKLIST — before starting</div>
<pre>[ ] Serving machine + one client machine both show in
    tailscale status
[ ] Serving machine's tailnet IP noted (100.x.y.z)
[ ] Ollama installed on the server (m17l3); a mid/large model pulled
[ ] SPR-17 or SPR-18 tool on the client, with its config-driven
    baseUrl (m18l3's drill — if you skipped it, do it now)</pre></div>
<p>Server binding: Ollama reads <span class="dim">OLLAMA_HOST</span>. Set it to the tailnet IP (e.g. <span class="dim">OLLAMA_HOST=100.x.y.z:11434</span>) in the service environment — per-OS specifics are in the Ollama docs/FAQ; make it part of the service definition, not a terminal export you'll forget.</p>`,
  milestones: [
    { name: "Serve on the tailnet address", html: `<p>Configure OLLAMA_HOST to the tailnet IP in the server's service config (systemd override / launchd plist / Windows service env — per Ollama docs for your OS) and restart Ollama. Local check on the server: <span class="dim">curl http://100.x.y.z:11434</span> answers.</p>`, check: "Ollama answers on the tailnet IP from the server itself" },
    { name: "Client reaches it", html: `<div class="code-wrap"><div class="code-title">TERMINAL — from the CLIENT machine</div>
<pre>curl http://100.x.y.z:11434/api/generate -d '{
  "model": "[model]", "stream": false,
  "prompt": "Reply exactly: GATEWAY ONLINE" }'</pre></div>`, check: "Sentinel round-trip from a second device over the tailnet" },
    { name: "The not-public proof", html: `<p>Non-negotiable milestone: from a device OFF the tailnet (phone on cellular with Tailscale toggled off), try the same curl against the machine's PUBLIC IP — it must fail. If your server is behind a home router with no port-forwarding, also confirm no UPnP surprise (router admin page). Document the check in GATEWAY.md.</p>`, check: "The API is verifiably unreachable from outside the tailnet" },
    { name: "Reboot survival", html: `<p>Reboot the server. Ollama must come back bound to the tailnet address without a human — that's why the env lives in the service definition. Client sentinel again.</p>`, check: "Post-reboot, the client sentinel works with no manual steps" },
    { name: "Real tool, one-string switch", html: `<p>Change your SPR-17 utility's (or SPR-18 router's) config baseUrl to the tailnet address. Run a real document/task — ideally on a model too big for the client machine. This is m18l3's config-indirection paying out.</p>`, check: "My real tool ran remote-model work via a config change only" },
    { name: "Measure + GATEWAY.md", html: `<p>Same prompt, three ways where possible: client-local tiny model, server model over tailnet (same wifi), server over tailnet (remote network). Record tokens/sec + total ms. Write GATEWAY.md: server address, the switch instructions, the not-public proof, revocation (remove device / down the service), and the measured table.</p>`, check: "GATEWAY.md has the measured latency table and the revocation path" }
  ],
  tests: `
<table class="tbl">
<tr><th>Case</th><th>Probe</th><th>Expected</th></tr>
<tr><td>Happy path</td><td>Client sentinel + real tool run</td><td>Works over tailnet; bigger model than client could hold</td></tr>
<tr><td>Privacy</td><td>curl public IP from off-tailnet</td><td>Connection refused/timeout — nothing listening publicly</td></tr>
<tr><td>Auth boundary</td><td>A device removed from the tailnet</td><td>Loses access instantly</td></tr>
<tr><td>Dependency failure</td><td>Server Ollama stopped</td><td>Client tool shows its actionable connection error (SPR-17's handling)</td></tr>
<tr><td>Recovery</td><td>Server reboot</td><td>Service returns bound correctly, unattended</td></tr>
</table>
<p><strong>Known limitation:</strong> tailnet round-trip adds latency (typically tens of ms on good networks — your measurements are the truth); interactive chat feels it less than batch jobs care.</p>`,
  troubleshoot: `
<table class="tbl">
<tr><th>Symptom</th><th>Likely cause</th><th>Inspect</th><th>Fix</th></tr>
<tr><td>Client: connection refused</td><td>Ollama still bound to localhost only</td><td>On server: what address is 11434 listening on (lsof/netstat)</td><td>OLLAMA_HOST env in the SERVICE definition; restart the service, not just the app</td></tr>
<tr><td>Works on wifi, dead remotely</td><td>Tailscale down on one end</td><td>tailscale status both ends</td><td>tailscale up; check device not expired in admin console</td></tr>
<tr><td>Public IP responds (!)</td><td>Bound to 0.0.0.0 or router port-forward</td><td>Listener address + router config</td><td>Rebind to the tailnet IP NOW; remove the forward; re-run the not-public proof</td></tr>
<tr><td>Painfully slow remotely</td><td>Model reloading per request or network path</td><td>ollama ps on server; compare same-wifi vs remote numbers</td><td>Keep-alive the model; accept that cellular round-trips cost — batch when remote</td></tr>
<tr><td>Env var lost after reboot</td><td>Set in a shell, not the service</td><td>Service definition file</td><td>Move OLLAMA_HOST into systemd override / launchd plist; reboot-test again</td></tr>
</table>`,
  spec: [
    "curl to the Ollama tailnet IP from the server itself returns a response — the service is bound and answering",
    "curl from a second device on the tailnet returns the exact sentinel text ('GATEWAY ONLINE') requested in the prompt",
    "The same curl against the machine's PUBLIC IP, from a device OFF the tailnet (e.g. phone on cellular with Tailscale off), times out or is refused — the not-public proof, documented in GATEWAY.md",
    "After a server reboot, the client sentinel round-trip succeeds again with zero manual steps — OLLAMA_HOST lives in the service definition, not a terminal export",
    "A real SPR-17/18 client tool runs a genuine task against the remote model by changing only its config baseUrl — no code changes",
    "GATEWAY.md contains a measured latency table (client-local vs tailnet-remote, same prompt) and the revocation path (remove device from tailnet / stop the service)"
  ],
  evaluate: `
<p>SECURITY-CRITICAL sprint: line 3, the not-public proof, is the entire safety model here — Ollama has no built-in authentication, so network isolation IS the security control.</p>
<table class="tbl">
<tr><th>#</th><th>How to run</th><th>Pass looks like</th><th>Fail looks like</th></tr>
<tr><td>1</td><td>On the server: <span class="dim">curl http://100.x.y.z:11434</span></td><td>Ollama responds</td><td>Connection refused — still bound to localhost only</td></tr>
<tr><td>2</td><td>From a second tailnet device: POST /api/generate asking it to reply exactly "GATEWAY ONLINE"</td><td>Exact sentinel text returned</td><td>Timeout or wrong output — tailnet route or model name wrong</td></tr>
<tr><td>3 (security)</td><td>From a device OFF the tailnet, curl the machine's PUBLIC IP on the same port</td><td>Times out or connection refused, every time</td><td>Public IP answers — bound to 0.0.0.0 or a router port-forward exists; fix immediately per troubleshoot</td></tr>
<tr><td>4</td><td>Reboot the server, then re-run the client sentinel curl</td><td>Works with no manual restart</td><td>Requires manually re-exporting OLLAMA_HOST — env var isn't in the service definition</td></tr>
<tr><td>5</td><td>Point SPR-17/18 tool's baseUrl at the tailnet address, run a real task</td><td>Task completes using the remote model, config-only change</td><td>Requires code edits, or the tool can't reach the remote host</td></tr>
<tr><td>6</td><td>Read GATEWAY.md</td><td>Has the measured latency table and a stated revocation path</td><td>Either section missing or the numbers are guessed, not measured</td></tr>
</table>
<p>All six green, with #3 unambiguous: MARK AS VERIFIED. Any red on #3: treat it as a stop-ship bug — "Public IP responds" in the troubleshoot table above is the fix (rebind to the tailnet IP, remove any port-forward, re-run the proof).</p>`,
  ship: `
<p>Shipped = the not-public proof and reboot test both pass, GATEWAY.md is written, and one real tool on another device does its daily work through the gateway. Then the fun part: pull a model your laptop could never run, and use it from the couch.</p>`,
  understand: `
<p>You separated <strong>where models live from where work happens</strong> — the defining move of local-first architecture at household scale. The security model is worth restating: an unauthenticated API became safe not by adding auth but by <strong>removing every route to it except your encrypted mesh</strong>. Network topology as access control. Your VPS agents (SPR-24), laptop tools (SPR-17/18), and future voice assistant (SPR-26) all now share one model brain you control.</p>`,
  improve: ["Run SPR-18's router ON the server: the whole tailnet gets task-routed models from one endpoint", "Tailscale ACLs: only named devices may reach 11434", "Give your SPR-24 VPS agents the gateway as their model backend — persistent agents with real local models", "Track a week of gateway usage: which device, which model, what latency — right-size from data"],
  pattern: "Big models on one box, tailnet-bound, zero public routes — network topology as access control.",
  resources: [
    { type: "article", title: "Remote LLM access over Tailscale", desc: "Tailscale's own walkthrough of exactly this pattern.", url: "https://tailscale.com/blog/lm-link-remote-llm-access", src: "tailscale.com", official: true, checked: "2026-07-11" },
    { type: "repo", title: "Ollama", desc: "OLLAMA_HOST/server configuration reference (README + FAQ).", url: "https://github.com/ollama/ollama", src: "github.com", official: true, checked: "2026-07-11" },
    { type: "docs", title: "Ollama API introduction", desc: "The API your clients call — unchanged, just a different base URL.", url: "https://docs.ollama.com/api/introduction", src: "docs.ollama.com", official: true, checked: "2026-07-11" }
  ]
}
);

Object.assign(LESSON_SPRINTS, {
  m22l2: "model-gateway",
  m22l3: "agent-server"
});

RESOURCES.push(
  { id: "infra-tailscale-ssh-kb", title: "Tailscale SSH (docs)", url: "https://tailscale.com/kb/1193/tailscale-ssh",
    category: "official-docs", publisher: "Tailscale", official: true,
    topics: ["vps", "ssh", "remote-access"], relatedModules: ["m22"], relatedSprints: ["agent-server"],
    level: "intermediate", whyUseful: "Tailnet-authenticated SSH: setup, ACLs, revocation — the access model of Stage 6.", dateChecked: "2026-07-11" },
  { id: "infra-tailscale-ssh-blog", title: "Tailscale SSH announcement", url: "https://tailscale.com/blog/tailscale-ssh",
    category: "official-docs", publisher: "Tailscale", official: true,
    topics: ["vps", "ssh"], relatedModules: ["m22"], relatedSprints: ["agent-server"],
    level: "beginner", whyUseful: "The rationale for replacing key sprawl with tailnet-authenticated SSH.", dateChecked: "2026-07-11" },
  { id: "infra-tailscale-webssh", title: "Tailscale browser SSH console", url: "https://tailscale.com/blog/tailscale-web-ssh-console",
    category: "official-docs", publisher: "Tailscale", official: true,
    topics: ["vps", "remote-access"], relatedModules: ["m22"], relatedSprints: ["agent-server"],
    level: "beginner", whyUseful: "Emergency browser-based access when your usual device isn't around.", dateChecked: "2026-07-11" },
  { id: "infra-tailscale-reverse-proxy", title: "The last reverse proxy you need", url: "https://tailscale.com/blog/last-reverse-proxy-you-need",
    category: "official-docs", publisher: "Tailscale", official: true,
    topics: ["vps", "private-networking"], relatedModules: ["m22"], relatedSprints: ["agent-server"],
    level: "intermediate", whyUseful: "The private-server pattern: services on the tailnet instead of public ports.", dateChecked: "2026-07-11" },
  { id: "infra-tailscale-llm", title: "Remote LLM access over Tailscale", url: "https://tailscale.com/blog/lm-link-remote-llm-access",
    category: "official-docs", publisher: "Tailscale", official: true,
    topics: ["local-models", "private-networking"], relatedModules: ["m22"], relatedSprints: ["model-gateway"],
    level: "intermediate", whyUseful: "Official walkthrough of serving a local model over a tailnet — SPR-25's blueprint.", dateChecked: "2026-07-11" },
  { id: "infra-caddy-docs", title: "Caddy documentation", url: "https://caddyserver.com/docs/",
    category: "official-docs", publisher: "Caddy", official: true,
    topics: ["reverse-proxy", "https", "serving"], relatedModules: ["m22"], relatedSprints: ["agent-server"],
    level: "intermediate", whyUseful: "The serving layer with automatic HTTPS for anything that eventually goes public.", dateChecked: "2026-07-11", license: "Apache-2.0" },
  { id: "infra-caddy-reverse-proxy", title: "Caddy reverse-proxy quickstart", url: "https://caddyserver.com/docs/quick-starts/reverse-proxy",
    category: "official-docs", publisher: "Caddy", official: true,
    topics: ["reverse-proxy"], relatedModules: ["m22"], relatedSprints: ["agent-server"],
    level: "beginner", whyUseful: "The four-line proxy config m22l3 teaches.", dateChecked: "2026-07-11" },
  { id: "infra-caddy-https", title: "Caddy automatic HTTPS", url: "https://caddyserver.com/docs/automatic-https",
    category: "official-docs", publisher: "Caddy", official: true,
    topics: ["https", "tls"], relatedModules: ["m22"], relatedSprints: ["agent-server"],
    level: "intermediate", whyUseful: "How certificates actually happen — the doc to read before debugging ACME.", dateChecked: "2026-07-11" }
);
