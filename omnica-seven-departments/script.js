const DEPTS=[
{name:'OmniMed',purpose:'Software for care: clinics, home health and the people who keep appointments from falling through the cracks.',examples:['Secure visit & telehealth tools','Appointment reminders that actually land','Care-team scheduling and visit proof'],note:'Compliance-ready by design — honest wording, no certification claims we have not earned.'},
{name:'OmniManu',purpose:'Tools for makers and manufacturers: quote faster, track jobs, and stop losing work to spreadsheets.',examples:['Instant quote calculators','Job & work-order tracking','Inventory and asset checklists'],note:'Built for shops that would rather be making than admin-ing.'},
{name:'OmniTrack',purpose:'Know where things stand: assets, vendors, invoices and obligations — tracked before they bite.',examples:['Asset & equipment tracking','Vendor and agreement trackers','Invoice follow-up automation'],note:'The department that chases the paperwork so you do not have to.'},
{name:'OmniSafe',purpose:'Security and safety tooling for small teams: see your exposure, fix what matters first.',examples:['Exposure & vulnerability reporting','Hardening checklists with human approval','Audit-ready activity logs'],note:'Authorized-scope only. We help you defend what is yours.'},
{name:'OmniAI',purpose:'Practical AI that does a job: answer, draft, sort and summarize — with a human approving what sends.',examples:['Support & sales assistant clusters','Lead triage and follow-up drafts','Document and inbox summarizers'],note:'AI drafts, humans approve. Nothing sends itself.'},
{name:'OmniFlow',purpose:'Workflow and data plumbing — our flagship OmniData direction — so your tools stop fighting each other.',examples:['Booking & intake flows','Data dashboards that stay current','Automations between the apps you already use'],note:'If it is copy-paste work, it probably belongs here.'},
{name:'R&D',purpose:'The lab: tomorrow\'s Omnica products, built in the open with pilot partners who get in first.',examples:['Pilot programs for upcoming tools','Roadmap previews — 29 in the pipeline','Early pricing locked for pilot partners'],note:'Join the pilot waitlist and help shape what ships next.'}];
const orbit=document.getElementById('orbit');let idx=0;const nodes=[];
DEPTS.forEach((d,i)=>{
  const b=document.createElement('button');b.className='node';b.textContent=d.name;b.setAttribute('aria-label','Explore '+d.name);
  const a=(i/DEPTS.length)*Math.PI*2-Math.PI/2;
  b.style.left=(50+42*Math.cos(a))+'%';b.style.top=(50+42*Math.sin(a))+'%';
  b.addEventListener('click',()=>show(i));orbit.appendChild(b);nodes.push(b);
});
function show(i){
  idx=(i+DEPTS.length)%DEPTS.length;const d=DEPTS[idx];
  nodes.forEach((n,j)=>n.classList.toggle('active',j===idx));
  document.getElementById('d-name').textContent=d.name;
  document.getElementById('d-purpose').textContent=d.purpose;
  document.getElementById('d-examples').innerHTML=d.examples.map(e=>`<li>${e}</li>`).join('');
  document.getElementById('d-note').textContent=d.note;
  const cta=document.getElementById('d-cta');
  cta.textContent=d.name==='R&D'?'Join the R&D pilot waitlist →':'Talk to '+d.name+' →';
  cta.href='mailto:asearerdev@gmail.com?subject='+encodeURIComponent(d.name==='R&D'?'R&D pilot waitlist':'Omnica — '+d.name+' inquiry');
}
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight')show(idx+1);
  if(e.key==='ArrowLeft')show(idx-1);
});
show(0);
// gentle starfield, off for reduced motion
const cv=document.getElementById('stars'),ctx=cv.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let stars=[];
function size(){cv.width=innerWidth;cv.height=innerHeight;stars=Array.from({length:110},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.6+.3,s:Math.random()*.25+.05}));}
size();addEventListener('resize',size);
(function draw(){
  ctx.clearRect(0,0,cv.width,cv.height);ctx.fillStyle='#ffd166';
  stars.forEach(st=>{ctx.globalAlpha=.35+st.r/3;ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,7);ctx.fill();if(!reduced){st.y+=st.s;if(st.y>cv.height)st.y=0;}});
  ctx.globalAlpha=1;if(!reduced)requestAnimationFrame(draw);
})();
