let appts=[];const $=id=>document.getElementById(id);
const mins=t=>{const[h,m]=t.split(':').map(Number);return h*60+m;};
const fmt=m=>{m=((m%1440)+1440)%1440;let h=Math.floor(m/60),mm=String(m%60).padStart(2,'0');const ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+mm+' '+ap;};
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(){
  appts.sort((a,b)=>mins(a.time)-mins(b.time));
  $('empty').style.display=appts.length?'none':'block';
  $('list').innerHTML=appts.map((a,i)=>`<li><span><strong>${fmt(mins(a.time))}</strong> · ${esc(a.title)}${a.important?' ⭐':''}<br><small class="muted">Leave by ${fmt(mins(a.time)-a.travel)}</small></span><button class="del" data-i="${i}" aria-label="Remove ${esc(a.title)}">Remove</button></li>`).join('');
  document.querySelectorAll('.del').forEach(b=>b.addEventListener('click',()=>{appts.splice(Number(b.dataset.i),1);render();}));
  let score=appts.length*16+appts.filter(a=>a.important).length*8;
  for(let i=1;i<appts.length;i++){const gap=mins(appts[i].time)-mins(appts[i-1].time);if(gap<60)score+=14;if(gap<30)score+=12;}
  score=Math.min(100,score);
  $('score').textContent=score+'%';$('bar').style.width=score+'%';
  $('verdict').textContent=!appts.length?'Add appointments to see how loud the day gets.':score<35?'A calm day. One gentle nudge each is plenty.':score<70?'Getting loud. Kept adds a morning rundown and leave-by nudges.':'Overloaded. This is exactly when appointments get forgotten — Kept steps up.';
  const nudges=[];
  appts.forEach(a=>{
    if(a.important||score>=70)nudges.push(['Night before',`“Tomorrow: ${a.title} at ${fmt(mins(a.time))}. Anything to prep?”`]);
    nudges.push(['Leave by '+fmt(mins(a.time)-a.travel),`“Time to head out for ${a.title}.”`]);
    if(a.important)nudges.push(['After',`“Did ${a.title} happen? Tap to confirm or rebook.”`]);
  });
  $('nudges').innerHTML=nudges.length?nudges.map(([k,v])=>`<li><span><strong>${k}</strong><br>${esc(v)}</span></li>`).join(''):'<li><span class="muted">Your nudge timeline appears here.</span></li>';
}
$('add').addEventListener('submit',e=>{
  e.preventDefault();
  const title=$('title').value.trim(),time=$('time').value,travel=Number($('travel').value);
  if(!title||!time||travel<0||travel>240){$('err').textContent='Add a title, a time, and travel between 0–240 minutes.';return;}
  $('err').textContent='';appts.push({title,time,travel,important:$('important').checked});
  $('title').value='';$('important').checked=false;render();
});
$('simulate').addEventListener('click',()=>{
  appts=[
    {title:'School drop-off',time:'07:45',travel:15,important:false},
    {title:'Dentist — checkup',time:'09:30',travel:25,important:true},
    {title:'Work shift starts',time:'11:00',travel:20,important:true},
    {title:'Pharmacy pickup',time:'13:15',travel:10,important:false},
    {title:'Parent-teacher call',time:'15:00',travel:0,important:true},
    {title:'Vet — Jasmine\'s checkup',time:'16:30',travel:30,important:false}];
  render();
});
render();
