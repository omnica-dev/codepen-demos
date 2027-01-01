const QUESTIONS = [
{ id:'mfa', w:14, title:'Is multi-factor authentication (MFA) on for your website admin and email?',
why:'A stolen password alone should never be enough to take over your site or inbox.',
fix:'Turn on MFA (an authenticator app beats text codes) for the website admin, hosting, domain registrar, and business email — in that order.' },
{ id:'updates', w:13, title:'Are your website, plugins, and themes updated regularly?',
why:'Most small-site break-ins walk through known holes in out-of-date software.',
fix:'Update the core software, plugins, and themes, delete anything unused, then set a monthly update routine (or a Care plan) so it never piles up.' },
{ id:'backups', w:13, title:'Do you have automatic backups — and have you ever tested restoring one?',
why:'A backup you have never restored is a hope, not a backup. It is your undo button after a hack or a bad update.',
fix:'Set automatic daily backups stored somewhere other than the same server, then do one test restore so you know it works before you need it.' },
{ id:'https', w:12, title:'Does your site show the padlock (HTTPS) on every page?',
why:'Without HTTPS, logins and form entries travel in plain sight, and browsers warn visitors away.',
fix:'Install a (usually free) SSL certificate, force HTTPS everywhere, and fix any page still loading insecure images or scripts.' },
{ id:'passwords', w:11, title:'Is every important password unique, long, and kept in a password manager?',
why:'One leaked password gets tried everywhere. Reuse is how one breach becomes five.',
fix:'Move admin, hosting, registrar, and email passwords into a password manager as long, unique passphrases. Change any that were ever reused.' },
{ id:'admins', w:10, title:'Does only who truly needs admin access have it — with old accounts removed?',
why:'Former staff, old freelancers, and forgotten test accounts are open doors nobody is watching.',
fix:'List every admin account, remove anyone who no longer needs it, and give everyone else the lowest access level that still lets them work.' },
{ id:'domain', w:8, title:'Is your domain locked, auto-renewing, and protected at the registrar?',
why:'Lose the domain and you lose the website, the email, and possibly the name to someone else.',
fix:'At your registrar: turn on registrar lock, auto-renew with a card that will not expire quietly, and MFA. Confirm the recovery email is one you control.' },
{ id:'spam', w:7, title:'Is your contact form protected from spam bots?',
why:'Unprotected forms flood your inbox, bury real leads, and can be abused to send junk in your name.',
fix:'Add a privacy-friendly spam check (honeypot and/or CAPTCHA), rate-limit submissions, and make sure form mail is authenticated so it lands in inboxes.' },
{ id:'monitoring', w:6, title:'Would you find out quickly if your site was hacked or went down?',
why:'The average hacked small site is discovered by a customer — or by Google flagging it. Early warning shrinks the damage.',
fix:'Turn on uptime and malware/file-change alerts that email or text you, and check the alerts actually arrive with a test.' },
{ id:'recovery', w:6, title:'Do you know where everything lives — hosting, domain, logins — and who to call?',
why:'In a crisis, hunting for logins costs hours. A one-page map turns panic into a phone call.',
fix:'Write a one-page recovery sheet: registrar, host, where backups live, who has access, and who to call first. Store it somewhere safe, off the website.' }
];
const answers = {}; // id -> 'yes' | 'no' | 'unsure'
const $ = id => document.getElementById(id);
const CIRC = 490.1; // 2 * pi * 78
$('questions').innerHTML = QUESTIONS.map((q, i) => `
<article class="q" id="q-${q.id}" data-state="">
<div class="q-top">
<span class="q-num">${String(i + 1).padStart(2, '0')}</span>
<div><h3 id="t-${q.id}">${q.title}</h3><p class="why">${q.why}</p></div>
<span class="weight" title="Score weight">${q.w} pts</span>
</div>
<div class="seg" role="radiogroup" aria-labelledby="t-${q.id}">
${[['yes','✓ Yes'],['no','✕ No'],['unsure','? Not sure']].map(([v, label]) => `
<label><input type="radio" name="${q.id}" value="${v}"><span class="${v}">${label}</span></label>`).join('')}
</div>
</article>`).join('');
document.querySelectorAll('.seg input').forEach(input => {
input.addEventListener('change', () => {
answers[input.name] = input.value;
$('q-' + input.name).dataset.state = input.value;
render();
});
});
function compute() {
let earned = 0, possible = 0, yes = 0, no = 0, unsure = 0;
const fixes = [];
for (const q of QUESTIONS) {
const a = answers[q.id];
if (!a) continue;
possible += q.w;
if (a === 'yes') { earned += q.w; yes++; }
if (a === 'unsure') { earned += q.w / 2; unsure++; fixes.push({ q, risk: q.w * 0.5, kind: 'med', label: 'VERIFY' }); }
if (a === 'no') { no++; fixes.push({ q, risk: q.w, kind: q.w >= 10 ? 'high' : 'med', label: q.w >= 10 ? 'HIGH RISK' : 'FIX SOON' }); }
}
fixes.sort((a, b) => b.risk - a.risk);
return { score: possible ? Math.round(earned / possible * 100) : null,
answered: yes + no + unsure, yes, no, unsure, fixes };
}
function grade(score) {
if (score === null) return ['Start answering →', 'Your score is weighted: the fixes that stop real break-ins count most.'];
if (score >= 85) return ['Locked down 🔒', 'Strong posture. Keep updates, backups, and MFA boring and routine — that is what staying safe looks like.'];
if (score >= 65) return ['Getting there', 'A solid base with a few open doors. Work the fix list top-down and this climbs fast.'];
if (score >= 40) return ['Exposed in places', 'Real gaps an attacker or a bad day could find. The top two or three fixes below matter most.'];
return ['At risk', 'Do not panic — do start. MFA, updates, and tested backups first; they close the biggest holes fastest.'];
}
function summaryText(r) {
const lines = ['Hi Omnica — I ran the OmniSafe security check pen.',
r.score === null ? 'Score: not answered yet.' :
`My score: ${r.score}/100 (${r.yes} yes, ${r.no} no, ${r.unsure} not sure, ${r.answered}/10 answered).`];
if (r.fixes.length) {
lines.push('', 'My top fixes, in order:');
r.fixes.slice(0, 5).forEach((f, i) => lines.push(`${i + 1}. ${f.q.title}`));
}
lines.push('', 'I would like: [ ] Conversion Audit ($99)  [ ] OmniSafe security review  [ ] Care plan ($49/$79/$99/mo)',
'My website:', 'Best way to reach me:');
return lines.join('\n');
}
function render() {
const r = compute();
const [g, note] = grade(r.score);
$('scoreNum').textContent = r.score === null ? '—' : r.score;
$('scoreGrade').textContent = g;
$('scoreNote').textContent = note;
$('answered').textContent = r.answered + ' / 10 answered';
$('countYes').textContent = r.yes; $('countNo').textContent = r.no; $('countUnsure').textContent = r.unsure;
const pct = r.score === null ? 0 : r.score;
$('ringValue').style.strokeDashoffset = CIRC * (1 - pct / 100);
$('ringValue').style.stroke = r.score === null ? 'var(--amber)'
: r.score >= 85 ? 'var(--green)' : r.score >= 40 ? 'var(--amber)' : 'var(--red)';
$('barFill').style.width = pct + '%';
if (!r.answered) {
$('fixList').innerHTML = '<p class="empty">Answer a question and your prioritized fix list builds itself here.</p>';
} else if (!r.fixes.length) {
$('fixList').innerHTML = r.answered === 10
? '<p class="all-good">✓ Nothing to fix from this list — every answer was yes. Keep the routine going, and consider a periodic human review to catch what a checklist cannot.</p>'
: '<p class="all-good">✓ So far, so good — no fixes yet. Keep answering to complete the picture.</p>';
} else {
$('fixList').innerHTML = r.fixes.map((f, i) => `
<div class="fix" data-risk="${f.kind}">
<span class="fix-rank">${i + 1}</span>
<div><h4>${f.q.title.replace(/\?$/, '')}<span class="tag ${f.kind}">${f.label}</span></h4>
<p>${f.q.fix}</p></div>
</div>`).join('');
}
$('ctaMail').href = 'mailto:asearerdev@gmail.com?subject=' +
encodeURIComponent('OmniSafe security review — my score' + (r.score === null ? '' : ' ' + r.score + '/100')) +
'&body=' + encodeURIComponent(summaryText(r));
}
$('resetBtn').addEventListener('click', () => {
Object.keys(answers).forEach(k => delete answers[k]);
document.querySelectorAll('.seg input').forEach(i => { i.checked = false; });
document.querySelectorAll('.q').forEach(q => { q.dataset.state = ''; });
$('copyNote').textContent = 'The email button pre-fills your score and top fixes. You review it before anything sends — this pen sends nothing itself.';
render();
document.querySelector('.hero').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('copyBtn').addEventListener('click', async () => {
const text = summaryText(compute());
try {
await navigator.clipboard.writeText(text);
$('copyNote').textContent = '✓ Summary copied — paste it into any email to asearerdev@gmail.com.';
} catch (e) {
$('copyNote').textContent = 'Copy was blocked by the browser — use the email button instead; it pre-fills the same summary.';
}
});
render();
