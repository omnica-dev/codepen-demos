const STATIONS=[{f:88.7,name:'OmniMed',slug:'omnimed',tag:'Software for care — clinics, home health, and appointments that do not fall through the cracks.',
list:['Secure visit&telehealth tools','Appointment reminders that actually land','Care-team scheduling&visit proof'] },
{ f:91.3, name:'OmniManu',slug:'omnimanu', tag:'For makers and manufacturers:quote faster,track jobs,ditch the spreadsheet pile.',
list:['Instant quote calculators','Job&work-order tracking','Inventory&asset checklists'] },
{ f:94.1, name:'OmniTrack',slug:'omnitrack', tag:'Assets,vendors,invoices and obligations — tracked before they bite.',
list:['Asset&equipment tracking','Vendor&agreement trackers','Invoice follow-up that chases itself'] },
{ f:96.5, name:'OmniSafe',slug:'omnisafe', tag:'Security for small teams:see your exposure,fix what matters first.Authorized-scope only.',
list:['Exposure&vulnerability reporting','Hardening checklists,human-approved','Audit-ready activity logs'] },
{ f:99.3, name:'OmniAI',slug:'omniai', tag:'Practical AI that answers,drafts,sorts and summarizes — a human approves what sends.',
list:['Support&sales assistant clusters','Lead triage&follow-up drafts','Inbox&document summarizers'] },
{ f:101.7, name:'OmniFlow',slug:'omniflow', tag:'Workflow and data plumbing(flagship OmniData)so your tools stop fighting.',
list:['Booking&intake flows','Dashboards that stay current','Automations between apps you own'] },
{ f:104.9, name:'R&D',slug:'rnd', tag:'The lab:tomorrow\u2019s Omnica products with pilot partners — 29 on the roadmap.',list:['Pilot programs for upcoming tools','Roadmap previews, early pricing','Help shape what ships next']},{f:107.1,name:'The Price List',tag:'Clear published pricing, no surprises — customers hate surprises, so do we.',list:['Landing Page $249 · Starter $499','Business $749 · Tool/App $999+','Care $49/$79/$99/mo · 14-day tool pilots']}];
const MIN=88,MAX=108,LOCK=0.8;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const $=id=>document.getElementById(id);
let freq=88.1,signal=0,locked=null,phase=0;const band=$('band'),marks=[];STATIONS.forEach(s=>{const m=document.createElement('span');
m.className='station-mark';m.style.left=((s.f-MIN)/(MAX-MIN)*100)+'%';band.appendChild(m);marks.push(m);const b=document.createElement('button');
b.type='button';b.className='preset';b.textContent=s.f.toFixed(1);b.setAttribute('aria-label','Tune to '+s.f.toFixed(1)+' — '+s.name);
b.addEventListener('click',()=>tuneTo(s.f,true));$('presetBtns').appendChild(b);});const presetBtns=[...document.querySelectorAll('.preset')];
function nearest(f){let best=null,dist=1e9;for(const s of STATIONS){const d=Math.abs(s.f-f);if(d<dist){dist=d;
best=s;}}return{station:best,dist};}function tuneTo(f,animate){f=Math.min(MAX,Math.max(MIN,f));if(animate&&!reduced){const from=freq,t0=performance.now(),dur=650;
(function step(t){const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);setFreq(from+(f-from)*e);if(k<1)requestAnimationFrame(step);
})(t0);}else setFreq(f);}function setFreq(f){freq=Math.min(MAX,Math.max(MIN,f));const{station,dist}=nearest(freq);
signal=Math.max(0,1-dist/1.15);signal=signal*signal*(3-2*signal);const nowLocked=signal>=LOCK?station:null;
$('freqNum').textContent=freq.toFixed(2);$('needle').style.left=((freq-MIN)/(MAX-MIN)*100)+'%';const angle=-135+(freq-MIN)/(MAX-MIN)*270;
document.querySelector('.knob-pointer').style.transform='rotate('+angle+'deg)';const knob=$('knob');knob.setAttribute('aria-valuenow',freq.toFixed(2));
knob.setAttribute('aria-valuetext',freq.toFixed(2)+' megahertz'+(nowLocked?', locked on '+nowLocked.name:''));
if(document.activeElement!==$('freqSlider'))$('freqSlider').value=freq;const pct=Math.round(signal*100);$('signalPct').textContent=pct+'%';
[...$('signalBars').children].forEach((bar,i)=>{bar.className=signal*5>i?'on'+(i>=3?' hot':''):'';});marks.forEach((m,i)=>m.classList.toggle('near',STATIONS[i]===station&&signal>0.35));
presetBtns.forEach((b,i)=>b.classList.toggle('active',STATIONS[i]===nowLocked));const badge=$('lockBadge');
if(nowLocked){badge.textContent='◉ LOCKED — '+nowLocked.name+' '+nowLocked.f.toFixed(1);badge.classList.add('locked');
}else if(signal>0.35){badge.textContent='◐ something out there… keep sweeping';badge.classList.remove('locked');
}else{badge.textContent='··· searching the static ···';badge.classList.remove('locked');}if(nowLocked!==locked){locked=nowLocked;
showStation(locked);}updateAudio();}function showStation(s){$('stationStatic').hidden=!!s;const live=$('stationLive');
live.hidden=!s;if(!s)return;$('stFreq').textContent=s.f.toFixed(1)+' FM';$('stName').textContent=s.name;$('stTag').textContent=s.tag;
$('stList').innerHTML=s.list.map(x=>'<li>'+x+'</li>').join('');const cta=$('stCta');cta.textContent=s.name==='R&D'?'Join the R&D pilot waitlist →':s.name==='The Price List'?'Start with a $249 landing page →':'Talk to '+s.name+' →';
const dept=$('stDept');if(s.slug){dept.hidden=false;dept.href='../departments/'+s.slug+'/';dept.textContent='Visit '+s.name+' — products, demos & pricing →';}else{dept.hidden=false;dept.href='../departments/';dept.textContent='Browse all seven departments →';}
cta.href='mailto:asearerdev@gmail.com?subject='+encodeURIComponent(s.name==='R&D'?'R&D pilot waitlist':'Omnica — '+s.name+' (found you at '+s.f.toFixed(1)+' FM)');
live.style.animation='none';void live.offsetWidth;live.style.animation='';}const knob=$('knob');let dragging=false,lastAngle=0;
function pointerAngle(e){const r=knob.getBoundingClientRect();return Math.atan2(e.clientY-(r.top+r.height/2),e.clientX-(r.left+r.width/2));
}knob.addEventListener('pointerdown',e=>{dragging=true;lastAngle=pointerAngle(e);knob.setPointerCapture(e.pointerId);
e.preventDefault();});knob.addEventListener('pointermove',e=>{if(!dragging)return;const a=pointerAngle(e);
let d=a-lastAngle;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;lastAngle=a;setFreq(freq+d/(Math.PI*1.5)*(MAX-MIN));
});['pointerup','pointercancel'].forEach(ev=>knob.addEventListener(ev,()=>{dragging=false;
}));knob.addEventListener('wheel',e=>{e.preventDefault();setFreq(freq+(e.deltaY<0?0.08:-0.08));},{passive:false});
knob.addEventListener('keydown',e=>{const step=e.shiftKey?0.5:0.05;if(e.key==='ArrowRight'||e.key==='ArrowUp'){setFreq(freq+step);
e.preventDefault();}if(e.key==='ArrowLeft'||e.key==='ArrowDown'){setFreq(freq-step);e.preventDefault();}if(e.key==='Home'){setFreq(MIN);
e.preventDefault();}if(e.key==='End'){setFreq(MAX);e.preventDefault();}});$('freqSlider').addEventListener('input',e=>setFreq(parseFloat(e.target.value)));
const starsC=$('stars'),sctx=starsC.getContext('2d');let stars=[];function sizeStars(){starsC.width=innerWidth;
starsC.height=innerHeight;const n=reduced?90:Math.min(240,Math.floor(innerWidth/6));stars=Array.from({length:n},()=>({x:Math.random()*starsC.width,y:Math.random()*starsC.height,r:Math.random()*1.5+0.3,tw:Math.random()*Math.PI*2,sp:Math.random()*0.012+0.002,warm:Math.random()<0.18}));
}function drawStars(t){sctx.clearRect(0,0,starsC.width,starsC.height);for(const s of stars){const a=reduced?0.75:0.45+0.55*Math.abs(Math.sin(t*0.0006+s.tw));
sctx.globalAlpha=a;sctx.fillStyle=s.warm?'#ffd9a0':'#cfe6ff';sctx.beginPath();sctx.arc(s.x,s.y,s.r,0,7);sctx.fill();
if(!reduced){s.y+=s.sp;if(s.y>starsC.height){s.y=-2;s.x=Math.random()*starsC.width;}}}sctx.globalAlpha=1;}const scope=$('scope'),ctx=scope.getContext('2d');
function sizeScope(){const r=scope.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);scope.width=r.width*dpr;
scope.height=150*dpr;}function drawScope(){const W=scope.width,H=scope.height,mid=H*0.58;ctx.clearRect(0,0,W,H);
const bars=56,bw=W/bars;for(let i=0;i<bars;i++){const center=Math.exp(-Math.pow((i-bars/2)/7,2));const noise=Math.random()*(1-signal);
const h=(noise*0.55+center*signal*(0.75+0.25*Math.sin(phase*2+i)))*H*0.42;ctx.fillStyle='rgba(77,232,255,'+(0.25+0.65*Math.max(noise,center*signal))+')';
ctx.fillRect(i*bw+1,H*0.46-h,bw-2,h);}ctx.beginPath();for(let x=0;x<=W;x+=3){const t=x/W;const clean=Math.sin(t*Math.PI*10+phase*3)*H*0.17*signal;
const jitter=(Math.random()-0.5)*H*0.34*(1-signal);const y=mid+H*0.18+clean+jitter;x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
}ctx.strokeStyle=signal>=LOCK?'#ffb347':'rgba(159,176,216,.8)';ctx.lineWidth=Math.max(1.5,H/90);ctx.shadowColor=signal>=LOCK?'rgba(255,179,71,.8)':'transparent';
ctx.shadowBlur=signal>=LOCK?14:0;ctx.stroke();ctx.shadowBlur=0;if(signal<0.9){ctx.fillStyle='rgba(220,232,255,.5)';
const dots=Math.floor((1-signal)*130);for(let i=0;i<dots;i++)ctx.fillRect(Math.random()*W,Math.random()*H,1.6,1.6);
}}function frame(t){phase+=reduced?0.004:0.03;drawStars(t);drawScope();requestAnimationFrame(frame);}addEventListener('resize',()=>{sizeStars();
sizeScope();});let audio=null;function updateAudio(){if(!audio)return;const t=audio.ctx.currentTime;audio.noiseGain.gain.setTargetAtTime((1-signal)*0.14,t,0.08);
audio.toneGain.gain.setTargetAtTime(signal>=LOCK?0.035:signal*0.012,t,0.08);if(locked)audio.tone.frequency.setTargetAtTime(220+STATIONS.indexOf(locked)*55,t,0.1);
}$('soundBtn').addEventListener('click',()=>{const btn=$('soundBtn');if(!audio){const AC=window.AudioContext||window.webkitAudioContext;
if(!AC){btn.textContent='🔇 Sound unavailable here';return;}const ac=new AC();const len=ac.sampleRate*2,buf=ac.createBuffer(1,len,ac.sampleRate);
const data=buf.getChannelData(0);for(let i=0;i<len;i++)data[i]=Math.random()*2-1;const noise=ac.createBufferSource();
noise.buffer=buf;noise.loop=true;const filter=ac.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1800;
const noiseGain=ac.createGain();noiseGain.gain.value=0;noise.connect(filter).connect(noiseGain).connect(ac.destination);
noise.start();const tone=ac.createOscillator();tone.type='sine';tone.frequency.value=330;const toneGain=ac.createGain();
toneGain.gain.value=0;tone.connect(toneGain).connect(ac.destination);tone.start();audio={ctx:ac,noiseGain,tone,toneGain};
}const on=btn.getAttribute('aria-pressed')!=='true';btn.setAttribute('aria-pressed',String(on));btn.textContent=on?'🔊 Sound: on (tap to mute)':'🔇 Sound: off';
if(on){audio.ctx.resume();updateAudio();}else audio.ctx.suspend();});sizeStars();sizeScope();setFreq(88.1);
requestAnimationFrame(frame);if(!reduced)setTimeout(()=>tuneTo(96.5,true),700);
